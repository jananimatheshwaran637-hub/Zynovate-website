/**
 * ZYNOVATE TECHNOLOGIES — Editable Site Configuration
 * Update company settings, course fees/durations, services, projects,
 * achievements, and FAQs here. Live MySQL Admin Dashboard records
 * automatically override these defaults when the backend is connected.
 */
export const DEFAULT_SETTINGS = {
  "company_name": "ZYNOVATE TECHNOLOGIES",
  "tagline": "Learn • Build • Deploy",
  "vision_motto": "Your Vision, Our Development.",
  "growth_motto": "Your Growth, Our Technology.",
  "website_url": "https://zynovatetechnologies.com",
  "primary_phone": "9344603824",
  "secondary_phone": "9360742844",
  "whatsapp_number": "9344603824",
  "email": "zynovatetechnologys@gmail.com",
  "hero_heading": "BUILD YOUR FUTURE WITH ZYNOVATE TECHNOLOGIES",
  "hero_subtitle": "Learn Practical Skills. Build Real-World Projects. Develop Your Future.",
  "about_intro": "Zynovate Technologies is a dedicated IT Training and Software Development company empowering learners with practical, project-driven engineering skills while building modern, scalable web and software solutions for growing businesses.",
  "about_mission": "To deliver hands-on, industry-aligned technical training and reliable custom web development solutions built with clean engineering standards.",
  "about_vision": "Your Vision, Our Development — helping students become confident builders and helping businesses thrive with fast, secure digital products.",
  "about_teaching_approach": "Every session focuses on writing real code, debugging live, solving practical business problems, and deploying working projects rather than memorizing slides.",
  "project_highlight_banner": "Successfully Delivered a Project Worth ₹50,000+",
  "footer_description": "Practical IT Training & Custom Web Development — Learn • Build • Deploy.",
  "social_instagram": "https://www.instagram.com/zynovatetechnologies?hvrq=MnF4OGd3ZmdqdHg3",
  "social_linkedin": "https://linkedin.com",
  "social_youtube": "https://www.youtube.com/@zynovatetechnologies"
};
export const DEFAULT_COURSES = [
  {
    "id": 1,
    "title": "Python Full Stack Development",
    "slug": "python-full-stack-development",
    "category": "Full Stack Development",
    "icon_key": "fullstack",
    "short_description": "End-to-end web application development using HTML, CSS, JavaScript, React, Python, Django/Flask, REST APIs, and MySQL databases with real-world deployment.",
    "duration": "Configurable — Contact for Current Batch Duration",
    "fees": "Configurable — Contact for Fee Details",
    "learning_mode": "Online & Classroom (Configurable)",
    "level": "Beginner to Industry-Ready",
    "syllabus": [
      "Module 1: Web Foundations — HTML5, CSS3, Responsive Design & Bootstrap/Tailwind",
      "Module 2: Modern JavaScript (ES6+), DOM Manipulation & Async Programming",
      "Module 3: Frontend Development with React Components, Hooks & Routing",
      "Module 4: Core & Advanced Python Programming with OOP Concepts",
      "Module 5: Backend Engineering with Django / Flask & REST API Architecture",
      "Module 6: Database Design, CRUD Operations & Integration with MySQL",
      "Module 7: Authentication, Security Best Practices & Cloud Deployment"
    ],
    "technologies": [
      "HTML5",
      "CSS3",
      "Bootstrap",
      "JavaScript",
      "React",
      "Python",
      "Django",
      "MySQL",
      "REST API",
      "Git"
    ],
    "projects": [
      "Responsive Business Portfolio & Enquiry Management Platform",
      "Full-Stack E-Commerce Store with Cart, Checkout & Admin Dashboard",
      "REST API-Driven Task & Client Management Web Application"
    ],
    "skills": [
      "Full-stack web architecture & MVC/MVT design patterns",
      "RESTful API creation and frontend-backend integration",
      "Relational database schema design and SQL query optimization",
      "Version control with Git & production deployment workflows"
    ],
    "career_opportunities": [
      "Python Full Stack Developer",
      "Backend Python / Django Developer",
      "Web Application Developer",
      "Junior Software Engineer"
    ],
    "outcomes": [
      "Build and deploy complete database-backed web applications from scratch",
      "Design clean APIs and responsive user interfaces",
      "Graduate with real-world portfolio projects ready for technical interviews"
    ]
  },
  {
    "id": 2,
    "title": "Java Full Stack Development",
    "slug": "java-full-stack-development",
    "category": "Full Stack Development",
    "icon_key": "fullstack",
    "short_description": "Master enterprise-grade full-stack development combining Core Java, Spring Boot, RESTful Microservices, MySQL, and modern responsive frontend engineering.",
    "duration": "Configurable — Contact for Current Batch Duration",
    "fees": "Configurable — Contact for Fee Details",
    "learning_mode": "Online & Classroom (Configurable)",
    "level": "Beginner to Industry-Ready",
    "syllabus": [
      "Module 1: Frontend Essentials — HTML5, CSS3, Bootstrap & JavaScript",
      "Module 2: React UI Engineering, State Management & API Consumption",
      "Module 3: Core Java, OOP Principles, Collections & Exception Handling",
      "Module 4: JDBC, SQL & Relational Database Design with MySQL",
      "Module 5: Spring Boot, Spring Data JPA & RESTful Web Services",
      "Module 6: Authentication, Role-Based Access Control & Testing",
      "Module 7: Packaging, Deployment & Real-World Project Delivery"
    ],
    "technologies": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Core Java",
      "Spring Boot",
      "Hibernate/JPA",
      "MySQL",
      "REST API",
      "Git"
    ],
    "projects": [
      "Enterprise Inventory & Billing Management System",
      "Role-Based Student & Course Portal with Spring Boot REST API",
      "Customer Order & Notification Web Application"
    ],
    "skills": [
      "Object-oriented Java architecture and clean layered backend code",
      "Spring Boot REST API development and JPA persistence",
      "Responsive frontend integration with modern JavaScript & React",
      "Debugging, API testing with Postman, and deployment readiness"
    ],
    "career_opportunities": [
      "Java Full Stack Developer",
      "Java Backend / Spring Boot Developer",
      "Enterprise Application Developer",
      "Software Engineer"
    ],
    "outcomes": [
      "Architect scalable backend services with Java & Spring Boot",
      "Connect relational MySQL databases with modern frontend interfaces",
      "Demonstrate enterprise-ready codebases in your developer portfolio"
    ]
  },
  {
    "id": 3,
    "title": "MERN Full Stack Development",
    "slug": "mern-full-stack-development",
    "category": "Full Stack Development",
    "icon_key": "fullstack",
    "short_description": "Build fast, modern JavaScript applications across the entire stack using MongoDB, Express.js, React, and Node.js with production authentication and APIs.",
    "duration": "Configurable — Contact for Current Batch Duration",
    "fees": "Configurable — Contact for Fee Details",
    "learning_mode": "Online & Classroom (Configurable)",
    "level": "Beginner to Industry-Ready",
    "syllabus": [
      "Module 1: Semantic HTML5, Modern CSS3, Tailwind CSS & Responsive Layouts",
      "Module 2: Deep-Dive JavaScript (ES6+, Closures, Promises, Async/Await)",
      "Module 3: React Ecosystem — Hooks, Context API, React Router & State Patterns",
      "Module 4: Node.js Runtime & Express.js REST API Engineering",
      "Module 5: MongoDB Schema Design, Mongoose ODM & Aggregations",
      "Module 6: JWT Authentication, Security Middleware & File Uploads",
      "Module 7: Full-Stack Integration, Performance Tuning & Deployment"
    ],
    "technologies": [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "JWT",
      "REST API",
      "Git"
    ],
    "projects": [
      "Real-Time Business Dashboard & CRM Application",
      "Full-Stack E-Commerce Platform with Admin CMS",
      "Interactive Booking & Enquiry Management Web App"
    ],
    "skills": [
      "End-to-end JavaScript engineering across browser and server",
      "Component-driven React UI architecture and API integration",
      "NoSQL data modeling with MongoDB and secure Express APIs",
      "Production build optimization and deployment workflows"
    ],
    "career_opportunities": [
      "MERN Stack Developer",
      "Frontend React Developer",
      "Node.js Backend Developer",
      "Full Stack JavaScript Engineer"
    ],
    "outcomes": [
      "Ship production-grade single-page applications backed by Node & MongoDB",
      "Implement secure authentication, form validation, and admin panels",
      "Build a verified GitHub portfolio of full-stack JavaScript projects"
    ]
  },
  {
    "id": 4,
    "title": "Data Analytics",
    "slug": "data-analytics",
    "category": "Data Analytics",
    "icon_key": "analytics",
    "short_description": "Master end-to-end business analytics with Excel, SQL, Python, and Power BI—covering data cleaning, exploratory analysis, visualizations, and executive dashboards.",
    "duration": "Configurable — Contact for Current Batch Duration",
    "fees": "Configurable — Contact for Fee Details",
    "learning_mode": "Online & Classroom (Configurable)",
    "level": "Beginner to Job-Ready",
    "syllabus": [
      "Module 1: Excel for Data Analytics — Cleaning, Formulas, PivotTables & Reports",
      "Module 2: SQL & MySQL — Queries, Joins, Subqueries, CTEs & Aggregations",
      "Module 3: Python for Data Analysis — NumPy & Pandas DataFrames",
      "Module 4: Data Cleaning, Transformation & Handling Missing/Dirty Data",
      "Module 5: Exploratory Data Analysis (EDA) & Statistical Foundations",
      "Module 6: Data Visualization with Matplotlib, Seaborn & Storytelling",
      "Module 7: Power BI Data Modeling, DAX Measures & Interactive Dashboards",
      "Module 8: End-to-End Real-World Business Analytics Capstone Projects"
    ],
    "technologies": [
      "Microsoft Excel",
      "SQL / MySQL",
      "Python",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Power BI",
      "DAX"
    ],
    "projects": [
      "Sales & Revenue Performance Interactive Power BI Dashboard",
      "Customer Churn & Retention Exploratory Analysis in Python & SQL",
      "Retail Operations & Inventory KPI Reporting Suite"
    ],
    "skills": [
      "Data cleaning, wrangling, and validation across raw datasets",
      "Complex SQL querying for business intelligence reporting",
      "Statistical interpretation and visual data storytelling",
      "Executive dashboard design and KPI tracking in Power BI & Excel"
    ],
    "career_opportunities": [
      "Data Analyst",
      "Business Intelligence (BI) Analyst",
      "MIS & Reporting Analyst",
      "Operations / Marketing Analyst"
    ],
    "outcomes": [
      "Transform messy raw spreadsheets and databases into actionable insights",
      "Build interactive multi-page dashboards in Power BI and Excel",
      "Present data-driven recommendations backed by real-world projects"
    ]
  },
  {
    "id": 5,
    "title": "AI & Machine Learning",
    "slug": "ai-machine-learning",
    "category": "AI & Machine Learning",
    "icon_key": "aiml",
    "short_description": "Learn practical AI and Machine Learning from fundamentals to real-world model building—covering Python for AI/ML, data preprocessing, supervised/unsupervised models, and evaluation.",
    "duration": "Configurable — Contact for Current Batch Duration",
    "fees": "Configurable — Contact for Fee Details",
    "learning_mode": "Online & Classroom (Configurable)",
    "level": "Beginner to Intermediate",
    "syllabus": [
      "Module 1: Python for AI/ML — NumPy, Pandas, SciPy & Visualization",
      "Module 2: Machine Learning Fundamentals & Core Mathematical Intuition",
      "Module 3: Data Preprocessing, Scaling, Encoding & Feature Engineering",
      "Module 4: Supervised Learning — Regression & Classification Algorithms",
      "Module 5: Unsupervised Learning — Clustering & Dimensionality Reduction",
      "Module 6: Model Evaluation Metrics, Cross-Validation & Hyperparameter Tuning",
      "Module 7: Real-World ML Pipelines & Model Deployment Basics"
    ],
    "technologies": [
      "Python",
      "NumPy",
      "Pandas",
      "Scikit-Learn",
      "Matplotlib",
      "Jupyter Notebook",
      "Machine Learning Pipelines"
    ],
    "projects": [
      "House Price & Demand Forecasting Regression Model",
      "Customer Segmentation & Classification Pipeline",
      "End-to-End Predictive Model Deployed with a Web Interface"
    ],
    "skills": [
      "Structuring real datasets for machine learning workflows",
      "Selecting, training, and tuning supervised and unsupervised models",
      "Evaluating accuracy, precision, recall, F1-score, and RMSE",
      "Avoiding overfitting and building reproducible ML pipelines"
    ],
    "career_opportunities": [
      "Junior Machine Learning Engineer",
      "AI / ML Developer",
      "Data Science Associate",
      "Predictive Analytics Specialist"
    ],
    "outcomes": [
      "Build end-to-end machine learning models from raw data to evaluation",
      "Understand model trade-offs, validation strategies, and feature engineering",
      "Showcase applied AI/ML projects in notebooks and web demos"
    ]
  },
  {
    "id": 6,
    "title": "Programming Languages (Python, Java & C)",
    "slug": "programming-languages",
    "category": "Programming Languages",
    "icon_key": "programming",
    "short_description": "Build an unshakable foundation in coding with Python, Java, and C—focusing on programming fundamentals, problem solving, logic building, hands-on practice, and mini projects.",
    "duration": "Configurable — Contact for Current Batch Duration",
    "fees": "Configurable — Contact for Fee Details",
    "learning_mode": "Online & Classroom (Configurable)",
    "level": "Absolute Beginner to Strong Coder",
    "syllabus": [
      "Module 1: Programming Fundamentals — Variables, Data Types, Control Flow & Loops",
      "Module 2: C Programming — Functions, Arrays, Pointers, Structures & Memory Basics",
      "Module 3: Core Java — Classes, Objects, Inheritance, Polymorphism & Collections",
      "Module 4: Python Programming — Data Structures, Functions, File Handling & Modules",
      "Module 5: Logic Building, Algorithmic Thinking & Pattern/Coding Drills",
      "Module 6: Problem Solving, Debugging Strategies & Clean Code Habits",
      "Module 7: Hands-On Practice Lab & Multi-Language Mini Projects"
    ],
    "technologies": [
      "Python",
      "Java",
      "C",
      "VS Code",
      "Git Basics",
      "Problem Solving & Logic"
    ],
    "projects": [
      "Console-Based Banking & Account Ledger System in C / Java",
      "Student Grade & Record Management Application in Python",
      "Logic & Algorithm Practice Challenge Portfolio"
    ],
    "skills": [
      "Strong computational thinking and step-by-step logic building",
      "Fluency across procedural (C), OOP (Java), and modern scripting (Python)",
      "Debugging, tracing execution flow, and writing maintainable code",
      "Confidence to progress into Full Stack, Data Analytics, or AI/ML"
    ],
    "career_opportunities": [
      "Software Developer Trainee",
      "Junior Programmer",
      "Technical Intern",
      "Strong Foundation for Campus & Technical Assessments"
    ],
    "outcomes": [
      "Write clean, bug-free programs independently in Python, Java, and C",
      "Break down complex coding problems into structured algorithms",
      "Complete practical mini projects reinforcing core language concepts"
    ]
  },
  {
    "id": 7,
    "title": "Advanced Excel",
    "slug": "advanced-excel",
    "category": "Advanced Excel",
    "icon_key": "excel",
    "short_description": "Become a spreadsheet power user—mastering advanced formulas and functions, PivotTables, charts, interactive dashboards, automation basics, macros, and real-world business examples.",
    "duration": "Configurable — Contact for Current Batch Duration",
    "fees": "Configurable — Contact for Fee Details",
    "learning_mode": "Online & Classroom (Configurable)",
    "level": "Beginner to Advanced",
    "syllabus": [
      "Module 1: Data Structuring, Validation, Conditional Formatting & Cleaning",
      "Module 2: Advanced Formulas & Functions (XLOOKUP, VLOOKUP, INDEX-MATCH, IF/IFS, SUMIFS)",
      "Module 3: PivotTables, PivotCharts, Slicers & Dynamic Grouping",
      "Module 4: Business Charts, Visual Hierarchy & Interactive KPI Dashboards",
      "Module 5: Automation Basics, Recording & Editing Macros (VBA Intro)",
      "Module 6: Real-World Finance, Sales, HR & Inventory Reporting Examples"
    ],
    "technologies": [
      "Microsoft Excel",
      "XLOOKUP / INDEX-MATCH",
      "PivotTables",
      "Power Query Basics",
      "Macros & VBA Intro",
      "KPI Dashboards"
    ],
    "projects": [
      "Automated Monthly Sales & Profit Interactive Excel Dashboard",
      "HR Attendance, Payroll & Performance Tracker Workbook",
      "Macro-Assisted Invoice & Inventory Summary Tool"
    ],
    "skills": [
      "Writing nested lookup, logical, text, and date formulas accurately",
      "Summarizing large datasets rapidly with PivotTables and Slicers",
      "Designing clean, executive-ready interactive Excel dashboards",
      "Automating repetitive spreadsheet tasks with basic Macros"
    ],
    "career_opportunities": [
      "MIS Executive",
      "Excel & Reporting Specialist",
      "Business Operations Coordinator",
      "Junior Data / Finance Analyst"
    ],
    "outcomes": [
      "Save hours of manual spreadsheet work with formulas and automation",
      "Build dynamic business dashboards using real-world datasets",
      "Apply industry-standard Excel techniques immediately in office roles"
    ]
  },
  {
    "id": 8,
    "title": "Python Development",
    "slug": "python-development",
    "category": "Python Development",
    "icon_key": "python",
    "short_description": "Go from Python basics to advanced application engineering—mastering OOP concepts, API development, automation scripting, hands-on projects, and real-world applications.",
    "duration": "Configurable — Contact for Current Batch Duration",
    "fees": "Configurable — Contact for Fee Details",
    "learning_mode": "Online & Classroom (Configurable)",
    "level": "Beginner to Advanced",
    "syllabus": [
      "Module 1: Python Basics — Syntax, Data Types, Control Flow & Functions",
      "Module 2: Intermediate Python — Comprehensions, Decorators, Generators & File I/O",
      "Module 3: Object-Oriented Programming (OOP) — Classes, Inheritance, Encapsulation & Design",
      "Module 4: Working with Databases, JSON, Environment Variables & External Packages",
      "Module 5: API Development & Integration with Flask / FastAPI / Django REST",
      "Module 6: Testing, Error Handling, Logging & Scripting Automation",
      "Module 7: Hands-On Projects & Real-World Python Applications"
    ],
    "technologies": [
      "Python 3",
      "OOP",
      "Flask / FastAPI",
      "REST APIs",
      "MySQL / SQLite",
      "Postman",
      "Git"
    ],
    "projects": [
      "RESTful Backend API Service with Database Persistence",
      "Automated Data Processing & File Management Utility",
      "Real-World Web / Automation Application in Python"
    ],
    "skills": [
      "Writing modular, idiomatic, production-quality Python code",
      "Designing maintainable software using Object-Oriented Programming",
      "Building and consuming RESTful APIs and third-party integrations",
      "Developing practical automation scripts and backend services"
    ],
    "career_opportunities": [
      "Python Developer",
      "Backend API Developer",
      "Automation Engineer",
      "Junior Software Developer"
    ],
    "outcomes": [
      "Master Python from fundamentals to advanced OOP and API engineering",
      "Build real-world backend APIs and practical Python applications",
      "Prepare confidently for Python developer roles and freelance projects"
    ]
  }
];
export const DEFAULT_SERVICES = [
  {
    "id": 1,
    "title": "Business Website Development",
    "slug": "business-website-development",
    "category": "Web & E-Commerce",
    "icon_key": "business",
    "overview": "Professional, responsive corporate and business websites engineered to establish credibility and generate leads.",
    "description": "We design and develop custom business websites tailored to your brand identity, target audience, and conversion goals—fast, mobile-friendly, and search-ready.",
    "features": [
      "Custom brand-aligned UI/UX design",
      "100% responsive layout across mobile, tablet & desktop",
      "Lead capture forms & WhatsApp quick-connect",
      "On-page SEO structure & fast page load speed"
    ],
    "benefits": [
      "Builds immediate trust and professional online presence",
      "Converts visitors into qualified phone, email, and WhatsApp enquiries",
      "Scales easily as your services and team grow"
    ],
    "technologies": [
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "JavaScript",
      "React",
      "Node.js"
    ],
    "process": [
      "1. Discuss & Scope",
      "2. Wireframe & UI Design",
      "3. Responsive Development",
      "4. Cross-Device Testing",
      "5. Launch & Handover"
    ],
    "deliverables": [
      "Complete Responsive Website",
      "Contact & Enquiry Integration",
      "Basic On-Page SEO Setup",
      "Deployment & Source Code Handover"
    ]
  },
  {
    "id": 2,
    "title": "E-Commerce Website Development",
    "slug": "e-commerce-website-development",
    "category": "Web & E-Commerce",
    "icon_key": "ecommerce",
    "overview": "Secure, conversion-focused online stores with seamless product browsing, cart management, and checkout flows.",
    "description": "Launch or scale your online store with custom e-commerce architecture featuring product catalogs, inventory management, secure payments, and order tracking.",
    "features": [
      "Dynamic product catalog, filters & search",
      "Shopping cart, wishlist & streamlined checkout",
      "Payment gateway & order management dashboard",
      "Mobile-first shopping experience & invoice generation"
    ],
    "benefits": [
      "Sell products 24/7 across local and national markets",
      "Streamline inventory, pricing, and order tracking from one panel",
      "Reduce cart abandonment with fast, intuitive checkout UX"
    ],
    "technologies": [
      "React",
      "Node.js",
      "Python / Django",
      "MySQL",
      "Payment APIs",
      "Tailwind CSS"
    ],
    "process": [
      "1. Catalog & Flow Planning",
      "2. Storefront UI/UX Design",
      "3. Cart, Checkout & Admin Build",
      "4. Payment & Security QA",
      "5. Store Launch & Training"
    ],
    "deliverables": [
      "Customer Storefront",
      "Admin Product & Order Panel",
      "Payment Gateway Integration",
      "SSL & Production Deployment"
    ]
  },
  {
    "id": 3,
    "title": "Web Application Development",
    "slug": "web-application-development",
    "category": "Apps & Software",
    "icon_key": "webapp",
    "overview": "Custom full-stack web applications engineered for dashboards, SaaS tools, booking systems, and internal portals.",
    "description": "We build interactive, database-driven web applications tailored to complex workflows—featuring role-based access, real-time analytics, and scalable REST APIs.",
    "features": [
      "Role-based authentication & user management",
      "Interactive dashboards, tables & real-time filters",
      "RESTful API architecture & relational database design",
      "Modular, maintainable full-stack codebase"
    ],
    "benefits": [
      "Replaces scattered spreadsheets with one centralized web platform",
      "Improves operational visibility and team productivity",
      "Designed to handle growing users and data cleanly"
    ],
    "technologies": [
      "React",
      "Node.js",
      "Express",
      "Python",
      "Django",
      "MySQL",
      "MongoDB"
    ],
    "process": [
      "1. Requirements & Architecture",
      "2. Database & UI Prototyping",
      "3. Full-Stack Engineering",
      "4. Functional & Load Testing",
      "5. Cloud Deployment"
    ],
    "deliverables": [
      "Production Web Application",
      "Admin & User Portals",
      "API Documentation",
      "Database Schema & Deployment"
    ]
  },
  {
    "id": 4,
    "title": "Website Redesign",
    "slug": "website-redesign",
    "category": "Web & E-Commerce",
    "icon_key": "redesign",
    "overview": "Modernize outdated websites with a fresh visual identity, mobile responsiveness, and faster performance.",
    "description": "Transform your legacy website into a modern, high-converting digital storefront while preserving your brand equity, key content, and search rankings.",
    "features": [
      "Complete UX audit & visual refresh",
      "Mobile-first responsive restructuring",
      "Speed optimization & cleaner code architecture",
      "Improved CTA placement and conversion paths"
    ],
    "benefits": [
      "Eliminates bounce rates caused by slow or outdated layouts",
      "Elevates brand perception against modern competitors",
      "Increases enquiries without changing your core business model"
    ],
    "technologies": [
      "React",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "JavaScript",
      "SEO Audits"
    ],
    "process": [
      "1. Current Site Audit",
      "2. Modern UI Concept",
      "3. Rebuild & Content Migration",
      "4. SEO & Speed Verification",
      "5. Seamless Go-Live"
    ],
    "deliverables": [
      "Redesigned Responsive Website",
      "Performance Audit Report",
      "Redirect & SEO Preservation",
      "Launch Support"
    ]
  },
  {
    "id": 5,
    "title": "CMS Website Development",
    "slug": "cms-website-development",
    "category": "Web & E-Commerce",
    "icon_key": "cms",
    "overview": "Easy-to-manage websites with intuitive admin panels so your team can update pages, blogs, and media effortlessly.",
    "description": "We build WordPress and custom CMS-powered websites that give non-technical teams full control over content publishing, banners, courses, or service listings.",
    "features": [
      "User-friendly admin dashboard for content edits",
      "Custom page templates & media library management",
      "Role permissions for editors and administrators",
      "SEO-friendly URLs, metadata & blog support"
    ],
    "benefits": [
      "Update text, images, and offers anytime without developer dependency",
      "Publish blogs and announcements quickly to grow organic traffic",
      "Lower ongoing content management costs"
    ],
    "technologies": [
      "WordPress",
      "Custom React + Node CMS",
      "PHP",
      "MySQL",
      "REST API"
    ],
    "process": [
      "1. Content Model Planning",
      "2. Theme / Admin Design",
      "3. CMS Setup & Customization",
      "4. Security & Usability QA",
      "5. Launch & Admin Walkthrough"
    ],
    "deliverables": [
      "CMS-Powered Website",
      "Admin Login & Role Setup",
      "Editable Page Templates",
      "Quick-Start Admin Guide"
    ]
  },
  {
    "id": 6,
    "title": "Landing Page Development",
    "slug": "landing-page-development",
    "category": "Web & E-Commerce",
    "icon_key": "landing",
    "overview": "High-converting campaign and product landing pages built for ads, launches, courses, and lead generation.",
    "description": "Focused, fast-loading landing pages designed around a single conversion objective—combining persuasive layout hierarchy, social proof, and instant lead capture.",
    "features": [
      "Conversion-focused hero, benefits & CTA layout",
      "Instant enquiry form & WhatsApp lead capture",
      "Ultra-fast load speed optimized for ad traffic",
      "Analytics & conversion tracking readiness"
    ],
    "benefits": [
      "Maximizes return on ad spend for social and search campaigns",
      "Captures leads cleanly without navigation distractions",
      "Quick turnaround for seasonal promotions and launches"
    ],
    "technologies": [
      "React",
      "HTML5",
      "Tailwind CSS",
      "Framer Motion",
      "Analytics Hooks"
    ],
    "process": [
      "1. Campaign Goal Alignment",
      "2. High-Impact Wireframe",
      "3. Responsive Build & Animations",
      "4. Form & Speed Testing",
      "5. Campaign Launch"
    ],
    "deliverables": [
      "Responsive Landing Page",
      "Connected Lead Form / WhatsApp CTA",
      "Speed-Optimized Assets",
      "Tracking Readiness"
    ]
  },
  {
    "id": 7,
    "title": "API Integration",
    "slug": "api-integration",
    "category": "Integrations & Automation",
    "icon_key": "api",
    "overview": "Connect your website or app seamlessly with third-party REST APIs, CRMs, payment gateways, and cloud services.",
    "description": "We architect reliable, secure API integrations that synchronize data between your frontend, backend, external SaaS platforms, and communication tools.",
    "features": [
      "REST & Webhook integration architecture",
      "Secure token/key management via environment variables",
      "Error handling, retries & request validation",
      "Data mapping between external APIs and your database"
    ],
    "benefits": [
      "Eliminates manual copy-pasting between disconnected tools",
      "Unlocks payments, messaging, maps, and CRM automation",
      "Maintains reliable uptime with proper logging and error handling"
    ],
    "technologies": [
      "Node.js",
      "Express",
      "Python",
      "REST APIs",
      "Webhooks",
      "JSON",
      "OAuth/JWT"
    ],
    "process": [
      "1. API Documentation Review",
      "2. Integration Architecture",
      "3. Secure Implementation",
      "4. Sandbox & Edge-Case Testing",
      "5. Production Cutover"
    ],
    "deliverables": [
      "Working API Integration Module",
      "Secure Env Config Template",
      "Error & Webhook Handling",
      "Integration Documentation"
    ]
  },
  {
    "id": 8,
    "title": "WhatsApp Business Integration",
    "slug": "whatsapp-business-integration",
    "category": "Integrations & Automation",
    "icon_key": "whatsapp",
    "overview": "Connect visitors and customers directly to your business on WhatsApp—from click-to-chat widgets to Business Platform API workflows.",
    "description": "Streamline customer enquiries, lead routing, and business notifications via WhatsApp. Official API automation features depend on WhatsApp Business Platform configuration, permissions, and required approvals.",
    "features": [
      "Floating WhatsApp button & Click-to-WhatsApp CTAs",
      "Form-to-WhatsApp pre-filled enquiry routing",
      "WhatsApp Business Platform / API webhook integration",
      "Template-based order, appointment & enquiry notifications"
    ],
    "benefits": [
      "Responds to leads faster on the messaging app customers already use",
      "Reduces missed enquiries with structured pre-filled details",
      "Scales customer communication with approved automation workflows"
    ],
    "technologies": [
      "WhatsApp Click-to-Chat",
      "WhatsApp Business Platform API",
      "Webhooks",
      "Node.js",
      "MySQL"
    ],
    "process": [
      "1. Communication Flow Mapping",
      "2. Widget / API Setup Guidance",
      "3. Form & Webhook Integration",
      "4. Template & Sandbox Testing",
      "5. Live Deployment"
    ],
    "deliverables": [
      "WhatsApp Chat & Lead Integration",
      "Structured Message Templates",
      "Webhook / Backend Connector (if API tier)",
      "Setup & Usage Guide"
    ]
  },
  {
    "id": 9,
    "title": "Custom Software Development",
    "slug": "custom-software-development",
    "category": "Apps & Software",
    "icon_key": "software",
    "overview": "Tailor-made software systems designed around your exact business rules, billing flows, and operational needs.",
    "description": "When off-the-shelf tools don't fit your workflow, we engineer custom software applications—from institute management and billing portals to internal ERP modules.",
    "features": [
      "Custom workflow & business logic implementation",
      "Multi-role dashboards & access permissions",
      "Automated reporting, PDF/CSV exports & audit trails",
      "Scalable database & modular backend design"
    ],
    "benefits": [
      "Fits your exact operational process without workarounds",
      "You own the software without perpetual per-seat SaaS lock-in",
      "Adaptable to future business expansion and integrations"
    ],
    "technologies": [
      "Python",
      "Django",
      "Java",
      "Spring Boot",
      "React",
      "Node.js",
      "MySQL"
    ],
    "process": [
      "1. Workflow Discovery",
      "2. System & DB Architecture",
      "3. Iterative Development",
      "4. User Acceptance Testing",
      "5. Deployment & Onboarding"
    ],
    "deliverables": [
      "Custom Software Solution",
      "Database & Admin Controls",
      "Export & Reporting Features",
      "Technical Documentation"
    ]
  },
  {
    "id": 10,
    "title": "Mobile Application Development",
    "slug": "mobile-application-development",
    "category": "Apps & Software",
    "icon_key": "mobile",
    "overview": "Responsive cross-platform mobile applications and progressive web apps engineered for smooth Android and iOS experiences.",
    "description": "Bring your services directly to customers' smartphones with clean UI, API-powered data sync, push notification readiness, and reliable performance.",
    "features": [
      "Cross-platform mobile UI for Android & iOS",
      "Secure API integration & offline-friendly handling",
      "Push notifications & real-time updates",
      "App store build readiness & testing"
    ],
    "benefits": [
      "Increases repeat engagement directly on customers' mobile devices",
      "Single shared codebase reduces development time and cost",
      "Connects seamlessly with your existing web backend"
    ],
    "technologies": [
      "React Native",
      "Progressive Web Apps (PWA)",
      "REST APIs",
      "Node.js",
      "Firebase / MySQL"
    ],
    "process": [
      "1. App Flow & Feature Spec",
      "2. Mobile UI Prototyping",
      "3. App & API Development",
      "4. Device Compatibility Testing",
      "5. Build Delivery & Store Prep"
    ],
    "deliverables": [
      "Cross-Platform Mobile App Build",
      "Connected Backend APIs",
      "Tested UI Screens",
      "Deployment & Store Submission Guide"
    ]
  },
  {
    "id": 11,
    "title": "Payment Gateway Integration",
    "slug": "payment-gateway-integration",
    "category": "Integrations & Automation",
    "icon_key": "payment",
    "overview": "Secure online payment acceptance supporting UPI, cards, net banking, and automated payment verification webhooks.",
    "description": "Integrate trusted payment gateways into your e-commerce store, course portal, or booking system with server-side signature verification and transaction logging.",
    "features": [
      "UPI, Debit/Credit Card & Net Banking support",
      "Server-side payment verification & webhook handling",
      "Transaction status tracking & receipt generation",
      "Test/sandbox & live environment configuration"
    ],
    "benefits": [
      "Accept instant online payments securely from customers",
      "Prevents tampered payment states with backend verification",
      "Maintains clean transaction records for accounting"
    ],
    "technologies": [
      "Razorpay / Stripe / PayU APIs",
      "Node.js",
      "Python",
      "Webhooks",
      "MySQL"
    ],
    "process": [
      "1. Gateway Account Readiness",
      "2. Checkout Flow Design",
      "3. Server-Side API & Webhook Build",
      "4. Sandbox Transaction Testing",
      "5. Live Key Activation"
    ],
    "deliverables": [
      "Integrated Checkout Flow",
      "Verified Webhook Handler",
      "Transaction Log Table",
      "Environment Key Setup Guide"
    ]
  },
  {
    "id": 12,
    "title": "Business Process Automation",
    "slug": "business-process-automation",
    "category": "Integrations & Automation",
    "icon_key": "automation",
    "overview": "Automate repetitive business tasks—lead routing, reporting, notifications, and spreadsheet workflows—to save hours every week.",
    "description": "We identify manual bottlenecks and build reliable Python scripts, web hooks, and backend automations that keep your leads, invoices, and reports running smoothly.",
    "features": [
      "Automated lead capture to database & notifications",
      "Scheduled data processing & CSV/Excel report generation",
      "Email & messaging trigger workflows",
      "Custom internal workflow scripts & API bridges"
    ],
    "benefits": [
      "Reduces human errors in repetitive data entry",
      "Frees your team to focus on high-value client work",
      "Delivers faster response times for customers and operations"
    ],
    "technologies": [
      "Python",
      "Node.js",
      "REST APIs",
      "Webhooks",
      "Cron Jobs",
      "Excel / SQL"
    ],
    "process": [
      "1. Bottleneck Mapping",
      "2. Automation Blueprint",
      "3. Script / Workflow Development",
      "4. Dry-Run & Edge Testing",
      "5. Live Monitoring Setup"
    ],
    "deliverables": [
      "Automated Workflow / Scripts",
      "Error Logging & Alerts",
      "Configuration File",
      "Operations Handover"
    ]
  },
  {
    "id": 13,
    "title": "Database Integration",
    "slug": "database-integration",
    "category": "Integrations & Automation",
    "icon_key": "database",
    "overview": "Structured relational and NoSQL database design, migration, and backend integration for reliable, fast data operations.",
    "description": "We architect clean schemas, parameterized queries, indexing strategies, and secure API layers for MySQL, PostgreSQL, and MongoDB applications.",
    "features": [
      "Normalized schema design & indexing",
      "SQL injection-safe parameterized queries",
      "Data migration & structured backup scripts",
      "High-speed filtering, search & reporting queries"
    ],
    "benefits": [
      "Keeps business data accurate, consistent, and fast to retrieve",
      "Prevents data loss and performance bottlenecks as records grow",
      "Simplifies analytics, exports, and admin dashboards"
    ],
    "technologies": [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "SQL",
      "Node.js",
      "Python"
    ],
    "process": [
      "1. Data Requirements Audit",
      "2. ER Schema Modeling",
      "3. Migration & Query Engineering",
      "4. Integrity & Speed Testing",
      "5. Production Deployment"
    ],
    "deliverables": [
      "Production Schema SQL / Models",
      "Integrated Data Access Layer",
      "Seed & Migration Scripts",
      "Backup Recommendations"
    ]
  },
  {
    "id": 14,
    "title": "Website Hosting and Deployment",
    "slug": "website-hosting-and-deployment",
    "category": "Growth, Cloud & Support",
    "icon_key": "hosting",
    "overview": "End-to-end domain setup, cloud/VPS deployment, SSL configuration, and production build pipelines for reliable uptime.",
    "description": "We take your frontend, backend API, and database from local development to a live, HTTPS-secured production environment with clean environment configuration.",
    "features": [
      "Domain DNS, SSL/HTTPS & reverse proxy setup",
      "Frontend & Node/Python backend production deployment",
      "Database provisioning & environment variable hardening",
      "Automated build & zero-hassle deployment documentation"
    ],
    "benefits": [
      "Eliminates confusing server and DNS configuration headaches",
      "Ensures encrypted HTTPS connections for user trust and SEO",
      "Provides a repeatable workflow for future updates"
    ],
    "technologies": [
      "Linux / Nginx",
      "Vercel / Netlify",
      "Render / VPS / Cloud",
      "SSL / HTTPS",
      "PM2",
      "Git"
    ],
    "process": [
      "1. Hosting Tier Selection",
      "2. Server & DB Provisioning",
      "3. Build & Env Deployment",
      "4. SSL & Health Verification",
      "5. Credentials Handover"
    ],
    "deliverables": [
      "Live Production Website",
      "HTTPS / SSL Configuration",
      "Deployment Runbook",
      "Server Environment Setup"
    ]
  },
  {
    "id": 15,
    "title": "SEO Optimization",
    "slug": "seo-optimization",
    "category": "Growth, Cloud & Support",
    "icon_key": "seo",
    "overview": "Technical and on-page SEO enhancements to improve search engine crawlability, rankings, and organic discoverability.",
    "description": "We optimize site structure, semantic headings, meta tags, Open Graph metadata, sitemaps, mobile usability, and page speed to help customers find your business organically.",
    "features": [
      "Meta titles, descriptions & structured semantic HTML",
      "XML sitemap, robots.txt & canonical URL setup",
      "Image alt text & mobile usability optimization",
      "Core Web Vitals & search console readiness"
    ],
    "benefits": [
      "Improves visibility on Google for local and service keywords",
      "Drives sustainable, non-paid organic traffic over time",
      "Enhances how your links preview when shared on social media"
    ],
    "technologies": [
      "Semantic HTML5",
      "Schema / JSON-LD",
      "Sitemaps",
      "Google Search Console",
      "Lighthouse"
    ],
    "process": [
      "1. Technical SEO Audit",
      "2. Keyword & Metadata Mapping",
      "3. On-Page & Schema Implementation",
      "4. Crawl & Speed Check",
      "5. Search Console Handover"
    ],
    "deliverables": [
      "Optimized Meta & Heading Structure",
      "Sitemap & Robots Configuration",
      "SEO Audit Checklist",
      "Indexing Verification"
    ]
  },
  {
    "id": 16,
    "title": "Website Performance Optimization",
    "slug": "website-performance-optimization",
    "category": "Growth, Cloud & Support",
    "icon_key": "performance",
    "overview": "Speed up slow websites through asset compression, code splitting, caching, and Core Web Vitals optimization.",
    "description": "Fast websites retain users and convert better. We profile bottlenecks across images, JavaScript bundles, CSS, and API queries to deliver snappy load times.",
    "features": [
      "Image optimization, lazy loading & modern formats",
      "Bundle size reduction & code splitting",
      "Browser caching & asset compression headers",
      "Database query & API response time tuning"
    ],
    "benefits": [
      "Reduces visitor drop-off on mobile and slower networks",
      "Boosts SEO rankings through stronger Core Web Vitals",
      "Creates a smoother, more responsive user experience"
    ],
    "technologies": [
      "Vite / Bundlers",
      "Lighthouse",
      "Lazy Loading",
      "HTTP Caching",
      "SQL Indexing"
    ],
    "process": [
      "1. Speed & Bottleneck Profiling",
      "2. Asset & Code Optimization",
      "3. API / Query Tuning",
      "4. Before/After Benchmarking",
      "5. Production Release"
    ],
    "deliverables": [
      "Optimized Production Build",
      "Before & After Speed Report",
      "Caching Configuration",
      "Performance Best-Practices Guide"
    ]
  },
  {
    "id": 17,
    "title": "Security Enhancements",
    "slug": "security-enhancements",
    "category": "Growth, Cloud & Support",
    "icon_key": "security",
    "overview": "Harden your website and APIs against common web vulnerabilities with HTTPS, headers, input validation, and rate limiting.",
    "description": "Protect your business data and user enquiries with production security layers including Helmet headers, CORS controls, parameterized SQL queries, and authentication hardening.",
    "features": [
      "HTTP security headers & strict CORS policies",
      "Input validation, sanitization & spam honeypots",
      "Rate limiting & brute-force login protection",
      "Secure password hashing & environment secret isolation"
    ],
    "benefits": [
      "Minimizes risk of spam floods, SQL injection, and XSS attacks",
      "Protects admin dashboards and customer enquiry data",
      "Builds customer confidence with secure HTTPS transactions"
    ],
    "technologies": [
      "Helmet.js",
      "JWT & bcrypt",
      "Express Validator",
      "Rate Limiting",
      "HTTPS / SSL"
    ],
    "process": [
      "1. Security Surface Review",
      "2. Vulnerability Remediation",
      "3. Auth & API Hardening",
      "4. Verification Testing",
      "5. Security Checklist Delivery"
    ],
    "deliverables": [
      "Hardened Application Config",
      "Validation & Rate-Limit Rules",
      "Env Secret Isolation",
      "Security Summary Report"
    ]
  },
  {
    "id": 18,
    "title": "Website Maintenance and Support",
    "slug": "website-maintenance-and-support",
    "category": "Growth, Cloud & Support",
    "icon_key": "maintenance",
    "overview": "Ongoing technical support, dependency updates, backups, bug fixes, and content updates to keep your site running smoothly.",
    "description": "Focus on growing your business while we monitor uptime, apply security patches, fix bugs promptly, and handle periodic content or feature updates.",
    "features": [
      "Scheduled database & file backups",
      "Security patches & package updates",
      "Bug fixes, broken link checks & uptime monitoring",
      "Content updates, banner swaps & minor feature additions"
    ],
    "benefits": [
      "Prevents unexpected downtime and outdated plugin/package risks",
      "Gives you a reliable technical partner on call when needed",
      "Extends the lifespan and ROI of your website investment"
    ],
    "technologies": [
      "Git",
      "Monitoring Tools",
      "Automated Backups",
      "React / Node / MySQL Maintenance"
    ],
    "process": [
      "1. Baseline Health Check",
      "2. Backup & Monitoring Setup",
      "3. Scheduled Monthly Maintenance",
      "4. On-Demand Issue Resolution",
      "5. Periodic Status Summary"
    ],
    "deliverables": [
      "Regular Backup Routine",
      "Updated & Patched Codebase",
      "Priority Bug Resolution",
      "Maintenance Log"
    ]
  }
];
export const WHATSAPP_INTEGRATION_SERVICES = [
  {
    "title": "Floating WhatsApp Chat Button",
    "desc": "Always-accessible, responsive floating WhatsApp widget placed cleanly on every page so visitors can start a conversation in one tap."
  },
  {
    "title": "Click-to-WhatsApp Integration",
    "desc": "Context-aware buttons across course pages, service cards, and banners that open WhatsApp with a pre-filled topic message."
  },
  {
    "title": "WhatsApp Business Platform / API Integration",
    "desc": "Backend integration with the official WhatsApp Business Cloud API and webhooks for scalable, verified business messaging workflows."
  },
  {
    "title": "Automated Customer Notifications",
    "desc": "Trigger timely status alerts, service updates, and batch reminders directly to customers via approved WhatsApp message templates."
  },
  {
    "title": "Order Confirmation Messages",
    "desc": "Send instant purchase summaries, invoice references, and dispatch updates automatically when an e-commerce order is placed."
  },
  {
    "title": "Appointment Notifications",
    "desc": "Reduce no-shows with automated booking confirmations, schedule reminders, and rescheduling prompts for consultations or demo classes."
  },
  {
    "title": "Customer Enquiry Integration",
    "desc": "Connect website contact and quote forms to store leads securely in your database while routing structured enquiry summaries to WhatsApp."
  },
  {
    "title": "Lead Collection",
    "desc": "Capture structured prospect information—name, course or service interest, city, and budget—for faster follow-up and CRM tracking."
  },
  {
    "title": "Business Communication Automation",
    "desc": "Streamline routine replies, welcome messages, FAQ routing, and team handoffs so inquiries receive prompt, consistent responses."
  }
];
export const WORK_PROCESS_STEPS = [
  {
    "step": "01",
    "title": "Discuss",
    "desc": "Share your idea, business goals, target audience, and technical requirements in a structured discovery conversation."
  },
  {
    "step": "02",
    "title": "Design",
    "desc": "Create clean wireframes, responsive UI/UX layouts, and brand-aligned visual prototypes tailored to your users."
  },
  {
    "step": "03",
    "title": "Develop",
    "desc": "Engineer your website, web application, APIs, and database with clean, modular, and maintainable code."
  },
  {
    "step": "04",
    "title": "Test",
    "desc": "Verify functionality, cross-device responsiveness, form validation, speed, and security before release."
  },
  {
    "step": "05",
    "title": "Launch",
    "desc": "Deploy smoothly to production with HTTPS, domain setup, handover documentation, and ongoing support."
  }
];
export const FAQ_ITEMS = [
  {
    "q": "How can I check current course fees, batch timings, and duration?",
    "a": "Course fees, batch durations, and upcoming schedules are updated periodically based on track and learning mode (Online or Classroom). Click 'Enquire About Courses' or use the Course Enquiry form to receive the latest batch schedule and fee structure directly."
  },
  {
    "q": "Are courses available in both Online and Classroom modes?",
    "a": "Yes! Zynovate Technologies offers flexible Online (live interactive) and Classroom learning options depending on the program and batch schedule. You can choose your preferred mode directly in the Course Enquiry form."
  },
  {
    "q": "Do I need prior coding experience to join Full Stack, Data Analytics, or Python courses?",
    "a": "No prior coding background is mandatory for beginner tracks. Our courses start from core fundamentals and progress systematically through hands-on practice and real-world projects. You can indicate your current skill level (Beginner, Intermediate, or Advanced) when enquiring."
  },
  {
    "q": "How do I request a custom quote for a website or web application?",
    "a": "Click 'Request a Service Quote' anywhere on the site or select 'Request a Quote' inside any service detail view. Your selected service is automatically prefilled so our team can review your required features, timeline, and budget range and respond promptly."
  },
  {
    "q": "What is required to enable WhatsApp Business Platform / API automation?",
    "a": "Basic Click-to-WhatsApp buttons and floating chat widgets work immediately with any active WhatsApp Business number. Automated API notifications (order confirmations, appointment reminders, and webhook workflows) require official WhatsApp Business Platform configuration, Meta Business account permissions, and template approvals."
  },
  {
    "q": "Do you provide website hosting, deployment, and ongoing maintenance after launch?",
    "a": "Yes. Beyond design and development, we offer end-to-end hosting setup, SSL/HTTPS deployment, performance tuning, security enhancements, and ongoing website maintenance and support packages."
  }
];
export const DEFAULT_PROJECTS = [
  {
    "id": 1,
    "title": "Enterprise Business & Booking Web Platform",
    "category": "Full-Stack Web Application",
    "status": "Completed",
    "description": "Custom-engineered full-stack business platform featuring responsive UI, dynamic content management, enquiry routing, and database-backed admin controls.",
    "technologies": [
      "React",
      "Node.js",
      "Express",
      "MySQL",
      "Tailwind CSS"
    ],
    "project_value_inr": 50000,
    "live_demo_url": "",
    "image_url": ""
  },
  {
    "id": 2,
    "title": "E-Commerce Storefront & Order Dashboard",
    "category": "E-Commerce",
    "status": "Featured",
    "description": "Conversion-ready online store with dynamic catalog filtering, shopping cart, WhatsApp order enquiry integration, and inventory management dashboard.",
    "technologies": [
      "React",
      "Python",
      "Django",
      "MySQL",
      "REST API"
    ],
    "project_value_inr": 0,
    "live_demo_url": "",
    "image_url": ""
  },
  {
    "id": 3,
    "title": "Business Analytics & KPI Reporting Suite",
    "category": "Data Analytics",
    "status": "Completed",
    "description": "Interactive executive reporting system transforming multi-source operational data into clean SQL pipelines, Python analytics notebooks, and Power BI dashboards.",
    "technologies": [
      "Python",
      "SQL",
      "Power BI",
      "Advanced Excel",
      "Pandas"
    ],
    "project_value_inr": 0,
    "live_demo_url": "",
    "image_url": ""
  }
];
export const DEFAULT_ACHIEVEMENTS = [
  {
    "id": 2,
    "metric_key": "courses_tracks",
    "label": "Career-Focused Tracks",
    "numeric_value": 8,
    "prefix": "",
    "suffix": "+",
    "description": "Full Stack, Data Analytics, AI/ML, Python & Excel",
    "icon_key": "users"
  },
  {
    "id": 3,
    "metric_key": "web_services",
    "label": "Web & Software Services",
    "numeric_value": 18,
    "prefix": "",
    "suffix": "+",
    "description": "End-to-end development, APIs & WhatsApp integration",
    "icon_key": "rocket"
  },
  {
    "id": 4,
    "metric_key": "project_value",
    "label": "Project Delivery Value",
    "numeric_value": 50000,
    "prefix": "₹",
    "suffix": "+",
    "description": "Proven commercial web development delivery",
    "icon_key": "indian-rupee"
  }
];

/**
 * AI-Powered Promotional Video Showcase (Optional Code-Level Configuration)
 * Videos added via Admin Dashboard (/admin/videos) are stored in MySQL and
 * automatically displayed on the website. Developers can also add videos
 * directly below when running without the Admin Dashboard.
 */
export const DEFAULT_PROMO_VIDEOS = [];
