"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-ruburi-dark text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="text-ruburi-orange">Ruburi</span>
              <span className="text-ruburi-yellow">Rental</span>
            </h3>
            <p className="text-white/60 text-sm">
              Amazu meza yo gukodesha muri Susa.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-ruburi-yellow">aho mwatubariza</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>📞 +250 787 990 060</li>
              <li>📧 willyhakiruwera@gmail.com</li>
              <li>📍 Susa, Musanze</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-ruburi-yellow">Amasezerano</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>Gusinyisha</li>
              <li>Amategeko</li>
              <li>Gahunda</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-ruburi-yellow">Imbugankoranyambaga zacu</h4>
            <div className="flex space-x-4">
              {["📘", "🐦", "📷", "▶️"].map((icon, index) => (
                <motion.a
                  key={index}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  href="#"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-ruburi-orange transition-colors"
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-white/40">
          © 2026 Ruburi Rental Houses
        </div>
      </div>
    </footer>
  );
}