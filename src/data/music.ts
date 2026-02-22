export interface MusicItem {
  title: string;
  artist: string;
  url: string; // External link (Spotify, YouTube, etc.)
}

export interface MusicCategory {
  name: string;
  description: string;
  items: MusicItem[];
}

export const musicCategories: MusicCategory[] = [
  {
    name: "Study Focus",
    description: "Tracks for deep concentration and study sessions.",
    items: [
      {
        title: "Work & Study Lofi Jazz", // TODO: Replace
        artist: "Musictag",
        url: "https://www.youtube.com/watch?v=CfPxlb8-ZQ0",
      },
      {
        title: "Instant Energy Boost ☕️ [upbeat lofi / productivity mix]", // TODO: Replace
        artist: "Chillhop Music",
        url: "https://www.youtube.com/watch?v=LhCXGVW8-CU&list=RDLhCXGVW8-CU&start_radio=1",
      },
      {
        title: "📖 Jazz for Working & Study ☕Psalms | Christian Jazz with Gentle Groove", // TODO: Replace
        artist: "Manna Jazz",
        url: "https://www.youtube.com/watch?v=0Mfyd97Ut6U&list=RD0Mfyd97Ut6U&start_radio=1",
      },
    ],
  },
  {
    name: "Focus Boost",
    description: "Ambient and instrumental music for extended work blocks.",
    items: [
      {
        title: "Productivity Boost 📖 Lofi Study Music for Deep Concentration", // TODO: Replace
        artist: "Lofi Study Room",
        url: "https://www.youtube.com/watch?v=amfWIRasxtI&t=7s",
      },
      {
        title: "4 HOURS STUDY GIRL - Cozy lofi music and rain in background", // TODO: Replace
        artist: "Althea Gianera",
        url: "https://www.youtube.com/watch?v=l-2hOKIrIyI",
      },
    ],
  },
  {
    name: "Chill",
    description: "Relaxed listening for winding down after a long session.",
    items: [
      {
        title: "𝐏𝐥𝐚𝐲𝐥𝐢𝐬𝐭 Tokyo Lo-fi Hiphop ☕️ Chill Beats for Study & Relax", // TODO: Replace
        artist: "LoFi Tokyo",
        url: "https://www.youtube.com/watch?v=Q74YUAxqs00&list=RDQ74YUAxqs00&start_radio=1",
      },
      {
        title: "/𝐧𝐨 𝐦𝐨𝐨𝐧 𝐟𝐮𝐧𝐤 | 80's Tokyo Funky Lofi Playlist 🎧 | Broadcasting Beyond | Relax & Chill & Study", // TODO: Replace
        artist: "/no",
        url: "https://www.youtube.com/watch?v=I7moVx-QhyM",
      },
    ],
  },
];
