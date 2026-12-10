// All copy comes from the source site (docs/source-audit/data/text). Nothing here is invented.
export const WA_NUMBER = '628135398376';
export const WA_DISPLAY = '+62 813 5398 376';
export const EMAIL = 'hello@kalmlembongan.com';
export const EMAIL_MARKETING = 'marketing@kalmlembongan.com';

export const wa = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
export const mail = (to, subject, body = '') =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

export const nav = [
  { href: '#stay', label: 'Stays' },
  { href: '#kalm-days', label: 'Kalm Days' },
  { href: '#beyond', label: 'Beyond' },
  { href: '#guests', label: 'Guests' },
];

export const heroFacts = [
  { big: '18 stays', small: 'Villas, suites and rooms' },
  { big: 'Jungutbatu', small: 'Nusa Lembongan' },
  { big: 'Breakfast included', small: 'With return beach transfers' },
  { big: '20% off', small: 'Book direct with KALM20', href: '#reserve' },
];

export const inclusions = [
  { icon: 'glass', text: 'Welcome drink on arrival' },
  { icon: 'cup', text: 'Daily breakfast' },
  { icon: 'boat', text: 'Return beach transfers on Nusa Lembongan' },
  { icon: 'wifi', text: 'High-speed Wi-Fi' },
  { icon: 'chat', text: 'WhatsApp concierge' },
  { icon: 'steam', text: 'Complimentary access to the Recovery Pavilion & Cowork Lounge' },
];

export const rhythm = [
  { id: 'morning', tab: 'Mornings', label: 'Mornings by the pool', img: 'rhythm-morning', alt: 'Loungers and fringed umbrellas beside the main pool at Kalm' },
  { id: 'afternoon', tab: 'Afternoons', label: 'Afternoons exploring the island', img: 'rhythm-afternoon', alt: 'Aerial view of a boat on turquoise water off Nusa Lembongan' },
  { id: 'evening', tab: 'Evenings', label: 'Evenings around the table', img: 'rhythm-evening', alt: 'Guests gathered around the lit pool at Kalm in the evening' },
];

export const everyRoom =
  'Every room: air conditioning, high-speed Wi-Fi, reverse osmosis filtered water, minibar fridge, coffee & tea facilities and an in-room safe.';

export const rooms = [
  {
    id: 'sanctuary',
    name: 'The Sanctuary',
    type: '1 Bedroom Pool Villa',
    text: 'Our most private stay, The Sanctuary offers generous indoor and outdoor space, with a private plunge pool and open-air shower surrounded by tropical greenery. Natural materials and warm timber create a quiet retreat made for switching off and settling into island life.',
    facts: [
      { big: '67–80m²', small: 'Indoor & outdoor' },
      { big: 'King bed', small: 'Private garden setting' },
      { big: 'Plunge pool', small: 'Private, with pool deck' },
    ],
    features: ['Private plunge pool & pool deck', 'Private surfboard rack', 'Indoor ensuite with open-air shower', 'Private garden setting'],
    images: [
      ['sanctuary-1', 'The Sanctuary villa glowing through its glass doors in the evening'],
      ['sanctuary-2', 'Private plunge pool of The Sanctuary surrounded by greenery'],
      ['sanctuary-3', 'King bed and timber details inside The Sanctuary'],
      ['sanctuary-4', 'Open-air ensuite of The Sanctuary'],
    ],
  },
  {
    id: 'flow',
    name: 'The Flow',
    type: 'Island Suite',
    text: 'Spacious and relaxed, The Flow brings together warm textures, simple design and everyday comfort for an easy island stay. Available in king or twin configurations, each suite has its own character, with variations in layout, size and outlook.',
    facts: [
      { big: '27–35m²', small: 'Indoor & outdoor' },
      { big: 'King or twin', small: 'Twin subject to availability' },
      { big: 'Terrace', small: 'Private, garden outlook' },
    ],
    features: ['King bed, with selected suites configurable as twin singles', 'Private terrace', 'Garden outlook'],
    images: [
      ['flow-1', 'King bed in The Flow island suite'],
      ['flow-2', 'Private terrace of The Flow with garden outlook'],
      ['flow-3', 'Twin configuration of The Flow'],
      ['flow-4', 'Bathroom of The Flow with natural finishes'],
    ],
  },
  {
    id: 'nest',
    name: 'The Nest',
    type: 'Island Room',
    text: 'Comfortable and inviting, The Nest is a relaxed base for experiencing island life. Warm timber, natural textures and everything you need for an easy stay create a welcoming space to return to after a day exploring Lembongan.',
    facts: [
      { big: '28m²', small: 'Indoor & outdoor' },
      { big: 'King or twin', small: 'Configurable as twin singles' },
      { big: 'Terrace', small: 'Private, garden outlook' },
    ],
    features: ['King bed, configurable as twin singles', 'Private terrace', 'Garden outlook'],
    images: [
      ['nest-1', 'King bed and timber headboard in The Nest'],
      ['nest-2', 'Bedside lamp and linen in The Nest'],
      ['nest-3', 'Twin beds in The Nest island room'],
      ['nest-4', 'Bathroom of The Nest'],
    ],
  },
];

