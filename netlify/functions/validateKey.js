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

    const { key, usedKeys = [] } = requestBody;

    if (!key || typeof key !== 'string') {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: 'Key is required' }),
        };
    }

    // Normalize the key
    const normalizedKey = key.trim().toUpperCase();

    // Build keys object from environment variables
    const KEYS = {
        ULTIMATE: process.env.ULTIMATE?.split(',').map(k => k.trim()) || [],
        STANDARD_WORLD: process.env.STANDARD_WORLD?.split(',').map(k => k.trim()) || [],
        STANDARD_AMERICAS: process.env.STANDARD_AMERICAS?.split(',').map(k => k.trim()) || [],
        STANDARD_ASIA: process.env.STANDARD_ASIA?.split(',').map(k => k.trim()) || [],
        STANDARD_EUROPE: process.env.STANDARD_EUROPE?.split(',').map(k => k.trim()) || [],
        STANDARD_AFRICA: process.env.STANDARD_AFRICA?.split(',').map(k => k.trim()) || [],
    };

    // Check if key is already used
    if (usedKeys.includes(normalizedKey)) {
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
            // Determine continents based on tier
            let continents;
            let tier;
            let maxRemovals;

            switch(tierName) {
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
            }

            return {
                statusCode: 200,
                body: JSON.stringify({
                    valid: true,
                    tier,
                    continents,
                    maxRemovals,
                    tierName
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
