"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const terms = [
  {
    title: "Kubahiriza igihe cyo kwishyuriraho inzu",
    description:
      "Ugomba kwishyura amafaranga y'inzu mbere y'itariki 5 buri kwezi. Kwishyura nyuma y'itariki 5 ntibyemewe.",
  },
  {
    title: "Kwishyura amazi n'umuriro kugihe",
    description:
      "Amazi n'umuriro bigomba kwishyurwa buri kwezi mbere y'itariki 5.",
  },
  {
    title: "Kwirinda kwangiza ibikoresho wasanze",
    description:
      "Ugomba kwirinda kwangiza ibikoresho byose by'inzu. Niba hari icyangijwe, ugomba kucyishyura cyangwa ukagisana.",
  },
  {
    title: "Kubaha bagenzi bawe",
    description:
      "Ntugomba kubangamira abandi muburyo ubwaribwo bwose.",
  },
  {
    title: "Kwirinda gukorera cyangwa guhohoterana",
    description:
      "Ntugomba gukora ibikorwa by'ubugizi bwa nabi cyangwa guhohotera abandi. Ibi bikurikiranwa n'amategeko.",
  },
  {
    title: "Umushyitsi Umaze igihe",
    description:
      "Mugihe uzanye umushyitsi akamara ibyumweru bibiri by'uko kwezi mubana, uzajya umwishyurira amafaranga y'umuriro, amazi n'inzu.",
  },
  {
    title: "Gahunda yo gukora amasuku",
    description:
      "Ugomba kubahiriza gahunda yo gukora amasuku mu bwiherero, ubwogero, imbuga ndetse n'inzu. Gahunda yogukora aya masuku muzajya muyihabwa.",
  },
  {
    title: "Isuku y'umushyitsi",
    description:
      "Mugihe ufite umushyitsi ugomba kumutoza isuku yo mu bwiherero n'ubwogero. Gusuka amazi mu bwiherero mugihe amaze kubukoresha ndetse n'ibindi bigenga amasuku yo mu bwiherero.",
  },
];

export default function Terms() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="terms" className="py-16 md:py-24">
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
              Amasezerano n'Amategeko
            </span>
          </h2>
          <p className="text-lg text-ruburi-dark/70 max-w-2xl mx-auto">
            Soma neza amasezerano n'amategeko ugomba gukurikiza mugihe ukodesha
            inzu.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {terms.map((term, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-ruburi-orange"
            >
              <h3 className="text-lg font-bold text-ruburi-dark mb-2">
                {index + 1}. {term.title}
              </h3>
              <p className="text-ruburi-dark/70 text-sm">{term.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}