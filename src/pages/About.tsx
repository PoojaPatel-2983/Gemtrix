
import Layout from '@/components/Layout';
import SEOHead from '@/components/SEOHead';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Users, Award, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';
import { 
  combineSchemas, 
  gemtrixOrganizationSchema,
  generateBreadcrumbSchema
} from '@/lib/schema';

const About = () => {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://gemtrix.com" },
    { name: "About", url: "https://gemtrix.com/about" }
  ]);

  const schemas = combineSchemas(
    breadcrumbSchema,
    gemtrixOrganizationSchema
  );

  return (
    <Layout>
      <SEOHead
        title="About Gemtrix - Premium 3D Model Conversion Platform | Our Story"
        description="Learn about Gemtrix's mission to provide elegant, high-quality 3DM to GLB conversion tools for designers and developers worldwide. Discover our values, vision, and commitment to excellence."
        keywords="about Gemtrix, 3D model conversion company, Rhino GLB converter, 3D file conversion, our story, mission vision values"
        canonical="https://gemtrix.com/about"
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
              About Gemtrix
            </h1>
            <p className="font-montserrat text-base sm:text-lg md:text-xl text-luxury-600 max-w-3xl mx-auto leading-relaxed px-4">
              Crafting the future of 3D model conversion with elegance, precision, and innovation.
            </p>
          </motion.div>

          {/* Story Section */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-12 sm:mb-16 md:mb-20"
          >
            <Card className="bg-white/80 backdrop-blur-sm border border-luxury-200">
              <CardContent className="p-5 sm:p-6 md:p-8 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
                  <div>
                    <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-luxury-900 mb-4 sm:mb-5 md:mb-6">
                      Our Story
                    </h2>
                    <div className="space-y-3 sm:space-y-4 font-montserrat text-sm sm:text-base text-luxury-600 leading-relaxed">
                      <p>
                        Gemtrix was born from a simple observation: the 3D design world needed a more elegant, 
                        reliable way to convert Rhino 3DM files to web-ready GLB format.
                      </p>
                      <p>
                        As the demand for 3D content on the web grew exponentially, designers and developers 
                        found themselves struggling with complex workflows and subpar conversion tools. 
                        We saw an opportunity to change that.
                      </p>
                      <p>
                        Today, Gemtrix stands as the premium choice for professionals who refuse to compromise 
                        on quality, security, or user experience.
                      </p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-luxury-100 to-luxury-200 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex items-center justify-center min-h-[250px] sm:min-h-[300px]">
                    <div className="w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 bg-gradient-to-br from-luxury-100 to-luxury-400 rounded-full flex items-center justify-center">
                     <img src="/GEMTRIX_LOGO_Footer.png" alt="Gemtrix" className='!h-8 sm:!h-9 md:!h-10'/>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Values */}
          <div className="mb-12 sm:mb-16 md:mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-luxury-900 text-center mb-8 sm:mb-10 md:mb-12 px-4"
            >
              Our Values
            </motion.h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8">
              {[
                {
                  icon: Target,
                  title: "Precision",
                  description: "Every conversion maintains the integrity and quality of your original 3D models"
                },
                {
                  icon: Users,
                  title: "User-Centric",
                  description: "Designed by professionals, for professionals who value efficiency and quality"
                },
                {
                  icon: Award,
                  title: "Excellence",
                  description: "We set the standard for what 3D file conversion should be"
                },
                {
                  icon: Lightbulb,
                  title: "Innovation",
                  description: "Continuously evolving to meet the changing needs of the 3D community"
                }
              ].map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="bg-white/60 backdrop-blur-sm border border-luxury-200 hover:shadow-lg transition-all duration-300 group h-full">
                  <CardContent className="p-5 sm:p-6 text-center">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-luxury-100 to-luxury-200 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                      <value.icon className="h-7 w-7 sm:h-8 sm:w-8 text-luxury-600" />
                    </div>
                    <h3 className="font-playfair text-lg sm:text-xl font-semibold text-luxury-900 mb-2 sm:mb-3">
                      {value.title}
                    </h3>
                    <p className="font-montserrat text-luxury-600 text-xs sm:text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-gradient-to-r from-luxury-600 to-luxury-800 text-white">
            <CardContent className="p-6 sm:p-8 md:p-10 lg:p-12 text-center">
              <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-5 md:mb-6">
                Our Mission
              </h2>
              <p className="font-montserrat text-base sm:text-lg md:text-xl leading-relaxed max-w-4xl mx-auto px-2">
                To empower creators, designers, and developers with the most elegant and reliable 
                3D file conversion tools, bridging the gap between traditional 3D modeling and 
                modern web experiences.
              </p>
            </CardContent>
          </Card>
          </motion.div>

          {/* Stats */}
          <div className="mt-12 sm:mt-16 md:mt-20">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              {[
                { number: "100K+", label: "Files Converted" },
                { number: "50+", label: "Countries Served" },
                { number: "99.9%", label: "Uptime" }
              ].map((stat, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-900 mb-1 sm:mb-2">
                    {stat.number}
                  </div>
                  <div className="font-montserrat text-luxury-600 text-base sm:text-lg">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default About;
