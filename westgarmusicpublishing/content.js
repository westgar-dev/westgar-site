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

  email: "publishing@westgar.net",

  // Recording artists whose releases are in the catalog.
  //   image - a square photo or artwork for the artist heading (put files in
  //           westgarmusicpublishing/images/artists/), or null for the placeholder
  artists: {
    chipi: { name: "Jose 'Chipi' Estrada", image: "/westgarmusicpublishing/images/artists/chipi.jpg", spotify: "https://open.spotify.com/artist/3pIvwghSucBVbwWmtRfe1v" },
    sise:  { name: "Sis\u00e9", image: null, spotify: "https://open.spotify.com/artist/7k0R5NCQTlni4O8lNJohrF" },
    lostmustangs: { name: "The Lost Mustangs", image: null, spotify: null }
  },

  // Artists with more releases than this start folded (a peek of the first row + "Show all")
  foldAfter: 3,

  // Releases, newest first. Shown as a grid in the Catalog section.
  //   artist    - key from `artists` above, or a list of keys for a shared release
  //               (it then appears under each of those artists)
  //   with      - other credited artists, if any
  //   type      - "Single", "EP" or "Album"
  //   tracks    - number of songs
  //   cover     - artwork image (put files in westgarmusicpublishing/images/covers/), or null for the placeholder
  //   link      - the release's own Spotify link; until it's set, the card links to the artist page
  //   clearance - "one-stop", "co-published" or null (shows no label)
  //   upcoming  - true for a release that isn't out yet: shows "Coming soon" instead of a year, no link
  releases: [
    { title: "Planets Volume 2", artist: "sise", type: "Single", year: 2025, tracks: 3, cover: "/westgarmusicpublishing/images/covers/planets-volume-2.jpg", link: "https://www.youtube.com/playlist?list=OLAK5uy_mW6GBmHSM30k9P_gYSnuJ27oO1ntImbWc", clearance: null },
    { title: "Planets Volume 1", artist: "sise", type: "EP", year: 2024, tracks: 5, cover: "/westgarmusicpublishing/images/covers/planets-volume-1.jpg", link: "https://www.youtube.com/playlist?list=OLAK5uy_mEAtsE1W0-GKnF0dzEtcFFlnse_2rCp7c", clearance: null },
    { title: "Saturn's Rings", artist: "sise", type: "Single", year: 2024, tracks: 1, cover: "/westgarmusicpublishing/images/covers/saturns-rings.jpg", link: "https://www.youtube.com/playlist?list=OLAK5uy_ktqGdi2Pxu36o79YiRhByzz0W_2RQdCzU", clearance: null },
    { title: "Home", artist: "chipi", with: "ELATA", type: "Single", year: 2024, tracks: 1, cover: "/westgarmusicpublishing/images/covers/home.jpg", link: "https://open.spotify.com/album/2QF9TvKxLEafXi96GYCUsE", clearance: null },
    { title: "Esperanza", artist: "chipi", with: "Juan Abella", type: "Single", year: 2023, tracks: 1, cover: "/westgarmusicpublishing/images/covers/esperanza.jpg", link: "https://open.spotify.com/album/4AiP1PcfG7kWLiMckb8TsR", clearance: null },
    { title: "Nankurunaisa", artist: "chipi", type: "Single", year: 2023, tracks: 1, cover: "/westgarmusicpublishing/images/covers/nankurunaisa.jpg", link: "https://open.spotify.com/album/5KKMkemPPF46vf6qIpHZw7", clearance: null },
    { title: "De Tierra a Polvo", artist: "chipi", type: "Single", year: 2020, tracks: 1, cover: "/westgarmusicpublishing/images/covers/de-tierra-a-polvo.jpg", link: "https://open.spotify.com/album/7sS5EZgeBbTiqMWXdQKPWK", clearance: null },
    { title: "Jaloguin", subtitle: "Original Motion Picture Soundtrack", artist: "chipi", type: "EP", year: 2020, tracks: 5, cover: "/westgarmusicpublishing/images/covers/jaloguin.jpg", link: "https://open.spotify.com/album/6WpxgEQBmJTjBlmrTa5rJF", clearance: null },
    { title: "Death Spinner", subtitle: "Original Motion Picture Soundtrack", artist: "chipi", type: "EP", year: 2018, tracks: 4, cover: null, link: null, clearance: null },
    { title: "Metaphora", subtitle: "Original Animated Film Soundtrack", artist: "chipi", type: "Single", year: 2015, tracks: 1, cover: "/westgarmusicpublishing/images/covers/metaphora.jpg", link: "https://www.youtube.com/watch?v=4BxguFzkRSQ", clearance: null },
    { title: "El Fin de P", subtitle: "Original Motion Picture Soundtrack", artist: "chipi", type: "EP", year: 2014, tracks: 4, cover: null, link: null, clearance: null },
    { title: "Upcoming EP", artist: "lostmustangs", type: "EP", year: null, tracks: null, cover: null, link: null, clearance: null, upcoming: true }
  ],

  // Individual songs for sync (optional, for a future supervisor list)
  catalog: [],

  //   name       - how the writer is shown on the page
  //   registered - name as registered with their PRO (for cue sheets and splits), optional
  //   pro        - performing rights organization, optional
  writers: [
    {
      id: "chipi",
      name: "Jose 'Chipi' Estrada",
      registered: "Jose Alejandro Estrada", // update after the ASCAP name change
      pro: "ASCAP",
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
        "Releases published by Westgar Music Publishing, from film and animation scores to singles.",
      releasesListen: "Listen",
      releasesOne: "release",
      comingSoon: "Coming soon",
      upcomingOne: "upcoming release",
      upcomingMany: "upcoming releases",
      releasesMany: "releases",
      artistSpotify: "Spotify",
      showAll: "Show all {n} releases",
      showFewer: "Show fewer",
      // Optional one-line description under each artist's name (keys match `artists`)
      artistBios: {
        chipi: "",
        sise: "Slow light and long tones, made for the quiet hours.",
        lostmustangs: "Songs that sound like wide-open country, a little worn and a little wild."
      },
      releasesWith: "with",
      releasesSongs: "songs",
      releasesSong: "song",
      clearanceLabels: { "one-stop": "One-stop", "co-published": "Co-published" },
      requestTitle: "Need something for a scene?",
      requestBody: "Tell us about your project and we'll put together a private playlist from the catalog.",
      catalogEmptyTitle: "Listening is coming online",
      catalogEmptyBody:
        "The catalog isn't streaming here yet. Tell us about your project and we'll put together a private playlist for it.",
      catalogEmptyAction: "Request a playlist",
      catalogListen: "Listen",
      catalogWriters: "Writers",

      writersTitle: "Writers",
      writersIntro: "The writers whose work we publish and represent.",
      writerBios: {
        chipi:
          "Film composer and music producer writing across feature film, games, advertising, podcasts and production libraries, with filmmakers around the world."
      },
      writerLink: "Visit site",
      writerRegistered: "Registered as",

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
