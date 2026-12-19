export function isPlausiblePhone(value) {
  if (
    typeof value !== "string" ||
    value.length < 7 ||
    value.length > 20 ||
    !/^\+?[0-9][0-9 -]*$/.test(value)
  ) {
    return false;
  }
  return (value.match(/\d/g) ?? []).length >= 7;
}

export function getPhoneError(value, { required = false } = {}) {
  const phone = typeof value === "string" ? value.trim() : "";
  if (!phone) return required ? "Enter a phone number." : "";
  return isPlausiblePhone(phone)
    ? ""
    : "Use 7–20 characters with digits, spaces, dashes, and an optional leading +.";
}
