'use client';
import { motion } from "framer-motion";

const features = [
  { icon: "⚡", label: "lightning", title: "Ultra Fast", desc: "Optimized performance for blazing fast experiences." },
  { icon: "🎯", label: "target", title: "Conversion Focused", desc: "Design made to turn visitors into clients." },
  { icon: "🛡", label: "shield", title: "Secure", desc: "Built with modern security standards." }
];

export default function Features() {
  return (
    <section id="features" className="py-32 bg-gradient-to-b from-[#0B0F19] to-[#0E1324] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-16"
        >
          Why Choose Us?
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f) => (
            <motion.div
              key={f.title} // Usamos el título como key única
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-indigo-400 transition-colors group"
            >
              <div 
                className="text-indigo-400 text-3xl mb-4"
                role="img" 
                aria-label={f.label}
              >
                {f.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{f.title}</h3>
              <p className="text-gray-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}