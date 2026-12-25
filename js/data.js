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

  email: "Kalalafostinak@gmail.com",
  // whatsapp: true makes the number open a WhatsApp chat instead of a phone call
  phones: [
    { number: "+260 97 314 3829", whatsapp: true },
    { number: "+260 96 815 8540" },
  ],
  // Booking form: the service options, and the message the floating WhatsApp button starts with
  booking: {
    services: ["Videography", "Filmmaking", "Photography", "Marketing", "Other"],
    greeting: "Hi FNK, I'd like to make a booking.",
  },

  socials: [
    { label: "Instagram", handle: "@createdbyfnk", url: "https://www.instagram.com/createdbyfnk/" },
    { label: "LinkedIn", handle: "Fostina Kalala", url: "https://www.linkedin.com/in/fostina-kalala-404940263/" },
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
   * Portfolio projects (the filter buttons are built from the categories used here).
   *  - thumbnail: path to an image, e.g. "assets/promo.jpg" (leave "" for a placeholder)
   *  - video: an .mp4 file in assets/video/, or a YouTube/Vimeo *embed* URL
   *    e.g. "https://www.youtube.com/embed/VIDEO_ID" — opens in a pop-up player
   *  - link: where the card goes instead of playing a video, e.g. "#gallery"
   */
  work: [
    {
      title: "Count Me In",
      category: "Videography",
      description: "Voter education event — highlights film",
      thumbnail: "assets/video/event-highlights-poster.jpg",
      preview: "assets/video/hero-loop.mp4", // silent clip that plays when the card is hovered
      video: "assets/video/event-highlights.mp4",
    },
    {
      title: "ECZ Chairperson's Address",
      category: "Videography",
      description: "Official address — filmed and edited",
      thumbnail: "assets/video/chairperson-address-poster.jpg",
      preview: "assets/video/chairperson-address-preview.mp4",
      video: "assets/video/chairperson-address.mp4",
    },
    {
      title: "Peace Building Initiative",
      category: "Photography",
      description: "Event coverage — 39 photographs",
      thumbnail: "assets/photos/thumb/photo-41.jpg",
      link: "#gallery",
    },
  ],

  /**
   * Photo gallery.
   * Each photo is [number, caption] → assets/photos/thumb/photo-NN.jpg (grid)
   * and assets/photos/full/photo-NN.jpg (full screen). The first `initialCount`
   * show straight away; the rest appear with the "View all" button.
   */
  gallery: {
    title: "Peace Building Initiative",
    subtitle: "For peaceful and credible 2026 general elections · Anglican Cathedral of the Holy Cross, Lusaka",
    initialCount: 12,
    photos: [
      [41, "Group photo on the cathedral steps"],
      [28, "Speaker addresses the congregation"],
      [1, "Choir leads worship"],
      [4, "The congregation inside the cathedral"],
      [10, "Guests during the service"],
      [33, "Speaker at the podium"],
      [15, "Opening address"],
      [26, "Worship and praise"],
      [14, "Clergy seated at the front"],
      [12, "Guest listening to the address"],
      [30, "Speaker at the podium"],
      [40, "Group photo outside the cathedral"],
      [2, "Live coverage of the service"],
      [3, "The congregation"],
      [5, "Speaker at the podium"],
      [6, "Guests during the service"],
      [11, "Guests during the service"],
      [13, "Member of the clergy"],
      [16, "Guests stand during the service"],
      [17, "Guests stand during the service"],
      [18, "Guests stand during the service"],
      [19, "Guests during the service"],
      [20, "Guests during the service"],
      [21, "Guests during the service"],
      [22, "The congregation"],
      [23, "The congregation"],
      [24, "The congregation"],
      [25, "Worship and praise"],
      [27, "Guests during the service"],
      [29, "Speaker addresses the congregation"],
      [31, "Speaker at the podium"],
      [32, "Speaker at the podium"],
      [34, "Guests during the service"],
      [35, "Registration table"],
      [36, "Speaker at the podium"],
      [37, "Speaker at the podium"],
      [38, "Speaker at the podium"],
      [39, "Speaker at the podium"],
      [42, "Group photo outside the cathedral"],
    ],
  },
};
