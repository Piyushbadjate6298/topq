import { useState } from "react";
import { Send } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { isValidEmail, isValidIndianPhone } from "../../utils/validation";
import "./FranchiseEnquiryPage.css";

const fields = [
  ["fullName", "Full Name", "text"],
  ["mobile", "Mobile Number", "tel"],
  ["email", "Email Address", "email"],
  ["city", "City", "text"],
  ["district", "District", "text"],
  ["state", "State", "text"],
  ["currentBusiness", "Current Business", "text"],
  ["investmentCapacity", "Investment Capacity", "text"],
  ["preferredLocation", "Preferred Location", "text"],
];

export default function FranchiseEnquiryPage() {
  const { t } = useLanguage();
  const [notice, setNotice] = useState("");
  const [errors, setErrors] = useState({});

  const submit = (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const next = {};
    if (!data.fullName.trim()) next.fullName = t("Full name is required.");
    if (!isValidIndianPhone(data.mobile)) {
      next.mobile = t("Enter a valid 10-digit mobile number.");
    }
    if (!isValidEmail(data.email)) next.email = t("Enter a valid email address.");
    setErrors(next);
    setNotice(
      Object.keys(next).length
        ? ""
        : t("Thank you. Your franchise application details are ready to submit.")
    );
  };

  return (
    <main className="franchise-enquiry-page">
      <header>
        <span>{t("Partner with TOPIQ")}</span>
        <h1>{t("Apply For Franchise")}</h1>
        <p>{t("Fill the form and our TOPIQ partnership team will contact you.")}</p>
      </header>
      <form onSubmit={submit} noValidate>
        {fields.map(([name, label, type]) => (
          <label key={name}>
            {t(label)}{["fullName", "mobile", "email"].includes(name) ? " *" : ""}
            <input
              name={name}
              type={type}
              inputMode={name === "mobile" ? "numeric" : undefined}
              maxLength={name === "mobile" ? 10 : undefined}
              aria-invalid={!!errors[name]}
              placeholder={t(`Enter ${label.toLowerCase()}`)}
            />
            {errors[name] && <small>{errors[name]}</small>}
          </label>
        ))}
        <label className="franchise-form-wide">
          {t("Tell us about your requirements")}
          <textarea
            name="requirements"
            placeholder={t("Share your franchise goals and requirements")}
          />
        </label>
        <button type="submit">
          <Send />
          {t("Submit Franchise Application")}
        </button>
        {notice && <p className="franchise-form-notice">{notice}</p>}
      </form>
    </main>
  );
}
