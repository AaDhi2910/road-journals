const DAYS = [
  {
    day: 1,
    date: "Fri Dec 25",
    title: "Chennai → Bengaluru",
    tag: "🎄 Christmas",
    km: 345,
    hrs: "~6h",
    color: "#e8713a",
    via: ["Ambur", "Krishnagiri", "Kolar"],
    coords: [
      [13.08, 80.27],[13.0, 80.1],[12.95, 79.94],[12.97, 79.72],
      [12.78, 79.32],[12.63, 78.73],[12.52, 78.21],[12.73, 77.82],[12.97, 77.59]
    ],
    pins: [
      { ll: [13.08, 80.27], e: "🏁", t: "Chennai – Start" },
      { ll: [12.97, 79.72], e: "🍳", t: "Ambur – Breakfast" },
      { ll: [12.52, 78.21], e: "☕", t: "Krishnagiri – Tea" },
      { ll: [12.97, 77.59], e: "🏨", t: "Bengaluru – Loop by Zolo" }
    ],
    schedule: [
      { t: "05:00", w: "Start from Chennai", tag: "ride" },
      { t: "07:30", w: "Ambur – Star Biryani, mutton biryani / parotta breakfast", tag: "food" },
      { t: "09:00", w: "Krishnagiri – filter coffee + banana chips", tag: "food" },
      { t: "10:00", w: "Kolar – fuel stop", tag: "ride" },
      { t: "11:30", w: "Reach Bengaluru, check in", tag: "stay" },
      { t: "12:00", w: "Rest, freshen up, lunch near hotel", tag: "food" },
      { t: "15:00", w: "Nap / chill", tag: "activity" },
      { t: "18:00", w: "Church Street lights, Brigade Road walk", tag: "activity" },
      { t: "20:00", w: "Dinner – Koramangala / Indiranagar", tag: "food" },
      { t: "22:00", w: "Early sleep", tag: "stay" }
    ],
    food: [
      "Ambur – Star Biryani (mutton biryani)",
      "Krishnagiri – filter coffee + banana chips",
      "Bengaluru – Koramangala dinner"
    ],
    stay: "Bengaluru · Loop by Zolo",
    bookings: [
      {
        id: "b1-stay",
        label: "Bengaluru Stay (Night 1 & 7)",
        name: "Loop by Zolo",
        ref: "2 nights booked",
        ok: true,
        nights: 2,
        status: "booked"
      }
    ],
    gmaps: "https://www.google.com/maps/dir/Chennai/Ambur,+Tamil+Nadu/Krishnagiri,+Tamil+Nadu/Bengaluru"
  },
  {
    day: 2,
    date: "Sat Dec 26",
    title: "Bengaluru → Madikeri",
    tag: "Coorg Entry",
    km: 260,
    hrs: "~6h",
    color: "#f0c040",
    via: ["Kunigal", "Channarayapatna", "Kushalnagar"],
    coords: [
      [12.97, 77.59],[12.8, 77.28],[12.58, 77.05],[12.45, 76.8],
      [12.3, 76.65],[12.09, 76.39],[12.16, 76.1],[12.26, 75.9],[12.42, 75.74]
    ],
    pins: [
      { ll: [12.97, 77.59], e: "🏁", t: "Bengaluru – Start" },
      { ll: [12.58, 77.05], e: "🥟", t: "Channarayapatna – Maddur Vade" },
      { ll: [12.09, 76.39], e: "🏯", t: "Bylakuppe – Tibetan Lunch" },
      { ll: [12.42, 75.74], e: "🏨", t: "Madikeri – Airbnb" }
    ],
    schedule: [
      { t: "08:30", w: "Start ride – Outer Ring Road to NH 75", tag: "ride" },
      { t: "09:30", w: "Kunigal – fuel + filter coffee", tag: "food" },
      { t: "10:30", w: "Channarayapatna – Maddur Vade at highway stop", tag: "food" },
      { t: "11:30", w: "Holenarasipura – tea break, farmland roads", tag: "food" },
      { t: "12:30", w: "Kushalnagar – Bylakuppe Tibetan monastery + momos lunch", tag: "food" },
      { t: "14:00", w: "Kaveri bridge – photo stop", tag: "activity" },
      { t: "14:30", w: "Ghat climb to Madikeri (30 km scenic)", tag: "ride" },
      { t: "15:00", w: "Reach Madikeri, check in", tag: "stay" },
      { t: "17:00", w: "Raja's Seat – sunset viewpoint", tag: "activity" },
      { t: "18:00", w: "Madikeri town walk – market, spice shops", tag: "activity" },
      { t: "20:00", w: "Dinner – Coorg chicken curry, akki roti, kadambuttu", tag: "food" }
    ],
    food: [
      "Kunigal – filter coffee",
      "Channarayapatna – Maddur Vade",
      "Bylakuppe – Tibetan momos & thukpa",
      "Madikeri – Coorg chicken curry, akki roti"
    ],
    stay: "Madikeri · Airbnb",
    bookings: [
      {
        id: "b2-stay",
        label: "Madikeri Stay (Night 2 & 3)",
        name: "Airbnb",
        ref: "2 nights booked",
        ok: true,
        nights: 2,
        status: "booked"
      }
    ],
    gmaps: "https://www.google.com/maps/dir/Bengaluru/Kunigal,+Karnataka/Channarayapatna,+Karnataka/Kushalnagar,+Karnataka/Madikeri,+Karnataka"
  },
  {
    day: 3,
    date: "Sun Dec 27",
    title: "Coorg Explorer",
    tag: "No Luggage Day",
    km: 80,
    hrs: "~2h riding",
    color: "#34d399",
    via: ["Kushalnagar", "Dubare", "Mandalpatti"],
    coords: [
      [12.42, 75.74],[12.48, 75.98],[12.42, 75.74],[12.38, 75.65],[12.42, 75.74]
    ],
    pins: [
      { ll: [12.42, 75.74], e: "🏨", t: "Madikeri – Base" },
      { ll: [12.48, 75.98], e: "🚣", t: "Dubare – Rafting (optional)" },
      { ll: [12.38, 75.65], e: "⛰️", t: "Mandalpatti – Sunset" }
    ],
    schedule: [
      { t: "08:30", w: "Breakfast done, start ride", tag: "ride" },
      { t: "09:15", w: "Dubare – river rafting on Kaveri (~45 min, optional)", tag: "activity" },
      { t: "10:30", w: "Chill by the river / chai", tag: "food" },
      { t: "11:30", w: "Kushalnagar – lunch (Coorg chicken curry, kadambuttu)", tag: "food" },
      { t: "12:30", w: "Ride back to Madikeri (30 km)", tag: "ride" },
      { t: "13:00", w: "Rest, nap, chai at Airbnb", tag: "stay" },
      { t: "15:00", w: "Free time – coffee estate walk / spice shopping", tag: "activity" },
      { t: "16:00", w: "Ride to Mandalpatti base (25 km)", tag: "ride" },
      { t: "16:15", w: "Mandalpatti jeep ride (₹3-4K/jeep, fits 4)", tag: "activity" },
      { t: "16:45", w: "Mandalpatti top – golden hour sunset above clouds 🌅", tag: "activity" },
      { t: "17:30", w: "Jeep down, ride back to Madikeri", tag: "ride" },
      { t: "20:00", w: "Bonfire + dinner at homestay", tag: "food" }
    ],
    food: [
      "Homestay breakfast",
      "Kushalnagar – Coorg cuisine lunch",
      "Homestay bonfire dinner"
    ],
    stay: "Madikeri · Airbnb (same room)",
    bookings: [
      { id: "b3-raft", label: "Dubare Rafting (Dec 27)", name: "Optional – depends on water flow", ref: "", ok: false }
    ],
    gmaps: "https://www.google.com/maps/dir/Madikeri/Dubare+Elephant+Camp/Kushalnagar/Madikeri/Mandalpatti+Viewpoint/Madikeri"
  },
  {
    day: 4,
    date: "Mon Dec 28",
    title: "Madikeri → Mangaluru",
    tag: "🛣️ Sampaje Ghat",
    km: 140,
    hrs: "~4h",
    color: "#60a5fa",
    via: ["Sampaje", "Sullia", "Subrahmanya", "Bantwal"],
    coords: [
      [12.42, 75.74],[12.48, 75.65],[12.53, 75.58],[12.57, 75.56],
      [12.56, 75.39],[12.6, 75.2],[12.7, 75.0],[12.83, 74.84],[12.87, 74.8]
    ],
    pins: [
      { ll: [12.42, 75.74], e: "🏁", t: "Madikeri – Start" },
      { ll: [12.57, 75.56], e: "🛣️", t: "Sampaje Ghat" },
      { ll: [12.56, 75.39], e: "☕", t: "Sullia – Tea" },
      { ll: [12.87, 74.8], e: "🌅", t: "Panambur – Sunset" },
      { ll: [12.83, 74.84], e: "🏨", t: "Mangaluru – Livstel" }
    ],
    schedule: [
      { t: "09:00", w: "Breakfast, checkout, start ride", tag: "ride" },
      { t: "09:30", w: "Sampaje Ghat – 30 km hairpins, dense forest", tag: "ride" },
      { t: "10:00", w: "Viewpoint stops – valley views, photos, reels", tag: "activity" },
      { t: "10:45", w: "Sampaje village – chai at roadside shop", tag: "food" },
      { t: "11:15", w: "Sullia – filter coffee + banana chips", tag: "food" },
      { t: "11:45", w: "Subrahmanya – temple town (drive-by or quick stop)", tag: "activity" },
      { t: "12:15", w: "Uppinangady – river crossing, scenic bridge", tag: "activity" },
      { t: "12:45", w: "Bantwal – Netravathi river photo stop", tag: "activity" },
      { t: "13:15", w: "Reach Mangaluru, check in", tag: "stay" },
      { t: "13:30", w: "Seafood lunch – fish thali, chicken ghee roast", tag: "food" },
      { t: "15:00", w: "Rest at Livstel", tag: "stay" },
      { t: "17:00", w: "Panambur Beach – sunset 🌅", tag: "activity" },
      { t: "19:30", w: "Dinner nearby, back to hotel", tag: "food" }
    ],
    food: [
      "Sampaje – roadside chai",
      "Sullia – filter coffee + banana chips",
      "Mangaluru – fish thali, chicken ghee roast, neer dosa"
    ],
    stay: "Mangaluru · Livstel",
    bookings: [
      {
        id: "b4-stay",
        label: "Mangaluru Stay (Night 4)",
        name: "Livstel",
        ref: "1 night booked",
        ok: true,
        nights: 1,
        status: "booked"
      }
    ],
    gmaps: "https://www.google.com/maps/dir/Madikeri/Sampaje+Ghat/Sullia,+Karnataka/Bantwal,+Karnataka/Mangaluru"
  },
  {
    day: 5,
    date: "Tue Dec 29",
    title: "Mangaluru → Sakleshpur",
    tag: "🛣️ Charmadi Ghat",
    km: 185,
    hrs: "~4.5h",
    color: "#a78bfa",
    via: ["Ujire", "Charmadi", "Mudigere"],
    coords: [
      [12.87, 74.8],[12.9, 74.95],[12.95, 75.12],[13.0, 75.22],
      [13.08, 75.37],[13.1, 75.5],[13.12, 75.64],[13.05, 75.72],[12.94, 75.78]
    ],
    pins: [
      { ll: [12.87, 74.8], e: "🏁", t: "Mangaluru – Start" },
      { ll: [12.95, 75.12], e: "🍳", t: "Ujire – Breakfast" },
      { ll: [13.08, 75.37], e: "🛣️", t: "Charmadi Ghat" },
      { ll: [13.12, 75.64], e: "🍽️", t: "Mudigere – Lunch" },
      { ll: [12.94, 75.78], e: "🏨", t: "Halekote – Slomo" }
    ],
    schedule: [
      { t: "08:30", w: "Start ride from Mangaluru", tag: "ride" },
      { t: "09:30", w: "Ujire – breakfast (idli vada, filter coffee)", tag: "food" },
      { t: "10:15", w: "Charmadi Ghat starts – 40 km, 30+ hairpins", tag: "ride" },
      { t: "10:45", w: "Viewpoint stops – misty valleys, waterfalls", tag: "activity" },
      { t: "11:15", w: "Charmadi peak – best views, hairpin photo ops", tag: "activity" },
      { t: "12:00", w: "Mudigere – exit ghat, lunch (local meals)", tag: "food" },
      { t: "13:30", w: "Halekote – reach Slomo, check in", tag: "stay" },
      { t: "14:00", w: "Rest, chai at Slomo", tag: "food" },
      { t: "15:30", w: "Ride to Hosahalli Gudda (~25 km)", tag: "ride" },
      { t: "16:00", w: "Hosahalli Gudda – easy trek to viewpoint (~30-45 min)", tag: "activity" },
      { t: "16:45", w: "Top – sunset views of Western Ghats 🌅", tag: "activity" },
      { t: "17:30", w: "Trek down, ride back to Slomo", tag: "ride" },
      { t: "18:30", w: "Back at Slomo, freshen up", tag: "stay" },
      { t: "20:00", w: "Dinner at Slomo", tag: "food" },
      { t: "21:00", w: "Bonfire, stargazing – no city lights", tag: "stay" }
    ],
    food: [
      "Ujire – idli vada, filter coffee",
      "Mudigere – local meals",
      "Slomo – homestay dinner"
    ],
    stay: "Halekote · Slomo",
    bookings: [
      {
        id: "b5-stay",
        label: "Sakleshpur Stay (Night 5)",
        name: "Slomo",
        ref: "Halekote, Karnataka 577132 · 1 night booked",
        ok: true,
        nights: 1,
        status: "booked"
      }
    ],
    gmaps: "https://www.google.com/maps/dir/Mangaluru/Ujire,+Karnataka/Charmadi+Ghat/Mudigere,+Karnataka"
  },
  {
    day: 6,
    date: "Wed Dec 30",
    title: "Halekote → Chikmagalur",
    tag: "☕ Coffee Country",
    km: 35,
    hrs: "~1h",
    color: "#f472b6",
    via: ["Mudigere", "Devaramane"],
    coords: [
      [12.94, 75.78],[13.12, 75.64],[13.2, 75.7],[13.32, 75.77]
    ],
    pins: [
      { ll: [12.94, 75.78], e: "🏁", t: "Halekote – Slomo" },
      { ll: [13.12, 75.64], e: "☕", t: "Mudigere" },
      { ll: [13.32, 75.77], e: "🏨", t: "Chikmagalur – Niruttara" },
      { ll: [13.39, 75.72], e: "⛰️", t: "Mullayanagiri Peak" }
    ],
    schedule: [
      { t: "08:30", w: "Breakfast at Slomo, checkout", tag: "food" },
      { t: "09:00", w: "Mudigere town – chai, fuel (5 km)", tag: "food" },
      { t: "09:30", w: "Devaramane viewpoint – Western Ghats panorama", tag: "activity" },
      { t: "10:15", w: "Ride to Chikmagalur – coffee estate road", tag: "ride" },
      { t: "11:00", w: "Reach Chikmagalur, check in at Niruttara", tag: "stay" },
      { t: "11:30", w: "Lunch – Siri Cafe or local hotel (Malnad meals)", tag: "food" },
      { t: "13:00", w: "Rest at Niruttara, nap", tag: "stay" },
      { t: "15:00", w: "Hirekolale Lake – peaceful lake, mountain backdrop", tag: "activity" },
      { t: "16:00", w: "Mullayanagiri Peak – 20 km ride, 300 steps to top", tag: "activity" },
      { t: "17:00", w: "Mullayanagiri top – sunset above the clouds 🌅", tag: "activity" },
      { t: "17:45", w: "Ride down to Chikmagalur", tag: "ride" },
      { t: "18:30", w: "Town market – buy fresh coffee beans (souvenirs)", tag: "activity" },
      { t: "20:00", w: "Dinner at Niruttara – chicken ghee roast, neer dosa", tag: "food" },
      { t: "21:30", w: "Pre-NYE bonfire, chill", tag: "stay" }
    ],
    food: [
      "Slomo breakfast",
      "Mudigere chai",
      "Siri Cafe lunch",
      "Niruttara – Malnad dinner (chicken ghee roast, neer dosa, akki roti)"
    ],
    stay: "Chikmagalur · Niruttara Homestay",
    bookings: [
      {
        id: "b6-stay",
        label: "Chikmagalur Stay (Night 6)",
        name: "Niruttara Homestay",
        ref: "Chikkamagaluru, Karnataka 577131 · 1 night booked",
        ok: true,
        nights: 1,
        status: "booked"
      }
    ],
    gmaps: "https://www.google.com/maps/dir/Mudigere,+Karnataka/Chikkamagaluru,+Karnataka/Mullayanagiri"
  },
  {
    day: 7,
    date: "Thu Dec 31",
    title: "Chikmagalur → Bengaluru",
    tag: "🎆 NYE",
    km: 245,
    hrs: "~5.5h",
    color: "#f87171",
    via: ["Hassan", "Channarayapatna", "Kunigal"],
    coords: [
      [13.32, 75.77],[13.01, 76.1],[13.0, 76.4],[13.0, 76.7],
      [13.02, 77.04],[13.0, 77.3],[12.97, 77.59]
    ],
    pins: [
      { ll: [13.32, 75.77], e: "🏁", t: "Chikmagalur – Start" },
      { ll: [13.01, 76.1], e: "🍽️", t: "Hassan – Lunch" },
      { ll: [13.02, 77.04], e: "☕", t: "Kunigal – Tea" },
      { ll: [12.97, 77.59], e: "🎆", t: "Bengaluru – NYE · Loop by Zolo" }
    ],
    schedule: [
      { t: "08:30", w: "Breakfast at Niruttara, checkout", tag: "food" },
      { t: "09:00", w: "Start ride to Bengaluru", tag: "ride" },
      { t: "11:00", w: "Hassan – lunch (local dosa, meals)", tag: "food" },
      { t: "13:00", w: "Channarayapatna – fuel + tea", tag: "food" },
      { t: "14:30", w: "Kunigal – last tea break", tag: "food" },
      { t: "16:00", w: "Reach Bengaluru, check in", tag: "stay" },
      { t: "16:30", w: "Freshen up, rest, get ready for NYE", tag: "stay" },
      { t: "19:00", w: "NYE dinner – Indiranagar / Koramangala / Church St", tag: "food" },
      { t: "21:00", w: "Rooftop bars, pubs", tag: "activity" },
      { t: "00:00", w: "🎆 HAPPY NEW YEAR!", tag: "activity" }
    ],
    food: [
      "Niruttara breakfast",
      "Hassan – local meals / dosa",
      "Bengaluru – NYE dinner out"
    ],
    stay: "Bengaluru · Loop by Zolo",
    bookings: [
      {
        id: "b7-stay",
        label: "Bengaluru Stay (Night 7)",
        name: "Loop by Zolo",
        ref: "Same booking as Night 1",
        ok: true,
        nights: 1,
        status: "booked"
      },
      { id: "b7-nye", label: "NYE Party / Dinner Reservation", name: "", ref: "", ok: false }
    ],
    gmaps: "https://www.google.com/maps/dir/Chikkamagaluru/Hassan,+Karnataka/Kunigal,+Karnataka/Bengaluru"
  },
  {
    day: 8,
    date: "Fri Jan 1",
    title: "Bengaluru → Chennai",
    tag: "🏠 Home",
    km: 345,
    hrs: "~6h",
    color: "#78788a",
    via: ["Krishnagiri", "Ambur"],
    coords: [
      [12.97, 77.59],[12.73, 77.82],[12.52, 78.21],[12.63, 78.73],
      [12.78, 79.32],[12.97, 79.72],[13.0, 80.1],[13.08, 80.27]
    ],
    pins: [
      { ll: [12.97, 77.59], e: "🏁", t: "Bengaluru – Start" },
      { ll: [12.52, 78.21], e: "🍳", t: "Krishnagiri – Brunch" },
      { ll: [12.97, 79.72], e: "🍽️", t: "Ambur – Lunch" },
      { ll: [13.08, 80.27], e: "🏠", t: "Chennai – Home" }
    ],
    schedule: [
      { t: "09:00", w: "Late start – hangover recovery 😄", tag: "ride" },
      { t: "11:00", w: "Krishnagiri – brunch (filter coffee + dosa)", tag: "food" },
      { t: "13:00", w: "Ambur – mutton biryani, last meal of the trip", tag: "food" },
      { t: "15:30", w: "Chennai – 🏠 Home!", tag: "stay" }
    ],
    food: ["Krishnagiri – brunch", "Ambur – mutton biryani"],
    stay: "Home 🏠",
    bookings: [],
    gmaps: "https://www.google.com/maps/dir/Bengaluru/Krishnagiri,+Tamil+Nadu/Ambur,+Tamil+Nadu/Chennai"
  }
];

