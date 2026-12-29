// Public portfolio content. Keep unavailable project links null until confirmed.
export const profile = {
  "name": "Eav Phearom",
  "email": "eavphearom168@gmail.com",
  "portrait": "/images/eav-phearom.jpg",
  "contactSocials": {
    "Facebook": "https://www.facebook.com/share/1dNwDfEeq8/?mibextid=wwXIfr",
    "TikTok": "https://www.tiktok.com/@phearom_eav"
  },
  "socials": {
    "GitHub": "https://github.com/eavphearom",
    "LinkedIn": "https://www.linkedin.com/in/phearom-eav-4099432b2",
    "Telegram": "https://t.me/eav_phearom"
  }
}

export const skills = [
  {
    "title": "Frontend development",
    "description": "Interfaces that feel as good as they work.",
    "items": [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap"
    ]
  },
  {
    "title": "Backend development",
    "description": "The logic behind a seamless experience.",
    "items": [
      "Spring Boot",
      "Laravel",
      "Flask",
      "REST APIs",
      "JWT",
      "Java",
      "PHP"
    ]
  },
  {
    "title": "Database",
    "description": "Structured data. Dependable foundations.",
    "items": [
      "PostgreSQL",
      "MySQL"
    ]
  },
  {
    "title": "Tools & integration",
    "description": "Connecting the pieces, from code to deployment.",
    "items": [
      "Git",
      "GitHub",
      "Postman",
      "Vercel",
      "OAuth 2.0",
      "ABA PayWay Sandbox",
      "Telegram Bot API",
      "Hoppscotch",
      "Figma"
    ]
  }
]

export const projects = [
  {
    "id": "easy-tinh",
    "name": "Easy Tinh",
    "category": "Clothing e-commerce",
    "type": "Personal project",
    "preview": "fashion",
    "screenshot": "/images/easy-tinh.png",
    "imageKind": "Project artwork",
    "github": "https://github.com/eavphearom/easytinh_website",
    "demo": null,
    "description": "A clothing e-commerce platform connecting product discovery, a flexible catalog, and the checkout experience.",
    "features": [
      "Product management and product variants",
      "Shopping cart and checkout",
      "Order management",
      "ABA PayWay sandbox integration",
      "Telegram bot notifications",
      "OAuth authentication"
    ],
    "contribution": "Built a personal e-commerce project with React and Spring Boot, including product and order workflows, a sandbox payment integration, Telegram bot notifications, and OAuth authentication.",
    "technologies": [
      "Spring Boot",
      "React.js",
      "PostgreSQL",
      "Telegram Bot API",
      "OAuth"
    ],
    "flow": [
      "React storefront",
      "Spring Boot REST API",
      "PostgreSQL",
      "PayWay sandbox"
    ]
  },
  {
    "id": "go-shoes",
    "name": "Go Shoes",
    "category": "Footwear e-commerce",
    "type": "Personal project",
    "preview": "shoes",
    "screenshot": "/images/go-shoes.png",
    "imageKind": "Project artwork",
    "github": "https://github.com/eavphearom/sabaytinh_website",
    "demo": "https://websabaytinh.vercel.app",
    "description": "A footwear shopping platform with product variants, a shopping cart, and connected order workflows.",
    "features": [
      "Product catalogs and variants",
      "Inventory management",
      "Shopping cart and checkout",
      "Order management",
      "Telegram bot notifications",
      "OAuth authentication"
    ],
    "contribution": "Built a personal footwear e-commerce application using a React frontend and Flask backend, with Telegram bot notifications and OAuth authentication.",
    "technologies": [
      "Flask",
      "React.js",
      "Supabase",
      "Telegram Bot API",
      "OAuth"
    ],
    "flow": [
      "React storefront",
      "Flask REST API",
      "Supabase"
    ],
    "admin": "https://sabaytinh-admin.vercel.app"
  },
  {
    "id": "pr-cinema",
    "name": "PR Cinema",
    "category": "Static cinema website",
    "type": "Course project",
    "screenshot": "/images/pr-cinema.png",
    "imageKind": "Project artwork",
    "github": "https://github.com/eavphearom/PR_Store",
    "demo": "https://eavphearom.github.io/Cinema",
    "description": "A static cinema-themed frontend project completed while studying a frontend development course.",
    "features": [
      "Cinema-themed frontend presentation",
      "Static website published with GitHub Pages"
    ],
    "contribution": "Completed PR Cinema as a frontend course project, focusing on building a static cinema-themed website.",
    "technologies": [
      "Static frontend",
      "GitHub Pages"
    ],
    "flow": [
      "Static frontend",
      "GitHub Pages hosting",
      "Browser"
    ]
  },
  {
    "id": "professional-work",
    "name": "GTech Cambodia",
    "category": "POS & business systems",
    "type": "Company contribution",
    "preview": "pos",
    "screenshot": "",
    "github": null,
    "demo": null,
    "description": "Professional backend contributions to Laravel-based POS and e-commerce systems at GTech Cambodia.",
    "features": [
      "POS Motor: purchasing, inventory, stock management, sales commission, and loan tracking modules",
      "E-commerce: wholesale sales orders, invoices, sales returns, payments, and checkout workflows",
      "POS Rice: inventory and purchasing modules, RESTful API and database performance improvements"
    ],
    "contribution": "As a Junior Backend Developer at GTech Cambodia, developed and maintained Laravel-based POS systems and RESTful APIs. Collaborated with cross-functional teams to resolve production issues and maintain clean, scalable code following SOLID principles. These projects were team contributions.",
    "technologies": [
      "Laravel",
      "REST APIs",
      "PostgreSQL",
    ],
    "flow": [
      "POS interface",
      "Laravel modules / REST APIs",
      "PostgreSQL"
    ]
  }
]

export const experience = [
  {
    "category": "Professional experience",
    "title": "Junior Backend Developer",
    "subtitle": "GTech Cambodia | October 2025 - August 2026",
    "description": "Developed and maintained Laravel-based POS systems and RESTful APIs for inventory, purchasing, and stock management. Collaborated with cross-functional teams to resolve production issues and maintain clean, scalable code following SOLID principles."
  },
  {
    "category": "Education",
    "title": "Bachelor of Software Engineering",
    "subtitle": "BELTEI International University | 2024 - Present",
    "description": "Studying Software Engineering at BELTEI International University."
  },
  {
    "category": "Continued learning",
    "title": "Full-Stack Web Development",
    "subtitle": "ETEC Center | 2025",
    "description": "Full-Stack Web Development course at ETEC Center."
  }
]
