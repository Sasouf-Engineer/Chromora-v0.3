import React, { useState, useRef, useEffect } from "react";
import {
  ShoppingBag,
  Layers,
  Sparkles,
  Camera,
  Palette,
  Eye,
  UserPlus,
} from "lucide-react";

interface FloatingToolsCardsProps {
  language: "en" | "fr" | "ar";
  theme?: "dark" | "light";
  onSelectTool?: (toolId: string) => void;
}

interface FloatingTool {
  id: string;
  number: string;
  name: string;
  icon: React.ReactNode;
  desktopX: number; // percentage X position on desktop
  desktopY: number; // percentage Y position on desktop
  mobileX: number;  // percentage X position on mobile
  mobileY: number;  // percentage Y position on mobile
  speedY: number;   // Parallax scroll speed multiplier
  speedX: number;   // Horizontal drift multiplier
  zDepth: number;   // Z-depth placement
  baseTilt: number; // Subtle rest 3D tilt
  floatDuration: number;
}

export default function FloatingToolsCards({
  language,
  theme = "dark",
  onSelectTool,
}: FloatingToolsCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [targetProgress, setTargetProgress] = useState(0.5);
  const [smoothProgress, setSmoothProgress] = useState(0.5);
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, smoothX: 0, smoothY: 0 });

  const isRtl = language === "ar";
  const isLight = theme === "light";
  const lastScrollYRef = useRef(0);
  const velocityRef = useRef(0);
  const currentProgressRef = useRef(0.5);
  const targetProgressRef = useRef(0.5);
  const mousePosRef = useRef({ x: 0, y: 0, smoothX: 0, smoothY: 0 });

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Butter-smooth Lerp Engine for Scroll Momentum & Parallax Physics
  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const currentScrollY = window.scrollY;

      // Calculate instantaneous scroll velocity
      const deltaY = currentScrollY - lastScrollYRef.current;
      velocityRef.current = deltaY * 0.15;
      lastScrollYRef.current = currentScrollY;

      // Progress: 0 (entering viewport bottom), 0.5 (perfect center), 1.0 (scrolled past top)
      const totalTravel = windowHeight + rect.height;
      const rawProgress = (windowHeight - rect.top) / totalTravel;
      targetProgressRef.current = rawProgress;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();

    // Constant 60fps/120fps physics loop with spring lerp
    const tickPhysics = () => {
      // Lerp smoothProgress towards targetProgress
      const progressDiff = targetProgressRef.current - currentProgressRef.current;
      currentProgressRef.current += progressDiff * 0.09;
      setSmoothProgress(currentProgressRef.current);

      // Dampen velocity smoothly
      velocityRef.current *= 0.88;
      setScrollVelocity(velocityRef.current);

      // Lerp mouse pos
      mousePosRef.current.smoothX += (mousePosRef.current.x - mousePosRef.current.smoothX) * 0.08;
      mousePosRef.current.smoothY += (mousePosRef.current.y - mousePosRef.current.smoothY) * 0.08;
      setMousePos({ ...mousePosRef.current });

      animationFrameId = requestAnimationFrame(tickPhysics);
    };

    animationFrameId = requestAnimationFrame(tickPhysics);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleContainerMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mousePosRef.current.x = x;
    mousePosRef.current.y = y;
  };

  const handleContainerMouseLeave = () => {
    mousePosRef.current.x = 0;
    mousePosRef.current.y = 0;
  };

  const tools: FloatingTool[] = [
    {
      id: "shop_the_look",
      number: "01",
      name: language === "ar" ? "تسوق الإطلالة" : language === "fr" ? "Shop the Look" : "Shop the Look",
      icon: <ShoppingBag className="w-4 h-4 text-[#f3dfa8]" />,
      desktopX: 3,
      desktopY: 10,
      mobileX: 3,
      mobileY: 4,
      speedY: 1.35,
      speedX: -0.4,
      zDepth: 25,
      baseTilt: -3,
      floatDuration: 4.5,
    },
    {
      id: "virtual_tryon",
      number: "02",
      name: language === "ar" ? "القياس الافتراضي" : language === "fr" ? "Virtual Try-On" : "Virtual Try-On",
      icon: <Layers className="w-4 h-4 text-[#f3dfa8]" />,
      desktopX: 27,
      desktopY: 5,
      mobileX: 48,
      mobileY: 4,
      speedY: 0.85,
      speedX: 0.1,
      zDepth: 40,
      baseTilt: 2.5,
      floatDuration: 5.2,
    },
    {
      id: "generate_model",
      number: "03",
      name: language === "ar" ? "توليد عارض أزياء" : language === "fr" ? "Générer un Mannequin" : "Generate Model",
      icon: <UserPlus className="w-4 h-4 text-[#f3dfa8]" />,
      desktopX: 52,
      desktopY: 12,
      mobileX: 3,
      mobileY: 28,
      speedY: 1.25,
      speedX: -0.2,
      zDepth: 35,
      baseTilt: -2.5,
      floatDuration: 4.9,
    },
    {
      id: "ai_stylist",
      number: "04",
      name: language === "ar" ? "المنسق الشخصي" : language === "fr" ? "AI Stylist" : "AI Stylist",
      icon: <Sparkles className="w-4 h-4 text-[#f3dfa8]" />,
      desktopX: 77,
      desktopY: 8,
      mobileX: 48,
      mobileY: 28,
      speedY: 1.5,
      speedX: 0.5,
      zDepth: 15,
      baseTilt: -2,
      floatDuration: 4.8,
    },
    {
      id: "mimic_pose",
      number: "05",
      name: language === "ar" ? "محاكاة الوضعيات" : language === "fr" ? "Mimic Pose" : "Mimic Pose",
      icon: <Camera className="w-4 h-4 text-[#f3dfa8]" />,
      desktopX: 6,
      desktopY: 66,
      mobileX: 3,
      mobileY: 54,
      speedY: 1.1,
      speedX: -0.3,
      zDepth: 30,
      baseTilt: 3,
      floatDuration: 5.6,
    },
    {
      id: "color_harmony",
      number: "06",
      name: language === "ar" ? "التناغم اللوني" : language === "fr" ? "Color Harmony" : "Color Harmony",
      icon: <Palette className="w-4 h-4 text-[#f3dfa8]" />,
      desktopX: 37,
      desktopY: 72,
      mobileX: 48,
      mobileY: 54,
      speedY: 1.6,
      speedX: 0.2,
      zDepth: 45,
      baseTilt: -3.5,
      floatDuration: 5.0,
    },
    {
      id: "complete_look",
      number: "07",
      name: language === "ar" ? "استكمال الإطلالة" : language === "fr" ? "Complete My Look" : "Complete My Look",
      icon: <Eye className="w-4 h-4 text-[#f3dfa8]" />,
      desktopX: 72,
      desktopY: 66,
      mobileX: 25,
      mobileY: 78,
      speedY: 0.95,
      speedX: 0.45,
      zDepth: 20,
      baseTilt: 2,
      floatDuration: 6.0,
    },
  ];

  const handleToolClick = (toolId: string) => {
    if (onSelectTool) {
      onSelectTool(toolId);
    }
    const servicesElement = document.getElementById("services");
    if (servicesElement) {
      servicesElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Organic ease in and out calculation without harsh jumps
  const calculateDynamicState = (tool: FloatingTool) => {
    // Relative position around the focal center (0.48)
    const normalizedDist = smoothProgress - 0.48;

    // Fluid vertical glide with multi-layered parallax
    const shiftY = normalizedDist * -140 * tool.speedY;

    // Organic horizontal dispersion (opening up sideways as you scroll past)
    const shiftX = Math.sin(smoothProgress * Math.PI) * (tool.speedX * 35);

    // Natural Z-axis depth motion
    const shiftZ = tool.zDepth + Math.sin(smoothProgress * Math.PI) * 20;

    // Dynamic rotation reacting to scroll momentum
    const dynamicPitch = scrollVelocity * 0.4 * (tool.speedY > 1.2 ? 1 : -1);

    // Opacity: silky smooth fade-in from 0.05 to 0.25, and fade-out from 0.70 to 0.95
    let opacity = 1;
    if (smoothProgress < 0.2) {
      opacity = Math.max(0, Math.min(1, (smoothProgress - 0.02) / 0.18));
    } else if (smoothProgress > 0.72) {
      opacity = Math.max(0, Math.min(1, 1 - (smoothProgress - 0.72) / 0.22));
    }

    // Depth-of-field slight blur when disappearing
    const blurAmount = smoothProgress > 0.78 ? (smoothProgress - 0.78) * 18 : 0;

    // Subtle scale breathing
    const scale = Math.max(0.75, Math.min(1.06, 0.92 + Math.sin(smoothProgress * Math.PI) * 0.12));

    return {
      shiftX,
      shiftY,
      shiftZ,
      dynamicPitch,
      opacity,
      blurAmount,
      scale,
    };
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleContainerMouseMove}
      onMouseLeave={handleContainerMouseLeave}
      className={`relative w-full py-14 sm:py-24 max-w-7xl mx-auto min-h-[260px] sm:min-h-[340px] overflow-hidden select-none pointer-events-auto transition-colors duration-500 ${
        isRtl ? "rtl" : "ltr"
      }`}
      style={{ perspective: "1400px" }}
      id="floating-3d-tools"
    >
      {/* Minimalist Background Subtle Elements with Parallax */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{
          transform: `translate3d(${mousePos.smoothX * -8}px, ${(smoothProgress - 0.5) * 30}px, 0)`,
          transition: "transform 0.1s ease-out",
        }}
      >
        {/* Soft Ambient Radial Light Glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[260px] rounded-full opacity-40 blur-[90px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(203,168,118,0.22) 0%, rgba(68,36,92,0.15) 50%, transparent 80%)",
          }}
        />

        {/* Minimalist Hairline Crosshairs & Coordinates */}
        <div className={`absolute top-3 left-6 flex items-center gap-2 text-[10px] font-mono ${isLight ? "text-black font-bold" : "text-[#cba876]/45"} tracking-widest uppercase`}>
          <span className="inline-block transition-transform duration-300" style={{ transform: `rotate(${smoothProgress * 180}deg)` }}>+</span>
          <span>ATELIER // 01—07</span>
        </div>
        <div className={`absolute top-3 right-6 flex items-center gap-2 text-[10px] font-mono ${isLight ? "text-black/75 font-semibold" : "text-white/25"} tracking-widest uppercase`}>
          <span>SPATIAL SUITE</span>
          <span>+</span>
        </div>

        <div className={`absolute bottom-3 left-6 text-[9px] font-mono ${isLight ? "text-black/70 font-medium" : "text-white/20"} tracking-widest uppercase hidden sm:block`}>
          POS // 48°51&apos;24&quot;N 2°21&apos;07&quot;E
        </div>
        <div className={`absolute bottom-3 right-6 text-[9px] font-mono ${isLight ? "text-black/70 font-medium" : "text-white/20"} tracking-widest uppercase hidden sm:block`}>
          COUTURE INTELLIGENCE
        </div>

        {/* Connecting Constellation Axis Lines */}
        <svg
          className="w-full h-full opacity-20 hidden md:block"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            x1="16%"
            y1="24%"
            x2="44%"
            y2="17%"
            stroke="#cba876"
            strokeWidth="0.75"
            strokeDasharray="4 8"
          />
          <line
            x1="52%"
            y1="17%"
            x2="80%"
            y2="26%"
            stroke="#cba876"
            strokeWidth="0.75"
            strokeDasharray="4 8"
          />
          <line
            x1="20%"
            y1="75%"
            x2="50%"
            y2="80%"
            stroke="#cba876"
            strokeWidth="0.75"
            strokeDasharray="4 8"
          />
          <line
            x1="56%"
            y1="80%"
            x2="82%"
            y2="76%"
            stroke="#cba876"
            strokeWidth="0.75"
            strokeDasharray="4 8"
          />
        </svg>

        {/* Minimalist Floating 3D Sparkle Nodes */}
        <div
          className="absolute w-1.5 h-1.5 rounded-full bg-[#cba876] opacity-70 blur-[0.5px] top-[22%] left-[48%] animate-pulse"
          style={{
            boxShadow: "0 0 12px #cba876, 0 0 24px #cba876",
          }}
        />
        <div
          className="absolute w-1 h-1 rounded-full bg-[#cba876] opacity-50 top-[75%] left-[30%]"
        />
        <div
          className="absolute w-1 h-1 rounded-full bg-white opacity-40 top-[45%] right-[22%]"
        />
      </div>

      {/* Floating 3D Tool Capsules with Deep Parallax & Smooth Momentum */}
      <div className="relative w-full h-[220px] sm:h-[260px]">
        {tools.map((tool) => {
          const { shiftX, shiftY, shiftZ, dynamicPitch, opacity, blurAmount, scale } =
            calculateDynamicState(tool);

          // Interactive mouse parallax drift
          const mouseDriftX = mousePos.smoothX * 14 * (tool.speedY * 0.8);
          const mouseDriftY = mousePos.smoothY * 12 * (tool.speedY * 0.8);

          const posX = isMobile ? tool.mobileX : tool.desktopX;
          const posY = isMobile ? tool.mobileY : tool.desktopY;

          return (
            <div
              key={tool.id}
              onClick={() => handleToolClick(tool.id)}
              className="absolute cursor-pointer group will-change-transform"
              style={{
                left: `${posX}%`,
                top: `${posY}%`,
                opacity: opacity,
                filter: blurAmount > 0.5 ? `blur(${blurAmount}px)` : "none",
                transform: `translate3d(${shiftX + mouseDriftX}px, ${shiftY + mouseDriftY}px, ${shiftZ}px) scale(${scale})`,
                pointerEvents: opacity < 0.1 ? "none" : "auto",
                zIndex: Math.round(tool.zDepth + 10),
              }}
            >
              <EnhancedFloating3DItem
                tool={tool}
                isRtl={isRtl}
                dynamicPitch={dynamicPitch}
                isLight={isLight}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface EnhancedFloating3DItemProps {
  tool: FloatingTool;
  isRtl: boolean;
  dynamicPitch: number;
  isLight: boolean;
}

const EnhancedFloating3DItem: React.FC<EnhancedFloating3DItemProps> = ({
  tool,
  isRtl,
  dynamicPitch,
  isLight,
}) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0, isHovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTilt({
      x: (y / (rect.height / 2)) * -16,
      y: (x / (rect.width / 2)) * 16,
      isHovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, isHovered: false });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative group select-none"
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {/* 3D Deep Ground Ambient Occlusion Shadow */}
      <div
        className="absolute -inset-2 rounded-full transition-all duration-300 pointer-events-none opacity-60 group-hover:opacity-90"
        style={{
          transform: "translate3d(0, 20px, -28px) scale(0.92)",
          filter: "blur(12px)",
          background: isLight
            ? "radial-gradient(ellipse at center, rgba(124,58,237,0.18) 0%, rgba(133,77,14,0.12) 40%, transparent 70%)"
            : "radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, rgba(203,168,118,0.14) 40%, transparent 70%)",
        }}
      />

      {/* Main 3D Capsule Shell */}
      <div
        className="relative flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full backdrop-blur-2xl transition-all duration-300"
        style={{
          background: isLight
            ? tilt.isHovered
              ? "linear-gradient(135deg, rgba(255,255,255,0.99) 0%, rgba(243,235,255,0.98) 100%)"
              : "linear-gradient(135deg, rgba(255,255,255,0.94) 0%, rgba(248,245,255,0.92) 100%)"
            : tilt.isHovered
            ? "linear-gradient(135deg, rgba(34,18,56,0.96) 0%, rgba(18,10,32,0.96) 100%)"
            : "linear-gradient(135deg, rgba(22,12,38,0.9) 0%, rgba(12,6,22,0.94) 100%)",
          border: isLight
            ? tilt.isHovered
              ? "1px solid #7c3aed"
              : "1px solid rgba(124,58,237,0.22)"
            : tilt.isHovered
            ? "1px solid rgba(203,168,118,0.85)"
            : "1px solid rgba(255,255,255,0.15)",
          boxShadow: isLight
            ? tilt.isHovered
              ? "0 20px 40px rgba(124,58,237,0.18), 0 0 20px rgba(168,85,247,0.15), inset 0 1px 1px rgba(255,255,255,1)"
              : "0 10px 25px rgba(76,29,149,0.08), 0 2px 6px rgba(0,0,0,0.04), inset 0 1px 1px rgba(255,255,255,1)"
            : tilt.isHovered
            ? "0 20px 48px rgba(0,0,0,0.7), 0 0 30px rgba(203,168,118,0.4), inset 0 1px 1px rgba(255,255,255,0.35)"
            : "0 12px 32px rgba(0,0,0,0.6), 0 2px 10px rgba(203,168,118,0.12), inset 0 1px 1px rgba(255,255,255,0.18)",
          transform: `rotateX(${tilt.x + dynamicPitch}deg) rotateY(${tilt.y}deg) rotateZ(${tool.baseTilt}deg) scale(${
            tilt.isHovered ? 1.1 : 1
          })`,
          transformStyle: "preserve-3d",
          animation: `tool-float-${(tool.id.length % 3) + 1} ${tool.floatDuration}s ease-in-out infinite`,
        }}
      >
        {/* Raised 3D Micro Number Tag */}
        <span
          className={`font-mono text-[9px] sm:text-[10px] font-bold ${
            isLight ? "text-black opacity-100 font-extrabold" : "text-[#cba876] opacity-80 group-hover:opacity-100"
          } transition-opacity`}
          style={{
            transform: "translateZ(14px)",
          }}
        >
          {tool.number}
        </span>

        {/* Raised 3D Metallic Icon Sphere */}
        <div
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center transition-all duration-300 shrink-0"
          style={{
            background: isLight
              ? "radial-gradient(circle at 35% 30%, rgba(245,158,11,0.2) 0%, rgba(243,232,255,0.95) 75%)"
              : "radial-gradient(circle at 35% 30%, rgba(203,168,118,0.45) 0%, rgba(30,16,48,0.95) 75%)",
            borderColor: isLight
              ? tilt.isHovered ? "#7c3aed" : "rgba(124,58,237,0.25)"
              : tilt.isHovered ? "#cba876" : "rgba(203,168,118,0.45)",
            boxShadow: isLight
              ? tilt.isHovered ? "0 0 14px rgba(124,58,237,0.3)" : "0 2px 6px rgba(76,29,149,0.08)"
              : tilt.isHovered
              ? "0 0 18px rgba(203,168,118,0.55), inset 0 1px 2px rgba(255,255,255,0.4)"
              : "0 4px 10px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.2)",
            transform: "translateZ(20px)",
          }}
        >
          {tool.icon}
        </div>

        {/* Raised 3D High-Contrast Typography */}
        <span
          className={`font-display font-semibold text-[11px] sm:text-xs ${
            isLight ? "text-black font-bold" : "text-white/90 group-hover:text-white"
          } tracking-widest whitespace-nowrap uppercase pr-1`}
          style={{
            transform: "translateZ(16px)",
            textShadow: isLight ? "none" : "0 2px 8px rgba(0,0,0,0.6)",
          }}
        >
          {tool.name}
        </span>

        {/* 3D Specular Top Bevel Highlight (Simulating Curved Glass) */}
        <div
          className="absolute inset-x-3 top-0 h-[1px] rounded-full pointer-events-none"
          style={{
            background: isLight
              ? "linear-gradient(90deg, transparent 0%, rgba(124,58,237,0.2) 50%, transparent 100%)"
              : "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.45) 50%, transparent 100%)",
            transform: "translateZ(18px)",
          }}
        />

        {/* Interactive Gloss Sheen */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 overflow-hidden"
          style={{
            background: isLight
              ? "linear-gradient(120deg, rgba(255,255,255,0.5) 0%, rgba(216,180,254,0.15) 40%, transparent 80%)"
              : "linear-gradient(120deg, rgba(255,255,255,0.18) 0%, rgba(203,168,118,0.1) 40%, transparent 80%)",
          }}
        />
      </div>
    </div>
  );
};
