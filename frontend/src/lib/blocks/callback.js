import { heardFromOptions } from "./enquiry.js";

// The area checker on /areas (block "form-callback", components/areas/CoverageFinder.jsx): say where you are, get a plain answer, leave a number.
// The number is a lead: submitForm("callback") only (R24), definition = the "fields" below.
export const CALLBACK_FORM = "callback";
// The form definition the backend validates against is home/form-<name>/ (§5.4), so the block has that name.
export const CALLBACK_BLOCK = "form-callback";

export const callbackDefaults = {
  label: "Free call request (area checker)",
  honeypotField: "company",
  // cms-fixed-list: the form's field definition (what the backend accepts); its labels are edited in All fields
  fields: [
    { name: "name", label: "First name", type: "text", required: true, validation: { maxLength: 80 } },
    { name: "phone", label: "Phone number", type: "tel", required: true, validation: { maxLength: 20 } },
    { name: "town", label: "Town", type: "hidden" },
    { name: "coverage", label: "Coverage", type: "hidden" },
    { name: "train", label: "Format", type: "hidden" },
    { name: "heard_from", label: "How did you hear about us?", type: "select", options: heardFromOptions, followUp: true },
  ],
  steps: ["Find your town", "See the answer", "Get a free call"],
  findTitle: "Where do you live?",
  searchPlaceholder: "Town, village or postcode",
  check: "Check",
  about: "about",
  miles: "miles",
  errEmpty: "Type your town, village or postcode.",
  orTap: "Or tap one",
  yesA: "Yes, I come to",
  likely: " looks within reach.",
  online: "? Train online.",
  unsure: "Let I check that one.",
  homeBase: "This is home base.",
  aboutA: "About",
  milesFrom: "miles from Axminster.",
  onlineText: "It's outside the home-training area, but online coaching reaches you.",
  unsureText: "Leave your number and I'll confirm the journey.",
  namePlaceholder: "First name",
  phonePlaceholder: "Mobile number",
  errName: "Please add your first name.",
  errPhone: "Please enter a phone number, for example 07700 123456.",
  errSend: "That didn't send. Please try again, or email me on",
  sending: "Sending",
  submit: "Request my free call",
  changeTown: "Change town",
  guide: "guide",
  privacy: "Privacy",
  thanks: "Thank you",
  ring: "I will ring you to arrange your free 15-minute call.",
  showing: "Showing",
  tapMap: "Tap a town on the map",
};

// One job, three steps: say where you are, get a plain answer, leave a number.
