
import { readFile, writeFile } from "node:fs/promises";

const dbPath = new URL("../api/db.json", import.meta.url);

const coursesToAdd = [
  {
    id: 7,
    title: "HTML & CSS Modern Layouts",
    description: "Build responsive websites using semantic HTML, Flexbox and CSS Grid.",
    categoryId: 1,
    level: "Beginner",
    durationWeeks: 4,
    price: 85,
    instructorId: 1,
    startDate: "2027-01-25",
    seatsLeft: 14,
    outcomes: [
      "Write semantic HTML",
      "Create responsive layouts with CSS Grid",
      "Use Flexbox and media queries"
    ],
    audience: [
      "Beginners interested in web development",
      "Students learning frontend fundamentals"
    ],
    prerequisites: [
      "Basic computer skills",
      "No programming experience required"
    ],
    modules: [
      {
        title: "HTML fundamentals",
        duration: "12 hours",
        topics: ["Semantic HTML", "Forms and accessibility"]
      },
      {
        title: "Responsive CSS",
        duration: "20 hours",
        topics: ["Flexbox", "CSS Grid", "Media queries"]
      }
    ]
  },
  {
    id: 8,
    title: "JavaScript Fundamentals",
    description: "Learn JavaScript, DOM manipulation, events and asynchronous programming.",
    categoryId: 1,
    level: "Beginner",
    durationWeeks: 6,
    price: 110,
    instructorId: 1,
    startDate: "2027-02-02",
    seatsLeft: 12,
    outcomes: [
      "Write JavaScript functions",
      "Manipulate DOM elements",
      "Handle events and asynchronous operations"
    ],
    audience: [
      "Beginning frontend developers",
      "Students learning web programming"
    ],
    prerequisites: [
      "Basic HTML and CSS",
      "A code editor installed"
    ],
    modules: [
      {
        title: "JavaScript basics",
        duration: "18 hours",
        topics: ["Variables and functions", "Arrays and objects"]
      },
      {
        title: "DOM and events",
        duration: "16 hours",
        topics: ["DOM manipulation", "Event listeners"]
      },
      {
        title: "Asynchronous JavaScript",
        duration: "12 hours",
        topics: ["Promises", "Fetch API"]
      }
    ]
  },
  {
    id: 9,
    title: "Advanced React Architecture",
    description: "Structure large React applications with reusable patterns and state management.",
    categoryId: 5,
    level: "Advanced",
    durationWeeks: 9,
    price: 180,
    instructorId: 1,
    startDate: "2027-02-10",
    seatsLeft: 8,
    outcomes: [
      "Structure complex React applications",
      "Manage shared application state",
      "Optimize component performance"
    ],
    audience: [
      "Experienced frontend developers",
      "Developers already familiar with React"
    ],
    prerequisites: [
      "React fundamentals",
      "JavaScript and TypeScript experience"
    ],
    modules: [
      {
        title: "Application architecture",
        duration: "24 hours",
        topics: ["Component patterns", "Project structure"]
      },
      {
        title: "State and performance",
        duration: "28 hours",
        topics: ["Shared state", "Rendering optimization"]
      }
    ]
  },
  {
    id: 10,
    title: "Node.js API Development",
    description: "Build backend REST APIs with Node.js, Express and database integration.",
    categoryId: 4,
    level: "Intermediate",
    durationWeeks: 8,
    price: 145,
    instructorId: 1,
    startDate: "2027-02-12",
    seatsLeft: 11,
    outcomes: [
      "Develop REST API endpoints",
      "Connect applications to databases",
      "Implement validation and error handling"
    ],
    audience: [
      "JavaScript developers learning backend",
      "Students building full-stack applications"
    ],
    prerequisites: [
      "JavaScript fundamentals",
      "Basic HTTP knowledge"
    ],
    modules: [
      {
        title: "Node.js and Express",
        duration: "22 hours",
        topics: ["Express routing", "Middleware"]
      },
      {
        title: "Building production APIs",
        duration: "26 hours",
        topics: ["Database integration", "Validation and testing"]
      }
    ]
  },
  {
    id: 11,
    title: "SQL & PostgreSQL Essentials",
    description: "Learn relational database design, SQL queries and PostgreSQL fundamentals.",
    categoryId: 4,
    level: "Beginner",
    durationWeeks: 6,
    price: 115,
    instructorId: 2,
    startDate: "2027-02-16",
    seatsLeft: 13,
    outcomes: [
      "Design relational tables",
      "Write SQL joins and aggregations",
      "Understand indexes and transactions"
    ],
    audience: [
      "Beginning backend developers",
      "Students interested in databases"
    ],
    prerequisites: [
      "Basic computer literacy",
      "No previous SQL experience required"
    ],
    modules: [
      {
        title: "Relational databases",
        duration: "16 hours",
        topics: ["Tables and keys", "Database relationships"]
      },
      {
        title: "SQL queries",
        duration: "18 hours",
        topics: ["Joins", "Grouping and aggregation"]
      },
      {
        title: "PostgreSQL fundamentals",
        duration: "12 hours",
        topics: ["Indexes", "Transactions"]
      }
    ]
  },
  {
    id: 12,
    title: "Machine Learning with Python",
    description: "Train and evaluate machine learning models using Python and scikit-learn.",
    categoryId: 2,
    level: "Intermediate",
    durationWeeks: 10,
    price: 210,
    instructorId: 2,
    startDate: "2027-02-20",
    seatsLeft: 9,
    outcomes: [
      "Prepare data for machine learning",
      "Train supervised learning models",
      "Evaluate model performance"
    ],
    audience: [
      "Python developers interested in ML",
      "Students exploring data science"
    ],
    prerequisites: [
      "Python basics",
      "Basic statistics and linear algebra"
    ],
    modules: [
      {
        title: "Data preparation",
        duration: "24 hours",
        topics: ["Feature engineering", "Data preprocessing"]
      },
      {
        title: "Machine learning models",
        duration: "30 hours",
        topics: ["Classification", "Regression"]
      },
      {
        title: "Model evaluation",
        duration: "16 hours",
        topics: ["Cross-validation", "Performance metrics"]
      }
    ]
  },
  {
    id: 13,
    title: "Data Visualization & Dashboards",
    description: "Create analytical reports and interactive dashboards from real datasets.",
    categoryId: 2,
    level: "Intermediate",
    durationWeeks: 6,
    price: 140,
    instructorId: 2,
    startDate: "2027-02-24",
    seatsLeft: 10,
    outcomes: [
      "Choose appropriate chart types",
      "Create data visualizations",
      "Build clear analytical dashboards"
    ],
    audience: [
      "Beginning data analysts",
      "Students interested in business intelligence"
    ],
    prerequisites: [
      "Basic Python or spreadsheet skills",
      "Understanding of tables and datasets"
    ],
    modules: [
      {
        title: "Visualization principles",
        duration: "18 hours",
        topics: ["Chart selection", "Visual storytelling"]
      },
      {
        title: "Practical dashboards",
        duration: "22 hours",
        topics: ["Dashboard design", "Data presentation"]
      }
    ]
  },
  {
    id: 14,
    title: "Linux Administration Essentials",
    description: "Learn Linux commands, file permissions, processes and system administration.",
    categoryId: 3,
    level: "Beginner",
    durationWeeks: 5,
    price: 100,
    instructorId: 2,
    startDate: "2027-03-03",
    seatsLeft: 15,
    outcomes: [
      "Navigate the Linux terminal",
      "Manage users and permissions",
      "Monitor system processes"
    ],
    audience: [
      "Beginning system administrators",
      "Developers learning Linux"
    ],
    prerequisites: [
      "Basic computer skills",
      "No previous Linux experience required"
    ],
    modules: [
      {
        title: "Linux command line",
        duration: "16 hours",
        topics: ["Shell commands", "File system"]
      },
      {
        title: "System administration",
        duration: "20 hours",
        topics: ["Permissions", "Processes and services"]
      }
    ]
  },
  {
    id: 15,
    title: "Kubernetes for Developers",
    description: "Deploy and manage containerized applications using Kubernetes.",
    categoryId: 3,
    level: "Advanced",
    durationWeeks: 9,
    price: 220,
    instructorId: 2,
    startDate: "2027-03-10",
    seatsLeft: 8,
    outcomes: [
      "Understand Kubernetes architecture",
      "Deploy applications using manifests",
      "Configure services and scaling"
    ],
    audience: [
      "Developers familiar with containers",
      "DevOps engineers developing Kubernetes skills"
    ],
    prerequisites: [
      "Docker experience",
      "Basic networking and Linux knowledge"
    ],
    modules: [
      {
        title: "Kubernetes architecture",
        duration: "22 hours",
        topics: ["Pods and nodes", "Cluster architecture"]
      },
      {
        title: "Application deployment",
        duration: "28 hours",
        topics: ["Deployments", "Services and scaling"]
      }
    ]
  },
  {
    id: 16,
    title: "Automated Testing with JavaScript",
    description: "Write automated UI tests and understand modern testing workflows.",
    categoryId: 6,
    level: "Intermediate",
    durationWeeks: 7,
    price: 150,
    instructorId: 1,
    startDate: "2027-03-15",
    seatsLeft: 12,
    outcomes: [
      "Write automated browser tests",
      "Use assertions and test fixtures",
      "Organize repeatable test suites"
    ],
    audience: [
      "Manual testers learning automation",
      "JavaScript developers interested in QA"
    ],
    prerequisites: [
      "JavaScript basics",
      "Understanding of software testing"
    ],
    modules: [
      {
        title: "Automation fundamentals",
        duration: "18 hours",
        topics: ["Test frameworks", "Assertions"]
      },
      {
        title: "UI testing project",
        duration: "26 hours",
        topics: ["Browser automation", "Test organization"]
      }
    ]
  },
  {
    id: 17,
    title: "API Testing with Postman",
    description: "Test REST APIs, write assertions and organize API test collections.",
    categoryId: 6,
    level: "Beginner",
    durationWeeks: 4,
    price: 90,
    instructorId: 1,
    startDate: "2027-03-20",
    seatsLeft: 15,
    outcomes: [
      "Send and inspect HTTP requests",
      "Write API test assertions",
      "Organize collections and environments"
    ],
    audience: [
      "Beginning QA engineers",
      "Developers interested in API testing"
    ],
    prerequisites: [
      "Basic web knowledge",
      "No previous Postman experience required"
    ],
    modules: [
      {
        title: "REST API fundamentals",
        duration: "12 hours",
        topics: ["HTTP methods", "Responses and status codes"]
      },
      {
        title: "Postman testing",
        duration: "16 hours",
        topics: ["Collections", "Assertions and environments"]
      }
    ]
  },
  {
    id: 18,
    title: "Git & GitHub Workflows",
    description: "Master version control, branches, pull requests and team collaboration.",
    categoryId: 1,
    level: "Beginner",
    durationWeeks: 4,
    price: 80,
    instructorId: 1,
    startDate: "2027-03-25",
    seatsLeft: 18,
    outcomes: [
      "Work with Git repositories",
      "Create and merge branches",
      "Collaborate using pull requests"
    ],
    audience: [
      "Beginning software developers",
      "Students working on team projects"
    ],
    prerequisites: [
      "Basic command-line skills",
      "No previous Git experience required"
    ],
    modules: [
      {
        title: "Git fundamentals",
        duration: "12 hours",
        topics: ["Commits and history", "Branching"]
      },
      {
        title: "GitHub collaboration",
        duration: "16 hours",
        topics: ["Pull requests", "Conflict resolution"]
      }
    ]
  }
];

async function main() {
  const db = JSON.parse(
    await readFile(dbPath, "utf8")
  );

  if (!Array.isArray(db.t5_courses)) {
    throw new Error("t5_courses array was not found in db.json");
  }

  const existingIds = new Set(
    db.t5_courses.map((course) => Number(course.id))
  );

  let added = 0;

  for (const course of coursesToAdd) {
    if (existingIds.has(course.id)) {
      continue;
    }

    db.t5_courses.push({
      ...course,
      rating: 0,
      likes: 0
    });

    existingIds.add(course.id);
    added++;
  }

  db.t5_courses.sort(
    (a, b) => Number(a.id) - Number(b.id)
  );

  await writeFile(
    dbPath,
    JSON.stringify(db, null, 2) + "\n",
    "utf8"
  );

  console.log(`Added: ${added}`);
  console.log(`Total courses: ${db.t5_courses.length}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
