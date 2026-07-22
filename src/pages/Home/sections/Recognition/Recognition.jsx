import {
  Trophy,
  Sun,
  FileText,
  KeyRound,
  BarChart3,
  Medal,
  Star,
  Target,
  Crown,
  Award,
  GraduationCap,
  Banknote,
} from "lucide-react";
import { PageHero, Panel, IconBadge, Reveal } from "../../../../components/UI";
import { useLanguage } from "../../../../context/LanguageContext";
import studentsArt from "../../../../assets/images/recognition/recognition-students.png";
const daily = [
  [Sun, "Daily Topper Recognition"],
  [BarChart3, "Instant Result"],
  [FileText, "Digital Marksheet"],
  [KeyRound, "Daily Answer Key"],
  [BarChart3, "Performance Analysis"],
];
const milestones = [
  ["Day 10", "TOPIQ SPARK Award", Medal],
  ["Day 20", "TOPIQ RISE Award", Award],
  ["Day 30", "TOPIQ SHINE Award", Star],
  ["Day 40", "TOPIQ EXCEL Award", Award],
  ["Day 50", "TOPIQ FOCUS Award", Target],
  ["Day 60", "TOPIQ ACHIEVE Award", Medal],
  ["Day 70", "TOPIQ INSPIRE Award", Star],
  ["Day 80", "TOPIQ ELITE Award", Crown],
  ["Day 90", "TOPIQ CHAMPION Award", Trophy],
  ["Day 100", "TOPIQ LEGEND Award", Star],
];
const grand = [
  [Medal, "Branch Excellence Scholarship"],
  [Medal, "District Merit Scholarship"],
  [Trophy, "Scholarship Excellence Awards"],
  [Award, "Certificate + Memento"],
  [Banknote, "Cash Scholarships for Eligible Top Performers"],
];
export default function Recognition() {
  const { t } = useLanguage();
  return (
    <>
      <PageHero
        eyebrow="Recognition System"
        title="Learn • Improve • Achieve • Get Recognized"
        subtitle="TOPIQ believes that every student’s effort deserves appreciation. Recognition is provided throughout the entire 100-Day Challenge."
      >
        <div className="reference-art recognition-reference">
          <img src={studentsArt} alt="TOPIQ students receiving recognition" />
          <b>{t("Every effort matters")}</b>
        </div>
      </PageHero>
      <section className="recognition-grid">
        <Panel title="Daily Recognition" icon={Trophy} className="blue-head">
          <div className="award-list">
            {daily.map(([I, x]) => (
              <div key={x}>
                <IconBadge icon={I} color="orange" />
                <b>{t(x)}</b>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Every 10-Day Achievement Awards" icon={Star} className="purple-head">
          <div className="milestones">
            {milestones.map(([d, x, I]) => (
              <div key={d}>
                <span>{t(d)}</span>
                <IconBadge icon={I} color="orange" />
                <b>{x}</b>
              </div>
            ))}
          </div>
          <p className="award-note">🎁 {t("Award: Certificate + Memento")}</p>
        </Panel>
        <Panel title="Grand Scholarship Awards" icon={GraduationCap} className="green-head">
          <div className="grand-list">
            {grand.map(([I, x], i) => (
              <div key={x}>
                <IconBadge icon={I} color={i > 3 ? "orange" : "green"} />
                <b>{t(x)}</b>
              </div>
            ))}
          </div>
        </Panel>
      </section>
      <Reveal className="student-banner">
        <img src={studentsArt} alt="Recognized TOPIQ students" />
        <h2>{t("Every Effort is Valued. Every Achievement is Celebrated.")}</h2>
      </Reveal>
    </>
  );
}