const MAP_EMBEDS = [
  {
    label: "Full Trip",
    src: "https://maps.google.com/maps?saddr=Chennai,+Tamil+Nadu&daddr=Bengaluru,+Karnataka+to:Madikeri,+Karnataka+to:Mangaluru,+Karnataka+to:Mudigere,+Karnataka+to:Chikkamagaluru,+Karnataka+to:Bengaluru,+Karnataka+to:Chennai,+Tamil+Nadu&dirflg=d&output=embed"
  },
  {
    label: "D1: CHE→BLR",
    src: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d500000!2d78.9!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x3a5265ea4f7d3361%3A0x6e61a70b6571e!2sChennai!3m2!1d13.0826802!2d80.2707184!4m5!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru!3m2!1d12.9715987!2d77.5945627!5e0!3m2!1sen!2sin!4v1"
  },
  {
    label: "D2: BLR→MDK",
    src: "https://www.google.com/maps/embed?pb=!1m34!1m12!1m3!1d400000!2d76.5!3d12.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m19!3e0!4m5!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru!3m2!1d12.9715987!2d77.5945627!4m5!1s0x3ba5398065640531%3A0x8e498d4696c1a3c8!2sBylakuppe!3m2!1d12.0944!2d76.3867!4m5!1s0x3ba4982b720be1c7%3A0x480de89b82498710!2sMadikeri!3m2!1d12.4209!2d75.7382!5e0!3m2!1sen!2sin!4v1"
  },
  {
    label: "D3: Coorg",
    src: "https://www.google.com/maps/embed?pb=!1m34!1m12!1m3!1d100000!2d75.75!3d12.42!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m19!3e0!4m5!1s0x3ba4982b720be1c7%3A0x480de89b82498710!2sMadikeri!3m2!1d12.4209!2d75.7382!4m5!1s0x3ba4933e8c99b041%3A0x2e18a65d12527e82!2sMandalpatti+Viewpoint!3m2!1d12.3833!2d75.6505!4m5!1s0x3ba503e1a1424b35%3A0xe5a3e7a158cf7cae!2sDubare+Elephant+Camp!3m2!1d12.4537!2d75.9709!5e0!3m2!1sen!2sin!4v1"
  },
  {
    label: "D4: Sampaje",
    src: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d200000!2d75.3!3d12.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x3ba4982b720be1c7%3A0x480de89b82498710!2sMadikeri!3m2!1d12.4209!2d75.7382!4m5!1s0x3ba35f26a9e6975f%3A0xa44087e28d16a!2sMangaluru!3m2!1d12.9141!2d74.856!5e0!3m2!1sen!2sin!4v1"
  },
  {
    label: "D5: Charmadi",
    src: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d200000!2d75.3!3d12.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x3ba35f26a9e6975f%3A0xa44087e28d16a!2sMangaluru!3m2!1d12.9141!2d74.856!4m5!1s0x3baf30d0f7c8419d%3A0x68e17f39effc7!2sSakleshpur!3m2!1d12.9405!2d75.7847!5e0!3m2!1sen!2sin!4v1"
  },
  {
    label: "D6: CKM",
    src: "https://www.google.com/maps/embed?pb=!1m34!1m12!1m3!1d150000!2d75.75!3d13.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m19!3e0!4m5!1s0x3baf30d0f7c8419d%3A0x68e17f39effc7!2sMudigere!3m2!1d13.1167!2d75.6381!4m5!1s0x3bae4575993fe3a1%3A0x1e6e45e68eadae7c!2sChikkamagaluru!3m2!1d13.3161!2d75.7720!4m5!1s0x3ba542aa067c6865%3A0xc768d7fca041c18c!2sMullayanagiri!3m2!1d13.3923!2d75.7238!5e0!3m2!1sen!2sin!4v1"
  },
  {
    label: "D7: NYE→BLR",
    src: "https://www.google.com/maps/embed?pb=!1m40!1m12!1m3!1d300000!2d76.4!3d13.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m25!3e0!4m5!1s0x3bae4575993fe3a1%3A0x1e6e45e68eadae7c!2sChikkamagaluru!3m2!1d13.3161!2d75.7720!4m5!1s0x3bae4e4cfae88eef%3A0x374f288085a04f59!2sHassan!3m2!1d13.0068!2d76.0996!4m5!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru!3m2!1d12.9715987!2d77.5945627!5e0!3m2!1sen!2sin!4v1"
  },
  {
    label: "D8: BLR→CHE",
    src: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d500000!2d78.9!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru!3m2!1d12.9715987!2d77.5945627!4m5!1s0x3a5265ea4f7d3361%3A0x6e61a70b6571e!2sChennai!3m2!1d13.0826802!2d80.2707184!5e0!3m2!1sen!2sin!4v1"
  }
];

