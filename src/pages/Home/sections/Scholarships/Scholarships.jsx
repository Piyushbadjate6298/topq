import {
  Building2,
  Landmark,
  GraduationCap,
  Award,
  Medal,
  Trophy,
  Gift,
  FileBadge,
  WalletCards,
  CheckCircle2,
} from "lucide-react";
import { PageHero, Panel, Reveal } from "../../../../components/UI";
import { useLanguage } from "../../../../context/LanguageContext";
import trophyArt from "../../../../assets/images/scholarships/scholarship-trophy.png";
const levels = [
  {
    n: "1",
    title: "TOPIQ Branch Level",
    icon: Building2,
    desc: "One TOPIQ Franchise Branch will be considered for every 3,000 active registered students (all classes combined).",
    award: "TOPIQ Branch Excellence Scholarship",
    top: "Top 10 Students (Each Class)",
    color: "green",
  },
  {
    n: "2",
    title: "TOPIQ District Level",
    icon: Landmark,
    desc: "Every 10 TOPIQ Franchise Branches will form one District Level.",
    award: "TOPIQ District Merit Scholarship",
    top: "Top 20 Students (Each Class)",
    color: "blue",
  },
  {
    n: "3",
    title: "TOPIQ Scholarship Level",
    icon: GraduationCap,
    desc: "A Scholarship Merit Ranking will be prepared after the successful completion of the 100-Day Challenge.",
    award: "TOPIQ Scholarship Excellence Awards",
    top: "Top 100 Students (Each Class)",
    color: "purple",
  },
];
const cash = [
  ["Rank 1–10", "₹11,111"],
  ["Rank 11–25", "₹9,999"],
  ["Rank 26–60", "₹7,777"],
  ["Rank 61–100", "₹5,555"],
];
export default function Scholarships() {
  const { t } = useLanguage();
  return (
    <>
      <PageHero
        eyebrow="Recognition & Scholarship Structure"
        title="Recognizing Every Effort. Rewarding Every Achievement."
        subtitle="TOPIQ follows a structured recognition system throughout the 100-Day Challenge. Students are recognized at Branch, District and Scholarship levels, ensuring continuous motivation and fair opportunities for all."
      >
        <div className="reference-art trophy-reference">
          <img src={trophyArt} alt="TOPIQ scholarship trophy" />
          <span>{t("Excel. Achieve. Shine.")}</span>
        </div>
      </PageHero>
      <section className="level-grid">
        {levels.map((l, i) => (
          <Panel
            key={l.title}
            title={`${l.n}  ${t(l.title)}`}
            icon={l.icon}
            className={`${l.color}-head level-card`}
          >
            <p>{t(l.desc)}</p>
            <div className="award-title">
              <Award />
              <div>
                <b>{t(l.award)}</b>
                <small>{t(l.top)}</small>
              </div>
            </div>
            {i === 2 ? (
              <div className="cash-table">
                <h3>{t("Cash Scholarship")}</h3>
                {cash.map(([r, a]) => (
                  <div key={r}>
                    <Medal />
                    <span>{r}</span>
                    <b>{a}</b>
                  </div>
                ))}
              </div>
            ) : (
              <div className="recognition">
                <h3>{t("Recognition")}</h3>
                <span>
                  <FileBadge /> {t("Certificate")}
                </span>
                <span>
                  <Trophy /> {t("Memento")}
                </span>
                <span>
                  <Gift /> {t("Gift")}
                </span>
              </div>
            )}
          </Panel>
        ))}
      </section>
      <Reveal className="participant">
        <Award />
        <h2>{t("Every participant receives")}</h2>
        <CheckCircle2 />
        <span>{t("Digital Participation Certificate")}</span>
      </Reveal>
      <section className="mission compact">
        <WalletCards />
        <div>
          <h2>{t("Rewarding commitment at every level")}</h2>
          <p>
            {t(
              "Earn recognition locally, progress through district rankings, and compete for national scholarship honours."
            )}
          </p>
        </div>
      </section>
    </>
  );
}
