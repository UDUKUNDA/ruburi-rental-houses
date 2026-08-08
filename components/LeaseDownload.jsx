"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";

export default function LeaseDownload() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const [isDownloading, setIsDownloading] = useState(false);

  const leaseContent = `
AMASEZERANO YO GUKODESHA INZU - RUBURI RENTAL HOUSES

1. Kuba ukodesha(Umupangayi)
Njye,...........(izina ry'umukodesha), nemeye gukodesha inzu kwa Ruburi, akarere ka (...), umurenge wa (...), intara ya (...).

2. Igihe cyo gukodesha
Iyi nzu ikodeshwa kuva itariki (...), kugeza itariki (...). Igihe cyo gukodesha gishobora kongerwa muyandi amasezerano.

3. Amafaranga yo gukodesha
Amafaranga yo gukodesha iyi nzu ni (....) Frw buri kwezi. Ayo mafaranga akishyurwa mbere y'itariki 5 buri kwezi.

4. Amazi n'umuriro
Amazi n'umuriro bikishyurwa n'ukodesha. Ayo mafaranga akishyurwa mbere y'itariki 5 buri kwezi.

5. Ibikoresho by'inzu
Ukodesha agomba kwirinda kwangiza ibikoresho byose by'inzu. Niba hari icyangijwe, ukodesha agomba kubyishyura cyangwa akabisana.

6. Kubana neza
Ukodesha agomba kubaha bagenzi be, kwirinda gukorera cyangwa guhohoterana, no gukora amasuku nk'uko biteganyijwe.

7. Umushyitsi
Mugihe ukodesha azanye umushyitsi akamara ibyumweru bibiri by'uko kwezi mubana, azajya amwishyurira amafaranga y'umuriro, amazi n'inzu.

8. Isuku
Ukodesha agomba kubahiriza gahunda yo gukora amasuku mu bwiherero, ubwogero, imbuga ndetse n'inzu. Gahunda yogukora aya masuku azajya ayihabwa.

9. Isuku y'umushyitsi
Mugihe umukodesha afite umushyitsi, agomba kumutoza isuku yo mu bwiherero n'ubwogero. Gusuka amazi mu bwiherero mugihe amaze kubukoresha ndetse n'ibindi bigenga amasuku yo mu bwiherero.

10. Gusinywa
Ayamasezerano asinywa n'abahagarariye Ruburi Rental Houses n'ukodesha ku itariki (...).

___________________________________
Ukodesha
Itariki: .../.../...

___________________________________
Ruburi Rental Houses
Itariki: .../.../...
  `;

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      // Create a blob with the lease content
      const blob = new Blob([leaseContent], { type: "text/plain" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Amasezerano_Ruburi_${new Date().toISOString().split("T")[0]}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading lease:", error);
      alert("Hari ikibazo cyo gukura amasezerano. Ongera ugerageze.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section
      id="download"
      className="py-16 md:py-24 bg-gradient-to-br from-ruburi-orange/5 via-ruburi-yellow/5 to-ruburi-green/5"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-ruburi-orange via-ruburi-yellow to-ruburi-green bg-clip-text text-transparent">
              Sinyisha Amasezerano
            </span>
          </h2>
          <p className="text-lg text-ruburi-dark/70 mb-8 max-w-2xl mx-auto">
            Kanda kuri buto hepfo ugashyira umukono ku masezerano yo gukodesha
            inzu. Amasezerano azamanukana mu buryo bwa PDF cyangwa DOC.
          </p>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="px-10 py-5 bg-gradient-to-r from-ruburi-orange to-ruburi-yellow text-white font-bold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isDownloading ? (
                <span className="flex items-center gap-3">
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Biramanuka...
                </span>
              ) : (
                "📄 Sinyisha Amasezerano"
              )}
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 p-6 bg-white/80 backdrop-blur rounded-2xl shadow-lg border border-ruburi-orange/20"
          >
            <p className="text-sm text-ruburi-dark/60">
              💡 <span className="font-semibold">Icyitonderwa:</span>{" "}
              Amasezerano a dawunulodingwa mu buryo bwa document. Nyuma yo gusinywa,
              ubasha kuyohereza kuri willyhakiruwera@gmail.com cyangwa ukayazana muntoki.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}