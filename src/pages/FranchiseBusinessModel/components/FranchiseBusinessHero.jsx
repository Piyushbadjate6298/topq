import Logo from "../../../components/common/Logo";
import { useLanguage } from "../../../context/LanguageContext";
import { franchiseImages, franchiseIntro } from "../franchiseBusinessModelData";

export default function FranchiseBusinessHero() {
  const { t } = useLanguage();

  return (
    <header className="fbm-hero">
      <div className="fbm-hero-brand">
        <Logo />
      </div>

      <div className="fbm-hero-copy">
        <h1>{t(franchiseIntro.title)}</h1>

        <p className="fbm-ribbon">
          {t(franchiseIntro.ribbon)}
        </p>

        <p className="fbm-tagline">
          {t(franchiseIntro.tagline)}
        </p>

        <p className="fbm-description">
          {t(franchiseIntro.description)}
        </p>
      </div>

      <div
        className="fbm-building"
        role="img"
        aria-label={t("TOPIQ Talent Test franchise centre")}
        style={{ backgroundImage: `url("${franchiseImages.referencePoster}")` }}
      />
    </header>
  );
}
