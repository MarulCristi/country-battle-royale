const crypto = require('crypto');
const nodemailer = require('nodemailer');
const { openKeyStore, generateAccessKey } = require('./lib/keyStore');

function getRawBody(event) {
    if (!event || !event.body) return '';
    return event.isBase64Encoded
        ? Buffer.from(event.body, 'base64').toString('utf8')
        : String(event.body);
}

function getHeader(headers, name) {
    if (!headers) return '';
    const target = name.toLowerCase();
    for (const [k, v] of Object.entries(headers)) {
        if (k.toLowerCase() === target) return String(v || '');
    }
    return '';
}

function verifySignature(rawBody, signatureHeader, secret) {
    if (!signatureHeader || !secret) return false;
    const expected = crypto
        .createHmac('sha256', secret)
        .update(rawBody, 'utf8')
        .digest('hex');

    const cleanedSig = signatureHeader.trim().replace(/^sha256=/i, '');
    const sigBuf = Buffer.from(cleanedSig, 'utf8');
    const expBuf = Buffer.from(expected, 'utf8');
    if (sigBuf.length !== expBuf.length) return false;
    return crypto.timingSafeEqual(sigBuf, expBuf);
}

function determineTier(data) {
    const tierName = String(
        data.membership_level_name ||
        data.tier_name ||
        data.extra_title ||
        data.title ||
        ''
    ).toLowerCase();

    const customUltimate = (process.env.BMC_ULTIMATE_TIER_NAME || '').trim().toLowerCase();
    const isUltimate =
        (customUltimate && tierName.includes(customUltimate)) ||
        tierName.includes('ultimate') ||
        tierName.includes('all continent');

    if (isUltimate) {
        return {
            tier: 'ULTIMATE',
            tierName: 'ULTIMATE',
            continents: ['all'],
            chosenContinent: 'all',
            requiresContinentChoice: false,
            maxRemovals: 9999,
        };
    }

    return {
        tier: 'STANDARD',
        tierName: 'STANDARD_CHOICE',
        continents: [],
        chosenContinent: null,
        requiresContinentChoice: true,
        maxRemovals: 50,
    };
}

async function sendKeyEmail({ to, supporterName, accessKey, tier }) {
    const gmailUser = (process.env.GMAIL_USER || '').trim();
    const gmailAppPassword = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
    const appUrl = process.env.APP_URL || 'https://country-battle-royale.netlify.app/';
    const discordInvite = process.env.DISCORD_INVITE_URL || 'https://discord.gg/cristi';
    const supportEmail = process.env.SUPPORT_EMAIL || gmailUser || 'cristi123business@gmail.com';

    if (!gmailUser || !gmailAppPassword) {
        throw new Error('Missing GMAIL_USER or GMAIL_APP_PASSWORD environment variables.');
    }

    const safeName = supporterName ? String(supporterName).replace(/[<>]/g, '') : 'there';
    const isUltimate = tier === 'ULTIMATE';
    const subject = isUltimate
        ? 'Your Country Battle Royale Ultimate Access Key'
        : 'Your Country Battle Royale Access Key';

    const activationStepsHtml = isUltimate
        ? `<li>Paste your key above and click <strong>Activate Key</strong> — all continents will unlock immediately.</li>`
        : `<li>Paste your key above and click <strong>Activate Key</strong>.</li>
           <li>Choose the <strong>1 continent</strong> (or Worldwide) you want to unlock. Your key permanently saves that choice so you can restore it even if you switch browsers later.</li>`;

    const html = `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; background: #0f2037; color: #e6f6ff; border-radius: 14px;">
            <h1 style="color: #ffd700; margin-top: 0;">Thank you for supporting Country Battle Royale!</h1>
            <p>Hi ${safeName},</p>
            <p>Here is your personal activation key:</p>
            <div style="background: #071424; border: 2px solid #ffd700; border-radius: 10px; padding: 16px; text-align: center; margin: 20px 0;">
                <code style="font-size: 22px; font-weight: bold; letter-spacing: 2px; color: #ffd700;">${accessKey}</code>
            </div>
            <p><strong>How to activate:</strong></p>
            <ol style="line-height: 1.7; padding-left: 20px;">
                <li>Open <a href="${appUrl}" style="color: #5dade2;">${appUrl}</a></li>
                ${activationStepsHtml}
            </ol>
            <p style="margin-top: 24px; font-size: 14px; color: #b0d4f1;">
                Need help or want your Discord role? Join the Discord server at
                <a href="${discordInvite}" style="color: #5dade2;">${discordInvite}</a>
                or email <a href="mailto:${supportEmail}" style="color: #5dade2;">${supportEmail}</a>.
            </p>
        </div>
    `;

    const text = [
        `Hi ${safeName},`,
        '',
        'Thank you for supporting Country Battle Royale!',
        '',
        `Your personal activation key: ${accessKey}`,
        '',
        'How to activate:',
        `1. Open ${appUrl}`,
        '2. Paste your key and click Activate Key.',
        isUltimate
            ? '3. All continents will unlock immediately.'
            : '3. Choose the 1 continent (or Worldwide) you want to unlock. Your key permanently saves that choice even if you switch browsers later.',
        '',
        `Need help? Join Discord (${discordInvite}) or email ${supportEmail}.`,
    ].join('\n');

    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: gmailUser,
            pass: gmailAppPassword,
        },
    });

    return transporter.sendMail({
        from: `Country Battle Royale <${gmailUser}>`,
        to,
        subject,
        html,
        text,
    });
}

