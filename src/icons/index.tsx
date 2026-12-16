// Custom icons in the style of Lucide. The SVG files in this folder contain the
// same icons, just for easier viewing. Keep both in sync!

import { GenIcon, IconTree } from "react-icons";


const lucideIcon = (child: IconTree["child"]) => GenIcon({
  tag: "svg",
  attr: {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  },
  child,
});

export const SeriesIcon = lucideIcon([
  { tag: "path", attr: { d: "M10 4h10a2,2 0 0 1 2,2v4" }, child: [] },
  { tag: "path", attr: { d: "M6 8h10a2,2 0 0 1 2,2v4" }, child: [] },
  { tag: "rect", attr: { width: "12", height: "8", x: "2", y: "12", rx: "2" }, child: [] },
]);

export const PlaylistIcon = lucideIcon([
  { tag: "path", attr: { d: "M3 14v-4a2,2 0 0 1 2,-2h9" }, child: [] },
  { tag: "path", attr: { d: "M18 8v-2a2,2 0 0 0 -2,-2h-8" }, child: [] },
  { tag: "rect", attr: { width: "14", height: "8", x: "7", y: "12", rx: "2" }, child: [] },
]);

export const KeyboardWideIcon = lucideIcon([
  {
    tag: "rect",
    attr: { x: "1", y: "5", width: "22", height: "14", rx: "1", ry: "1" },
    child: [],
  },
  { tag: "path", attr: { d: "M6 9h.001" }, child: [] },
  { tag: "path", attr: { d: "M10 9h.001" }, child: [] },
  { tag: "path", attr: { d: "M14 9h.001" }, child: [] },
  { tag: "path", attr: { d: "M18 9h.001" }, child: [] },
  { tag: "path", attr: { d: "M8 12h.001" }, child: [] },
  { tag: "path", attr: { d: "M12 12h.001" }, child: [] },
  { tag: "path", attr: { d: "M16 12h.001" }, child: [] },
  { tag: "path", attr: { d: "M6 15h12" }, child: [] },
]);

export const TabKeyIcon = lucideIcon([
  { tag: "path", attr: { d: "M2 3v8" }, child: [] },
  { tag: "path", attr: { d: "M6 7h15" }, child: [] },
  { tag: "path", attr: { d: "m9 4 -3 3 3 3" }, child: [] },
  { tag: "path", attr: { d: "M22 13v8" }, child: [] },
  { tag: "path", attr: { d: "M18 17H3" }, child: [] },
  { tag: "path", attr: { d: "m15 20 3-3-3-3" }, child: [] },
]);
