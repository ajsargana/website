import { motion } from "framer-motion";
import { Code, Palette, Search, Smartphone, TrendingUp, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { WebGLShader } from "@/components/ui/webgl-shader";
import { DraggableCardBody, DraggableCardContainer } from "@/components/ui/draggable-card";

const RandomQuote = () => {
  const quotes = [
    "The first rule of Fight Club is: you do not talk about Fight Club.",
    "That's what I do. I drink, and I know things.",
    "What's in the box!?",
    "Oh, you think darkness is your ally. But you merely adopted the dark; I was born in it, molded by it.",
    "You either die a hero, or you live long enough to see yourself become the villain.",
  ];

  const [quote, setQuote] = useState("");

  useEffect(() => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(randomQuote);
  }, []);

  return (
    <p className="absolute top-1/2 mx-auto max-w-2xl -translate-y-3/4 text-center text-lg md:text-2xl lg:text-4xl font-black text-white/20 px-6 z-0">
      {quote}
    </p>
  );
};

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const services = [
    {
      icon: Palette,
      title: "Web Design",
      description: "Create visually stunning and user-friendly designs that captivate your audience and reflect your brand identity.",
      features: [
        "Custom UI/UX Design",
        "Responsive Layouts",
        "Brand Identity Integration",
        "Design Systems",
      ],
      color: "from-pink-500 to-violet-600",
    },
    {
      icon: Code,
      title: "Web Development",
      description: "Build fast, scalable, and secure websites using cutting-edge technologies and industry best practices.",
      features: [
        "Frontend Development",
        "Backend Solutions",
        "API Integration",
        "Performance Optimization",
      ],
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: Sparkles,
      title: "Branding",
      description: "Develop a cohesive brand identity that resonates with your target audience and sets you apart from competitors.",
      features: [
        "Logo Design",
        "Brand Guidelines",
        "Visual Identity",
        "Marketing Materials",
      ],
      color: "from-amber-500 to-orange-600",
    },
    {
      icon: Smartphone,
      title: "UI/UX Design",
      description: "Design intuitive and engaging user experiences that convert visitors into loyal customers.",
      features: [
        "User Research",
        "Wireframing",
        "Prototyping",
        "Usability Testing",
      ],
      color: "from-emerald-500 to-teal-600",
    },
    {
      icon: Search,
      title: "SEO Optimization",
      description: "Improve your online visibility and drive organic traffic with data-driven SEO strategies.",
      features: [
        "Keyword Research",
        "On-Page SEO",
        "Technical SEO",
        "Performance Analytics",
      ],
      color: "from-indigo-500 to-purple-600",
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing",
      description: "Grow your business with targeted marketing campaigns that deliver measurable results.",
      features: [
        "Content Strategy",
        "Social Media Marketing",
        "Email Campaigns",
        "Conversion Optimization",
      ],
      color: "from-rose-500 to-pink-600",
    },
  ];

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
      <section className="relative overflow-hidden bg-black min-h-[600px] lg:min-h-[700px]">
        {/* WebGL Shader Background */}
        <div className="absolute inset-0 z-0">
          <WebGLShader />
        </div>

        {/* Gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black z-[1]" />

        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10 py-20 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.span
              className="px-4 py-2 rounded-full bg-violet-600/20 backdrop-blur-sm border border-violet-600/30 text-sm font-medium text-violet-300 inline-block mb-6"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              What We Offer
            </motion.span>
            <h1 className="text-2xl sm:text-4xl lg:text-6xl font-heading font-bold tracking-tight mb-4 md:mb-6 text-white px-4">
              Our <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">Services</span>
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed px-4">
              Comprehensive digital solutions to help your business thrive in the modern world
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-32 relative overflow-hidden bg-black">
        <div className="text-center mb-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-violet-600/10 via-purple-600/10 to-blue-600/10 backdrop-blur-sm border border-violet-600/20"
          >
            <motion.div
              animate={{ 
                x: [0, 10, 0],
                rotate: [0, 15, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-2xl"
            >
              👆
            </motion.div>
            <span className="text-sm md:text-base font-medium bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Drag to Reveal
            </span>
            <motion.div
              animate={{ 
                x: [0, -10, 0],
                rotate: [0, -15, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-2xl"
            >
              👆
            </motion.div>
          </motion.div>
        </div>

        <DraggableCardContainer className="relative flex min-h-[600px] md:min-h-[800px] w-full items-center justify-center overflow-visible">
          <RandomQuote />

          {/* Tyler Durden Card */}
          <DraggableCardBody className="absolute top-20 left-[15%] rotate-[-5deg] z-20">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-violet-600 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-black/80 backdrop-blur-sm border-2 border-violet-600/30 rounded-2xl p-6 w-64 h-80 flex flex-col items-center justify-center">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center mb-4">
                  <Palette className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-3 text-center">
                  Web Design
                </h3>
                <p className="text-sm text-gray-300 text-center leading-relaxed">
                  Create visually stunning and user-friendly designs that captivate your audience.
                </p>
              </div>
            </div>
          </DraggableCardBody>

          {/* Web Development Card */}
          <DraggableCardBody className="absolute top-40 left-[25%] rotate-[-7deg]">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-black/80 backdrop-blur-sm border-2 border-blue-600/30 rounded-2xl p-6 w-64 h-80 flex flex-col items-center justify-center">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center mb-4">
                  <Code className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-3 text-center">
                  Web Development
                </h3>
                <p className="text-sm text-gray-300 text-center leading-relaxed">
                  Build fast, scalable, and secure websites using cutting-edge technologies.
                </p>
              </div>
            </div>
          </DraggableCardBody>

          {/* Branding Card */}
          <DraggableCardBody className="absolute top-5 left-[40%] rotate-[8deg]">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-black/80 backdrop-blur-sm border-2 border-amber-600/30 rounded-2xl p-6 w-64 h-80 flex flex-col items-center justify-center">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-4">
                  <Sparkles className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-3 text-center">
                  Branding
                </h3>
                <p className="text-sm text-gray-300 text-center leading-relaxed">
                  Develop a cohesive brand identity that resonates with your target audience.
                </p>
              </div>
            </div>
          </DraggableCardBody>

          {/* UI/UX Design Card */}
          <DraggableCardBody className="absolute top-24 md:top-32 left-[50%] md:left-[55%] rotate-[10deg]">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-black/80 backdrop-blur-sm border-2 border-emerald-600/30 rounded-2xl p-4 md:p-6 w-48 h-60 md:w-64 md:h-80 flex flex-col items-center justify-center">
                <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-3 md:mb-4">
                  <Smartphone className="h-5 w-5 md:h-7 md:w-7 text-white" />
                </div>
                <h3 className="text-base md:text-xl font-heading font-bold text-white mb-2 md:mb-3 text-center">
                  UI/UX Design
                </h3>
                <p className="text-xs md:text-sm text-gray-300 text-center leading-relaxed">
                  Design intuitive and engaging user experiences that convert visitors.
                </p>
              </div>
            </div>
          </DraggableCardBody>

          {/* SEO Optimization Card */}
          <DraggableCardBody className="absolute top-20 right-[35%] rotate-[2deg]">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-black/80 backdrop-blur-sm border-2 border-indigo-600/30 rounded-2xl p-6 w-64 h-80 flex flex-col items-center justify-center">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-4">
                  <Search className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-3 text-center">
                  SEO Optimization
                </h3>
                <p className="text-sm text-gray-300 text-center leading-relaxed">
                  Improve your online visibility and drive organic traffic.
                </p>
              </div>
            </div>
          </DraggableCardBody>

          {/* Digital Marketing Card */}
          <DraggableCardBody className="absolute top-24 left-[45%] rotate-[-7deg]">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-rose-500 to-pink-600 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-black/80 backdrop-blur-sm border-2 border-rose-600/30 rounded-2xl p-6 w-64 h-80 flex flex-col items-center justify-center">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center mb-4">
                  <TrendingUp className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-3 text-center">
                  Digital Marketing
                </h3>
                <p className="text-sm text-gray-300 text-center leading-relaxed">
                  Grow your business with targeted marketing campaigns.
                </p>
              </div>
            </div>
          </DraggableCardBody>
        </DraggableCardContainer>
      </section>

      <section className="py-20 lg:py-32 bg-black relative overflow-hidden">
        {/* Animated particles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-violet-600 to-blue-600 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <motion.h2
              className="text-3xl lg:text-5xl font-heading font-bold tracking-tight mb-6"
              whileInView={{
                backgroundPosition: ["0%", "100%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              Ready to Get Started?
            </motion.h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
              Let's discuss your project and create a custom solution that fits your needs perfectly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 text-white hover:opacity-90 rounded-xl px-8 text-base relative overflow-hidden group"
                    data-testid="button-contact-us"
                  >
                    <motion.span
                      className="absolute inset-0 bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.5 }}
                    />
                    <span className="relative z-10">Contact Us</span>
                  </Button>
                </motion.div>
              </Link>
              <Link href="/portfolio">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-xl px-8 text-base border-2 hover:border-violet-600/50 hover:bg-violet-600/5 transition-all"
                    data-testid="button-see-work"
                  >
                    See Our Work
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}