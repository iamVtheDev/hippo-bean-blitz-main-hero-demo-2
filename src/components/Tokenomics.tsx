import { motion } from "framer-motion";

const items = [
  { pct: "40%", label: "Liquidity", caption: "Fuel", color: "bg-primary" },
  { pct: "30%", label: "Community", caption: "Herd Power", color: "bg-secondary" },
  { pct: "20%", label: "Marketing", caption: "Meme Spread", color: "bg-neon-green" },
  { pct: "10%", label: "Development", caption: "Espresso Supply", color: "bg-neon-purple" },
];

const Tokenomics = () => {
  return (
    <section id="tokenomics" className="py-20">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-5xl font-black text-center mb-16 gradient-text"
        >
          BEANOMICS
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-card border border-border rounded-2xl p-6 text-center hover:box-glow-combo transition-all duration-300"
            >
              <p className="font-display text-4xl md:text-5xl font-black text-primary text-glow-green mb-2">
                {item.pct}
              </p>
              <p className="font-display text-lg font-bold text-foreground">{item.label}</p>
              <div className="w-12 h-1 bg-secondary mx-auto my-3 rounded" />
              <p className="font-body text-sm text-muted-foreground italic">= {item.caption}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tokenomics;