// Map hotspots: x/y are % positions of the numbers printed on the original resort map.
export const hotspots = [
  { n: 2, x: 48.2, y: 76.5, place: 'kitchen' },
  { n: 15, x: 19.5, y: 10.3, place: 'poolbar' },
  { n: 11, x: 49.5, y: 11.7, place: 'shala' },
  { n: 8, x: 88.6, y: 27.6, place: 'cowork' },
  { n: 16, x: 18.0, y: 27.2, place: 'recovery' },
  { n: 14, x: 35.4, y: 14.8, place: 'mainpool' },
  { n: 17, x: 18.3, y: 33.3, place: 'spa' },
  { n: 5, x: 46.5, y: 57.2, room: 'sanctuary', label: 'The Sanctuary' },
  { n: 10, x: 53.9, y: 33.5, room: 'flow', label: 'The Flow' },
  { n: 9, x: 64.6, y: 12.3, room: 'nest', label: 'The Nest' },
];

export const places = [
  {
    id: 'kitchen',
    name: 'Kalm Kitchen',
    sub: 'All day dining, at your pace.',
    img: 'kitchen',
    alt: 'Kalm Kitchen dining room under a timber roof',
    text: 'Open throughout the day, Kalm Kitchen brings together fresh ingredients, familiar favourites and island-inspired flavours in a relaxed setting at the heart of the resort.',
    hours: 'Open daily 6:30am to 10:00pm',
    menu: [
      ['Eggs Your Way', 'Sourdough, 2 eggs, poached, fried or scrambled', '75'],
      ['Mediterranean Shakshuka', 'Spiced tomato, potato, caramelised onion, poached eggs', '110'],
      ['Island Smoothie Bowl', 'Dragon fruit, banana, granola, coconut flakes', '105'],
      ['Grilled Prawns', 'Smoky grilled prawns with garlic butter', '135'],
    ],
    menuNote: 'Prices in thousand rupiah, including 10% government tax + 6% service charge.',
    actions: [
      { label: 'Reserve your table', wa: "Hi Kalm Lembongan, I'd like to make a booking at Kalm Kitchen." },
      { label: 'Food menu', pdf: '/docs/Kalm-Kitchen-Menu.pdf' },
      { label: 'Drinks menu', pdf: '/docs/Kalm-Beverage-Menu.pdf' },
    ],
  },
  {
    id: 'poolbar',
    name: 'Pool Bar',
    sub: 'Coffee to cocktails, poolside.',
    img: 'poolbar',
    alt: 'Day beds and drinks at the Kalm Pool Bar',
    text: "Settle in by the main pool with coffee, smoothies, cocktails and wine throughout the day. The full Kalm Kitchen menu is also available poolside, so there's little reason to go far.",
    hours: 'Open daily 8:00am to 7:00pm',
    note: 'Not staying with us? Kalm Access passes open the pool to visitors.',
    actions: [{ label: 'See Kalm Access passes', tab: 'access' }],
  },
  {
    id: 'shala',
    name: 'Movement Shala',
    sub: 'A space to move, gather and connect.',
    img: 'shala',
    alt: 'Open-air Movement Shala inside a traditional Javanese joglo',
    text: 'Housed within a repurposed 40-year-old traditional Javanese joglo, our open-air Movement Shala hosts yoga, Pilates, mobility and group movement, open to Kalm guests and the wider community.',
    stats: [
      ['120m²', 'Open-air floor space'],
      ['40', 'Guest capacity'],
      ['40+', 'Years of history'],
    ],
    note: 'The current schedule is shared on @kalmcommunity.',
    actions: [
      { label: 'Enquire about private hire', mail: [EMAIL_MARKETING, 'Kalm Movement Shala - Private Hire Enquiry'] },
    ],
  },
  {
    id: 'cowork',
    name: 'Cowork Lounge',
    sub: 'Work. Read. Stay awhile.',
    img: 'cowork',
    alt: 'Air-conditioned Cowork Lounge with work tables and sofas',
    text: 'Our Cowork Lounge is a relaxed, air-conditioned space with high-speed Wi-Fi, comfortable work areas and plenty of room to settle in. Food, coffee and drinks can also be ordered from Kalm Kitchen.',
    hours: 'Open daily 8:00am to 7:00pm',
    note: 'Complimentary for in-house guests, and open to non-guests with selected Kalm Access Passes.',
    actions: [{ label: 'See Kalm Access passes', tab: 'access' }],
  },
  {
    id: 'recovery',
    name: 'Recovery Pavilion',
    sub: 'Reset. Recover. Repeat.',
    img: 'recovery',
    alt: 'Recovery Pavilion with timber sauna and ice baths',
    text: 'Designed for contrast therapy and post-adventure recovery, the Recovery Pavilion brings together a traditional dry sauna crafted from Yellow Balau timber, two temperature-controlled ice baths and relaxed deck seating.',
    stats: [
      ['65–80°C', 'Eight-person sauna'],
      ['7–11°C', 'Two double ice baths'],
      ['20–25', 'People across the pavilion'],
    ],
    note: 'Opening late 2026. Complimentary for in-house guests once open.',
    actions: [{ label: 'See Kalm Access passes', tab: 'access' }],
  },
  {
    id: 'mainpool',
    name: 'Main Pool',
    sub: 'Swim. Sip. Unwind.',
    img: 'mainpool',
    alt: 'Main pool at Kalm with white loungers and umbrellas',
    text: 'At the heart of Kalm, our main pool is a place to cool off or simply spend a few hours doing very little. Poolside food and drinks are available throughout the day from Kalm Kitchen and the Pool Bar.',
    note: 'Complimentary for in-house guests, and open to non-guests with selected Kalm Access Passes.',
    actions: [{ label: 'See Kalm Access passes', tab: 'access' }],
  },
  {
    id: 'spa',
    name: 'Kalm Spa',
    sub: 'A sanctuary for rest and renewal.',
    img: 'spa',
    alt: 'Marigold flower floating in still water at Kalm Spa',
    text: 'Two private treatment rooms, each with two beds, so you can enjoy a massage on your own or share it with a partner or friend. Exclusively for in-house guests, daily from 11:00am to 7:00pm.',
    menu: [
      ['Balinese Massage', 'Traditional full body massage', [['60 min', '500'], ['90 min', '600']]],
      ['Deep Tissue Massage', 'Intense therapy for deep muscle relief', [['60 min', '600'], ['90 min', '700']]],
      ['Head, Neck & Back Massage', 'Relieve tension and restore ease', [['60 min', '500']]],
      ['Foot Massage', 'Relaxing massage for tired feet', [['30 min', '200'], ['60 min', '300']]],
    ],
    menuNote: 'Prices in thousand rupiah, including tax and service. To book, please contact reception.',
    actions: [{ label: 'Spa menu', pdf: '/docs/Kalm-Spa-Menu.pdf' }],
  },
  {
    id: 'access',
    name: 'Kalm Access',
    sub: 'Day, week and month passes.',
    text: 'Flexible access for island residents and visitors, with daily, weekly and monthly passes available. Passes can be purchased directly from Kalm Reception or the Cowork Lounge.',
    note: 'All prices are in IDR and include 10% government tax + 6% service charge.',
    actions: [{ label: 'Enquire via WhatsApp', wa: 'Hi Kalm Lembongan, I have a question about Kalm Access passes.' }],
  },
];

