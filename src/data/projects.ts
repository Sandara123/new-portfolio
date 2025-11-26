export interface Project {
  id: string;
  title: string;
  image: string;
  objective: string;
  tools: string;
  impact: string;
  features: string[];
}

export const projects: Project[] = [
  {
    id: "bizcon",
    title: "BIZCON: Business Management Platform",
    image: "/images/bizcon-interface.jpg",
    objective: "BIZCON is a business management platform designed to streamline operations, enhance collaboration, and provide analytics for small to medium enterprises.",
    tools: "HTML, CSS, JavaScript, business analytics, authentication systems",
    impact: "Improved workflow, secure document management, actionable analytics, and enhanced team productivity.",
    features: [
      "User authentication and role management",
      "Dashboard with business analytics",
      "Project and task tracking",
      "Team collaboration tools",
      "Document management",
    ],
  },
  {
    id: "robolution",
    title: "ROBOLUTION: Collaborative Robotics Platform",
    image: "/images/robolution-interface.jpg",
    objective: "A collaboration platform for robotics teams to share designs and coordinate tasks.",
    tools: "HTML, CSS, JS, WebSockets",
    impact: "Faster integration cycles and better collaboration for robotics projects.",
    features: ["Shared boards","Real-time updates","Project versioning"],
  },
  {
    id: "enrollment",
    title: "Online Enrollment System",
    image: "/images/enrollment-interface.jpg",
    objective: "A streamlined enrollment system for educational institutions.",
    tools: "HTML, CSS, JS, Backend APIs",
    impact: "Lowered administrative overhead and faster student onboarding.",
    features: ["Form validation","Secure uploads","Admin dashboard"],
  },
  {
    id: "nutriweb",
    title: "NutriWeb: Health & Fitness Website",
    image: "/images/nutriweb-interface.jpg",
    objective: "A health-focused website offering nutrition guides and tracking tools.",
    tools: "HTML, CSS, JS",
    impact: "Increased user engagement and healthier habits.",
    features: ["Recipe library","Calorie tracker","User profiles"],
  },
  {
    id: "gwapoairlines",
    title: "GWAPOAIRLINES: Flight Reservation System",
    image: "/images/gwapoairlines.jpg",
    objective: "A booking system for airline reservations.",
    tools: "HTML, CSS, JS, DB",
    impact: "Improved booking flow and inventory management.",
    features: ["Seat selection","Payment integration","Booking emails"],
  },
  {
    id: "arduino",
    title: "Arduino Project: Smart Dustbin",
    image: "/images/arduino-project.jpg",
    objective: "An IoT-enabled dustbin that automates waste management.",
    tools: "Arduino, Sensors, C++",
    impact: "Better sanitation and automated alerts for waste collection.",
    features: ["Sensor-based lid","Fill-level alerts","Low-power mode"],
  },
  {
    id: "bookingwebsite",
    title: "BookingWebsite: Dining Reservation System",
    image: "/images/bookingwebsite.jpg",
    objective: "Restaurant reservation and table management system.",
    tools: "HTML, CSS, JS",
    impact: "Streamlined reservations and improved customer experience.",
    features: ["Table availability","Confirmation emails","Admin panel"],
  },
];
