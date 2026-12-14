// Career timeline entries, rendered in this order by CareerTimeline.
// kind: "work" | "education" | "award" (sets the icon and color)
// description: one string per paragraph
export const timeline = [
  {
    kind: "work",
    date: "Sep. 2012 – May 2015",
    title: "Computer Science Peer Tutor",
    subtitle: "Endicott College, Beverly, MA",
    description: [
      "Explained fundamental programming concepts to students, assisted individuals and small groups to complete programming assignments.",
    ],
  },
  {
    kind: "award",
    date: "Spring 2013",
    title: "Sailbot Competition",
    subtitle: "Endicott College, Beverly, MA",
    description: [
      "Team of 10 designed and built an autonomous robotic sailboat and entered it in the 2013 Sailbot competition.",
      "5th place overall (1-meter class)",
      "Least Expensive Boat Award",
    ],
  },
  {
    kind: "work",
    date: "May 2013 – July 2013",
    title: "Publication Management Software Quality Assurance Intern",
    subtitle: "Firebrand Technologies, Newburyport, MA",
    description: [
      "Developed manual tests to track software performance issues, tested usability and compatibility in new software.",
    ],
  },
  {
    kind: "work",
    date: "Jan. 2014 – April 2014",
    title: "CT Scan Software Quality Assurance Intern",
    subtitle: "Neurologica Corporation, Danvers, MA",
    description: [
      "Developed and executed automated tests for portable CT scan GUI, documented and tracked bugs, configured and imaged computers.",
    ],
  },
  {
    kind: "work",
    date: "June 2014 – December 2014",
    title: "IBM Rational ClearCase Software Development Intern",
    subtitle: "IBM, Littleton, MA",
    description: [
      "Executed regression tests, organized results, located and debugged test defects, and gained experience in an agile development environment.",
    ],
  },
  {
    kind: "education",
    date: "Sep. 2011 – May 2015",
    title: "Bachelor of Science in Computer Science",
    subtitle: "Endicott College, Beverly, MA",
    description: [
      "Minors in Applied Mathematics and Communications",
      "Concentration in Interactive Technologies",
      "Vice President of the Computer Science Club and participated in other activities such as Lighthouse Leadership Society Retreat and Sailbot Competition",
    ],
  },
  {
    kind: "work",
    date: "2015-2022",
    title: "Software Engineer",
    subtitle: "IBM Order Management, Littleton, MA",
    description: [
      "Exhibited excellence in software engineering, led automation initiative, improved database efficiency for OMS, reduced resources for wiki storage, and installed and tested OMS Add-on – Call Center Application and IBM Store Engagement.",
    ],
  },
  {
    kind: "award",
    date: "2021",
    title: "Outstanding Technical Achievement Award",
    subtitle: "IBM, Littleton, MA",
    description: [
      "Led the test planning and execution to merge multiple version development streams into one central stream, resulting in streamlined operations, enhanced team cohesion, and improved quality control measures.",
    ],
  },
  {
    kind: "work",
    date: "2022-2023",
    title: "Software Test Engineer",
    subtitle: "IBM Inventory Visibility Service, Littleton, MA",
    description: [
      "Technical strategist in charge of planning and executing functional and regression testing. Positively contributed to customer experience. Utilized PagerDuty and New Relic for live production monitoring.",
    ],
  },
  {
    kind: "education",
    date: "Certified October 2023",
    title: "Google UX Design Certificate",
    subtitle: "Google",
    description: [
      "Learned the foundations of UX design, including empathizing with users, building wireframes and prototypes, and conducting research to test designs. Developed personas, user stories, and user journey maps. Conducted usability studies and completed several projects.",
    ],
  },
  {
    kind: "work",
    date: "2023-present",
    title: "AV Technician",
    subtitle: "Independent Contractor",
    description: [
      "Installed, configured, and maintained computer systems and AV equipment. Communicated technical issues and status updates to clients or team members. Recommended upgrades or changes to improve system performance and user experience. Conducted regular system tests to ensure quality and reliability.",
    ],
  },
  {
    kind: "work",
    date: "2024-present",
    title: "Digital Content Coordinator",
    subtitle: "Independent Contractor",
    description: [
      "Lead the planning, creation, and delivery of digital content for local businesses and artists. Responsibilities include developing and deploying custom websites, creating social media and marketing content, and analyzing user interactions and engagement.",
    ],
  },
  {
    kind: "work",
    date: "Feb. 2024 – July 2026",
    title: "Software Engineer",
    subtitle: "Marstone",
    description: [
      "Owned front-end development of the client-facing experience: dashboard, questionnaire, account summary and account creation.",
      "Led the migration of a multi-tenant Angular platform serving 9 enterprise clients from Angular 8 to 16, delivered in incremental releases with zero production issues.",
      "Integrated Auth0 for authentication, built internationalization (i18n) support, and shipped instant bank-account verification with Plaid (345+ merged pull requests).",
    ],
  },
  {
    kind: "work",
    date: "July 2026 – present",
    title: "Software Engineer",
    subtitle: "FusionIQ",
    description: [
      "Design and implement the user onboarding and account-creation experience in Angular and Ionic, including a guided multi-step questionnaire and data visualizations.",
      "Build multi-language (i18n) support for a white-label, multi-tenant platform used by 12 enterprise clients on web, iOS and Android.",
      "Improve account-creation accessibility toward WCAG 2.1 AA, and design an AI-assisted development workflow in Claude Code with human review at each step.",
    ],
  },
];
