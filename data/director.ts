/**
 * ============================================================================
 * SINGLE-FILE DIRECTOR / VIDEOGRAPHER CONFIGURATION
 * Swap the values below to personalize this cinema portfolio for any
 * videographer, director, DP, or editor in under 2 minutes.
 * ============================================================================
 */

export interface FilmCut {
  id: string;
  cutNumber: string;
  timecode: string;
  category: "Music Video" | "Commercial" | "Documentary" | "Brand Film";
  title: string;
  client: string;
  duration: string;
  year: string;
  roles: string[];
  camera: string;
  lens: string;
  grade: string;
  synopsis: string;
  still: string;
  videoUrl?: string; // Optional YouTube / Vimeo embed or MP4 URL
}

export const directorProfile = {
  fullName: "Kola Adeyemi",
  firstName: "Kola",
  lastName: "Adeyemi",
  monogram: "KA",
  title: "Director · Cinematographer · Editor",
  location: "Lagos · London · Worldwide",
  heroStill: "/stills/hero-reel.jpg",
  showreelYear: "2026 REEL",
  showreelDuration: "01:48",
  showreelSpecs: "4K ANAMORPHIC · 24 FPS · 2.39:1",
  tagline:
    "Directing high-impact commercials, music videos, and visual films engineered to hold every frame.",

  // Color-Grade Before/After Comparison Feature
  colorGradeFeature: {
    title: "DaVinci Resolve 35mm Pipeline",
    subtitle: "Drag the playhead to compare flat S-Log3 RAW footage against our final Kodak 2383 theatrical grade.",
    still: "/stills/cut-doc.jpg",
    cameraSpec: "RED V-RAPTOR 8K VV · COOKE ANAMORPHIC 50MM",
    lutName: "KODAK 2383 D65 · HALATION + 35MM GRAIN",
  },

  // Selected Film Cuts (Displayed on the Scroll-Driven NLE Timeline)
  cuts: [
    {
      id: "midnight-avenue",
      cutNumber: "CUT 01",
      timecode: "00:00:14:08",
      category: "Brand Film",
      title: "Midnight in Victoria Island",
      client: "Nocturne Atelier",
      duration: "02:15",
      year: "2026",
      roles: ["Director", "DP", "Colorist"],
      camera: "ARRI Alexa Mini LF",
      lens: "Atlas Orion 40mm Anamorphic",
      grade: "Kodak Vision3 500T Print Emulation",
      synopsis:
        "A rain-soaked nocturnal brand film capturing kinetic street reflections, tungsten haze, and solitary silhouettes across Lagos after midnight.",
      still: "/stills/hero-reel.jpg",
      videoUrl: "/videos/take-01.mp4",
    },
    {
      id: "crimson-pulse",
      cutNumber: "CUT 02",
      timecode: "00:01:02:19",
      category: "Music Video",
      title: "Crimson Pulse (Official Visual)",
      client: "Temson / Starlight Records",
      duration: "03:42",
      year: "2026",
      roles: ["Director", "Lead Editor"],
      camera: "RED V-Raptor 8K VV",
      lens: "Cooke Anamorphic/i 32mm",
      grade: "Tungsten Crimson Split-Tone",
      synopsis:
        "High-tempo performance piece shot on an industrial soundstage with volumetric beam lighting, speed-ramped hard cuts, and rhythmic match frames.",
      still: "/stills/cut-music.jpg",
      videoUrl: "/videos/take-02.mp4",
    },
    {
      id: "apex-velocity",
      cutNumber: "CUT 03",
      timecode: "00:02:18:04",
      category: "Commercial",
      title: "Apex Velocity — Tunnel Run",
      client: "Veloce Motors",
      duration: "01:05",
      year: "2025",
      roles: ["Director", "DP", "VFX Supervisor"],
      camera: "Sony VENICE 2",
      lens: "Panavision C-Series Anamorphic",
      grade: "Cool Concrete / Warm Specular LUT",
      synopsis:
        "High-speed Russian-arm tracking commercial shot through a wet architectural tunnel at 120fps, cutting seamlessly between macro mechanical detail and wide velocity.",
      still: "/stills/cut-commercial.jpg",
      videoUrl: "/videos/take-03.mp4",
    },
    {
      id: "golden-dust",
      cutNumber: "CUT 04",
      timecode: "00:03:09:22",
      category: "Documentary",
      title: "Light & Dust: Makers of Lagos",
      client: "Nowness / Independent",
      duration: "06:30",
      year: "2025",
      roles: ["Director", "Cinematographer", "Colorist"],
      camera: "ARRI Alexa 35",
      lens: "Zeiss Supreme Prime 50mm",
      grade: "Kodak 2383 Warm Golden Hour",
      synopsis:
        "An intimate short documentary profiling contemporary West African dancers and sculptors using exclusively natural late-afternoon window light.",
      still: "/stills/cut-doc.jpg",
      videoUrl: "/videos/take-04.mp4",
    },
  ] as FilmCut[],

  // Production Services
  services: [
    {
      code: "01",
      title: "Commercials & Brand Films",
      detail: "Concept-to-master production for automotive, fashion, tech, and luxury brands.",
    },
    {
      code: "02",
      title: "Music Videos & Performance",
      detail: "High-energy rhythmic editing, stage lighting choreography, and signature visual worlds.",
    },
    {
      code: "03",
      title: "Color Grading (DaVinci)",
      detail: "35mm film emulation, custom show LUTs, halation, and theatrical finishing.",
    },
    {
      code: "04",
      title: "Post-Production & Sound",
      detail: "Offline/online editing, speed-ramping, sound design, and multi-aspect social deliverables.",
    },
  ],

  // Camera & Gear Kit
  gearKit: [
    { category: "Cameras", items: "ARRI Alexa Mini LF · RED V-Raptor 8K · Sony FX6" },
    { category: "Glass", items: "Cooke Anamorphic/i · Atlas Orion · Zeiss Supreme" },
    { category: "Movement", items: "DJI Ronin 4D · EasyRig Vario 5 · FPV Cinema Drone" },
    { category: "Post & Color", items: "DaVinci Resolve Studio · Premiere Pro · After Effects" },
  ],

  // Booking & Socials
  bookingEmail: "bookings@kolaadeyemi.film",
  whatsappUrl: "https://wa.me/2347033501631?text=Hi%20Kola%2C%20I%27d%20love%20to%20book%20a%20shoot%20or%20discuss%20a%20production.",
  socials: [
    { name: "Instagram", handle: "@kola.frames", url: "https://instagram.com" },
    { name: "Vimeo", handle: "vimeo.com/kolaadeyemi", url: "https://vimeo.com" },
    { name: "YouTube", handle: "Kola Adeyemi Films", url: "https://youtube.com" },
    { name: "X / Twitter", handle: "@kolaadeyemi", url: "https://x.com" },
  ],
};
