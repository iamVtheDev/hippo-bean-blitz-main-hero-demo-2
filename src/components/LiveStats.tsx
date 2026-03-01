import { motion } from "framer-motion";

const stats = [
  { label: "Market Cap", value: "$4.2M", icon: "📈" },
  { label: "Holders", value: "12,847", icon: "🦛" },
  { label: "Liquidity", value: "$1.8M", icon: "☕" },
  { label: "24h Volume", value: "$890K", icon: "🔥" },
];

const LiveStats = () => {
  return (
    <section id="stats" className="py-20 relative">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-black text-center mb-12 text-glow-green text-primary"
        >
          LIVE BEAN ENERGY
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-card border border-border rounded-xl p-6 text-center hover:box-glow-green transition-all duration-300 cursor-default"
            >
              <span className="text-3xl mb-2 block">{stat.icon}</span>
              <p className="font-display text-2xl md:text-3xl font-bold text-primary text-glow-green">
                {stat.value}
              </p>
              <p className="font-body text-sm text-muted-foreground mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveStats;
