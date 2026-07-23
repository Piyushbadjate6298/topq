import {
  BadgeCheck,
  BarChart3,
  BookOpen,
  Building2,
  CalendarDays,
  ClipboardList,
  Cpu,
  Globe2,
  GraduationCap,
  Handshake,
  Headphones,
  Megaphone,
  Monitor,
  Settings,
  ShieldCheck,
  UserRound,
  UsersRound,
} from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import {
  companySupport,
  franchiseRequirements,
  growthOpportunities,
  revenueSharing,
} from "../franchiseBusinessModelData";

const icons = {
  badge: BadgeCheck,
  book: BookOpen,
  calendar: CalendarDays,
  clipboard: ClipboardList,
  cpu: Cpu,
  globe: Globe2,
  graduation: GraduationCap,
  growth: BarChart3,
  headset: Headphones,
  megaphone: Megaphone,
  monitor: Monitor,
  settings: Settings,
  user: UserRound,
  users: UsersRound,
};

function ListPanel({ title, items, tone, icon: HeadingIcon }) {
  const { t } = useLanguage();

  return (
    <section className={`fbm-panel fbm-panel--${tone}`}>
      <h2>
        <HeadingIcon />
        {t(title)}
      </h2>

      <ul className="fbm-list">
        {items.map(([icon, text]) => {
          const Icon = icons[icon];
          return (
            <li key={text}>
              <Icon aria-hidden="true" />
              <span>{t(text)}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function FranchiseBusinessCards() {
  const { t } = useLanguage();

  return (
    <div className="fbm-business-grid">
      <div className="fbm-column">
        <section className="fbm-panel fbm-panel--navy fbm-requirements">
          <h2>
            <Building2 />
            {t("Franchise Requirements")}
          </h2>

          <div className="fbm-requirement-block">
            <span>{t("Office Space:")}</span>
            <strong>{t(franchiseRequirements.officeSpace)}</strong>
            <Building2 aria-hidden="true" />
          </div>

          <div className="fbm-requirement-block">
            <span>{t("Investment:")}</span>
            <strong className="fbm-investment">
              {t(franchiseRequirements.investment)}
            </strong>
            <small>{t(franchiseRequirements.investmentNote)}</small>
          </div>
        </section>

        <section className="fbm-panel fbm-panel--green fbm-revenue">
          <h2>
            <span className="fbm-step">2</span>
            {t("Revenue Sharing")}
          </h2>

          <div className="fbm-revenue-content">
            <div
              className="fbm-pie"
              aria-label={t("60% company and 40% franchise partner")}
            >
              <b>60%</b>
              <b>40%</b>
            </div>

            <div>
              {revenueSharing.map((share) => (
                <p key={share.label}>
                  <strong>{share.value}%</strong> — {t(share.label)}
                </p>
              ))}
            </div>
          </div>

          <p className="fbm-note">
            {t(
              "The Franchise Partner may appoint Admission Agents as per the company's approved policies to expand admissions and business operations."
            )}
          </p>
        </section>
      </div>

      <ListPanel
        title="Company Support"
        items={companySupport}
        tone="navy"
        icon={Handshake}
      />

      <div className="fbm-column">
        <ListPanel
          title="Business Growth Opportunities"
          items={growthOpportunities}
          tone="purple"
          icon={BarChart3}
        />

        <section className="fbm-panel fbm-panel--orange fbm-agreement-summary">
          <h2>
            <ShieldCheck />
            {t("Legal Franchise Agreement")}
          </h2>

          <p>
            {t(
              "Every Franchise Partner shall execute a Legal Franchise Agreement with Balmitra Kids Private Limited before commencing operations."
            )}
          </p>
        </section>
      </div>
    </div>
  );
}
