import {
  Eye,
  Target,
  TrendingUp,
  Store,
  BrainCircuit,
  Smartphone,
  Users,
  MapPin,
  Star,
  Trophy,
  GraduationCap,
  BarChart3,
} from "lucide-react";
import { PageHero, Panel, IconBadge, Reveal } from "../../../../components/UI";
import { useLanguage } from "../../../../context/LanguageContext";
import visionArt from "../../../../assets/images/vision/vision-roadmap-students.png";
const visions = [
  "To create India’s most trusted Talent Recognition & Scholarship Platform.",
  "To encourage every student to develop a daily learning habit.",
  "To make quality competitive learning accessible to every student.",
  "To recognize talent through a transparent and technology-driven evaluation system.",
  "To empower students with knowledge, confidence and future-ready skills.",
];
const road = [
  [Store, "Expansion across Maharashtra through Franchise Network."],
  [Users, "Thousands of students participating in every 100-Day Challenge."],
  [BrainCircuit, "Advanced AI-powered learning and performance analytics."],
  [Smartphone, "Mobile App & Student Learning Ecosystem."],
  [Users, "Parent Dashboard & Progress Tracking."],
  [MapPin, "National Expansion across India."],
  [Star, "New academic and skill-based competitions in the future."],
];
export default function Vision() {
  const { t } = useLanguage();
  return (
    <>
      <PageHero
        eyebrow="Our Vision & Future Roadmap"
        title="Building India’s Most Trusted Talent Recognition Platform"
        subtitle="TOPIQ Talent Test is not just a 100-day challenge—it is a long-term mission to transform the way students learn, compete and grow."
      >
        <div className="reference-art">
          <img src={visionArt} alt="Students progressing toward achievement on the TOPIQ roadmap" />
        </div>
      </PageHero>
      <section className="intro">
        <p>
          {t(
            "Our vision is to build a technology-driven education ecosystem that recognizes talent, encourages continuous learning and prepares students for future academic and competitive success."
          )}
        </p>
      </section>
      <section className="two-col">
        <Panel title="Our Vision" icon={Eye} className="blue-head">
          <ul className="feature-list">
            {visions.map((x) => (
              <li key={x}>
                <IconBadge icon={Target} color="orange" />
                {t(x)}
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Future Roadmap" icon={TrendingUp} className="green-head">
          <div className="timeline">
            {road.map(([I, x], i) => (
              <div key={x}>
                <IconBadge
                  icon={I}
                  color={["green", "orange", "blue", "purple", "teal", "red", "blue"][i]}
                />
                <p>{t(x)}</p>
              </div>
            ))}
          </div>
        </Panel>
      </section>
      <Reveal className="ecosystem">
        <h2>{t("One connected learning ecosystem")}</h2>
        <div className="eco-ring">
          <div>
            <BrainCircuit />
            <span>{t("AI-Powered Learning")}</span>
          </div>
          <div>
            <BarChart3 />
            <span>{t("Performance Analytics")}</span>
          </div>
          <div className="device">
            <strong>
              TOP<span>IQ</span>
            </strong>
            <small>Learn • Compete • Excel</small>
          </div>
          <div>
            <GraduationCap />
            <span>{t("Scholarships & Rewards")}</span>
          </div>
          <div>
            <Trophy />
            <span>{t("Recognition & Awards")}</span>
          </div>
          <div>
            <Users />
            <span>{t("Parent Dashboard")}</span>
          </div>
        </div>
      </Reveal>
      <section className="mission">
        <Target />
        <div>
          <h2>{t("Our Mission")}</h2>
          <p>
            {t("Learn Every Day.")} <b>•</b> {t("Compete Fairly.")} <b>•</b> {t("Get Recognized.")}{" "}
            <b>•</b> {t("Earn Scholarships.")}
          </p>
          <em>{t("Together, we are creating future achievers.")}</em>
        </div>
      </section>
    </>
  );
}
