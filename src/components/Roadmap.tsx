import { motion } from "framer-motion";

const phases = [
  {
    title: "Bean Awakens",
    phase: "Phase 1",
    items: ["Launch $HIPPOBEAN", "Build degen community", "First meme barrage"],
  },
  {
    title: "Raid Everything",
    phase: "Phase 2",
    items: ["CEX listings incoming", "Influencer partnerships", "Hippo army mobilizes"],
  },
  {
    title: "Chart Obliteration",
    phase: "Phase 3",
    items: ["Break ATH repeatedly", "Global meme domination", "Merch & NFTs drop"],
  },
  {
    title: "Hippo Reigns",
    phase: "Phase 4",
    items: ["$1B market cap", "Hippo Bean DAO", "We never stop"],
  },
];

const Roadmap = () => {
  return (
    <section id="roadmap" className="py-20">
      <div className="container max-w-2xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-5xl font-black text-center mb-16 gradient-text"
        >
          DOMINATION PLAN
        </motion.h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary" />

          <div className="space-y-12">
            {phases.map((phase, i) => (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative pl-16 md:pl-20"
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-6 top-1 w-4 h-4 rounded-full bg-primary box-glow-green border-2 border-background" />

                <p className="font-display text-xs text-secondary font-bold uppercase tracking-widest mb-1">
                  {phase.phase}
                </p>
                <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-3">
                  {phase.title}
                </h3>
                <ul className="space-y-1.5">
                  {phase.items.map((item) => (
                    <li key={item} className="font-body text-sm text-muted-foreground flex items-center gap-2">
                      <span className="text-primary">▸</span> {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
