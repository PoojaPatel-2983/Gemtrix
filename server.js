import http from 'http';
import https from 'https';
import zlib from 'zlib';
import { URL } from 'url';

const PORT = process.env.PORT || 3000;

function fetchCertificate(printno) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'api.igi.org',
            path: `/ReportDetail.php?Printno=${printno}`,
            method: 'GET',
            headers: {
                'Host': 'api.igi.org',
                'User-Agent': 'PostmanRuntime/7.49.1',
                'Accept': '*/*',
                'Accept-Encoding': 'gzip, deflate, br',
                'Connection': 'keep-alive',
                'vihaaInfotech': 'true'
            },
            rejectUnauthorized: false
        };

        const request = https.request(options, (response) => {
            let chunks = [];
            let stream = response;
            const encoding = response.headers['content-encoding'];

            if (encoding === 'gzip') {
                stream = response.pipe(zlib.createGunzip());
            } else if (encoding === 'deflate') {
                stream = response.pipe(zlib.createInflate());
            } else if (encoding === 'br') {
                stream = response.pipe(zlib.createBrotliDecompress());
            }

            stream.on('data', (chunk) => {
                chunks.push(chunk);
            });

            stream.on('end', () => {
                const buffer = Buffer.concat(chunks);
                const data = buffer.toString('utf8');
                try {
                    const jsonData = JSON.parse(data);
                    console.log('✅ Successfully parsed JSON for:', printno);
                    resolve(jsonData);
                } catch (error) {
                    console.log('❌ Response is not valid JSON');
                    resolve({
                        rawResponse: data,
                        note: 'API returned non-JSON response'
                    });
                }
            });

            stream.on('error', (error) => {
                console.error('Stream Error:', error.message);
                reject(error);
            });
        });

        request.on('error', (error) => {
            console.error('Request Error:', error.message);
            reject(error);
        });

        request.on('timeout', () => {
            console.error('Request Timeout');
            request.destroy();
            reject(new Error('Request to IGI API timed out after 60 seconds'));
        });

        request.setTimeout(60000); // 60 second timeout
        request.end();
    });
}

const server = http.createServer(async (req, res) => {
    try {
        // Set a reasonable response timeout
        req.setTimeout(60000); // 60 seconds
        res.setTimeout(60000); // 60 seconds
        
        // Set CORS headers
        res.setHeader('Access-Control-Allow-Credentials', 'true');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
        res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-cache');

        // Handle OPTIONS preflight request
        if (req.method === 'OPTIONS') {
            res.writeHead(200);
            res.end();
            return;
        }

        const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
        const pathname = parsedUrl.pathname;
        const query = Object.fromEntries(parsedUrl.searchParams);

        // Handle health check
        if (pathname === '/health') {
            res.writeHead(200);
            res.end(JSON.stringify({ status: 'OK' }));
            return;
        }

        // Handle /api/certificate/:printno
        if (pathname.startsWith('/api/certificate/')) {
            const printno = pathname.replace('/api/certificate/', '').split('?')[0];
            console.log(`📥 Received request for certificate: ${printno}`);

            if (!printno) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    error: 'Missing certificate number',
                    details: 'Please provide a certificate number'
                }));
                return;
            }

            try {
                console.log(`⏳ Fetching from IGI API for: ${printno}`);
                const startTime = Date.now();
                const data = await fetchCertificate(printno);
                const duration = Date.now() - startTime;
                console.log(`✅ Fetched in ${duration}ms for: ${printno}`);
                res.writeHead(200);
                res.end(JSON.stringify(data));
            } catch (error) {
                console.error('Error fetching certificate:', error);
                const errorMessage = error instanceof Error ? error.message : String(error);
                res.writeHead(500);
                res.end(JSON.stringify({
                    error: 'Failed to fetch certificate',
                    details: errorMessage
                }));
            }
            return;
        }

        // Handle /api/igi?printno=...
        if (pathname === '/api/igi' && query.printno) {
            const printno = query.printno;

            if (!printno) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    error: 'Missing certificate number',
                    details: 'Please provide a certificate number'
                }));
                return;
            }

            try {
                const data = await fetchCertificate(printno);
                res.writeHead(200);
                res.end(JSON.stringify(data));
            } catch (error) {
                console.error('Error fetching certificate:', error);
                const errorMessage = error instanceof Error ? error.message : String(error);
                res.writeHead(500);
                res.end(JSON.stringify({
                    error: 'Failed to fetch certificate',
                    details: errorMessage
                }));
            }
            return;
        }

        // 404
        res.writeHead(404);
        res.end(JSON.stringify({ error: 'Not Found' }));
    } catch (error) {
        console.error('Unhandled request error:', error);
        if (!res.headersSent) {
            res.writeHead(500);
        }
        res.end(JSON.stringify({
            error: 'Internal server error'
        }));
    }
});

server.listen(PORT, () => {
    console.log(`🚀 Certificate API Server running on http://localhost:${PORT}`);
    console.log(`📝 Health check: http://localhost:${PORT}/health`);
    console.log(`🔍 API endpoint: http://localhost:${PORT}/api/certificate/:printno`);
});

// Global error handlers
process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
    process.exit(1);
});
