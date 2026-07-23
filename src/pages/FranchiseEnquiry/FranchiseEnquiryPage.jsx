import { useState } from "react";
import { Send } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { isValidEmail, isValidIndianPhone } from "../../utils/validation";
import "./FranchiseEnquiryPage.css";
import { sendFranchiseEnquiry } from "../../services/emailService";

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
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const submit = async (event) => {
  event.preventDefault();

  const form = event.currentTarget;

  const data = Object.fromEntries(new FormData(form));

  const next = {};

  if (!data.fullName.trim())
    next.fullName = t("Full name is required.");

  if (!isValidIndianPhone(data.mobile))
    next.mobile = t("Enter a valid 10-digit mobile number.");

  if (!isValidEmail(data.email))
    next.email = t("Enter a valid email address.");

  setErrors(next);

  if (Object.keys(next).length) {
    setNotice("");
    return;
  }

  try {
    setLoading(true);

    await sendFranchiseEnquiry(data);

    setNotice(
      t("Thank you! Your franchise enquiry has been submitted successfully.")
    );

    form.reset();

    setErrors({});
  } catch (error) {
    console.error(error);

    setNotice(
      t("Unable to submit your enquiry. Please try again.")
    );
  } finally {
    setLoading(false);
  }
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
        <button type="submit" disabled={loading}>
          <Send />
          {loading
  ? t("Submitting...")
  : t("Submit Franchise Application")}
        </button>
        {notice && <p className="franchise-form-notice">{notice}</p>}
      </form>
    </main>
  );
}