export const passes = [
  { name: 'Kalm Pass', icon: 'icon-kalm', includes: 'Cowork + recovery + pool access', price: { Daily: '235K', Weekly: '935K', Monthly: '3M' } },
  { name: 'Recovery Pass', icon: 'icon-recovery', includes: 'Sauna + ice baths + pool access', price: { Daily: '175K', Weekly: '700K', Monthly: '2.1M' } },
  { name: 'Cowork Pass', icon: 'icon-cowork', includes: 'Cowork Lounge + Wi-Fi', price: { Daily: '120K', Weekly: '470K', Monthly: '1.65M' } },
];

export const surfBreaks = [
  { name: 'Playgrounds', size: '2–5 ft', level: 'Intermediate to Advanced', type: 'Left & right-hand reef break' },
  { name: 'Lacerations', size: '2–6 ft', level: 'Beginner to Advanced (with guidance)', type: 'Right-hand reef break' },
  { name: 'Razors', size: '2–5 ft', level: 'Beginner to Advanced (with guidance)', type: 'Left-hand reef break' },
  { name: 'Shipwrecks', size: '4–10+ ft', level: 'Intermediate to Advanced', type: 'Right-hand reef break' },
  { name: 'Mahana Point', size: '3–8 ft', level: 'Intermediate to Advanced', type: 'Left-hand reef break, Nusa Ceningan' },
];

