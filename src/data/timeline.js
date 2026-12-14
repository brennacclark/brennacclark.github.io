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
    title: "B.S. Computer Science",
    subtitle: "Endicott College, Beverly, MA",
    description: [
      "Concentration in Interactive Technology",
      "Minor in Communications",
    ],
  },
  {
    kind: "work",
    date: "June 2015 – May 2022",
    title: "Software Developer",
    subtitle: "IBM Order Management, Littleton, MA",
    description: [
      "Designed and executed test plans for quarterly Agile releases and improved multi-stream merge testing.",
      "Validated database performance for the platform's migration to PostgreSQL.",
      "Authored public documentation for containerized deployments and built a GitHub wiki that became the team's primary technical reference, cutting onboarding time by 50%.",
    ],
  },
  {
    kind: "award",
    date: "2021",
    title: "Outstanding Technical Achievement Award",
    subtitle: "IBM",
    description: [
      "Recognized for designing and executing test plans for quarterly Agile releases and improving multi-stream merge testing.",
    ],
  },
  {
    kind: "work",
    date: "May 2022 – May 2023",
    title: "Software Quality Engineer",
    subtitle: "IBM Inventory Service, Littleton, MA",
    description: [
      "Executed functional and regression testing for a cloud-based omnichannel inventory product, identifying and resolving usability and accessibility defects before release.",
      "Monitored production systems with PagerDuty and New Relic, triaging alerts and responding to incidents on the on-call rotation.",
    ],
  },
  {
    kind: "education",
    date: "Certified October 2023",
    title: "Google UX Design Certificate",
    subtitle: "Coursera",
    description: [
      "Learned the foundations of UX design, including empathizing with users, building wireframes and prototypes, and conducting research to test designs. Developed personas, user stories, and user journey maps. Conducted usability studies and completed several projects.",
    ],
  },
  {
    kind: "work",
    date: "2023 – Feb. 2024",
    title: "AV Technician",
    subtitle: "Independent Contractor",
    description: [
      "Installed, configured, and maintained computer systems and AV equipment. Communicated technical issues and status updates to clients or team members. Recommended upgrades or changes to improve system performance and user experience. Conducted regular system tests to ensure quality and reliability.",
    ],
  },
  {
    kind: "work",
    date: "2024 – Feb. 2024",
    title: "Digital Content Coordinator",
    subtitle: "Independent Contractor",
    description: [
      "Led the planning, creation, and delivery of digital content for local businesses and artists. Responsibilities included developing and deploying custom websites, creating social media and marketing content, and analyzing user interactions and engagement.",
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
