'use client';
import { motion } from "framer-motion";


export default function Hero() {
  return (
    <section className="min-h-[90vh] flex items-center justify-center text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }} 
        className="max-w-4xl" 
      >
        <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight text-white">
          Build <span className="text-indigo-400">Digital Products</span><br />
          That Actually Convert.
        </h1>

        <p className="mt-8 text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
          We design and develop high-performance digital experiences that help startups and companies grow faster.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-xl font-semibold transition transform hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/20"
          >
            Start Your Project
          </button>

          <button 
            className="w-full sm:w-auto border border-white/10 bg-white/5 hover:bg-white/10 hover:border-indigo-400 px-10 py-4 rounded-xl transition text-white"
          >
            See Demo
          </button>
        </div>
      </motion.div>
    </section>
  );
}