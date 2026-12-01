"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface CertificatesProps {
  dict: {
    title: string;
    accent: string;
  };
}

// Data sesuai isi sertifikat. Tambah item baru di bawah, file gambar ditaruh di public/images/certificate/
const certificates = [
  {
    id: 1,
    program: "Basic Computer Algorithm Competency",
    institution: "FTI Universitas Budi Luhur",
    date: "January 8, 2025",
    img: "/images/certificate/algorithm.png",
  },
];

export default function Certificates({ dict }: CertificatesProps) {
  return (
    <section id="certificates" className="scroll-mt-14 py-8 md:py-12 relative">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Badge Judul */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-brand-text">
            {dict.title} <span className="text-brand-mint">{dict.accent}</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="group h-full flex flex-col rounded-[24px] bg-white border border-brand-text/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 md:p-8">
                <div className="min-w-0">
                  <p className="text-xs font-black uppercase tracking-wide text-brand-mint mb-1">
                    {cert.institution}
                  </p>
                  <h3 className="text-lg md:text-xl font-black text-brand-text leading-snug">
                    {cert.program}
                  </h3>
                  <p className="text-sm font-bold text-brand-text/50 mt-2">{cert.date}</p>
                </div>

                <a
                  href={cert.img}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-5 border-t border-brand-text/5 inline-flex items-center gap-2 text-sm font-bold text-brand-text/70 hover:text-brand-mint transition-colors"
                >
                  View Certificate
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
