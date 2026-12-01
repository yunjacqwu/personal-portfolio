"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Code2, Building2 } from "lucide-react";

interface ExperienceItem {
  company: string;
  logo?: string;
  role: string;
  period: string;
  location: string;
  description: string[];
  technologies: string[];
}

interface ExperienceProps {
  dict: {
    title: string;
    accent: string;
    technologiesLabel: string; // <-- Tambahkan ini di interface
    list: ExperienceItem[];
  };
}

export default function Experience({ dict }: ExperienceProps) {
  return (
    <section id="experience" className="scroll-mt-14 py-8 md:py-12 relative">
      <div className="relative z-10 w-full md:w-[min(79vw,1150px)] md:left-1/2 md:-translate-x-1/2">
        {/* Badge Judul */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-brand-text">
            {dict.title}{" "}
            <span className="text-brand-purple">{dict.accent}</span>.
          </h2>
        </div>

        {/* List Experience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {dict.list.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="h-full"
            >
              <div className="h-full bg-white border border-brand-text/10 rounded-[24px] p-5 md:p-6 shadow-sm hover:shadow-xl hover:border-brand-purple/20 transition-all duration-300 group overflow-hidden relative transform-gpu">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* --- HEADER KARTU --- */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 relative z-10">
                  <div className="flex items-center gap-5">
                    {item.logo ? (
                      <img
                        src={item.logo}
                        alt={item.company}
                        className="w-10 h-10 md:w-12 md:h-12 object-contain shrink-0 group-hover:scale-105 transition-transform duration-300 transform-gpu"
                      />
                    ) : (
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-brand-text/5 flex items-center justify-center shrink-0 border border-brand-text/10 group-hover:scale-105 group-hover:bg-brand-purple/10 group-hover:border-brand-purple/20 transition-all duration-300 transform-gpu">
                        <Building2 className="w-5 h-5 text-brand-text/50 group-hover:text-brand-purple transition-colors" />
                      </div>
                    )}
                    <div>
                      <h4 className="text-base md:text-lg font-black text-brand-text leading-tight mb-1">
                        {item.role}
                      </h4>
                      <p className="text-sm md:text-base font-bold text-brand-purple">
                        {item.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 text-xs md:text-sm font-bold text-brand-text/60 md:text-right bg-brand-text/[0.02] md:bg-transparent p-4 md:p-0 rounded-2xl md:rounded-none border md:border-none border-brand-text/5">
                    <div className="flex items-center md:justify-end gap-2">
                      <Calendar className="w-3.5 h-3.5 text-brand-text/40" />
                      <span className="whitespace-nowrap">{item.period}</span>
                    </div>
                    <div className="flex items-center md:justify-end gap-2">
                      <MapPin className="w-3.5 h-3.5 text-brand-text/40" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                {/* --- BODY KARTU --- */}
                <div className="flex flex-col gap-3 mb-6 relative z-10">
                  {item.description.map((desc, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-brand-blue mt-2 shrink-0 group-hover:bg-brand-purple transition-colors duration-300" />
                      <p className="text-sm text-brand-text/70 font-medium leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* --- FOOTER KARTU --- */}
                <div className="border-t border-brand-text/5 pt-6 relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Code2 className="w-4 h-4 text-brand-text/40" />
                    <span className="text-xs font-black tracking-wide text-brand-text/60 uppercase">
                      {dict.technologiesLabel}{" "}
                      {/* <-- Teks hardcoded diubah menjadi dinamis */}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {item.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-brand-text/5 text-brand-text/80 text-xs font-bold rounded-full border border-brand-text/5 group-hover:border-brand-purple/10 group-hover:bg-brand-purple/5 transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
