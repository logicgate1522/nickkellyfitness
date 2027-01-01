/* The legal pages: blocks "legal-privacy", "legal-terms" and "legal-cookies", the pages' original copy (R9).
   Each page is a list of sections (one card each); a section holds parts (a heading and its paragraphs).
   A part with `contact` ends its last paragraph with "<contact> <the email from Settings → Contact>." (nothing
   when Settings has no email, R27); a part with `moreLink` ends it with "<more> <link>." */
export const legalPages = {
  privacy: {
    name: "legal-privacy",
    label: "Privacy notice",
    defaults: {
      title: "Privacy notice",
      notice: "Draft for review. This must be checked against how enquiries are actually stored before the website goes live.",
      sections: [
        {
          parts: [
            { heading: "Who we are", paras: ["Nick Kelly Fitness, Axminster, Devon."], contact: "Contact:" },
            { heading: "What we collect", paras: ["The details you choose to give in an enquiry: first name, phone number or email, town or postcode, training preference, goal, and the page you enquired from. We don't ask for medical information."] },
          ],
        },
        {
          parts: [
            { heading: "Why, and on what basis", paras: ["To reply to you and arrange coaching you have asked about, which is a step taken at your request before any agreement, and our legitimate interest in running the business."] },
            { heading: "Sharing and keeping", paras: ["Your details are not sold. When you send an enquiry we keep a record of it, together with which of our pages you looked at during that visit, how you found us and your approximate location (town or region). We keep enquiry records for up to 24 months after our last contact with you, unless you become a client."] },
          ],
        },
        {
          parts: [
            { heading: "Cookies and tracking", paras: ["With your consent, we use analytics cookies to understand how the site is used, and marketing cookies to measure our advertising and to show our adverts to people who have visited. You can change your choice at any time with \"Cookie settings\" at the bottom of every page.", "Without cookies, our own server counts visits and the pages viewed in each visit, with no name, IP address or device identifier and nothing stored on your device; it cannot recognise you on another day."] },
            { heading: "Your rights", paras: ["You can ask to see, correct or delete your information, or object to its use. You can also complain to the Information Commissioner's Office (ico.org.uk)."] },
          ],
        },
      ],
    },
  },
  terms: {
    name: "legal-terms",
    label: "Terms of coaching",
    defaults: {
      title: "Terms of coaching",
      notice: "Draft for review. I must check these terms before the website goes live.",
      sections: [
        {
          parts: [
            { heading: "Who we are", paras: ["Nick Kelly Fitness, Axminster, Devon."], contact: "Contact:" },
            { heading: "Booking and payment", paras: ["I will talk you through the cost of your programme on your free consultation, before you agree to anything."] },
          ],
        },
        {
          parts: [
            { heading: "Cancellations and refunds", paras: ["Please give at least 24 hours' notice to cancel a session. Programmes are non-refundable. This does not affect your statutory rights."] },
            { heading: "Health and safety", paras: ["If you have a health condition, injury or concern, speak to your GP before starting, and tell I privately so that sessions can be adapted. Stop and say so if anything feels wrong."] },
          ],
        },
        {
          parts: [
            { heading: "Results", paras: ["Results vary with each person's circumstances and commitment, and are never guaranteed."] },
          ],
        },
      ],
    },
  },
  cookies: {
    name: "legal-cookies",
    label: "Cookies",
    defaults: {
      title: "Cookies",
      notice: "Draft for review. The owner must confirm this wording before the website goes live.",
      sections: [
        {
          parts: [
            {
              heading: "What this website stores",
              paras: [
                "With your consent, we use analytics cookies to understand how the site is used, and marketing cookies to measure our advertising and to show our adverts to people who have visited. Nothing is stored for them until you choose, and you can change your choice at any time with \"Cookie settings\" at the bottom of every page.",
                "Without cookies, our own server counts visits and the pages viewed in each visit, with no name, IP address or device identifier and nothing stored on your device; it cannot recognise you on another day. The only thing stored in your browser without consent is your cookie choice itself, once you make it.",
              ],
            },
            { heading: "Other services", paras: ["Links to Google, Instagram, Facebook and LinkedIn take you to those services, which have their own cookie policies."] },
          ],
        },
        {
          parts: [
            { heading: "Your choice", paras: ["You can clear stored data in your browser settings at any time."], more: "See also the", moreLink: "privacy notice", moreHref: "/privacy" },
          ],
        },
      ],
    },
  },
};
