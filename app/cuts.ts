export type Cut = { file: string; name: string; alt: string };

export const cuts: readonly Cut[] = [
  { file: "curls", name: "Curls", alt: "Curls with tapered sides" },
  { file: "fringe", name: "Textured fringe", alt: "Textured fringe and taper" },
  { file: "buzz", name: "Buzz cut", alt: "Close buzz cut" },
  {
    file: "flow",
    name: "Swept back",
    alt: "Longer hair with a tapered neckline",
  },
  { file: "part", name: "Side part", alt: "Side part with a fade" },
  { file: "crop", name: "Straight fringe", alt: "Straight fringe with a fade" },
  { file: "wave", name: "Wavy top", alt: "Wavy top with a clean side part" },
  { file: "blend", name: "Blended fade", alt: "Close-up of a blended fade" },
  { file: "texture", name: "Curly top", alt: "Textured top with short sides" },
  { file: "taper", name: "Short crop", alt: "Short textured crop" },
  { file: "back", name: "Taper", alt: "Taper viewed from behind" },
  { file: "short", name: "Short fade", alt: "Short cut with faded sides" },
];

export const photo = (file: string) => `/cuts/${file}.webp`;
