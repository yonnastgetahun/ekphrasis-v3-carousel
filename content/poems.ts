export interface PoemArtworkPair {
  id: number;
  artistName: string;
  artworkTitle: string;
  galleryName: string;
  galleryShort?: string;
  imagePath: string;
  poemLines: string[];
}

export const poems: PoemArtworkPair[] = [
  {
    id: 1,
    artistName: "Fabrice Monterio",
    artworkTitle: "Ngor #3",
    galleryName: "M.I.A Gallery",
    imagePath: "/images/01_Fabrice_Monterio_Ngor_3.png",
    poemLines: [
      "Begin with a clap, a cheer.",
      "The paradise unseen still before us",
      "unkempt sun in our withered eyes.",
    ],
  },
  {
    id: 2,
    artistName: "Lynnette Yiadom-Boakye",
    artworkTitle: "Trapsprung",
    galleryName: "Seattle Art Museum",
    galleryShort: "SAM",
    imagePath: "/images/02_Lynnette_Yiadom-Boakye_Trapsprung.png",
    poemLines: [
      "A flurry of insurrection,",
      "the wild mess.",
      "We, the usual suspects,",
      "",
      "proclaim our beauty.",
      "And make the definite request",
      "for the poignant misery.",
    ],
  },
  {
    id: 3,
    artistName: "Robert Delaunay",
    artworkTitle: "Rhythm No. 2",
    galleryName: "Seattle Art Museum",
    galleryShort: "SAM",
    imagePath: "/images/03_Robert_Delaunay_Rhythm_No_2.png",
    poemLines: [
      "Have I housed",
      "all the necessary distortions?",
      "",
      "The centigrade of the 8th star",
      "And you reach down to spare",
      "",
      "a spoon of honey.",
    ],
  },
  {
    id: 4,
    artistName: "Max Ernst",
    artworkTitle: "Spring, The Redeemer and the Redeemed",
    galleryName: "Seattle Art Museum",
    galleryShort: "SAM",
    imagePath: "/images/04_Max_Ernst_Spring_Redeemer_Redeemed.png",
    poemLines: [
      "All the particulars of our fantasies",
      "the moon beam across the bow.",
      "Your poisoned tongue and I beg you",
      "",
      "for a kiss.",
      "",
      "Now the chandelier sparkles",
      "as I lay down to dream.",
    ],
  },
  {
    id: 5,
    artistName: "Marc Chagall",
    artworkTitle: "Study for Aleko\u2019s Horse",
    galleryName: "Seattle Art Museum",
    galleryShort: "SAM",
    imagePath: "/images/05_Marc_Chagall_Study_for_Alekos_Horse.png",
    poemLines: [
      "Waiting in the cauldron",
      "sneaking guns & pimps",
      "up the coast line.",
    ],
  },
  {
    id: 6,
    artistName: "Adam Sorenson",
    artworkTitle: "Corkscrew",
    galleryName: "James Harris Gallery",
    imagePath: "/images/06_Adam_Sorenson_Corkscrew.png",
    poemLines: [
      "The internal workings,",
      "you are bewildered",
      "but by your invisibility.",
    ],
  },
  {
    id: 7,
    artistName: "Brandon Lattau",
    artworkTitle: "Random composition 7-74",
    galleryName: "James Harris Gallery",
    imagePath: "/images/07_Brandon_Lattau_Random_composition_7-74.png",
    poemLines: [
      "The enthroned, the beguiled",
      "the entertained, the yielding",
      "The scholarly, the ill tempered",
      "",
      "The misunderstood stranded by the marina,",
      "",
      "You begin to forget.",
    ],
  },
  {
    id: 8,
    artistName: "John Buck",
    artworkTitle: "Arch of Constantine",
    galleryName: "Greg Kucera Gallery",
    imagePath: "/images/08_John_Buck_Arch_of_Constantine.png",
    poemLines: [
      "To dust away the spectacle,",
      "to get at the heart of the pain,",
      "and the anomaly to discredit it.",
    ],
  },
  {
    id: 9,
    artistName: "Ross Palmer Beecher",
    artworkTitle: "Peanuts Quilt",
    galleryName: "Greg Kucera Gallery",
    imagePath: "/images/09_Ross_Palmer_Beecher_Peanuts_Quilt.png",
    poemLines: [
      "Open sea warfare!",
      "So far to go",
      "",
      "and I have no change",
      "for the fair.",
    ],
  },
  {
    id: 10,
    artistName: "Norman Lundin",
    artworkTitle: "Tornado Weather",
    galleryName: "Greg Kucera Gallery",
    imagePath: "/images/10_Norman_Lundin_Tornado_Weather.png",
    poemLines: [
      "The widow and her flair",
      "the staircases give way.",
      "",
      "Quite, withdrawn & ghostly.",
      "Children in their amplitude.",
      "",
      "All the ways you pester the will.",
      "",
      "True you will never love again,",
      "",
      "you will never lean on the afternoon,",
      "the long joggs will not suffice.",
      "",
      "The chimneys will not beguile you.",
    ],
  },
  {
    id: 11,
    artistName: "Cris Bruch",
    artworkTitle: "Blind",
    galleryName: "Greg Kucera Gallery",
    imagePath: "/images/11_Cris_Bruch_Blind.png",
    poemLines: [
      "You no longer have to follow",
      "the logic of your death,",
      "or the order of your praise.",
    ],
  },
  {
    id: 12,
    artistName: "Samantha Scherer",
    artworkTitle: "From the Floorplains series",
    galleryName: "G. Gibson Gallery",
    imagePath: "/images/12_Samantha_Scherer_From_the_Floorplains.png",
    poemLines: [
      "All your predilections will remain.",
    ],
  },
];

export const galleryOrder = [
  "M.I.A Gallery",
  "Seattle Art Museum",
  "James Harris Gallery",
  "Greg Kucera Gallery",
  "G. Gibson Gallery",
];

export const metadata = {
  title: "To Follow the Logic of Your Death",
  subtitle: "Art Walk Verse 2",
  author: "Yonnas Getahun",
  publication: "The Monarch Review",
  date: "July 6, 2014",
  location: "Seattle",
  bio: "Yonnas Getahun is a poet, curator and lover of art.",
  epigraph: {
    text: "The answer isn\u2019t poetry, but rather language",
    attribution: "Richard Kenney",
  },
};
