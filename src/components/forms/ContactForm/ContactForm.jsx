import { useState } from "react";
import { Send } from "lucide-react";
import { contactDetails } from "../../../config/contact";
import { useLanguage } from "../../../context/LanguageContext";
import { prepareContactEnquiry } from "../../../services/contactService";
import { validateContactForm } from "./contactFormValidation";

export default function ContactForm() {
  const { t } = useLanguage();
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = prepareContactEnquiry(event.currentTarget);
    const nextErrors = validateContactForm(data, t);
    setErrors(nextErrors);
    setNotice(
      Object.keys(nextErrors).length
        ? ""
        : t(
            "Your details are valid. Online submission is not configured yet; " +
              "please contact TOPIQ by email or phone."
          )
    );
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label>
        {t("Name")}
        <input name="name" placeholder={t("Your name")} aria-invalid={!!errors.name} />
        {errors.name && <small>{errors.name}</small>}
      </label>
      <label>
        {t("Email")}
        <input
          name="email"
          type="email"
          placeholder={contactDetails.email}
          aria-invalid={!!errors.email}
        />
        {errors.email && <small>{errors.email}</small>}
      </label>
      <label>
        {t("Phone")}
        <input
          name="phone"
          inputMode="numeric"
          placeholder={contactDetails.phone}
          aria-invalid={!!errors.phone}
        />
        {errors.phone && <small>{errors.phone}</small>}
      </label>
      <label>
        {t("Message")}
        <textarea
          name="message"
          placeholder={t("Tell us how you would like to join TOPIQ")}
          aria-invalid={!!errors.message}
        />
        {errors.message && <small>{errors.message}</small>}
      </label>
      <button type="submit">
        <Send />
        {t("Send Enquiry")}
      </button>
      {notice && <p className="form-notice">{notice}</p>}
    </form>
  );
}
