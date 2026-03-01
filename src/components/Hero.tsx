import { useState } from "react";
import { motion } from "framer-motion";
import hippoMascot from "@/assets/hippo-mascot.png";

const CONTRACT = "0xA1B2C3D4E5F6789012345678ABCDEF0123456789";

const Hero = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CONTRACT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* BG glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]" />
      </div>

      <div className="container relative z-10 flex flex-col items-center text-center gap-8">
        {/* Mascot */}
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="float-animation"
        >
          <img
            src={hippoMascot}
            alt="Hippo Bean Mascot"
            className="w-48 h-48 md:w-64 md:h-64 drop-shadow-[0_0_30px_hsl(142_100%_50%/0.4)]"
          />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-black tracking-tight glitch-text"
        >
          <span className="text-glow-green text-primary">MORE BEANS.</span>
          <br />
          <span className="text-glow-purple text-secondary">MORE GAINS.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg md:text-xl text-muted-foreground max-w-md"
        >
          The espresso-fueled hippo that never sleeps.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#"
            className="font-display font-bold text-lg bg-primary text-primary-foreground px-8 py-4 rounded-lg hover:shadow-[0_0_30px_hsl(142_100%_50%/0.6)] transition-all duration-200 hover:scale-105"
          >
            BUY $HIPPOBEAN NOW
          </a>
          <a
            href="#chart"
            className="font-display font-bold text-lg border-2 border-secondary text-secondary px-8 py-4 rounded-lg hover:bg-secondary/10 hover:shadow-[0_0_20px_hsl(270_100%_65%/0.4)] transition-all duration-200"
          >
            WATCH THE PUMP
          </a>
        </motion.div>

        {/* Contract Address */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="w-full max-w-lg"
        >
          <button
            onClick={handleCopy}
            className="w-full border-2 border-primary rounded-xl px-4 py-3 pulse-glow cursor-pointer group transition-all duration-200 hover:scale-[1.02] bg-background/50 backdrop-blur-sm"
          >
            <p className="font-display text-xs text-muted-foreground mb-1">CONTRACT ADDRESS</p>
            {copied ? (
              <motion.p
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="font-display text-primary text-glow-green text-lg font-bold"
              >
                BEAN SECURED ☕🔥
              </motion.p>
            ) : (
              <p className="font-body text-xs md:text-sm text-foreground truncate group-hover:text-primary transition-colors">
                {CONTRACT}
              </p>
            )}
            <p className="font-body text-xs text-muted-foreground mt-1">
              {copied ? "" : "Click to copy"}
            </p>
          </button>
        </motion.div>

        {/* Ticker */}
        <div className="w-full overflow-hidden mt-8 border-t border-b border-border py-3">
          <div className="ticker-scroll whitespace-nowrap flex gap-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="font-display text-sm text-muted-foreground">
                HIPPO DOESN'T SLEEP 🦛 ☕ &nbsp;&nbsp;&nbsp; $HIPPOBEAN TO THE MOON 🚀 &nbsp;&nbsp;&nbsp; MORE BEANS MORE GAINS 🔥 &nbsp;&nbsp;&nbsp;
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