const CHECKS = [
  "Helmet (ISI) + visor",
  "Riding jacket + knee guards",
  "Riding gloves",
  "Rain coat / poncho",
  "Bungee cords / straps",
  "Tank bag / saddle bag",
  "Phone mount + charger",
  "Power bank (20000mAh)",
  "First aid kit",
  "Toolkit + puncture kit",
  "Spare key",
  "Documents (DL, RC, insurance)",
  "2 T-shirts + 1 shirt",
  "2 shorts / track pants",
  "Underwear + socks",
  "Flip flops",
  "Sunscreen + lip balm",
  "Sunglasses",
  "Torch / headlamp",
  "Bluetooth earpiece (for nav)",
  "Cash (₹5000+)",
  "UPI backup",
  "Moisturizer",
  "Quick-dry towel"
];

const waText = `🏍️ *COFFEE, COAST & CURVES* 🏍️
━━━━━━━━━━━━━━━━━━

📅 Dec 25 (Fri) → Jan 1 (Thu)
👥 5 Riders · ~1,635 km · 7 Nights
🛣️ Ghats: Sampaje + Charmadi

*THE ROUTE:*
Chennai → Bengaluru → Bylakuppe → Madikeri → Sampaje → Mangaluru → Charmadi → Mudigere → Chikmagalur → Hassan → Bengaluru → Chennai

*DAY-WISE:*
D1 🎄 Chennai → Bengaluru (345 km)
D2 🏯 Bengaluru → Madikeri via NH75 (260 km)
D3 ⛰️ Coorg: Rafting + Mandalpatti sunset (80 km)
D4 🛣️ Madikeri → Mangaluru via Sampaje (140 km)
D5 🛣️ Mangaluru → Halekote via Charmadi (185 km)
D6 ☕ Halekote → Chikmagalur + Mullayanagiri sunset (35 km)
D7 🎆 Chikmagalur → Bengaluru – NYE! (245 km)
D8 🏠 Bengaluru → Chennai (345 km)

*STAYS (All Booked ✅):*
🏨 Bengaluru – Loop by Zolo (D1 + D7)
🏨 Madikeri – Airbnb (D2 + D3)
🏨 Mangaluru – Livstel (D4)
🏨 Sakleshpur – Slomo, Halekote (D5)
🏨 Chikmagalur – Niruttara Homestay (D6)

LFG boys! 🔥`;

