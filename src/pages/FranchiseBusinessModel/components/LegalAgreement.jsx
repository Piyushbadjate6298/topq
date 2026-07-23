import { FileSignature } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { agreementTerms } from "../franchiseBusinessModelData";

export default function LegalAgreement() {
  const { t } = useLanguage();

  return (
    <section className="fbm-legal">
      <div className="fbm-legal-title">
        <FileSignature aria-hidden="true" />
        <div>
          <p>{t("The agreement shall clearly define:")}</p>
          <h2>{t("Legal Franchise Agreement")}</h2>
        </div>
      </div>
      <ul>
        {agreementTerms.map((term) => <li key={term}>{t(term)}</li>)}
      </ul>
    </section>
  );
}
