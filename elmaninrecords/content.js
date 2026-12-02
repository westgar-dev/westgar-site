/*
  El Manin Records: page content
  ------------------------------
  The page is built like an early-2000s file-sharing app. Inside it, artists are
  burned CD-Rs and the label's services are a mixtape insert, all in marker.
  All text lives here. Edit, save, push.

  Roster: one CD per artist, in order. A blank CD-R ("your name here") is always
  added at the end. `disc` is the CD's tint: "gold", "silver", "blue" or "green".
    { name: "Band name", scrawl: "short note in marker", disc: "silver", link: "https://..." }

  Transfers: the download list. A file with `stalled: true` gets stuck at 98%.
*/

window.EMR = {
  defaultLang: "en",
  languages: ["en"],

  // TODO: confirm which address demo submissions should go to
  email: "info@westgar.net",

  roster: [
    { name: "Jose 'Chipi' Estrada", scrawl: "8 releases!!", disc: "gold", link: "https://open.spotify.com/artist/3pIvwghSucBVbwWmtRfe1v" },
    { name: "Sisé", scrawl: "planets vol. 1 + 2", disc: "blue", link: "https://open.spotify.com/artist/7k0R5NCQTlni4O8lNJohrF" },
    { name: "The Lost Mustangs", scrawl: "EP coming soon??", disc: "green", link: null }
  ],

  text: {
    en: {
      langName: "English",
      pageTitle: "El Manin Records",
      metaDescription:
        "El Manin Records is an independent label from Los Angeles for artists in any genre. Tailored services, custom deals and co-ownership. Send us your demo.",

      appTitle: "El Manin Records",
      appStatus: "Connected",
      tabSearch: "Search",
      tabLibrary: "Library",
      tabLabel: "The label",
      tabShare: "Send a demo",
      tabChat: "Chat",

      searchLabel: "Search",
      searchQuery: "artists with something loud to say",
      searchButton: "Search",
      heroTitle: "El Manin Records",
      heroLine: "An independent label from Los Angeles, looking for artists with something loud to say.",
      heroCta: "Send your demo",
      heroNoDemo: "Don't have a demo?",
      cdHero: "El Manin Records",
      cdHeroSub: "demos + stuff  '26",

      transfersTitle: "Transfers",
      colFile: "Filename",
      colSize: "Size",
      colProgress: "Progress",
      colStatus: "Status",
      dlDone: "Complete",
      dlStalled: "Waiting for sources",
      dlRetry: "Searching",
      dlSend: "Send yours",
      dlFiles: [
        { name: "badass_rock - (Full Album)[yeeyyi].zip", size: "112.4 MB" },
        { name: "BadassPop-Live_OFFICIAL_REAL_- (techno-remix).mp3", size: "6.9 MB" },
        { name: "10_yourd3mo_-_badassStuff_elmanindotcom.wav", size: "?? MB", stalled: true }
      ],

      libraryTitle: "Library",
      libraryIntro: "The artists on El Manin, and room for one more.",
      blankName: "your name here",
      blankNote: "Open slot",
      listen: "Listen",
      comingSoon: "Coming soon",

      labelTitle: "The label",
      labelIntro: "Run by a producer, for artists. Services are tailored to each project, so you only take what you need.",
      jcardSpine: "El Manin — the label",
      sideA: "Side A",
      sideB: "Side B",
      offers: [
        { name: "Production", text: "Hands-on, from a producer making records and scoring films since 2011." },
        { name: "Recording", text: "Sessions at Lycaste Skinneri Studio, our sister studio." },
        { name: "Release", text: "Every streaming service, with a plan for each release." },
        { name: "Publishing", text: "Through Westgar Music Publishing, including sync for film, TV and games." }
      ],
      dealTitle: "Custom deals",
      dealText: "There's no standard contract. Every deal is written around the artist and the project, including co-ownership models where artist and label share in what they build together.",

      shareTitle: "Send a demo",
      shareIntro: "Links only, no attachments. We listen to everything and write back when it's a fit.",
      fArtist: "Artist or band name",
      fName: "Your name",
      fEmail: "Email",
      fCity: "City",
      fGenre: "Genre",
      fGenreHint: "In your own words",
      fLink: "Link to your music",
      fLinkHint: "Spotify, SoundCloud, a private link, even a voice memo",
      fSocials: "Socials",
      fSocialsHint: "Instagram, TikTok, YouTube",
      fPitch: "Why you, in one line",
      fRights: "I wrote this music or control its rights.",
      optional: "optional",
      send: "Write the demo email",
      sentNote: "Your email app should open with everything filled in. If it doesn't, write to",
      errRequired: "Fill this in to continue.",
      errEmail: "Enter an email address like name@example.com.",
      errLink: "Enter a full link that starts with https://",
      errRights: "Confirm you wrote this music or control its rights.",
      errSummary: "Some fields need attention.",
      mailSubject: "Demo",

      chatTitle: "Chat",
      chatRoom: "#el-manin",
      chat: [
        { who: "you", text: "don't have a demo tho" },
        { who: "el_manin", text: "bring the songs" },
        { who: "el_manin", text: "a voice memo, a rehearsal recording or a phone video from a show is enough" },
        { who: "el_manin", text: "if there's something there, we'll make the demo with you" }
      ],
      noDemoCta: "Send what you have",

      footerDivision: "El Manin Records is a division of",
      footerRights: "All rights reserved."
    }
  }
};
