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

  // `color` is each division's signature color, used for its tab and the
  // striped band at the top of the page. Any hex color works.
  divisions: [
    { id: "publishing", name: "Westgar Music Publishing", color: "#2D3FA0", url: null },
    { id: "el-manin", name: "El Manin Records", color: "#B8302F", url: null },
    { id: "lycaste", name: "Lycaste Skinneri Studio", color: "#A8487E", url: null },
    { id: "westgar-sound", name: "Westgar Sound Company", color: "#C98E1C", url: null }
  ],

  text: {
    en: {
      langName: "English",
      pageTitle: "Westgar",
      metaDescription:
        "Westgar is a Los Angeles company in music and sound, and the parent of Westgar Music Publishing, El Manin Records, Lycaste Skinneri Studio and Westgar Sound Company.",

      navDivisions: "Divisions",
      navAbout: "About",
      navContact: "Contact",

      heroLine:
        "A Los Angeles company in music and sound for picture, and the home of four independent divisions.",

      directoryTitle: "Divisions",
      directoryNote: "Each division works under its own name. Their sites are on the way.",
      comingSoon: "Site coming soon",
      visit: "Visit site",

      divisionText: {
        "publishing": "Music publishing: catalog, licensing and sync for film, television, games and advertising.",
        "el-manin": "Independent record label.",
        "lycaste": "Recording and music production studio.",
        "westgar-sound": "Sound for picture: editorial, design and mixing for film, series and games."
      },

      aboutTitle: "About",
      aboutBody: [
        "Westgar brings together music publishing, records, studio production and post-production sound under one company.",
        "The divisions share people, rooms and standards, and each keeps its own focus and its own name."
      ],

      contactTitle: "Contact",
      contactBody: "For business with Westgar or any of its divisions, write to",

      footerDivisions:
        "Westgar Music Publishing, El Manin Records, Lycaste Skinneri Studio and Westgar Sound Company are divisions of Westgar.",
      footerRights: "All rights reserved.",

      notFoundTitle: "This page doesn’t exist",
      notFoundBody: "The address may be mistyped, or the page has moved.",
      notFoundLink: "Go to the Westgar home page"
    }
  }
};
