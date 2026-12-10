/**
 * SITE CONTENT
 * ------------------------------------------------------------
 * All text on the website lives here. Edit this file to update
 * the portfolio — no need to touch the HTML or the logic in main.js.
 */
const SITE = {
  name: "FNK",

  // Rotating words under the hero title
  roles: ["Videographer", "Filmmaker", "Visual Storyteller", "Marketer"],

  // TODO: replace with the real contact details
  email: "hello@example.com",
  socials: [
    { label: "Instagram", url: "#" },
    { label: "YouTube", url: "#" },
    { label: "LinkedIn", url: "#" },
    { label: "Vimeo", url: "#" },
  ],

  about: [
    "I am a creative media professional with a passion for visual storytelling, filmmaking, videography and strategic marketing. My work focuses on creating compelling visual content that communicates meaningful stories, captures important moments and helps brands connect with their audiences.",
    "I have an interest in the creative and technical aspects of media production, from conceptualisation and planning to filming, editing and final delivery.",
    "Beyond production, I bring a marketing perspective to my work, understanding the importance of audience engagement, brand identity, digital communication and strategic content development.",
    "My goal is to use creativity, storytelling and effective communication to produce impactful work that informs, inspires and delivers value.",
  ],

  process: [
    { title: "Concept", text: "Ideas, planning and storytelling." },
    { title: "Film", text: "Camera, lighting, composition and sound." },
    { title: "Edit", text: "Post-production and colour grading." },
    { title: "Deliver", text: "Final delivery built for your audience." },
  ],

  services: [
    {
      title: "Videography",
      icon: "camera",
      items: [
        "Corporate and promotional videos",
        "Event coverage",
        "Interviews and documentaries",
        "Social media video production",
        "Commercial and brand videos",
      ],
    },
    {
      title: "Filmmaking",
      icon: "film",
      items: [
        "Film conceptualisation and development",
        "Scriptwriting and storytelling",
        "Cinematography",
        "Directing and production",
        "Video editing and post-production",
      ],
    },
    {
      title: "Marketing",
      icon: "megaphone",
      items: [
        "Digital marketing",
        "Social media management",
        "Content strategy and development",
        "Brand communication",
        "Advertising and promotional campaigns",
        "Audience engagement",
      ],
    },
  ],

  skills: [
    { area: "Production", items: ["Camera operation", "Lighting", "Composition", "Sound recording"] },
    { area: "Post Production", items: ["Video editing", "Colour grading", "Photo editing", "Visual storytelling"] },
    { area: "Marketing", items: ["Content creation", "Social media strategy", "Campaign planning", "Brand promotion"] },
  ],

  tools: [
    "Sony Alpha 1",
    "Canon 5D",
    "Adobe Premiere Pro",
    "Adobe Photoshop",
    "Adobe Lightroom",
    "DaVinci Resolve",
    "Social Media Platforms",
  ],

  /**
   * Portfolio projects.
   *  - category must match one of the service titles above (used by the filter)
   *  - thumbnail: path to an image, e.g. "assets/promo.jpg" (leave "" for a placeholder)
   *  - video: a YouTube/Vimeo *embed* URL, e.g. "https://www.youtube.com/embed/VIDEO_ID"
   *    (leave "" if there's no video — the card just won't be playable)
   */
  work: [
    { title: "Brand Promo", category: "Videography", description: "Commercial and brand video", thumbnail: "", video: "" },
    { title: "Event Coverage", category: "Videography", description: "Highlights film", thumbnail: "", video: "" },
    { title: "Short Film", category: "Filmmaking", description: "Written, shot and directed", thumbnail: "", video: "" },
    { title: "Documentary", category: "Filmmaking", description: "Interview-led storytelling", thumbnail: "", video: "" },
    { title: "Social Campaign", category: "Marketing", description: "Content strategy and reels", thumbnail: "", video: "" },
    { title: "Colour Grade", category: "Filmmaking", description: "Post-production in DaVinci", thumbnail: "", video: "" },
  ],
};
