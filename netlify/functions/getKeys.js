export async function handler(event, context) {
    const tierQuery = event.queryStringParameters?.tier || 'ALL';

    // Build a key object from Netlify environment variables
    const KEYS = {
        ULTIMATE: process.env.ULTIMATE?.split(',') || [],
        STANDARD_WORLD: process.env.STANDARD_WORLD?.split(',') || [],
        STANDARD_AMERICAS: process.env.STANDARD_AMERICAS?.split(',') || [],
        STANDARD_ASIA: process.env.STANDARD_ASIA?.split(',') || [],
        STANDARD_EUROPE: process.env.STANDARD_EUROPE?.split(',') || [],
        STANDARD_AFRICA: process.env.STANDARD_AFRICA?.split(',') || [],
    };

    // Return all keys or only a specific tier
    if (tierQuery === 'ALL') {
        return {
            statusCode: 200,
            body: JSON.stringify(KEYS),
        };
    }

    if (KEYS[tierQuery]) {
        return {
            statusCode: 200,
            body: JSON.stringify({ [tierQuery]: KEYS[tierQuery] }),
        };
    }

    return {
        statusCode: 404,
        body: 'Tier not found',
    };
}
