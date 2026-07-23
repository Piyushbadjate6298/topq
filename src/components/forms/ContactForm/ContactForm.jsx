import { useState } from "react";
import { Send } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import { prepareContactEnquiry } from "../../../services/contactService";
import { sendStudentEnquiry } from "../../../services/emailService";
import { validateContactForm } from "./contactFormValidation";

export default function ContactForm() {
  const { t } = useLanguage();
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
  event.preventDefault();

  const form = event.currentTarget;

  const data = prepareContactEnquiry(form);

  const nextErrors = validateContactForm(data, t);

  setErrors(nextErrors);

  if (Object.keys(nextErrors).length) {
    setNotice("");
    return;
  }

  try {
    setLoading(true);

    await sendStudentEnquiry(data);

    setNotice(
      t("Your enquiry has been submitted successfully. We will contact you soon.")
    );

    form.reset();

    setErrors({});
  } catch (error) {
    console.error(error);

    setNotice(
      t("Failed to submit enquiry. Please try again later.")
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <form className="student-enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="form-heading">
        <h4>{t("Student Enquiry Form")}</h4>
        <p>
          {t(
            "Tell us about your learning goals. Our counsellor will get in touch soon."
          )}
        </p>
      </div>

      <label>
        {t("Student name")}*
        <input
          name="studentName"
          placeholder={t("Enter student name")}
          aria-invalid={!!errors.studentName}
        />
        {errors.studentName && <small>{errors.studentName}</small>}
      </label>
      <label>
        {t("Mobile number")}*
        <input
          name="phone"
          inputMode="numeric"
          maxLength="10"
          placeholder={t("10-digit mobile number")}
          aria-invalid={!!errors.phone}
        />
        {errors.phone && <small>{errors.phone}</small>}
      </label>
      <label>
        {t("Class")}*
        <select name="studentClass" defaultValue="" aria-invalid={!!errors.studentClass}>
          <option value="" disabled>{t("Select class")}</option>
          <option>Class 1-5</option>
          <option>Class 6-8</option>
          <option>Class 9-10</option>
          <option>Class 11-12</option>
          <option>College Student</option>
        </select>
        {errors.studentClass && <small>{errors.studentClass}</small>}
      </label>
      <label>
        {t("Preferred medium")}*
        <select name="medium" defaultValue="" aria-invalid={!!errors.medium}>
          <option value="" disabled>{t("Select medium")}</option>
          <option>English</option>
          <option>Marathi</option>
          <option>Hindi</option>
        </select>
        {errors.medium && <small>{errors.medium}</small>}
      </label>
      <label>
        {t("City")}
        <input name="city" placeholder={t("Enter your city")} />
      </label>
      <label>
        {t("Parent name")}
        <input name="parentName" placeholder={t("Enter parent name")} />
      </label>
      <label>
        {t("Email address")}
        <input
          name="email"
          type="email"
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
        />
        {errors.email && <small>{errors.email}</small>}
      </label>
      <label>
        {t("Exam interested in")}
        <select name="exam" defaultValue="">
          <option value="" disabled>{t("Select exam")}</option>
          <option>TOPIQ Talent Test</option>
          <option>JEE</option>
          <option>NEET</option>
          <option>MPSC</option>
          <option>UPSC</option>
          <option>SSC</option>
          <option>Banking</option>
          <option>Railway</option>
          <option>Police Recruitment</option>
        </select>
      </label>
      <label>
        {t("Learning mode")}
        <select name="learningMode" defaultValue="">
          <option value="" disabled>{t("Select learning mode")}</option>
          <option>Online Learning</option>
          <option>Offline Classroom</option>
          <option>Hybrid Learning</option>
        </select>
      </label>
      <label className="form-wide">
        {t("Message")}
        <textarea
          name="message"
          placeholder={t("Share anything else you would like us to know")}
        />
      </label>
      <button type="submit" disabled={loading}>
        <Send />
        {loading ? t("Sending...") : t("Send Enquiry")}
      </button>
      {notice && <p className="form-notice">{notice}</p>}
    </form>
  );
}
