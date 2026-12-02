// Content for the /paddock page. Images go in public/images/paddock/.
// Leave an image as "" (or missing) and a text tile shows instead.

export const paddock = {
  heading: "Off the Clock",
    portrait: "/images/paddock/me.png", // later: "/images/paddock/me.jpg"
    portraitPos: "50% 25%", // which part of the photo stays in frame
    caption: "Race / Data / Security",
      photos: [
    { src: "/images/paddock/trophy-selfie.jpg", alt: "Tanvi Badghare", pos: "50% 25%" },
    { src: "/images/paddock/me.png", alt: "Tanvi with the Formula One Drivers' World Championship trophy", pos: "30% 35%" },
    { src: "/images/paddock/trophy.jpg", alt: "The Formula One Drivers' World Championship trophy", pos: "50% 40%" },
  ],
      intro: [
    "Computer science graduate working where fast-moving data meets security: race telemetry, vehicle networks and the cryptography that keeps them trustworthy.",
    "Away from the keyboard, this is where the racing side of me lives.",
  ],

    hobbies: [
    { label: "Reading", note: "Usually juggling a book and a growing TBR list.", image: "/images/paddock/hobby-reading.jpg" /* /images/paddock/hobby-reading.jpg */ },
    { label: "Playing Badminton", note: "My favourite way to reset, recharge, and clear my head.", image: "/images/paddock/hobby-badminton.jpg" /* hobby-swimming.jpg */ },
    { label: "Exploring Motorsport", note: "F1 is just the starting grid. I'm here for the other series, forgotten eras, and tracks with stories of their own.", image: "/images/paddock/hobby-motorsport.jpg" /* hobby-motorsport.jpg */ },
    { label: "Travelling", note: "Not as often as I'd like, but my latest adventure was a solo trip to Germany. Proof that sometimes the best travel buddy is yourself.", image: "/images/paddock/hobby-travel.jpg" /* hobby-travel.jpg */ },
  ],

  favouriteTrack: {
    name: "Marina Bay Street Circuit",
    country: "Singapore",
    note: "Night racing, city lights, and a track practically on my doorstep. With so few overtaking spots, every move counts, and every strategy gamble gets interesting.",
    layout: "/images/paddock/track-singapore.png",
  },

  // Two favourites, add or remove entries freely
  favouriteDrivers: [
    {
      name: "Oscar Piastri",
      team: "McLaren F1",
      note: "Cool head, calm energy, and barely a crack under pressure. In a sport full of drama, his composure is a race-winning trait of its own.",
      helmet: "/images/paddock/helmet-piastri.png",
    },
    {
      name: "Lando Norris",
      team: "McLaren F1",
      note: "For being open about mental health and showing that growth means more than what's on the timing screen. Through the LN4 Legacy Programme, he's also helping create opportunities for people who might not otherwise get them.",
      helmet: "/images/paddock/helmet-norris.png",
    },
  ],

  // The page picks the next race by itself. After a race starts it moves on.
  // "start" is the approximate lights-out time in UTC. CHECK these against
  // formula1.com before relying on them, and add the 2027 calendar later.
  // Layout images are looked up by slug: /images/paddock/layout-<slug>.png
  races: [
    // The page picks the next event by itself and moves on after it starts.
  // "start" = approximate lights-out time in UTC (converted from the usual local start time).
  // CHECK start times and the three marked VERIFY against formula1.com before relying on them.
  // Layout images are looked up by slug: /images/paddock/layout-<slug>.png
  // kind "testing" + durationH keep the countdown on testing until it ends (default is 3 hours).
    // --- rest of 2026 ---
    { slug: "yas-marina", round: 24, name: "Abu Dhabi Grand Prix", circuit: "Yas Marina Circuit", place: "Abu Dhabi, UAE", weekend: "4-6 Dec", start: "2026-12-06T13:00:00Z" },

    // --- 2027 ---
    { slug: "bahrain", kind: "testing", durationH: 80, name: "Pre-Season Testing", circuit: "Bahrain International Circuit", place: "Sakhir, Bahrain", weekend: "24-27 Feb", start: "2027-02-24T07:00:00Z" },
    { slug: "bahrain", round: 1, name: "Bahrain Grand Prix", circuit: "Bahrain International Circuit", place: "Sakhir, Bahrain", weekend: "12-14 Mar", start: "2027-03-14T15:00:00Z" },
    { slug: "jeddah", round: 2, name: "Saudi Arabian Grand Prix", circuit: "Jeddah Corniche Circuit", place: "Jeddah, Saudi Arabia", weekend: "19-21 Mar", start: "2027-03-21T17:00:00Z" },
    { slug: "albert-park", round: 3, name: "Australian Grand Prix", circuit: "Albert Park Circuit", place: "Melbourne, Australia", weekend: "2-4 Apr", start: "2027-04-04T05:00:00Z" },
    { slug: "suzuka", round: 4, name: "Japanese Grand Prix", circuit: "Suzuka International Racing Course", place: "Suzuka, Japan", weekend: "9-11 Apr", start: "2027-04-11T05:00:00Z" },
    { slug: "shanghai", round: 5, name: "Chinese Grand Prix", circuit: "Shanghai International Circuit", place: "Shanghai, China", weekend: "16-18 Apr", start: "2027-04-18T07:00:00Z" },
    { slug: "miami", round: 6, name: "Miami Grand Prix", circuit: "Miami International Autodrome", place: "Miami, USA", weekend: "30 Apr-2 May", start: "2027-05-02T20:00:00Z" },
    { slug: "montreal", round: 7, name: "Canadian Grand Prix", circuit: "Circuit Gilles Villeneuve", place: "Montreal, Canada", weekend: "21-23 May", start: "2027-05-23T18:00:00Z" },
    { slug: "monaco", round: 8, name: "Monaco Grand Prix", circuit: "Circuit de Monaco", place: "Monte Carlo, Monaco", weekend: "4-6 Jun", start: "2027-06-06T13:00:00Z" },
    { slug: "portimao", round: 9, name: "Portuguese Grand Prix", circuit: "Algarve International Circuit", place: "Portimão, Portugal", weekend: "18-20 Jun", start: "2027-06-20T14:00:00Z" }, // VERIFY circuit
    { slug: "silverstone", round: 10, name: "British Grand Prix", circuit: "Silverstone Circuit", place: "Silverstone, UK", weekend: "2-4 Jul", start: "2027-07-04T14:00:00Z" },
    { slug: "red-bull-ring", round: 11, name: "Austrian Grand Prix", circuit: "Red Bull Ring", place: "Spielberg, Austria", weekend: "9-11 Jul", start: "2027-07-11T13:00:00Z" },
    { slug: "spa", round: 12, name: "Belgian Grand Prix", circuit: "Circuit de Spa-Francorchamps", place: "Stavelot, Belgium", weekend: "23-25 Jul", start: "2027-07-25T13:00:00Z" },
    { slug: "hungaroring", round: 13, name: "Hungarian Grand Prix", circuit: "Hungaroring", place: "Budapest, Hungary", weekend: "30 Jul-1 Aug", start: "2027-08-01T13:00:00Z" },
    { slug: "monza", round: 14, name: "Italian Grand Prix", circuit: "Autodromo Nazionale Monza", place: "Monza, Italy", weekend: "3-5 Sep", start: "2027-09-05T13:00:00Z" },
    { slug: "madrid", round: 15, name: "Spanish Grand Prix", circuit: "Madring", place: "Madrid, Spain", weekend: "10-12 Sep", start: "2027-09-12T13:00:00Z" }, // VERIFY circuit
    { slug: "baku", round: 16, name: "Azerbaijan Grand Prix", circuit: "Baku City Circuit", place: "Baku, Azerbaijan", weekend: "24-26 Sep", start: "2027-09-26T11:00:00Z" },
    { slug: "istanbul", round: 17, name: "Turkish Grand Prix", circuit: "Istanbul Park", place: "Istanbul, Türkiye", weekend: "1-3 Oct", start: "2027-10-03T12:00:00Z" }, // VERIFY circuit
    { slug: "marina-bay", round: 18, name: "Singapore Grand Prix", circuit: "Marina Bay Street Circuit", place: "Singapore", weekend: "8-10 Oct", start: "2027-10-10T12:00:00Z" },
    { slug: "cota", round: 19, name: "United States Grand Prix", circuit: "Circuit of the Americas", place: "Austin, USA", weekend: "22-24 Oct", start: "2027-10-24T19:00:00Z" },
    { slug: "mexico", round: 20, name: "Mexico City Grand Prix", circuit: "Autódromo Hermanos Rodríguez", place: "Mexico City, Mexico", weekend: "29-31 Oct", start: "2027-10-31T20:00:00Z" },
    { slug: "interlagos", round: 21, name: "São Paulo Grand Prix", circuit: "Autódromo José Carlos Pace", place: "São Paulo, Brazil", weekend: "5-7 Nov", start: "2027-11-07T17:00:00Z" },
    { slug: "las-vegas", round: 22, name: "Las Vegas Grand Prix", circuit: "Las Vegas Strip Circuit", place: "Las Vegas, USA", weekend: "18-20 Nov", start: "2027-11-21T06:00:00Z" },
    { slug: "lusail", round: 23, name: "Qatar Grand Prix", circuit: "Lusail International Circuit", place: "Lusail, Qatar", weekend: "3-5 Dec", start: "2027-12-05T16:00:00Z" },
    { slug: "yas-marina", round: 24, name: "Abu Dhabi Grand Prix", circuit: "Yas Marina Circuit", place: "Abu Dhabi, UAE", weekend: "10-12 Dec", start: "2027-12-12T13:00:00Z" },
  ],

  // Set href to your repo URL when it goes public
  lapAnalyser: {
    title: "F1 Lap Analyser",
    description: "Compare drivers lap by lap using real session telemetry.",
    href: "https://github.com/Tanvi-Badghare/f1-lap-stint-analyser",
  },
};