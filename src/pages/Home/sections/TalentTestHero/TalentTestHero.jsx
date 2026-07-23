import { Award, BrainCircuit, Clock3, FileBadge, Medal, Trophy, Users } from "lucide-react";
import { SECTION_IDS } from "../../../../constants/sectionIds";
import { useLanguage } from "../../../../context/LanguageContext";
import emblem from "../../../../assets/images/home/talent-test-emblem.png";
import leftStudent from "../../../../assets/images/home/student-writing.png";
import rightStudent from "../../../../assets/images/home/student-learning.png";
const benefits = [
  [Trophy, "Daily Topper Recognition"],
  [Medal, "10-Day Achievement Awards"],
  [Award, "Cash Scholarship Awards"],
  [BrainCircuit, "AI-Powered Smart Examination"],
  [FileBadge, "Digital Certificate for Every Participant"],
];
export default function TalentTestHero() {
  const { t } = useLanguage();
  return (
    <section id={SECTION_IDS.home} className="talent-hero anchored-section">
      <div className="sun-rays" />
      <img className="hero-student left" src={leftStudent} alt="Student writing the TOPIQ test" />
      <img
        className="hero-emblem"
        src={emblem}
        alt="TOPIQ Talent Test — Every Talent Deserves Recognition"
      />
      <img className="hero-student right" src={rightStudent} alt="Student learning with TOPIQ" />
      <div className="hero-ribbon">“{t("Every Talent Deserves Recognition.")}”</div>
      <div className="hero-numbers">
        <strong className="hero-stat-blue">
          100<small>{t("Days")}</small>
        </strong>
        <strong>
          6000<small>MCQs</small>
        </strong>
        <span>
          {t("Every Day")}
          <b>
            <FileBadge />
            60 MCQs
          </b>
        </span>
        <span>
          {t("Daily")}
          <b>
            <Clock3 />
            40 {t("Minutes")}
          </b>
        </span>
      </div>
      <div className="benefit-band">
        {benefits.map(([I, x]) => (
          <div key={x}>
            <I />
            <b>{t(x)}</b>
          </div>
        ))}
      </div>
      <div className="hero-audience">
        <Users />
        <span>
          {t("For students of")}
          <b>{t("Class 3 to 12 & Competitive (12th Above)")}</b>
        </span>
      </div>
      <div className="hero-bottom">
        ★ {t("Building Future Achievers Through Learning, Competition & Recognition")} ★
      </div>
    </section>
  );
}
