// Accent colours for the primary action. `cta` is the button fill (white labels reach AA on all but lime),
// `bright` is the lighter shade used for small details on dark backgrounds, `hover` darkens the fill.
// "none" keeps the original all-blue look.
export const accents = [
  { id: "none", name: "None", note: "Original blue", dot: "linear-gradient(135deg, #008cff 50%, #0058a8 50%)" },
  { id: "coral", name: "Coral", note: "Warm and friendly", dot: "#ff6374" },
  { id: "red", name: "Signal red", note: "Bold and urgent", dot: "#d90429" },
  { id: "orange", name: "Orange", note: "Energy without aggression", dot: "#ff9845" },
  { id: "raspberry", name: "Raspberry", note: "Distinctive, still warm", dot: "#d6246e" },
  { id: "lime", name: "Lime", note: "Sporty (dark label)", dot: "#c6f547" },
];
export const accentIds = accents.map((a) => a.id);
export const defaultAccent = "coral";
