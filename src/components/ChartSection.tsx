import { motion } from "framer-motion";

const ChartSection = () => {
  return (
    <section id="chart" className="py-20">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-black text-center mb-4 gradient-text"
        >
          THE BATTLEFIELD
        </motion.h2>
        <p className="text-center text-muted-foreground mb-8 font-body">
          Where legends are made and paper hands are shaken out.
        </p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden box-glow-combo border border-border"
        >
          {/* Placeholder for Dexscreener embed */}
          <div className="bg-card aspect-video flex items-center justify-center">
            <div className="text-center">
              <p className="font-display text-2xl text-primary text-glow-green mb-2">📊</p>
              <p className="font-display text-lg text-foreground">CHART LOADING...</p>
              <p className="text-sm text-muted-foreground mt-2">
                Embed your Dexscreener or TradingView chart here
              </p>
              <div className="mt-4 w-full max-w-md mx-auto h-1 bg-muted rounded overflow-hidden">
                <div className="h-full bg-primary animate-pulse w-2/3 rounded" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ChartSection;
