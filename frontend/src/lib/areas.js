// Every community in the target list. Coordinates are approximate and only used
// for the illustrative map and "nearest town" grouping, never for travel times.
// Format: name,lat,lng
const raw = {
  "east-devon": `Axminster,50.782,-2.995|Honiton,50.800,-3.189|Seaton,50.706,-3.072|Sidmouth,50.679,-3.239|Colyton,50.738,-3.068|Colyford,50.723,-3.061|Beer,50.697,-3.092|Branscombe,50.694,-3.135|Exmouth,50.620,-3.413|Budleigh Salterton,50.630,-3.322|Ottery St Mary,50.750,-3.279|Newton Poppleford,50.698,-3.293|Sidford,50.701,-3.222|Otterton,50.658,-3.303|Kilmington,50.774,-3.030|Musbury,50.750,-3.027|Axmouth,50.713,-3.044|Whitford,50.754,-3.043|Shute,50.766,-3.053|Wilmington,50.800,-3.123|Dalwood,50.800,-3.068|Stockland,50.824,-3.077|Membury,50.824,-3.028|Hawkchurch,50.791,-2.933|Chardstock,50.838,-2.994|Smallridge,50.805,-2.990|Tytherleigh,50.828,-2.967|Upottery,50.869,-3.135|Yarcombe,50.866,-3.083|Dunkeswell,50.864,-3.224|Luppitt,50.840,-3.180|Offwell,50.786,-3.151|Northleigh,50.754,-3.155|Southleigh,50.738,-3.122|Farway,50.748,-3.152|Whimple,50.768,-3.355|Feniton,50.790,-3.303|Broadclyst,50.765,-3.441`,
  "west-dorset": `Bridport,50.734,-2.758|Dorchester,50.715,-2.437|Lyme Regis,50.725,-2.934|Charmouth,50.737,-2.903|Beaminster,50.809,-2.739|West Bay,50.711,-2.762|Chideock,50.732,-2.818|Morcombelake,50.741,-2.848|Marshwood,50.792,-2.875|Wootton Fitzpaine,50.763,-2.894|Uplyme,50.735,-2.950|Thorncombe,50.820,-2.887|Broadwindsor,50.821,-2.805|Mosterton,50.846,-2.775|Netherbury,50.787,-2.749|Powerstock,50.761,-2.665|Symondsbury,50.740,-2.791|Raymond's Hill,50.765,-2.955`,
  "south-somerset": `Chard,50.872,-2.966|Crewkerne,50.883,-2.796|Ilminster,50.928,-2.911|Yeovil,50.942,-2.633|South Petherton,50.949,-2.809|Ilton,50.938,-2.927|Merriott,50.904,-2.790|Misterton,50.868,-2.780|Hinton St George,50.911,-2.829|Haselbury Plucknett,50.894,-2.759|North Perrott,50.880,-2.755|Combe St Nicholas,50.894,-2.993|Tatworth,50.846,-2.957|Forton,50.857,-2.946|Wambrook,50.868,-3.012|Wellington,50.979,-3.226|Taunton,51.015,-3.103`,
  exeter: `Exeter,50.722,-3.530`,
};

export const regions = {
  "east-devon": {
    name: "East Devon",
    intro: "East Devon is home ground. From Axminster along the Axe, Otter and Sid valleys to the coast, I bring private, fully equipped coaching to your door.",
    detail: "Much of this area is villages and rural lanes, where the nearest gym can be a real round trip. Training at home removes that journey entirely, and lets us use your garden or a quiet local space when the weather suits.",
  },
  "west-dorset": {
    name: "West Dorset",
    intro: "From Lyme Regis through the Marshwood Vale to Bridport, Beaminster and Dorchester, private coaching that arrives with everything it needs.",
    detail: "West Dorset's hills and coast are wonderful for staying active, and strength work is what keeps them comfortable to enjoy. Sessions are built around your home, your diary and the life you want to keep living.",
  },
  "south-somerset": {
    name: "South Somerset",
    intro: "Home personal training for Chard, Crewkerne, Ilminster, Yeovil, the surrounding villages and on towards Taunton and Wellington.",
    detail: "Whether you're in a market town or a hamstone village, you get the same experienced one-to-one coaching, with no commute and no crowded gym floor.",
  },
};