export const retreatTypes = ['Wellness', 'Corporate', 'Creative', 'Custom', 'Surf', 'Yoga & Pilates', 'Swim', 'Dive'];
export const charterTypes = [
  ['Private Transfers', 'Travel between Bali, Nusa Lembongan and Nusa Penida on your own schedule.'],
  ['Day Charters', 'Discover hidden beaches, snorkelling spots and island escapes at your own pace.'],
  ['Sunset Cruises', 'Golden hour on the water with drinks, swimming and island views.'],
  ['Custom Charters', 'Celebrate, surf, explore or create an itinerary designed entirely around you.'],
];

export const reviews = [
  {
    name: 'Margie',
    source: 'Google Review',
    img: ['/img/g3-6-1600.webp', 'Loungers beside the main pool at Kalm'],
    lead: 'What an amazing new small groovy resort.',
    rest: ['Fabulous rooms, staff could not have been more delightful and willing to help and assist with tours, travel, food, you name it.'],
  },
  {
    name: 'Lauren',
    source: 'Google Review',
    img: ['/img/sanctuary-2-1500.webp', 'Private plunge pool of The Sanctuary'],
    lead: "I spent 4 nights in 'The Sanctuary' room with my daughter and we had an incredible stay.",
    rest: ['The staff were so friendly & attentive during our time at Kalm. Nothing was too big or too small.', 'The bed was extremely comfy! Room was well equipped & the private pool was fantastic.'],
  },
  {
    name: 'Emine',
    source: 'Google Review',
    img: ['/img/g3-1-1600.webp', 'Entry to Kalm with timber screens'],
    lead: 'Best hotel in Nusa Lembongan!',
    rest: [
      "Kalm is on the main road, but the moment you step in, it’s like you are in a secluded ‘calm’ oasis. We stayed 9 nights and could have easily stayed at least 9 more :)",
      'The staff are so friendly, nice, energetic and positive. We really did feel part of the family.',
    ],
  },
  {
    name: 'Emma',
    source: 'Google Review, Kalm Charters',
    img: ['/img/charters-1600.webp', 'Kalm Charters boat on the water'],
    lead: 'Highly recommend if you want an effortless journey with a crew that genuinely cares about your safety and experience.',
    rest: [],
  },
];

export const wallTiles = ['g1-4', 'g2-0', 'g0-7', 'g4-3', 'g1-0', 'g2-2', 'g0-2', 'g4-6'];

export const offerTerms = [
  'Available on direct accommodation bookings made through the Kalm Lembongan website.',
  'Enter promo code KALM20 in the promo code field when booking.',
  'Bookings must be made by 31 March 2027.',
  'Stay dates must fall on or before 31 March 2027.',
  'No minimum stay applies.',
  'Subject to room availability.',
  'Cannot be combined with other offers or promotions.',
  'Standard payment and cancellation conditions shown during booking apply.',
];

