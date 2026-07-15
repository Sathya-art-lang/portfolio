import React, { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';

const SKILLS_DATA = [
  { name: "React.js", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "TypeScript", category: "language" },
  { name: "JavaScript", category: "language" },
  { name: "Java", category: "language" },
  { name: "Oracle SQL", category: "database" },
  { name: "HTML5", category: "frontend" },
  { name: "CSS3", category: "frontend" },
  { name: "API Integration", category: "backend" }
];

export default function SkillsArena() {
  const containerRef = useRef(null);
  const pillsRef = useRef([]);
  const engineRef = useRef(null);
  const runnerRef = useRef(null);
  const bodiesMapRef = useRef([]);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    // Set up a tiny delay to ensure CSS styling and layout are fully applied
    const initTimeout = setTimeout(() => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const width = container.clientWidth;
      const height = container.clientHeight;

      // 1. Create Engine & Runner
      const engine = Matter.Engine.create({
        gravity: { x: 0, y: 0 }
      });
      engineRef.current = engine;

      const runner = Matter.Runner.create();
      runnerRef.current = runner;

      // 2. Add boundary walls
      const wallThickness = 100;
      const wallOptions = {
        isStatic: true,
        restitution: 0.9,
        friction: 0.05
      };

      const topWall = Matter.Bodies.rectangle(width / 2, -wallThickness / 2, width * 2, wallThickness, wallOptions);
      const bottomWall = Matter.Bodies.rectangle(width / 2, height + wallThickness / 2, width * 2, wallThickness, wallOptions);
      const leftWall = Matter.Bodies.rectangle(-wallThickness / 2, height / 2, wallThickness, height * 2, wallOptions);
      const rightWall = Matter.Bodies.rectangle(width + wallThickness / 2, height / 2, wallThickness, height * 2, wallOptions);

      Matter.Composite.add(engine.world, [topWall, bottomWall, leftWall, rightWall]);

      // 3. Detect and add static obstacle for the Hero text card
      const heroCard = document.getElementById('hero-card');
      let heroBody = null;

      if (heroCard) {
        const rect = heroCard.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        
        const cardWidth = rect.width;
        const cardHeight = rect.height;
        const cardX = rect.left - containerRect.left + cardWidth / 2;
        const cardY = rect.top - containerRect.top + cardHeight / 2;

        // Create static body matching the hero card size, adding a small buffer
        heroBody = Matter.Bodies.rectangle(cardX, cardY, cardWidth + 16, cardHeight + 16, {
          isStatic: true,
          restitution: 0.8,
          chamfer: { radius: 16 }
        });
        
        Matter.Composite.add(engine.world, heroBody);
      }

      // 4. Create and position the physical skill pills
      const bodiesMap = [];

      SKILLS_DATA.forEach((skill, index) => {
        const el = pillsRef.current[index];
        if (!el) return;

        // Measure pill dimensions
        const rect = el.getBoundingClientRect();
        const pWidth = rect.width;
        const pHeight = rect.height;

        // Determine starting positions that avoid the central hero card
        let startX, startY;
        const centerX = width / 2;
        const centerY = height / 2;

        // Scatter pills in 4 quadrants around the center hero card
        const quadrant = index % 4;
        const margin = 80;
        
        if (quadrant === 0) { // Top-Left
          startX = Matter.Common.random(margin + pWidth/2, centerX - 180);
          startY = Matter.Common.random(margin + pHeight/2, centerY - 120);
        } else if (quadrant === 1) { // Top-Right
          startX = Matter.Common.random(centerX + 180, width - margin - pWidth/2);
          startY = Matter.Common.random(margin + pHeight/2, centerY - 120);
        } else if (quadrant === 2) { // Bottom-Left
          startX = Matter.Common.random(margin + pWidth/2, centerX - 180);
          startY = Matter.Common.random(centerY + 120, height - margin - pHeight/2);
        } else { // Bottom-Right
          startX = Matter.Common.random(centerX + 180, width - margin - pWidth/2);
          startY = Matter.Common.random(centerY + 120, height - margin - pHeight/2);
        }

        // Keep inside bounds fallback
        startX = Math.max(pWidth/2, Math.min(width - pWidth/2, startX));
        startY = Math.max(pHeight/2, Math.min(height - pHeight/2, startY));

        // Create Matter pill body with rounded corners (chamfer)
        const body = Matter.Bodies.rectangle(startX, startY, pWidth, pHeight, {
          restitution: 0.85,    // Highly elastic/bouncy
          frictionAir: 0.001,   // Low air resistance for floatiness
          friction: 0.02,
          chamfer: { radius: pHeight / 2 }
        });

        // Apply a gentle initial random velocity to get them moving
        Matter.Body.setVelocity(body, {
          x: Matter.Common.random(-2.5, 2.5),
          y: Matter.Common.random(-2.5, 2.5)
        });

        // Set initial slight spin
        Matter.Body.setAngularVelocity(body, Matter.Common.random(-0.015, 0.015));

        Matter.Composite.add(engine.world, body);
        bodiesMap.push({ body, el, width: pWidth, height: pHeight });
      });

      bodiesMapRef.current = bodiesMap;

      // 5. Add Mouse Interaction (Drag & Throw)
      const mouse = Matter.Mouse.create(container);
      
      // Prevent scrolling the window while dragging skills on touch devices
      mouse.element.removeEventListener("mousewheel", mouse.mousewheel);
      mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);

      const mouseConstraint = Matter.MouseConstraint.create(engine, {
        mouse: mouse,
        constraint: {
          stiffness: 0.15,
          render: { visible: false }
        }
      });

      Matter.Composite.add(engine.world, mouseConstraint);

      // Keep Matter.js mouse in sync with container bounds
      // (This handles coordinates correctly even if the container is scaled)
      const handleScroll = () => {
        Matter.Mouse.setOffset(mouse, {
          x: -container.getBoundingClientRect().left,
          y: -container.getBoundingClientRect().top
        });
      };
      
      window.addEventListener('scroll', handleScroll);

      // 6. Update loop: Sync Matter.js positions with HTML transforms
      Matter.Events.on(engine, 'afterUpdate', () => {
        bodiesMapRef.current.forEach(({ body, el, width: pW, height: pH }) => {
          // Adjust physical center to CSS top/left
          const tx = body.position.x - pW / 2;
          const ty = body.position.y - pH / 2;
          
          // Apply position and rotation using hardware-accelerated translate3d
          el.style.transform = `translate3d(${tx}px, ${ty}px, 0px) rotate(${body.angle}rad)`;
        });
      });

      // Start the physics simulation
      Matter.Runner.run(runner, engine);
      setInitialized(true);

      // Handle Resize Event
      const resizeObserver = new ResizeObserver(() => {
        if (!containerRef.current || !engineRef.current) return;
        const newW = container.clientWidth;
        const newH = container.clientHeight;

        // Update boundaries
        Matter.Body.setPosition(topWall, { x: newW / 2, y: -wallThickness / 2 });
        Matter.Body.setPosition(bottomWall, { x: newW / 2, y: newH + wallThickness / 2 });
        Matter.Body.setPosition(leftWall, { x: -wallThickness / 2, y: newH / 2 });
        Matter.Body.setPosition(rightWall, { x: newW + wallThickness / 2, y: newH / 2 });

        // Update hero card body position if card exists
        if (heroBody && heroCard) {
          const r = heroCard.getBoundingClientRect();
          const cr = container.getBoundingClientRect();
          const cW = r.width;
          const cH = r.height;
          const cX = r.left - cr.left + cW / 2;
          const cY = r.top - cr.top + cH / 2;
          Matter.Body.setPosition(heroBody, { x: cX, y: cY });
        }
      });
      resizeObserver.observe(container);

      // Cleanup
      return () => {
        clearTimeout(initTimeout);
        window.removeEventListener('scroll', handleScroll);
        resizeObserver.disconnect();
        Matter.Runner.stop(runner);
        Matter.Engine.clear(engine);
        Matter.World.clear(engine.world, false);
      };
    }, 150);

    return () => clearTimeout(initTimeout);
  }, []);

  // Category styles for skill pills
  const getCategoryStyles = (category) => {
    switch (category) {
      case 'frontend':
        return 'text-cyan-400 border-cyan-500/30 hover:border-cyan-400 bg-cyan-950/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]';
      case 'backend':
        return 'text-purple-400 border-purple-500/30 hover:border-purple-400 bg-purple-950/20 shadow-[0_0_15px_rgba(168,85,247,0.1)]';
      case 'language':
        return 'text-indigo-400 border-indigo-500/30 hover:border-indigo-400 bg-indigo-950/20 shadow-[0_0_15px_rgba(99,102,241,0.1)]';
      case 'database':
        return 'text-pink-400 border-pink-500/30 hover:border-pink-400 bg-pink-950/20 shadow-[0_0_15px_rgba(236,72,153,0.1)]';
      default:
        return 'text-blue-400 border-blue-500/30 hover:border-blue-400 bg-blue-950/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]';
    }
  };

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-auto z-10"
      style={{ minHeight: '100%' }}
    >
      {/* Small Instruction Hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500 text-xs tracking-widest font-mono uppercase bg-black/40 backdrop-blur-md py-1.5 px-3 rounded-full border border-white/5 pointer-events-none animate-pulse">
        ⚡ Grab and throw my skills
      </div>

      {/* Rendered Skill Pills */}
      {SKILLS_DATA.map((skill, index) => (
        <div
          key={skill.name}
          ref={(el) => (pillsRef.current[index] = el)}
          className={`absolute px-5 py-2.5 rounded-full border text-sm md:text-base font-semibold tracking-wide cursor-grab active:cursor-grabbing select-none whitespace-nowrap transition-colors duration-150 backdrop-blur-md ${getCategoryStyles(
            skill.category
          )}`}
          style={{
            // Position off-screen initially, Matter.js will position them on mount
            left: 0,
            top: 0,
            transform: 'translate3d(-200px, -200px, 0px)',
            opacity: initialized ? 1 : 0,
            transition: initialized ? 'opacity 0.5s ease' : 'none'
          }}
        >
          {skill.name}
        </div>
      ))}
    </div>
  );
}
