/*
  Westgar Music Publishing: page content
  --------------------------------------
  All text for westgar.net/westgarmusicpublishing lives here. Edit, save, push.

  Catalog:
    Leave `catalog` empty and the page shows a "request a playlist" panel instead.
    Add songs like this and they appear as a list with a play/listen link:
      { title: "Song title", writers: "Jose Alejandro Estrada", genre: "Cinematic",
        mood: "Tense, building", length: "2:48", listen: "https://..." }

  Writers:
    Add one block per writer. `link` is optional.

  Languages work the same way as the main Westgar site: copy the `en` block,
  rename it (for example `es`), translate, and add the code to `languages`.
*/

window.WMP = {
  defaultLang: "en",
  languages: ["en"],

  // TODO: create this address (or an alias) in Google Workspace before launch
  email: "publishing@westgar.net",

  catalog: [],

  writers: [
    {
      name: "Jose Alejandro Estrada",
      role: "Composer and producer",
      link: "https://chipistickman.com"
    }
  ],

  text: {
    en: {
      langName: "English",
      pageTitle: "Westgar Music Publishing",
      metaDescription:
        "Westgar Music Publishing represents songs and scores for film, television, games and advertising. Licensing, sync and submissions, from Los Angeles.",

      navCatalog: "Catalog",
      navWriters: "Writers",
      navLicensing: "Licensing",
      navSubmissions: "Submissions",

      heroName: "Westgar Music Publishing",
      heroLine:
        "Songs and scores for film, television, games and advertising, published from Los Angeles.",
      heroLicense: "License a song",
      heroSubmit: "Submit music",

      catalogTitle: "Catalog",
      catalogIntro:
        "Music written for picture and for records, across score, song and production music.",
      catalogEmptyTitle: "Listening is coming online",
      catalogEmptyBody:
        "The catalog isn't streaming here yet. Tell us about your project and we'll put together a private playlist for it.",
      catalogEmptyAction: "Request a playlist",
      catalogListen: "Listen",
      catalogWriters: "Writers",

      writersTitle: "Writers",
      writersIntro: "The writers whose work we publish and represent.",
      writerBios: {
        "Jose Alejandro Estrada":
          "Film composer and music producer writing since 2011, across feature film, games, advertising, podcasts and production libraries, with filmmakers around the world."
      },
      writerLink: "Visit site",

      licensingTitle: "Licensing",
      licensingIntro:
        "For sync, master use or a custom playlist, send a short brief. The more we know about the scene and the use, the faster we can clear it.",
      submissionsTitle: "Submissions",
      submissionsIntro:
        "Writers and producers can send music for publishing consideration.",
      submissionsGuidelines: [
        "Send a link to stream or download. Please don't attach files.",
        "Only send music you wrote or control the rights to.",
        "Include who wrote what, so splits are clear from the start.",
        "We listen to everything and reply when there's a fit."
      ],

      // Form labels
      fName: "Your name",
      fEmail: "Email",
      fCompany: "Company or production",
      fProject: "Project title",
      fUse: "Type of use",
      fUseOptions: ["Film", "Series or TV", "Trailer or promo", "Advertising", "Game", "Podcast", "Playlist request", "Other"],
      fUsePick: "Choose one",
      fMedia: "Media and territory",
      fMediaHint: "For example: all media, worldwide",
      fTerm: "Term",
      fTermHint: "For example: perpetuity, 1 year",
      fDeadline: "Deadline",
      fBudget: "Budget range",
      fSongs: "Songs of interest",
      fBrief: "Scene or brief",
      fBriefHint: "What happens on screen, the feel you need, references",
      fArtist: "Artist or writer name",
      fLink: "Link to your music",
      fLinkHint: "Streaming or download link",
      fGenre: "Genre",
      fRights: "I wrote this music or control its rights.",
      fNotes: "Anything else",
      optional: "optional",
      sendLicensing: "Write the licensing email",
      sendSubmission: "Write the submission email",
      sentNote: "Your email app should open with everything filled in. If it doesn't, write to",
      errRequired: "Fill this in to continue.",
      errEmail: "Enter an email address like name@example.com.",
      errLink: "Enter a full link that starts with https://",
      errRights: "Confirm you wrote this music or control its rights.",
      errSummary: "Some fields need attention.",

      mailLicensingSubject: "Licensing inquiry",
      mailSubmissionSubject: "Submission",

      footerDivision: "Westgar Music Publishing is a division of",
      footerRights: "All rights reserved."
    }
  }
};
