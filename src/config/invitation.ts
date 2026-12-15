export interface ScheduleItem {
  timeKh: string;
  titleKh: string;
  descKh: string;
}

export interface WishItem {
  id: string;
  name: string;
  message: string;
  createdAt: string;
  charm?: string;
}

export interface GalleryPhoto {
  src: string;
  captionKh: string;
  captionEn: string;
  shortLabelKh: string;
}

export interface ArrivalGuideItem {
  icon: "parking" | "dress" | "gate";
  titleKh: string;
  descKh: string;
}

export interface BlessingCharm {
  id: string;
  labelKh: string;
}

export interface InvitationConfig {
  subtitleTopKh: string;
  titleKh: string;
  titleEn: string;
  monogram: string;
  year: string;
  hostMaleKh: string;
  hostMaleEn: string;
  hostFemaleKh: string;
  hostFemaleEn: string;
  defaultGuestName: string;
  eventDateIso: string;
  eventEndIso: string;
  eventDateKh: string;
  eventTimeKh: string;
  houseBadgeKh: string;
  blessingVerseLines: [string, string];
  formalProseKh: string;
  schedule: ScheduleItem[];
  arrivalGuide: ArrivalGuideItem[];
  blessingCharms: BlessingCharm[];
  venue: {
    name: string;
    addressKh: string;
    mapEmbedUrl: string;
    mapOpenUrl: string;
    phones: string[];
  };
  khqr: {
    bankName: string;
    accountName: string;
    accountNumber: string;
    noteKh: string;
  };
  presetWishes: string[];
  initialWishes: WishItem[];
  gallery: GalleryPhoto[];
  villaMedia: {
    introVideoUrl: string;
    exteriorImageUrl: string;
    interiorImageUrl: string;
    crossfadeLeadSeconds: number;
  };
}

