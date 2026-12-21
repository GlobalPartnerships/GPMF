import Link from "next/link";
import type { HomeDict } from "@/app/dictionaries";

interface HomeLeadershipSectionProps {
  dict: HomeDict["leadership"];
  lang: string;
}

export function HomeLeadershipSection({ dict, lang }: HomeLeadershipSectionProps) {
  return (
    <section id="equipo" className="bg-[#F9FAFB] py-20 lg:py-24 border-y border-foreground/10">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 reveal">
          <span className="tick text-[11px] tracking-[0.28em] uppercase text-[#7A0F32] font-semibold">
            {dict.eyebrow}
          </span>
          <h2 className="font-serif text-[28px] sm:text-[38px] lg:text-[44px] font-bold text-foreground mt-4 leading-[1.15]">
            {dict.headline}
          </h2>
          {dict.subtitle && (
            <p className="text-[14px] sm:text-[16px] text-surface-variant mt-3 leading-relaxed">
              {dict.subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 reveal">
          {dict.cards.map((card) => (
            <div
              key={card.name}
              className="bg-white p-7 sm:p-8 rounded-2xl border border-foreground/10 shadow-sm flex flex-col justify-between"
            >
              <div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-1">
                  {card.name}
                </h3>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A0F32] mb-4">
                  {card.role}
                </p>
                <p className="text-[13px] sm:text-[14px] text-surface-variant leading-relaxed mb-5">
                  {card.bio}
                </p>
              </div>
              <a
                href={card.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#7A0F32] hover:underline"
              >
                <span>{card.linkedinLabel}</span>
              </a>
            </div>
          ))}
        </div>

        <div className="text-center reveal">
          <Link
            href={`/${lang}/partners`}
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#7A0F32] hover:bg-[#8F123B] text-white px-8 py-4 text-[12px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 hover:scale-105 shadow-md"
          >
            <span>{dict.ctaLabel}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
