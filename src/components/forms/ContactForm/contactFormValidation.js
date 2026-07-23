import { isValidEmail, isValidIndianPhone } from "../../../utils/validation";

export function validateContactForm(data, t) {
  const errors = {};
  if (!data.studentName.trim()) {
    errors.studentName = t("Student name is required.");
  }
  if (!isValidIndianPhone(data.phone)) {
    errors.phone = t("Enter a valid 10-digit phone number.");
  }
  if (!data.studentClass) errors.studentClass = t("Please select a class.");
  if (!data.medium) errors.medium = t("Please select a preferred medium.");
  if (data.email.trim() && !isValidEmail(data.email)) {
    errors.email = t("Enter a valid email address.");
  }
  return errors;
}
