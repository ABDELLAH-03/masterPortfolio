/* Change this file to get your personal Porfolio */
import htmlcssjs from "./assets/certificates/HTML-CSS-JS.pdf";
import machineLearning from "./assets/certificates/machine-learning-python.pdf";
import devops from "./assets/certificates/devops.pdf";
import deepLearning from "./assets/certificates/deeplearning.pdf";
import blockchain from "./assets/certificates/blockchain.pdf";
import ObjectOriented from "./assets/certificates/object-oriented design.pdf";
import containersDocker from "./assets/certificates/containers-docker.pdf";
import cloudComputing from "./assets/certificates/cloud-computing.pdf";
import uiux from "./assets/certificates/uiux.pdf";
import ia from "./assets/certificates/Ia.pdf";
import carrer from "./assets/certificates/carrer.pdf";
import mongo from "./assets/certificates/mongodb.pdf";

// Website related settings
const settings = {
  isSplash: true, // Change this to false if you don't want Splash screen.
};

//SEO Related settings
const seo = {
  title: "Portfolio d’Abdellah Chahdi",
  description:
    "Passionné par la création d’applications web full stack robustes, responsives et performantes. Je transforme des idées en expériences numériques claires, efficaces et centrées sur l’utilisateur.",
  og: {
    title: "Portfolio d’Abdellah Chahdi",
    type: "website",
    url: "http://ashutoshhathidara.com/",
  },
};

//Home Page
const greeting = {
  title: "Abdellah Chahdi",
  logo_name: "Abdellah Chahdi",
  subTitle:
    "Passionné par la création d’applications web full stack robustes, responsives et performantes. Je transforme des idées en expériences numériques claires, efficaces et centrées sur l’utilisateur.",
  resumeLink: "https://drive.google.com/drive/u/2/home",
  portfolio_repository: "",
  githubProfile: "https://github.com/ABDELLAH-03",
};

const socialMediaLinks = [
  /* Your Social Media Link */
  // github: "https://github.com/ABDELLAH-03",
  // linkedin: "https://www.linkedin.com/in/ashutosh-hathidara-88710b138/",
  // gmail: "ashutoshhathidara98@gmail.com",
  // gitlab: "https://gitlab.com/ashutoshhathidara98",
  // facebook: "https://www.facebook.com/laymanbrother.19/",
  // twitter: "https://twitter.com/ashutosh_1919",
  // instagram: "https://www.instagram.com/layman_brother/"

  {
    name: "Github",
    link: "https://github.com/ABDELLAH-03",
    fontAwesomeIcon: "fa-github", // Reference https://fontawesome.com/icons/github?style=brands
    backgroundColor: "#181717", // Reference https://simpleicons.org/?q=github
  },
  {
    name: "LinkedIn",
    link:
      "https://www.linkedin.com/in/abdellah-chahdi-98ab6a267/?skipRedirect=true",
    fontAwesomeIcon: "fa-linkedin-in", // Reference https://fontawesome.com/icons/linkedin-in?style=brands
    backgroundColor: "#0077B5", // Reference https://simpleicons.org/?q=linkedin
  },

  {
    name: "Gmail",
    link: "mailto:abdellah.chahdi.03@gmail.com",
    fontAwesomeIcon: "fa-google", // Reference https://fontawesome.com/icons/google?style=brands
    backgroundColor: "#D14836", // Reference https://simpleicons.org/?q=gmail
  },
];

