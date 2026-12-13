const { ALLOWED_CONTINENTS, openKeyStore } = require('./lib/keyStore');

async function handler(event, context) {
    // Only allow POST requests for security
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: 'Method not allowed' }),
        };
    }

    let requestBody;
    try {
        requestBody = JSON.parse(event.body);
    } catch (e) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: 'Invalid request body' }),
        };
    }

    const { key, usedKeys = [], chosenContinent = null } = requestBody;

    if (!key || typeof key !== 'string') {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: 'Key is required' }),
        };
    }

    // Normalize the key
    const normalizedKey = key.trim().toUpperCase();
    const normalizedUsedKeys = Array.isArray(usedKeys)
        ? usedKeys.map(k => String(k).trim().toUpperCase())
        : [];
    const normalizedChoice = typeof chosenContinent === 'string'
        ? chosenContinent.trim().toLowerCase()
        : null;

    // 1. Check server-managed per-member keys in Netlify Blobs (created by bmcWebhook)
    try {
        const store = openKeyStore(event);
        const blobKey = `key:${normalizedKey}`;
        const existing = await store.getWithEtag(blobKey);

        if (existing && existing.data) {
            const record = existing.data;

            // Ultimate key: always unlocks all continents
            if (record.tier === 'ULTIMATE') {
                return {
                    statusCode: 200,
                    body: JSON.stringify({
                        valid: true,
                        tier: 'ULTIMATE',
                        continents: ['all'],
                        maxRemovals: record.maxRemovals || 9999,
                        tierName: record.tierName || 'ULTIMATE',
                        requiresContinentChoice: false,
                        serverManaged: true,
                    }),
                };
            }

            // Standard key whose continent is already permanently locked on the server
            if (record.chosenContinent) {
                return {
                    statusCode: 200,
                    body: JSON.stringify({
                        valid: true,
                        tier: 'STANDARD',
                        continents: [record.chosenContinent],
                        maxRemovals: record.maxRemovals || 50,
                        tierName: record.tierName || 'STANDARD_CHOICE',
                        requiresContinentChoice: false,
                        serverManaged: true,
                        restored: true,
                    }),
                };
            }

            // Standard key not yet bound to a continent: prompt user to choose
            if (!normalizedChoice) {
                return {
                    statusCode: 200,
                    body: JSON.stringify({
                        valid: true,
                        tier: 'STANDARD',
                        continents: [],
                        maxRemovals: record.maxRemovals || 50,
                        tierName: record.tierName || 'STANDARD_CHOICE',
                        requiresContinentChoice: true,
                        availableContinents: ALLOWED_CONTINENTS,
                        serverManaged: true,
                    }),
                };
            }

            // Validate the submitted continent choice
            if (!ALLOWED_CONTINENTS.includes(normalizedChoice)) {
                return {
                    statusCode: 400,
                    body: JSON.stringify({
                        valid: false,
                        error: 'INVALID_CONTINENT',
                        message: 'Invalid continent selection.',
                    }),
                };
            }

            // Permanently lock the chosen continent on the server using optimistic concurrency
            const updatedRecord = {
                ...record,
                chosenContinent: normalizedChoice,
                continents: [normalizedChoice],
                activatedAt: new Date().toISOString(),
            };

            const writeResult = await store.setJSON(blobKey, updatedRecord, {
                onlyIfMatch: existing.etag,
            });

            let lockedContinent = normalizedChoice;
            if (!writeResult || !writeResult.modified) {
                // Concurrent activation won the race — return the continent that was locked
                const latest = await store.getWithEtag(blobKey);
                if (latest && latest.data && latest.data.chosenContinent) {
                    lockedContinent = latest.data.chosenContinent;
                }
            }

            return {
                statusCode: 200,
                body: JSON.stringify({
                    valid: true,
                    tier: 'STANDARD',
                    continents: [lockedContinent],
                    maxRemovals: record.maxRemovals || 50,
                    tierName: record.tierName || 'STANDARD_CHOICE',
                    requiresContinentChoice: false,
                    serverManaged: true,
                }),
            };
        }
    } catch (storeErr) {
        console.error('Key store lookup failed, falling back to env keys:', storeErr);
    }

    // 2. Fallback: Build static keys object from environment variables
    const parseKeys = (envVar) =>
        envVar ? envVar.split(',').map(k => k.trim().toUpperCase()).filter(Boolean) : [];

    const KEYS = {
        ULTIMATE: parseKeys(process.env.ULTIMATE),
        STANDARD_WORLD: parseKeys(process.env.STANDARD_WORLD),
        STANDARD_AMERICAS: parseKeys(process.env.STANDARD_AMERICAS),
        STANDARD_ASIA: parseKeys(process.env.STANDARD_ASIA),
        STANDARD_EUROPE: parseKeys(process.env.STANDARD_EUROPE),
        STANDARD_AFRICA: parseKeys(process.env.STANDARD_AFRICA),
        STANDARD_CHOICE: parseKeys(process.env.STANDARD_CHOICE),
    };

    // Check if static key is already used
    if (normalizedUsedKeys.includes(normalizedKey)) {
        return {
            statusCode: 200,
            body: JSON.stringify({
                valid: false,
                error: 'KEY_ALREADY_USED',
                message: 'This key has already been activated and cannot be used again.'
            }),
        };
    }

    // Check each tier for the key
    for (const [tierName, tierKeys] of Object.entries(KEYS)) {
        if (tierKeys.includes(normalizedKey)) {
            let continents;
            let tier;
            let maxRemovals;
            let requiresContinentChoice = false;
            let availableContinents;

            switch (tierName) {
                case 'ULTIMATE':
                    continents = ['all'];
                    tier = 'ULTIMATE';
                    maxRemovals = 9999;
                    break;
                case 'STANDARD_WORLD':
                    continents = ['all'];
                    tier = 'STANDARD';
                    maxRemovals = 50;
                    break;
                case 'STANDARD_AMERICAS':
                    continents = ['americas'];
                    tier = 'STANDARD';
                    maxRemovals = 50;
                    break;
                case 'STANDARD_ASIA':
                    continents = ['asia_australia'];
                    tier = 'STANDARD';
                    maxRemovals = 50;
                    break;
                case 'STANDARD_EUROPE':
                    continents = ['europe'];
                    tier = 'STANDARD';
                    maxRemovals = 50;
                    break;
                case 'STANDARD_AFRICA':
                    continents = ['africa'];
                    tier = 'STANDARD';
                    maxRemovals = 50;
                    break;
                case 'STANDARD_CHOICE':
                    continents = [];
                    tier = 'STANDARD';
                    maxRemovals = 50;
                    requiresContinentChoice = true;
                    availableContinents = ALLOWED_CONTINENTS;
                    break;
            }

            return {
                statusCode: 200,
                body: JSON.stringify({
                    valid: true,
                    tier,
                    continents,
                    maxRemovals,
                    tierName,
                    requiresContinentChoice,
                    serverManaged: false,
                    ...(availableContinents ? { availableContinents } : {})
                }),
            };
        }
    }

    // Key not found
    return {
        statusCode: 200,
        body: JSON.stringify({
            valid: false,
            error: 'INVALID_KEY',
            message: 'Invalid access key. Please check and try again.'
        }),
    };
}

exports.handler = handler;
