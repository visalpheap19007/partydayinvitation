// ============================================================
//  EDIT EVERYTHING HERE — names, date, venue, text, photos, links
//  Put your own photos in /public/img and update the paths below.
//  Lines marked  ⚠ CHECK  were filled from your printed card – please verify.
// ============================================================

// ⚠ CHECK: taken from the card (Saturday 26 Dec 2026, 5:00 PM). It was 18 Nov 2026 before.
export const WEDDING_DATE = "2026-12-26T17:00:00+07:00";

export const music = {
  src: "/audio/music.mp3", // replace with your own song (mp3) in /public/audio
  volume: 0.55,
};

export const kit = {
  crest: "/kit/elements/crest.svg",
  corner: "/kit/elements/corner.svg",
  divider: "/kit/elements/divider.svg",
  seal: "/kit/elements/wax-seal.svg",
  butterfly: "/kit/elements/butterfly.svg",
  lotus: "/kit/elements/lotus.svg",
  paperCream: "/kit/textures/paper-cream.webp",
  paperOlive: "/kit/textures/paper-olive.webp",
  paperLining: "/kit/textures/paper-lining.webp",
};

export const images = {
  cover: "/img/cover.jpg",
  hero: "/img/hero.jpg",
  words: "/img/words.jpg",
  cozy: "/img/cozy.jpg",
  pond: "/img/pond.jpg",
  venueMap: "/img/venue-map.jpeg",
  venueMapHd: "/img/venue-map.jpeg", 
  gallery: [
    "/img/g1.jpg",
    "/img/g2.jpg",
    "/img/g3.jpg",
    "/img/g4.jpg",
    "/img/g5.jpg",
    "/img/g6.jpg",
    "/img/g7.jpg",
    "/img/g8.jpg",
    "/img/g9.jpg",
    "/img/g10.jpg",
    "/img/g11.jpg",
    "/img/g12.jpg",
    "/img/cozy.jpg",
    "/img/words.jpg",
    "/img/hero.jpg",
  ],
};

export const contacts = {
  telegram: "https://t.me/en_sunsythareak",
  // ⚠ CHECK: this is a phone link. For Messenger use https://m.me/YOUR_USERNAME
  messenger: "tel:+855977682001",
  facebook: "https://www.facebook.com/share/1BoNruVmV4/",
};

// ⚠ CHECK: this link was for the old venue (Battambang). Paste the Google Maps link of the Svay Rieng hall.
export const mapUrl = "https://maps.app.goo.gl/qvHLyukU8W3D3KBV6";  

// English block of the hero (same text in both languages, like the printed card).
// LEFT side of the card = groom (កូនប្រុស), RIGHT side = bride (កូនស្រី).
const heroEnglish = {
  enTitle: ["The Party Day", "Invitation"],
  enLine1: "Cordially request the honor of your presence",
  enLine2: "on the auspicious occasion of the wedding ceremony of our children",
  enGroom: "En Sunsythareak",
  enBride: "Thorn Saravady",
  enDate: "On Saturday 26th December 2026 at 5:00 PM",
  enVenue: "At the Kuch Svay Prey Wedding Hall, Krong Svay Rieng, Svay Rieng Province.",
  enNote: "Please see map · Thank you",
};

