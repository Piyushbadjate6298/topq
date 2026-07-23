import {
  Apple,
  ArrowUp,
  ChevronRight,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Play,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { contactDetails } from "../../../config/contact";
import { useLanguage } from "../../../context/LanguageContext";

const footerColumns = [
  {
    title: "Company",
    links: [
      ["Home", "/#home"],
      ["About", "/about-talent-test"],
      ["Features", "/#vision"],
      ["How It Works", "/exam-format"],
      ["Download App", "/#join-topiq"],
    ],
  },
  {
    title: "Exams",
    links: [
      ["UPSC", "/#learning-groups"],
      ["MPSC", "/#learning-groups"],
      ["SSC", "/#learning-groups"],
      ["Banking", "/#learning-groups"],
      ["Railway", "/#learning-groups"],
      ["NEET / JEE", "/#learning-groups"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["FAQ", "/#join-topiq"],
      ["Testimonials", "/#recognition"],
      ["Privacy Policy", "/privacy-policy"],
      ["Terms & Conditions", "/terms-and-conditions"],
      ["Support", "/#join-topiq"],
    ],
  },
];

const socialLinks = [
  ["Facebook", "f", "#"],
  ["Instagram", "◎", "#"],
  ["LinkedIn", "in", "#"],
  ["YouTube", "▶", "#"],
];

export default function Footer() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="footer" className="site-footer">
      <div className="site-footer__card">
        <section className="site-footer__brand">
          <Link className="footer-wordmark" to="/#home">
            <span className="footer-wordmark__icon">
              <GraduationCap aria-hidden="true" />
            </span>
            <span>
              <strong>TOP-<b>IQ</b></strong>
              <small>{t("AI-Powered Learning Platform for Competitive Exams")}</small>
            </span>
          </Link>

          <p>
            {t(
              "TOPIQ helps students prepare smarter with AI-powered learning, personalized study plans, mock tests, performance analytics, leaderboards, scholarships, and expert guidance."
            )}
          </p>

          <span className="footer-badge">
            <Sparkles aria-hidden="true" />
            {t("AI Powered Learning Platform")}
          </span>

          <address>
            <a href={contactDetails.emailLink}>
              <Mail aria-hidden="true" />
              {contactDetails.email}
            </a>
            <a href={contactDetails.phoneLink}>
              <Phone aria-hidden="true" />
              {contactDetails.phone}
            </a>
            <span>
              <MapPin aria-hidden="true" />
              {t("Aurangabad, Maharashtra, India")}
            </span>
          </address>
        </section>

        <nav className="site-footer__links" aria-label={t("Footer navigation")}>
          {footerColumns.map((column) => (
            <section key={column.title}>
              <h2>{t(column.title)}</h2>
              <ul>
                {column.links.map(([label, path]) => (
                  <li key={label}>
                    <Link to={path}>
                      <ChevronRight aria-hidden="true" />
                      {t(label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>

        <section className="site-footer__connect">
          <h2>{t("Connect With Us")}</h2>
          <div className="footer-socials">
            {socialLinks.map(([label, mark, href]) => (
              <a key={label} href={href} aria-label={t(label)}>
                <span aria-hidden="true">{mark}</span>
              </a>
            ))}
            <a href="#" aria-label={t("X / Twitter")} className="footer-x">
              X
            </a>
          </div>

          <h3>
            <Download aria-hidden="true" />
            {t("Download Our App")}
          </h3>

          <div className="footer-apps">
            <a href="#" aria-label={t("Get TOPIQ on Google Play")}>
              <span><Play aria-hidden="true" /></span>
              <span>
                <small>{t("Get it on")}</small>
                <strong>Google Play</strong>
              </span>
              <ExternalLink aria-hidden="true" />
            </a>
            <a href="#" aria-label={t("Download TOPIQ on the App Store")}>
              <span><Apple aria-hidden="true" /></span>
              <span>
                <small>{t("Download on the")}</small>
                <strong>App Store</strong>
              </span>
              <ExternalLink aria-hidden="true" />
            </a>
          </div>
        </section>

        <div className="site-footer__bottom">
          <div>
            <p>{t("© 2026 TOPIQ. All Rights Reserved.")}</p>
            <small>
              {t("Designed with")} <b>♥</b> {t("for ambitious learners.")}
            </small>
          </div>
          <button type="button" onClick={scrollToTop}>
            <ArrowUp aria-hidden="true" />
            {t("Back to Top")}
          </button>
        </div>
      </div>
    </footer>
  );
}
