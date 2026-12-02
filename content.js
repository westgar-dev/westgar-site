/*
  Westgar site content
  --------------------
  All text on the site lives here. Edit the words, save, push to GitHub, and the
  site redeploys.

  Adding a language later (for example Spanish):
    1. Copy the whole `en: { ... }` block below.
    2. Paste it after the English block, rename it `es`, and translate the text.
    3. Add "es" to the `languages` list.
  A language switch appears in the header automatically once there are two or more.

  Divisions:
    - `url` is null while a division has no site yet. Set it to a link
      (for example "https://elmaninrecords.com" or "/el-manin/") and the row
      becomes clickable with the "visit" text instead of the "coming soon" text.
    - The order here is the order on the page.
*/

window.SITE = {
  defaultLang: "en",
  languages: ["en"],

  // Shared across languages
  email: "info@westgar.net", // TODO: confirm the address you want public
  city: "Los Angeles, California",

  divisions: [
    { id: "el-manin", name: "El Manin Records", url: null },
    { id: "lycaste", name: "Lycaste Skinneri Studio", url: null },
    { id: "westgar-sound", name: "Westgar Sound Company", url: null }
  ],

  text: {
    en: {
      langName: "English",
      pageTitle: "Westgar",
      metaDescription:
        "Westgar is a Los Angeles company in music and sound, and the parent of El Manin Records, Lycaste Skinneri Studio and Westgar Sound Company.",

      navDivisions: "Divisions",
      navAbout: "About",
      navContact: "Contact",

      heroLine:
        "A Los Angeles company in music and sound for picture, and the home of three independent divisions.",

      directoryTitle: "Divisions",
      directoryNote: "Each division operates under its own name. Their sites are on the way.",
      comingSoon: "Site coming soon",
      visit: "Visit site",

      divisionText: {
        "el-manin": "Independent record label.",
        "lycaste": "Recording and music production studio.",
        "westgar-sound": "Sound for picture: editorial, design and mixing for film, series and games."
      },

      aboutTitle: "About",
      aboutBody: [
        "Westgar brings together work in records, studio production and post-production sound under one company.",
        "The divisions share people, rooms and standards, and each keeps its own focus and its own name."
      ],

      contactTitle: "Contact",
      contactBody: "For business with Westgar or any of its divisions, write to",

      footerDivisions:
        "El Manin Records, Lycaste Skinneri Studio and Westgar Sound Company are divisions of Westgar.",
      footerRights: "All rights reserved.",

      notFoundTitle: "This page doesn’t exist",
      notFoundBody: "The address may be mistyped, or the page has moved.",
      notFoundLink: "Go to the Westgar home page"
    }
  }
};
