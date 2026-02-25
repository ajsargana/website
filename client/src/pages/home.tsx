import { motion } from "framer-motion";
import { ArrowRight, Code, Palette, Rocket, Zap, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { useMousePosition } from "@/hooks/use-mouse-position";
import { useRef, useState } from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
      380 - i * 5 * position
    } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
      152 - i * 5 * position
    } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
      684 - i * 5 * position
    } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
    width: 0.5 + i * 0.03,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg
        className="w-full h-full text-violet-600 dark:text-violet-400"
        viewBox="0 0 696 316"
        fill="none"
      >
        <title>Background Paths</title>
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={0.1 + path.id * 0.03}
            initial={{ pathLength: 0.3, opacity: 0.6 }}
            animate={{
              pathLength: 1,
              opacity: [0.3, 0.6, 0.3],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  );
}

export default function Home() {
  const services = [
    {
      icon: Palette,
      title: "Web Design",
      description: "Stunning, user-centered designs that make your brand unforgettable.",
    },
    {
      icon: Code,
      title: "Development",
      description: "Fast, scalable websites built with modern technologies.",
    },
    {
      icon: Rocket,
      title: "SEO & Marketing",
      description: "Get found online and convert visitors into customers.",
    },
  ];

  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance for instant loading",
      stat: "99%",
      statLabel: "Speed Score",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Enterprise-grade security and uptime",
      stat: "100%",
      statLabel: "Uptime",
    },
    {
      icon: Users,
      title: "User Focused",
      description: "Designs that users love and understand",
      stat: "500+",
      statLabel: "Happy Clients",
    },
    {
      icon: Code,
      title: "Modern Stack",
      description: "Latest technologies and best practices",
      stat: "24/7",
      statLabel: "Support",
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
    <div className="min-h-screen relative bg-white dark:bg-neutral-950">
      <div className="fixed inset-0 pointer-events-none z-0">
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl"
            >

              <motion.h1
                className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-heading font-bold tracking-tight mb-4 md:mb-6 px-2 md:px-0 overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
              >
                <span className="block">
                  {"We Build ".split("").map((letter, letterIndex) => (
                    <motion.span
                      key={`we-build-${letterIndex}`}
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        delay: letterIndex * 0.03,
                        type: "spring",
                        stiffness: 150,
                        damping: 25,
                      }}
                      className="inline-block"
                    >
                      {letter === " " ? "\u00A0" : letter}
                    </motion.span>
                  ))}
                </span>
                <span className="block bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {"Stunning Websites".split("").map((letter, letterIndex) => (
                    <motion.span
                      key={`stunning-${letterIndex}`}
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        delay: 0.3 + letterIndex * 0.03,
                        type: "spring",
                        stiffness: 150,
                        damping: 25,
                      }}
                      className="inline-block"
                    >
                      {letter === " " ? "\u00A0" : letter}
                    </motion.span>
                  ))}
                </span>
                <span className="block">
                  {" That Convert".split("").map((letter, letterIndex) => (
                    <motion.span
                      key={`that-convert-${letterIndex}`}
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        delay: 0.75 + letterIndex * 0.03,
                        type: "spring",
                        stiffness: 150,
                        damping: 25,
                      }}
                      className="inline-block"
                    >
                      {letter === " " ? "\u00A0" : letter}
                    </motion.span>
                  ))}
                </span>
              </motion.h1>

              <p className="text-sm sm:text-base lg:text-xl text-muted-foreground leading-relaxed mb-6 md:mb-8 px-4 md:px-0 max-w-2xl mx-auto">
                Transform your vision into a captivating digital experience. We craft modern, high-performance websites that engage users and drive results.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <InteractiveHoverButton
                    text="Let's Build Yours"
                    className="w-48 h-12 text-base"
                    data-testid="button-hero-lets-build"
                  />
                </Link>
                <Link href="/portfolio">
                  <InteractiveHoverButton
                    text="View Our Work"
                    className="w-48 h-12 text-base"
                    data-testid="button-hero-view-work"
                  />
                </Link>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 mt-8 md:mt-12 justify-center px-4">
                <div data-testid="stat-projects" className="text-center">
                  <div className="text-2xl sm:text-3xl font-heading font-bold text-foreground" data-testid="text-stat-projects">150+</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Projects Delivered</div>
                </div>
                <div className="hidden sm:block h-12 w-px bg-border" />
                <div data-testid="stat-satisfaction" className="text-center">
                  <div className="text-2xl sm:text-3xl font-heading font-bold text-foreground" data-testid="text-stat-satisfaction">98%</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Client Satisfaction</div>
                </div>
                <div className="hidden sm:block h-12 w-px bg-border" />
                <div data-testid="stat-experience" className="text-center">
                  <div className="text-2xl sm:text-3xl font-heading font-bold text-foreground" data-testid="text-stat-experience">5+</div>
                  <div className="text-xs sm:text-sm text-muted-foreground">Years Experience</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 relative overflow-hidden z-10">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative flex w-full flex-1 scale-y-125 items-center justify-center isolate z-0">
            <motion.div
              initial={{ opacity: 0.5, width: "15rem" }}
              whileInView={{ opacity: 1, width: "30rem" }}
              viewport={{ once: true }}
              transition={{
                delay: 0.3,
                duration: 0.8,
                ease: "easeInOut",
              }}
              style={{
                backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
              }}
              className="absolute inset-auto right-1/2 h-56 overflow-visible w-[30rem] bg-gradient-conic from-violet-500 via-transparent to-transparent [--conic-position:from_70deg_at_center_top]"
            >
              <div className="absolute w-[100%] left-0 bg-muted/30 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
              <div className="absolute w-40 h-[100%] left-0 bg-muted/30 bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0.5, width: "15rem" }}
              whileInView={{ opacity: 1, width: "30rem" }}
              viewport={{ once: true }}
              transition={{
                delay: 0.3,
                duration: 0.8,
                ease: "easeInOut",
              }}
              style={{
                backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
              }}
              className="absolute inset-auto left-1/2 h-56 w-[30rem] bg-gradient-conic from-transparent via-transparent to-blue-500 [--conic-position:from_290deg_at_center_top]"
            >
              <div className="absolute w-40 h-[100%] right-0 bg-muted/30 bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
              <div className="absolute w-[100%] right-0 bg-muted/30 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
            </motion.div>
            <div className="absolute top-1/2 h-48 w-full translate-y-12 scale-x-150 bg-muted/30 blur-2xl"></div>
            <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md"></div>
            <div className="absolute inset-auto z-50 h-36 w-[28rem] -translate-y-1/2 rounded-full bg-purple-500 opacity-50 blur-3xl"></div>
            <motion.div
              initial={{ width: "8rem" }}
              whileInView={{ width: "16rem" }}
              viewport={{ once: true }}
              transition={{
                delay: 0.3,
                duration: 0.8,
                ease: "easeInOut",
              }}
              className="absolute inset-auto z-30 h-36 w-64 -translate-y-[6rem] rounded-full bg-violet-400 blur-2xl"
            ></motion.div>
            <motion.div
              initial={{ width: "15rem" }}
              whileInView={{ width: "30rem" }}
              viewport={{ once: true }}
              transition={{
                delay: 0.3,
                duration: 0.8,
                ease: "easeInOut",
              }}
              className="absolute inset-auto z-50 h-0.5 w-[30rem] -translate-y-[7rem] bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400"
            ></motion.div>
            <div className="absolute inset-auto z-40 h-44 w-full -translate-y-[12.5rem] bg-muted/30"></div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <motion.h2
              variants={itemVariants}
              className="text-2xl sm:text-3xl lg:text-5xl font-heading font-bold tracking-tight mb-4 md:mb-6 px-4"
            >
              Services That <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">Drive Growth</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto px-4"
            >
              From concept to launch, we handle every aspect of your digital presence
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service, index) => (
              <motion.div key={index} variants={itemVariants}>
                <CardContainer className="inter-var" containerClassName="py-0">
                  <CardBody
                    className="bg-card relative group/card dark:hover:shadow-2xl dark:hover:shadow-violet-500/[0.1] border-card-border w-auto h-auto rounded-2xl p-8 border"
                    data-testid={`card-service-home-${index}`}
                  >
                    <CardItem
                      translateZ="50"
                      className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-600/10 via-purple-600/10 to-blue-600/10 flex items-center justify-center mb-6"
                    >
                      <service.icon className="h-7 w-7 text-violet-600 dark:text-violet-400" />
                    </CardItem>
                    <CardItem
                      translateZ="60"
                      className="text-xl font-heading font-semibold mb-3"
                      data-testid={`text-service-title-${index}`}
                    >
                      {service.title}
                    </CardItem>
                    <CardItem
                      as="p"
                      translateZ="70"
                      className="text-muted-foreground leading-relaxed text-sm"
                    >
                      {service.description}
                    </CardItem>
                  </CardBody>
                </CardContainer>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Link href="/services">
              <InteractiveHoverButton
                text="View All Services"
                className="w-48 h-12 text-base"
                data-testid="button-all-services"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <motion.h2
              variants={itemVariants}
              className="text-2xl sm:text-3xl lg:text-5xl font-heading font-bold tracking-tight mb-4 md:mb-6 px-4"
            >
              Why Choose <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">AuraForge</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto px-4"
            >
              We combine creativity with technology to deliver exceptional results
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => {
              const FeatureCard = () => {
                const cardRef = useRef<HTMLDivElement>(null);
                const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

                useMousePosition(cardRef, setMousePosition);

                return (
                  <motion.div 
                    key={index} 
                    variants={itemVariants}
                    className="relative group"
                  >
                    <div 
                      ref={cardRef}
                      className="animated-gradient-box"
                      style={{
                        '--mouse-x': `${mousePosition.x}px`,
                        '--mouse-y': `${mousePosition.y}px`,
                      } as React.CSSProperties}
                    >
                      <span className="animated-gradient-orb animated-gradient-orb-1" />
                      <span className="animated-gradient-orb animated-gradient-orb-2" />
                      <Card className="animated-gradient-content p-8 text-center h-full rounded-2xl relative z-10" data-testid={`card-feature-${index}`}>
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-600/10 via-purple-600/10 to-blue-600/10 flex items-center justify-center mx-auto mb-6">
                          <feature.icon className="h-7 w-7 text-violet-600 dark:text-violet-400" />
                        </div>
                        <div className="text-4xl font-heading font-bold bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-2" data-testid={`text-feature-stat-${index}`}>
                          {feature.stat}
                        </div>
                        <div className="text-xs text-muted-foreground mb-4">{feature.statLabel}</div>
                        <h3 className="text-lg font-heading font-semibold mb-2" data-testid={`text-feature-title-${index}`}>{feature.title}</h3>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </Card>
                    </div>
                  </motion.div>
                );
              };

              return <FeatureCard key={index} />;
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-32 relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(120,119,198,0.2),rgba(255,255,255,0))]" />

        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-heading font-bold tracking-tight mb-4 md:mb-6 px-4">
              Ready to Transform Your Digital Presence?
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground mb-6 md:mb-8 leading-relaxed px-4">
              Let's create something extraordinary together. Get in touch and let's discuss your project.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 text-white hover:opacity-90 rounded-xl px-8 text-base"
                data-testid="button-start-project"
              >
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}