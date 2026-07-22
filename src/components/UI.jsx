import { useEffect } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
export function Reveal({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
    >
      {children}
    </motion.div>
  );
}
export function PageHero({ eyebrow, title, subtitle, children }) {
  const { t } = useLanguage();
  const e = t(eyebrow),
    ttl = t(title),
    sub = t(subtitle);
  useEffect(() => {
    document.title = `${e} | TOPIQ Talent Test`;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = sub;
  }, [e, sub]);
  return (
    <section className="page-hero">
      <div className="hero-copy">
        <p className="eyebrow">{e}</p>
        <h1>{ttl}</h1>
        <p>{sub}</p>
      </div>
      {children}
    </section>
  );
}
export function Panel({ title, icon: Icon, children, className = "" }) {
  const { t } = useLanguage();
  return (
    <Reveal className={`panel ${className}`}>
      <h2>
        {Icon && <Icon />}
        {t(title)}
      </h2>
      {children}
    </Reveal>
  );
}
export function IconBadge({ icon: Icon, color = "blue" }) {
  return (
    <span className={`icon-badge ${color}`}>
      <Icon />
    </span>
  );
}
