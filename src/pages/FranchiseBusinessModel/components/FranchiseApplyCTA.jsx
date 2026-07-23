import { ArrowRight, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../../context/LanguageContext";

export default function FranchiseApplyCTA() {
  const { t } = useLanguage();

  return (
    <section className="fbm-cta">
      <UsersRound aria-hidden="true" />
      <div>
        <h2>{t("Ready to Build the Future of Education with TOPIQ?")}</h2>
        <p>{t("Fill the form and our TOPIQ partnership team will contact you.")}</p>
      </div>
      <Link to="/franchise-enquiry">
        {t("Apply For Franchise")} <ArrowRight aria-hidden="true" />
      </Link>
    </section>
  );
}