// Towns with their own page. Copy is written individually; no local clients are claimed.
export const towns = {
  axminster: { name: "Axminster", tier: 1, angle: "Axminster is where I'm based, so sessions here and in the neighbouring villages are the easiest for me to fit into your week.", local: "With the Axe valley and quiet lanes close by, we can train indoors, in your garden, or I can take you outside for a mobility session.", goal: "Early mornings, lunchtimes or later in the day: because I'm on your doorstep, I can be the most flexible with timing." },
  honiton: { name: "Honiton", tier: 1, angle: "Busy professionals and retirees in Honiton often tell me they want experienced guidance without adding another drive up or down the A30 to the diary.", local: "I bring the session to you, whether you're near the High Street, out towards Gittisham or up on the edge of the Blackdown Hills.", goal: "A popular starting point is rebuilding strength and stamina for walking the hills around town, without your knees or back objecting." },
  sidmouth: { name: "Sidmouth", tier: 1, angle: "Sidmouth has a wonderfully active retired community, and strength and balance work is one of the best investments in keeping it that way. I build every plan around it.", local: "I come to your home or garden, from the seafront side of town up to Sidford and the Sid valley, so there's no trek to a studio.", goal: "If the coast path climbs up Salcombe Hill or Peak Hill have started to feel harder, that's a very practical goal for us to train for." },
  seaton: { name: "Seaton", tier: 1, angle: "Seaton is one of my closest towns, which makes regular weekly coaching easy to keep consistent.", local: "We can train at home, or I can make use of the level seafront and the Axe estuary for mobility and fitness work when the weather is kind.", goal: "Great if you're easing back into exercise gently: we build your confidence before we build the intensity." },
  "lyme-regis": { name: "Lyme Regis", tier: 1, angle: "Lyme's hills are famous. Stronger legs, better balance and more stamina make everyday life here noticeably easier, and that's exactly what I help with.", local: "I come to you in Lyme Regis and Uplyme, so there's no parking to hunt for and no kit to carry down Broad Street.", goal: "We can train specifically for stairs, slopes and carrying shopping back up the hill: unglamorous, and genuinely life changing." },
  bridport: { name: "Bridport", tier: 1, angle: "People in Bridport tend to value independence and doing things properly, which suits patient, one-to-one coaching.", local: "I train you at home in Bridport, West Bay, Symondsbury or the villages between, with all the equipment supplied.", goal: "Ideal for business owners and makers whose days are full and whose backs and shoulders feel it." },
  chard: { name: "Chard", tier: 1, angle: "Chard is just up the road from my Axminster base, so it's an easy, reliable slot for weekly or twice-weekly coaching.", local: "I cover the town and villages such as Tatworth, Combe St Nicholas and Wambrook, bringing a complete training setup with me.", goal: "A good fit if you've tried gyms before and stopped because the journey or the atmosphere got in the way." },
  crewkerne: { name: "Crewkerne", tier: 1, angle: "For Crewkerne and its surrounding villages, at-home coaching with me means expert support without heading to Yeovil or Taunton for it.", local: "My sessions cover Misterton, Merriott, Haselbury Plucknett and North Perrott as well as the town itself.", goal: "Couples often like to train together: one visit, two personalised programmes and a shared habit." },
  exeter: { name: "Exeter", tier: 1, angle: "In a city full of gyms, the difference I offer is privacy and experience: 23 years of coaching, in your own space.", local: "Exeter is part of the East Devon area I cover, so I come to you at home. Availability depends on the day and your postcode.", goal: "Well suited to professionals who want to train before or after work without the peak-hour crowd." },
  exmouth: { name: "Exmouth", tier: 2, angle: "Exmouth offers plenty of outdoor inspiration. I'll turn occasional activity into dependable strength and fitness with a structured programme.", local: "I train you at home, with travel to Exmouth confirmed against my diary as it's one of the longer journeys from Axminster.", goal: "Useful if you swim, walk or sail and want the strength to carry on doing it comfortably." },
  "budleigh-salterton": { name: "Budleigh Salterton", tier: 2, angle: "Budleigh suits a quiet, discreet style of training: no fuss, no audience, just consistent expert attention from me.", local: "We train in your home or garden, with balance, mobility and strength adapted to your starting point.", goal: "A frequent priority is staying steady and confident on the pebble beach and the climb towards the cliffs." },
  "ottery-st-mary": { name: "Ottery St Mary", tier: 2, angle: "Ottery families and homeworkers can get a properly coached session at home, without the drive into Exeter.", local: "I cover the town plus nearby villages, with everything brought to you.", goal: "Sessions fit neatly around school runs and home-working days." },
  colyton: { name: "Colyton", tier: 2, angle: "Colyton and Colyford are only minutes from my base, close enough for coaching to become an easy part of your week.", local: "I also cover the surrounding Coly valley.", goal: "Rural living asks a lot of the body, so I train people for gardening, lifting and long walks as much as for fitness." },
  charmouth: { name: "Charmouth", tier: 2, angle: "Charmouth is a short hop from Axminster, and I deliver your sessions privately at home.", local: "I also cover the western Marshwood Vale.", goal: "Together we build the leg strength and balance that make beach and cliff walks feel easy again." },
  beaminster: { name: "Beaminster", tier: 2, angle: "Around Beaminster, a coach who travels to you removes the biggest obstacle to regular training: distance.", local: "I cover the town, Broadwindsor, Mosterton, Netherbury and neighbouring villages.", goal: "Suits anyone who wants structure and accountability without joining anything." },
  ilminster: { name: "Ilminster", tier: 2, angle: "In Ilminster I offer experienced one-to-one coaching at home, scheduled around your work and family.", local: "I cover the town and Ilton, with neighbouring villages on request.", goal: "A sensible route back to fitness after years where everyone else came first." },
  yeovil: { name: "Yeovil", tier: 2, angle: "I work with Yeovil professionals who want privacy and expertise rather than another membership card.", local: "Yeovil is towards the eastern edge of my area, so we'll agree times that work around the journey.", goal: "Ideal for desk-bound weeks: posture, strength and energy come first." },
  taunton: { name: "Taunton", tier: 2, angle: "I offer private coaching for Taunton residents who want an experienced trainer who comes to them.", local: "Taunton is near the edge of my travel area, so please ask about current availability. An online consultation and personal plan is a strong alternative.", goal: "We'll choose the format, in person, online or a blend, that you can genuinely sustain." },
  dorchester: { name: "Dorchester", tier: 2, angle: "In Dorchester you can ask me about in-person sessions, or combine occasional visits with an online plan and check-ins.", local: "Dorchester is at the far eastern edge of my catchment, so I agree travel case by case.", goal: "A blended plan keeps the accountability high while keeping travel realistic." },
  wellington: { name: "Wellington", tier: 3, angle: "Wellington sits at the northern edge of my area, so I confirm in-person availability individually.", local: "Where travel doesn't work, I can give you a personal plan online and check in with you regularly.", goal: "Start with a conversation and we'll find the arrangement that fits." },
  "south-petherton": { name: "South Petherton", tier: 3, angle: "Village life and private, at-home training go together well.", local: "I cover South Petherton and nearby communities with a fully equipped visit.", goal: "Small private groups of friends can train together in one home." },
  "west-bay": { name: "West Bay", tier: 3, angle: "I offer private training by the harbour, without you needing to drive anywhere to get it.", local: "I train you at home in West Bay and neighbouring Bridport, and outdoors along the front when conditions allow.", goal: "A simple, repeatable routine beats a burst of enthusiasm every time." },
};

