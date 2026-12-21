import Link from "next/link";
import type { HomeDict } from "@/app/dictionaries";

interface PrinciplesSectionProps {
  dict: HomeDict["principles"];
  lang?: string;
}

export function PrinciplesSection({ dict, lang = "es" }: PrinciplesSectionProps) {
  return (
    <section id="principles" className="bg-[#F5F5F5] py-24 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14 reveal">
          <span className="tick text-[11px] tracking-[0.28em] uppercase text-burgundy font-semibold">
            {dict.eyebrow}
          </span>
          <h2 className="font-serif text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.08] tracking-[-0.01em] mt-4">
            {dict.headline}{" "}
            <span className="italic font-medium text-burgundy">
              {dict.headlineAccent}
            </span>
          </h2>
          {dict.subtitle && (
            <p className="text-[15px] sm:text-[17px] text-surface-variant leading-relaxed mt-4 max-w-2xl mx-auto">
              {dict.subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 reveal">
          {dict.items.map((item, idx) => {
            const isHighlighted = idx === 1;
            return (
              <div
                key={item.number}
                className={`bg-white rounded-2xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 hover:shadow-xl ${
                  isHighlighted
                    ? "border-2 border-[#7A0F32] shadow-md"
                    : "border border-foreground/10 shadow-sm"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    {item.badge ? (
                      <span className="inline-block px-3.5 py-1 rounded-full bg-[#7A0F32]/10 text-[#7A0F32] text-[11px] uppercase font-bold tracking-wider">
                        {item.badge}
                      </span>
                    ) : (
                      <span className="font-serif text-surface-variant/60 text-xl">
                        {item.number}
                      </span>
                    )}
                    <span className="font-serif text-surface-variant/40 text-lg">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4 leading-snug">
                    {item.title}
                  </h3>

                  {item.problem && (
                    <div
                      className={`p-4 rounded-xl border text-[13px] sm:text-[14px] leading-relaxed mb-6 ${
                        isHighlighted
                          ? "bg-amber-50/60 border-amber-200/80 text-amber-950"
                          : "bg-red-50/60 border-red-100 text-red-950"
                      }`}
                    >
                      {item.problem}
                    </div>
                  )}

                  {item.description && (
                    <p className="text-[14px] sm:text-[15px] text-surface-variant leading-relaxed mb-5">
                      {item.description}
                    </p>
                  )}

                  {item.whatWeDoLabel && (
                    <p className="text-[11px] font-semibold text-foreground/80 uppercase tracking-[0.18em] mb-3">
                      {item.whatWeDoLabel}
                    </p>
                  )}

                  <ul className="space-y-3 text-[14px] text-surface-variant mb-8">
                    {item.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <span className="text-[#7A0F32] font-bold shrink-0 mt-0.5">✓</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {item.ctaLabel && (
                  <Link
                    href={`/${lang}/diagnosis`}
                    className={`w-full py-3.5 px-5 rounded-xl text-[11px] uppercase font-semibold tracking-[0.18em] text-center transition-colors block ${
                      isHighlighted
                        ? "bg-[#7A0F32] hover:bg-[#8F123B] text-white shadow-md"
                        : "bg-[#2E2E2E] hover:bg-[#7A0F32] text-white"
                    }`}
                  >
                    {item.ctaLabel}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
