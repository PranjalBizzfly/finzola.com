// The same rules run in the browser and in the API routes.
import { findCountry } from "./countries";

export type Values = Record<string, string>;
export type Errors = Record<string, string>;

export const TOPICS = [
  "Organization Onboarding",
  "Full API Documentation Request",
  "Multi-Company India & UAE Setup",
  "External Webhook Integration",
];
export const COMPANY_COUNTS = ["1 company", "2-5 companies", "6+ companies"];
export const COUNTRY_CURRENCY: Record<string, string> = {
  India: "INR (Indian Rupee)",
  "United Arab Emirates": "AED (UAE Dirham)",
  "United States": "USD (US Dollar)",
  "United Kingdom": "GBP (British Pound)",
  Singapore: "SGD (Singapore Dollar)",
  "Saudi Arabia": "SAR (Saudi Riyal)",
};

type Rule = (value: string, all: Values) => string;

const name: Rule = (v) => {
  if (!v) return "Please enter your name.";
  if (!/^[\p{L}\p{M} '.]+$/u.test(v)) return "Use letters, spaces, apostrophes and full stops only.";
  return v.length < 2 || v.length > 60 ? "Name must be 2 to 60 characters." : "";
};

const email: Rule = (v) => {
  if (!v) return "Please enter your email address.";
  if (v.length > 254 || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/.test(v))
    return "Enter a valid email address, like name@company.com.";
  return "";
};

const phone: Rule = (v, all) => {
  const country = findCountry(all.phoneCountry);
  if (!v) return "Please enter your phone number.";
  if (!country) return "Please choose a country code.";
  if (!/^\d+$/.test(v)) return "Use digits only.";
  if (v.length < country.min || v.length > country.max) {
    const length = country.min === country.max ? `${country.min}` : `${country.min} to ${country.max}`;
    return `Phone numbers in ${country.name} have ${length} digits.`;
  }
  return "";
};

const oneOf = (options: string[], message: string): Rule => (v) => (options.includes(v) ? "" : message);

export const CONTACT_RULES: Record<string, Rule> = {
  name,
  email,
  phone,
  topic: oneOf(TOPICS, "Please choose a topic."),
  companies: oneOf(COMPANY_COUNTS, "Please choose how many companies you run."),
  message: (v) => {
    if (!v) return "Please tell us what you need.";
    if (v.length < 10) return "Message must be at least 10 characters.";
    return v.length > 1000 ? "Message must be 1000 characters or fewer." : "";
  },
};

export const ORG_RULES: Record<string, Rule> = {
  orgName: (v) => {
    if (!v) return "Please enter your organization name.";
    if (!/^[\p{L}\p{M}\p{N} &.,'()-]+$/u.test(v)) return "Use letters, numbers and & . , ' ( ) - only.";
    return v.length < 2 || v.length > 80 ? "Organization name must be 2 to 80 characters." : "";
  },
  country: oneOf(Object.keys(COUNTRY_CURRENCY), "Please choose a country."),
  currency: oneOf(Object.values(COUNTRY_CURRENCY), "Please choose a currency."),
};

export const ADMIN_RULES: Record<string, Rule> = { adminName: name, adminEmail: email, phone };

// Passwords are checked in the browser only. They are never sent anywhere from this website.
export const PASSWORD_RULES: Record<string, Rule> = {
  password: (v) => {
    if (!v) return "Please enter a password.";
    if (v.length < 8 || v.length > 64) return "Password must be 8 to 64 characters.";
    return /[A-Za-z]/.test(v) && /\d/.test(v) ? "" : "Password needs at least one letter and one number.";
  },
  confirmPassword: (v, all) => {
    if (!v) return "Please confirm your password.";
    return v === all.password ? "" : "Passwords do not match.";
  },
};

export function validate(rules: Record<string, Rule>, values: Record<string, unknown>): Errors {
  const clean: Values = {};
  for (const [key, value] of Object.entries(values)) clean[key] = typeof value === "string" ? value.trim() : "";
  const errors: Errors = {};
  for (const [field, rule] of Object.entries(rules)) {
    const message = rule(clean[field] ?? "", clean);
    if (message) errors[field] = message;
  }
  return errors;
}
