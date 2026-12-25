import type { WeddingData } from "@/types/wedding";

const RESIDENCE_URL = "https://maps.app.goo.gl/fT7tCFsaRiAz6d6X9?g_st=ic";
const ROYAL_CASTLE_URL =
  "https://www.google.com/search?client=safari&hs=3fZW&sca_esv=376b4a9ab72b7ba1&hl=en-in&sxsrf=AKL5yDhW4Ogj7UEFPz69m1qxCqGYI4MdlQ%3A1798110377482&kgmid=%2Fg%2F11k4y9n4qn&q=Royal%20Castle&shem=dlvs1%2Cepsd1%2Cltae%2Crimspwouoe&shndl=30&source=sh%2Fx%2Floc%2Funi%2Fm1%2F3&kgs=00b00fc83c5ba0db";

export const WEDDING_DATA: WeddingData = {
  id: "wed-naina-abhimanyu",
  slug: "naina-abhimanyu",
  templateId: "template-2",
  status: "published",
  groomName: "Naina Jaswal",
  brideName: "Abhimanyu Thakur",
  groomParents: "D/o Smt. Madhu Bala & Sh. Rashpal Singh",
  brideParents: "S/o Smt. Monica Thakur & Sh. Vinod Thakur",
  weddingDate: "2027-01-20T10:00:00+05:30",
  weddingDateDisplay: "20th January onwards",
  weddingDayDisplay: "20th to 26th January 2027",
  weddingTimeDisplay: "",
  ceremonyTitle: "Wedding Invitation",
  invocationTitle: "॥ श्री गणेशाय नमः ॥",
  invocationShloka:
    "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  introEyebrow: "With the heavenly blessings of",
  heavenlyBlessings:
    "Late Smt. Jagdish Devi &\nLate Sh. Kartar Chand (Grandparents)",
  introMessage:
    "We warmly invite you to join us in celebrating this\njoyous occasion with love and blessings\nof our entire family.",
  storyTitle: "Our Story",
  storyParagraphs: [
    "We joyfully invite you to be part of the wedding celebrations of our beloved daughter Naina Jaswal & Abhimanyu Thakur.",
  ],
  familyBlessings: [
    {
      groupLabel: "Grand Parents",
      members:
        "Late Smt. Jagdish Devi (Grand Mother)\nLate Sh. Kartar Chand (Grand Father)",
    },
    {
      groupLabel: "Parents",
      members: "Smt. Madhu Bala (Mother)\nSh. Rashpal Singh (Father)",
    },
    {
      groupLabel: "Sibling",
      members: "Nitish Jaswal (Brother)",
    },
    {
      groupLabel: "With Warm Regards",
      members: "Jaswal Family",
    },
    {
      groupLabel: "Contact No.",
      members: "8627022840\n9857035244",
    },
  ],
  heroPhotoUrl: "",
  couplePhotos: [],
  galleryPhotos: [],
  events: [
    {
      id: "ev-na-1",
      name: "Shubh Aarambh – Sh. Ramayan Ji Path",
      dateLabel: "20th January 2027 | The Celebrations Begin",
      timeLabel: "10:00 AM",
      venue: "At Residence",
      address: "Una, Himachal Pradesh",
      description: "“A sacred and graceful beginning to wedding celebrations”",
      mapUrl: RESIDENCE_URL,
    },
    {
      id: "ev-na-2",
      name: "Bhakti Samaroh – Bhog, Kirtan & Lunch",
      dateLabel: "21st January 2027 | Devotion & Blessings",
      timeLabel: "10:00 AM",
      venue: "At Residence",
      address: "Una, Himachal Pradesh",
      description:
        "“An auspicious gathering of devotion, divine blessings and the eternal grace of Shree Ram”",
      mapUrl: RESIDENCE_URL,
    },
    {
      id: "ev-na-3",
      name: "Golden Glow – The Haldi Celebration",
      dateLabel: "23rd January 2027 | Haldi & Mehndi",
      timeLabel: "10:00 AM",
      venue: "At Residence",
      address: "Una, Himachal Pradesh",
      description: "Dress Code – Yellow · “A little Haldi, a lot of happiness”",
      mapUrl: RESIDENCE_URL,
    },
    {
      id: "ev-na-4",
      name: "Hues of Heena – Lunch & Mehndi Celebration",
      dateLabel: "23rd January 2027 | Haldi & Mehndi",
      timeLabel: "3:00 PM",
      venue: "At Residence",
      address: "Una, Himachal Pradesh",
      description:
        "Dress Code – Green · “Painted in colours of love, tradition & happiness”",
      mapUrl: RESIDENCE_URL,
    },
    {
      id: "ev-na-5",
      name: "Dham-e-Dawat – Himachali Zaika",
      dateLabel: "24th January 2027 | Dham, Saant & Sangeet",
      timeLabel: "1:00 PM",
      venue: "At Residence",
      address: "Una, Himachal Pradesh",
      description: "“An afternoon of traditional flavours and togetherness”",
      mapUrl: RESIDENCE_URL,
    },
    {
      id: "ev-na-6",
      name: "Mangalmay Saant",
      dateLabel: "24th January 2027 | Dham, Saant & Sangeet",
      timeLabel: "5:00 PM",
      venue: "At Residence",
      address: "Una, Himachal Pradesh",
      description: "“An auspicious celebration of tradition & blessings”",
      mapUrl: RESIDENCE_URL,
    },
    {
      id: "ev-na-7",
      name: "Dance & Dhol – Dhamaka Night",
      dateLabel: "24th January 2027 | Dham, Saant & Sangeet",
      timeLabel: "7:00 PM onwards",
      venue: "At Residence",
      address: "Una, Himachal Pradesh",
      description:
        "“An electrifying night of music, dance & good food. Dance like nobody is watching.”",
      mapUrl: RESIDENCE_URL,
    },
    {
      id: "ev-na-8",
      name: "Padharo Sa – The Grand Baraat",
      dateLabel: "25th January 2027 | The Wedding",
      timeLabel: "7:00 PM",
      venue: "Royal Castle",
      address: "Una, Himachal Pradesh",
      description:
        "“A heartwarming welcome to the groom and his family as two families unite. Let the drum roll, music play & celebration begin.”",
      mapUrl: ROYAL_CASTLE_URL,
    },
    {
      id: "ev-na-9",
      name: "Vidaai Ki Bela",
      dateLabel: "26th January 2027 | The Farewell",
      timeLabel: "7:00 AM",
      venue: "At Residence",
      address: "Una, Himachal Pradesh",
      description:
        "“A journey of love, tears & blessings. One home filled with memories, another waiting with dreams.”",
      mapUrl: RESIDENCE_URL,
    },
  ],
  venueName: "At Residence",
  venueAddress: "Una, Himachal Pradesh",
  venueCity: "Una",
  venueState: "Himachal Pradesh",
  googleMapsUrl: RESIDENCE_URL,
  venueEmbedQuery: "Una, Himachal Pradesh",
  venues: [
    {
      name: "At Residence",
      address: "Una, Himachal Pradesh",
      mapUrl: RESIDENCE_URL,
    },
    {
      name: "Royal Castle",
      address: "Una, Himachal Pradesh",
      mapUrl: ROYAL_CASTLE_URL,
    },
  ],
  showRsvp: true,
  footerSignoff: "Jaswal family.",
  journeyFromCity: "Una",
  journeyFromCode: "UNA",
  journeyToCity: "Hoshiarpur",
  journeyToCode: "HSP",
  rsvpPhone: "+91 8627022840",
  rsvpNote: "Let us know which celebrations you'll be joining",
  footerMessage:
    "We warmly invite you to join us in celebrating this joyous occasion with love and blessings.",
  musicUrl: "/assets/audio/abhimanyu-naina-flute-v2.mp3",
  createdAt: "2026-12-25T09:00:00.000Z",
  updatedAt: "2026-12-25T09:00:00.000Z",
};
