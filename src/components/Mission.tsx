import { motion } from "framer-motion";

const Mission = () => {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="container relative z-10 text-center max-w-3xl">
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-display text-3xl md:text-5xl lg:text-6xl font-black leading-tight">
            <span className="text-foreground">We are not here to be </span>
            <span className="text-secondary text-glow-purple">safe.</span>
          </p>
          <p className="font-display text-3xl md:text-5xl lg:text-6xl font-black leading-tight mt-4">
            <span className="text-foreground">We are here to be </span>
            <span className="text-primary text-glow-green">legendary.</span>
          </p>
        </motion.blockquote>
      </div>
    </section>
  );
};

export default Mission;