const skills = {
  data: [
    {
      title: "Développement full stack",
      fileName: "FullStackImg",
      skills: [
        "⚡ Création d’interfaces web responsives avec React et Redux",
        "⚡ Développement d’applications mobiles avec Flutter et React Native",
        "⚡ Création de backends applicatifs avec Node.js et Express",
      ],
      softwareSkills: [
        {
          skillName: "HTML5",
          fontAwesomeClassname: "simple-icons:html5",
          style: {
            color: "#E34F26",
          },
        },
        {
          skillName: "CSS3",
          fontAwesomeClassname: "fa-css3",
          style: {
            color: "#1572B6",
          },
        },
        {
          skillName: "Sass",
          fontAwesomeClassname: "simple-icons:sass",
          style: {
            color: "#CC6699",
          },
        },
        {
          skillName: "JavaScript",
          fontAwesomeClassname: "simple-icons:javascript",
          style: {
            backgroundColor: "#000000",
            color: "#F7DF1E",
          },
        },
        {
          skillName: "ReactJS",
          fontAwesomeClassname: "simple-icons:react",
          style: {
            color: "#61DAFB",
          },
        },
        {
          skillName: "NodeJS",
          fontAwesomeClassname: "devicon-plain:nodejs-wordmark",
          style: {
            color: "#339933",
          },
        },
        {
          skillName: "NPM",
          fontAwesomeClassname: "simple-icons:npm",
          style: {
            color: "#CB3837",
          },
        },
        {
          skillName: "Flutter",
          fontAwesomeClassname: "simple-icons:flutter",
          style: {
            color: "#02569B",
          },
        },
        {
          skillName: "Laravel",
          fontAwesomeClassname: "simple-icons:laravel",
          style: {
            color: "#FF2D20",
          },
        },
        {
          skillName: "Symfony",
          fontAwesomeClassname: "simple-icons:symfony",
          style: {
            color: "#000000",
          },
        },
        {
          skillName: "Django",
          fontAwesomeClassname: "simple-icons:django",
          style: {
            color: "#092E20",
          },
        },
        {
          skillName: "Python",
          fontAwesomeClassname: "simple-icons:python",
          style: {
            color: "#3776AB",
          },
        },
        {
          skillName: "Vue.js",
          fontAwesomeClassname: "simple-icons:vuedotjs",
          style: {
            color: "#4FC08D",
          },
        },
        {
          skillName: "TypeScript",
          fontAwesomeClassname: "simple-icons:typescript",
          style: {
            color: "#3178C6",
          },
        },
        {
          skillName: "Dart",
          fontAwesomeClassname: "simple-icons:dart",
          style: {
            color: "#0175C2",
          },
        },
        {
          skillName: "PHP",
          fontAwesomeClassname: "simple-icons:php",
          style: {
            color: "#777BB4",
          },
        },
        {
          skillName: "Express.js",
          fontAwesomeClassname: "simple-icons:express",
          style: {
            color: "#808080",
          },
        },
      ],
    },

    {
      title: "Infrastructure cloud",
      fileName: "CloudInfraImg",
      skills: [
        "⚡ Expérience sur plusieurs plateformes cloud",
        "⚡ Hébergement et maintenance de sites web sur des machines virtuelles, avec intégration de bases de données",
      ],
      softwareSkills: [
        {
          skillName: "Azure",
          fontAwesomeClassname: "simple-icons:microsoftazure",
          style: {
            color: "#0089D6",
          },
        },
        {
          skillName: "Firebase",
          fontAwesomeClassname: "simple-icons:firebase",
          style: {
            color: "#FFCA28",
          },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: {
            color: "#336791",
          },
        },
        {
          skillName: "MongoDB",
          fontAwesomeClassname: "simple-icons:mongodb",
          style: {
            color: "#47A248",
          },
        },
        {
          skillName: "Docker",
          fontAwesomeClassname: "simple-icons:docker",
          style: {
            color: "#1488C6",
          },
        },
        {
          skillName: "Kubernetes",
          fontAwesomeClassname: "simple-icons:kubernetes",
          style: {
            color: "#326CE5",
          },
        },
        {
          skillName: "MySQL",
          fontAwesomeClassname: "simple-icons:mysql",
          style: {
            color: "#4479A1",
          },
        },
        {
          skillName: "SQLite",
          fontAwesomeClassname: "simple-icons:sqlite",
          style: {
            color: "#0F80CC",
          },
        },
        {
          skillName: "Git",
          fontAwesomeClassname: "simple-icons:git",
          style: {
            color: "#F05032",
          },
        },
        {
          skillName: "GitHub",
          fontAwesomeClassname: "simple-icons:github",
          style: {
            color: "#808080",
          },
        },
        {
          skillName: "Postman",
          fontAwesomeClassname: "simple-icons:postman",
          style: {
            color: "#FF6C37",
          },
        },
      ],
    },
    {
      title: "Design UI/UX",
      fileName: "DesignImg",
      skills: [
        "⚡ Conception d’interfaces attractives pour les applications web et mobiles",
        "⚡ Personnalisation et création de logos",
        "⚡ Conception des parcours applicatifs pour optimiser l’expérience utilisateur",
      ],
      softwareSkills: [
        {
          skillName: "Adobe XD",
          fontAwesomeClassname: "simple-icons:adobexd",
          style: {
            color: "#FF2BC2",
          },
        },
        {
          skillName: "Figma",
          fontAwesomeClassname: "simple-icons:figma",
          style: {
            color: "#F24E1E",
          },
        },
        {
          skillName: "Adobe Illustrator",
          fontAwesomeClassname: "simple-icons:adobeillustrator",
          style: {
            color: "#FF7C00",
          },
        },
      ],
    },
  ],
};

