import type { StaticImageData } from "next/image";
import hope from "@/images/hope.webp";
import hopeFace from "@/images/hope-face.webp";
import hopeEyes from "@/images/hope-eyes.webp";
import hopeCan from "@/images/hope-can.webp";
import hopeTulips from "@/images/hope-tulips.webp";
import within from "@/images/within.webp";
import withinFace from "@/images/within-face.webp";
import withinTulips from "@/images/within-tulips.webp";
import rest from "@/images/rest.webp";
import restFace from "@/images/rest-face.webp";
import restHand from "@/images/rest-hand.webp";
import mask from "@/images/mask.webp";

export const site = {
  name: "Adenike Adeshina",
  description:
    "The paintings of Adenike Adeshina: the Light Series, The Weight of Rest and portraiture. Figures, flowers and the history carried between them.",
  instagram: {
    handle: "@adenike_adeshina_",
    url: "https://www.instagram.com/adenike_adeshina_/",
    message: "https://ig.me/m/adenike_adeshina_",
  },
};

export type View = { image: StaticImageData; alt: string; caption: string };

export type Work = {
  id: string;
  title: string;
  series?: string;
  /** Only facts the artist has stated. Leave a field out until it is confirmed. */
  medium?: string;
  size?: string;
  year?: string;
  room: "rose" | "yolk" | "night" | "verdigris";
  /** The artist's own words, from the caption posted with the work. */
  pull?: string;
  note: string[];
  /** The first view is the whole painting; the rest are close-ups. */
  views: View[];
};

export const works: Work[] = [
  {
    id: "hope-for-light",
    title: "Hope for Light",
    series: "Light Series I",
    medium: "Acrylic on canvas",
    size: "3 × 4 ft",
    year: "2025",
    room: "rose",
    pull: "As the flower grows they glow.",
    note: [
      "My work is inspired by the theme ‘light’, it is about people’s personal and social experience. A lot of people are going through a lot, and most people hid themselves but at a point in time, some of them stood up for themselves and stepped out into the light.",
      "There are some people in the background watering the flower, so as the flower grows they glow. They would never have been helped if they didn’t pursue their light.",
    ],
    views: [
      { image: hope, caption: "Hope for Light", alt: "Painting of a woman in profile wearing a full yellow dress, eyes closed and face lifted, standing before an arched window onto the sea. Tulips grow at her feet and faint faces on the pink wall tip a watering can over them." },
      { image: hopeFace, caption: "The face, lifted", alt: "Close-up of the woman’s face in short strokes of red, orange and plum against a pale sky." },
      { image: hopeEyes, caption: "Watchers in the wall", alt: "Close-up of two abstract faces with large eyes, drawn in mauve line on the pink wall." },
      { image: hopeCan, caption: "The watering can", alt: "Close-up of a translucent watering can pouring into an orange tulip." },
      { image: hopeTulips, caption: "Tulips on yellow", alt: "Close-up of pink and orange tulips against the folds of the yellow dress." },
    ],
  },
  {
    id: "the-light-within",
    title: "The Light Within",
    series: "Light Series II",
    medium: "Acrylic on canvas",
    size: "90 × 120 cm (36 × 48 in)",
    year: "2025",
    room: "yolk",
    pull: "Stepping up by and for oneself when there’s no one around.",
    note: [
      "My work beautifully captures the idea that embracing one’s true self and stepping into the light can lead to personal growth and empowerment.",
      "The plant suggests that pursuing one’s inner light allows individuals to flourish and bloom (just like the flower), even without external validation.",
    ],
    views: [
      { image: within, caption: "The Light Within", alt: "Painting of a woman with cropped hair in a full violet dress, face lifted in profile, before an arched window onto the sea in a yellow room. Tulips rise at the left." },
      { image: withinFace, caption: "Skin, stroke by stroke", alt: "Close-up of the woman’s lifted face and neck, built from interlocking strokes of orange, mauve and deep brown." },
      { image: withinTulips, caption: "Tulips on violet", alt: "Close-up of lilac and orange tulips on dark green stems against the violet dress." },
    ],
  },
  {
    id: "the-weight-of-rest",
    title: "The Weight of Rest",
    medium: "Oil on linen",
    size: "36 × 24 in",
    year: "2025",
    room: "night",
    pull: "The body may lie still, but the mind carries everything.",
    note: [
      "The Weight of Rest represents the people who were once imprisoned within the walls of what is now Freedom Park. The woman lying down symbolizes the imprisoned people who longed for rest, for peace, and freedom from the stress, pain, and conditions they lived through.",
      "She wears bright yellow clothes because they still carried life and hope within them, even in difficult times. Flowers bloom around her, showing that despite everything, their hope was alive.",
    ],
    views: [
      { image: rest, caption: "The Weight of Rest", alt: "Painting of a woman in flowing yellow cloth asleep on her side, her head on a straw-coloured bag and a teal bundle, with tulips in the foreground and a dark barred wall behind." },
      { image: restFace, caption: "The sleeper", alt: "Close-up of the sleeping woman’s face in thick ridges of red, orange and violet paint." },
      { image: restHand, caption: "Hand, cloth, paper bag", alt: "Close-up of a hand in heavy impasto beside teal cloth and the looping strokes of the paper bag." },
    ],
  },
  {
    id: "portrait-with-mask",
    // TODO(artist): the Drive folder has no title, medium, size or year for this work.
    title: "Untitled portrait",
    room: "verdigris",
    note: [
      "A woman in red, wearing strands of coral-coloured beads, holds a carved mask against her body and looks past the edge of the frame.",
    ],
    views: [
      { image: mask, caption: "Untitled portrait", alt: "Painting of a woman in red cloth with a beaded headband, necklaces and bracelets, holding a carved mask with a braided border against a clouded green background." },
    ],
  },
];
