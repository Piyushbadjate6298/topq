import { CheckCircle2, BarChart3, Award, Trophy } from "lucide-react";
import { PageHero, Panel, Reveal } from "../../../../components/UI";
import { useLanguage } from "../../../../context/LanguageContext";
import groupStrip from "../../../../assets/images/learning-groups/learning-group-icons.png";
import g1 from "../../../../assets/images/learning-groups/foundation-learning.png";
import g2 from "../../../../assets/images/learning-groups/concept-building.png";
import g3 from "../../../../assets/images/learning-groups/academic-excellence.png";
import g4 from "../../../../assets/images/learning-groups/career-preparation.png";
import g5 from "../../../../assets/images/learning-groups/competitive-excellence.png";
const groups = [
  {
    title: "Group 1",
    grade: "Class 3 to 5",
    image: g1,
    focus: "Foundation Learning",
    items: [
      "School Curriculum",
      "Scholarship Preparation",
      "Mental Ability",
      "Logical Thinking",
      "Basic Mathematics",
      "Language Skills",
      "General Knowledge",
    ],
    prep: "Scholarship Exams, Navodaya Entrance & Olympiad Foundation",
    color: "green",
  },
  {
    title: "Group 2",
    grade: "Class 6 to 8",
    image: g2,
    focus: "Concept Building",
    items: [
      "School Curriculum",
      "Scholarship Preparation",
      "NMMS Foundation",
      "Mental Ability",
      "Logical Reasoning",
      "Mathematics & Science",
      "General Knowledge",
    ],
    prep: "Scholarship, NMMS, Navodaya, Olympiad & Sainik School Entrance",
    color: "blue",
  },
  {
    title: "Group 3",
    grade: "Class 9 & 10",
    image: g3,
    focus: "Academic Excellence & Competitive Foundation",
    items: [
      "School Curriculum",
      "Mathematics",
      "Science",
      "English",
      "Mental Ability",
      "Logical Reasoning",
      "Current Affairs",
    ],
    prep: "Board Exams, MHT-CET Foundation, JEE/NEET Foundation",
    color: "purple",
  },
  {
    title: "Group 4",
    grade: "Class 11 & 12",
    image: g4,
    focus: "Higher Education & Career Preparation",
    items: [
      "Subject Knowledge",
      "Analytical Thinking",
      "Quantitative Aptitude",
      "Logical Reasoning",
      "General Awareness",
    ],
    prep: "JEE, NEET, MHT-CET and Higher Education Entrance Examinations",
    color: "orange",
  },
  {
    title: "Group 5",
    grade: "Competitive (12th Above)",
    image: g5,
    focus: "Competitive Excellence",
    items: [
      "Quantitative Aptitude",
      "Logical Reasoning",
      "English",
      "General Awareness",
      "Current Affairs",
      "Analytical Ability",
    ],
    prep: "UPSC, MPSC, Banking, SSC, Railways & Other Competitive Examinations",
    color: "teal",
  },
];
export default function LearningGroups() {
  const { t } = useLanguage();
  return (
    <>
      <PageHero
        eyebrow="Learning Groups"
        title="Structured Learning for Every Stage of Academic Growth"
        subtitle="TOPIQ Talent Test is designed according to the learning needs of students at different academic levels. Each group follows a dedicated syllabus, question pattern and difficulty level to ensure age-appropriate learning and fair competition."
      >
        <div className="reference-art groups-reference">
          <img src={groupStrip} alt="Five TOPIQ learning group symbols" />
        </div>
      </PageHero>
      <section className="groups-grid">
        {groups.map((g) => (
          <Panel key={g.title} title={g.title} className={`${g.color}-head group-card`}>
            <h3>{t(g.grade)}</h3>
            <img className="group-icon-image" src={g.image} alt="" />
            <h4>
              {t("Focus:")} <b>{t(g.focus)}</b>
            </h4>
            <ul>
              {g.items.map((x) => (
                <li key={x}>• {t(x)}</li>
              ))}
            </ul>
            <div className="prepares">
              <CheckCircle2 />
              <span>
                <small>{t("Prepares for:")}</small>
                {t(g.prep)}
              </span>
            </div>
          </Panel>
        ))}
      </section>
      <Reveal className="learning-strip">
        <span>
          <Award />
          {t("Age-appropriate learning")}
        </span>
        <span>
          <BarChart3 />
          {t("Step-by-step growth")}
        </span>
        <span>
          <CheckCircle2 />
          {t("Fair competition for all")}
        </span>
        <span>
          <Trophy />
          {t("Better preparation, brighter future")}
        </span>
      </Reveal>
    </>
  );
}
