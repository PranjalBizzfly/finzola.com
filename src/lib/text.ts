// Capitalises the first letter of every word. Words that already contain a capital
// (iPhone, SaaS, GSTIN), email addresses and URLs keep their set spelling.
export function toTitleCase(text: string): string {
  return text
    .split(" ")
    .map((word) => {
      if (/@|:\/\/|www\.|\.com|^\//.test(word)) return word;
      return word.replace(/[^-/(]+/g, (part) =>
        /[A-Z]/.test(part) ? part : part.replace(/^([^A-Za-z0-9]*)([a-z])/, (_, p, c) => p + c.toUpperCase())
      );
    })
    .join(" ");
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