// Education Page
const degrees = {
  degrees: [
    {
      title: "Licence Professionnelle en Développement Web et Mobile",
      subtitle: "ISMAGI AGDAL",
      logo_path: "ISMAGI.png",
      alt_name:
        "INSTITUT SUPERIEURE DE MANAGEMENT D'ADMINISTRATION ET GENIE INFORMATIQUE",
      duration: "2025-2026",
      descriptions: [
        "⚡ Étude de frameworks et bibliothèques avancés (Laravel, Symfony, React, Vue.js, Django) et création d’applications web full stack de bout en bout.",
        "⚡ Développement mobile et multiplateforme (Flutter, Dart, iOS) et technologies backend telles que Node.js et Express.js.",
        "⚡ Pratique de la sécurité web, du cloud avec Microsoft Azure et des méthodes DevOps pour créer des applications sûres et évolutives.",
      ],
    },
    {
      title: "Diplôme Technicien Spécialisé en Développement Digital",
      subtitle: "ISTA NTIC",
      logo_path: "iu_logo.png",
      duration: "2021 - 2023",
      descriptions: [
        "⚡ Étude des technologies web de base (HTML, CSS, JavaScript) et création d’interfaces responsives et interactives.",
        "⚡ Travail sur des bases de données relationnelles et non relationnelles (MySQL, MongoDB) : modélisation et optimisation des requêtes.",
        "⚡ Étude des fondamentaux des réseaux : protocoles, infrastructure et bases de l’administration système.",
      ],
    },
    {
      title: "Baccalauréat - Sciences de la Vie et de la Terre",
      subtitle: "Lycée Ibn El Khatib",
      logo_path: "iiitk_logo.png",
      duration: "2020-2021",
      descriptions: [
        "⚡ Étude des matières scientifiques (mathématiques, physique, sciences de la vie et de la terre), base solide d’analyse et de résolution de problèmes.",
        "⚡ Maîtrise de la démarche scientifique et du raisonnement logique grâce aux travaux pratiques.",
        "⚡ Obtention du Baccalauréat en Sciences de la Vie et de la Terre, préparation aux études techniques.",
      ],
    },
  ],
};

const certifications = {
  certifications: [
    {
      title: "Introduction to HTML, CSS, & JavaScript",
      logo_path: "ibm_logo.png",
      certificate_link: `${htmlcssjs}`,
      alt_name: "IBM",
      color_code: "#4285F499",
    },
    {
      title: "Machine Learning",
      logo_path: "stanford_logo.png",
      certificate_link: `${machineLearning}`,
      alt_name: "MICHIGAN",
      color_code: "#8C151599",
    },
    {
      title: "Application Security for Developers and DevOps Professionals",
      logo_path: "ibm_logo.png",
      certificate_link: `${devops}`,
      alt_name: "IBM",
      color_code: "#1F70C199",
    },
    {
      title: "Deep Learning",
      logo_path: "deeplearning_ai_logo.png",
      certificate_link: `${deepLearning}`,
      alt_name: "deeplearning.ai",
      color_code: "#00000099",
    },
    {
      title: "Introduction to Containers w/ Docker, Kubernetes & OpenShift",
      logo_path: "ibm_logo.png",
      certificate_link: `${containersDocker}`,
      alt_name: "IBM",
      color_code: "#1F70C199",
    },

    {
      title: "Object-Oriented Design",
      logo_path: "alberta.png",
      certificate_link: `${ObjectOriented}`,
      alt_name: "ALBERTA",
      color_code: "#0C9D5899",
    },

    {
      title: "Introduction to Cloud Computing",
      logo_path: "ibm_logo.png",
      certificate_link: `${cloudComputing}`,

      alt_name: "IBM",
      color_code: "#1F70C199",
    },

    {
      title: "UI-UX Design",
      logo_path: "Orange.png",
      certificate_link: `${uiux}`,

      alt_name: "ORANGE",
      color_code: "#000000ef",
    },
    {
      title: "Blockchain Basics",
      logo_path: "bufalo.png",
      certificate_link: `${blockchain}`,
      alt_name: "BUFFALO",
      color_code: "#2A73CC",
    },
    {
      title: "Les essentiels de la gestion de carrière",
      logo_path: "ibm_logo.png",
      certificate_link: `${carrer}`,

      alt_name: "IBM",
      color_code: "#1F70C199",
    },
    {
      title: "Mongo DB",
      logo_path: "Orange.png",
      certificate_link: `${mongo}`,
      alt_name: "ORANGE",
      color_code: "#000000ef",
    },
    {
      title: "Fondamentaux de l’intelligence artificielle",
      logo_path: "ibm_logo.png",
      certificate_link: `${ia}`,

      alt_name: "IBM",
      color_code: "#1F70C199",
    },
  ],
};

