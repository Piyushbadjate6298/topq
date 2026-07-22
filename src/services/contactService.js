export function prepareContactEnquiry(formElement) {
  return Object.fromEntries(new FormData(formElement));
}
