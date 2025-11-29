
import Layout from '@/components/Layout';
import SEOHead from '@/components/SEOHead';
import CommonButton from '@/components/CommonButton';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { 
  combineSchemas, 
  gemtrixOrganizationSchema,
  generateBreadcrumbSchema
} from '@/lib/schema';

const Blog = () => {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://gemtrix.com" },
    { name: "Blog", url: "https://gemtrix.com/blog" }
  ]);

  const schemas = combineSchemas(
    breadcrumbSchema,
    gemtrixOrganizationSchema
  );

  const blogPosts = [
    {
      slug: "convert-3dm-to-glb-online",
      title: "Convert 3DM to GLB Online: The Complete Guide",
      excerpt: "Learn everything you need to know about converting Rhino 3DM files to GLB format for web and AR applications.",
      date: "2024-06-10",
      readTime: "5 min read",
      category: "Tutorial"
    },
    {
      slug: "why-use-glb-for-web-3d",
      title: "Why Use GLB for Web 3D? Benefits and Use Cases",
      excerpt: "Discover why GLB has become the standard format for 3D content on the web and its advantages over other formats.",
      date: "2024-06-08",
      readTime: "4 min read",
      category: "Technology"
    },
    {
      slug: "3d-model-converter-for-designers",
      title: "3D Model Converter for Designers: Best Practices",
      excerpt: "Essential tips and best practices for designers working with 3D model conversions in their workflow.",
      date: "2024-06-05",
      readTime: "6 min read",
      category: "Design"
    },
    {
      slug: "rhino-to-web-workflow",
      title: "Streamlining Your Rhino to Web Workflow",
      excerpt: "How to optimize your 3D modeling workflow from Rhino to web deployment using modern tools and techniques.",
      date: "2024-06-02",
      readTime: "7 min read",
      category: "Workflow"
    },
    {
      slug: "future-of-3d-web",
      title: "The Future of 3D on the Web: Trends to Watch",
      excerpt: "Exploring emerging trends in web-based 3D technology and what they mean for designers and developers.",
      date: "2024-05-30",
      readTime: "5 min read",
      category: "Industry"
    },
    {
      slug: "optimizing-glb-files",
      title: "Optimizing GLB Files for Maximum Performance",
      excerpt: "Learn how to optimize your GLB files for faster loading times and better user experience.",
      date: "2024-05-28",
      readTime: "8 min read",
      category: "Performance"
    }
  ];

  return (
    <Layout>
      <SEOHead
        title="Blog - 3D Conversion Tips, Tutorials & Insights | Gemtrix"
        description="Stay updated with the latest tips, tutorials, and insights about 3D model conversion, GLB optimization, Rhino workflows, and web 3D technology from Gemtrix experts."
        keywords="3D conversion blog, GLB tutorials, Rhino tips, 3D model optimization, web 3D technology, 3DM to GLB guide"
        canonical="https://gemtrix.com/blog"
        schema={schemas}
      />

      <div className="bg-gradient-to-br from-luxury-50 via-white to-luxury-50 pt-12 sm:pt-16 md:pt-20 pb-12 sm:pb-14 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10 sm:mb-12 md:mb-16 animate-fade-in">
            <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-luxury-900 mb-4 sm:mb-5 md:mb-6 px-2">
              3D Insights & Tutorials
            </h1>
            <p className="font-montserrat text-base sm:text-lg md:text-xl text-luxury-600 max-w-3xl mx-auto leading-relaxed px-4">
              Discover the latest tips, techniques, and insights for 3D model conversion and web optimization.
            </p>
          </div>

          {/* Featured Post */}
          <Card className="bg-white/80 backdrop-blur-sm border border-luxury-200 mb-8 sm:mb-10 md:mb-12 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="bg-gradient-to-br from-luxury-100 to-luxury-200 p-6 sm:p-8 lg:p-12 flex items-center justify-center min-h-[200px] sm:min-h-[250px] lg:min-h-0">
                  <div className="w-full max-w-[250px] sm:max-w-sm">
                    <div className="aspect-video bg-gradient-to-br from-luxury-200 to-luxury-300 rounded-xl sm:rounded-2xl flex items-center justify-center">
                      <span className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-luxury-600">Featured</span>
                    </div>
                  </div>
                </div>
                <div className="p-5 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center mb-3 sm:mb-4">
                    <span className="bg-luxury-600 text-white px-2.5 py-1 sm:px-3 rounded-full text-xs sm:text-sm font-montserrat font-medium mr-2 sm:mr-3">
                      Featured
                    </span>
                    <span className="text-luxury-500 font-montserrat text-xs sm:text-sm">Tutorial</span>
                  </div>
                  <h2 className="font-playfair text-xl sm:text-2xl md:text-3xl font-bold text-luxury-900 mb-3 sm:mb-4">
                    {blogPosts[0].title}
                  </h2>
                  <p className="font-montserrat text-sm sm:text-base text-luxury-600 mb-4 sm:mb-6 leading-relaxed">
                    {blogPosts[0].excerpt}
                  </p>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                    <div className="flex items-center text-luxury-500 font-montserrat text-xs sm:text-sm">
                      <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
                      {new Date(blogPosts[0].date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                      <span className="mx-2">•</span>
                      {blogPosts[0].readTime}
                    </div>
                    <Link
                      to={`/blog/${blogPosts[0].slug}`}
                      className="flex items-center text-luxury-600 hover:text-luxury-900 font-montserrat font-medium transition-colors text-sm sm:text-base"
                    >
                      Read More
                      <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1.5 sm:ml-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <Card key={post.slug} className="bg-white/60 backdrop-blur-sm border border-luxury-200 hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-5 sm:p-6">
                  <div className="mb-3 sm:mb-4">
                    <span className="bg-luxury-100 text-luxury-700 px-2.5 py-1 sm:px-3 rounded-full text-xs sm:text-sm font-montserrat font-medium">
                      {post.category}
                    </span>
                  </div>

                  <h3 className="font-playfair text-lg sm:text-xl font-semibold text-luxury-900 mb-2 sm:mb-3 group-hover:text-luxury-700 transition-colors">
                    {post.title}
                  </h3>

                  <p className="font-montserrat text-luxury-600 mb-3 sm:mb-4 text-xs sm:text-sm leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-luxury-500 font-montserrat text-[10px] sm:text-xs mb-3 sm:mb-4">
                    <div className="flex items-center">
                      <Calendar className="h-2.5 w-2.5 sm:h-3 sm:w-3 mr-1" />
                      {new Date(post.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </div>
                    <span>{post.readTime}</span>
                  </div>

                  <Link
                    to={`/blog/${post.slug}`}
                    className="flex items-center text-luxury-600 hover:text-luxury-900 font-montserrat font-medium text-xs sm:text-sm transition-colors"
                  >
                    Read Article
                    <ArrowRight className="h-2.5 w-2.5 sm:h-3 sm:w-3 ml-1.5 sm:ml-2" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Newsletter CTA */}
          {/* <Card className="bg-gradient-to-r from-luxury-600 to-luxury-800 text-white mt-16">
            <CardContent className="p-8 lg:p-12 text-center">
              <h2 className="font-playfair text-3xl font-bold mb-4">
                Stay Updated
              </h2>
              <p className="font-montserrat text-xl mb-6 text-luxury-100">
                Get the latest 3D conversion tips and tutorials delivered to your inbox
              </p>
              <div className="max-w-md mx-auto flex gap-4">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg border-0 text-luxury-900 font-montserrat"
                />
                <CommonButton
                  variant="secondary"
                  className="bg-white text-luxury-800 hover:bg-luxury-50"
                >
                  Subscribe
                </CommonButton>
              </div>
            </CardContent>
          </Card> */}
        </div>
      </div>
    </Layout>
  );
};

export default Blog;
