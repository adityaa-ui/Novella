export interface Principle {
  roman: string;
  index: string;
  title: string;
  summary: string;
  note: string;
  discipline: string;
  image: string;
  imageAlt: string;
  plateCaption: string;
}

export interface Patron {
  name: string;
  affiliation: string;
  context: string;
}

export interface Chronicle {
  id: string;
  index: string;
  title: string;
  destination: string;
  property: string;
  season: string;
  category: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  paragraphs: string[];
  archivalNote: string;
  craftSpecs: {
    label: string;
    value: string;
  }[];
}

export interface Custodian {
  name: string;
  fullName: string;
  role: string;
  title: string;
  philosophy: string;
}

export const PRINCIPLES: Principle[] = [
  {
    roman: "I",
    index: "01",
    title: "Observe",
    summary:
      "Seeing beyond what is visible. Reading quiet human moments before they unfold.",
    note: "Before a lens is raised, we study the room—its cadence, its silences, and the unspoken weight between generations.",
    discipline: "Perception & Presence",
    image: "/images/principle-observe.jpg",
    imageAlt:
      "Grandmother's hands adjusting heirloom gold bangles and raw ivory silk in soft morning light",
    plateCaption: "Plate I — Heirloom Rituals, Morning Light",
  },
  {
    roman: "II",
    index: "02",
    title: "Visualise",
    summary:
      "Finding the narrative before it reveals itself—mapping light, space, and emotion.",
    note: "Architecture, natural light, and textile are treated as active collaborators, composed with the patience of cinema.",
    discipline: "Architectural Framing",
    image: "/images/principle-visualise.jpg",
    imageAlt:
      "Symmetrical carved sandstone colonnade and reflecting pool at twilight in Rajasthan",
    plateCaption: "Plate II — Sandstone Colonnade at Dusk",
  },
  {
    roman: "III",
    index: "03",
    title: "Create",
    summary:
      "Less noise. More intention. Composed with documentary honesty and zero intrusion.",
    note: "We never stage a moment that was not already yours. Our presence remains discreet, measured, and unhurried.",
    discipline: "Restraint in Execution",
    image: "/images/principle-create.jpg",
    imageAlt:
      "Couple sharing an unguarded quiet laugh at an intimate candlelit outdoor dinner",
    plateCaption: "Plate III — Long Table, Candlelight",
  },
  {
    roman: "IV",
    index: "04",
    title: "Preserve",
    summary:
      "For generations yet to ask the story. Archival cinema built to outlive trends.",
    note: "Every frame is graded and archived for permanence—crafted to feel as timeless fifty years from now as it does tonight.",
    discipline: "Archival Permanence",
    image: "/images/principle-preserve.jpg",
    imageAlt:
      "Handbound raw ivory linen archival monograph and cotton-rag prints on travertine stone",
    plateCaption: "Plate IV — Linen Monograph & Rag Folio",
  },
];

export const PATRONS: Patron[] = [
  {
    name: "Arjun Singh Oberoi",
    affiliation: "Chairman, The Oberoi Group",
    context: "Hospitality & Heritage",
  },
  {
    name: "Peyush Bansal",
    affiliation: "Co-Founder, Lenskart",
    context: "Enterprise & Design",
  },
  {
    name: "Dilip Kapur",
    affiliation: "Founder & President, Hidesign",
    context: "Craft & Materiality",
  },
  {
    name: "Gauahar Khan",
    affiliation: "Actor & Anchor",
    context: "Cinema & Stage",
  },
  {
    name: "Tamanna Wahi Tandon",
    affiliation: "Author & Cultural Voice",
    context: "Literature & Culture",
  },
  {
    name: "Sanjay Arora",
    affiliation: "Former Commissioner, Delhi Police",
    context: "Public Service",
  },
];

