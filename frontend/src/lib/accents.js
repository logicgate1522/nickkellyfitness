// Accent colours for the primary action. `cta` is the button fill,
// `bright` is the lighter shade used for small details on dark backgrounds, `hover` darkens the fill.
// "none" keeps the original all-blue look.
export const accents = [
  { id: "none", name: "None", note: "Original blue", dot: "linear-gradient(135deg, #008cff 50%, #008cff 50%)" },
  { id: "coral", name: "Coral", note: "Warm and friendly", dot: "#008cff" },
  { id: "red", name: "Signal red", note: "Bold and urgent", dot: "#008cff" },
  { id: "orange", name: "Orange", note: "Energy without aggression", dot: "#008cff" },
  { id: "raspberry", name: "Raspberry", note: "Distinctive, still warm", dot: "#008cff" },
];
export const accentIds = accents.map((a) => a.id);
export const defaultAccent = "none";
