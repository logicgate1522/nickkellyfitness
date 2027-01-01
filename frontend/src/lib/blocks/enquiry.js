// Relative imports: the seed script (Node) reads this definition too.
import { CTA } from "../cta.js";
import { feelings, mirror } from "../studio.js";

/* The enquiry form (components/Wizard.jsx): ONE block, "form-enquiry" (§5.4). It is both
   - the form's DEFINITION the backend validates every submission against (fields, honeypotField), and
   - every word the form shows (steps, questions, choices, labels, messages), edited in place.
   Submissions go through submitForm("enquiry") only (R24): stored in the CMS inbox and emailed to
   Settings → Form notifications. Server-safe (no "use client"). */
export const ENQUIRY_FORM = "enquiry";
export const ENQUIRY_BLOCK = "form-enquiry";

const foundOptions = ["Google search", "Google Maps", "AI assistant", "Instagram", "Facebook", "Recommendation"];
export const heardFromOptions = ["Google search", "ChatGPT or other AI", "Facebook", "Instagram", "TikTok", "YouTube", "Recommendation", "Other"];

export const enquiryDefaults = {
  // ---- definition (what the backend accepts) ----
  label: "Free consultation request",
  honeypotField: "company",
  fields: [
    // Chosen with the step-1 buttons, before the form: sent with the lead as a hidden value (one of serviceOptions' ids).
    { name: "service", label: "What would you like to book?", type: "hidden" },
    { name: "name", label: "First name", type: "text", required: true, validation: { maxLength: 80 } },
    { name: "phone", label: "Mobile number", type: "tel", validation: { maxLength: 20 } },
    { name: "email", label: "Email address", type: "email", validation: { maxLength: 120 } },
    { name: "method", label: "Reply by", type: "hidden" },
    { name: "message", label: "Message", type: "textarea", validation: { maxLength: 1000 } },
    { name: "town", label: "Town", type: "text", validation: { maxLength: 80 } },
    { name: "time", label: "Best time", type: "select", options: ["Morning", "Afternoon", "Evening"] },
    { name: "found", label: "Found I via", type: "select", options: foundOptions },
    { name: "heard_from", label: "How did you hear about us?", type: "select", options: heardFromOptions, followUp: true },
    { name: "train", label: "Format", type: "hidden" },
    { name: "coverage", label: "Coverage", type: "hidden" },
    { name: "goal", label: "Goal", type: "hidden" },
    { name: "feeling", label: "Feeling", type: "hidden" },
    { name: "programme", label: "Programme", type: "hidden" },
  ],
  // ---- words ----
  nickTitle: "Free 15-minute call",
  nickText: "with me, home personal trainer",
  nickImage: "/images/nick-hero-cutout.png",
  nickAlt: "Nick Kelly",
  stages: [
    { title: "Choose your training", sub: "One tap" },
    { title: "Your details", sub: "Name and a number" },
    { title: "Free 15-minute call", sub: "Goals and questions, no pressure" },
  ],
  facts: [
    { title: "Comes to you", text: "Home or garden, Axminster & East Devon" },
    { title: "23 years coaching", text: "Since 2003, including ten in Dubai" },
    { title: "Built for over 40s", text: "Calm, private, one-to-one" },
  ],
  step1: "Step 1 of 2",
  step2: "Step 2 of 2",
  q1: "How would you like to train?",
  ledeA: "I am a home personal trainer who",
  ledeB: "comes to your home or garden",
  ledeC: "across Axminster and East Devon, or coaches you online. Book a free 15-minute call to start.",
  choices: [
    { id: "1to1", title: "1-2-1", sub: "Just you and me, at your home or garden" },
    { id: "partner", title: "Partner", sub: "You and a partner or friend, at your home" },
    { id: "group", title: "Small group", sub: "Three or four of you, at your home" },
    { id: "online", title: "Online", sub: "A personal plan with a weekly check-in" },
  ],
  hint: "Free, no obligation and no hard sell. I reply personally.",
  clientWord: "client",
  q2: "Where can I reach you?",
  freeChat: "A free chat",
  phonePrefix: "+44",
  phonePlaceholder: "7700 900123",
  phoneHint: "Outside the UK? Start with your country code, like +971.",
  useEmail: "Use email instead",
  useMobile: "Use my mobile instead",
  optional: "optional",
  messagePlaceholder: "Anything you'd like me to know",
  more: "Add more detail",
  townPlaceholder: "Town or postcode",
  covered: ": I can come to you.",
  likely: " looks within reach. I will confirm the journey.",
  outside: "That's outside the home-training area, but online coaching works brilliantly.",
  unsure: "I will check that one, or you can train online.",
  chooseOne: "Choose one",
  errName: "Please add your first name.",
  errEmail: "Please enter your email address.",
  errMobile: "Please enter your mobile number.",
  errSend: "Something went wrong. Please try again, or",
  errEmailMe: "email me",
  submit: "Request my free call",
  sending: "Sending",
  nickSays: "Nick:",
  // cms-fixed-list: one answer per feeling the booking buttons can preset (lib/studio.js); only the words change
  mirror: feelings.map((f) => ({ id: f.id, text: mirror[f.id] })),
  fine: "Private. Only I see this.",
  privacy: "Privacy",
  thanks: "Thank you",
  doneA: "I read every request personally and will contact you by",
  doneB: "to arrange your free call.",
  cta: CTA,
};
