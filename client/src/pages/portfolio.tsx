import { motion } from "framer-motion";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import CircuitBackground from "@/components/ui/circuit-background";

const techStartupImg = "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800";
const ecommerceImg = "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=800";
const mobileAppImg = "https://images.pexels.com/photos/47261/pexels-photo-47261.jpeg?auto=compress&cs=tinysrgb&w=800";
const corporateImg = "https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800";
const portfolioImg = "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Web Design", "Development", "Branding", "UI/UX"];

  const projects = [
    {
      title: "Tech Startup Landing Page",
      description: "Modern, conversion-focused landing page for a SaaS startup",
      image: techStartupImg,
      category: "Web Design",
      tags: ["UI/UX", "Web Design", "Development"],
    },
    {
      title: "Ecommerce Store Demo",
      description: "Full-featured online store with seamless checkout experience",
      image: ecommerceImg,
      category: "Development",
      tags: ["Development", "Web Design", "Branding"],
    },
    {
      title: "Mobile App Interface",
      description: "Sleek and intuitive mobile application design",
      image: mobileAppImg,
      category: "UI/UX",
      tags: ["UI/UX", "Mobile Design"],
    },
    {
      title: "Corporate Website",
      description: "Professional business website with integrated CMS",
      image: corporateImg,
      category: "Web Design",
      tags: ["Web Design", "Development", "Branding"],
    },
    {
      title: "Creative Portfolio",
      description: "Artistic portfolio showcasing creative work",
      image: portfolioImg,
      category: "Branding",
      tags: ["Branding", "Web Design", "UI/UX"],
    },
    {
      title: "Tech Platform Dashboard",
      description: "Data-driven dashboard with real-time analytics",
      image: techStartupImg,
      category: "Development",
      tags: ["Development", "UI/UX"],
    },
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(filter));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen pt-20">
      <section className="py-20 lg:py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <CircuitBackground />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background z-[1]" />
        
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-4 py-2 rounded-full bg-violet-600/20 backdrop-blur-sm border border-violet-600/30 text-sm font-medium text-violet-300 inline-block mb-6">
              Our Work
            </span>
            <h1 className="text-2xl sm:text-4xl lg:text-6xl font-heading font-bold tracking-tight mb-4 md:mb-6 px-4 text-white">
              Featured <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">Projects</span>
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed px-4">
              Explore our portfolio of stunning digital experiences crafted for diverse clients
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-3 mb-16"
          >
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setFilter(category)}
                variant={filter === category ? "default" : "outline"}
                className={`rounded-xl px-6 ${
                  filter === category
                    ? "bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 text-white"
                    : ""
                }`}
                data-testid={`button-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </Button>
            ))}
          </motion.div>

          <motion.div
            key={filter}
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="overflow-hidden rounded-2xl hover-elevate active-elevate-2 transition-all duration-300 group h-full" data-testid={`card-project-${index}`}>
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Button
                        size="sm"
                        variant="outline"
                        className="rounded-xl bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
                      >
                        View Details
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-heading font-semibold mb-2" data-testid={`text-project-title-${index}`}>{project.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-violet-600/10 via-purple-600/10 to-blue-600/10 text-violet-600 dark:text-violet-400 border border-violet-600/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-muted-foreground text-lg">
                No projects found in this category
              </p>
            </motion.div>
          )}
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl lg:text-5xl font-heading font-bold tracking-tight mb-6">
              Let's Create Your Success Story
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
              Ready to join our portfolio of successful projects? Contact us today to get started.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 text-white hover:opacity-90 rounded-xl px-8 text-base"
              data-testid="button-start-your-project"
            >
              Start Your Project
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