// Experience Page
const experience = {
  title: "Expérience",
  subtitle: "Stages",
  description:
    "J’ai effectué trois stages qui ont renforcé mes compétences techniques et relationnelles. J’y ai travaillé avec des technologies web modernes telles que React, Django, Laravel, PostgreSQL et Docker, et développé ma capacité à résoudre des problèmes. Le travail en milieu professionnel a aussi amélioré ma communication, mon esprit d’équipe, mon adaptabilité et ma gestion du temps.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Stages",
      work: true,
      experiences: [
        {
          title: "Stagiaire en développement full stack",
          company: "MP Maghreb",
          logo_path: "mp_maghreb.svg",
          duration: "Mai 2026 - Octobre 2026",
          location: "Rabat, Maroc",
          description:
            "Développement d’une application web de gestion des KPI avec React, Django, PostgreSQL et Docker, avec une architecture multi-entreprises et multi-départements et quatre profils d’utilisateurs. Mise en place d’une messagerie, du déclenchement automatique d’actions correctives, d’un calendrier de saisie et d’une sauvegarde sur Google Drive.",
          color: "#000000",
        },
        {
          title: "Stagiaire en développement full stack",
          company: "CAPELLA Engineering",
          logo_path: "capella_3.png",
          duration: "Février 2024 - Août 2024",
          location: "Mohammédia, Maroc",
          description:
            "Contribution au développement d’applications web internes destinées à digitaliser et optimiser les processus de CAPELLA Engineering. Participation à la création d’une application locale de gestion des tâches et d’un système de gestion documentaire pour centraliser et organiser les fichiers de l’entreprise.",
          color: "#000000",
        },
        {
          title: "Stagiaire en développement full stack",
          company:
            "Ministère de l’Énergie, des Mines et de l’Environnement - Département de l’Environnement",
          logo_path: "ministere.png",
          duration: "Mars 2023 - Mai 2023",
          location: "Rabat, Maroc",
          description:
            "Conception et réalisation d’une application web de gestion des interventions avec les frameworks Laravel et React.",
          color: "#000000",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projets",
  description:
    "My projects makes use of vast variety of latest technology tools. My best experience is to create Data Science projects and deploy them to web applications using cloud infrastructure.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "Publications",
  description: "Some of my published Articles, Blogs and Research.",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [
    {
      id: "neuro-symbolic-sudoku-solver",
      name: "Neuro-Symbolic Sudoku Solver",
      createdAt: "2023-07-02T00:00:00Z",
      description: "Paper published in KDD KiML 2023",
      url: "https://arxiv.org/abs/2307.00653",
    },
    {
      id: "mdp-diffusion",
      name: "MDP-Diffusion",
      createdAt: "2023-09-19T00:00:00Z",
      description: "Blog published in Paperspace",
      url: "https://blog.paperspace.com/mdp-diffusion/",
    },
    {
      id: "consistency-models",
      name: "Consistency Models",
      createdAt: "2023-10-12T00:00:00Z",
      description: "Blog published in Paperspace",
      url: "https://blog.paperspace.com/consistency-models/",
    },
  ],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contactez-moi",
    profile_image_path: "profile.png",
    description:
      "Pour discuter d’une collaboration, partager une idée ou simplement dire bonjour, écrivez-moi.",
  },
  blogSection: {
    title: "Blogs",
    subtitle:
      "I like to document some of my experiences in professional career journey as well as some technical knowledge sharing.",
    link: "https://blogs.ashutoshhathidara.com/",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Address",
    subtitle: "Saratoga Ave, San Jose, CA, USA 95129",
    locality: "San Jose",
    country: "USA",
    region: "California",
    postalCode: "95129",
    streetAddress: "Saratoga Avenue",
    avatar_image_path: "address_image.svg",
    location_map_link: "https://maps.app.goo.gl/NvYZqa34Wye4tpS17",
  },
  phoneSection: {
    title: "",
    subtitle: "",
  },
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};
