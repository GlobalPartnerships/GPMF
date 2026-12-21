import type { PartnersDict } from "@/app/dictionaries/partners/types";
import styles from "./Partners.module.css";

interface PartnersCollaborationCtaProps {
  dict: PartnersDict["cta"];
}

export function PartnersCollaborationCta({ dict }: PartnersCollaborationCtaProps) {
  const scheduleIsExternal = dict.allyBox.scheduleCta.href.startsWith("http");

  return (
    <section className={styles.ctaSection}>
      <div className={styles.ctaInner}>
        <div className="reveal">
          <span className={styles.ctaEyebrow}>{dict.eyebrow}</span>
          <h2 className={styles.ctaTitle}>{dict.title}</h2>
          <p className={styles.ctaDescription}>{dict.description}</p>
          <ul className={styles.ctaBullets}>
            {dict.bullets.map((bullet, i) => (
              <li key={i} className={styles.ctaBullet}>
                <span className={styles.ctaBulletStar}>★</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`reveal ${styles.allyBox}`}>
          <h3 className={styles.allyBoxTitle}>{dict.allyBox.title}</h3>
          <p className={styles.allyBoxDesc}>{dict.allyBox.description}</p>
          <div className={styles.allyBoxActions}>
            <a href={dict.allyBox.emailCta.href} className={styles.allyBtnPrimary}>
              {dict.allyBox.emailCta.label}
            </a>
            <a
              href={dict.allyBox.scheduleCta.href}
              target={scheduleIsExternal ? "_blank" : undefined}
              rel={scheduleIsExternal ? "noopener noreferrer" : undefined}
              className={styles.allyBtnSecondary}
            >
              {dict.allyBox.scheduleCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
