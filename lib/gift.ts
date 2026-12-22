export type Memory =
  | {
      type: "photo";
      src: string;
      caption: string;
      featured?: boolean;
    }
  | {
      type: "video";
      src: string;
      poster: string;
      caption: string;
    };

export const gift = {
  herName: "Hajar",
  fromName: "Hamza",
  age: 24,
  introEyebrow: "Chapter 24",
  introTitle: "For you",
  introHint: "Tap the gift to open it",
  cakeTitle: "Happy Birthday",
  cakeHint: "Make a wish, then blow out the candles",
  blowLabel: "Blow the candles",
  wishMade: "Your wish is on its way",
  memoriesTitle: "Hajar, in frames",
  memoriesSubtitle: "A few of my favorite ways you exist in the world",
  cinemaTitle: "Little films",
  letterTitle: "A letter for you",
  letterPhoto: "/memories/hajar-letter.jpg",
  letterPhotoCaption: "You and me",
  letterPoem: [
    "Some people come into a year and change the whole feeling of it.",
    "You did that for me.",
  ],
  letterBody: [
    "Happy 24th birthday, sweetheart.",
    "You are the best thing that happened to me in 2026. I am happy I know you, and I am happy I have feelings for such a good girl. I will never take that for granted.",
    "I like you so much. I like your smile, your heart, and the way being around you makes me feel calm.",
    "I hope we can make more memories together. More laughs, more quiet nights, more little moments that are just ours.",
    "Thank you for being you, sweetheart. I am so happy I found you.",
  ],
  letterSignoff: "With all my heart,",
  songSources: [
    { src: "/music/our-song.mp3", type: "audio/mpeg" },
    { src: "/music/our-song.m4a", type: "audio/mp4" },
    { src: "/music/our-song.wav", type: "audio/wav" },
  ],
  photos: [
    {
      type: "photo",
      src: "/memories/hajar-01.jpg",
      caption: "That look I never get tired of",
      featured: true,
    },
    {
      type: "photo",
      src: "/memories/hajar-02.jpg",
      caption: "Even shy, you undo me",
    },
    {
      type: "photo",
      src: "/memories/hajar-03.jpg",
      caption: "Soft light, softer smile",
    },
  ] satisfies Memory[],
  videos: [
    {
      type: "video",
      src: "/memories/hajar-video-01.mp4",
      poster: "/memories/hajar-video-01.jpg",
      caption: "A quiet night, just us",
    },
    {
      type: "video",
      src: "/memories/hajar-video-02.mp4",
      poster: "/memories/hajar-video-02.jpg",
      caption: "The laugh you try to hide",
    },
    {
      type: "video",
      src: "/memories/hajar-video-03.mp4",
      poster: "/memories/hajar-video-03.jpg",
      caption: "A little film of you",
    },
  ] satisfies Memory[],
};
