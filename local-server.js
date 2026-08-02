const http = require('http');
const fs = require('fs');
const path = require('path');

const host = '127.0.0.1';
const port = Number(process.env.PORT) || 8080;
const root = __dirname;
const validateKeyPath = path.join(root, 'netlify', 'functions', 'validateKey.js');

function loadLocalEnvironment() {
    const envPath = path.join(root, 'keys.env');
    if (!fs.existsSync(envPath)) return;
    const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
    lines.forEach(line => {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) return;
        const separator = trimmed.indexOf('=');
        if (separator < 1) return;
        const name = trimmed.slice(0, separator).trim();
        let value = trimmed.slice(separator + 1).trim();
        if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
            value = value.slice(1, -1);
        }
        if (!(name in process.env)) process.env[name] = value;
    });
}

loadLocalEnvironment();
const { handler: validateKey } = require(validateKeyPath);

const contentTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.jpeg': 'image/jpeg',
    '.jpg': 'image/jpeg',
    '.png': 'image/png',
    '.mp3': 'audio/mpeg',
    '.ico': 'image/x-icon'
};

function send(response, status, body, contentType = 'text/plain; charset=utf-8') {
    response.writeHead(status, {
        'Content-Type': contentType,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff'
    });
    response.end(body);
}

const server = http.createServer((request, response) => {
    let pathname;
    try {
        pathname = decodeURIComponent(new URL(request.url, `http://${host}:${port}`).pathname);
    } catch (error) {
        send(response, 400, 'Bad request');
        return;
    }

    if (pathname === '/favicon.ico') {
        response.writeHead(204, { 'Cache-Control': 'public, max-age=86400' });
        response.end();
        return;
    }

    if (pathname === '/.netlify/functions/validateKey') {
        if (request.method !== 'POST') {
            send(response, 405, JSON.stringify({ error: 'Method not allowed' }), 'application/json; charset=utf-8');
            return;
        }
        let body = '';
        request.on('data', chunk => {
            body += chunk;
            if (body.length > 64 * 1024) request.destroy();
        });
        request.on('end', async () => {
            try {
                const result = await validateKey({ httpMethod: request.method, body }, {});
                send(response, result.statusCode || 200, result.body || '', 'application/json; charset=utf-8');
            } catch (error) {
                console.error('Local key validation failed:', error);
                send(response, 500, JSON.stringify({ valid: false, error: 'SERVER_ERROR' }), 'application/json; charset=utf-8');
            }
        });
        return;
    }

    if (pathname === '/') pathname = '/wheel-screen.html';
    const relativePath = pathname.replace(/^\/+/, '');
    const absolutePath = path.resolve(root, relativePath);
    const extension = path.extname(absolutePath).toLowerCase();

    if (!absolutePath.startsWith(`${root}${path.sep}`) || !contentTypes[extension] || path.basename(absolutePath).startsWith('.')) {
        send(response, 404, 'Not found');
        return;
    }

    fs.stat(absolutePath, (statError, stats) => {
        if (statError || !stats.isFile()) {
            send(response, 404, 'Not found');
            return;
        }
        response.writeHead(200, {
            'Content-Type': contentTypes[extension],
            'Content-Length': stats.size,
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff'
        });
        fs.createReadStream(absolutePath).pipe(response);
    });
});

server.listen(port, host, () => {
    console.log(`Country Battle Royale is running at http://${host}:${port}/`);
});

process.on('SIGINT', () => server.close(() => process.exit(0)));
process.on('SIGTERM', () => server.close(() => process.exit(0)));
