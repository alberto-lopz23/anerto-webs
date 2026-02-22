'use client';
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const pricing = [
  {
    name: "Starter",
    price: 49,
    features: ["Landing page", "Basic SEO", "Responsive design"],
    popular: false
  },
  {
    name: "Pro",
    price: 149,
    features: ["Full website", "Dashboard", "Advanced SEO", "API integration", "Priority support"],
    popular: true
  },
  {
    name: "Enterprise",
    price: 399,
    features: ["Custom platform", "SaaS architecture", "Dedicated team"],
    popular: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 bg-[#0E1324] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Simple Pricing</h2>
          <p className="text-gray-400">Choose the plan that fits your needs.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch"> 
          {pricing.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex flex-col rounded-2xl p-8 border transition-all duration-300 ${
                p.popular
                  ? "border-indigo-500 bg-indigo-500/10 scale-105 z-10 shadow-2xl shadow-indigo-500/10"
                  : "border-white/10 bg-white/5 hover:border-white/20"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </span>
              )}

              <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold">${p.price}</span>
                <span className="text-gray-400 text-sm">/project</span>
              </div>

              <ul className="text-gray-400 space-y-4 mb-8 flex-grow">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <Check className="text-indigo-400 w-5 h-5 flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button 
                className={`w-full py-4 rounded-xl font-bold transition-all active:scale-95 ${
                  p.popular 
                  ? "bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-600/20" 
                  : "bg-white/10 hover:bg-white/20"
                }`}
              >
                Choose Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}