const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const ALLOWED_CONTINENTS = ['americas', 'europe', 'asia_australia', 'africa', 'all'];
const STORE_NAME = 'access-keys';
const LOCAL_STORE_PATH = path.join(__dirname, '..', '..', '..', 'local-keys.json');

function createLocalFileStore(filePath = LOCAL_STORE_PATH) {
    function readAll() {
        try {
            if (!fs.existsSync(filePath)) return {};
            const raw = fs.readFileSync(filePath, 'utf8');
            return raw ? JSON.parse(raw) : {};
        } catch (err) {
            return {};
        }
    }

    function writeAll(data) {
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    }

    return {
        async getWithEtag(key) {
            const all = readAll();
            const entry = all[key];
            if (!entry) return null;
            return { data: entry.data, etag: entry.etag };
        },
        async setJSON(key, value, options = {}) {
            const all = readAll();
            const existing = all[key];
            if (options.onlyIfNew && existing) {
                return { modified: false };
            }
            if (options.onlyIfMatch && (!existing || existing.etag !== options.onlyIfMatch)) {
                return { modified: false };
            }
            const etag = crypto.createHash('sha256').update(JSON.stringify(value) + Date.now() + Math.random()).digest('hex');
            all[key] = { data: value, etag };
            writeAll(all);
            return { modified: true, etag };
        }
    };
}

function openKeyStore(event) {
    const isNetlifyRuntime = Boolean(
        process.env.NETLIFY === 'true' ||
        process.env.NETLIFY_BLOBS_CONTEXT ||
        (event && event.blobs)
    );

    if (!isNetlifyRuntime) {
        return createLocalFileStore(process.env.LOCAL_KEY_STORE_PATH || LOCAL_STORE_PATH);
    }

    const blobs = require('@netlify/blobs');
    if (event && event.blobs && typeof blobs.connectLambda === 'function') {
        blobs.connectLambda(event);
    }

    const store = blobs.getStore(STORE_NAME);

    return {
        async getWithEtag(key) {
            const entry = await store.getWithMetadata(key, { type: 'json' });
            if (entry === null) return null;
            return { data: entry.data, etag: entry.etag };
        },
        async setJSON(key, value, options = {}) {
            if (options.onlyIfNew) {
                const existing = await store.getMetadata(key);
                if (existing !== null) {
                    return { modified: false };
                }
            }
            if (options.onlyIfMatch) {
                const existing = await store.getMetadata(key);
                if (existing === null || existing.etag !== options.onlyIfMatch) {
                    return { modified: false };
                }
            }
            const res = await store.setJSON(key, value, options);
            if (res && typeof res.modified === 'boolean') {
                return res;
            }
            return { modified: true };
        }
    };
}

function generateAccessKey() {
    // Unambiguous uppercase alphanumeric characters (excludes 0, O, 1, I)
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const bytes = crypto.randomBytes(12);
    let raw = '';
    for (let i = 0; i < 12; i++) {
        raw += alphabet[bytes[i] % alphabet.length];
    }
    return `CBR-${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
}

module.exports = {
    ALLOWED_CONTINENTS,
    openKeyStore,
    generateAccessKey,
};
