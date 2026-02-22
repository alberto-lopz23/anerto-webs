'use client';

import { motion } from "framer-motion";
import Link from "next/link"; 

export default function CTA() {
  return (
    <section id="contact" className="py-32 text-center" aria-labelledby="cta-title">
      <motion.h2 
        id="cta-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold mb-6 text-white" 
      >
        Ready to build something amazing?
      </motion.h2>

      <p className="text-gray-300 mb-10 max-w-2xl mx-auto"> 
        Let’s work together and launch your next big idea.
      </p>


      <Link 
        href="mailto:contact@anerto.com ?subject=Interested%20in%20Your%20Services" 
        className="inline-block bg-indigo-600 hover:bg-indigo-700 px-10 py-4 rounded-xl font-semibold transition transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        Contact Us
      </Link>
    </section>
  );
}