export const INVITATION_CONFIG: InvitationConfig = {
  subtitleTopKh: "✦ សិរីសួស្តី ជ័យមង្គល ✦",
  titleKh: "ពិធីឡើងគេហដ្ឋានថ្មី",
  titleEn: "Housewarming Ceremony",
  monogram: "SV",
  year: "2027",
  hostMaleKh: "លោក សុខ វិបុល",
  hostMaleEn: "SOK VIBOL",
  hostFemaleKh: "លោកស្រី ចន្ទ សុភា",
  hostFemaleEn: "CHAN SOPHEA",
  defaultGuestName: "ឯកឧត្តម លោកជំទាវ លោក លោកស្រី",
  eventDateIso: "2027-01-24T08:00:00+07:00",
  eventEndIso: "2027-01-24T13:00:00+07:00",
  eventDateKh: "ថ្ងៃអាទិត្យ ទី ២៤ ខែមករា ឆ្នាំ ២០២៧",
  eventTimeKh: "វេលាម៉ោង ០៧:៣០ ព្រឹក ដល់ ០១:០០ ថ្ងៃត្រង់",
  houseBadgeKh: "គេហដ្ឋានលេខ ៨៨ • បុរី ប៉េង ហួត បឹងស្នោរ",
  blessingVerseLines: [
    "« ផ្ទះថ្មីសិរីមង្គល ត្រជាក់ត្រជំដូចទឹកអម្រឹត",
    "ពោរពេញដោយសុភមង្គល និងសំណាងល្អជារៀងរហូត »",
  ],
  formalProseKh:
    "យើងខ្ញុំទាំងពីរនាក់ មានកិត្តិយសសូមគោរពអញ្ជើញ ឯកឧត្តម លោកជំទាវ អ្នកឧកញ៉ា លោក លោកស្រី អ្នកនាងកញ្ញា និងមិត្តភក្តិជិតឆ្ងាយទាំងអស់ ចូលរួមជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យ សិរីមង្គល វិបុលសុខមហាប្រសើរ ក្នុងពិធីឡើងគេហដ្ឋានថ្មីរបស់គ្រួសារយើងខ្ញុំ និងពិសាភោជនាហារថ្ងៃត្រង់ដោយមេត្រីភាព។",
  schedule: [
    {
      timeKh: "ម៉ោង ០៧:៣០ ព្រឹក",
      titleKh: "ជួបជុំភ្ញៀវកិត្តិយស",
      descKh: "ទទួលស្វាគមន៍ភ្ញៀវកិត្តិយស និងបងប្អូនញាតិមិត្តជិតឆ្ងាយ ប្រកបដោយភាពកក់ក្តៅ។",
    },
    {
      timeKh: "ម៉ោង ០៨:៣០ ព្រឹក",
      titleKh: "ពិធីនមស្សការ និងព្រះសង្ឃចម្រើនព្រះបរិត្ត",
      descKh: "និមន្តព្រះសង្ឃសូត្រមន្តចម្រើនព្រះបរិត្ត ប្រោះព្រំទឹកមន្ត និងប្រសិទ្ធពរជ័យសិរីមង្គលដល់គេហដ្ឋានថ្មី។",
    },
    {
      timeKh: "ម៉ោង ១០:៣០ ព្រឹក",
      titleKh: "ពិធីប្រគេនចង្ហាន់ព្រះសង្ឃ",
      descKh: "វេរភត្តាហារប្រគេនព្រះសង្ឃ និងបង្សុកូលឧទ្ទិសកុសលផលបុណ្យជូនបុព្វការីជន។",
    },
    {
      timeKh: "ម៉ោង ១១:៣០ ថ្ងៃត្រង់",
      titleKh: "អញ្ជើញភ្ញៀវកិត្តិយសពិសាភោជនាហារ",
      descKh: "រៀបចំទទួលភ្ញៀវកិត្តិយសពិសាភោជនាហារសាមគ្គី និងរីករាយជួបជុំគ្រួសារ។",
    },
  ],
  arrivalGuide: [
    {
      icon: "parking",
      titleKh: "ចំណតរថយន្ត",
      descKh: "មានចំណតខាងមុខផ្ទះ និងតាមផ្លូវក្នុងបុរី",
    },
    {
      icon: "dress",
      titleKh: "សម្លៀកបំពាក់",
      descKh: "សមរម្យ ឬពណ៌ស្រស់ថ្លា",
    },
    {
      icon: "gate",
      titleKh: "ច្រកចូលបុរី",
      descKh: "ជម្រាបសន្តិសុខ៖ ផ្ទះលេខ ៨៨",
    },
  ],
  blessingCharms: [
    { id: "cool", labelKh: "🏡 ត្រជាក់ត្រជំ" },
    { id: "wealth", labelKh: "💰 ហេងៗរកស៊ីមានបាន" },
    { id: "auspicious", labelKh: "🪷 សិរីមង្គល" },
    { id: "health", labelKh: "🌿 សុខភាពល្អ" },
  ],
  venue: {
    name: "គេហដ្ឋានលេខ ៨៨ (គម្រោងដឹផាម)",
    addressKh: "បុរី ប៉េង ហួត បឹងស្នោរ សង្កាត់និរោធ ខណ្ឌច្បារអំពៅ រាជធានីភ្នំពេញ",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3909.327848056607!2d104.9510!3d11.5220!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109572940b65c5d%3A0x604f0a871b2d5b20!2sBorey%20Peng%20Huoth%20Boeung%20Snor!5e0!3m2!1sen!2skh!4v1700000000000!5m2!1sen!2skh",
    mapOpenUrl:
      "https://www.google.com/maps/search/?api=1&query=Borey+Peng+Huoth+Boeung+Snor+Phnom+Penh",
    phones: ["012 345 678", "096 888 9999"],
  },
  khqr: {
    bankName: "ABA Bank / KHQR",
    accountName: "SOK VIBOL & CHAN SOPHEA",
    accountNumber: "000 123 456 (Demo)",
    noteKh: "ស្កេនដើម្បីចូលរួមអបអរសាទរគេហដ្ឋានថ្មី (គំរូ Demo)",
  },
  presetWishes: [
    "🏡 សូមជូនពរគេហដ្ឋានថ្មីត្រជាក់ត្រជំដូចទឹកអម្រឹត",
    "✨ រកស៊ីទទួលទានមានបាន លុយហូរចូលដូចទឹក",
    "🌿 គ្រួសារមានសុភមង្គល សុខភាពល្អ និងសំណាងល្អ",
    "🎉 សិរីសួស្តីជ័យមង្គលកើតមានគ្រប់ពេលវេលា",
  ],
  initialWishes: [
    {
      id: "demo-wish-1",
      name: "លោក សំអាត & ភរិយា",
      message: "សូមចូលរួមអបអរសាទរគេហដ្ឋានថ្មី! សូមឱ្យគ្រួសារបងទាំងពីររស់នៅប្រកបដោយភាពត្រជាក់ត្រជំ និងសុភមង្គលជានិច្ច។",
      createdAt: "2026-12-10T09:30:00+07:00",
      charm: "🏡 ត្រជាក់ត្រជំ",
    },
    {
      id: "demo-wish-2",
      name: "កញ្ញា ស្រីនាង",
      message: "ជូនពរគេហដ្ឋានថ្មីពោរពេញដោយសំណាងល្អ ហេងៗ និងជោគជ័យគ្រប់ភារកិច្ច! 🏡✨",
      createdAt: "2026-12-12T14:15:00+07:00",
      charm: "💰 ហេងៗរកស៊ីមានបាន",
    },
    {
      id: "demo-wish-3",
      name: "លោក វណ្ណា (មិត្តភក្តិ)",
      message: "អបអរសាទរផ្ទះថ្មីដ៏ស្រស់ស្អាត! ជួបគ្នាថ្ងៃអាទិត្យណាបង។",
      createdAt: "2026-12-14T18:05:00+07:00",
      charm: "🪷 សិរីមង្គល",
    },
  ],
  gallery: [
    {
      src: "./villa-exterior.jpg",
      captionKh: "ទិដ្ឋភាពខាងក្រៅគេហដ្ឋាន",
      captionEn: "Villa Exterior",
      shortLabelKh: "ខាងក្រៅ",
    },
    {
      src: "./villa-interior.jpg",
      captionKh: "បន្ទប់ទទួលភ្ញៀវដ៏ប្រណីត",
      captionEn: "Grand Living Hall",
      shortLabelKh: "ទទួលភ្ញៀវ",
    },
    {
      src: "./villa-dining.jpg",
      captionKh: "បន្ទប់ពិសាភោជនាហារ",
      captionEn: "Banquet & Dining",
      shortLabelKh: "បន្ទប់អាហារ",
    },
    {
      src: "./villa-garden.jpg",
      captionKh: "សួនច្បារ និងបរិវេណជុំវិញ",
      captionEn: "Courtyard Garden",
      shortLabelKh: "សួនច្បារ",
    },
  ],
  villaMedia: {
    introVideoUrl: "./villa-intro.mp4",
    exteriorImageUrl: "./villa-exterior.jpg",
    interiorImageUrl: "./villa-interior.jpg",
    crossfadeLeadSeconds: 0.75,
  },
};