async function handler(event) {
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: 'Method not allowed' }),
        };
    }

    const rawBody = getRawBody(event);
    const webhookSecret = process.env.BMC_WEBHOOK_SECRET;

    if (!webhookSecret) {
        console.error('BMC_WEBHOOK_SECRET is not configured.');
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Webhook secret not configured' }),
        };
    }

    const signatureHeader = getHeader(event.headers, 'x-signature-sha256');
    if (!verifySignature(rawBody, signatureHeader, webhookSecret)) {
        return {
            statusCode: 401,
            body: JSON.stringify({ error: 'Invalid webhook signature' }),
        };
    }

    let payload;
    try {
        payload = JSON.parse(rawBody);
    } catch (err) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: 'Invalid JSON payload' }),
        };
    }

    const eventType = String(payload.type || payload.event || '').toLowerCase();
    const supportedEvents = new Set(['membership.started', 'extra_purchase.created']);

    // Acknowledge other Buy Me a Coffee events with 200 so the webhook stays active
    if (!supportedEvents.has(eventType)) {
        return {
            statusCode: 200,
            body: JSON.stringify({ ignored: true, eventType }),
        };
    }

    const data = payload.data || payload.response || payload;
    const supporterEmail = String(data.supporter_email || data.payer_email || data.email || '').trim();
    const supporterName = String(data.supporter_name || data.payer_name || data.name || '').trim();

    if (!supporterEmail) {
        return {
            statusCode: 400,
            body: JSON.stringify({ error: 'Supporter email missing from webhook payload' }),
        };
    }

    const rawPurchaseId =
        data.subscr_id ||
        data.subscription_id ||
        data.transaction_id ||
        data.id ||
        payload.event_id ||
        crypto.createHash('sha256').update(rawBody).digest('hex');
    const purchaseKey = `purchase:${eventType}:${String(rawPurchaseId).trim()}`;

    const store = openKeyStore(event);

    // Idempotency check: if Buy Me a Coffee retries the same webhook, don't generate a duplicate key
    const existingPurchase = await store.getWithEtag(purchaseKey);
    if (existingPurchase && existingPurchase.data && existingPurchase.data.accessKey) {
        return {
            statusCode: 200,
            body: JSON.stringify({
                ok: true,
                duplicate: true,
                keyIssued: true,
            }),
        };
    }

    const tierInfo = determineTier(data);

    // Generate a unique key that doesn't already exist in the store
    let accessKey = null;
    const createdAt = new Date().toISOString();
    for (let attempt = 0; attempt < 5; attempt++) {
        const candidate = generateAccessKey();
        const keyRecord = {
            key: candidate,
            tier: tierInfo.tier,
            tierName: tierInfo.tierName,
            continents: tierInfo.continents,
            chosenContinent: tierInfo.chosenContinent,
            maxRemovals: tierInfo.maxRemovals,
            supporterEmail,
            supporterName,
            eventType,
            purchaseId: String(rawPurchaseId),
            createdAt,
            activatedAt: null,
        };
        const result = await store.setJSON(`key:${candidate}`, keyRecord, { onlyIfNew: true });
        if (result && result.modified) {
            accessKey = candidate;
            break;
        }
    }

    if (!accessKey) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Failed to allocate a unique access key' }),
        };
    }

    // Record the purchase -> key mapping for idempotency
    await store.setJSON(
        purchaseKey,
        {
            accessKey,
            supporterEmail,
            tier: tierInfo.tier,
            createdAt,
        },
        { onlyIfNew: true }
    );

    // Email the unique key to the supporter via Gmail
    try {
        await sendKeyEmail({
            to: supporterEmail,
            supporterName,
            accessKey,
            tier: tierInfo.tier,
        });
    } catch (emailErr) {
        console.error('Failed to send key email via Gmail:', emailErr);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Key created but failed to send email' }),
        };
    }

    return {
        statusCode: 200,
        body: JSON.stringify({
            ok: true,
            keyIssued: true,
            tier: tierInfo.tier,
        }),
    };
}

exports.handler = handler;
