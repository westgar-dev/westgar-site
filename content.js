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

  // How the divisions are shown: "carousel" (current), "canvas", "columns", "list" or "slider".
  // To preview another one without changing this, add ?layout=carousel (etc.) to the address.
  layout: "carousel",

  // Shared across languages
  email: "info@westgar.net",
  city: "Los Angeles, California",

  // Division colors (used for the band, the top stripe and each row's tab):
  //   color  - the main color
  //   edge   - optional thin outline, for very light colors that need one to show
  //   detail - optional second color, drawn as a thin line under the main color
  //   logo   - optional mark shown in the division's square plate (images/divisions/)
  //   plate  - optional plate background behind the logo (defaults to `color`)
  //   mark   - placeholder mark drawn in the plate when there is no logo yet:
  //            { letters: "EM", style: "cdbar" } (also "cd", "window", "download"), { letters: "WSC", style: "volcano" } or { style: "ram" }
  divisions: [
    { id: "publishing", name: "Westgar Music Publishing", color: "#8E9298",
      logo: "images/divisions/publishing-mark.webp", plate: "#FBFBF8", url: "/westgarmusicpublishing/" },
    { id: "el-manin", name: "El Manin Records", color: "#5E7D5A",
      mark: { letters: "EM", style: "cdbar" }, url: "/elmaninrecords/" },
    { id: "sixth-state", name: "Sixth State Studios", color: "#56708C", detail: "#A0544D",
      mark: { style: "ram" }, plate: "#F4F1EA", url: "/sixthstatestudios/" },
    { id: "westgar-sound", name: "Westgar Sound Company", color: "#4D4E50",
      mark: { letters: "WSC", style: "volcano" }, url: "https://westgarsoundcompany.com" }
  ],

  text: {
    en: {
      langName: "English",
      pageTitle: "Westgar",
      metaDescription:
        "Westgar is a Los Angeles company in music and sound, and the parent of Westgar Music Publishing, El Manin Records, Sixth State Studios and Westgar Sound Company.",

      navDivisions: "Divisions",
      navAbout: "About",
      navContact: "Contact",

      heroLine:
        "A Los Angeles company in music and sound, and the home of four independent divisions.",

      directoryTitle: "Divisions",
      directoryNote: "Each division works under its own name and has its own site.",
      comingSoon: "Site coming soon",
      visit: "Visit site",
      previous: "Previous division",
      next: "Next division",

      divisionText: {
        "publishing": "Publishing, licensing and sync for film, television, games and advertising.",
        "el-manin": "An independent label looking for great artists, in any genre, with deals built around each project.",
        "sixth-state": "A private studio. An independent land to record, write, mix and create.",
        "westgar-sound": "Sound for picture: supervision, editorial, design and mixing for film, series and games."
      },

      aboutTitle: "About",
      aboutBody: [
        "Westgar is an independent music and sound company in Los Angeles.",
        "It brings together a music publisher, a record label, a private studio and a post-production sound company. Each one keeps its own name and focus, and they share the same people, rooms and standards."
      ],

      contactTitle: "Contact",
      contactBody: "For business with Westgar or any of its divisions, write to",

      footerDivisions:
        "Westgar Music Publishing, El Manin Records, Sixth State Studios and Westgar Sound Company are divisions of Westgar.",
      footerRights: "All rights reserved.",

      notFoundTitle: "This page doesn’t exist",
      notFoundBody: "The address may be mistyped, or the page has moved.",
      notFoundLink: "Go to the Westgar home page"
    }
  }
};
