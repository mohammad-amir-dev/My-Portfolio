
// Skills Section Logo's
import htmlLogo from './assets/tech_logo/HTML.png';
import cssLogo from './assets/tech_logo/CSS.png';
import reactjsLogo from './assets/tech_logo/React JS.png';
import reduxLogo from './assets/tech_logo/Redux.png';
import tailwindcssLogo from './assets/tech_logo/Tailwind CSS.png';
import gitLogo from './assets/tech_logo/Git.png';
import githubLogo from './assets/tech_logo/Github (1).png';
import vscodeLogo from './assets/tech_logo/VS Code.png';
import postmanLogo from './assets/tech_logo/Postman.png';
import mcLogo from './assets/tech_logo/MongoDB Compass.png';
import javaLogo from './assets/tech_logo/Java.png';
import postgreLogo from './assets/tech_logo/PostgresSQL.png';

import springbootLogo from './assets/tech_logo/Springboot.png';
import mysqlLogo from './assets/tech_logo/MySQL.png';


// Experience Section Logo's
import prodeskLogo from './assets/company_logo/prodesk_logo.jpg';
import agcLogo from './assets/company_logo/agc_logo.png';
import CodeAlphaLogo from './assets/company_logo/codealpha.jpg';

// Education Section Logo's
import glaLogo from './assets/education_logo/aktu.jpg';
import bsaLogo from './assets/education_logo/school.webp';
import vpsLogo from './assets/education_logo/school.webp';

