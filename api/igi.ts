import https from 'https';
import zlib from 'zlib';

interface ApiRequest {
    method: string;
    query: Record<string, string | string[]>;
}

interface ApiResponse {
    setHeader(name: string, value: string): void;
    status(code: number): ApiResponse;
    json(data: Record<string, unknown>): void;
    end(): void;
}

function fetchCertificate(printno: string): Promise<Record<string, unknown>> {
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
                    resolve(jsonData as Record<string, unknown>);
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
            reject(new Error('Request to IGI API timed out'));
        });

        request.setTimeout(30000);
        request.end();
    });
}

export default async (req: ApiRequest, res: ApiResponse): Promise<void> => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    // Handle OPTIONS preflight request
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    const printno = req.query.printno;

    if (!printno || typeof printno !== 'string') {
        res.status(400).json({
            error: 'Missing certificate number',
            details: 'Please provide a certificate number'
        });
        return;
    }

    try {
        const data = await fetchCertificate(printno);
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
