
import Layout from '@/components/Layout';
import SEOHead from '@/components/SEOHead';
import { Card, CardContent } from '@/components/ui/card';
import { 
  combineSchemas, 
  gemtrixOrganizationSchema,
  generateBreadcrumbSchema
} from '@/lib/schema';

const Terms = () => {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://gemtrix.com" },
    { name: "Terms of Service", url: "https://gemtrix.com/terms" }
  ]);

  const schemas = combineSchemas(
    breadcrumbSchema,
    gemtrixOrganizationSchema
  );

  return (
    <Layout>
      <SEOHead
        title="Terms of Service - User Agreement | Gemtrix"
        description="Read Gemtrix's terms of service to understand the rules and guidelines for using our 3DM to GLB conversion service. Know your rights and responsibilities."
        keywords="terms of service, user agreement, Gemtrix terms, service conditions, legal terms"
        canonical="https://gemtrix.com/terms"
        noindex={true}
        schema={schemas}
      />

      <div className="bg-gradient-to-br from-luxury-50 via-white to-luxury-50 pt-12 sm:pt-16 md:pt-20 pb-12 sm:pb-14 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h1 className="font-playfair text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-luxury-900 mb-4 sm:mb-5 md:mb-6">
              Terms of Service
            </h1>
            <p className="font-montserrat text-sm sm:text-base md:text-lg text-luxury-600">
              Last updated: June 12, 2024
            </p>
          </div>

          <Card className="bg-white/80 backdrop-blur-sm border border-luxury-200">
            <CardContent className="p-5 sm:p-6 md:p-8 lg:p-12">
              <div className="prose prose-sm sm:prose-base lg:prose-lg max-w-none font-montserrat text-luxury-700 space-y-4 sm:space-y-5 md:space-y-6">
                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Acceptance of Terms</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    By accessing and using Gemtrix's 3DM to GLB conversion service, you accept and agree to be bound 
                    by the terms and provision of this agreement. If you do not agree to abide by the above, 
                    please do not use this service.
                  </p>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Description of Service</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    Gemtrix provides an online service for converting 3DM files to GLB format. The service is 
                    provided "as is" and we reserve the right to modify or discontinue the service at any time 
                    without notice.
                  </p>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">User Responsibilities</h2>
                  
                  <h3 className="font-playfair text-lg sm:text-xl font-semibold text-luxury-800 mb-2 sm:mb-3">Acceptable Use</h3>
                  <p className="text-sm sm:text-base leading-relaxed">You agree to use our service only for lawful purposes and in accordance with these Terms. You agree not to:</p>
                  <ul className="list-disc pl-5 sm:pl-6 space-y-1 text-sm sm:text-base">
                    <li>Upload files containing malicious code or viruses</li>
                    <li>Attempt to interfere with or disrupt our servers</li>
                    <li>Use the service for any illegal or unauthorized purpose</li>
                    <li>Upload copyrighted material without proper authorization</li>
                    <li>Attempt to reverse engineer our conversion algorithms</li>
                  </ul>

                  <h3 className="font-playfair text-lg sm:text-xl font-semibold text-luxury-800 mb-2 sm:mb-3">File Ownership</h3>
                  <p className="text-sm sm:text-base leading-relaxed">
                    You retain full ownership of all files you upload to our service. You represent and warrant 
                    that you have all necessary rights to upload and convert the files you submit.
                  </p>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Service Limitations</h2>
                  <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base">
                    <li><strong>File Size:</strong> Maximum file size per upload is 100MB</li>
                    <li><strong>File Types:</strong> Only .3dm files are supported for conversion</li>
                    <li><strong>Processing Time:</strong> Conversion times may vary based on file complexity</li>
                    <li><strong>Availability:</strong> Service availability is not guaranteed 24/7</li>
                  </ul>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Intellectual Property</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    The Gemtrix service, including its design, graphics, text, and software, is protected by 
                    copyright, trademark, and other intellectual property laws. You may not copy, modify, 
                    distribute, or create derivative works of our service without written permission.
                  </p>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Privacy and Data Security</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    Your privacy is important to us. Our Privacy Policy, which also governs your use of the 
                    service, can be found on our Privacy Policy page. By using our service, you consent to 
                    the collection and use of information as outlined in our Privacy Policy.
                  </p>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Disclaimer of Warranties</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    The service is provided "as is" without any warranties, express or implied. We do not 
                    warrant that the service will be uninterrupted, error-free, or completely secure. 
                    You use the service at your own risk.
                  </p>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Limitation of Liability</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    In no event shall Gemtrix be liable for any indirect, incidental, special, consequential, 
                    or punitive damages, including without limitation, loss of profits, data, use, goodwill, 
                    or other intangible losses, resulting from your use of the service.
                  </p>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Termination</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    We may terminate or suspend your access to our service immediately, without prior notice 
                    or liability, for any reason whatsoever, including without limitation if you breach the Terms.
                  </p>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Changes to Terms</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    We reserve the right, at our sole discretion, to modify or replace these Terms at any time. 
                    If a revision is material, we will try to provide at least 30 days notice prior to any new 
                    terms taking effect.
                  </p>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Governing Law</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    These Terms shall be interpreted and governed by the laws of the jurisdiction in which 
                    Gemtrix operates, without regard to its conflict of law provisions.
                  </p>
                </section>

                <section>
                  <h2 className="font-playfair text-xl sm:text-2xl font-bold text-luxury-900 mb-3 sm:mb-4">Contact Information</h2>
                  <p className="text-sm sm:text-base leading-relaxed">
                    If you have any questions about these Terms of Service, please contact us at:
                  </p>
                  <div className="bg-luxury-50 p-3 sm:p-4 rounded-lg mt-3 sm:mt-4 text-sm sm:text-base">
                    <p><strong>Email:</strong> legal@gemtrix.com</p>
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

export default Terms;
