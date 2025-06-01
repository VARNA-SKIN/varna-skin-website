import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

const Blogs = () => {
  const blogPosts = [
    {
      title: "Aesthetic Gynecology: Enhancing Feminine Wellness",
      excerpt: "Learn how modern treatments can improve intimate health and confidence with safe, effective procedures.",
      image: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=400&h=250&fit=crop",
      path: "/blogs/aesthetic-gynecology"
    },
    {
      title: "The Latest in Acne Treatment: What's New in 2025",
      excerpt: "Explore the newest advancements in acne treatment, including laser therapy and PRP that are revolutionizing skincare.",
      image: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400&h=250&fit=crop",
      path: "/blogs/acne-treatment-2025"
    },
    {
      title: "Laser Hair Removal: Myths vs. Facts",
      excerpt: "Discover the truth about laser hair removal and its benefits, debunking common misconceptions.",
      image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=400&h=250&fit=crop",
      path: "/blogs/laser-hair-removal"
    },
    {
      title: "Anti-Aging Treatments: What to Expect",
      excerpt: "A comprehensive guide to the latest anti-aging solutions, from Botox to laser therapy and everything in between.",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=250&fit=crop",
      path: "/blogs/anti-aging"
    }
  ];

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-hero-gradient py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Blog</h1>
          <p className="text-lg text-gray-700">
            Stay informed with the latest insights in dermatology and aesthetic care
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.map((post, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                <div 
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${post.image})` }}
                />
                <CardHeader>
                  <CardTitle className="text-xl text-primary">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <Link to={post.path}>
                    <Button 
                      variant="outline" 
                      className="hover:bg-primary hover:text-white"
                    >
                      Read More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary mb-6">
            Stay Updated
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Subscribe to our newsletter for the latest tips, treatments, and health insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button className="bg-accent hover:bg-accent/90 text-primary font-semibold px-6 py-3">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blogs;
