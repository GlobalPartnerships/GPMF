import type { HomeDict } from "@/app/dictionaries";
import styles from "./LegacyCtaSection.module.css";

interface LegacyCtaSectionProps {
  dict: HomeDict["legacy"];
  lang?: string;
}

export function LegacyCtaSection({ dict, lang = "es" }: LegacyCtaSectionProps) {
  return (
    <section id="cta-legacy" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.triptychCol}>
            <div className={styles.triptych}>
              <div className={`${styles.past} whisper-shadow`}>
                <span className={styles.panelLabelLight}>
                  {dict.triptych[0].label}
                </span>
                <div>
                  <h3 className={styles.panelTitleLight}>
                    {dict.triptych[0].title}
                  </h3>
                  <p className={styles.panelSubLight}>
                    {dict.triptych[0].subtitle}
                  </p>
                </div>
              </div>
              <div className={`${styles.present} whisper-shadow`}>
                <span className={styles.panelLabelLight}>
                  {dict.triptych[1].label}
                </span>
                <div>
                  <h3 className={styles.panelTitleLight}>
                    {dict.triptych[1].title}
                  </h3>
                  <p className={styles.panelSubLight}>
                    {dict.triptych[1].subtitle}
                  </p>
                </div>
              </div>
              <div className={styles.future}>
                <span className={styles.panelLabelDark}>
                  {dict.triptych[2].label}
                </span>
                <div>
                  <h3 className={styles.panelTitleDark}>
                    {dict.triptych[2].title}
                  </h3>
                  <p className={styles.panelSubDark}>
                    {dict.triptych[2].subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.ctaCol}>
            <div className={styles.ctaInner}>
              <span className={`tick ${styles.eyebrow}`}>
                {dict.eyebrow}
              </span>
              <h2 className={styles.headline}>
                {dict.headline}{" "}
                <span className={styles.headlineAccent}>{dict.headlineAccent}</span>
              </h2>
              <p className={styles.description}>
                {dict.description}
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6">
                <a
                  href="https://calendar.app.google/8PBeDAz7zWKDmt2i6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#7A0F32] hover:bg-[#8F123B] text-white px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors text-center"
                >
                  <span>{dict.ctaButton}</span>
                </a>
                <a
                  href="mailto:contacto.gpmfsas@gmail.com?subject=Consulta%20GPMF"
                  className="inline-flex items-center justify-center rounded-full border border-foreground/25 hover:border-[#7A0F32] text-foreground hover:text-[#7A0F32] px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors text-center"
                >
                  <span>{dict.ctaPlaceholder}</span>
                </a>
              </div>
              <p className={styles.note}>
                <a href={`/${lang}/diagnosis`} className="underline hover:text-[#7A0F32] transition-colors">
                  {dict.note}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
