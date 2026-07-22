import { isValidEmail, isValidIndianPhone } from "../../../utils/validation";

export function validateContactForm(data, t) {
  const errors = {};
  if (!data.name.trim()) errors.name = t("Name is required.");
  if (!isValidEmail(data.email)) errors.email = t("Enter a valid email address.");
  if (!isValidIndianPhone(data.phone)) {
    errors.phone = t("Enter a valid 10-digit phone number.");
  }
  if (!data.message.trim()) errors.message = t("Message is required.");
  return errors;
}
