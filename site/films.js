/* ============================================================
   YOUR FILMS. This is the only file you need to edit.

   - Order here = order on the site.
   - feature: true gives a film its own full section.
   - bg / ink are the page and text colors, taken from the film.
   - stills go in site/stills/. The first one is the main still.
   - did: what you did. It powers the filter buttons, so only use
     Directing, Camera, Lighting, Editing, Color, VFX, Animation, Producing, Production.
   - role: your credit, as written under the film.
   - focus: which part of the still to keep when it is cropped.
   ============================================================ */
var FILMS = [
  { id: "galatta", youtube: "iy8JND0RfMA", title: "Galatta", by: "XO Collective", kind: "Dance film", year: 2025, feature: true,
    bg: "#E2A12B", ink: "#2B0E02", stills: ["galatta-1", "galatta-2", "galatta-3"], focus: "18% 30%",
    story: "I co-directed and executive produced a dance film with 90+ performers and a crew of 40+. We filmed 104 shots in two days. I also edited the film and designed the sound.",
    line: "90+ performers, 40+ crew, 104 shots in two days.",
    role: "Director, executive producer, editor, sound design", coDirectors: ["Charlie Hooper"],
    did: ["Directing", "Producing", "Editing"] },

  { id: "morning-protector", youtube: "X04HvbSBk3Q", title: "morning protector", by: "jaash", kind: "Music video", year: 2026, feature: true,
    bg: "#3B1A10", ink: "#F6CF9C", stills: ["morning-protector-1", "morning-protector-3", "morning-protector-2"], focus: "72% 25%",
    story: "I co-directed and produced this music video inside a distillery. I led the lighting on set, then edited the performance and graded the color.",
    line: "Shot in a distillery with a crew of 8 to 10.",
    role: "Director, producer, gaffer, editor, colorist", coDirectors: ["Charlie Hooper"],
    did: ["Directing", "Producing", "Lighting", "Editing", "Color"] },

  { id: "from-the-land", youtube: "egGc4yDvuo4", title: "From the Land", by: "ROYAL", kind: "Music video", year: 2024, feature: true,
    bg: "#4320BD", ink: "#93F7AC", stills: ["from-the-land-1", "from-the-land-2", "from-the-land-3"], focus: "62% 25%",
    story: "We filmed classical dance in Dallas, Austin and Houston. I co-directed the shoot and brought the footage together in the edit, including the visual effects and color grade.",
    line: "Classical dance and heavy VFX. Shot in Dallas, Austin and Houston.",
    role: "Director, editor, VFX, color", coDirectors: ["Charlie Hooper"],
    did: ["Directing", "Editing", "VFX", "Color"] },

  { id: "ftw", youtube: "Nwn8wmZ7wBk", title: "F*ck The World", by: "Elijah Myles", kind: "Music video", year: 2026, feature: true,
    bg: "#D8D8D6", ink: "#0A0A0A", stills: ["ftw-1", "ftw-2", "ftw-3"], focus: "20% 30%",
    story: "We filmed during the No Kings protest in Dallas. I co-directed and operated a camera on the ground, then edited the video and handled color and visual effects.",
    line: "Shot at the No Kings protest in Dallas, October 18, 2025.",
    role: "Director, camera, editor, color, VFX", coDirectors: ["Reshma Muvvala", "Rishi Vinukonda", "Charlie Hooper"],
    did: ["Directing", "Camera", "Editing", "Color", "VFX"] },

  { id: "haywire", youtube: "Ow_9AdJdigE", title: "Haywire Pt. 1", by: "NPJX ft. P3TULA", kind: "Music video", year: 2026, feature: true,
    bg: "#7E0A12", ink: "#FFD9CF", stills: ["haywire-1", "haywire-2", "haywire-3"], focus: "56% 25%",
    story: "I co-directed and produced this video in India with a two-person core team and a local crew. I also shot footage, edited the video and graded the color.",
    line: "Shot in India with a core crew of two and a local crew.",
    role: "Director, producer, camera, editor, color", coDirectors: ["Charlie Hooper", "Dharen Karthik"],
    did: ["Directing", "Producing", "Camera", "Editing", "Color"] },

  { id: "live-mv", youtube: "FYh6bEH0kR4", title: "XO Live Music Video", by: "jaash, sticks, Yak!", kind: "Live music video", year: 2026, feature: true,
    bg: "#EDAAA5", ink: "#1F0C0C", stills: ["live-mv-1", "live-mv-2"], focus: "92% 35%",
    story: "I produced this live music video with XO Collective on the streets of New York. Our team switched between three cameras in real time and streamed the performances to YouTube and Instagram.",
    line: "Three artists on the streets of New York. Three cameras, switched live and streamed.",
    role: "Produced with XO Collective", did: ["Producing"] },

  { id: "orange-typhoon", youtube: "K93f-9X0v5U", title: "orange typhoon", by: "jaash", kind: "Music video", year: 2025,
    bg: "#B92A17", ink: "#FFF0DF", stills: ["orange-typhoon-1", "orange-typhoon-2"], focus: "60% 35%",
    role: "Director, producer, mixed media animation, editor", did: ["Directing", "Producing", "Animation", "Editing"] },

  { id: "funds", youtube: "8DSX6fUXFz0", title: "Funds", by: "Kenzo Y2K", kind: "Music video", year: 2026,
    bg: "#E6E3C2", ink: "#7D1616", stills: ["funds-1", "funds-2"], focus: "78% 40%",
    role: "Director, executive producer, editor, color, VFX", did: ["Directing", "Producing", "Editing", "Color", "VFX"] },

  { id: "tunnel-vision", youtube: "OL38Id04YKs", title: "Tunnel Vision", by: "Unit OTN", kind: "Dance film", year: 2026,
    bg: "#CDAA85", ink: "#2A160C", stills: ["tunnel-vision-1", "tunnel-vision-2"], focus: "62% 45%",
    role: "Camera, lighting, editor, color", did: ["Camera", "Lighting", "Editing", "Color"] },

  { id: "yak", youtube: "NxhC82Du5UA", title: "Sun!", by: "Yak!", kind: "Music video", year: 2025,
    bg: "#5B5A17", ink: "#FBE7A1", stills: ["yak-1"], focus: "70% 30%",
    role: "Creative director, director, producer, editor, VFX", did: ["Directing", "Producing", "Editing", "VFX"] },

  { id: "faceshopping", youtube: "w1W90qXouHI", title: "Faceshopping", by: "New World", kind: "Dance film", year: 2026,
    bg: "#062A4F", ink: "#BFE6FF", stills: ["faceshopping-1", "faceshopping-2"], focus: "56% 45%",
    role: "Executive producer, gaffer", did: ["Producing", "Lighting"] },

  { id: "lavender-kisses", youtube: "nWJ-NDz057Y", title: "Lavender Kisses", by: "Shravya Kamaraju", kind: "Music video", year: 2025,
    bg: "#2A1270", ink: "#D9C6FF", stills: ["lavender-kisses-1"], focus: "70% 40%",
    role: "Director, producer, camera, editor, VFX", did: ["Directing", "Producing", "Camera", "Editing", "VFX"] },

  { id: "thrillseeker", youtube: "4QRv7P3pA7c", title: "Thrillseeker", by: "Bassdoctor & Shravya Kamaraju", kind: "Music video", year: 2025,
    bg: "#0D524C", ink: "#FFE08A", stills: ["thrillseeker-1"], focus: "32% 35%",
    role: "Director, producer, camera, editor, VFX, color", did: ["Directing", "Producing", "Camera", "Editing", "VFX", "Color"] },

  { id: "somethin-sped-up", youtube: "rmoYev3yADk", title: "somethin sped up", by: "sticks", kind: "Music video", year: 2024,
    bg: "#2B3A75", ink: "#FFB3D0", stills: ["somethin-sped-up-1"], focus: "30% 20%",
    role: "Director, producer, camera, editor, color", did: ["Directing", "Producing", "Camera", "Editing", "Color"] },

  { id: "oklahoma-drill", youtube: "VBYEvRNQDrY", title: "oklahoma drill", by: "placard & sticks", kind: "Music video", year: 2024,
    bg: "#AFBABE", ink: "#1B2224", stills: ["oklahoma-drill-1"], focus: "92% 40%",
    role: "Director, producer, camera, editor, color", did: ["Directing", "Producing", "Camera", "Editing", "Color"] },

  { id: "dumbo", youtube: "4vaDOqLHPJw", title: "Anamika & Veda / Dumbo", by: "Anamika & Veda", kind: "Dance film", year: 2026,
    bg: "#0F4A38", ink: "#ECE6DC", stills: ["dumbo-1"], focus: "70% 60%",
    role: "Production", did: ["Production"] },

  { id: "arts-india", youtube: "iw7_weJik7g", title: "Highlight reel", by: "Arts India US", kind: "Reel", year: 2026,
    bg: "#EBE6EA", ink: "#9A111D", stills: ["arts-india-1"], focus: "36% 25%",
    collective: true, role: "XO Collective", did: [] },

  { id: "cheech-chong", youtube: "DuLWQBlb3gs", title: "Gym campaign", by: "Cheech & Chong", kind: "Ad", year: 2025,
    bg: "#14303A", ink: "#FFA45C", stills: ["cheech-chong-1"], focus: "52% 40%",
    collective: true, role: "XO Collective", did: [] }
];


// Public credit links keyed by the name used in each film.
const directorHandles = {
  "Charlie Hooper": "thecharliehooper",
  "Rishi Vinukonda": "rishi.vinukonda.productions",
  "Reshma Muvvala": "reshu_mangoz",
  "Dharen Karthik": "dharenkarthik"
};
