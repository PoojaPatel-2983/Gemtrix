import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import SEOHead from '@/components/SEOHead';
import Layout from '@/components/Layout';

interface CertificateData {
    'REPORT NUMBER'?: string;
    'REPORT DATE'?: string;
    'SHAPE AND CUT'?: string;
    'CARAT WEIGHT'?: string;
    'COLOR GRADE'?: string;
    'CLARITY GRADE'?: string;
    'POLISH'?: string;
    'SYMMETRY'?: string;
    'Measurements'?: string;
    'Table Size'?: string;
    'Total Depth'?: string;
    'Crown Height'?: string;
    'Pavilion Depth'?: string;
    'Girdle Thickness'?: string;
    'Culet'?: string;
    'FLUORESCENCE'?: string;
    'Inscription(s)'?: string;
    'COMMENTS'?: string;
    'DESCRIPTION'?: string;
    'REPORT1_PDF'?: string;
    'PDF_FLAG'?: string;
    [key: string]: string | undefined;
}

export default function IGI() {
    const [certificateNumber, setCertificateNumber] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [certificate, setCertificate] = useState<CertificateData | null>(null);
    const [notFound, setNotFound] = useState(false);
    const [searching, setSearching] = useState(false);
    const [progress, setProgress] = useState(0);
    const welcomeRef = useRef<HTMLDivElement>(null);
    const requestCache = useRef<Map<string, CertificateData | 'not-found'>>(new Map());
    const activeRequest = useRef<string | null>(null);

    const searchCertificate = async () => {
        const trimmed = certificateNumber.trim();
        if (!trimmed) {
            setError('Please enter a certificate number');
            return;
        }
        if (activeRequest.current === trimmed) {
            return;
        }
        if (requestCache.current.has(trimmed)) {
            const cached = requestCache.current.get(trimmed);
            if (cached === 'not-found') {
                setNotFound(true);
                setCertificate(null);
            } else {
                setCertificate(cached!);
                setNotFound(false);
            }
            return;
        }
        activeRequest.current = trimmed;
        setLoading(true);
        setError('');
        setCertificate(null);
        setNotFound(false);
        setSearching(true);
        setProgress(0);
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 90) return prev;
                return prev + Math.random() * 20;
            });
        }, 200);
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 50000);
            const response = await fetch(`/api/certificate/${encodeURIComponent(trimmed)}`, {
                method: 'GET',
                signal: controller.signal,
            });
            clearTimeout(timeoutId);
            clearInterval(progressInterval);
            setProgress(100);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (Array.isArray(data) && data.length > 0) {
                const firstItem = data[0];
                if (firstItem.Label === 'Result' && firstItem.Value === 'Not Found') {
                    setNotFound(true);
                    requestCache.current.set(trimmed, 'not-found');
                } else if (firstItem['REPORT NUMBER'] || firstItem.DESCRIPTION) {
                    setCertificate(firstItem);
                    requestCache.current.set(trimmed, firstItem);
                } else {
                    setNotFound(true);
                    requestCache.current.set(trimmed, 'not-found');
                }
            } else if (data.error) {
                throw new Error(data.error);
            } else {
                setNotFound(true);
                requestCache.current.set(trimmed, 'not-found');
            }
        } catch (err) {
            clearInterval(progressInterval);
            if (err instanceof Error && err.name === 'AbortError') {
                setError('Request timed out. The IGI server is taking too long to respond. Please try again.');
            } else {
                setError(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
            }
        } finally {
            setLoading(false);
            setSearching(false);
            activeRequest.current = null;
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            searchCertificate();
        }
    };

    return (
        <Layout>
            <SEOHead
                title="IGI Certificate Search - Gemtrix"
                description="Search and verify IGI diamond certificates instantly with detailed gemstone information"
            />
            <div className="bg-white min-h-screen">
                <motion.div
                    className={`relative overflow-hidden transition-all duration-500 ${certificate || notFound ? 'py-12 sm:py-16' : 'py-16 sm:py-24 md:py-32'}`}
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 1 }}
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-luxury-50 via-white to-luxury-50 -z-10" />
                    <div className="absolute top-0 right-0 w-96 h-96 bg-luxury-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10 animate-pulse" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-luxury-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10 animate-pulse" />
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            ref={welcomeRef}
                            initial={{ opacity: 1, y: 0 }}
                            animate={{
                                opacity: certificate || notFound ? 0 : 1,
                                y: certificate || notFound ? -10 : 0
                            }}
                            transition={{ duration: 0.4 }}
                            className={certificate || notFound ? 'hidden' : 'text-center mb-10 sm:mb-14'}
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 text-luxury-900 leading-tight">
                                    Verify Diamond
                                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-luxury-600 to-luxury-800">
                                        Certificates Instantly
                                    </span>
                                </h1>
                                <p className="font-montserrat text-luxury-600 text-base sm:text-lg max-w-2xl mx-auto">
                                    Search IGI certified diamonds and get detailed certification information in seconds
                                </p>
                            </motion.div>
                        </motion.div>
                        <motion.div
                            className="max-w-2xl mx-auto"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            <div className={`bg-white rounded-2xl shadow-xl transition-all duration-300 overflow-hidden border-2 ${searching ? 'border-luxury-500 shadow-2xl shadow-luxury-300' : 'border-luxury-100 hover:border-luxury-300 hover:shadow-2xl'}`}>
                                <div className="flex items-center gap-4 px-4 sm:px-6 py-4">
                                    <svg className="w-6 h-6 text-luxury-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    <Input
                                        type="text"
                                        placeholder="Enter certificate number"
                                        value={certificateNumber}
                                        onChange={(e) => setCertificateNumber(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        disabled={loading}
                                        className="flex-1 bg-transparent text-luxury-900 placeholder-luxury-400 text-base sm:text-lg font-montserrat py-0"
                                    />
                                    <Button
                                        onClick={searchCertificate}
                                        disabled={loading}
                                        className="bg-gradient-to-r from-luxury-600 to-luxury-800 hover:from-luxury-700 hover:to-luxury-900 text-white rounded-lg px-6 sm:px-8 py-2.5 sm:py-3 font-montserrat font-semibold text-sm sm:text-base whitespace-nowrap flex-shrink-0 transition-all duration-200 hover:shadow-lg hover:shadow-luxury-400 disabled:opacity-60 disabled:cursor-not-allowed"
                                    >
                                        {loading ? (
                                            <span className="flex items-center gap-2">
                                                <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                                </svg>
                                                Searching
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-2">
                                                Search
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                                </svg>
                                            </span>
                                        )}
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 md:pb-20">
                    {loading && (
                        <motion.div
                            className="text-center py-12"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <div className="max-w-md mx-auto">
                                <div className="flex justify-center gap-2 mb-4">
                                    <div className="w-2 h-2 bg-luxury-600 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                                    <div className="w-2 h-2 bg-luxury-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    <div className="w-2 h-2 bg-luxury-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                </div>
                                <p className="font-montserrat text-luxury-600 mb-4">Verifying certificate with IGI...</p>
                                <div className="w-full bg-luxury-100 rounded-full h-2 overflow-hidden">
                                    <div
                                        className="bg-gradient-to-r from-luxury-600 to-luxury-800 h-full transition-all duration-500 ease-out"
                                        style={{ width: `${progress}%` }}
                                    ></div>
                                </div>
                                <p className="font-montserrat text-luxury-500 text-sm mt-3">This may take 2-5 seconds</p>
                            </div>
                        </motion.div>
                    )}
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                        >
                            <Alert className="bg-red-50 border-red-200 mb-6">
                                <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                                <AlertDescription className="text-red-700 font-montserrat">{error}</AlertDescription>
                            </Alert>
                        </motion.div>
                    )}
                    {notFound && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Card className="bg-white border-2 border-red-200 p-8 sm:p-12 md:p-16 text-center shadow-lg hover:shadow-xl transition-all">
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 0.4 }}
                                    className="w-20 h-20 sm:w-24 sm:h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6"
                                >
                                    <svg className="w-10 sm:w-12 h-10 sm:h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </motion.div>
                                <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-luxury-900 mb-3">Certificate Not Found</h2>
                                <p className="font-montserrat text-luxury-600 text-base sm:text-lg max-w-md mx-auto">
                                    We couldn't find a certificate with that number. Please double-check and try again.
                                </p>
                            </Card>
                        </motion.div>
                    )}
                    {certificate && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Card className="bg-white border-luxury-200 overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border-2">
                                <div className="bg-gradient-to-r from-luxury-50 to-white border-b border-luxury-100 p-4 sm:p-6 md:p-8">
                                    <div className="flex flex-col sm:flex-row items-start justify-between gap-4 sm:gap-6">
                                        <div className="flex items-start gap-3 sm:gap-4 flex-1 w-full sm:w-auto">
                                            <div className="w-14 h-14 bg-gradient-to-br from-luxury-600 to-luxury-800 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                                                <span className="text-2xl">💎</span>
                                            </div>
                                            <div className="min-w-0 flex-1 pt-1">
                                                <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 break-words">
                                                    {certificate.DESCRIPTION || 'Diamond Certificate'}
                                                </h2>
                                                <p className="font-montserrat text-luxury-600 text-sm mt-1">
                                                    Report #{certificate['REPORT NUMBER'] || 'N/A'}
                                                </p>
                                            </div>
                                        </div>
                                        {certificate['PDF_FLAG'] === 'Y' && certificate['REPORT1_PDF'] && (
                                            <a
                                                href={`https://pdf.igi.org/${certificate['REPORT1_PDF']}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-4 py-2 bg-gradient-to-r from-luxury-600 to-luxury-800 text-white rounded-lg font-montserrat font-semibold text-sm hover:shadow-lg hover:shadow-luxury-300 transition-all duration-200 flex items-center gap-2 flex-shrink-0 whitespace-nowrap"
                                            >
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.3A4.5 4.5 0 1113.5 13H11V9.413l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13H5.5z" />
                                                </svg>
                                                Download PDF
                                            </a>
                                        )}
                                    </div>
                                </div>
                                <div className="p-4 sm:p-6 md:p-8">
                                    <div className="mb-8">
                                        <h3 className="font-playfair text-lg sm:text-xl font-semibold text-luxury-900 mb-4">Key Details</h3>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                                            {[
                                                { label: 'Carat Weight', key: 'CARAT WEIGHT', highlight: true },
                                                { label: 'Color', key: 'COLOR GRADE', highlight: true },
                                                { label: 'Clarity', key: 'CLARITY GRADE', highlight: true },
                                                { label: 'Cut', key: 'SHAPE AND CUT', highlight: true },
                                            ].map((item, idx) => (
                                                <motion.div
                                                    key={item.key}
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                                                    className="bg-gradient-to-br from-luxury-50 to-luxury-25 p-4 rounded-xl border border-luxury-100 hover:border-luxury-300 hover:shadow-md transition-all"
                                                >
                                                    <p className="text-xs font-semibold text-luxury-600 uppercase tracking-widest mb-2 font-montserrat">
                                                        {item.label}
                                                    </p>
                                                    <p className="text-luxury-900 font-semibold text-base sm:text-lg font-playfair">
                                                        {certificate[item.key] || 'N/A'}
                                                    </p>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="font-playfair text-lg sm:text-xl font-semibold text-luxury-900 mb-4 pt-4 border-t border-luxury-100">All Details</h3>
                                        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                                            {[
                                                { label: 'Report Number', key: 'REPORT NUMBER' },
                                                { label: 'Report Date', key: 'REPORT DATE' },
                                                { label: 'Polish', key: 'POLISH' },
                                                { label: 'Symmetry', key: 'SYMMETRY' },
                                                { label: 'Measurements', key: 'Measurements' },
                                                { label: 'Table Size', key: 'Table Size' },
                                                { label: 'Total Depth', key: 'Total Depth' },
                                                { label: 'Crown Height', key: 'Crown Height' },
                                                { label: 'Pavilion Depth', key: 'Pavilion Depth' },
                                                { label: 'Girdle Thickness', key: 'Girdle Thickness' },
                                                { label: 'Culet', key: 'Culet' },
                                                { label: 'Fluorescence', key: 'FLUORESCENCE' },
                                            ].map((item, idx) => (
                                                <motion.div
                                                    key={item.key}
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                                                    className="bg-luxury-50 p-3 sm:p-4 rounded-lg border border-luxury-100 hover:border-luxury-300 hover:bg-luxury-100 transition-all"
                                                >
                                                    <p className="text-xs font-semibold text-luxury-600 uppercase tracking-wider mb-1.5 font-montserrat">
                                                        {item.label}
                                                    </p>
                                                    <p className="text-luxury-800 text-sm font-medium font-montserrat">
                                                        {certificate[item.key] || 'N/A'}
                                                    </p>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                    {certificate['Inscription(s)'] && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ duration: 0.3, delay: 0.8 }}
                                            className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-luxury-200"
                                        >
                                            <p className="text-xs font-semibold text-luxury-600 uppercase tracking-wider mb-2 font-montserrat">
                                                Inscription(s)
                                            </p>
                                            <p className="font-montserrat text-luxury-700 text-sm">
                                                {certificate['Inscription(s)'].replace(/<br>/g, ', ')}
                                            </p>
                                        </motion.div>
                                    )}
                                    {certificate['COMMENTS'] && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ duration: 0.3, delay: 0.9 }}
                                            className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-luxury-200"
                                        >
                                            <p className="text-xs font-semibold text-luxury-600 uppercase tracking-wider mb-2 flex items-center gap-2 font-montserrat">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zm-11-1a1 1 0 100 2 1 1 0 000-2zM8 7a1 1 0 100 2 1 1 0 000-2zm4 0a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                                                </svg>
                                                Comments
                                            </p>
                                            <p className="font-montserrat text-luxury-700 leading-relaxed text-sm">{certificate['COMMENTS'].trim()}</p>
                                        </motion.div>
                                    )}
                                </div>
                            </Card>
                        </motion.div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
