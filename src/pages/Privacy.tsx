
import Layout from '@/components/Layout';
import SEOHead from '@/components/SEOHead';
import { Card, CardContent } from '@/components/ui/card';
import { 
  combineSchemas, 
  gemtrixOrganizationSchema,
  generateBreadcrumbSchema
} from '@/lib/schema';

const Privacy = () => {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://gemtrix.com" },
    { name: "Privacy Policy", url: "https://gemtrix.com/privacy" }
  ]);

  const schemas = combineSchemas(
    breadcrumbSchema,
    gemtrixOrganizationSchema
  );

  return (
    <Layout>
      <SEOHead
        title="Privacy Policy - How We Protect Your Data | Gemtrix"
        description="Read Gemtrix's privacy policy to understand how we collect, use, and protect your personal information and 3D model files. Your data security is our priority."
        keywords="privacy policy, data protection, file security, Gemtrix privacy, GDPR compliance"
        canonical="https://gemtrix.com/privacy"
        noindex={true}
        schema={schemas}
      />

      <div className="bg-gradient-to-br from-luxury-50 via-white to-luxury-50 pt-12 sm:pt-16 md:pt-20 pb-12 sm:pb-14 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h1 className="font-playfair text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-luxury-900 mb-4 sm:mb-5 md:mb-6">
              Privacy Policy
            </h1>
            <p className="font-montserrat text-sm sm:text-base md:text-lg text-luxury-600">
              Last updated: June 12, 2024
            </p>
          </div>

          <Card className="bg-white/80 backdrop-blur-sm border border-luxury-200">
            <CardContent className="p-5 sm:p-6 md:p-8 lg:p-12">
              <div className="prose prose-sm sm:prose-base lg:prose-lg max-w-none font-montserrat text-luxury-700 space-y-4 sm:space-y-5 md:space-y-6">
                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Introduction</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    At Gemtrix, we take your privacy seriously. This Privacy Policy explains how we collect, 
                    use, disclose, and safeguard your information when you use our 3DM to GLB conversion service.
                  </p>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Information We Collect</h2>
                  
                  <h3 className="font-playfair text-lg sm:text-xl font-semibold text-luxury-800 mb-2 sm:mb-3">File Information</h3>
                  <p className="text-sm sm:text-base leading-relaxed">
                    When you upload 3DM files for conversion, we temporarily process these files on our secure servers. 
                    We do not permanently store your 3D models or examine their contents beyond what is necessary for conversion.
                  </p>

                  <h3 className="font-playfair text-lg sm:text-xl font-semibold text-luxury-800 mb-2 sm:mb-3">Usage Analytics</h3>
                  <p className="text-sm sm:text-base leading-relaxed">
                    We collect anonymous usage statistics to improve our service, including:
                  </p>
                  <ul className="list-disc pl-5 sm:pl-6 space-y-1 text-sm sm:text-base">
                    <li>File sizes and conversion times</li>
                    <li>Browser type and version</li>
                    <li>Geographic location (country level only)</li>
                    <li>Pages visited and time spent on site</li>
                  </ul>

                  <h3 className="font-playfair text-lg sm:text-xl font-semibold text-luxury-800 mb-2 sm:mb-3">Contact Information</h3>
                  <p className="text-sm sm:text-base leading-relaxed">
                    If you contact us for support, we may collect your email address and any information 
                    you choose to provide in your message.
                  </p>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">How We Use Your Information</h2>
                  <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base">
                    <li>To provide and maintain our file conversion service</li>
                    <li>To improve our algorithms and user experience</li>
                    <li>To respond to customer support requests</li>
                    <li>To detect and prevent fraud or abuse</li>
                    <li>To comply with legal obligations</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">File Security and Retention</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    Your uploaded files are automatically deleted from our servers within 24 hours of upload. 
                    We use industry-standard encryption to protect files during transmission and processing.
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed">
                    <strong>We never:</strong>
                  </p>
                  <ul className="list-disc pl-5 sm:pl-6 space-y-1 text-sm sm:text-base">
                    <li>Permanently store your 3D models</li>
                    <li>Share your files with third parties</li>
                    <li>Use your models for training or research</li>
                    <li>Examine the content of your files beyond conversion needs</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Cookies and Tracking</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    We use essential cookies to ensure our website functions properly. We also use Google Analytics 
                    to understand how users interact with our site. You can disable cookies in your browser settings, 
                    though this may affect site functionality.
                  </p>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Third-Party Services</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    We use the following third-party services that may collect information:
                  </p>
                  <ul className="list-disc pl-5 sm:pl-6 space-y-1 text-sm sm:text-base">
                    <li><strong>Google Analytics:</strong> For website analytics</li>
                    <li><strong>CloudFlare:</strong> For content delivery and security</li>
                    <li><strong>Google AdSense:</strong> For displaying relevant advertisements</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Your Rights</h2>
                  <p className="text-sm sm:text-base leading-relaxed">You have the right to:</p>
                  <ul className="list-disc pl-5 sm:pl-6 space-y-1 text-sm sm:text-base">
                    <li>Request information about data we collect</li>
                    <li>Request deletion of your personal information</li>
                    <li>Opt-out of non-essential cookies</li>
                    <li>Contact us about privacy concerns</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Data Protection</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    We implement appropriate technical and organizational security measures to protect your 
                    information against unauthorized access, alteration, disclosure, or destruction.
                  </p>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Changes to This Policy</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    We may update this Privacy Policy from time to time. We will notify you of any changes 
                    by posting the new policy on this page and updating the "Last updated" date.
                  </p>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Contact Us</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    If you have any questions about this Privacy Policy, please contact us at:
                  </p>
                  <div className="bg-luxury-50 p-3 sm:p-4 rounded-lg mt-3 sm:mt-4 text-sm sm:text-base">
                    <p><strong>Email:</strong> privacy@gemtrix.com</p>
                    <p><strong>Address:</strong> 123 Tech Street, Digital City, TC 12345</p>
                  </div>
                </section>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Privacy;
