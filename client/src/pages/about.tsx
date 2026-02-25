
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Target, Heart, Zap, Users, Lightbulb, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useRef, useEffect } from "react";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { TeamSphere } from "@/components/ui/team-sphere";

// Interactive Card Component with tilt effect
function InteractiveCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Animated Counter Component
function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const end = value;
          const duration = 2000;
          const increment = end / (duration / 16);
          
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          
          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }

    return () => observer.disconnect();
  }, [value]);

  return <span ref={nodeRef}>{count}{suffix}</span>;
}

// WebGL Shader Background Hook
const useShaderBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const rendererRef = useRef<any>(null);
  const pointersRef = useRef<any>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const dpr = Math.max(1, 0.5 * window.devicePixelRatio);
    
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    const gl = canvas.getContext('webgl2');
    if (!gl) return;

    const vertexSrc = `#version 300 es
precision highp float;
in vec4 position;
void main(){gl_Position=position;}`;

    const fragmentSrc = `#version 300 es
precision highp float;
out vec4 O;
uniform vec2 resolution;
uniform float time;
#define FC gl_FragCoord.xy
#define T time
#define R resolution
#define MN min(R.x,R.y)

float rnd(vec2 p) {
  p=fract(p*vec2(12.9898,78.233));
  p+=dot(p,p+34.56);
  return fract(p.x*p.y);
}

float noise(in vec2 p) {
  vec2 i=floor(p), f=fract(p), u=f*f*(3.-2.*f);
  float a=rnd(i), b=rnd(i+vec2(1,0)), c=rnd(i+vec2(0,1)), d=rnd(i+1.);
  return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
}

float fbm(vec2 p) {
  float t=.0, a=1.; mat2 m=mat2(1.,-.5,.2,1.2);
  for (int i=0; i<5; i++) {
    t+=a*noise(p);
    p*=2.*m;
    a*=.5;
  }
  return t;
}

float clouds(vec2 p) {
  float d=1., t=.0;
  for (float i=.0; i<3.; i++) {
    float a=d*fbm(i*10.+p.x*.2+.2*(1.+i)*p.y+d+i*i+p);
    t=mix(t,d,a);
    d=a;
    p*=2./(i+1.);
  }
  return t;
}

void main(void) {
  vec2 uv=(FC-.5*R)/MN,st=uv*vec2(2,1);
  vec3 col=vec3(0);
  float bg=clouds(vec2(st.x+T*.5,-st.y));
  uv*=1.-.3*(sin(T*.2)*.5+.5);
  for (float i=1.; i<12.; i++) {
    uv+=.1*cos(i*vec2(.1+.01*i, .8)+i*i+T*.5+.1*uv.x);
    vec2 p=uv;
    float d=length(p);
    col+=.00125/d*(vec3(0.545, 0.361, 0.961) + vec3(0.627, 0.376, 0.941) + vec3(0.365, 0.447, 0.957));
    float b=noise(i+p+bg*1.731);
    col+=.002*b/length(max(p,vec2(b*p.x*.02,p.y)));
    col=mix(col,vec3(bg*.15,bg*.10,bg*.25),d);
  }
  O=vec4(col,1);
}`;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader error:', gl.getShaderInfoLog(shader));
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vertexSrc);
    const fs = compileShader(gl.FRAGMENT_SHADER, fragmentSrc);
    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    const vertices = new Float32Array([-1, 1, -1, -1, 1, 1, 1, -1]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const resolutionLoc = gl.getUniformLocation(program, 'resolution');
    const timeLoc = gl.getUniformLocation(program, 'time');

    gl.viewport(0, 0, canvas.width, canvas.height);

    const render = (now: number) => {
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.uniform2f(resolutionLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, now * 0.001);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationFrameRef.current = requestAnimationFrame(render);
    };

    const resize = () => {
      const dpr = Math.max(1, 0.5 * window.devicePixelRatio);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    window.addEventListener('resize', resize);
    render(0);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return canvasRef;
};

export default function About() {
  const canvasRef = useShaderBackground();

  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for perfection in every pixel and line of code",
    },
    {
      icon: Heart,
      title: "Passion",
      description: "We love what we do and it shows in our work",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We embrace new technologies and creative solutions",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We work closely with clients as trusted partners",
    },
  ];

  const process = [
    {
      step: "01",
      title: "Discovery",
      description: "We learn about your business, goals, and target audience",
      progress: 100,
    },
    {
      step: "02",
      title: "Strategy",
      description: "We develop a comprehensive plan tailored to your needs",
      progress: 85,
    },
    {
      step: "03",
      title: "Design",
      description: "We create beautiful, user-centered designs",
      progress: 95,
    },
    {
      step: "04",
      title: "Development",
      description: "We build your website with clean, efficient code",
      progress: 90,
    },
    {
      step: "05",
      title: "Testing",
      description: "We rigorously test across devices and browsers",
      progress: 88,
    },
    {
      step: "06",
      title: "Launch",
      description: "We deploy your website and provide ongoing support",
      progress: 92,
    },
  ];

  const team = [
    { name: "Alex Rivera", role: "Founder & Creative Director", initials: "AR", projects: 150 },
    { name: "Jordan Chen", role: "Lead Developer", initials: "JC", projects: 200 },
    { name: "Morgan Blake", role: "UX Designer", initials: "MB", projects: 180 },
    { name: "Casey Taylor", role: "Brand Strategist", initials: "CT", projects: 120 },
  ];

  // Team sphere data
  const teamSphereImages = team.map((member, index) => ({
    id: `team-${index}`,
    src: `https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}&backgroundColor=8b5cf6,7c3aed,a855f7`,
    alt: member.name,
    title: member.name,
    description: `${member.role} • ${member.projects}+ Projects Completed`
  }));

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
    <div className="min-h-screen">
      <section className="relative w-full h-screen overflow-hidden bg-black">
        <style>{`
          @keyframes fade-in-down {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes fade-in-up {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .animate-fade-in-down {
            animation: fade-in-down 0.8s ease-out forwards;
          }
          
          .animate-fade-in-up {
            animation: fade-in-up 0.8s ease-out forwards;
            opacity: 0;
          }
          
          .animation-delay-200 {
            animation-delay: 0.2s;
          }
          
          .animation-delay-400 {
            animation-delay: 0.4s;
          }
          
          .animation-delay-600 {
            animation-delay: 0.6s;
          }
        `}</style>
        
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-contain touch-none"
          style={{ background: 'black' }}
        />
        
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-white">
          <div className="mb-8 animate-fade-in-down">
            <div className="flex items-center gap-2 px-6 py-3 bg-violet-500/20 backdrop-blur-md border border-violet-300/40 rounded-full text-sm shadow-lg shadow-violet-500/20">
              <span className="text-white font-medium">About Us</span>
            </div>
          </div>

          <div className="text-center space-y-6 max-w-5xl mx-auto px-4">
            <div className="space-y-2 px-4">
              <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-white via-violet-200 to-purple-200 bg-clip-text text-transparent animate-fade-in-up animation-delay-200 drop-shadow-[0_0_30px_rgba(139,92,246,0.5)]">
                Forging Digital
              </h1>
              <h1 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-purple-200 via-white to-blue-200 bg-clip-text text-transparent animate-fade-in-up animation-delay-400 drop-shadow-[0_0_30px_rgba(139,92,246,0.5)]">
                Experiences
              </h1>
            </div>
            
            <div className="max-w-3xl mx-auto animate-fade-in-up animation-delay-600 px-4">
              <p className="text-sm sm:text-lg md:text-xl lg:text-2xl text-white/95 font-light leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                We're a creative agency passionate about crafting digital experiences that make a lasting impact. Our mission is to help businesses thrive in the digital age through innovative design and development.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 relative overflow-hidden bg-gradient-to-b from-black via-gray-950 to-gray-900">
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
              className="text-2xl sm:text-3xl lg:text-5xl font-heading font-bold tracking-tight mb-4 md:mb-6 text-white px-4"
            >
              Our <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">Values</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base lg:text-lg text-white/70 max-w-2xl mx-auto px-4"
            >
              The principles that guide everything we do
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <InfiniteMovingCards
              items={values}
              direction="left"
              speed="slow"
            />
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-gradient-to-b from-gray-900 via-gray-950 to-background relative overflow-hidden">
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
              className="text-3xl lg:text-5xl font-heading font-bold tracking-tight mb-6"
            >
              Our <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">Process</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              A proven methodology for delivering exceptional results
            </motion.p>
          </motion.div>

          <div className="relative w-full h-[400px] md:h-[600px] flex items-center justify-center">
            <style>{`
              @keyframes rotating-carousel {
                from {
                  transform: perspective(800px) rotateX(-15deg) rotateY(0deg);
                }
                to {
                  transform: perspective(800px) rotateX(-15deg) rotateY(-360deg);
                }
              }
              
              @media (min-width: 768px) {
                @keyframes rotating-carousel {
                  from {
                    transform: perspective(1200px) rotateX(-15deg) rotateY(0deg);
                  }
                  to {
                    transform: perspective(1200px) rotateX(-15deg) rotateY(-360deg);
                  }
                }
              }
              
              .carousel-inner {
                position: absolute;
                width: 180px;
                height: 240px;
                transform-style: preserve-3d;
                animation: rotating-carousel 25s linear infinite;
              }
              
              @media (min-width: 768px) {
                .carousel-inner {
                  width: 280px;
                  height: 360px;
                }
              }
              
              .carousel-card {
                position: absolute;
                inset: 0;
                border-radius: 16px;
                overflow: hidden;
                border: 2px solid;
              }
              
              .carousel-card:nth-child(1) {
                border-color: rgba(139, 92, 246, 0.6);
                transform: rotateY(0deg) translateZ(280px);
              }
              
              .carousel-card:nth-child(2) {
                border-color: rgba(147, 51, 234, 0.6);
                transform: rotateY(60deg) translateZ(280px);
              }
              
              .carousel-card:nth-child(3) {
                border-color: rgba(168, 85, 247, 0.6);
                transform: rotateY(120deg) translateZ(280px);
              }
              
              @media (min-width: 768px) {
                .carousel-card:nth-child(1) {
                  transform: rotateY(0deg) translateZ(420px);
                }
                
                .carousel-card:nth-child(2) {
                  transform: rotateY(60deg) translateZ(420px);
                }
                
                .carousel-card:nth-child(3) {
                  transform: rotateY(120deg) translateZ(420px);
                }
              }
              
              .carousel-card:nth-child(4) {
                border-color: rgba(124, 58, 237, 0.6);
                transform: rotateY(180deg) translateZ(420px);
              }
              
              .carousel-card:nth-child(5) {
                border-color: rgba(109, 40, 217, 0.6);
                transform: rotateY(240deg) translateZ(420px);
              }
              
              .carousel-card:nth-child(6) {
                border-color: rgba(139, 92, 246, 0.6);
                transform: rotateY(300deg) translateZ(420px);
              }
              
              .carousel-card-bg {
                width: 100%;
                height: 100%;
                background: radial-gradient(
                  circle,
                  rgba(139, 92, 246, 0.1) 0%,
                  rgba(139, 92, 246, 0.3) 50%,
                  rgba(139, 92, 246, 0.6) 100%
                );
              }
            `}</style>
            
            <div className="carousel-inner">
              {process.map((item, index) => (
                <div key={index} className="carousel-card">
                  <div className="carousel-card-bg p-8 flex flex-col justify-between h-full backdrop-blur-sm bg-black/40">
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="text-5xl font-heading font-bold bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                          {item.step}
                        </div>
                        <div className="w-12 h-px bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400" />
                      </div>
                      <h3 className="text-xl font-heading font-semibold mb-3 text-white">{item.title}</h3>
                      <p className="text-white/80 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-gradient-to-b from-background via-gray-950 to-gray-900 relative overflow-hidden">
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
              className="text-3xl lg:text-5xl font-heading font-bold tracking-tight mb-6"
            >
              Meet Our <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">Team</span>
            </motion.h2>
            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4"
            >
              Talented individuals dedicated to bringing your vision to life
            </motion.p>
            <motion.p
              variants={itemVariants}
              className="text-sm text-muted-foreground/70 max-w-xl mx-auto"
            >
              Drag to rotate • Click to view details
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center items-center min-h-[600px]"
          >
            <TeamSphere images={teamSphereImages} />
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-gradient-to-b from-gray-900 via-gray-950 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(139,92,246,0.15),rgba(0,0,0,0))]" />
        
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-5xl font-heading font-bold tracking-tight mb-6 text-white">
              Ready to Work Together?
            </h2>
            <p className="text-lg text-white/70 mb-8 leading-relaxed">
              Let's create something amazing. Get in touch to discuss your project.
            </p>
            <Link href="/contact">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 text-white hover:opacity-90 rounded-xl px-8 text-base relative overflow-hidden group"
                  data-testid="button-get-in-touch"
                >
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.5 }}
                  />
                  <span className="relative z-10">Get In Touch</span>
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
