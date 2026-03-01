import { motion } from "framer-motion";

const memes = [
  { emoji: "🦛☕", title: "CAFFEINATED HIPPO", desc: "Sleep is for the weak" },
  { emoji: "📈🔥", title: "CHART ON FIRE", desc: "Bears can't handle this" },
  { emoji: "💎🙌", title: "DIAMOND HOOVES", desc: "We don't sell here" },
  { emoji: "🚀🌕", title: "MOON MISSION", desc: "Next stop: Valhalla" },
  { emoji: "🧠⚡", title: "200 IQ PLAY", desc: "They called us crazy" },
  { emoji: "🦛💪", title: "HIPPO STRONG", desc: "The herd is unstoppable" },
];

const MemeWarRoom = () => {
  return (
    <section id="memes" className="py-20">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-5xl font-black text-center mb-4 gradient-text"
        >
          MEME WAR ROOM
        </motion.h2>
        <p className="text-center text-muted-foreground mb-12 font-body">
          Arm yourself. Share relentlessly.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {memes.map((meme, i) => (
            <motion.div
              key={meme.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ rotate: Math.random() > 0.5 ? 2 : -2, scale: 1.05 }}
              className="bg-card border border-border rounded-2xl p-6 text-center cursor-pointer hover:box-glow-combo hover:border-primary/50 transition-all duration-200"
            >
              <span className="text-4xl md:text-5xl block mb-3">{meme.emoji}</span>
              <p className="font-display text-sm md:text-base font-bold text-foreground">{meme.title}</p>
              <p className="font-body text-xs text-muted-foreground mt-1">{meme.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemeWarRoom;
