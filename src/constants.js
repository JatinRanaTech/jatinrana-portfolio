// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import intershala from './assets/company_logo/internshala.png';
import code_quotient from './assets/company_logo/code_quotient.png';

// Education Section Logo's
import kukLogo from './assets/education_logo/kuk.png';
import APLogo from './assets/education_logo/Arya.png';
import mipsLogo from './assets/education_logo/mips.png';

// Project Section Logo's
import netflixLogo from './assets/work_logo/netflixLogo.png';
import profileLogo from './assets/work_logo/profileLogo.png';
import foodLogo from './assets/work_logo/foodLogo.png';



export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'C-Sharp', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Vercel', logo: vercelLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: intershala,
      role: "FrontEnd Developer Intern",
      company: "Internshala",
      date: "june 2024 - August 2024",
      desc: "Completed comprehensive training in web development, gaining proficiency in HTML, CSS, JavaScript, React, and Bootstrap. Built multiple responsive web pages and interactive components while learning best practices for modern frontend development.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "Bootstrap",    
      ],
    },
    {
      id: 1,
      img: code_quotient,
      role: "Programming Intern",
      company: "Code Quotient",
      date: "June 2024 - July 2024",
      desc: "Gained comprehensive training in C and C++, building strong programming fundamentals and expertise in object-oriented programming, data structures, algorithms, and problem-solving techniques. Developed logical thinking and coding efficiency through practical exercises and hands-on practice in a structured learning environment.",
      skills: [
        "C",
        "C++",
      ],
    },
   
  ];
  
  export const education = [
    {
      id: 0,
      img: kukLogo,
      school: "KUK University, KUK",
      date: "Sept 2023 - July 2025",
      grade: "7.94 CGPA",
      desc: "I have completed my Master's degree (MCA) in Computer Applications from KUK University, KUK. During my time at KUK, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at KUK University has been instrumental in shaping my technical abilities and professional growth.",
      degree: "Master of Computer Applications - MCA",
    },
    {
      id: 1,
      img: APLogo,
      school: "Arya PG College, Panipat",
      date: "August 2020- July 2023",
      grade: "76.7%",
      desc: "I completed my Bachelor's degree in Computer Science (BCA) from Arya Pg College, Panipat. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development. My time at Arya pg College allowed me to work on projects that applied theoretical concepts to real-world problems.",
      degree: "Bachelor of Computer Application - BCA (Computer Science)",
    },
    {
      id: 2,
      img: mipsLogo,
      school: "Maharishi International Public School, Gharaunda",
      date: "Apr 2019 - March 2020",
      grade: "92.2%",
      desc: "I completed my class 12 education from Maharishi International Public School, Gharaunda, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM).",
      degree: "CBSE(XII) - PCM ",
    },
    {
      id: 3,
      img: mipsLogo,
      school: "Maharishi International Public School, Gharaunda",
      date: "Apr 2017 - March 2018",
      grade: "80.2%",
      desc: "I completed my class 10 education from Maharishi International Public School, Gharaunda under the CBSE board, where I studied Science and Maths.",
      degree: "CBSE(X)",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Netflix Clone",
      description:
        "A feature-rich and visually engaging React.js application designed to replicate the core experience of Netflix. The app allows users to securely log in and log out using Firebase authentication and fetches real-time movie data from the TMDb API, showcasing the latest and trending movies. With integrated YouTube trailers, users can instantly watch previews of their favorite films. The clean, responsive interface ensures smooth navigation across devices, making it both functional and user-friendly for movie enthusiasts.",
      image: netflixLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API","FireBase","Node.js"],
      github: "https://github.com/JatinRanaTech/myflix",
      webapp: "https://myflix-coral.vercel.app/",
    },
    {
      id: 1,
      title: "Profile Peek",
      description:
        "ProfilePeek is a React-based web application that allows users to search for GitHub profiles and view essential information such as repositories, followers, and profile details. It integrates seamlessly with the GitHub API to fetch real-time data and provides a responsive, user-friendly interface. The app also includes error handling for invalid or non-existent usernames, ensuring a smooth and informative experience. Built with React, JavaScript, HTML, and CSS, ProfilePeek demonstrates practical API integration and modern front-end development techniques.",
      image: profileLogo,
      tags: ["React JS", "Node.js", "HTML", "CSS", "JavaScript","API"],
      github: "https://github.com/JatinRanaTech/ProfilePeek",
      webapp: "https://profilepeek-nine.vercel.app/",
    },
    {
      id: 2,
      title: "Food Delight",
      description:
        "Food Delight is a simple yet functional food delivery web application built using HTML, CSS, and JavaScript. It allows users to explore a variety of dishes, view details, add items to the cart, and place orders seamlessly. The project focuses on delivering a smooth user experience with interactive UI elements and dynamic cart management, all without relying on any backend framework. It’s a great example of using core web technologies to build a fully functional and user-friendly application.",
      image: foodLogo,
      tags: ["HTML", "JavaScript","CSS"],
      github: "https://github.com/JatinRanaTech/Foodie-Delight",
      webapp: "https://foodie-delight-zeta.vercel.app/",
    },

  ];  