import Image from "next/image";
import type { PartnersDict } from "@/app/dictionaries";

interface TeamSectionProps {
  dict: PartnersDict["team"];
  lang: string;
}

export function TeamSection({ dict }: TeamSectionProps) {
  const marcelaLinkedin =
    dict.members[0]?.linkedin ?? "https://www.linkedin.com/in/marcelasanchezintercultural/";
  const adrianaLinkedin =
    dict.members[1]?.linkedin ?? "https://www.linkedin.com/in/adrianasancheztechforesight/";

  return (
    <section id="team" className="bg-white py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="relative w-full min-h-[400px] lg:min-h-[600px] grid grid-cols-2 p-4 lg:p-12 gap-4 sm:gap-6">
            <div className="relative w-full h-full">
              <a
                href={marcelaLinkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full h-full transition-opacity hover:opacity-85"
              >
                <Image
                  alt="Marcela Sánchez Vargas"
                  className="w-full h-full object-cover rounded-xl shadow-md"
                  src="/images/pack_imagenes_web/04_perfil_marcela_sanchez.jpg"
                  width={360}
                  height={820}
                />
              </a>
            </div>
            <div className="relative w-full h-full">
              <a
                href={adrianaLinkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full h-full transition-opacity hover:opacity-85"
              >
                <Image
                  alt="Adriana Sánchez Halleux"
                  className="w-full h-full object-cover rounded-xl shadow-md"
                  src="/images/pack_imagenes_web/05_perfil_adriana_sanchez.jpg"
                  width={360}
                  height={820}
                />
              </a>
            </div>
            <div className="absolute bottom-6 left-8 sm:left-16 text-white text-[10px] tracking-[0.24em] uppercase opacity-95 drop-shadow-md pointer-events-none bg-black/55 px-3 py-1.5 rounded-full">
              {dict.studioLocation}
            </div>
          </div>

          <div className="px-5 sm:px-8 lg:px-16 py-16 lg:py-12 flex flex-col justify-center items-center min-h-[400px] lg:min-h-[600px]">
            <div className="max-w-xl min-w-0 w-full">
              <span className="tick text-[11px] tracking-[0.28em] uppercase text-burgundy font-semibold">
                {dict.eyebrow}
              </span>
              <h2 className="font-serif text-[32px] sm:text-[44px] lg:text-[60px] text-foreground my-6 leading-[1.04] tracking-[-0.02em]">
                {dict.headlinePart1}
                <br />
                <span className="italic font-medium text-burgundy">{dict.headlineAccent}</span>
              </h2>
              <p className="text-[14px] sm:text-[16px] text-surface-variant mb-10 leading-relaxed">
                {dict.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {dict.members.map((member) => (
                  <div
                    key={member.name}
                    className="p-5 rounded-xl bg-[#F9FAFB] border border-foreground/10 flex flex-col justify-between"
                  >
                    <div>
                      <p className="font-serif text-lg font-bold text-foreground">{member.name}</p>
                      <p className="text-[11px] tracking-[0.14em] uppercase text-[#7A0F32] font-semibold mt-1 mb-3">
                        {member.role}
                      </p>
                      {member.bio && (
                        <p className="text-[13px] text-surface-variant leading-relaxed mb-4">
                          {member.bio}
                        </p>
                      )}
                    </div>
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#7A0F32] hover:underline mt-2"
                      >
                        <span>{dict.cta} →</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>

              <a
                href="https://www.linkedin.com/company/gpmfsas"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-4 border border-outline px-8 py-4 rounded-full transition-all duration-300 hover:bg-burgundy hover:text-white hover:border-burgundy"
              >
                <span className="text-[11px] uppercase tracking-[0.24em]">GPMF · {dict.cta}</span>
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
