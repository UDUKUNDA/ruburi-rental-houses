"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const services = [
  {
    icon: "🏠",
    title: "Amazu Meza",
    description:
      "Amazu meza afite ibyumba byinshi, ahagije, kandi ari hafi y'ibikorwaremezo.",
  },
  {
    icon: "💧",
    title: "Amazi n'Umuriro",
    description:
      "Tubaha amazi n'umuriro bihagije, kandi muburyo bubanogeye.",
  },
  {
    icon: "🤝",
    title: "Umutekano",
    description:
      "Dushishikariza kubana neza, kubaha bagenzi bacu no kwirinda amakimbirane.",
  },
  {
    icon: "🧹",
    title: "Isuku",
    description:
      "Amazu yacu aba afite isuku mu bwiherero, ubwogero n'i imbuga.",
  },
];

export default function Services() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="services" className="py-16 md:py-24 bg-white/50 backdrop-blur">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-ruburi-orange via-ruburi-yellow to-ruburi-green bg-clip-text text-transparent">
              Serivisi Zacu
            </span>
          </h2>
          <p className="text-lg text-ruburi-dark/70 max-w-2xl mx-auto">
            Tubaha serivisi nziza kugirango muzagaruke.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-ruburi-orange/10"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-ruburi-dark mb-2">
                {service.title}
              </h3>
              <p className="text-ruburi-dark/70 text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}