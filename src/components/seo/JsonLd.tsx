import React from "react";
import { profileData } from "@/data/profile";
import { projectsData } from "@/data/projects";
import { engineeringInsightsData } from "@/data/insights";

export function JsonLd() {
  const latestModified =
    engineeringInsightsData[0]?.publishedAt || new Date().toISOString().split("T")[0];
  const baseUrl = "https://0xdevprabhu.vercel.app";

  // 1. Person Schema (Primary Authoritative Entity for Prabhu P / @0xdevprabhu)
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${baseUrl}/#person`,
    name: profileData.name,
    alternateName: [
      "0xdevprabhu",
      "Prabhu P.",
      "devprabhu",
      "Prabhu Sivakasi",
      "Prabhu P Developer",
    ],
    jobTitle: [
      "Elite Full Stack Developer",
      "Full Stack Developer",
      "Freelance Web Developer",
      "LAMP Stack Specialist",
      "AI Web Applications Engineer",
    ],
    description:
      "Prabhu P (@0xdevprabhu) is an Elite Full Stack Developer, Certified LAMP Stack Specialist & Freelance Web Developer in Sivakasi, Tamil Nadu, building scalable SaaS systems, Next.js interfaces, PHP/MySQL platforms, and AI applications.",
    url: baseUrl,
    image: `${baseUrl}/profile.webp`,
    email: `mailto:${profileData.email}`,
    telephone: profileData.phone,
    gender: "Male",
    nationality: {
      "@type": "Country",
      name: "India",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Sivakasi",
      addressRegion: "Tamil Nadu",
      postalCode: "626123",
      addressCountry: "IN",
    },
    homeLocation: {
      "@type": "Place",
      name: profileData.location,
      geo: {
        "@type": "GeoCoordinates",
        latitude: "9.4533",
        longitude: "77.7946",
      },
    },
    worksFor: {
      "@type": "Organization",
      name: profileData.company,
      url: "https://www.noxlay.com/",
      sameAs: ["https://www.noxlay.com/"],
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "PSN College of Engineering and Technology (Anna University)",
    },
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "AWS Academy Cloud Architecting (60 hours)",
        credentialCategory: "certificate",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "TCS iON NQT - IT (70.30% Score)",
        credentialCategory: "assessment",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "CADD Expert - React JS",
        credentialCategory: "certificate",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Noxlay Cyber Tech - Full Stack & Frontend Developer",
        credentialCategory: "certificate",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Gradtwin - Machine Learning Intern",
        credentialCategory: "certificate",
      },
    ],
    knowsAbout: [
      "Full Stack Web Development",
      "LAMP Stack (Linux, Apache, MySQL, PHP)",
      "Next.js & React",
      "TypeScript & JavaScript",
      "Tailwind CSS",
      "RESTful APIs & Backend Architecture",
      "Artificial Intelligence & LLM Integration",
      "Stockfish AI Chess Engine",
      "E-Commerce Architecture & Payment Gateways",
      "Relational Database Design (MySQL)",
      "Web Security (SQLi, XSS, CSRF Protection)",
    ],
    sameAs: [
      "https://github.com/0xdevprabhu",
      "https://www.linkedin.com/in/0xdevprabhu",
      "https://www.instagram.com/in__prabhu/",
      "https://www.youtube.com/@PrabhuP-s9l",
      "https://wa.me/919344095995",
    ],
  };

  // 2. WebSite Schema (Explicit short Site Name "Prabhu P" for Google SERP Site Name override)
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: "Prabhu P",
    alternateName: [
      "0xdevprabhu",
      "Prabhu P - Elite Full Stack Developer",
      "Prabhu P Portfolio",
    ],
    description:
      "Official portfolio of Prabhu P (@0xdevprabhu) - Elite Full Stack Developer & Freelance Web Developer in Sivakasi, India.",
    publisher: {
      "@id": `${baseUrl}/#person`,
    },
    inLanguage: ["en-US", "ta-IN"],
  };

  // 3. BreadcrumbList Schema (Clean 3-level hierarchy for Google SERP Breadcrumb trail)
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${baseUrl}/#breadcrumbs`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Prabhu P",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Elite Full Stack Developer",
        item: `${baseUrl}/#about`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Portfolio & Projects",
        item: `${baseUrl}/#projects`,
      },
    ],
  };

  // 4. SiteNavigationElement Schema (Helps Google understand portfolio sections & sitelinks)
  const siteNavigationSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${baseUrl}/#navigation`,
    name: "Portfolio Navigation",
    itemListElement: [
      {
        "@type": "SiteNavigationElement",
        position: 1,
        name: "Home",
        url: `${baseUrl}/#home`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 2,
        name: "About Me",
        url: `${baseUrl}/#about`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 3,
        name: "Skills & GitHub",
        url: `${baseUrl}/#skills`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 4,
        name: "Experience & Education",
        url: `${baseUrl}/#experience`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 5,
        name: "Featured Projects",
        url: `${baseUrl}/#projects`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 6,
        name: "Certifications",
        url: `${baseUrl}/#certifications`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 7,
        name: "Contact & Hire",
        url: `${baseUrl}/#contact`,
      },
    ],
  };

  // 5. ProfessionalService Schema (Local & Freelance SEO)
  const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${baseUrl}/#service`,
    name: "Prabhu P (@0xdevprabhu) - Elite Full Stack & Freelance Web Developer",
    image: `${baseUrl}/profile.webp`,
    description:
      "Freelance web development, custom business websites, LAMP stack engineering, e-commerce solutions, Next.js apps, and AI web portals by Prabhu P in Sivakasi, Tamil Nadu, India.",
    url: baseUrl,
    telephone: "+919344095995",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sivakasi",
      addressLocality: "Sivakasi",
      addressRegion: "Tamil Nadu",
      postalCode: "626123",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "9.4533",
      longitude: "77.7946",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    areaServed: [
      "Sivakasi",
      "Virudhunagar",
      "Madurai",
      "Tamil Nadu",
      "India",
      "Remote Worldwide",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Freelance Web & Software Development Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Freelance Custom Business Website Development in Sivakasi",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "E-Commerce & Payment Gateway Web Development",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Next.js, React, PHP & MySQL Full Stack Engineering",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Chatbot & Generative AI Web Integrations",
          },
        },
      ],
    },
    founder: {
      "@id": `${baseUrl}/#person`,
    },
  };

  // 6. ItemList Schema for Featured Projects
  const projectsListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Portfolio Projects by Prabhu P",
    description:
      "Production web platforms, freelance client portals, and AI tools developed by Prabhu P (@0xdevprabhu).",
    numberOfItems: projectsData.length,
    itemListElement: projectsData.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: project.title,
        description: project.description,
        applicationCategory: "WebApplication",
        operatingSystem: "Web Browser",
        url: project.liveUrl,
        author: {
          "@id": `${baseUrl}/#person`,
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
      },
    })),
  };

  // 7. FAQPage Schema (Strengthens AEO featured snippets & GEO AI citations)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Who is Prabhu P (0xdevprabhu)?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Prabhu P (@0xdevprabhu) is an Elite Full Stack Developer, Certified LAMP Stack Specialist, and Freelance Web Developer based in Sivakasi, Tamil Nadu, India, specializing in PHP, Laravel, MySQL, Next.js, React, and AI web applications.",
        },
      },
      {
        "@type": "Question",
        name: "Is Prabhu P available for freelance web development in Sivakasi or remotely?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Prabhu P is available as a Freelance Web Developer in Sivakasi, Tamil Nadu and for remote clients worldwide — building custom business websites, e-commerce stores, B2B estimation portals, SaaS platforms, and AI chatbots.",
        },
      },
      {
        "@type": "Question",
        name: "What notable web projects has Prabhu P built?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Notable projects by Prabhu P include ZipZap Jobs Portal, ChessMate AI (powered by Stockfish 19 UCI & Next.js), Grocerzap.in, Sirenpyro.in, Factory Buddy, SmartMenu, Niranya Fashions, and enterprise portals at Noxlay Cyber Tech.",
        },
      },
      {
        "@type": "Question",
        name: "What is Prabhu P's primary tech stack?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Prabhu P's stack includes Next.js, React, TypeScript, Tailwind CSS, PHP 8, Laravel, MySQL, Linux, Apache, REST APIs, Python, Google Gemini API, and GitHub Actions CI/CD.",
        },
      },
      {
        "@type": "Question",
        name: "What education and certifications does Prabhu P hold?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Prabhu P holds a B.E. in Computer Science and Engineering from PSN College of Engineering and Technology (Anna University). His certifications include AWS Academy Cloud Architecting (60 hrs), TCS iON NQT - IT (70.30%), CADD Expert React JS, Noxlay Full Stack & Frontend, and Gradtwin ML Internship.",
        },
      },
      {
        "@type": "Question",
        name: "How can I contact or hire Prabhu P?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can contact Prabhu P by emailing 0xdevprabhu@gmail.com, calling or messaging on WhatsApp at +91 93440 95995, or submitting a message or offer letter at https://0xdevprabhu.vercel.app/#contact.",
        },
      },
      {
        "@type": "Question",
        name: "Where can I download Prabhu P's resume?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Prabhu P's latest resume PDF can be downloaded directly at https://0xdevprabhu.vercel.app/assets/documents/Prabhu_P_Resume.pdf.",
        },
      },
    ],
  };

  // 8. ProfilePage Schema (Directly linking the WebPage to Person, Breadcrumbs & Primary Image)
  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${baseUrl}/#webpage`,
    url: baseUrl,
    dateModified: latestModified,
    name: "Prabhu P - Elite Full Stack Developer | 0xdevprabhu",
    description:
      "Official portfolio of Prabhu P (@0xdevprabhu) - Elite Full Stack Developer & Freelance Web Developer in Sivakasi featuring client web platforms, AI tools, and technical credentials.",
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${baseUrl}/profile.webp`,
    },
    isPartOf: {
      "@id": `${baseUrl}/#website`,
    },
    about: {
      "@id": `${baseUrl}/#person`,
    },
    mainEntity: {
      "@id": `${baseUrl}/#person`,
    },
    breadcrumb: {
      "@id": `${baseUrl}/#breadcrumbs`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalServiceSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
    </>
  );
}