// Town pages keep the previous website's addresses; region hubs sit under /areas.
// The towns people actually search for. The menu and map lead with these; smaller towns keep their pages.
export const major = ["axminster", "honiton", "exeter", "sidmouth", "seaton", "exmouth", "lyme-regis", "bridport", "dorchester", "chard", "crewkerne", "yeovil"];

// Towns and counties have their own pages. A village is covered through its nearest town, so its address is that town's page.
export const areaPath = (slug) => {
  if (towns[slug]) return `/personal-trainer-${slug}`;
  if (regions[slug]) return `/areas/${slug}`;
  const place = places.find((p) => p.slug === slug);
  return place ? `/personal-trainer-${hubFor(place).slug}` : `/areas/${slug}`;
};

export const slugify = (s) => s.toLowerCase().replace(/'/g, "").replace(/\s+/g, "-");

export const places = Object.entries(raw).flatMap(([region, list]) =>
  list.split("|").map((row) => {
    const [name, lat, lng] = row.split(",");
    return { name, slug: slugify(name), region, lat: Number(lat), lng: Number(lng) };
  }),
);

function distance(a, b) {
  return Math.hypot(a.lat - b.lat, (a.lng - b.lng) * 0.633);
}

const townPlaces = places.filter((p) => towns[p.slug]);

export function hubFor(place) {
  if (towns[place.slug]) return place;
  return townPlaces.reduce((best, t) => (distance(place, t) < distance(place, best) ? t : best));
}

export function villagesNear(slug) {
  return places.filter((p) => !towns[p.slug] && hubFor(p).slug === slug);
}

export function neighbourTowns(slug, n = 4) {
  const here = places.find((p) => p.slug === slug);
  return townPlaces
    .filter((t) => t.slug !== slug)
    .sort((a, b) => distance(here, a) - distance(here, b))
    .slice(0, n);
}

// Indicative only. Real postcode and drive-time validation belongs to the backend.
const nearPostcodes = /^(EX([1-5]|[89]|1[0-5]|24)|DT([12]|[6-8])|TA([1-4]|1\d|2[01])|BA2[0-2])(\s*\d[A-Z]{2})?$/i;
const anyPostcode = /^[A-Z]{1,2}\d[A-Z\d]?(\s*\d[A-Z]{2})?$/i;
const farPlaces = /^(london|bristol|bath|plymouth|torquay|bournemouth|poole|southampton|salisbury|birmingham|manchester|cardiff|leeds|barnstaple|dubai)$/i;

export function checkCoverage(input = "") {
  const q = input.trim().replace(/’/g, "'");
  if (q.length < 2) return { status: "empty" };
  const place = places.find((p) => p.slug === slugify(q));
  if (place) return { status: "covered", label: place.name, hub: hubFor(place) };
  if (nearPostcodes.test(q)) return { status: "likely", label: q.toUpperCase() };
  if (anyPostcode.test(q)) return { status: "outside", label: q.toUpperCase() };
  if (farPlaces.test(q)) return { status: "outside", label: q[0].toUpperCase() + q.slice(1) };
  return { status: "unsure", label: q };
}
