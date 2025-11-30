import { VercelRequest, VercelResponse } from '@vercel/node';
import https from 'https';
import zlib from 'zlib';

function fetchCertificate(printno: string): Promise<unknown> {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'api.igi.org',
            path: `/ReportDetail.php?Printno=${printno}`,
            method: 'GET' as const,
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
            const chunks: Buffer[] = [];
            let stream: NodeJS.ReadableStream = response;
            const encoding = response.headers['content-encoding'];

            if (encoding === 'gzip') {
                stream = response.pipe(zlib.createGunzip());
            } else if (encoding === 'deflate') {
                stream = response.pipe(zlib.createInflate());
            } else if (encoding === 'br') {
                stream = response.pipe(zlib.createBrotliDecompress());
            }

            stream.on('data', (chunk: Buffer) => {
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

            stream.on('error', (error: Error) => {
                console.error('Stream Error:', error.message);
                reject(error);
            });
        });

        request.on('error', (error: Error) => {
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

export default async (req: VercelRequest, res: VercelResponse): Promise<void> => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS, HEAD');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');
    res.setHeader('Cache-Control', 'no-cache, no-store, max-age=0');

    // Handle OPTIONS preflight request
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    // Extract printno from the URL path or query
    let printno = '';
    
    // Try to get from path: /api/certificate/[printno]
    if (req.url?.startsWith('/api/certificate/')) {
        printno = req.url.replace('/api/certificate/', '').split('?')[0];
    } else if (req.query.printno) {
        // Fallback to query parameter
        printno = Array.isArray(req.query.printno) ? req.query.printno[0] : req.query.printno;
    }

    if (!printno) {
        res.status(400).json({
            error: 'Missing certificate number',
            details: 'Please provide a certificate number via /api/certificate/[number]'
        });
        return;
    }

    try {
        console.log(`📥 Received request for certificate: ${printno}`);
        const startTime = Date.now();
        
        const data = await fetchCertificate(printno);
        const duration = Date.now() - startTime;
        
        console.log(`✅ Fetched in ${duration}ms for: ${printno}`);
        res.status(200).json(data);
    } catch (error) {
        console.error('Error fetching certificate:', error);
        const errorMessage = error instanceof Error ? error.message : (typeof error === 'string' ? error : 'Unknown error');
        res.status(500).json({
            error: 'Failed to fetch certificate',
            details: errorMessage
        });
    }
};
