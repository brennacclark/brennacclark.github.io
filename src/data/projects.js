// Project cards, rendered in this order by Projects.
// role, years and summary come from the resume.
export const projects = [
  {
    title: "FusionIQ",
    role: "Software Engineer",
    years: "2026 – present",
    summary:
      "Onboarding and account creation for a white-label, multi-tenant platform used by 12 enterprise clients on web, iOS and Android.",
    image: "/fusion_desktop.png",
    imageAlt: "IQVESTOR sign-in screen with username and password fields",
    imagePosition: "center 25%",
    tags: ["Angular", "Ionic", "i18n", "Accessibility"],
    link: {
      href: "https://fusioniq.io",
      label: "Visit FusionIQ",
    },
  },
  {
    title: "Marstone",
    role: "Software Engineer",
    years: "2024 – 2026",
    summary:
      "The client-facing dashboard, questionnaire and account creation for a multi-tenant platform serving 9 enterprise clients, including its Angular 8 to 16 migration.",
    image: "/marstone_desktop.avif",
    imageMobile: "/marstone_mobile.avif",
    imageAlt:
      "Marstone account dashboard showing an overall balance and goal-based account cards",
    imagePosition: "center top",
    tags: ["Angular", "Auth0", "Plaid", "i18n"],
    link: {
      href: "https://www.marstone.com",
      label: "Visit Marstone",
    },
  },
  {
    title: "IBM Order Management",
    role: "Software Developer",
    years: "2015 – 2022",
    summary:
      "Test plans for quarterly releases, database performance validation for the move to PostgreSQL, and public documentation for containerized deployments.",
    image: "/IBM_OMS_Call_Center.png",
    imageAlt: "IBM Order Management call center screen with order, customer and return search forms",
    tags: ["Containerization", "Quality Assurance"],
    link: {
      href: "https://www.ibm.com/products/order-management",
      label: "Visit IBM Order Management",
    },
  },
  {
    title: "IBM Inventory Visibility",
    role: "Software Quality Engineer",
    years: "2022 – 2023",
    summary:
      "Functional and regression testing for a cloud-based omnichannel inventory product, plus on-call production monitoring.",
    image: "/IBM_IV_Screenshot.png",
    imageAlt: "IBM Inventory Visibility order summary and inventory supply screens",
    tags: ["Automation", "Quality Assurance"],
    link: {
      href: "https://www.ibm.com/products/intelligent-promising/inventory-visibility",
      label: "Visit IBM Inventory Visibility",
    },
  },
];