export const content = {
  km: {
    langLabel: "ខ្មែរ / EN",
    // ⚠ CHECK: heading as printed on the card
    title: "សិរីសួស្តីពិធីកាត់ចំណងដៃ",
    tapSeal: "ចុចត្រាបើកលិខិតអញ្ជើញ",
    invitePre: "សូមគោរពអញ្ជើញ",
    guestLabel: "ឈ្មោះភ្ញៀវ",
    openBtn: "បើកលិខិតអញ្ជើញ",
    musicOn: "បិទតន្ត្រី",
    musicOff: "បើកតន្ត្រី",
    // km
    mapZoom: "ចុចដើម្បីពង្រីក",
    mapSave: "រក្សាទុកផែនទី",
    mapClose: "បិទ",
    mapPan: "ប្រើម្រាមដៃពីរពង្រីក ឬចុចពីរដង · អូសដើម្បីរំកិល",

    // en
    mapZoom: "Tap to enlarge",
    mapSave: "Save map",
    mapClose: "Close",
    mapPan: "Pinch or double-tap to zoom · drag to move",
    hero: {
      groomParents: [
        { role: "លោក", name: "សុន ម៉ៅ" },
        { role: "អ្នកស្រី", name: "ពៅ ដារី" },
      ],
      brideParents: [
        { role: "លោក", name: "អ៊ុន ប៊ុនថន" },
        { role: "អ្នកស្រី", name: "កើត របៀប" },
      ],
      honor: "មានកិត្តិយសសូមគោរពអញ្ជើញ",
      guests:
        "ឯកឧត្តម លោកឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា និងប្រិយមិត្តអញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យសិរីសួស្តី ជ័យមង្គលក្នុងពិធីកាត់ចំណងដៃ កូនប្រុស-ស្រី របស់យើងខ្ញុំ។",
      groomLabel: "កូនប្រុសនាម",
      brideLabel: "កូនស្រីនាម",
      eventPre: "ពិសារភោជអាហារប្រព្រឹត្តទៅ ថ្ងៃសៅរ៍ ៤រោច ខែមិគសិរ ឆ្នាំមមី អដ្ឋស័ក ព.ស. ២៥៧០",
      ...heroEnglish,
    },
    // groom = LEFT, bride = RIGHT (fixed: these two were swapped before)
    groomName: "អុិន សុនស៊ីថារក្ស",
    brideName: "ថន សារ៉ាវឌី",
    heroAlt: "គូស្វាមីភរិយា",
    invite: "សូមគោរពអញ្ជើញចូលរួមពិធីអាពាហ៍ពិពាហ៍របស់យើងខ្ញុំ",
    // shown in the hero under eventPre
    dateLine: "ត្រូវនឹងថ្ងៃទី២៦ ខែធ្នូ ឆ្នាំ២០២៦ វេលាម៉ោង ៥:០០ នាទីល្ងាច",
    countdownTitle: "រាប់ថយក្រោយ",
    units: ["ថ្ងៃ", "ម៉ោង", "នាទី", "វិនាទី"],
    wordsTitle: "ពាក្យពេចន៍",
    // ⚠ CHECK: Khmer text read from your reference image – please proofread
    wordsBlocks: [
      {
        title: "សេចក្តីថ្លែងអំណរគុណ",
        body: "យើងខ្ញុំសូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះការអញ្ជើញចូលរួម ជាភ្ញៀវកិត្តិយសក្នុងកម្មវិធីរបស់យើងខ្ញុំ ។ សូមគោរពជូនពរដល់ ឯកឧត្តម លោកជំទាវ លោកអ្នកឧកញ៉ា អ្នកឧកញ៉ា លោក លោកស្រី អ្នកនាង កញ្ញា និងភ្ញៀវកិត្តិយសទាំងអស់ សូមប្រកបតែភាពសុខដុមចម្រុងចម្រើននិងសុភមង្គលក្នុងក្រុមគ្រួសារជានិច្ចនិរន្តរ៍ ។",
      },
      {
        title: "លិខិតសូមអភ័យទោស",
        body: "យើងខ្ញុំសូមអភ័យទោសក្នុងករណីពុំបានជូនសំបុត្រអញ្ជើញដោយផ្ទាល់ៗ សូមឯកឧត្តម លោកជំទាវ លោកអ្នកឧកញ៉ា អ្នកឧកញ៉ា លោក លោកស្រី អ្នកនាងកញ្ញា អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយសក្នុងកម្មវិធីរបស់យើងខ្ញុំ ដោយមេត្រីភាព ។",
      },
    ],
    words: [
      "ជាមួយនឹងក្តីរីករាយ និងក្តីស្រលាញ់ យើងខ្ញុំសូមគោរពអញ្ជើញលោក លោកស្រី អ្នកនាង កញ្ញា ចូលរួមជាភ្ញៀវកិត្តិយស ក្នុងពិធីមង្គលការរបស់យើងខ្ញុំ។",
      "វត្តមានរបស់លោកអ្នក គឺជាអំណោយដ៏មានតម្លៃបំផុតសម្រាប់យើងខ្ញុំ។",
    ],
    venueTitle: "ទីកន្លែង និងកាលវិភាគ",
    // ⚠ CHECK spelling of the venue name against the card
    venueName: "សួនទឹកគជ់ស្វាយព្រៃ",
    venueAddress: "ស្ថិតនៅសួនទឹកគជ់ស្វាយព្រៃ ក្រុងស្វាយរៀង ខេត្តស្វាយរៀង ដោយមេត្រីភាព។ សូមអរគុណ!",
    mapLabel: "មើលផែនទី",
    // ⚠ CHECK: the old schedule belonged to the previous event; only the time on your card is kept.
    schedule: [{ time: "០៥:០០ ល្ងាច", label: "ពិសារភោជអាហារ" }],
    galleryTitle: "រូបភាពអនុស្សាវរីយ៍",
    contactTitle: "ទំនាក់ទំនង",
    thanks: "សូមអរគុណ",
    footer: "ដោយក្តីស្រលាញ់",
  },

  en: {
    langLabel: "ខ្មែរ / EN",
    title: "The Party Day Invitation",
    tapSeal: "Tap the seal to open",
    invitePre: "You are warmly invited",
    guestLabel: "Guest name",
    openBtn: "Open invitation",
    musicOn: "Mute music",
    musicOff: "Play music",
    hero: {
      groomParents: [
        { role: "Mr.", name: "Sun Mao" },
        { role: "Mrs.", name: "Pov Dary" },
      ],
      brideParents: [
        { role: "Mr.", name: "Un Bunthen" },
        { role: "Mrs.", name: "Keut Robieb" },
      ],
      honor: "We have the honour to invite",
      guests:
        "Distinguished guests, family and friends, to join us as honoured guests and bless the wedding ceremony of our son and daughter.",
      groomLabel: "Son",
      brideLabel: "Daughter",
      eventPre: "The celebration dinner will take place on",
      ...heroEnglish,
    },
    groomName: "En Sunsythareak",
    brideName: "Thorn Saravady",
    heroAlt: "The couple",
    invite: "You are warmly invited to celebrate our wedding",
    dateLine: "Saturday, 26 December 2026 at 5:00 PM",
    countdownTitle: "Countdown",
    units: ["Days", "Hours", "Minutes", "Seconds"],
    wordsTitle: "Our Words",
    wordsBlocks: [
      {
        title: "Words of Thanks",
        body: "We extend our deepest gratitude for your kind acceptance of our invitation to join us as honoured guests at our event. We respectfully wish Their Excellencies, distinguished ladies and gentlemen, and all our honoured guests lasting harmony, prosperity and happiness within your families.",
      },
      {
        title: "Letter of Apology",
        body: "We sincerely apologise for not having been able to deliver the invitation to you in person. We warmly invite Their Excellencies, distinguished ladies and gentlemen to join us as guests of honour at our event, with friendship and goodwill.",
      },
    ],
    words: [
      "With joy and love in our hearts, we cordially invite you to share in the celebration of our wedding day.",
      "Your presence is the most precious gift we could ask for.",
    ],
    venueTitle: "Venue & Schedule",
    venueName: "Kuch Svay Prey Wedding Hall",
    venueAddress: "Kuch Svay Prey Wedding Hall, Krong Svay Rieng, Svay Rieng Province.",
    mapLabel: "View on map",
    schedule: [{ time: "05:00 PM", label: "Dinner reception" }],
    galleryTitle: "Gallery",
    contactTitle: "Contact",
    thanks: "Thank you",
    footer: "With love",
  },
};