export const goodToKnow = [
  ['Check-in', 'From 2:00pm'],
  ['Check-out', 'By 11:00am'],
  ['Breakfast', 'Included, and the menu is served all day'],
  ['Getting here', 'We help with ferry bookings and private boat transfers'],
  ['Rooms', 'Studio-style rooms and villas for one or two guests'],
];

export const faqs = [
  ['What time is check-in and check-out?', "Check-in is available from 2:00pm, with check-out by 11:00am. If your room is ready, we'll always do our best to accommodate early arrivals or late departures where possible. Luggage storage and shower facilities are also available should you arrive early or depart later in the day."],
  ['Is breakfast included?', 'Yes. Breakfast is included with every stay at Kalm Lembongan.'],
  ['What are the opening hours for Kalm Kitchen?', 'Kalm Kitchen is open daily from 6:30am until 10:00pm, with last orders at 9:30pm.'],
  ['Do you serve breakfast all day?', "Yes. Our menu is available all day, so whether you're craving breakfast for dinner or one of our evening dishes for lunch, you're welcome to order whatever you feel like."],
  ['Can non-guests visit Kalm?', 'Yes. Everyone is welcome to enjoy Kalm Kitchen. Non-guests can also access the Pool Bar, Cowork Lounge and Recovery Pavilion with a Kalm Access Pass, subject to availability. Our Spa is exclusively available to in-house guests.'],
  ['Do you organise boat transfers to Nusa Lembongan?', 'Yes. We can assist with ferry bookings and private boat transfers to help make getting to the island as seamless as possible.'],
  ['Can you help organise island activities?', 'Absolutely. Our team can assist with scooter hire, golf buggy hire, snorkelling and diving trips, surf lessons, airport transfers and local recommendations.'],
  ['Do you have Wi-Fi?', 'Yes. Complimentary high-speed Wi-Fi is available throughout the resort, with login details provided at check-in.'],
  ['Is Kalm family friendly?', "Yes. Families are welcome at Kalm. Please note that our accommodation currently consists of studio-style rooms and villas designed for one or two guests. We don't currently offer family rooms or additional beds."],
  ['Can I host a retreat at Kalm?', 'Yes. Kalm is designed to host boutique retreats across movement, wellness, surf, creative and corporate experiences.'],
  ['Do I need a visa to host a retreat at Kalm Lembongan?', "If you're travelling from overseas to organise or lead a retreat in Indonesia, you may require a specific visa or immigration permission depending on your activities. Retreat organisers are responsible for obtaining the appropriate visa and ensuring compliance with Indonesian immigration regulations. We recommend consulting a licensed visa agent or immigration professional before making arrangements. Kalm Lembongan provides the venue, accommodation and supporting facilities but does not arrange visas or immigration permissions for retreat organisers."],
  ['Are pets allowed?', 'No. Pets are not permitted at Kalm Lembongan.'],
  ['Can weather or local events affect boat transfers?', "Yes. As an island destination, travel to and from Nusa Lembongan is dependent on sea conditions and local regulations. Fast boat services may be delayed or suspended during periods of rough weather or significant cultural events, including Nyepi Laut and Nyepi. If your travel plans are affected, we'll work closely with you and our transport partners to assist wherever possible."],
  ['What is your cancellation policy?', 'Cancellation terms vary depending on your booking. Please refer to your booking confirmation or our Terms & Conditions for full details.'],
];

export const retreatForm = {
  types: ['Yoga & Pilates', 'Surf', 'Dive', 'Swim', 'Wellness', 'Corporate', 'Creative', 'Other'],
  lengths: ['3-5 nights', '6-8 nights', 'Other/Unsure'],
  services: [
    'Accommodation', 'Group dining & catering', 'Movement shala', 'Recovery Pavilion', 'Spa treatments', 'Private charters',
    'Surf/Dive/Snorkel Guiding', 'Island tours & experiences', 'Airport, land & boat transfers', 'Photography / content creation', "I'm not sure yet",
  ],
  involvement: ['Venue only', 'Help coordinating selected services', "We'd like Kalm to help organise the entire retreat"],
};
