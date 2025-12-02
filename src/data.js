// ============================
// Hero Image
// ============================
import HeroImage from "/assets/hero-img.webp";

const DataImage = {
  HeroImage,
};

export default DataImage;


// ============================
// Tools Import
// ============================
import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/nextjs.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/bootstrap.png";
import Tools6 from "/assets/tools/js.png";
import Tools7 from "/assets/tools/nodejs.png";
import Tools8 from "/assets/tools/github.png";
import Tools9 from "/assets/tools/laravel.png";
import Tools10 from "/assets/tools/power bi.jpeg";
import Tools11 from "/assets/tools/figma.png";
import Tools12 from "/assets/tools/minitab.jpeg";
import Tools13 from "/assets/tools/my sql.jpeg";
import Tools14 from "/assets/tools/pgadmin.png";
import Tools15 from "/assets/tools/postman.png";
import Tools16 from "/assets/tools/cypress.jpeg";
import Tools17 from "/assets/tools/katalon.png";

export const listTools = [
  { id: 1, gambar: Tools1, nama: "Visual Studio Code", ket: "Code Editor" },
  { id: 2, gambar: Tools2, nama: "React JS", ket: "Framework" },
  { id: 3, gambar: Tools3, nama: "Next JS", ket: "Framework" },
  { id: 4, gambar: Tools4, nama: "Tailwind CSS", ket: "Framework" },
  { id: 5, gambar: Tools5, nama: "Bootstrap", ket: "Framework" },
  { id: 6, gambar: Tools6, nama: "Javascript", ket: "Language" },
  { id: 7, gambar: Tools7, nama: "Node JS", ket: "Runtime" },
  { id: 8, gambar: Tools8, nama: "Github", ket: "Repository" },
  { id: 9, gambar: Tools9, nama: "laravel", ket: "Framework" },
  { id: 10, gambar: Tools10, nama: "power bi", ket: "Data Visualization" },
  { id: 11, gambar: Tools11, nama: "Figma", ket: "Design App" },
  { id: 12, gambar: Tools12, nama: "Minitab", ket: "Data Visualization" },
  { id: 13, gambar: Tools13, nama: "My SQL", ket: "Database" },
  { id: 14, gambar: Tools14, nama: "pgAdmin", ket: "Database" },
  { id: 15, gambar: Tools15, nama: "Postman", ket: "API Testing" },
  { id: 16, gambar: Tools16, nama: "Cypress", ket: "Testing Framework" },
  { id: 17, gambar: Tools17, nama: "Katalon", ket: "Testing Framework" },
];


// ============================
// Proyek Import
// ============================
import Proyek1 from "/assets/proyek/proyek1.webp";
import Proyek2 from "/assets/proyek/proyek2.webp";
import Proyek3 from "/assets/proyek/proyek3.webp";
import Proyek4 from "/assets/proyek/proyek4.webp";
import Proyek5 from "/assets/proyek/proyek5.webp";
import Proyek6 from "/assets/proyek/proyek6.webp";
import Proyek7 from "/assets/proyek/proyek7.webp";
import Proyek8 from "/assets/proyek/proyek8.webp";
import Proyek9 from "/assets/proyek/proyek9.webp";
export const listProyek = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "Website SDN 173551",
    desk: "Development of an official school website for SDN 173551, designed to provide school information, academic updates, teacher profiles, gallery documentation, announcements, and an interactive suggestion form. The project aims to improve communication access and digital information transparency for the school community.",
    tools: ["PHP", "JavaScript", "HTML", "CSS"],
    link: "https://github.com/marshandaks/Design-and-Development-of-the-SDN-173551-Website.git"
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "Youth Smoking & Drug Analysis Dashboard",
    desk:"Dashboard analysis of factors influencing smoking behavior and drug experimentation",
    tools: ["Minitab", "Power BI", "Data Visualization", "Statistical Analysis"],
    link: "https://github.com/marshandaks/Analysis-of-Factors-Influencing-Smoking-Behavior-and-Drug-Experimentation-Among-Adolescents.git"
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "SMEO – Event Organization Management System",
    desk: "A desktop-based event management system built using Java, providing features for registration, login, event scheduling, and user management.",
    tools: ["Java", "Java Swing", "OOP", "MySQL"],
    link: "https://github.com/marshandaks/SMEO-Event-Organization-Management-Syste.git"
  },
  {
    id: 4,
    gambar: Proyek4,
    nama: "Kitchen Inspiration App",
    desk: "A mobile recipe application developed using Flutter, featuring user authentication, recipe categories, detailed views, and a personalized cooking experience.",
    tools: ["Flutter", "Dart", "Firebase/SQLite", "UI Design"],
    link: "https://github.com/marshandaks/Kitchen-Inspiration-App.git"

  },
  {
    id: 5,
    gambar: Proyek5,
    nama: "Internal Audit Information System",
    desk: "A web-based academic quality assurance system designed for SPM IT Del, enabling audit management, progress tracking, role-based access, and real-time monitoring of academic standards and indicators.",
    tools: ["PHP", "JavaScript", "CSS", "Bootstrap", "MySQL"],
    link: "https://github.com/Franklyn2211/SPM_ITDel_TA_Kel01.git"
  },
  {
    id: 6,
    gambar: Proyek6,
    nama: "Audio Tour Guide UI/UX Design",
    desk: "A complete UI/UX design for a mobile audio tour guide application that provides interactive storytelling, location recommendations, cultural insights, and tourism navigation for Lake Toba.",
    tools: ["Figma", "Prototyping", "UI/UX Design"],
    link: "https://www.figma.com/design/ZMaDqxSTjI5X1X4wQ5lOUI/Untitled?node-id=0-1&t=UFD5QUT6Q4b6DSdS-1"

  },
  {
    id: 7,
    gambar: Proyek7,
    nama: "Design and Testing Mobile-Based Attendance SAT Del Institute of Technology",
    desk: "A mobile-based attendance system designed and developed to support automated student presence tracking at Institut Teknologi Del...",
    tools: ["Figma","Testing"],
    link: "https://www.figma.com/design/w1Txv2RNAFILu6RcXPMMHG/Untitled?node-id=0-1&t=hj1k4Iw8JLUJ7kpi-1"
  },
  {
      id: 8,
      gambar: Proyek8,
      nama: "Redesign Website Rumah Kreatif Toba",
      desk: "A modern UI/UX redesign for Rumah Kreatif Toba, created to improve the online shopping experience for local UMKM products through cleaner layouts, better navigation, and strengthened cultural branding.",
      tools: ["Figma", "UI/UX"],
      link: "https://www.figma.com/design/tMs7aGxCtpu0oxzEzfepFi/Untitled?node-id=29-548&t=u4Uqb14IKoUIRYc1-1"
  },
{
    id: 9,
    gambar: Proyek9,
    nama: "Note App with Theme Customization",
    desk: "A lightweight and efficient mobile note-taking application featuring user authentication (login & register), customizable light/dark themes, and a simple note editor for managing personal daily notes.",
    tools: ["Flutter", "Dart"],
    link: "https://github.com/marshandaks/App-note.git"
},
];
