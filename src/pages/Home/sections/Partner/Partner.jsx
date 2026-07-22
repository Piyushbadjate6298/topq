import {
  Handshake,
  Users,
  School,
  BrainCircuit,
  ShieldCheck,
  BookOpenCheck,
  Trophy,
  TrendingUp,
  GraduationCap,
  Target,
} from "lucide-react";
import { PageHero, Panel, IconBadge, Reveal } from "../../../../components/UI";
import { useLanguage } from "../../../../context/LanguageContext";
import partnerArt from "../../../../assets/images/why-topiq/partner-handshake.png";
const reasons = [
  [School, "A unique 100-Day MCQ Talent Recognition & Scholarship Challenge"],
  [Handshake, "A structured and scalable franchise model"],
  [ShieldCheck, "Strong brand identity and marketing support"],
  [BrainCircuit, "AI-enabled online examination platform"],
  [BookOpenCheck, "Comprehensive training and operational guidance"],
  [Users, "Centralized technology and examination management"],
  [Target, "Opportunity to build a trusted education brand in your region"],
  [TrendingUp, "Long-term business growth through recurring student enrollments"],
];
export default function Partner() {
  const { t } = useLanguage();
  return (
    <>
      <PageHero
        eyebrow="Why Partner With TOPIQ?"
        title="Build a Business That Builds Futures"
        subtitle="TOPIQ Talent Test is more than an educational program—it is a long-term education business opportunity designed to create value for students, parents and franchise partners."
      >
        <div className="reference-art partner-reference">
          <img src={partnerArt} alt="TOPIQ educational partnership handshake" />
        </div>
      </PageHero>
      <section className="partner-lead">
        <div>
          <Users />
          <p>
            {t(
              "As a TOPIQ Franchise Partner, you become a part of a growing education network committed to promoting learning, talent recognition and academic excellence across Maharashtra."
            )}
          </p>
        </div>
      </section>
      <section className="two-col partner-grid">
        <Panel title="Why Choose TOPIQ?" icon={Target} className="blue-head">
          <ul className="check-list">
            {reasons.map(([I, x]) => (
              <li key={x}>
                <IconBadge icon={I} color="green" />
                <span>{t(x)}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Reveal className="partner-visual">
          <img className="partner-inline-art" src={partnerArt} alt="Hands joining in partnership" />
          <h2>{t("Together, we aim to")}</h2>
          <p>
            {t(
              "Create opportunities for students while building a sustainable and impactful education network."
            )}
          </p>
          <div className="partner-values">
            <span>
              <GraduationCap />
              {t("Empowering Students")}
            </span>
            <span>
              <Users />
              {t("Supporting Parents")}
            </span>
            <span>
              <Handshake />
              {t("Growing Partners")}
            </span>
            <span>
              <Target />
              {t("A Better Future")}
            </span>
          </div>
        </Reveal>
      </section>
      <section className="mission compact">
        <Trophy />
        <div>
          <h2>{t("Partner with TOPIQ Today")}</h2>
          <p>{t("Create Impact. Build Success. Grow with a trusted education mission.")}</p>
        </div>
      </section>
    </>
  );
}