//Project Section Logo's
import githubdetLogo from './assets/work_logo/job-portal.png';
import csprepLogo from './assets/work_logo/HMS.png';
 import movierecLogo from './assets/work_logo/college.png';
 import taskremLogo from './assets/work_logo/task_rem.png';
 import npmLogo from './assets/work_logo/netflix.png';
 import webverLogo from './assets/work_logo/web_dig.png';
 import cmLogo from './assets/work_logo/cm.png';
 import imagesearchLogo from './assets/work_logo/image_search.png';
 import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'Java', logo: javaLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: prodeskLogo,
      role: "Backend Intern",
      company: "Prodesk IT && Engineering services Noida",
      date: "Jun 2025 - July 2025",
      desc: "Completed a Backend Developer Internship developing scalable RESTful APIs using Java Spring Boot and working with MongoDB/PostgreSQL databases.Implemented authentication, validation, and optimized backend performance while building secure, production-ready systems.",
      skills: [
          "Java",
        "Springboot",
        "MongoDb",
        "PostgreSQL",
        "Redux",
        "Apache Kafka",
      ]
    },
    {
      id: 1,
      img: prodeskLogo,
      role: "Frontend Intern",
      company: "Prodesk IT && Engineering services Noida",
      date: "July 2025 - August 2025",
      desc: "Completed a Frontend Developer Internship building responsive and interactive user interfaces using React.js, HTML, CSS, and JavaScript.Integrated REST APIs, optimized performance, and ensured clean, user-friendly UI/UX across devices.",
      skills: [
        "ReactJS",
        "Redux",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "SQL",
      ],
    },
    {
      id: 2,
      img: CodeAlphaLogo,
      role: "Java Development Intern",
      company: "CodeAlpha",
      date: "July 2025 - September 2025",
      desc: "Completed a Virtual Java Developer Internship where I developed backend applications using Core Java and Spring Boot.Worked on building REST APIs, implementing OOP principles, and developing scalable, maintainable applications in a collaborative virtual environment..",
      skills: [
        "Java",
        "Springboot",
        "MySql",
        "HTML",
        "CSS",
        "Javascript",
        "ReactJd",
        "Figma",
        "Material UI",
      ],
    },
  ];
  
  export const education = [
   
    {
      id: 0,
      img: glaLogo,
      school: "Dr A P J Abdul Kalam Technical University, Lucknow",
      date: "Sept 2022 - jun 2026",
      grade: "80%",
      desc: "I'm final year student in  Bachelor's degree in Computer Science and Engineering (B.Tech) from Dr A P J Abdul Kalam Technical University, Lucknow. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development. My time at BSA College allowed me to work on projects that applied theoretical concepts to real-world problems.",
      degree: "Bachelor of Technology- B.Tech (Computer Science and Engineering)",
    },
    {
      id: 1,
      img: vpsLogo,
      school: "L B S Inter College, Barabanki",
      date: "Apr 2017 - March 2018",
      grade: "82.33%",
      desc: "I completed my class 12 education from L B S Inter College Dariyabad Barabanki ,  under the UP board, where I studied Physics, Chemistry, and Mathematics (PCM) with English and Hindi.",
      degree: "UP BOARD (XII) - PCM with English and Hindi",
    },
    {
      id: 2,
      img: vpsLogo,
      school: "Maa Santoshi Inter College, Ayodhiya",
      date: "Apr 2015 - March 2016",
      grade: "87.5%",
      desc: "I completed my class 10 education from Maa Santoshi Inter College, Ayodhiya, under the UP board, where I studied Science with Computer.",
      degree: "UP BOARD(X), in Science Stream",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "JobSphere - Job Application Portal",
    description:"JobSphere is a full-stack web application designed to connect job seekers with employers. The platform allows users to create profiles, search and apply for jobs, and track their applications. Recruiters can post job openings, manage applications, and find suitable candidates. The application focuses on providing a simple and efficient job search experience.",
    image: githubdetLogo,
      tags: ["React JS","tailiwind CSS" ,"MySQL" ,"Springboot","Java","API"],
      github: "https://github.com/mohammad-amir-dev/JobSphere--Full-Stack-Job-Portal",
      webapp: "",
    },
    {
      id: 1,
      title: "Hospital Management System",
      description: " Hospital Management System is a web-based application designed to manage hospital operations efficiently. The system helps in managing patient records, doctor information, appointments, and medical history in a digital format. It reduces manual work and improves the overall efficiency of hospital administration.",
      image: csprepLogo,
      tags: ["React JS", "Tailwind CSS", "MySQL", "Java", "Springboot", "API", " JWT","Authentication"],
      github: "https://github.com/mohammad-amir-dev/Hospital-Management-System",
      webapp: "",
    },
    {
      id: 2,
      title: "College Website",
      description: "The College Website is a responsive web application developed to provide important information about the college, including courses, departments, faculty, admissions, and campus facilities. The website offers an easy-to-use interface that allows students and visitors to quickly access academic and institutional information.",
      image: movierecLogo,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/mohammad-amir-dev/College-website",
      webapp: "",
    },
    {
      id: 3,
      title: "Netflix Clone",
      description:"Netflix Clone is a responsive web application that replicates the user interface of the Netflix platform. The application allows users to browse movies and TV shows in different categories with an interactive and modern UI. The project focuses on building a dynamic frontend using React and implementing reusable components.",
      image: npmLogo,
      tags: ["React JS", "CSS", "JavScript", ],
      github: "https://github.com/mohammad-amir-dev/Netflix-Clone",
      webapp: "",
    },
    {
      id: 4,
      title: "Task Reminder Chrome Extension Tool",
      description:
        "A productivity-boosting Chrome extension designed to help users manage and remember their daily tasks. Built using JavaScript, it offers a simple interface with reminders and task notifications to keep users on track.",
      image: taskremLogo,
      tags: ["JavaScript", "Chrome Extension", "HTML", "CSS"],
      github: "https://github.com/codingmastr/Task-Reminder-Tool",
      webapp: "chrome://extensions/?id=kngheeibjnnidhfoomkpnbeghackheci",
    },
    {
      id: 5,
      title: "Webverse Digital",
      description:
        "The official website for Webverse Digital, a creative digital marketing agency. Built using HTML, CSS, and JavaScript, it features visually appealing animations and a clean design to showcase the agency's services.",
      image: webverLogo,
      tags: ["HTML", "CSS", "JavaScript", "Framer Motion"],
      github: "https://github.com/codingmastr/Webverse-Digital",
      webapp: "https://webversedigital.com/",
    },
    {
      id: 6,
      title: "Coding Master",
      description:
        "An ed-tech platform where users can access tech and coding-related blogs, notes, interview questions, e-books, and premium content with payment integration. Built with full-stack technologies for a seamless learning experience.",
      image: cmLogo,
      tags: ["React JS", "Node.js", "MongoDB", "Express", "Payment Integration"],
      github: "https://codingmasterweb.in/",
      webapp: "https://codingmasterweb.in/",
    },
    {
      id: 7,
      title: "Image Search App",
      description:
        "A React.js-based image search application that allows users to search and download high-quality images from the web. Built using external APIs to ensure a vast library of results for various queries.",
      image: imagesearchLogo,
      tags: ["React JS", "API", "Search Feature", "CSS", "Javascript"],
      github: "https://github.com/codingmastr/Image-Search-App",
      webapp: "https://imagsearch.netlify.app/",
    },
    {
      id: 8,
      title: "Image Background Remover",
      description:
        "An efficient background removal app built with React.js and API integration. Users can upload any image, remove the background, and download the transparent version for further use.",
      image: removebgLogo,
      tags: ["React JS", "API", "Image Processing", "HTML", "CSS", "Javascript"],
      github: "https://github.com/codingmastr/Image-Background-Remover",
      webapp: "https://removeyourbg.netlify.app/",
    },
  ];  
