
import { useParams } from 'react-router-dom';
import Layout from '@/components/Layout';
import SEOHead from '@/components/SEOHead';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BlogPostData {
  title: string;
  date: string;
  readTime: string;
  category: string;
  content: string;
  description: string;
}

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();

  // Mock blog post data - in a real app, this would come from a CMS or API
  const blogPosts: Record<string, BlogPostData> = {
    "convert-3dm-to-glb-online": {
      title: "Convert 3DM to GLB Online: The Complete Guide",
      date: "2024-06-10",
      readTime: "5 min read",
      category: "Tutorial",
      content: `
        <p>Converting 3DM files to GLB format has become essential for modern 3D workflows. Whether you're a designer, developer, or 3D artist, understanding this conversion process can significantly improve your productivity and expand your creative possibilities.</p>

        <h2>What is 3DM Format?</h2>
        <p>3DM is the native file format for Rhino 3D, a powerful NURBS-based modeling software widely used in industrial design, architecture, and jewelry design. These files contain detailed geometric information, including curves, surfaces, and solid objects.</p>

        <h2>Why Convert to GLB?</h2>
        <p>GLB (Binary glTF) is the binary version of the Graphics Language Transmission Format, designed specifically for efficient transmission and loading of 3D scenes and models. Here's why it's become the standard for web 3D:</p>

        <ul>
          <li><strong>Compact file size:</strong> GLB files are typically much smaller than their source counterparts</li>
          <li><strong>Fast loading:</strong> Optimized for quick transmission over networks</li>
          <li><strong>Wide support:</strong> Compatible with most modern 3D viewers and frameworks</li>
          <li><strong>Material preservation:</strong> Maintains textures and material properties</li>
        </ul>

        <h2>Step-by-Step Conversion Process</h2>
        <p>Using Gemtrix, converting your 3DM files to GLB format is straightforward:</p>

        <ol>
          <li><strong>Upload your files:</strong> Drag and drop your 3DM files into the converter</li>
          <li><strong>Automatic processing:</strong> Our servers handle the conversion with optimized algorithms</li>
          <li><strong>Download results:</strong> Get your GLB files ready for immediate use</li>
        </ol>

        <h2>Best Practices for 3DM to GLB Conversion</h2>
        <p>To ensure the best results when converting your files:</p>

        <ul>
          <li>Optimize your 3DM models before conversion by removing unnecessary details</li>
          <li>Consider the target platform and adjust quality settings accordingly</li>
          <li>Test converted files in your target environment</li>
          <li>Keep backups of your original 3DM files</li>
        </ul>

        <h2>Common Use Cases</h2>
        <p>GLB files converted from 3DM are perfect for:</p>
        <ul>
          <li>Web-based 3D viewers and configurators</li>
          <li>Augmented Reality (AR) applications</li>
          <li>Virtual Reality (VR) experiences</li>
          <li>E-commerce product visualization</li>
          <li>Interactive presentations and portfolios</li>
        </ul>

        <p>Converting 3DM to GLB opens up new possibilities for sharing and displaying your 3D work across platforms and devices. With Gemtrix's streamlined conversion process, you can focus on creating while we handle the technical details.</p>
      `,
      description: "Learn everything you need to know about converting Rhino 3DM files to GLB format for web and AR applications."
    },
    "why-use-glb-for-web-3d": {
      title: "Why Use GLB for Web 3D? Benefits and Use Cases",
      date: "2024-06-08",
      readTime: "4 min read",
      category: "Technology",
      content: `
        <p>The web has evolved dramatically over the past decade, and 3D content is now a crucial part of modern digital experiences. Among the various 3D formats available, GLB has emerged as the clear winner for web applications. Let's explore why.</p>

        <h2>The Evolution of Web 3D</h2>
        <p>Web 3D has come a long way from the early days of VRML and Flash. Today's standards like WebGL and WebXR have made it possible to deliver console-quality 3D experiences directly in web browsers. However, the choice of 3D format can make or break the user experience.</p>

        <h2>What Makes GLB Special?</h2>
        <p>GLB (Binary glTF) was specifically designed for the modern web. Unlike traditional 3D formats that were created for desktop applications, GLB prioritizes:</p>

        <ul>
          <li><strong>Transmission efficiency:</strong> Compact binary format reduces download times</li>
          <li><strong>Runtime performance:</strong> Optimized for real-time rendering</li>
          <li><strong>Standardization:</strong> Backed by the Khronos Group, ensuring wide adoption</li>
          <li><strong>Extensibility:</strong> Support for PBR materials, animations, and custom extensions</li>
        </ul>

        <h2>Performance Benefits</h2>
        <p>GLB files offer significant performance advantages:</p>

        <h3>File Size Optimization</h3>
        <p>GLB files are typically 50-80% smaller than equivalent formats like OBJ or FBX, leading to faster page loads and better user experience.</p>

        <h3>Parsing Speed</h3>
        <p>The binary format allows for extremely fast parsing compared to text-based formats, reducing the time from download to display.</p>

        <h3>Memory Efficiency</h3>
        <p>GLB's structure allows for efficient memory usage in web browsers, crucial for mobile devices with limited resources.</p>

        <h2>Industry Adoption</h2>
        <p>Major platforms and frameworks have embraced GLB:</p>
        <ul>
          <li>Three.js - Native GLB support</li>
          <li>Babylon.js - Optimized GLB loader</li>
          <li>WebXR - Recommended format</li>
          <li>AR platforms - Apple ARKit, Google ARCore</li>
        </ul>

        <h2>Real-World Use Cases</h2>
        <p>GLB excels in various applications:</p>

        <h3>E-commerce</h3>
        <p>Product visualization with realistic materials and lighting, allowing customers to examine products from every angle.</p>

        <h3>Education</h3>
        <p>Interactive 3D models for teaching complex concepts in medicine, engineering, and science.</p>

        <h3>Marketing</h3>
        <p>Immersive brand experiences and product launches that engage audiences like never before.</p>

        <h3>Architecture</h3>
        <p>Virtual building tours and interactive floor plans that help clients visualize spaces.</p>

        <p>The choice of GLB for web 3D applications isn't just about technical specifications—it's about delivering experiences that load quickly, run smoothly, and work across all devices and platforms. As the web continues to evolve towards more immersive experiences, GLB provides the foundation for that future.</p>
      `,
      description: "Discover why GLB has become the standard format for 3D content on the web and its advantages over other formats."
    }
    // Add more blog posts as needed
  };

  const post = blogPosts[slug || ''] || {
    title: "Post Not Found",
    content: "<p>This blog post could not be found. Please check the URL or return to the blog listing.</p>",
    date: new Date().toISOString(),
    readTime: "1 min read",
    category: "Error",
    description: "Blog post not found"
  };

  return (
    <Layout>
      <SEOHead
        title={post.title}
        description={post.description}
        keywords={`${post.title}, 3D conversion, GLB, 3DM, Rhino, web 3D`}
      />

      <div className="bg-gradient-to-br from-luxury-50 via-white to-luxury-50 pt-12 sm:pt-16 md:pt-20 pb-12 sm:pb-14 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Link */}
          <Link
            to="/blog"
            className="inline-flex items-center text-luxury-600 hover:text-luxury-900 font-montserrat font-medium mb-6 sm:mb-8 transition-colors text-sm sm:text-base"
          >
            <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
            Back to Blog
          </Link>

          {/* Article Header */}
          <Card className="bg-white/80 backdrop-blur-sm border border-luxury-200 mb-6 sm:mb-8">
            <CardContent className="p-5 sm:p-6 md:p-8 lg:p-12">
              <div className="mb-4 sm:mb-6">
                <span className="bg-luxury-100 text-luxury-700 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-full text-xs sm:text-sm font-montserrat font-medium">
                  {post.category}
                </span>
              </div>

              <h1 className="font-playfair text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-luxury-900 mb-4 sm:mb-5 md:mb-6 leading-tight">
                {post.title}
              </h1>

              <div className="flex items-center text-luxury-500 font-montserrat text-xs sm:text-sm">
                <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
                <span className="mx-2 sm:mx-3">•</span>
                <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
                {post.readTime}
              </div>
            </CardContent>
          </Card>

          {/* Article Content */}
          <Card className="bg-white/80 backdrop-blur-sm border border-luxury-200">
            <CardContent className="p-5 sm:p-6 md:p-8 lg:p-12">
              <div
                className="prose prose-sm sm:prose-base lg:prose-lg max-w-none font-montserrat text-luxury-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: post.content }}
                style={{
                  fontSize: 'clamp(0.95rem, 1vw + 0.5rem, 1.1rem)',
                  lineHeight: '1.75'
                }}
              />
            </CardContent>
          </Card>

          {/* Related Posts CTA */}
          <Card className="bg-gradient-to-r from-luxury-600 to-luxury-800 text-white mt-8 sm:mt-10 md:mt-12">
            <CardContent className="p-5 sm:p-6 md:p-8 text-center">
              <h3 className="font-playfair text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
                Ready to Convert Your 3D Models?
              </h3>
              <p className="font-montserrat mb-4 sm:mb-6 text-luxury-100 text-sm sm:text-base">
                Try Gemtrix's premium 3DM to GLB converter and experience the difference
              </p>
              <Link
                to="/"
                className="inline-flex items-center bg-white text-luxury-800 px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg font-montserrat font-medium hover:bg-luxury-50 transition-colors text-sm sm:text-base"
              >
                Start Converting
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default BlogPost;
