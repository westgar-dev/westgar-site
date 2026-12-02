/*
  El Manin Records: page content
  ------------------------------
  All text for westgar.net/elmaninrecords lives here. Edit, save, push.

  Roster: leave `roster` empty and the page shows open "your band here" slots.
  Add artists like this:
    { name: "Band name", genre: "Rock", city: "Los Angeles", image: "/elmaninrecords/images/band.jpg", link: "https://..." }

  Languages work like the other Westgar pages: copy the `en` block, rename it,
  translate, and add the code to `languages`.
*/

window.EMR = {
  defaultLang: "en",
  languages: ["en"],

  // TODO: confirm which address demo submissions should go to
  email: "info@westgar.net",

  roster: [],

  text: {
    en: {
      langName: "English",
      pageTitle: "El Manin Records",
      metaDescription:
        "El Manin Records is an independent label from Los Angeles looking for badass pop and badass rock. Send us your demo.",

      navSound: "The sound",
      navLabel: "The label",
      navRoster: "Roster",
      navDemos: "Send a demo",

      heroTop: "Badass pop.",
      heroBottom: "Badass rock.",
      heroLine:
        "El Manin Records is an independent label from Los Angeles, looking for artists with something loud to say.",
      heroCta: "Send your demo",

      winTitle: "El Manin Downloads",
      dlDone: "Complete",
      dlStalled: "Waiting for sources",
      dlRetry: "Searching",
      dlFiles: [
        { name: "badass_pop.mp3", size: "8.2 MB" },
        { name: "badass_rock.wav", size: "41.6 MB" },
        { name: "your_demo.mp3", size: "?? MB", stalled: true }
      ],
      dlSend: "Send yours",

      soundTitle: "The sound",
      soundIntro: "Two lanes, no apologies.",
      lanes: [
        { name: "Pop", text: "Hooks that won't leave your head. Voices you'd know in two notes. Songs built for the loudest room in the city." },
        { name: "Rock", text: "Guitars that mean it. Drums you feel in your chest. Bands that sound like a live show even through headphones." }
      ],

      labelTitle: "The label",
      labelIntro: "Run by a producer, for artists. Everything under one roof at Westgar.",
      offers: [
        { name: "Production", text: "Hands-on production from a producer who has made records and scored films since 2011." },
        { name: "Recording", text: "Sessions at Lycaste Skinneri Studio, our sister studio." },
        { name: "Release", text: "Distribution to every streaming service, with a plan for each release." },
        { name: "Publishing", text: "Songwriters stay covered through Westgar Music Publishing, including sync for film, TV and games." }
      ],

      rosterTitle: "Roster",
      rosterEmpty: "First signings coming.",
      rosterSlot: "Your band here",
      rosterSlotNote: "Open slot",
      rosterListen: "Listen",

      demosTitle: "Send a demo",
      demosIntro: "Links only, no attachments. We listen to everything and write back when it's a fit.",
      fArtist: "Artist or band name",
      fName: "Your name",
      fEmail: "Email",
      fCity: "City",
      fGenre: "Lane",
      fGenreOptions: ["Pop", "Rock", "Both", "Something else"],
      fGenrePick: "Choose one",
      fLink: "Link to your music",
      fLinkHint: "Spotify, SoundCloud, Bandcamp, a private link",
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

      footerDivision: "El Manin Records is a division of",
      footerRights: "All rights reserved."
    }
  }
};