export const CHRONICLES: Chronicle[] = [
  {
    id: "suryagarh-jaisalmer",
    index: "PERSPECTIVE I",
    title: "An Intimate Monsoon Union at Suryagarh, Jaisalmer",
    destination: "Jaisalmer, Rajasthan",
    property: "Suryagarh",
    season: "Late Monsoon",
    category: "Fortress Heritage Cinema",
    image: "/images/principle-visualise.jpg",
    imageAlt: "Carved sandstone courtyard and still water at Suryagarh, Jaisalmer",
    excerpt:
      "Rain over the Thar Desert alters both sandstone and silence. Three days of restrained celebration documented inside yellow-limestone courtyards.",
    paragraphs: [
      "When monsoon clouds gather above the Thar, Suryagarh sheds its desert glare and takes on the tone of weathered parchment. Across three unhurried days, two families converged in private courtyards where the only accompaniment to the ceremony was distant thunder and classical sarangi.",
      "Rather than imposing artificial lighting onto ancient jharokhas, Novella worked exclusively with twilight reflection and courtyard lanterns. The resulting visual record honours the architecture as much as the union—quiet, tactile, and deeply personal.",
      "Every frame was approached as an heirloom study: the pause before a grandfather’s blessing, the stillness of rain-washed stone at dawn, and the unscripted warmth of an intimate gathering far removed from spectacle.",
    ],
    archivalNote:
      "Commissioned as a dual-format archival monograph and 24-minute bespoke cinema feature.",
    craftSpecs: [
      { label: "Location", value: "Suryagarh, Jaisalmer" },
      { label: "Format", value: "Medium Format Stills & Anamorphic Cinema" },
      { label: "Discretion", value: "Private Family Archive" },
    ],
  },
  {
    id: "new-delhi-estate",
    index: "PERSPECTIVE II",
    title: "Private Estate Heritage Celebration in New Delhi",
    destination: "New Delhi, India",
    property: "Private Lutyens & Farmstead Estate",
    season: "Winter Twilight",
    category: "Editorial Documentary",
    image: "/images/principle-observe.jpg",
    imageAlt: "Heirloom rituals and raw silk textiles in a New Delhi private residence",
    excerpt:
      "An heirloom family residence transformed into a study of winter mist, heirloom textiles, and generational continuity.",
    paragraphs: [
      "Hosted within a private family estate in New Delhi, this celebration carried the rare intimacy of a home that has witnessed four generations. Winter mist settled across the lawns before dusk, softening every silhouette into painterly restraint.",
      "With no commercial venue constraints, the pace belonged entirely to the family. Kush Chauhan and the senior editorial unit spent the morning observing quiet rituals inside the main residence—handwritten notes, heirloom jewellery laid on linen, and unhurried conversations.",
      "Our mandate was clear: preserve the dignity of the household without a single intrusive cue. The cinema unfolds through ambient sound, natural winter light, and unguarded human presence.",
    ],
    archivalNote:
      "Preserved in linen-bound archival prints alongside a director’s cut scored for private screening.",
    craftSpecs: [
      { label: "Location", value: "New Delhi Private Estate" },
      { label: "Format", value: "Archival Monochrome & Natural Light Colour" },
      { label: "Discretion", value: "Invitation-Only Commission" },
    ],
  },
  {
    id: "oberoi-udaivilas",
    index: "PERSPECTIVE III",
    title: "A Quiet Autumn Gathering at The Oberoi Udaivilas",
    destination: "Udaipur, Rajasthan",
    property: "The Oberoi Udaivilas",
    season: "Autumn",
    category: "Destination Cinema & Portraiture",
    image: "/images/hero-atelier.jpg",
    imageAlt: "Quiet autumn morning beneath limestone arches in Udaipur",
    excerpt:
      "Across Lake Pichola at first light, stillness becomes the defining luxury—captured with architectural precision and emotional restraint.",
    paragraphs: [
      "Udaipur is often photographed for its grandeur; rarely is it observed for its stillness. Overlooking Lake Pichola in crisp autumn air, this gathering was intentionally small, designed around long-table dinners and unhurried mornings.",
      "Novella’s visual direction leaned into reflection—water against sandstone domes, muted gold at dawn, and portraits composed with the quiet authority of classic European editorial portraiture.",
      "By declining volume and focusing solely on emotional resonance, the final archive reads less like an event record and more like a family’s private cinema.",
    ],
    archivalNote:
      "Delivered as an archival digital vault and museum-grade cotton rag print folio.",
    craftSpecs: [
      { label: "Location", value: "The Oberoi Udaivilas, Udaipur" },
      { label: "Format", value: "Editorial Portraiture & 4K Cinema" },
      { label: "Discretion", value: "Zero Social Media Release" },
    ],
  },
];

export const CUSTODIANS: Custodian[] = [
  {
    name: "Kush",
    fullName: "Kush Chauhan",
    role: "Director",
    title: "Custodian of the Brand",
    philosophy:
      "Sets the creative standard, visual restraint, and archival direction for every commission Novella accepts.",
  },
  {
    name: "Divyanka",
    fullName: "Divyanka",
    role: "Head of Relations",
    title: "Custodian of Experience",
    philosophy:
      "Guides every family and appointed planner from initial discernment through private delivery with quiet precision.",
  },
  {
    name: "Deepak",
    fullName: "Deepak",
    role: "Head of Operations",
    title: "Custodian of Operations",
    philosophy:
      "Architects logistics, multi-destination production, and on-ground discretion across India and international estates.",
  },
];
