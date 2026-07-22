import { Mail, Phone } from "lucide-react";
import { contactDetails } from "../../../config/contact";
import { useLanguage } from "../../../context/LanguageContext";
import Logo from "../../common/Logo";
export default function Footer() {
  const { ui } = useLanguage();
  return (
    <footer>
      <div>
        <Logo />
        <p>{ui.footer}</p>
      </div>
      <section className="footer-contact">
        <h2>{ui.contact}</h2>
          <a href={contactDetails.emailLink}>
          <Mail />
            {contactDetails.email}
        </a>
          <a href={contactDetails.phoneLink}>
          <Phone />
            {contactDetails.phone}
        </a>
      </section>
      <p className="copy">{ui.rights}</p>
    </footer>
  );
}
