
import { useEffect, useRef, useState } from 'react';

interface Circuit {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  nodes: { x: number; y: number }[];
  progress: number;
  delay: number;
}

export default function CircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [circuits, setCircuits] = useState<Circuit[]>([]);
  const scrollProgress = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Generate circuits
    const generatedCircuits: Circuit[] = [];
    const circuitCount = Math.floor(window.innerWidth / 80);
    
    for (let i = 0; i < circuitCount; i++) {
      const x1 = Math.random() * canvas.width;
      const y1 = Math.random() * canvas.height;
      const nodes: { x: number; y: number }[] = [{ x: x1, y: y1 }];
      
      let currentX = x1;
      let currentY = y1;
      const segmentCount = 3 + Math.floor(Math.random() * 4);
      
      for (let j = 0; j < segmentCount; j++) {
        const horizontal = Math.random() > 0.5;
        const distance = 100 + Math.random() * 200;
        
        if (horizontal) {
          currentX += (Math.random() > 0.5 ? 1 : -1) * distance;
        } else {
          currentY += (Math.random() > 0.5 ? 1 : -1) * distance;
        }
        
        currentX = Math.max(0, Math.min(canvas.width, currentX));
        currentY = Math.max(0, Math.min(canvas.height, currentY));
        nodes.push({ x: currentX, y: currentY });
      }
      
      generatedCircuits.push({
        id: i,
        x1,
        y1,
        x2: currentX,
        y2: currentY,
        nodes,
        progress: 0,
        delay: Math.random() * 2000
      });
    }
    
    setCircuits(generatedCircuits);

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.current = docHeight > 0 ? scrollTop / docHeight : 0;
    };
    
    window.addEventListener('scroll', handleScroll);

    let animationId: number;
    let startTime = Date.now();

    const animate = () => {
      const currentTime = Date.now() - startTime;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      generatedCircuits.forEach((circuit, index) => {
        const baseProgress = (currentTime + circuit.delay) / 6000;
        const scrollInfluence = 0;
        circuit.progress = (baseProgress + scrollInfluence) % 1;

        // Draw circuit lines
        ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--glow-cyan').trim() 
          ? `hsl(${getComputedStyle(document.documentElement).getPropertyValue('--glow-cyan')} / 0.15)` 
          : 'rgba(6, 182, 212, 0.15)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        for (let i = 0; i < circuit.nodes.length - 1; i++) {
          const node1 = circuit.nodes[i];
          const node2 = circuit.nodes[i + 1];
          ctx.moveTo(node1.x, node1.y);
          ctx.lineTo(node2.x, node2.y);
        }
        ctx.stroke();

        // Draw glowing current
        const totalLength = circuit.nodes.length - 1;
        const currentSegment = Math.floor(circuit.progress * totalLength);
        const segmentProgress = (circuit.progress * totalLength) % 1;

        if (currentSegment < circuit.nodes.length - 1) {
          const node1 = circuit.nodes[currentSegment];
          const node2 = circuit.nodes[currentSegment + 1];
          const currentX = node1.x + (node2.x - node1.x) * segmentProgress;
          const currentY = node1.y + (node2.y - node1.y) * segmentProgress;

          // Glow effect
          const gradient = ctx.createRadialGradient(currentX, currentY, 0, currentX, currentY, 20);
          gradient.addColorStop(0, `hsl(${getComputedStyle(document.documentElement).getPropertyValue('--glow-cyan')} / 0.8)` || 'rgba(6, 182, 212, 0.8)');
          gradient.addColorStop(0.5, `hsl(${getComputedStyle(document.documentElement).getPropertyValue('--glow-cyan')} / 0.3)` || 'rgba(6, 182, 212, 0.3)');
          gradient.addColorStop(1, 'rgba(6, 182, 212, 0)');

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(currentX, currentY, 20, 0, Math.PI * 2);
          ctx.fill();

          // Current particle
          ctx.fillStyle = `hsl(${getComputedStyle(document.documentElement).getPropertyValue('--glow-cyan')} / 1)` || '#06b6d4';
          ctx.shadowBlur = 15;
          ctx.shadowColor = `hsl(${getComputedStyle(document.documentElement).getPropertyValue('--glow-cyan')} / 1)` || '#06b6d4';
          ctx.beginPath();
          ctx.arc(currentX, currentY, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }

        // Draw nodes
        circuit.nodes.forEach((node, i) => {
          ctx.fillStyle = `hsl(${getComputedStyle(document.documentElement).getPropertyValue('--glow-purple')} / 0.6)` || 'rgba(168, 85, 247, 0.6)';
          ctx.beginPath();
          ctx.arc(node.x, node.y, 3, 0, Math.PI * 2);
          ctx.fill();
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-screen pointer-events-none z-0"
      style={{ position: 'fixed' }}
    />
  );
}
