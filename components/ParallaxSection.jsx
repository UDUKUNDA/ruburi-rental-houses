"use client";

import { useEffect, useRef, useState } from "react";

export default function ParallaxSection() {
  const ref = useRef(null);
  const [scroll, setScroll] = useState(0);
  const [v, setV] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, 1 - (r.top + r.height * 0.8) / (vh + r.height)));
      setScroll(p);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const o = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setV(true), o.disconnect()),
      { threshold: 0.2 }
    );
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);

  const stats = [
    { n: "10+", l: "Myaka y'Akazi", d: "imyaka 10 dukora." },
    { n: "500+", l: "Inzu Dizunguruka", d: "Amazu meza." },
    { n: "4.9/5", l: "Iterabwino", d: "Abakiriya bacu barivugira.." },
  ];

  return (
    <section ref={ref} className="relative py-20 sm:py-28 lg:py-32 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage:
            "url('https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=inside%20cozy%20modern%20Rwandan%20rental%20apartment%20natural%20light%20warm%20wood%20green%20plants&image_size=landscape_16_9')",
          transform: `translateY(${scroll * -70}px) scale(${1 + scroll * 0.06})`,
          transition: "transform 0.1s linear",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-950/90 via-gray-950/85 to-success-950/90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(250,204,21,0.18),transparent_50%)]" />

      <div className="relative container-lg">
        <div className={`max-w-3xl mx-auto text-center mb-12 sm:mb-16 transition-all duration-700 ${v ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="chip bg-accent-500/15 border border-accent-300/30 text-accent-200 backdrop-blur-sm mb-5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            Kuki waba kwa Ruburi?
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl text-white mb-4 leading-tight text-balance">
            Abantu benshi{" "}
            <span className="bg-gradient-to-r from-accent-300 via-primary-300 to-success-300 bg-clip-text text-transparent">
              bakomeje kwishimira inzu zacu. zifite amadirishya meza koko.
            </span>
          </h2>
          <p className="text-white/80 text-sm sm:text-lg leading-relaxed">
            Dutanga serivisi nziza.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 max-w-5xl mx-auto">
          {stats.map((s, i) => (
            <div
              key={s.l}
              className={`relative rounded-3xl p-6 sm:p-8 text-center bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 hover:border-accent-300/30 transition-all duration-700 group ${v ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${(i + 2) * 120}ms` }}
            >
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-accent-400/0 via-success-400/0 to-primary-400/0 group-hover:from-accent-400/20 group-hover:via-success-400/10 group-hover:to-primary-400/20 transition-all duration-700 pointer-events-none" />
              <div className="relative">
                <div className="mb-4 inline-block">
                  <span className="block font-display font-black text-4xl sm:text-5xl lg:text-6xl bg-gradient-to-br from-accent-300 via-primary-300 to-success-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-500">
                    {s.n}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white mb-2">{s.l}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{s.d}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-semibold text-white/75 transition-all duration-700 ${v ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`} style={{ transitionDelay: "700ms" }}>
          {[
            "Dafite urupapuro rw'ibanze",
            "Serivisi 24/7",
            "Amafaranga agomba kwishyurika neza",
            "Serivisi y'ubukode",
          ].map((b) => (
            <span key={b} className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
              <svg className="w-4 h-4 text-success-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M5 13l4 4L19 7" />
              </svg>
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
