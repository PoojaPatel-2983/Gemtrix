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
    const welcomeRef = useRef<HTMLDivElement>(null);

    const searchCertificate = async () => {
        // Prevent multiple simultaneous requests
        if (loading) {
            console.warn('Request already in progress');
            return;
        }

        const trimmed = certificateNumber.trim();
        if (!trimmed) {
            setError('Please enter a certificate number');
            return;
        }

        setLoading(true);
        setError('');
        setCertificate(null);
        setNotFound(false);
        setSearching(true);

        try {
            console.log('Fetching certificate:', trimmed);
            const controller = new AbortController();
            const timeoutId = setTimeout(() => {
                console.warn('Request timeout - aborting');
                controller.abort();
            }, 70000); // 70 seconds to allow server to finish
            
            const response = await fetch(`/api/certificate/${encodeURIComponent(trimmed)}`, {
                method: 'GET',
                signal: controller.signal,
            });
            clearTimeout(timeoutId);

            console.log('Response status:', response.status);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('Response data:', data);

            if (Array.isArray(data) && data.length > 0) {
                const firstItem = data[0];
                if (firstItem.Label === 'Result' && firstItem.Value === 'Not Found') {
                    setNotFound(true);
                } else if (firstItem['REPORT NUMBER'] || firstItem.DESCRIPTION) {
                    setCertificate(firstItem);
                } else {
                    setNotFound(true);
                }
            } else if (data.error) {
                throw new Error(data.error);
            } else {
                setNotFound(true);
            }
        } catch (err) {
            console.error('Error:', err);
            setError(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
        } finally {
            setLoading(false);
            setSearching(false);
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

            <div className="bg-gradient-to-br from-luxury-50 via-white to-luxury-50 min-h-screen pt-12 sm:pt-16 md:pt-20 pb-12 sm:pb-14 md:pb-16">
                {/* Main Content */}
                <div className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 flex flex-col justify-center">
                    {/* Welcome Section */}
                    <motion.div
                        ref={welcomeRef}
                        initial={{ opacity: 1, y: 0 }}
                        animate={{
                            opacity: certificate || notFound ? 0 : 1,
                            y: certificate || notFound ? -20 : 0
                        }}
                        transition={{ duration: 0.4 }}
                        className={certificate || notFound ? 'hidden' : ''}
                    >
                        <div className="text-center mb-12">
                            <motion.h1
                                className="font-playfair text-4xl sm:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-luxury-600 to-luxury-800"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6 }}
                            >
                                Search Diamond Certificates
                            </motion.h1>
                            <motion.p
                                className="font-montserrat text-luxury-600 text-lg"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                Enter a certificate number to instantly retrieve detailed diamond information
                            </motion.p>
                        </div>
                    </motion.div>

                    {/* Search Container */}
                    <motion.div
                        className="mb-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className={`bg-white border transition-all duration-300 rounded-2xl p-1 shadow-lg ${searching
                                ? 'border-luxury-400 shadow-luxury-200'
                                : 'border-luxury-200 hover:border-luxury-300'
                            }`}>
                            <div className="flex items-center gap-3 px-6 py-4">
                                <svg className="w-5 h-5 text-luxury-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                <Input
                                    type="text"
                                    placeholder="Enter IGI certificate number"
                                    value={certificateNumber}
                                    onChange={(e) => setCertificateNumber(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    disabled={loading}
                                    className="flex-1 bg-transparent border-0 text-luxury-900 placeholder-luxury-400 text-base focus:ring-0 font-montserrat"
                                />
                                <Button
                                    onClick={searchCertificate}
                                    disabled={loading}
                                    className="bg-gradient-to-r from-luxury-600 to-luxury-800 text-white rounded-lg px-6 hover:shadow-lg hover:shadow-luxury-200 disabled:opacity-50 font-montserrat font-medium"
                                >
                                    {loading ? (
                                        <span className="flex items-center gap-2">
                                            <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                            </svg>
                                            Searching...
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                            Search
                                        </span>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Loading State */}
                    {loading && (
                        <motion.div
                            className="text-center py-12"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <div className="flex justify-center gap-2 mb-4">
                                <div className="w-2 h-2 bg-luxury-600 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                                <div className="w-2 h-2 bg-luxury-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                <div className="w-2 h-2 bg-luxury-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                            </div>
                            <p className="font-montserrat text-luxury-600">Searching certificate database...</p>
                        </motion.div>
                    )}

                    {/* Error State */}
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

                    {/* Not Found State */}
                    {notFound && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Card className="bg-white border-luxury-200 p-12 text-center shadow-lg">
                                <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h2 className="font-playfair text-2xl font-semibold text-luxury-900 mb-2">Certificate Not Found</h2>
                                <p className="font-montserrat text-luxury-600">
                                    We couldn't find a certificate with that number. Please verify the certificate number and try again.
                                </p>
                            </Card>
                        </motion.div>
                    )}

                    {/* Certificate Result */}
                    {certificate && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Card className="bg-white border-luxury-200 overflow-hidden shadow-lg">
                                {/* Certificate Header */}
                                <div className="border-b border-luxury-200 p-6">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex items-start gap-4 flex-1">
                                            <div className="w-12 h-12 bg-gradient-to-br from-luxury-600 to-luxury-800 rounded-lg flex items-center justify-center flex-shrink-0">
                                                <span className="text-white text-xl">📜</span>
                                            </div>
                                            <div>
                                                <h2 className="font-playfair text-xl font-semibold text-luxury-900">
                                                    {certificate.DESCRIPTION || 'Diamond Certificate'}
                                                </h2>
                                                <p className="font-montserrat text-luxury-600 text-sm">
                                                    Report #{certificate['REPORT NUMBER'] || 'N/A'}
                                                </p>
                                            </div>
                                        </div>
                                        {certificate['PDF_FLAG'] === 'Y' && certificate['REPORT1_PDF'] && (
                                            <a
                                                href={`https://pdf.igi.org/${certificate['REPORT1_PDF']}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-4 py-2 bg-gradient-to-r from-luxury-600 to-luxury-800 text-white rounded-lg font-montserrat font-medium text-sm hover:shadow-lg hover:shadow-luxury-200 transition flex items-center gap-2 flex-shrink-0"
                                            >
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1.3A4.5 4.5 0 1113.5 13H11V9.413l1.293 1.293a1 1 0 001.414-1.414l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13H5.5z" />
                                                </svg>
                                                View PDF
                                            </a>
                                        )}
                                    </div>
                                </div>

                                {/* Certificate Info Grid */}
                                <div className="p-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {[
                                            { label: 'Report Number', key: 'REPORT NUMBER', highlight: true },
                                            { label: 'Report Date', key: 'REPORT DATE' },
                                            { label: 'Shape & Cut', key: 'SHAPE AND CUT' },
                                            { label: 'Carat Weight', key: 'CARAT WEIGHT', highlight: true },
                                            { label: 'Color Grade', key: 'COLOR GRADE', highlight: true },
                                            { label: 'Clarity Grade', key: 'CLARITY GRADE', highlight: true },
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
                                                transition={{ duration: 0.3, delay: idx * 0.05 }}
                                                className="bg-luxury-50 p-4 rounded-lg hover:bg-luxury-100 transition border border-luxury-200"
                                            >
                                                <p className="text-xs font-semibold text-luxury-600 uppercase tracking-wider mb-2 font-montserrat">
                                                    {item.label}
                                                </p>
                                                <p className={`${item.highlight ? 'text-luxury-800 font-semibold text-base font-playfair' : 'text-luxury-700 text-sm font-montserrat'}`}>
                                                    {certificate[item.key] || 'N/A'}
                                                </p>
                                            </motion.div>
                                        ))}
                                    </div>

                                    {/* Inscriptions */}
                                    {certificate['Inscription(s)'] && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ duration: 0.3, delay: 0.8 }}
                                            className="mt-6 pt-6 border-t border-luxury-200"
                                        >
                                            <p className="text-xs font-semibold text-luxury-600 uppercase tracking-wider mb-2 font-montserrat">
                                                Inscription(s)
                                            </p>
                                            <p className="font-montserrat text-luxury-700">
                                                {certificate['Inscription(s)'].replace(/<br>/g, ', ')}
                                            </p>
                                        </motion.div>
                                    )}

                                    {/* Comments */}
                                    {certificate['COMMENTS'] && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ duration: 0.3, delay: 0.9 }}
                                            className="mt-6 pt-6 border-t border-luxury-200"
                                        >
                                            <p className="text-xs font-semibold text-luxury-600 uppercase tracking-wider mb-2 flex items-center gap-2 font-montserrat">
                                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zm-11-1a1 1 0 100 2 1 1 0 000-2zM8 7a1 1 0 100 2 1 1 0 000-2zm4 0a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                                                </svg>
                                                Comments
                                            </p>
                                            <p className="font-montserrat text-luxury-700 leading-relaxed">{certificate['COMMENTS'].trim()}</p>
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
