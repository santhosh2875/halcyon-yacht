// Everything the site says lives here. Change the words, save, and reload the page.
// The yacht, its prices and the contact details are invented for the demo.
//
// Pictures go in assets/yacht. "picture" and "plan" are file names without .jpg.
// A room's picture is named <deck id>-<room id>.jpg, for example upper-suite.jpg.
//
// Positions are in percent of the picture they sit on:
//   band: where a deck is on the yacht picture (left, top, width, height)
//   dot:  where a room's dot is on the deck plan (x from the left, y from the top)
// To find a position, open the site with ?place at the end of the address and
// click on the picture: the numbers appear in the corner.
window.HALCYON = {
  name: "Halcyon",
  kind: "62 metre motor yacht",
  email: "charter@halcyon-yacht.example",
  phone: "+377 5550 0148",

  title: "Choose your deck.",
  intro: "Halcyon sleeps twelve guests across four decks and sails with a crew of fifteen. Pick a deck and walk through it.",
  facts: [
    ["Length", "62 m"],
    ["Guests", "12"],
    ["Cabins", "6"],
    ["Crew", "15"],
    ["Charter from", "€420,000 a week"],
  ],
  picture: "yacht",

  // From the top of the yacht down.
  decks: [
    {
      id: "sun",
      name: "Sun Deck",
      line: "A spa pool, sun beds and an open-air bar under the mast.",
      band: { left: 24, top: 40.5, width: 36, height: 9.5 },
    },
    {
      id: "upper",
      name: "Owner's Deck",
      line: "The whole deck is one private apartment, with its own terrace at the bow.",
      band: { left: 16, top: 50.5, width: 68, height: 9 },
      plan: "plan-upper",
      text: "One suite takes the whole deck. The owner's cabin looks forward over a private terrace, the sky lounge opens onto a table for twelve, and the bridge is a few steps away if you want to watch the captain work.",
      facts: [
        ["Sleeps", "2"],
        ["Interior", "210 m²"],
        ["Private terrace", "85 m²"],
        ["Crew on call", "Day and night"],
      ],
      rooms: [
        { id: "suite", name: "Owner's Suite", size: "58 m²", dot: { x: 45, y: 30 }, text: "A king bed that faces the bow through a curved wall of glass, so you wake up to the place you are sailing to." },
        { id: "bath", name: "Owner's Bath", size: "24 m²", dot: { x: 58, y: 34 }, text: "Pale marble, a freestanding bath beside the window and a rain shower big enough for two." },
        { id: "terrace", name: "Private Terrace", size: "85 m²", dot: { x: 21, y: 21 }, text: "Your own deck at the bow, with a spa pool and sun beds that no other guest can reach." },
        { id: "study", name: "Study", size: "16 m²", dot: { x: 49, y: 50 }, text: "A walnut desk, a wall of books and a door that closes, for the hour of work you promised nobody." },
        { id: "lounge", name: "Sky Lounge", size: "64 m²", dot: { x: 62, y: 57 }, text: "Deep sofas, a bar and windows on three sides. The quiet room after dinner." },
        { id: "dining", name: "Open-air Dining", size: "Seats 12", dot: { x: 80, y: 63 }, text: "One long teak table on the aft deck, lit by lanterns, with the wake running out behind you." },
        { id: "bridge", name: "Bridge", size: "30 m²", dot: { x: 36, y: 28 }, text: "The captain's wheelhouse. Guests are welcome at any hour, and most end up here at sunrise." },
      ],
    },
    {
      id: "main",
      name: "Main Deck",
      line: "The salon, the dining room, two cabins and the pool at the stern.",
      band: { left: 12, top: 60, width: 72, height: 8 },
      plan: "plan-main",
      text: "The deck where everyone meets. The salon runs the full width of the yacht, the dining room seats all twelve of you, and two of the best cabins on board sit forward of both. The pool is at the stern, a few steps above the sea.",
      facts: [
        ["Sleeps", "4"],
        ["Interior", "340 m²"],
        ["Pool", "7 m, heated"],
        ["Dining", "Seats 12"],
      ],
      rooms: [
        { id: "salon", name: "Main Salon", size: "92 m²", dot: { x: 56, y: 48 }, text: "Full-height glass on both sides, two long sofas and a piano. The doors fold away so the room opens onto the aft deck." },
        { id: "dining", name: "Dining Room", size: "Seats 12", dot: { x: 42, y: 40 }, text: "A table of polished walnut under a glass chandelier, with the galley and the chef one door away." },
        { id: "vip", name: "VIP Suite", size: "42 m²", dot: { x: 20, y: 25 }, text: "A full-width cabin at the bow with a king bed, a sofa and its own dressing room." },
        { id: "twin", name: "Twin Cabin", size: "26 m²", dot: { x: 33, y: 24 }, text: "Two beds that slide together into one, a marble shower room and a window at pillow height." },
        { id: "aft", name: "Aft Deck", size: "70 m²", dot: { x: 69, y: 58 }, text: "Shaded sofas and a low table for breakfast, lunch and the first drink of the evening." },
        { id: "pool", name: "Pool", size: "7 m", dot: { x: 85, y: 70 }, text: "A heated pool with a glass end at the stern, so you swim looking straight out over the water." },
      ],
    },
    {
      id: "lower",
      name: "Lower Deck",
      line: "Three more guest cabins, the gym and the beach club at the waterline.",
      band: { left: 6, top: 68.5, width: 82, height: 8.5 },
    },
  ],

  closedNote: "Plan on request",

  // ---------- The sections below the yacht picture (below.js builds them) ----------
  // Like everything else here, the numbers, places and prices are invented for the demo.
  below: {
    nav: [["Life on board", "day"], ["The decks", "decks"], ["Particulars", "spec"], ["Charter", "charter"]],
    cue: "Life on board",

    life: {
      eyebrow: "The yacht",
      title: "Sixty-two metres of quiet, and nowhere you have to be.",
      text: [
        "Halcyon is chartered by one party at a time. Twelve guests, six cabins, and a crew of fifteen who know when to appear and when not to.",
        "You choose the coast. The captain chooses the anchorage, usually one that nobody else has found yet.",
      ],
      // value, unit, what it counts
      numbers: [[62, "m", "Length overall"], [12, "", "Guests in six cabins"], [15, "", "Crew on board"], [5000, "nm", "Range on one tank"]],
    },

    day: {
      eyebrow: "A day on board",
      title: "From first light to the last glass.",
      text: "Nothing on Halcyon runs to a timetable, but most days find the same shape. Scroll through one of them.",
      link: "Step inside",
      // each moment is a room that already has a picture: deck id, room id
      moments: [
        { time: "07:00", deck: "upper", room: "bridge", title: "Sunrise with the captain", text: "Coffee in the wheelhouse while the anchor comes up. He will show you the day's chart if you ask, and hand you the wheel if you ask twice." },
        { time: "09:00", deck: "main", room: "aft", title: "Breakfast, slowly", text: "Fruit, eggs the way you like them and bread baked an hour ago. Nobody clears a plate until you stand up." },
        { time: "11:30", deck: "main", room: "pool", title: "The first swim", text: "The pool is heated and the sea is not. Most guests try both before lunch, and the crew has towels waiting at each." },
        { time: "14:00", deck: "upper", room: "dining", title: "Lunch at anchor", text: "One long table in the open air, the catch from the morning market, and a bay you have to yourselves." },
        { time: "18:30", deck: "upper", room: "lounge", title: "The quiet hour", text: "Windows on three sides and the light turning gold. Someone brings the drink you had yesterday without being asked." },
        { time: "20:30", deck: "main", room: "dining", title: "Dinner for twelve", text: "Walnut, candlelight, and a chef who has been planning tonight since you mentioned your grandmother's risotto on Monday." },
        { time: "23:30", deck: "upper", room: "suite", title: "Wake up somewhere else", text: "The yacht moves while you sleep. Tomorrow's view is already on its way to your window." },
      ],
    },

    decks: {
      eyebrow: "The decks",
      title: "Four decks. One of them is yours alone.",
      text: "Two decks are open to walk through here, room by room. Plans of the other two are sent with every enquiry.",
      open: "Open the deck plan",
    },

    spec: {
      eyebrow: "Particulars",
      title: "Built to cross an ocean without spilling a glass.",
      text: "Steel hull, aluminium superstructure, and stabilisers that work at anchor as well as under way.",
      rows: [
        ["Length overall", "62.0 m"], ["Beam", "11.4 m"], ["Draught", "3.5 m"], ["Launched", "2021"],
        ["Guests", "12"], ["Cabins", "6"], ["Crew", "15"], ["Cruising speed", "14 knots"],
        ["Top speed", "17 knots"], ["Range", "5,000 nm"],
      ],
      toysTitle: "In the garage",
      toys: ["9.5 m limousine tender", "Two jet skis", "Four Seabobs", "Paddleboards and kayaks", "Dive gear for eight", "A slide from the sun deck"],
    },

    charter: {
      eyebrow: "Charter",
      title: "Two seas a year.",
      seasons: [
        { name: "Summer", months: "May to October", sea: "The Mediterranean", places: ["Amalfi and Capri", "Sardinia and Corsica", "The Balearics", "The Greek islands"], rate: "€460,000", per: "a week" },
        { name: "Winter", months: "December to April", sea: "The Caribbean", places: ["St Barths", "Antigua", "The Grenadines", "The Virgin Islands"], rate: "€420,000", per: "a week" },
      ],
      from: "From",
      note: "The rate covers the yacht and her crew of fifteen. Food, drink, fuel and berths are charged at cost, usually about a third on top.",
    },

    ask: {
      eyebrow: "Enquire",
      title: "Tell us when, and who is coming.",
      text: "The charter desk answers within a day, with dates, a sample route and the plans of all four decks.",
      fields: { name: "Your name", email: "Email", when: "When", guests: "Guests", note: "Anything we should know" },
      whens: ["This summer", "This winter", "Next summer", "Next winter", "Not sure yet"],
      button: "Send the enquiry",
      bad: "Please add your name and a valid email address.",
      done: "Thank you. This is a demo site, so nothing was sent.",
    },

    foot: "Demo site. The yacht, prices and contact details are invented, and the pictures are computer-generated.",
    top: "Back to the yacht",
  },
};
