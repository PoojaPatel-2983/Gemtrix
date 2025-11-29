import Layout from '@/components/Layout';
import SEOHead from '@/components/SEOHead';
import CommonButton from '@/components/CommonButton';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Zap, Shield, Download, Star } from 'lucide-react';
import FileUpload from '@/components/UploadToS3';
import { motion } from 'framer-motion';
import { 
  combineSchemas, 
  gemtrixOrganizationSchema, 
  gemtrixSoftwareSchema,
  generateWebsiteSchema,
  generateBreadcrumbSchema
} from '@/lib/schema';

const Index = () => {
  const websiteSchema = generateWebsiteSchema(
    "Gemtrix",
    "https://gemtrix.com",
    "Convert 3DM files to GLB format online with precision and elegance"
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://gemtrix.com" }
  ]);

  const schemas = combineSchemas(
    websiteSchema,
    gemtrixOrganizationSchema,
    gemtrixSoftwareSchema,
    breadcrumbSchema
  );

  return (
    <Layout>
      <SEOHead
        title="Gemtrix - Convert 3DM to GLB Online | Free Premium 3D Model Converter 2025"
        description="Convert 3DM files to GLB format online with Gemtrix. Fast, secure, and 100% free 3D model converter for Rhino files. Perfect for web, AR, and VR applications. No registration required."
        keywords="3DM to GLB converter, Rhino to GLB, convert 3D online, online 3D model converter, GLB file converter, Rhino 3D models, free 3D converter, 3DM converter, web 3D, AR VR 3D models"
        canonical="https://gemtrix.com/"
        schema={schemas}
      />

      {/* Hero Section */}
      {/* <section className="bg-gradient-to-br from-luxury-50 via-white to-luxury-50 pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="font-playfair text-5xl md:text-7xl font-bold text-luxury-900 mb-6 leading-tight">
              Convert <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-600 to-luxury-800">3DM</span> to <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-600 to-luxury-800">GLB</span>
            </h1>
            <p className="font-montserrat text-xl text-luxury-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Transform your Rhino 3D models into web-ready GLB files with precision and style. 
              The premium choice for designers, developers, and 3D professionals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
            
              <Button 
                variant="outline" 
                asChild
                className="border-luxury-300 text-luxury-700 hover:bg-luxury-50 px-4 py-2 text-ms font-montserrat font-medium rounded-xl"
              >
                <Link to="/how-it-works">Learn How</Link>
              </Button>
            </div>
          </div>
        </div>
      </section> */}

    

      {/* Converter Tool Section */}
      <section id="converter" className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-luxury-50 via-white to-luxury-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-10 md:mb-12"
          >
            <motion.h1 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-luxury-900 mb-4 sm:mb-5 md:mb-6 leading-tight px-2"
            >
              Convert <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-600 to-luxury-800">3DM</span> to <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-600 to-luxury-800">GLB</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="font-montserrat text-base sm:text-lg md:text-xl text-luxury-600 max-w-2xl mx-auto px-4"
            >
              Upload your 3DM files and get GLB outputs ready for web, AR, and VR applications
            </motion.p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <FileUpload />
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12 md:mb-16"
          >
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-900 mb-4 sm:mb-6 px-4">
              Trusted by Professionals
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="bg-luxury-50/50 border border-luxury-200 h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-5 sm:p-6">
                    <div className="flex mb-3 sm:mb-4">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="font-montserrat text-sm sm:text-base text-luxury-700 mb-3 sm:mb-4 italic leading-relaxed">
                      "Gemtrix has streamlined our 3D workflow significantly. The quality of GLB exports is exceptional."
                    </p>
                    <div className="flex items-center">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-luxury-400 to-luxury-600 rounded-full flex items-center justify-center mr-2 sm:mr-3">
                        <span className="text-white font-montserrat font-semibold text-sm sm:text-base">
                          {String.fromCharCode(64 + i)}
                        </span>
                      </div>
                      <div>
                        <p className="font-montserrat font-semibold text-luxury-900 text-sm sm:text-base">Alex Designer</p>
                        <p className="font-montserrat text-xs sm:text-sm text-luxury-600">3D Artist</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

        {/* Features Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12 md:mb-16"
          >
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-900 mb-4 sm:mb-6 px-4">
              Why Choose Gemtrix?
            </h2>
            <p className="font-montserrat text-base sm:text-lg md:text-xl text-luxury-600 max-w-2xl mx-auto px-4">
              Experience the perfect blend of technology and luxury in 3D file conversion
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              { icon: Zap, title: 'Lightning Fast', description: 'Convert your 3DM files to GLB format in seconds with our optimized processing engine' },
              { icon: Shield, title: 'Secure & Private', description: 'Your files are processed securely and deleted automatically. We never store your 3D models' },
              { icon: Download, title: 'High Quality', description: 'Maintain the integrity of your 3D models with our precision conversion algorithms' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <Card className="bg-white/80 backdrop-blur-sm border border-luxury-200 hover:shadow-xl transition-all duration-300 group h-full">
                  <CardContent className="p-6 sm:p-8 text-center">
                    <motion.div 
                      className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-luxury-100 to-luxury-200 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <feature.icon className="h-7 w-7 sm:h-8 sm:w-8 text-luxury-600" />
                    </motion.div>
                    <h3 className="font-playfair text-xl sm:text-2xl font-semibold text-luxury-900 mb-3 sm:mb-4">{feature.title}</h3>
                    <p className="font-montserrat text-sm sm:text-base text-luxury-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-luxury-600 to-luxury-800">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 px-2">
            Ready to Transform Your 3D Models?
          </h2>
          <p className="font-montserrat text-base sm:text-lg md:text-xl text-luxury-100 mb-6 sm:mb-8 px-4">
            Join thousands of professionals who trust Gemtrix for their 3D conversion needs
          </p>
          <CommonButton
            to="#converter"
            variant="secondary"
            size="lg"
            icon={ArrowRight}
            iconPosition="right"
            className="bg-white text-luxury-800 hover:bg-luxury-50 text-sm sm:text-base"
          >
            Get Started Now
          </CommonButton>
        </motion.div>
      </section>
    </Layout>
  );
};

export default Index;
