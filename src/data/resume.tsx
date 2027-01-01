import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Jitesh Raghav",
  initials: "JK",
  url: "https://jiteshraghav.xyz",
  location: "Pune, India",
  locationLink: "https://www.google.com/maps/place",
  loomUrl: "https://www.loom.com/share/205f1b26eb324fbfa8f991c1fba65fc3",
  description:
    "Software engineer with 3 years in Java backends, payments and AI. Now building the platform Western Union agents use in 200+ countries.",
  summary:
    "[Software engineer at Western Union](/#work), working in [Java, Spring Boot, Kafka, Elasticsearch and Angular](/#skills). Before that I built warehouse and CRM systems at a startup, interned on Java booking apps and freelanced. On the side I ship [AI products](/#projects): a trip planner that takes payments, a voice interviewer and a video maker.",
     avatarUrl: "/me.png",
  skills: [
    "Java",
    "Spring Boot",
    "Spring Security",
    "Spring Cloud",
    "Hibernate",
    "REST APIs",
    "Microservices",
    "Kafka",
    "RabbitMQ",
    "SQL",
    "MySQL",
    "PostgreSQL",
    "Redis",
    "Elasticsearch",
    "TypeScript",
    "JavaScript",
    "Python",
    "Go",
    "Node.js",
    "Angular",
    "React",
    "Next.js",
    "Redux",
    "Tailwind CSS",
    "AI Agents",
    "MCP",
    "RAG",
    "LLM APIs",
    "Tool Calling",
    "Voice AI",
    "WebSockets",
    "GraphQL",
    "Docker",
    "JUnit",
    "Jest",
    "Playwright",
    "Maven",
    "Git",
    "FFmpeg",
    "System Design",
    "LLD",
    "Design Patterns",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "jkr18042001@gmail.com",
    tel: "7999573249",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Jitesh-Raghav",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/jitesh-raghav-6541a924a/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/okayjitesh",
        icon: Icons.x,

        navbar: true,
      },
      Resume: {
        name: "Jitesh Resume",
        url: "https://drive.google.com/file/d/1172j1E3gcX6OI6XzUx2gIAOuX9bx7VUF/view?usp=sharing",
        icon: Icons.Resume,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Western Union",
      href: "https://www.westernunion.com/in/en/home.html",
      badges: [],
      location: "Hybrid",
      title: "Associate Software Engineer",
      logoUrl: "/wu.png",
      start: "Aug 2025",
      end: "Present",
      description: {
        intro:
          "Building WUPOS, the platform Western Union agents use to send and pay out money, in a network of 360,000 active locations and 285M+ transfers a year.",
        points: [
          "Resolved 25+ critical production bugs, saving $150K-$200K in revenue and cutting MTTR by 35% through permanent fixes and hot patches.",
          "Patched an FX rate computation error affecting 100+ live transactions, and fixed the Angular UI and SSO defects that had blocked agents within 1 business day.",
          "Work on event-driven microservices with Kafka, and migrated services to Java 17 and Spring Boot 3, cutting runtime costs by 20%.",
          "Built a natural-language-to-SQL tool on Elasticsearch that finds the right tables and columns, writes the query and runs it from a web UI.",
          "Built an AI code-review agent for pull requests, and MCP servers that connect AI assistants to Jira and Confluence.",
          "Building a RAG incident copilot over Confluence runbooks and past ServiceNow tickets that suggests causes and fixes with cited sources.",
          "Take part in system design discussions for high-availability, fault-tolerant microservices at production scale.",
        ],
      },
    },
    {
      company: "ViragVigyan",
      href: "https://viragvigyan.app",
      badges: [],
      location: "Remote",
      title: "Full Stack Developer",
      logoUrl: "/vv.jpg",
      start: "Dec 2024",
      end: "Jun 2025",
      description: {
        intro:
          "Shipped backend and full-stack features across several products at a remote startup.",
        points: [
          "Worked on a 56-endpoint Node.js, Express and MySQL backend for a warehouse platform: indents, agreements, invoices, disputes, and quarterly payments with GST and TDS.",
          "Built role-based access control across several user roles for a custom CRM, with Node.js services deployed to Linux servers over SSH.",
          "Built a movie publishing platform in React and TypeScript, with an admin dashboard, show times and Firebase login.",
          "Built React screens and connected the APIs for an inventory system, and shipped responsive client landing pages.",
          "Managed MySQL databases, and used Cloudflare Workers and R2 for scheduled jobs and file storage.",
        ],
      },
    },
    {
      company: "Nexus Software",
      href: "https://www.nexussoft.com/",
      badges: [],
      location: "Remote",
      title: "Java Developer Intern",
      logoUrl: "/nvidia.png",
      start: "Jan 2024",
      end: "Apr 2024",
      description: {
        intro: "Backend internship on Java applications.",
        points: [
          "Built and maintained booking management applications end to end in Core Java, JSP, Servlets and MySQL.",
          "Debugged production defects and improved reliability as part of an agile team.",
        ],
      },
    },
    {
      company: "Open Source",
      href: "https://github.com/Jitesh-Raghav",
      badges: [],
      location: "Remote",
      title: "Apache JMeter contributor, and author of my own tools",
      logoUrl: "/os.png",
      start: "Sep 2024",
      end: "Present",
      description:
        "Had a fix merged into Apache JMeter (pull request 6343). I also publish my own projects as open source, including NotMedium, a hand-picked index of 320 engineering blogs, a Spring Cloud microservices setup and a Python MCP server.",
    },
    {
      company: "Upwork",
      href: "https://github.com/Jitesh-Raghav",
      badges: [],
      location: "Remote",
      title: "Freelance Software Engineer",
      logoUrl: "/atomic.png",
      start: "Jun 2023",
      end: "Dec 2023",
      description: {
        intro: "Delivered full-stack client projects on my own, frontend and backend.",
        points: [
          "Built a movie recommendation platform in React with personalized content discovery and a responsive UI.",
          "Developed and deployed a URL shortener with link generation, expiry dates and redirects.",
        ],
      },
    },
  ],
  education: [
    // {
    //   school: "Buildspace",
    //   href: "https://buildspace.so",
    //   degree: "s3, s4, sf1, s5",
    //   logoUrl: "/buildspace.jpg",
    //   start: "2023",
    //   end: "2024",
    // },
    {
      school: "Army Institute of Technology, Pune",
      href: "https://www.aitpune.com/",
      degree: "B.Tech, Electronics and Telecommunication Engineering",
      logoUrl: "/ait.jpeg",
      start: "2021",
      end: "2025",
    },
    // {
    //   school: "Wilfrid Laurier University",
    //   href: "https://wlu.ca",
    //   degree: "Bachelor's Degree of Business Administration (BBA)",
    //   logoUrl: "/laurier.png",
    //   start: "2016",
    //   end: "2021",
    // },
    // {
    //   school: "International Baccalaureate",
    //   href: "https://ibo.org",
    //   degree: "IB Diploma",
    //   logoUrl: "/ib.png",
    //   start: "2012",
    //   end: "2016",
    // },
  ],
  projects: [
    {
      title: "GoRoam",
      href: "https://www.goroam.world",
      dates: "Jun 2025 - Present",
      active: true,
      description:
        "AI trip planner that turns one sentence into a day-by-day plan with places, costs and stays. Day 1 loads first while parallel workers write the rest. Has an AI concierge, WhatsApp daily plans, offline access and payments that survive a repeated webhook.",
      technologies: [
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "Prisma",
        "OpenAI API",
        "Dodo Payments",
        "Google Places",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.goroam.world",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/GoRoam",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "/goro.mp4",
    },
    {
      title: "PrepSlay",
      href: "https://prepslay.vercel.app",
      dates: "Jun 2025 - Present",
      active: true,
      description:
        "AI interviewer that works by voice. It writes questions from the job description, holds a live call with the candidate, then scores them on four skills. Recruiters share a link and get the report. Runs on credit-based payments.",
      technologies: [
        "Next.js",
        "JavaScript",
        "Vapi",
        "Deepgram",
        "OpenRouter",
        "Supabase",
        "Tailwind CSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://prepslay.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/PrepSlay.io",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "/prep.mp4",
    },
    {
      title: "Reserv",
      href: "https://github.com/Jitesh-Raghav/Ticket-Booking-Concurrent",
      dates: "Sep 2024",
      active: true,
      description:
        "Movie ticket booking API, built for the moment two people want the same seat. It locks the seats and creates the booking in one SERIALIZABLE transaction, so no seat is ever sold twice.",
      technologies: [
        "Java 17",
        "Spring Boot 3",
        "Spring Data JPA",
        "MySQL",
        "Maven",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/Ticket-Booking-Concurrent",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/ticket.png",
      video: "",
    },
    {
      title: "ProAssign",
      href: "https://proassign.vercel.app/",
      dates: "Feb 2024",
      active: true,
      description:
        "Project and bug tracker where teams create projects, assign issues, comment, invite members and chat. Paid plans run through Razorpay.",
      technologies: [
        "Java",
        "Spring Boot",
        "React",
        "Redux",
        "MySQL",
        "Razorpay",
        "Tailwind CSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://proassign.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/ProAssign-FE",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "/nn.mp4",
    },
    {
      title: "KwikReels",
      href: "https://kwik-reels.vercel.app",
      dates: "2025",
      active: true,
      description:
        "AI video maker. The script, voice-over, captions, images and final render run as separate background steps that retry on their own. Supports cinematic, watercolor, cartoon, graphic and anime styles, with credit-based payments.",
      technologies: [
        "Next.js",
        "JavaScript",
        "Inngest",
        "Convex",
        "Gemini",
        "Deepgram",
        "Remotion",
      ],
      links: [
        {
          type: "Website",
          href: "https://kwik-reels.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/KwikReels",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "/kwik.mp4",
    },
    {
      title: "CramIt",
      href: "https://www.cramit.site",
      dates: "2025 - Present",
      active: true,
      description:
        "AI learning companion that turns any topic into a short course of flashcards, then quizzes you until it sticks. Runs on credit-based payments.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Prisma",
        "OAuth",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.cramit.site",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "/cramit.mp4",
    },
    {
      title: "Zypher",
      href: "#",
      dates: "Sep 2024",
      active: true,
      description:
        "Trading platform with 45+ REST APIs for wallets, buy and sell orders, watchlists and admin-approved withdrawals. Sign-in uses JWT, Google and email OTP, and wallet top-ups run through Razorpay and Stripe.",
      technologies: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "MySQL",
        "Razorpay",
        "Stripe",
        "React",
      ],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "Spring Cloud Microservices",
      href: "https://github.com/Jitesh-Raghav/Microservices",
      dates: "Feb 2024 - Jul 2024",
      active: true,
      description:
        "Two services behind an API gateway, with Eureka discovery, load-balanced OpenFeign calls and a config server that updates settings over RabbitMQ without a restart.",
      technologies: [
        "Java",
        "Spring Cloud Gateway",
        "Eureka",
        "OpenFeign",
        "RabbitMQ",
        "MySQL",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/Microservices",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Siegel",
      href: "https://siegel.live",
      dates: "2026 - Present",
      active: true,
      description:
        "Turns Stripe invoices into German e-invoices (ZUGFeRD and XRechnung). Signed webhooks feed a Postgres job queue, and a worker creates and validates each file before it is sent. In early access.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Stripe API",
        "PostgreSQL",
        "Docker",
      ],
      links: [
        {
          type: "Website",
          href: "https://siegel.live",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "MCP Server",
      href: "#",
      dates: "Jul 2025",
      active: true,
      description:
        "Python MCP server that turns web pages and PDFs into clean Markdown for a WhatsApp AI assistant, behind bearer-token auth.",
      technologies: [
        "Python",
        "FastMCP",
        "Pydantic",
        "httpx",
      ],
      links: [],
      image: "",
      video: "",
    },
    {
      title: "NotMedium",
      href: "https://notmedium-self.vercel.app/",
      dates: "Jul 2025 - Present",
      active: true,
      description:
        "320 engineering blogs from tech companies, picked by hand and searchable in one place.",
      technologies: [
        "Next.js",
        "JavaScript",
        "Tailwind CSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://notmedium-self.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/NotMedium",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/blogmed.png",
      video: "",
    },
    {
      title: "Chirper-X",
      href: "https://github.com/Jitesh-Raghav/Chirper-X-Backend",
      dates: "2024",
      active: true,
      description:
        "Micro-blogging app with posts, replies, reposts, likes and follows. Spring Boot REST API with Spring Security and JWT login, and a React front end.",
      technologies: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "JWT",
        "React",
        "Redux",
        "MySQL",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/Chirper-X-Backend",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "/chirp.mp4",
    },
    {
      title: "Drawscribe.io",
      href: "https://drawscribe-io.vercel.app/",
      dates: "Aug 2024 - Nov 2024",
      active: true,
      description:
        "Drawing and guessing game. A Spring Boot API handles players, rooms, rounds, words, messages and scores, with a React canvas on top.",
      technologies: [
        "Java",
        "Spring Boot",
        "MySQL",
        "React",
        "Konva",
        "Tailwind CSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://drawscribe-io.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/DrawScribe.io",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "/draw.mp4",
    },
    {
      title: "DocHouse",
      href: "https://chromewebstore.google.com/detail/dochouse/bfiklficoamhlojcefkjaeamidnlbgbj",
      dates: "2024",
      active: true,
      description:
        "Chrome extension that converts 7+ file types to PDF: Word, PowerPoint, Excel, text and images. A Spring Boot service does the work with Apache POI, iText and PDFBox.",
      technologies: [
        "Java",
        "Spring Boot",
        "Apache POI",
        "iText",
        "PDFBox",
        "JavaScript",
      ],
      links: [
        {
          type: "Website",
          href: "https://chromewebstore.google.com/detail/dochouse/bfiklficoamhlojcefkjaeamidnlbgbj",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/DocHouse-SpringBoot",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "/doc.mp4",
    },
    {
      title: "BigYikes.js",
      href: "https://bigyikes-js.vercel.app/",
      dates: "Nov 2024 - Dec 2024",
      active: true,
      description:
        "An open-source tool for creating AI-driven, short-form videos. Choose templates, character voices, and generate stunning videos instantly with a simple prompt.",
      technologies: [
        "React",  
        "Typescript",
        "Tailwind CSS", 
        "Aceternity UI",
        "GPT API",
        "ElevenLabs API",
        "Ffmpeg"
      ],
      links: [
        {
          type: "Website",
          href: "https://bigyikes-js.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/BigYikes.js",
          icon: <Icons.github className="size-3" />,
        },
      ],
       image: "",
      video:
        "/big.mp4",
    },
    {
      title: "Blitzkrieg",
      href: "https://blitzkrieg-beryl.vercel.app/",
      dates: "Sept 2024 - Oct 2024",
      active: true,
      description:
        "A cloud IDE built with React, CodeMirror, Tailwind, and Judge0. It enables real-time code execution, syntax highlighting, and supports multiple languages for seamless coding directly in the browser.",
      technologies: [
        "React", "Redux","Tailwind CSS", "Code Mirror", "Judge0",
      ],
      links: [
        {
          type: "Website",
          href: "https://blitzkrieg-beryl.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/Blitzkrieg",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/blitz.png",
       video: "",
    },
    {
      title: "minuteURL",
      href: "https://minute-url.vercel.app/",
      dates: "Nov 2023",
      active: true,
      description:
        "URL shortener in Spring Boot with hashed short links, expiry dates and redirects.",
      technologies: [
        "Java",
        "Spring Boot",
        "MySQL",
        "JavaScript",
      ],
      links: [
        {
          type: "Website",
          href: "https://minute-url.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/MinuteURL-Backend",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "/url.mp4",
    },
    {
      title: "Memic",
      href: "https://memic-five.vercel.app",
      dates: "July 2025",
      active: true,
      description:
        "An open-source tool for creating viral memes with the help of thousands of trending meme templates from all over the internet.",
      technologies: [
        "Next.js",  
        "Typescript",
        "Tailwind CSS", 
        "React Motion",
        "Zustand",
        "HTML5Canvas",
      ],
      links: [
        {
          type: "Website",
          href: "https://memic-five.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/memic",
          icon: <Icons.github className="size-3" />,
        },
      ],
       image: "/memdk.PNG",
      video:
        "",
    },
    {
      title: "Multithreaded WebServer",
      href: "https://github.com/Jitesh-Raghav/Multithreaded-WebServer",
      dates: "2024",
      active: true,
      description:
        "A Java socket server written twice, single-threaded and with a thread per connection, to compare the two under load in JMeter.",
      technologies: [
        "Java",
        "Multithreading",
        "JMeter",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/Multithreaded-WebServer",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "/server.mp4",
    },
    {
      title: "NetflixGPT",
      href: "https://github.com/Jitesh-Raghav/Netflix-GPT",
      dates: "April 2024",
      active: true,
      description:
        "Movie finder that turns a mood or a prompt into a list of films, using the OpenAI and TMDB APIs.",
      technologies: [
        "React",
        "Redux",
        "OpenAI API",
        "TMDB API",
        "Firebase",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/Netflix-GPT",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "/netf.mp4",
    },
    {
      title: "FarMore",
      href: "https://farmore.vercel.app/",
      dates: "April 2024",
      active: true,
      description:
    "A crop management platform that recommends ideal crops for optimal yield based on weather, temperature, soil type, and rainfall, supporting efficient and sustainable farming." ,       technologies: [
          "React", "Raspberry Pi", "Sensors", "WeatherAPIs"
      ],
      links: [
        {
          type: "Website",
          href: "https://farmore.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Jitesh-Raghav/AgriMaster",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video:
        "farm.mp4",
    },
  ],
  hackathons: [
    {
      title: "Java-Zero to First Job",
      dates: "June, 2023",
      location: "Udemy",
      description:
        "Learned and implemented core Java concepts, advanced Java topics, and Java 8 features, including exception handling, collections, and multithreading.",
      image:
        "/java.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [],
    },
    {
      title: "Spring 6 and Spring Boot 3",
      dates: "Oct, 2023",
      location: "Udemy",
      description:
        "Gained expertise in Spring 6 and Spring Boot 3, focusing on building RESTful APIs, dependency injection, and application configuration.",
      image:
        "/spring.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [],
    },
    {
      title: "Building real time REST APIs",
      dates: "Nov, 2023",
      location: "Udemy",
      description:
        "Explored the principles of REST architecture, learned to create real-time APIs, and implemented a Blog application.",
      icon: "public",
      image:
        "/rest.png",
      links: [],
    },
    {
      title: "Microservices and Spring Cloud",
      dates: "Feb, 2024",
      location: "Udemy",
      description:
        "Studied microservices architecture and Spring Cloud, focusing on building scalable applications, service discovery, and API gateways.",
      image:
        "/micro.png",
      // links: [
      //   {
      //     title: "Github",
      //     icon: <Icons.github className="h-4 w-4" />,
      //     href: "https://github.com/cryptotrends/cryptotrends",
      //   },
      // ],
    },
    {
      title: "Namaste JavaScript",
      dates: "Jan, 2024",
      location: "NamasteDev",
      description:
        "Acquired foundational and advanced JavaScript skills, including ES6 features, asynchronous programming, and DOM manipulation techniques.",
         image:
        "/js.png",
      win: "Best Data Hack",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2018/white.svg",
      // links: [
      //   {
      //     title: "Devpost",
      //     icon: <Icons.globe className="h-4 w-4" />,
      //     href: "https://devpost.com/software/my6footprint",
      //   },
      //   {
      //     title: "ML",
      //     icon: <Icons.github className="h-4 w-4" />,
      //     href: "https://github.com/Wallet6/my6footprint-machine-learning",
      //   },
      //   {
      //     title: "iOS",
      //     icon: <Icons.github className="h-4 w-4" />,
      //     href: "https://github.com/Wallet6/CarbonWallet",
      //   },
      //   {
      //     title: "Server",
      //     icon: <Icons.github className="h-4 w-4" />,
      //     href: "https://github.com/Wallet6/wallet6-server",
      //   },
      // ],
    },
    {
      title: "Namaste React",
      dates: "Jan, 2024 - March, 2024",
      location: "Namaste Dev",
      image:
        "/react.png",
      description:
        "Learned React fundamentals, including components, state management, hooks, and routing, while building interactive web applications.",  
      // links: [
      //   {
      //     title: "Organization",
      //     icon: <Icons.github className="h-4 w-4" />,
      //     href: "https://github.com/ethdocnet",
      //   },
      // ],
    },
    {
      title: "Next.js 15 Course",
      dates: "Sept, 2024",
      location: "freeCodeCamp",
      description:
        "Studied Next.js 15 features, including server-side rendering, static site generation, and API routes for building performant web applications.",
      image:
        "/next.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      // links: [
      //   {
      //     title: "Streamer Source",
      //     icon: <Icons.github className="h-4 w-4" />,
      //     href: "https://github.com/justinmichaud/htn2017",
      //   },
      //   {
      //     title: "Client Source",
      //     icon: <Icons.github className="h-4 w-4" />,
      //     href: "https://github.com/dillionverma/RTSPClient",
      //   },
      // ],
    },
    {
      title: "System Design for Beginners",
      dates: "May, 2024",
      location: "freeCodeCamp",
      description:
       "Learned system design principles, focusing on scalable architecture, database design, and performance optimization for software systems.",      image:
        "/sys.jpeg",
      win: "1st Place Winner",
      // links: [
      //   {
      //     title: "Article",
      //     icon: <Icons.globe className="h-4 w-4" />,
      //     href: "https://syncedreview.com/2017/06/26/global-ai-hackathon-in-toronto/",
      //   },
      //   {
      //     title: "Source",
      //     icon: <Icons.github className="h-4 w-4" />,
      //     href: "https://github.com/TinySamosas/",
      //   },
      // ],
    },
     {
      title: "Harkirat Cohort 3.0",
      dates: "March, 2025",
      location: "100xDevs.com",
      description:
       "Took part in Harkirat's Web Dev, DevOps and Blockchain cohort 3.0",      image:
        "/cohort.webp",
      win: "1st Place Winner",
      
    },
     {
      title: "System Design for Beginners By Arpit Bhayani",
      dates: "May, 2025",
      location: "arpitbhayani.me",
      description:
       "Brushed up on some of the important system design concepts important for deeper understanding of scalable systems.",      image:
        "/abh.jpeg",
      win: "1st Place Winner",
     
    },
     {
      title: "LLD by Concept & Coding",
      dates: "April, 2026",
      location: "YouTube",
      description:
       "Learned low level design in deep with Design Patterns and real problems",      image:
        "/lld.webp",
      win: "1st Place Winner",
    },
     {
      title: "Frontend System Design Course",
      dates: "June, 2026",
      location: "LearnersBucket",
      description:
       "Deepdived in frontend system design to master frontend and machine coding rounds",      image:
        "/lb.png",
      win: "1st Place Winner",
    },



    // {
    //   title: "McGill AI for Social Innovation Hackathon",
    //   dates: "June 17th - 18th, 2017",
    //   location: "Montreal, Quebec",
    //   description:
    //     "Developed realtime facial microexpression analyzer using AI",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/ai-for-social-good.jpg",
    //   links: [],
    // },
    // {
    //   title: "Open Source Circular Economy Days Hackathon",
    //   dates: "June 10th, 2017",
    //   location: "Toronto, Ontario",
    //   description:
    //     "Developed a custom admin interface for food waste startup <a href='http://genecis.co/'>Genecis</a> to manage their data and provide analytics.",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/open-source-circular-economy-days.jpg",
    //   win: "1st Place Winner",
    //   links: [
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/dillionverma/genecis",
    //     },
    //   ],
    // },
    // {
    //   title: "Make School's Student App Competition 2017",
    //   dates: "May 19th - 21st, 2017",
    //   location: "International",
    //   description: "Improved PocketDoc and submitted to online competition",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/make-school-hackathon.png",
    //   win: "Top 10 Finalist | Honourable Mention",
    //   links: [
    //     {
    //       title: "Medium Article",
    //       icon: <Icons.globe className="h-4 w-4" />,
    //       href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
    //     },
    //     {
    //       title: "Devpost",
    //       icon: <Icons.globe className="h-4 w-4" />,
    //       href: "https://devpost.com/software/pocketdoc-react-native",
    //     },
    //     {
    //       title: "YouTube",
    //       icon: <Icons.youtube className="h-4 w-4" />,
    //       href: "https://www.youtube.com/watch?v=XwFdn5Rmx68",
    //     },
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/dillionverma/pocketdoc-react-native",
    //     },
    //   ],
    // },
    // {
    //   title: "HackMining",
    //   dates: "May 12th - 14th, 2017",
    //   location: "Toronto, Ontario",
    //   description: "Developed neural network to optimize a mining process",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-mining.png",
    //   links: [],
    // },
    // {
    //   title: "Waterloo Equithon",
    //   dates: "May 5th - 7th, 2017",
    //   location: "Waterloo, Ontario",
    //   description:
    //     "Developed Pocketdoc, an app in which you take a picture of a physical wound, and the app returns common solutions or cures to the injuries or diseases.",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/waterloo-equithon.png",
    //   links: [
    //     {
    //       title: "Devpost",
    //       icon: <Icons.globe className="h-4 w-4" />,
    //       href: "https://devpost.com/software/pocketdoc-react-native",
    //     },
    //     {
    //       title: "YouTube",
    //       icon: <Icons.youtube className="h-4 w-4" />,
    //       href: "https://www.youtube.com/watch?v=XwFdn5Rmx68",
    //     },
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/dillionverma/pocketdoc-react-native",
    //     },
    //   ],
    // },
    // {
    //   title: "SpaceApps Waterloo",
    //   dates: "April 28th - 30th, 2017",
    //   location: "Waterloo, Ontario",
    //   description:
    //     "Developed Earthwatch, a web application which allows users in a plane to virtually see important points of interest about the world below them. They can even choose to fly away from their route and then fly back if they choose. Special thanks to CesiumJS for providing open source world and plane models.",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/space-apps.png",
    //   links: [
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/dillionverma/earthwatch",
    //     },
    //   ],
    // },
    // {
    //   title: "MHacks 9",
    //   dates: "March 24th - 26th, 2017",
    //   location: "Ann Arbor, Michigan",
    //   description:
    //     "Developed Super Graphic Air Traffic, a VR website made to introduce people to the world of air traffic controlling. This project was built completely using THREE.js as well as a node backend server.",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/mhacks-9.png",
    //   mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
    //   links: [
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/dillionverma/threejs-planes",
    //     },
    //   ],
    // },
    // {
    //   title: "StartHacks I",
    //   dates: "March 4th - 5th, 2017",
    //   location: "Waterloo, Ontario",
    //   description:
    //     "Developed at StartHacks 2017, Recipic is a mobile app which allows you to take pictures of ingredients around your house, and it will recognize those ingredients using ClarifAI image recognition API and return possible recipes to make. Recipic recieved 1st place at the hackathon for best pitch and hack.",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/starthacks.png",
    //   win: "1st Place Winner",
    //   mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
    //   links: [
    //     {
    //       title: "Source (Mobile)",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/mattBlackDesign/recipic-ionic",
    //     },
    //     {
    //       title: "Source (Server)",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/mattBlackDesign/recipic-rails",
    //     },
    //   ],
    // },
    // {
    //   title: "QHacks II",
    //   dates: "February 3rd - 5th, 2017",
    //   location: "Kingston, Ontario",
    //   description:
    //     "Developed a mobile game which enables city-wide manhunt with random lobbies",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/qhacks.png",
    //   mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
    //   links: [
    //     {
    //       title: "Source (Mobile)",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/dillionverma/human-huntr-react-native",
    //     },
    //     {
    //       title: "Source (API)",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/mattBlackDesign/human-huntr-rails",
    //     },
    //   ],
    // },
    // {
    //   title: "Terrible Hacks V",
    //   dates: "November 26th, 2016",
    //   location: "Waterloo, Ontario",
    //   description:
    //     "Developed a mock of Windows 11 with interesting notifications and functionality",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/terrible-hacks-v.png",
    //   links: [
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/justinmichaud/TerribleHacks2016-Windows11",
    //     },
    //   ],
    // },
    // {
    //   title: "Portal Hackathon",
    //   dates: "October 29, 2016",
    //   location: "Kingston, Ontario",
    //   description:
    //     "Developed an internal widget for uploading assignments using Waterloo's portal app",
    //   image:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/portal-hackathon.png",
    //   links: [
    //     {
    //       title: "Source",
    //       icon: <Icons.github className="h-4 w-4" />,
    //       href: "https://github.com/UWPortalSDK/crowmark",
    //     },
    //   ],
    // },
  ],
} as const;






