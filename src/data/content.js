export const siteData = {
  siteName: "The Dev Club",
  navbarBrand: "THE DEV CLUB",
  navigation: [
    { label: "Home", path: "/" },
    { label: "Our Contributions", path: "/contribute" },
    { label: "Our Partners", path: "/partners" },
    { label: "Blogs", path: "/blogs" },
    { label: "About Us", path: "/about" },
    { label: "Support", path: "/support" }
  ],
  hero: {
    titleLine1: "WELCOME TO",
    titleLine2: "THE DEV CLUB",
    description: "The Developers Community units passionate builders, thinkers, and innovators shaping tomorrow. We harness the power of technology and AI to solve real-world challenges that truly matter. Our community believes in collaboration, learning, and purposeful creation. From ideas to execution, we build solutions that scale and make a global impact.",
    ctaText: "Explore Our Work",
    ctaTarget: "#contribute-section"
  },
  contributions: {
    title: "OUR CONTRIBUTIONS",
    items: [
      {
        id: "pdfpilot",
        title: "PDFPILOT.IN",
        description: "PDF Pilot is a free-of-cost online PDF solution designed to make document handling simple and efficient. It allows users to convert, merge, edit, and manage PDFs effortlessly from any device.\n\nBuilt for speed, security, and ease of use, it requires no software installation. Whether for students, professionals, or businesses, PDF Pilot delivers powerful PDF tools at zero cost.\n\nManage your documents smarter—anytime, anywhere, completely free.\nAll-in-one platform to create, convert, organize and optimize your PDFs.",
        websiteUrl: "https://souravlovespdf.netlify.app/",
        image: "/project-gallery/final_preview.png"
      }
    ]
  },
  footer: {
    brandText: "THE DEV CLUB",
    socialLinks: [
      { platform: "Twitter", url: "https://twitter.com", icon: "FaXTwitter" },
      { platform: "Facebook", url: "https://facebook.com", icon: "FaFacebookF" },
      { platform: "Instagram", url: "https://instagram.com", icon: "FaInstagram" },
      { platform: "Github", url: "https://github.com", icon: "FaGithub" }
    ],
    contributions: [
      { label: "pdfpilot.in", url: "https://souravlovespdf.netlify.app/" }
    ],
    blogs: [], // Empty for now
    company: [
      { label: "About Us", url: "/about" },
      { label: "Our Partners", url: "/partners" },
      { label: "Support", url: "/support" }
    ],
    copyright: "© The Dev Club 2026"
  },
  contact: {
    email: "rithika06144@gmail.com",
    formLabels: {
      name: "NAME",
      email: "EMAIL",
      message: "MESSAGE",
      submit: "SEND MESSAGE"
    }
  },
  about: {
    title: "Empowering Smarter Digital Workflows",
    subtitle: "We build fast, secure and easy web tools that help people handle documents and everyday digital tasks in just a few clicks.",
    cards: [
      {
        icon: "FaEye",
        title: "Our Vision",
        description: "To create a simple and powerful online workspace where anyone can manage, convert and organize their files without technical complexity."
      },
      {
        icon: "FaBullseye",
        title: "Our Mission",
        description: "To provide free, browser-based tools that save time, protect privacy and make digital work accessible to everyone, anywhere."
      }
    ]
  },
  partners: {
    title: "Our Partners",
    subtitle: "We collaborate with innovative startups and enterprises to build impactful digital solutions, empowering businesses through technology and community-driven development.",
    vision: "Together with our partners, we strive to create technology that solves real problems, supports businesses, and builds a stronger developer ecosystem.",
    cards: [
      {
        icon: "FaHandshake",
        title: "Lavit Enterprise",
        subtitle: "Enterprise Technology Partner",
        description: "Lavit Enterprise collaborates with The Dev Club to deliver scalable digital solutions and innovative technology services. Together, we focus on building impactful products that help businesses grow and adapt in the digital era.",
        detail: "Through this partnership, we aim to bridge innovation and practical implementation, creating reliable and efficient solutions for real-world challenges.",
        buttonText: "👉 Visit Lavit Enterprise",
        buttonUrl: "#" // Placeholder
      }
    ]
  },
  support: {
    title: "How Can We Help You?",
    subtitle: "Get the support you need to maximize your success — our team is here for you every step.",
    cards: [
      {
        icon: "FaCommentDots",
        title: "Live Chat",
        description: "Get instant help from our support team and resolve quickly",
        availability: "24/7 Available",
        buttonText: "Start Chat"
      },
      {
        icon: "FaEnvelope",
        title: "Email Support",
        description: "Send us questions for comprehensive answers at rithika06144@gmail.com",
        availability: "Response within 4 hours",
        buttonText: "Send Email"
      }
    ]
  }
};
