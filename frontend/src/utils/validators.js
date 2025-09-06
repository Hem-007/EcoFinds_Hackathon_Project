export function isEmailValid(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function isRequired(value) {
  return value !== undefined && value !== null && value.toString().trim() !== '';
}

export function isPriceValid(price) {
  return !isNaN(price) && Number(price) >= 0;
}