const TRIPS = [
  {
    id: "coffee-coast-curves-2026",
    status: "current",
    title: "Coffee, Coast & Curves",
    tagline: "Take the long road. Stop for coffee.",
    dates: {
      start: "2026-12-25",
      end: "2027-01-01",
      label: "Dec 25 – Jan 1"
    },
    origin: "Chennai",
    destination: "Chennai",
    metrics: {
      distanceKm: 1635,
      days: 8,
      nights: 7,
      riders: 5,
      bikes: 5,
      ghats: 2
    },
    budget: {
      defaultMileage: 40,
      petrolPrice: 102,
      stayPerPerson: 5000,
      stayBudgetType: "total-per-person",
      foodPerDayPerPerson: 800
    },
    bikes: [
      { name: "Duke 390", mileage: 21 },
      { name: "Ninja 300", mileage: 21 },
      { name: "TVS RR 310", mileage: 28 },
      { name: "Honda CB350", mileage: 40 },
      { name: "Himalayan", mileage: 35 }
    ],
    days: DAYS,
    maps: MAP_EMBEDS,
    checklist: CHECKS,
    shareText: waText
  }
];

const CURRENT_TRIP_ID = "coffee-coast-curves-2026";
const currentTrip = TRIPS.find((trip) => trip.id === CURRENT_TRIP_ID);

if (!currentTrip) {
  throw new Error(`Trip "${CURRENT_TRIP_ID}" was not found in TRIPS.`);
}
