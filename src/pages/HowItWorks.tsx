
import Layout from '@/components/Layout';
import SEOHead from '@/components/SEOHead';
import { Card, CardContent } from '@/components/ui/card';
import { UploadCloud, Sparkles, PackageCheck, CheckCircle2, FileUp, Zap, Box } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  combineSchemas,
  gemtrixOrganizationSchema,
  generateBreadcrumbSchema,
  generateHowToSchema
} from '@/lib/schema';

const HowItWorks = () => {
  const steps = [
    {
      icon: UploadCloud,
      title: "Upload Your 3DM Files",
      description: "Simply drag and drop your Rhino 3D (.3dm) files or click to browse and select them from your device.",
      details: ["Supports multiple file uploads", "Drag and drop interface", "Secure file handling"],
      visual: "upload"
    },
    {
      icon: Sparkles,
      title: "Automatic Processing",
      description: "Our advanced algorithms process your 3DM files and convert them to optimized GLB format.",
      details: ["Preserves model geometry", "Optimizes for web performance", "Maintains material properties"],
      visual: "process"
    },
    {
      icon: PackageCheck,
      title: "Download GLB Files",
      description: "Download your converted GLB files ready for use in web applications, AR, VR, and more.",
      details: ["High-quality output", "Web-ready format", "Compatible with all major platforms"],
      visual: "download"
    }
  ];

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://gemtrix.com" },
    { name: "How It Works", url: "https://gemtrix.com/how-it-works" }
  ]);

  const howToSchema = generateHowToSchema(
    "How to Convert 3DM to GLB",
    "Learn how to convert your Rhino 3D files to web-ready GLB format in 3 simple steps",
    [
      {
        name: "Upload Your 3DM Files",
        text: "Drag and drop your Rhino 3D (.3dm) files or click to browse and select them from your device. Supports multiple file uploads with secure file handling."
      },
      {
        name: "Automatic Processing",
        text: "Our advanced algorithms process your 3DM files and convert them to optimized GLB format while preserving model geometry and material properties."
      },
      {
        name: "Download GLB Files",
        text: "Download your converted GLB files ready for use in web applications, AR, VR, and more. High-quality output compatible with all major platforms."
      }
    ]
  );

  const schemas = combineSchemas(
    breadcrumbSchema,
    howToSchema,
    gemtrixOrganizationSchema
  );

  return (
    <Layout>
      <SEOHead
        title="How It Works - 3DM to GLB Conversion Process | Gemtrix"
        description="Learn how to convert your 3DM files to GLB format in 3 simple steps. Fast, secure, and high-quality 3D model conversion with Gemtrix. Upload, process, and download in minutes."
        keywords="how to convert 3DM to GLB, 3D model conversion process, Rhino to GLB tutorial, 3DM to GLB guide, convert Rhino files"
        canonical="https://gemtrix.com/how-it-works"
        schema={schemas}
      />

      <div className="bg-gradient-to-br from-luxury-50 via-white to-luxury-50 pt-12 sm:pt-16 md:pt-20 pb-12 sm:pb-14 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12 md:mb-16"
          >
            <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-luxury-900 mb-4 sm:mb-5 md:mb-6 px-2">
              How It Works
            </h1>
            <p className="font-montserrat text-base sm:text-lg md:text-xl text-luxury-600 max-w-3xl mx-auto leading-relaxed px-4">
              Convert your 3DM files to GLB format in three simple steps.
              Our streamlined process ensures quality results every time.
            </p>
          </motion.div>

          {/* Steps */}
          <div className="space-y-8 sm:space-y-10 md:space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card className="bg-white/80 backdrop-blur-sm border border-luxury-200 overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-0">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                      {/* Content */}
                      <div className="p-5 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-center">
                        <div className="flex items-center mb-4 sm:mb-5 md:mb-6">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-luxury-600 to-luxury-800 rounded-xl sm:rounded-2xl flex items-center justify-center mr-3 sm:mr-4 md:mr-6">
                            <step.icon className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-white" />
                          </div>
                          <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-luxury-100 rounded-full flex items-center justify-center">
                            <span className="font-playfair text-xl sm:text-2xl font-bold text-luxury-700">
                              {index + 1}
                            </span>
                          </div>
                        </div>

                        <h2 className="font-playfair text-xl sm:text-2xl md:text-3xl font-bold text-luxury-900 mb-3 sm:mb-4">
                          {step.title}
                        </h2>

                        <p className="font-montserrat text-sm sm:text-base md:text-lg text-luxury-600 mb-4 sm:mb-5 md:mb-6 leading-relaxed">
                          {step.description}
                        </p>

                        <ul className="space-y-2 sm:space-y-3">
                          {step.details.map((detail, detailIndex) => (
                            <li key={detailIndex} className="flex items-center">
                              <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 mr-2 sm:mr-3 flex-shrink-0" />
                              <span className="font-montserrat text-sm sm:text-base text-luxury-700">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Visual */}
                      <div className="bg-gradient-to-br from-luxury-50 via-luxury-100 to-luxury-200 p-6 sm:p-8 lg:p-12 flex items-center justify-center min-h-[250px] sm:min-h-[300px] lg:min-h-0 relative overflow-hidden">
                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-10">
                          <div className="absolute inset-0" style={{
                            backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(120, 53, 15) 1px, transparent 0)',
                            backgroundSize: '40px 40px'
                          }}></div>
                        </div>

                        <div className="w-full max-w-[280px] sm:max-w-sm relative z-10">
                          {step.visual === 'upload' && (
                            <div className="relative">
                              {/* Animated Upload Illustration */}
                              <div className="aspect-square bg-white rounded-3xl shadow-2xl p-6 sm:p-8 flex flex-col items-center justify-center relative overflow-hidden">
                                {/* Dotted Border Animation */}
                                <div className="absolute inset-4 border-4 border-dashed border-luxury-300 rounded-2xl"></div>

                                {/* Cloud Icon with Upload Arrow */}
                                <motion.div
                                  animate={{ y: [0, -10, 0] }}
                                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                  className="relative"
                                >
                                  <div className="w-24 h-24 sm:w-28 sm:h-28 bg-gradient-to-br from-luxury-500 to-luxury-700 rounded-full flex items-center justify-center shadow-lg">
                                    <UploadCloud className="h-12 w-12 sm:h-14 sm:w-14 text-white" strokeWidth={2} />
                                  </div>
                                </motion.div>
                              </div>
                            </div>
                          )}

                          {step.visual === 'process' && (
                            <div className="relative">
                              {/* Processing Animation */}
                              <div className="aspect-square bg-white rounded-3xl shadow-2xl p-6 sm:p-8 flex flex-col items-center justify-center relative overflow-hidden">
                                {/* Gradient Background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-luxury-50 to-luxury-100 opacity-50"></div>

                                {/* Central Processing Icon */}
                                <motion.div
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                  className="relative z-10"
                                >
                                  <div className="w-24 h-24 sm:w-28 sm:h-28 bg-gradient-to-br from-luxury-500 to-luxury-700 rounded-full flex items-center justify-center shadow-lg">
                                    <Sparkles className="h-12 w-12 sm:h-14 sm:w-14 text-white" strokeWidth={2} />
                                  </div>
                                </motion.div>

                                {/* Orbiting Icons */}
                                <motion.div
                                  animate={{ rotate: -360 }}
                                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                  className="absolute inset-0 flex items-center justify-center"
                                >
                                  <div className="relative w-40 h-40 sm:w-48 sm:h-48">
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg shadow-md flex items-center justify-center">
                                      <Zap className="h-4 w-4 text-white" />
                                    </div>
                                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg shadow-md flex items-center justify-center">
                                      <Zap className="h-4 w-4 text-white" />
                                    </div>
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-br from-green-500 to-green-700 rounded-lg shadow-md flex items-center justify-center">
                                      <Zap className="h-4 w-4 text-white" />
                                    </div>
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-br from-pink-500 to-pink-700 rounded-lg shadow-md flex items-center justify-center">
                                      <Zap className="h-4 w-4 text-white" />
                                    </div>
                                  </div>
                                </motion.div>

                                {/* Pulse Effect */}
                                <motion.div
                                  animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
                                  transition={{ duration: 2, repeat: Infinity }}
                                  className="absolute inset-0 flex items-center justify-center"
                                >
                                  <div className="w-32 h-32 sm:w-40 sm:h-40 bg-luxury-400 rounded-full"></div>
                                </motion.div>
                              </div>
                            </div>
                          )}

                          {step.visual === 'download' && (
                            <div className="relative">
                              {/* Download Complete Illustration */}
                              <div className="aspect-square bg-white rounded-3xl shadow-2xl p-6 sm:p-8 flex flex-col items-center justify-center relative overflow-hidden">
                                {/* Success Background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-100 opacity-50"></div>

                                {/* Central Download Icon */}
                                <motion.div
                                  initial={{ scale: 0.8, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                                  className="relative z-10"
                                >
                                  <div className="w-24 h-24 sm:w-28 sm:h-28 bg-gradient-to-br from-luxury-500 to-luxury-700 rounded-full flex items-center justify-center shadow-lg">
                                    <PackageCheck className="h-12 w-12 sm:h-14 sm:w-14 text-white" strokeWidth={2} />
                                  </div>
                                </motion.div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Features Grid */}
          <div className="mt-12 sm:mt-16 md:mt-20">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-luxury-900 text-center mb-8 sm:mb-10 md:mb-12 px-4"
            >
              What Makes Gemtrix Special
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
              {[
                {
                  title: "Batch Processing",
                  description: "Convert multiple files simultaneously to save time"
                },
                {
                  title: "No Registration",
                  description: "Start converting immediately without creating an account"
                },
                {
                  title: "Cloud Processing",
                  description: "Powerful servers handle the conversion, not your device"
                },
                {
                  title: "Quality Preservation",
                  description: "Maintain the integrity of your original 3D models"
                },
                {
                  title: "Cross-Platform",
                  description: "Works seamlessly on Windows, Mac, and mobile devices"
                },
                {
                  title: "Free to Use",
                  description: "No hidden fees or subscription requirements"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="bg-white/60 backdrop-blur-sm border border-luxury-200 hover:shadow-lg transition-all duration-300 h-full">
                    <CardContent className="p-5 sm:p-6">
                      <h3 className="font-playfair text-lg sm:text-xl font-semibold text-luxury-900 mb-2 sm:mb-3">
                        {feature.title}
                      </h3>
                      <p className="font-montserrat text-sm sm:text-base text-luxury-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HowItWorks;
