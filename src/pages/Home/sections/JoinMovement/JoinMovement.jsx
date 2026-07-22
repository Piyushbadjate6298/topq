import { CheckCircle2, Mail, Phone, Target } from "lucide-react";
import ContactForm from "../../../../components/forms/ContactForm";
import { contactDetails } from "../../../../config/contact";
import { SECTION_IDS } from "../../../../constants/sectionIds";
import { useLanguage } from "../../../../context/LanguageContext";
import book from "../../../../assets/images/join-movement/recognition-book.png";
import team from "../../../../assets/images/join-movement/topiq-movement-team.png";
import office from "../../../../assets/images/join-movement/topiq-office.png";
import { joinReasons } from "./joinMovementData";

export default function JoinMovement() {
  const { t } = useLanguage();
  return (
    <section id={SECTION_IDS.joinTopiq} className="join-section anchored-section">
      <div className="join-intro">
        <div>
          <h2>{t("Join the TOPIQ Movement")}</h2>
          <h3>{t("Learn Today. Lead Tomorrow.")}</h3>
          <p>
            {t(
              "TOPIQ Talent Test is more than an examination—it is a mission to inspire " +
                "learning, recognize talent and create future achievers."
            )}
          </p>
        </div>
        <img src={team} alt="Students, teachers and partners joining TOPIQ" />
      </div>
      <div className="join-grid">
        <div className="join-reasons">
          <h3>{t("Why Join TOPIQ?")}</h3>
          {joinReasons.map((reason) => (
            <p key={reason}>
              <CheckCircle2 />
              {t(reason)}
            </p>
          ))}
          <img src={book} alt="Book, stars and recognition trophy" />
        </div>
        <div className="contact-card">
          <h3>
            <Phone />
            {t("Contact Us")}
          </h3>
          <div className="contact-company">
            <Target />
            <div>
              <small>{t("Powered By")}</small>
              <b>Balmitra Kids Private Limited</b>
            </div>
            <img src={office} alt="TOPIQ office building" />
          </div>
          <div className="direct-contact">
            <a href={contactDetails.emailLink}>
              <Mail />
              {contactDetails.email}
            </a>
            <a href={contactDetails.phoneLink}>
              <Phone />
              {contactDetails.phone}
            </a>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
