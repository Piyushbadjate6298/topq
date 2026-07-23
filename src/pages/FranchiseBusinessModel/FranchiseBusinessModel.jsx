import FranchiseApplyCTA from "./components/FranchiseApplyCTA";
import FranchiseBusinessCards from "./components/FranchiseBusinessCards";
import FranchiseBusinessHero from "./components/FranchiseBusinessHero";
import LegalAgreement from "./components/LegalAgreement";
import { useLanguage } from "../../context/LanguageContext";
import "./FranchiseBusinessModel.css";

export default function FranchiseBusinessModel({ embedded = false }) {
  const { t } = useLanguage();

  return (
    <article className={`franchise-business-model${embedded ? " fbm-embedded" : ""}`}>
      <FranchiseBusinessHero />
      <FranchiseBusinessCards />
      <LegalAgreement />

      <div className="fbm-mission">
        <strong>
          {t("All franchise operations shall be governed strictly by the Legal Franchise Agreement.")}
        </strong>

        <span>
          {t("Be a Part of a Mission that")}{" "}
          <b>{t("Transforms Education")}</b>{" "}
          {t("and Builds Futures.")}
        </span>
      </div>

      <FranchiseApplyCTA />
    </article>
  );
}
