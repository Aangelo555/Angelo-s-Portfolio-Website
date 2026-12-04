// ==========================================================
// CASE STUDY WRITE-UPS
// Every case study page is built from one entry in here.
// To add a project: copy an entry, change the id, fill it in,
// and add the id to PROJECT_ORDER at the bottom.
//
// A page is split into chapters. Each chapter has a label
// (shown in the side index), a title and a list of blocks:
//   lead    - one big intro sentence
//   text    - paragraphs
//   specs   - label | detail rows
//   compare - competitors side by side
//   grid    - numbered cards (steps, features)
//   points  - numbered list
//   image   - screenshot with a caption
//   stack   - front end -> back end -> database
//   table   - first row is the header, mono: columns in code font
//   code    - code with the file name on top
//   tabs    - tabs that each hold their own blocks
//   gallery - images side by side, columns: "3fr 2fr"
//   video   - mp4 with a poster image
//   pipeline - steps of a pipeline, mine: true highlights a step
//   stats   - big numbers with a label
//   findings - question on the left, answer and key number on the right
// ==========================================================

const PROJECTS = {

    // ===== PC BUILD PLANNER =====
    "pc-build-planner": {
        title: "PC Build Planner",
        meta: "Full-Stack · Personal project · 2026",
        summary: "A free PC part picker that checks if your parts work together as you build, with live price and power usage, and accounts so you can save your builds.",
        cover: "./assets/projects/pc-build-planner-welcome.jpg",
        // optional: coverPosition ("top"), coverRatio ("auto" to show the whole image)
        links: [
            { label: "Live site", url: "https://pcbuildplanner.vercel.app" },
            { label: "GitHub", url: "https://github.com/Aangelo555/pc-build-planner" }
        ],
        facts: [
            { label: "Role", value: "Solo. Design, front end and back end" },
            { label: "Timeline", value: "Nov 2026" },
            { label: "Front end", value: "React, Vite, React Three Fiber" },
            { label: "Back end", value: "Express, MongoDB Atlas, JWT" }
        ],

        chapters: [

            // ----- 01 Overview -----
            {
                label: "Overview",
                title: "Will these parts work together?",
                blocks: [
                    {
                        type: "lead",
                        text: "I like building gaming PCs, and that's the first question with every build. The tools that answer it often lock the useful extras behind a paid plan, so I made my own free one."
                    },
                    {
                        type: "text",
                        text: ["Pick a CPU, motherboard, RAM, graphics card and power supply, and the app tells you straight away if something doesn't fit, what the build costs and how much power it needs. You can plan without an account, then sign up to save your builds."]
                    },
                    {
                        type: "specs",
                        title: "What it checks",
                        rows: [
                            ["CPU and motherboard", "The socket has to match"],
                            ["RAM and motherboard", "The RAM type, DDR4 or DDR5, has to match"],
                            ["Power supply", "Has to cover the CPU and graphics card, plus 100W extra"]
                        ]
                    }
                ]
            },

            // ----- 02 Research -----
            {
                label: "Research",
                title: "What's already out there",
                blocks: [
                    {
                        type: "compare",
                        apps: [
                            {
                                name: "PCPartPicker",
                                text: "The one most people use. Huge parts list, prices from lots of stores and compatibility checks as you build. But every page is packed with specs and tables, which is a lot for a first build."
                            },
                            {
                                name: "BuildCores",
                                text: "Shows your whole build in 3D before you buy, with a big parts database behind it. Some features sit behind a premium plan though, and it's a lot when you just want a quick check."
                            }
                        ]
                    },
                    {
                        type: "lead",
                        text: "So mine is free with nothing locked. It sticks to the 5 parts that matter most and tells you in plain words why a part doesn't fit."
                    }
                ]
            },

            // ----- 03 The app -----
            {
                label: "The app",
                title: "What you can do with it",
                blocks: [
                    {
                        type: "image",
                        src: "./assets/projects/pc-build-planner-builder.jpg",
                        caption: "A full build, with the live total and the power bar"
                    },
                    {
                        type: "grid",
                        items: [
                            { title: "Fit checks", text: "Parts that don't fit are greyed out, with the reason right under them." },
                            { title: "Live totals", text: "Price and power update as you pick, with a warning above 80% load." },
                            { title: "Saved builds", text: "Sign up to save a build, then open or delete it from My Builds." },
                            { title: "3D welcome page", text: "An RTX 4090 that spins into place, floats and can be dragged around." }
                        ]
                    },
                    {
                        type: "image",
                        src: "./assets/projects/pc-build-planner-picker.jpg",
                        caption: "The RAM picker. DDR4 sticks are greyed out because the board needs DDR5"
                    }
                ]
            },

            // ----- 04 How it's built -----
            {
                label: "How it's built",
                title: "From idea to live site",
                blocks: [
                    {
                        type: "tabs",
                        tabs: [
                            {
                                label: "Steps",
                                blocks: [
                                    {
                                        type: "grid",
                                        items: [
                                            { title: "Planned the rules", text: "Wrote the parts list with each part's socket, RAM type, wattage and price, then worked out the rules." },
                                            { title: "Front end", text: "React with Vite for the builder and part picker. The 3D card uses React Three Fiber. Deployed on Vercel." },
                                            { title: "Back end", text: "A REST API in Express with MongoDB Atlas, bcrypt for passwords and JWT for logins. Deployed on Render." },
                                            { title: "Connected the two", text: "Every build is linked to the logged in user, and an unsaved build carries over when you log in." }
                                        ]
                                    }
                                ]
                            },
                            {
                                label: "Architecture",
                                blocks: [
                                    {
                                        type: "stack",
                                        parts: [
                                            { label: "Front end", name: "React app", host: "Vercel", text: "The builder, the part picker and the 3D welcome page." },
                                            { label: "Back end", name: "Express API", host: "Render", text: "Checks the login token on every request and only sends back your own builds." },
                                            { label: "Database", name: "MongoDB Atlas", host: "Cloud", text: "Stores users and their saved builds, with passwords already hashed." }
                                        ]
                                    },
                                    {
                                        type: "text",
                                        text: ["The React app never talks to the database directly. Every request goes through the API first, so the API is the only place that decides who can see what."]
                                    }
                                ]
                            },
                            {
                                label: "API",
                                blocks: [
                                    {
                                        type: "table",
                                        mono: 2,
                                        rows: [
                                            ["Method", "Route", "What it does", "Login"],
                                            ["POST", "/api/auth/register", "Make an account", "No"],
                                            ["POST", "/api/auth/login", "Log in and get a token", "No"],
                                            ["GET", "/api/builds", "Get your saved builds", "Yes"],
                                            ["POST", "/api/builds", "Save a new build", "Yes"],
                                            ["PUT", "/api/builds/:id", "Update one of your builds", "Yes"],
                                            ["DELETE", "/api/builds/:id", "Delete one of your builds", "Yes"]
                                        ]
                                    }
                                ]
                            },
                            {
                                label: "Security",
                                blocks: [
                                    {
                                        type: "specs",
                                        rows: [
                                            ["Passwords", "Hashed with bcrypt, never stored as plain text"],
                                            ["Logins", "JWT tokens that expire after 7 days"],
                                            ["Access", "The API only returns builds that belong to you"],
                                            ["Errors", "A failed login doesn't say if it was the username or the password"],
                                            ["Secrets", "The database link and JWT secret live in environment variables, not on GitHub"]
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },

            // ----- 05 Challenges -----
            {
                label: "Challenges",
                title: "The hard part",
                blocks: [
                    {
                        type: "lead",
                        text: "Every part depends on another one, so the hardest part was getting them all to check against each other."
                    },
                    {
                        type: "points",
                        items: [
                            "People don't pick in a set order. Some choose the board first, some the CPU, so every rule had to work from both sides.",
                            "Power depends on two parts at once. To check a graphics card, the app works out the power as if that card was already in the build.",
                            "Swapping a part later can break one you already picked, so a second check runs over the whole build.",
                            "Not every problem is a hard no. A power supply above 80% load still works, so it shows as a warning instead of an error."
                        ]
                    },
                    {
                        type: "code",
                        file: "src/utils/compatibility.js",
                        lang: "JavaScript",
                        caption: "Trimmed. All the rules live in this one file, so the picker, the summary and the warnings share the same logic.",
                        code: `// returns a reason if the part doesn't fit, or null if it's fine
export function checkPart(slotKey, part, build) {
  const { cpu, motherboard, ram } = build

  // ----- Motherboard -----
  if (slotKey === "motherboard") {
    if (cpu && part.socket !== cpu.socket) {
      return "Your CPU needs " + cpu.socket
    }
    if (ram && part.ramType !== ram.ramType) {
      return "Your RAM is " + ram.ramType
    }
  }

  // ----- GPU -----
  if (slotKey === "gpu") {
    const needed = getPowerNeeded({ ...build, gpu: part })
    if (build.psu && build.psu.wattage < needed) {
      return "Your PSU is too weak (needs " + needed + "W)"
    }
  }

  return null
}`
                    }
                ]
            },

            // ----- 06 What's next -----
            {
                label: "What's next",
                title: "What I'd add next",
                blocks: [
                    {
                        type: "points",
                        items: [
                            "Tests for the compatibility rules with Jest, since that's the part most likely to break.",
                            "Run those tests on every push with GitHub Actions.",
                            "Share a build with a link, so friends can check it without making an account."
                        ]
                    }
                ]
            }
        ],

        credits: [
            { label: "\"GeForce RTX 4090 Founders Edition\" 3D model by Alexander Ershov (exéla), CC BY-NC 4.0", url: "https://sketchfab.com/3d-models/geforce-rtx-4090-founders-edition-d417c0b4c3bd475eb9669afcd14a2601" }
        ],

        references: [
            { label: "React docs", url: "https://react.dev" },
            { label: "React Three Fiber docs", url: "https://r3f.docs.pmnd.rs" },
            { label: "Express docs", url: "https://expressjs.com" },
            { label: "Mongoose docs", url: "https://mongoosejs.com/docs" },
            { label: "MongoDB Atlas docs", url: "https://www.mongodb.com/docs/atlas" },
            { label: "Introduction to JWT", url: "https://jwt.io/introduction" },
            { label: "PCPartPicker", url: "https://pcpartpicker.com" },
            { label: "BuildCores", url: "https://www.buildcores.com" }
        ]
    },

    // ===== STUDYHUB =====
    "studyhub": {
        title: "StudyHub",
        meta: "Full-Stack · Team project · 2026",
        summary: "A web app that keeps Information Technology students on top of their assignments, deadlines and certs. I built 4 of its features, then the security scans in our CI/CD pipeline.",
        cover: "./assets/projects/studyhub-dashboard.jpg",
        coverPosition: "top",
        links: [
            { label: "GitHub", url: "https://github.com/bryan01703/C270-Team1" }
        ],
        facts: [
            { label: "My part", value: "4 features and the DevSecOps" },
            { label: "Team", value: "5 students" },
            { label: "Timeline", value: "Year 2, Semester 1 (2026)" },
            { label: "Stack", value: "Node.js, Express, MySQL, EJS, Docker, GitHub Actions" }
        ],

        chapters: [

            // ----- 01 Overview -----
            {
                label: "Overview",
                title: "Every deadline in one place",
                blocks: [
                    {
                        type: "lead",
                        text: "PoliteMall, our school's learning portal, isn't built around School of Infocomm students. Full Stack students like us have a lot of group project deadlines, so we set out to build something better."
                    },
                    {
                        type: "text",
                        text: [
                            "StudyHub puts assignments, official deadlines, announcements and certs in one place, so you can see what's due across all 9 of your modules at a glance.",
                            "We built it as a team of 5 with Node.js, Express, MySQL and EJS, and each of us owned different features. My teammates did study groups, the notes marketplace, tutors, grades and announcements.",
                            "In the second half the app was put in Docker and deployed to Google Cloud with Kubernetes, and I handled the security side of that pipeline."
                        ]
                    }
                ]
            },

            // ----- 02 The app -----
            {
                label: "The app",
                title: "What I built",
                blocks: [
                    {
                        type: "grid",
                        items: [
                            { title: "Homepage dashboard", text: "Counts for overdue, due this week and done, your next 5 tasks, upcoming official deadlines and the latest announcements. You land here after logging in." },
                            { title: "Assignment tracker", text: "Tasks have a module, type, status and due date. Filter by status or module, and overdue or due soon tasks stand out in red and orange." },
                            { title: "Official deadlines", text: "Teachers and admins post deadlines for a module. Students see them above their own tasks, but can't change them." },
                            { title: "Certifications", text: "Add a cert with its provider, status and target date, so it sits next to your schoolwork instead of in a separate list." }
                        ]
                    },
                    {
                        type: "image",
                        src: "./assets/projects/studyhub-tasks.jpg",
                        caption: "My Tasks. Official deadlines sit above your own, and overdue tasks are marked in red"
                    },
                    {
                        type: "image",
                        src: "./assets/projects/studyhub-certs.jpg",
                        caption: "The certifications tracker, on the same page as your tasks"
                    }
                ]
            },

            // ----- 03 How it's built -----
            {
                label: "How it's built",
                title: "Routes, rules and teamwork",
                blocks: [
                    {
                        type: "tabs",
                        tabs: [
                            {
                                label: "Stack",
                                blocks: [
                                    {
                                        type: "stack",
                                        parts: [
                                            { label: "Pages", name: "EJS views", host: "Rendered on the server", text: "The dashboard and My Tasks pages, built from the data each route sends." },
                                            { label: "Server", name: "Express routes", host: "Node.js", text: "Checks you're logged in, validates the form and runs the SQL." },
                                            { label: "Database", name: "MySQL", host: "mysql2", text: "Tables for tasks, official deadlines and certifications, all linked to a user." }
                                        ]
                                    }
                                ]
                            },
                            {
                                label: "Routes",
                                blocks: [
                                    {
                                        type: "table",
                                        mono: 2,
                                        rows: [
                                            ["Method", "Route", "What it does", "Who"],
                                            ["GET", "/home", "Dashboard", "Logged in"],
                                            ["GET", "/tasks", "Tasks, deadlines and certs", "Logged in"],
                                            ["POST", "/tasks/add", "Add a task", "Logged in"],
                                            ["POST", "/tasks/edit/:id", "Edit a task", "Owner"],
                                            ["POST", "/tasks/delete/:id", "Delete a task", "Owner"],
                                            ["POST", "/official-deadlines/add", "Post a deadline", "Teacher, Admin"],
                                            ["POST", "/official-deadlines/delete/:id", "Remove a deadline", "Teacher, Admin"],
                                            ["POST", "/certifications/add", "Add a cert", "Logged in"],
                                            ["POST", "/certifications/delete/:id", "Delete a cert", "Owner"]
                                        ]
                                    }
                                ]
                            },
                            {
                                label: "Rules",
                                blocks: [
                                    {
                                        type: "specs",
                                        rows: [
                                            ["Your data only", "Task and cert queries check the user ID, so you can't see or change someone else's"],
                                            ["Roles", "Only teachers and admins can post or remove official deadlines"],
                                            ["Form checks", "Titles are required and under 100 characters, and the module has to be one of the real ones"],
                                            ["Dates", "A new task can't be due in the past"],
                                            ["SQL", "My queries use placeholders, so form input can't change the SQL"]
                                        ]
                                    }
                                ]
                            },
                            {
                                label: "Teamwork",
                                blocks: [
                                    {
                                        type: "specs",
                                        rows: [
                                            ["Branches", "One branch per feature, like feature/homepage and feature/assignment-tracker"],
                                            ["Merging", "Pull requests into main, fixing the merge conflicts in app.js where everyone's routes were added"]
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },

            // ----- 04 DevSecOps -----
            {
                label: "DevSecOps",
                title: "Catching problems before they ship",
                blocks: [
                    {
                        type: "lead",
                        text: "Every push goes through the pipeline below. If a scan finds a leaked password or a serious vulnerability, the image never gets built or deployed."
                    },
                    {
                        type: "pipeline",
                        steps: [
                            { title: "Push or daily run", text: "Runs on every push to main, and once a day even with no new code.", mine: true },
                            { title: "Build and test", text: "Ansible playbook, npm ci, tests and a Docker Compose build." },
                            { title: "Secret scan", text: "Gitleaks looks for passwords and keys in the code and its history.", mine: true },
                            { title: "Code scan", text: "Trivy checks the project's packages for known vulnerabilities.", mine: true },
                            { title: "Image scan", text: "Trivy checks the built Docker image too.", mine: true },
                            { title: "Push image", text: "Sent to Docker Hub, only if everything before it passed." },
                            { title: "Deploy", text: "Kubernetes (K3s) on a Google Cloud VM, over SSH." },
                            { title: "Post-deploy check", text: "Calls the app after deploying and fails if it doesn't respond.", mine: true }
                        ]
                    },
                    {
                        type: "code",
                        file: ".github/workflows/main.yml",
                        lang: "YAML",
                        caption: "Trimmed. The scans only fail the pipeline on HIGH or CRITICAL issues, so small ones don't block every push.",
                        code: `on:
  push:
    branches: [main]
  schedule: # <-- SCHEDULED SCAN: runs daily even without a push
    - cron: '0 0 * * *'

jobs:
  security-scan:
    needs: build-and-test
    steps:
      - name: Secret scan (Gitleaks) # <-- GITLEAKS: checks for leaked passwords/API keys in code
        uses: gitleaks/gitleaks-action@v2

      - name: Filesystem scan
        run: trivy fs --severity HIGH,CRITICAL --exit-code 1 .

      - name: Build Docker image for scanning
        run: docker build -t studyhub:scan .

      - name: Docker image scan
        run: trivy image --severity HIGH,CRITICAL --exit-code 1 studyhub:scan --ignore-unfixed`
                    }
                ]
            },

            // ----- 05 Challenges -----
            {
                label: "Challenges",
                title: "The hard part",
                blocks: [
                    {
                        type: "lead",
                        text: "Turning the scans on was easy. Getting the pipeline to pass without just switching the checks off was the hard part."
                    },
                    {
                        type: "points",
                        items: [
                            "Trivy kept failing on HIGH and CRITICAL issues in the Node base image. I tried a few Node versions and updated the flagged packages (tar and brace-expansion), and settled on node:22-alpine with the latest npm.",
                            "One fix patched a package inside npm itself and broke the build, so I reverted it. Some issues had no fix yet, so the image scan skips only those with --ignore-unfixed instead of ignoring everything.",
                            "Gitleaks found a .env file and a Kubernetes secret that had been committed earlier. We changed the database password first, stopped tracking those files and moved the values into GitHub Secrets and a Kubernetes Secret.",
                            "Those old commits still failed every scan, so I allowlisted just those commits in .gitleaks.toml. That's safe because the passwords in them don't work anymore.",
                            "A deploy can finish while the app inside it is broken, so I added the post-deploy check that calls the app and fails the run if it doesn't answer."
                        ]
                    }
                ]
            },

            // ----- 06 Reflection -----
            {
                label: "Reflection",
                title: "What I'd do differently",
                blocks: [
                    {
                        type: "points",
                        items: [
                            "Turn on Gitleaks from day one, so secrets never make it into the history in the first place.",
                            "Add a pre-commit hook that runs the same secret scan before code even gets pushed.",
                            "Write tests for adding, editing and deleting tasks. The current tests only check that logged out users get sent to the login page."
                        ]
                    }
                ]
            }
        ],

        credits: [],

        references: [
            { label: "Express docs", url: "https://expressjs.com" },
            { label: "EJS docs", url: "https://ejs.co" },
            { label: "MySQL2 for Node.js", url: "https://sidorares.github.io/node-mysql2/docs" },
            { label: "GitHub Actions docs", url: "https://docs.github.com/en/actions" },
            { label: "Gitleaks", url: "https://github.com/gitleaks/gitleaks" },
            { label: "Trivy docs", url: "https://trivy.dev" }
        ]
    },

    // ===== ANGELO'S PIZZA CO. =====
    "angelos-pizza-co": {
        title: "Angelo's Pizza Co.",
        meta: "Front-End · Personal project · 2026",
        summary: "A pizza ordering app where you can search and filter the menu, build an order that's still there after a refresh, and check out with a pickup time.",
        cover: "./assets/projects/pizza-cover.jpg",
        coverPosition: "top",
        links: [
            { label: "Live site", url: "https://angelo-pizza-co.vercel.app" },
            { label: "GitHub", url: "https://github.com/Aangelo555/pizza_app" }
        ],
        facts: [
            { label: "Role", value: "Solo. Design and front end" },
            { label: "Timeline", value: "Nov 2026" },
            { label: "Built with", value: "React, JavaScript, CSS" },
            { label: "Saves to", value: "localStorage, no back end" }
        ],

        chapters: [

            // ----- 01 Overview -----
            {
                label: "Overview",
                title: "From a menu to a real order",
                blocks: [
                    {
                        type: "lead",
                        text: "It started as a simple pizza menu from a React class activity. I wanted it to feel like a real shop, so I redesigned it and built the whole ordering flow on top."
                    },
                    {
                        type: "text",
                        text: ["You can search the menu, filter by category, add pizzas, change how many you want and check out with a pickup time. The shop also knows its opening hours, so you can't order when it's closed."]
                    }
                ]
            },

            // ----- 02 The app -----
            {
                label: "The app",
                title: "What you can do with it",
                blocks: [
                    {
                        type: "grid",
                        items: [
                            { title: "Search and filter", text: "Type to search by name, or pick Classic, Veggie, Meat or Sides. Both work together." },
                            { title: "Build your order", text: "+ Add turns into a quantity control once a pizza is in your order, so you can see it right on the card." },
                            { title: "Saved order", text: "Your order is still there after a refresh or if you close the tab." },
                            { title: "Checkout", text: "Name, phone number and pickup time, checked before the order goes through, then an order number." }
                        ]
                    },
                    {
                        type: "image",
                        src: "./assets/projects/pizza-checkout.jpg",
                        caption: "The order panel has 3 steps: your order, your details with the form checks, and the confirmation"
                    },
                    {
                        type: "image",
                        src: "./assets/projects/pizza-mobile.jpg",
                        caption: "On a phone the menu goes to one column, and a bar at the bottom shows your order total"
                    }
                ]
            },

            // ----- 03 How it works -----
            {
                label: "How it works",
                title: "Components, state and checks",
                blocks: [
                    {
                        type: "tabs",
                        tabs: [
                            {
                                label: "Components",
                                blocks: [
                                    {
                                        type: "table",
                                        mono: 1,
                                        rows: [
                                            ["Component", "What it does", "State it keeps"],
                                            ["App", "Holds the order and passes it down", "cart, cartOpen, toast"],
                                            ["Header", "Open or closed status and the order button", "None"],
                                            ["Menu", "Search, category tabs and the list", "search, category"],
                                            ["Pizza", "One menu card with Add or the quantity", "None"],
                                            ["Cart", "The side panel and checkout", "step, form fields, errors"],
                                            ["Footer", "Order button, or a closed message", "None"]
                                        ]
                                    }
                                ]
                            },
                            {
                                label: "State",
                                blocks: [
                                    {
                                        type: "specs",
                                        rows: [
                                            ["The order", "Kept in App, so the menu cards, the bottom bar and the panel all show the same thing"],
                                            ["Saving", "Read from localStorage when the app loads, then saved by a useEffect every time it changes"],
                                            ["Panel screens", "One step value, \"cart\", \"details\" or \"done\", decides what the panel shows"],
                                            ["Popup", "The \"added to your order\" message clears itself after 2.5 seconds"]
                                        ]
                                    }
                                ]
                            },
                            {
                                label: "Checks",
                                blocks: [
                                    {
                                        type: "specs",
                                        rows: [
                                            ["Name", "Can't be empty"],
                                            ["Phone", "8 digits starting with 8 or 9, like a Singapore mobile number"],
                                            ["Pickup time", "On the hour, from the next hour until closing"],
                                            ["Opening hours", "10am to 10pm. Checkout is locked outside that"],
                                            ["Sold out", "Greyed out with no Add button"]
                                        ]
                                    }
                                ]
                            },
                            {
                                label: "Design",
                                blocks: [
                                    {
                                        type: "specs",
                                        rows: [
                                            ["Colour", "One strong tomato red for the header and main buttons, the rest is black and off-white"],
                                            ["Type", "Schibsted Grotesk, with the shop name very big and tight"],
                                            ["Layout", "3 columns of pizzas on desktop, 2 on tablets and 1 on phones"],
                                            ["Access", "Clear focus outlines for keyboard users, and animations turn off if reduce motion is on"]
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },

            // ----- 04 Challenges -----
            {
                label: "Challenges",
                title: "Things I had to work out",
                blocks: [
                    {
                        type: "points",
                        items: [
                            "The menu, the bottom bar and the panel all need the same order, so I moved the order up into App and passed it down instead of keeping a copy in each one.",
                            "To keep the order after a refresh, the app reads localStorage once when it starts, and a useEffect saves it again whenever the order changes.",
                            "Instead of separate pages for checkout, one step value switches the same panel between your order, your details and the confirmation.",
                            "Pickup times are worked out from the current hour, so you can't pick a time that's already passed or after closing."
                        ]
                    },
                    {
                        type: "code",
                        file: "src/index.js",
                        lang: "JavaScript",
                        caption: "Trimmed. The form checks run when you press Place order, and the order only goes through if nothing is wrong.",
                        code: `function placeOrder(e) {
  e.preventDefault();

  // check the form
  const newErrors = {};
  if (name.trim() === "") {
    newErrors.name = "Please enter your name";
  }
  if (phone.length !== 8 || !(phone.startsWith("8") || phone.startsWith("9"))) {
    newErrors.phone = "Enter an 8 digit number starting with 8 or 9";
  }
  if (time === "") {
    newErrors.time = "Pick a pickup time";
  }

  setErrors(newErrors);
  if (Object.keys(newErrors).length > 0) return; // stop if anything is wrong

  // ...save the order and show the confirmation
}`
                    }
                ]
            },

            // ----- 05 What's next -----
            {
                label: "What's next",
                title: "What I'd add next",
                blocks: [
                    {
                        type: "points",
                        items: [
                            "Change quantities by making a new item instead of editing the old one, which is the safer way to update state in React.",
                            "Order history, so you can see what you ordered before.",
                            "A delivery option next to pickup.",
                            "A back end to save real orders instead of keeping them in the browser."
                        ]
                    }
                ]
            }
        ],

        credits: [],

        references: [
            { label: "React docs: Sharing state between components", url: "https://react.dev/learn/sharing-state-between-components" },
            { label: "React docs: useEffect", url: "https://react.dev/reference/react/useEffect" },
            { label: "MDN: localStorage", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" }
        ]
    },

    // ===== HDB RESALE PRICE ANALYSIS =====
    "hdb-resale-analysis": {
        title: "HDB Resale Price Analysis",
        meta: "Data Analysis · Personal project · 2026",
        summary: "What actually drives the price of an HDB flat? I cleaned about 245,000 resale transactions with Python and answered 3 questions in a Tableau dashboard.",
        cover: "./assets/projects/hdb-dashboard-full.jpg",
        coverRatio: "auto",
        links: [
            { label: "Dashboard", url: "https://public.tableau.com/app/profile/angelo.howe.de.leon/viz/HDBResalePricesDashboard/HDBDashboard" },
            { label: "GitHub", url: "https://github.com/Aangelo555/hdb-resale-analysis" }
        ],
        facts: [
            { label: "Role", value: "Solo. Cleaning, analysis and dashboard" },
            { label: "Timeline", value: "Nov 2026" },
            { label: "Tools", value: "Python (pandas), Jupyter, Tableau Public" },
            { label: "Data", value: "HDB resale prices from data.gov.sg" }
        ],

        chapters: [

            // ----- 01 Overview -----
            {
                label: "Overview",
                title: "What drives the price per sqm?",
                blocks: [
                    {
                        type: "lead",
                        text: "I wanted to practise the whole data analysis process on real Singapore data, from a raw CSV to a dashboard anyone can read."
                    },
                    {
                        type: "stats",
                        items: [
                            { value: "245,351", label: "resale transactions" },
                            { value: "26", label: "towns compared" },
                            { value: "10", label: "years of sales, 2017 to 2026" },
                            { value: "3", label: "questions answered" }
                        ]
                    },
                    {
                        type: "text",
                        text: ["I looked at price per sqm instead of the full price, so a big 5-room flat and a small 3-room flat can be compared fairly. Every number below is the median, so a few very expensive flats don't pull it up."]
                    }
                ]
            },

            // ----- 02 Findings -----
            {
                label: "Findings",
                title: "What the data showed",
                blocks: [
                    {
                        type: "findings",
                        items: [
                            {
                                question: "Which towns grew the most from 2021 to 2025?",
                                stat: "+54.2%",
                                statLabel: "Sembawang, the biggest jump",
                                text: "Toa Payoh (+51.3%) and Bukit Batok (+41.7%) came next. Cheaper towns like Sembawang and Woodlands grew a lot, so they're catching up. Central Area grew the least."
                            },
                            {
                                question: "How much does the lease left matter?",
                                stat: "28%",
                                statLabel: "more per sqm with 80+ years left",
                                text: "In 2025, flats with 80+ years left cost about 28% more per sqm than flats with 60 to 80 years left. Below 80 years, the price per sqm stays around $6,000."
                            },
                            {
                                question: "How does Punggol compare to the rest of Singapore?",
                                stat: "7 to 18%",
                                statLabel: "higher, every year since 2017",
                                text: "From 2017 to 2025, Punggol went up about 61%, compared to about 52% for Singapore overall. It ranked 8th of 26 towns for growth from 2021 to 2025."
                            }
                        ]
                    }
                ]
            },

            // ----- 03 Process -----
            {
                label: "Process",
                title: "From a raw CSV to a dashboard",
                blocks: [
                    {
                        type: "grid",
                        items: [
                            { title: "Got the data", text: "Downloaded HDB's resale flat prices from data.gov.sg, every transaction since January 2017." },
                            { title: "Cleaned it", text: "Added the year, turned the lease left into a number and worked out the price per sqm with pandas." },
                            { title: "Answered the questions", text: "Grouped by town, year and lease left, and took the median for each group." },
                            { title: "Built the dashboard", text: "Saved a clean CSV and built 3 charts in Tableau Public, with Punggol highlighted." }
                        ]
                    },
                    {
                        type: "code",
                        file: "hdb_analysis.ipynb",
                        lang: "Python",
                        caption: "The cleaning step. The lease left comes as text like \"61 years 04 months\", so the first 2 characters give the years.",
                        code: `import pandas as pd

df = pd.read_csv("data/resale-prices.csv")

# year
df["year"] = df["month"].str[:4].astype(int)

# lease years left
df["lease_years"] = df["remaining_lease"].str[:2].astype(int)

# price per sqm
df["price_per_sqm"] = df["resale_price"] / df["floor_area_sqm"]`
                    }
                ]
            },

            // ----- 04 Limits -----
            {
                label: "Limits",
                title: "What the data can't tell you",
                blocks: [
                    {
                        type: "points",
                        items: [
                            "Flats with under 60 years left cost a bit more than 60 to 70 years. That's likely because a lot of them are in mature estates, so the town is doing some of the work, not just the lease.",
                            "Each town has a different mix of flat types, and that affects its median price per sqm.",
                            "2026 isn't a full year yet, so the comparisons only use full years and the 2026 numbers may still change."
                        ]
                    }
                ]
            }
        ],

        credits: [],

        references: [
            { label: "HDB resale flat prices, data.gov.sg", url: "https://data.gov.sg" },
            { label: "pandas docs", url: "https://pandas.pydata.org/docs" },
            { label: "Tableau Public", url: "https://public.tableau.com" }
        ]
    },

    // ===== WHO'S THAT BLOKE? =====
    "whos-that-bloke": {
        title: "Who's That Bloke?",
        meta: "Front-End · Personal project · 2026",
        summary: "A Manchester United quiz game. 8 players, one photo each, and you have to type their full name to score.",
        cover: "./assets/projects/Whoisthatbloke.png",
        coverPosition: "center",
        links: [
            { label: "Live site", url: "https://whos-that-bloke.vercel.app" },
            { label: "GitHub", url: "https://github.com/Aangelo555/WhosThatBloke" }
        ],
        facts: [
            { label: "Role", value: "Solo. Design and front end" },
            { label: "Timeline", value: "Nov 2026" },
            { label: "Built with", value: "React, Vite, CSS" },
            { label: "Libraries", value: "None, just React" }
        ],

        chapters: [

            // ----- 01 Overview -----
            {
                label: "Overview",
                title: "Name the player",
                blocks: [
                    {
                        type: "lead",
                        text: "I built this while I was still learning React, so I kept it to 3 screens with no UI libraries and spent the time getting state and props right."
                    },
                    {
                        type: "stats",
                        items: [
                            { value: "8", label: "players per game" },
                            { value: "3", label: "screens" },
                            { value: "0", label: "UI libraries" }
                        ]
                    }
                ]
            },

            // ----- 02 The game -----
            {
                label: "The game",
                title: "How a round works",
                blocks: [
                    {
                        type: "grid",
                        items: [
                            { title: "Start", text: "The welcome screen sets it up: Manchester United edition, 8 players, name them all." },
                            { title: "Guess", text: "A player photo shows up and you type their first and last name." },
                            { title: "Feedback", text: "The photo border turns green or red, the right name shows and a progress dot fills in." },
                            { title: "Results", text: "Your score out of 8 with a message based on how you did, and Play Again without a refresh." }
                        ]
                    }
                ]
            },

            // ----- 03 How it works -----
            {
                label: "How it works",
                title: "Screens, state and the answer check",
                blocks: [
                    {
                        type: "tabs",
                        tabs: [
                            {
                                label: "Components",
                                blocks: [
                                    {
                                        type: "table",
                                        mono: 1,
                                        rows: [
                                            ["Component", "What it does", "State it keeps"],
                                            ["App", "Switches between the 3 screens", "screen, finalScore"],
                                            ["WelcomeScreen", "Title and the Start button", "None"],
                                            ["GameScreen", "Photo, guess form, score and progress dots", "current, guess, score, result, history"],
                                            ["ResultsScreen", "Final score, message and Play Again", "None"]
                                        ]
                                    }
                                ]
                            },
                            {
                                label: "State",
                                blocks: [
                                    {
                                        type: "specs",
                                        rows: [
                                            ["Which screen", "One screen value in App, \"welcome\", \"game\" or \"results\""],
                                            ["The score", "GameScreen sends it up to App when the game ends, then App passes it down to ResultsScreen"],
                                            ["Progress dots", "Every answer goes into a history list, so each dot can show right, wrong or the current player"],
                                            ["Player data", "Kept in its own file, so swapping players doesn't touch the game code"]
                                        ]
                                    }
                                ]
                            },
                            {
                                label: "Answer check",
                                blocks: [
                                    {
                                        type: "specs",
                                        rows: [
                                            ["Full name", "First and last name both needed, so \"Bruno\" on its own doesn't count"],
                                            ["Capitals", "Ignored, so \"bruno fernandes\" is fine"],
                                            ["Spaces", "Spaces at the start or end are trimmed"],
                                            ["Empty guess", "Nothing happens, so you can't skip by accident"]
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },

            // ----- 04 Challenges -----
            {
                label: "Challenges",
                title: "Things I had to work out",
                blocks: [
                    {
                        type: "points",
                        items: [
                            "The score lives in GameScreen but ResultsScreen needs it. I passed a function down so GameScreen can send the score up to App when the game ends.",
                            "The progress dots needed to remember every answer, not just the last one, so I kept a history list instead of a single result.",
                            "The answer has to be the full name on purpose, so it isn't too easy, but capitals and stray spaces at the ends don't matter."
                        ]
                    },
                    {
                        type: "code",
                        file: "src/components/GameScreen.jsx",
                        lang: "JavaScript",
                        caption: "Checking a guess. The form doesn't reload the page, and both the score and the history update.",
                        code: `function handleGuess(e) {
  e.preventDefault() // stops the form from reloading the page

  if (guess.trim() === "") return

  const cleanGuess = guess.trim().toLowerCase()

  if (cleanGuess === player.name.toLowerCase()) {
    setResult("correct")
    setScore(score + 1)
    setHistory([...history, "correct"])
  } else {
    setResult("wrong")
    setHistory([...history, "wrong"])
  }
}`
                    }
                ]
            },

            // ----- 05 What's next -----
            {
                label: "What's next",
                title: "What I'd add next",
                blocks: [
                    {
                        type: "points",
                        items: [
                            "Shuffle the players every game, so it's not the same order each time.",
                            "A blurred photo that clears up a bit with each wrong guess.",
                            "A timer for each round, and modes for the current squad or club legends.",
                            "An online leaderboard, which would need a back end and a database.",
                            "Tidy up players.js. Each player has an answers list the game doesn't use yet, so I'd either use it or remove it."
                        ]
                    }
                ]
            }
        ],

        credits: [
            { label: "Player photos are used for educational and portfolio purposes only. All rights belong to their original owners." }
        ],

        references: [
            { label: "React docs: Sharing state between components", url: "https://react.dev/learn/sharing-state-between-components" },
            { label: "Vite docs", url: "https://vite.dev/guide" }
        ]
    },

    // ===== MY TRAVEL LIST =====
    "my-travel-list": {
        title: "My Travel List",
        meta: "Front-End · Class project · 2026",
        summary: "A packing list for trips. Add what you need, tick things off as you pack, and see how close you are to ready.",
        cover: "./assets/projects/travel-cover.jpg",
        coverPosition: "top",
        links: [
            { label: "Live site", url: "https://travel-list-app-pi.vercel.app" },
            { label: "GitHub", url: "https://github.com/Aangelo555/travel-list-app" }
        ],
        facts: [
            { label: "Role", value: "Solo. Design and front end" },
            { label: "Module", value: "C304 Cloud Application Development" },
            { label: "Timeline", value: "Nov 2026" },
            { label: "Built with", value: "React, JavaScript, CSS" }
        ],

        chapters: [

            // ----- 01 Overview -----
            {
                label: "Overview",
                title: "Never forget the adapter again",
                blocks: [
                    {
                        type: "lead",
                        text: "It started as a basic packing list from our C304 lessons. I split it into components, added search, sorting and a progress card, and redesigned the whole thing."
                    },
                    {
                        type: "image",
                        src: "./assets/projects/travel-list-screen.jpg",
                        caption: "Half packed. Ticked items are crossed out and the progress card fills up"
                    }
                ]
            },

            // ----- 02 The app -----
            {
                label: "The app",
                title: "What you can do with it",
                blocks: [
                    {
                        type: "grid",
                        items: [
                            { title: "Add items", text: "Pick a quantity, type what it is and add it to the list." },
                            { title: "Pack", text: "Tick an item to cross it out, or remove it with the cross." },
                            { title: "Search and sort", text: "Search by name, and sort by the order you added, by name or by what's packed." },
                            { title: "Progress", text: "A big percentage and a bar that fill up as you pack, with a message once it's all done." }
                        ]
                    },
                    {
                        type: "image",
                        src: "./assets/projects/travel-mobile.jpg",
                        caption: "On a phone everything stacks into one column"
                    }
                ]
            },

            // ----- 03 How it works -----
            {
                label: "How it works",
                title: "Components and state",
                blocks: [
                    {
                        type: "tabs",
                        tabs: [
                            {
                                label: "Components",
                                blocks: [
                                    {
                                        type: "table",
                                        mono: 1,
                                        rows: [
                                            ["Component", "What it does"],
                                            ["App", "Holds the list and the add, delete and tick functions"],
                                            ["Logo", "The title and the moving strip of places"],
                                            ["Form", "Quantity and item name, then sends it up to App"],
                                            ["PackingList", "The list, with search and sort"],
                                            ["Item", "One row with a tick box, the item and a delete button"],
                                            ["Stats", "Works out and shows the progress"]
                                        ]
                                    }
                                ]
                            },
                            {
                                label: "State",
                                blocks: [
                                    {
                                        type: "specs",
                                        rows: [
                                            ["The list", "Kept in App and passed down, so the list and the progress card always match"],
                                            ["Updating", "Adding, deleting and ticking all make a new list instead of changing the old one"],
                                            ["Search and sort", "Kept in PackingList, since nothing else needs them"],
                                            ["Progress", "Worked out from the list every time, so it's never out of date"]
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },

            // ----- 04 Challenges -----
            {
                label: "Challenges",
                title: "Things I had to work out",
                blocks: [
                    {
                        type: "points",
                        items: [
                            "JavaScript's sort changes the array it's called on, which would mess up the real list. I sort a copy with slice() so the list keeps its order.",
                            "Search and sort had to work together, so the list is filtered by the search first and then the result gets sorted.",
                            "An empty list would divide by zero for the percentage, so the progress card checks for that and shows 0%.",
                            "Ticking an item makes a new copy of it with packed flipped, so React picks up the change."
                        ]
                    },
                    {
                        type: "code",
                        file: "src/components/PackingList.js",
                        lang: "JavaScript",
                        caption: "Trimmed. Search first, then sort a copy so the real list isn't changed.",
                        code: `// only show items that match the search
const filteredItems = items.filter((item) =>
  item.description.toLowerCase().includes(search.toLowerCase())
);

// sort a copy so the real list isn't changed
let sortedItems = filteredItems;

if (sortBy === "description") {
  sortedItems = filteredItems
    .slice()
    .sort((a, b) => a.description.localeCompare(b.description));
}

if (sortBy === "packed") {
  sortedItems = filteredItems
    .slice()
    .sort((a, b) => Number(a.packed) - Number(b.packed));
}`
                    }
                ]
            },

            // ----- 05 What's next -----
            {
                label: "What's next",
                title: "What I'd add next",
                blocks: [
                    {
                        type: "points",
                        items: [
                            "Save the list with localStorage, so it's still there after a refresh.",
                            "Let people edit an item instead of deleting and adding it again.",
                            "Allow more than 3 of an item."
                        ]
                    }
                ]
            }
        ],

        credits: [
            { label: "Starter code from the C304 lesson materials" },
            { label: "Hero photo from Unsplash", url: "https://unsplash.com" }
        ],

        references: [
            { label: "React docs: Updating arrays in state", url: "https://react.dev/learn/updating-arrays-in-state" },
            { label: "MDN: Array.prototype.sort()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort" }
        ]
    },

    // ===== MAN UNITED SINCE FERGUSON =====
    "man-united-since-ferguson": {
        title: "Man United Since Ferguson",
        meta: "Data Analysis · Personal project · 2026",
        summary: "How have Manchester United really done since Sir Alex Ferguson retired? I built every Premier League table from 2013/14 to 2025/26 with Python to find out.",
        cover: "./assets/projects/man-united-dashboard-full.jpg",
        coverRatio: "auto",
        links: [
            { label: "Dashboard", url: "https://public.tableau.com/app/profile/angelo.howe.de.leon/viz/ManUnitedSinceFerguson/ManUnitedDashboard" },
            { label: "GitHub", url: "https://github.com/Aangelo555/man-united-analysis" }
        ],
        facts: [
            { label: "Role", value: "Solo. Data, analysis and dashboard" },
            { label: "Timeline", value: "Nov 2026" },
            { label: "Tools", value: "Python (pandas), Jupyter, Tableau Public" },
            { label: "Data", value: "Match results from football-data.co.uk" }
        ],

        chapters: [

            // ----- 01 Overview -----
            {
                label: "Overview",
                title: "13 seasons after Ferguson",
                blocks: [
                    {
                        type: "lead",
                        text: "Every United fan has an opinion on what's gone wrong since 2013. I wanted to answer it with the actual results instead."
                    },
                    {
                        type: "stats",
                        items: [
                            { value: "4,940", label: "Premier League matches" },
                            { value: "13", label: "seasons, 2013/14 to 2025/26" },
                            { value: "6 of 13", label: "seasons in the top 4" },
                            { value: "3", label: "questions answered" }
                        ]
                    }
                ]
            },

            // ----- 02 Findings -----
            {
                label: "Findings",
                title: "What the data showed",
                blocks: [
                    {
                        type: "findings",
                        items: [
                            {
                                question: "How have United done against the top 4?",
                                stat: "−27",
                                statLabel: "points behind 4th in 2024/25, the worst season",
                                text: "The best was 2017/18, 6 points above 4th. The closest miss was 2015/16, level on points but behind on goal difference. Results go up and down every couple of seasons, with no steady improvement."
                            },
                            {
                                question: "How much better are United at home than away?",
                                stat: "10 of 13",
                                statLabel: "seasons with more points per game at home",
                                text: "The biggest gap was 2022/23, 2.53 points per game at home against 1.42 away. The big exception was 2020/21, the season played in empty stadiums during COVID."
                            },
                            {
                                question: "Are United scoring less or conceding more?",
                                stat: "54 to 58",
                                statLabel: "goals conceded in the 3 worst seasons",
                                text: "In top 4 seasons United conceded 28 to 50. In the worst 3 they also scored less, but conceding went up more than scoring went down."
                            }
                        ]
                    }
                ]
            },

            // ----- 03 Process -----
            {
                label: "Process",
                title: "Building every league table",
                blocks: [
                    {
                        type: "grid",
                        items: [
                            { title: "Loaded the results", text: "Pulled 13 seasons of match results straight from football-data.co.uk with pandas." },
                            { title: "Split every match", text: "Each match became a home row and an away row, so every team has one row per game." },
                            { title: "Built the tables", text: "3 points for a win, 1 for a draw, then sorted by points, goal difference and goals scored." },
                            { title: "Compared and charted", text: "United against 4th place, home against away, goals for against goals against, then into Tableau." }
                        ]
                    },
                    {
                        type: "code",
                        file: "epl_analysis.ipynb",
                        lang: "Python",
                        caption: "Trimmed. Splitting each match into a home row and an away row means every team's results can be added up the same way.",
                        code: `# home team's view of each match
home = pd.DataFrame({
    "season": df["season"],
    "team": df["HomeTeam"],
    "venue": "Home",
    "goals_for": df["FTHG"],
    "goals_against": df["FTAG"]
})

# away team's view of each match
away = pd.DataFrame({ ... })  # same, with the goals swapped

games = pd.concat([home, away], ignore_index=True)

# 3 for a win, 1 for a draw, 0 for a loss
games["points"] = 0
games.loc[games["goals_for"] > games["goals_against"], "points"] = 3
games.loc[games["goals_for"] == games["goals_against"], "points"] = 1`
                    }
                ]
            },

            // ----- 04 Limits -----
            {
                label: "Limits",
                title: "What the data can't tell you",
                blocks: [
                    {
                        type: "points",
                        items: [
                            "League positions are worked out from points, goal difference and goals scored. Points deductions aren't included, so a position could be off in a season where a team had points taken away.",
                            "Home and away points per game come from 19 games each, so one or two results can swing a season.",
                            "Results only show what happened, not why. Managers, injuries and transfers aren't in this data."
                        ]
                    }
                ]
            }
        ],

        credits: [],

        references: [
            { label: "football-data.co.uk", url: "https://www.football-data.co.uk" },
            { label: "pandas docs", url: "https://pandas.pydata.org/docs" },
            { label: "Tableau Public", url: "https://public.tableau.com" }
        ]
    },

    // ===== POLYPATH =====
    "polypath": {
        title: "PolyPath",
        meta: "AI Chatbot · Team project · 2026",
        summary: "An AI career advisor that helps School of Infocomm students work out which courses and careers fit them. The idea was mine, I built the university side of the bot's knowledge base, and I did the marketing.",
        cover: "./assets/projects/polypath-cover.jpg",
        coverRatio: "auto",
        links: [
            { label: "Live site", url: "https://c240-team3.vercel.app" },
            { label: "GitHub", url: "https://github.com/weihao2/C240-team3" }
        ],
        facts: [
            { label: "My part", value: "The idea, university data and marketing" },
            { label: "Team", value: "4 students" },
            { label: "Module", value: "C240 AI Essentials and Innovations" },
            { label: "Built with", value: "Botpress, n8n, React, Express, MySQL" }
        ],

        chapters: [

            // ----- 01 Overview -----
            {
                label: "Overview",
                title: "Which path is right for me?",
                blocks: [
                    {
                        type: "lead",
                        text: "The tech job market has changed a lot and it's hard to predict now. With the AI boom, a lot of tech students aren't sure whether to stick with tech or move to another industry. As a tech student myself, I came up with PolyPath to help with that."
                    },
                    {
                        type: "text",
                        text: [
                            "School of Infocomm students have a lot of diplomas, modules and university routes to choose from, and the information is spread all over the place. PolyPath puts it into one chatbot you can just ask.",
                            "It was the final assessment for C240 AI Essentials and Innovations, built by a team of 4. My teammates built the website and its login. I gathered the university side of the bot's data and added it to its knowledge base, so it can answer questions like which degrees you can go for after your diploma and what grades you need."
                        ]
                    }
                ]
            },

            // ----- 02 My part -----
            {
                label: "My part",
                title: "What I did",
                blocks: [
                    {
                        type: "specs",
                        rows: [
                            ["The idea", "PolyPath was my idea, from seeing how unsure tech students are about where the industry is going"],
                            ["University data", "Gathered the computing degrees at NUS, NTU, SMU, SIT, SUSS and SUTD, with a link to every programme and the grade profiles (IGP) for getting in"],
                            ["Knowledge base", "Added that data into the bot's knowledge base in Botpress, so its answers about universities come from real sources"],
                            ["Marketing", "Made the logo, poster, brochure and promo video using AI tools, as the module asked"]
                        ]
                    },
                    {
                        type: "stats",
                        items: [
                            { value: "6", label: "universities" },
                            { value: "30", label: "degree programmes" },
                            { value: "4", label: "grade profile (IGP) tables" }
                        ]
                    },
                    {
                        type: "image",
                        src: "./assets/projects/polypath-mindmap.jpg",
                        caption: "The bot's knowledge base as a mind map. The university pathways branch is the data I gathered and added"
                    }
                ]
            },

            // ----- 03 Marketing -----
            {
                label: "Marketing",
                title: "Getting students to try it",
                blocks: [
                    {
                        type: "lead",
                        text: "I also did the marketing: the logo, a poster, a tri-fold brochure and a short promo video, all built around one line, \"Your course. Your path. Your future.\""
                    },
                    {
                        type: "text",
                        text: ["Part of the module was learning how to use AI tools, so we were asked to make our marketing with them. I used them for every piece, and kept everything on the same teal colours, the same line and the same logo so it all looks like one brand."]
                    },
                    {
                        type: "gallery",
                        columns: "3fr 2fr",
                        items: [
                            { src: "./assets/projects/polypath-poster.jpg", caption: "The poster: one big message, the 4 main features and a clear call to action" },
                            { src: "./assets/projects/polypath-logo.jpg", caption: "The logo, a P that turns into a path" }
                        ]
                    },
                    {
                        type: "image",
                        src: "./assets/projects/polypath-brochure.jpg",
                        caption: "The tri-fold brochure: why PolyPath, how it works in 4 steps, and the key features"
                    },
                    {
                        type: "video",
                        src: "./assets/projects/polypath-video.mp4",
                        poster: "./assets/projects/polypath-video-poster.jpg",
                        caption: "A 1 minute promo video made with an AI presenter in Synthesia"
                    }
                ]
            },

            // ----- 04 The product -----
            {
                label: "The product",
                title: "What students can do",
                blocks: [
                    {
                        type: "grid",
                        items: [
                            { title: "Ask the bot", text: "Ask about courses, modules, university routes or careers and get an answer from the knowledge base." },
                            { title: "Explore careers", text: "Browse roles across Design, Engineering, Data and Business, with search and filters." },
                            { title: "Mind map", text: "See how the diplomas, university pathways and career tracks connect." },
                            { title: "Accounts", text: "Sign up and log in to use the site." }
                        ]
                    },
                    {
                        type: "image",
                        src: "./assets/projects/polypath-explore.jpg",
                        caption: "Browse career paths, filtered by area"
                    }
                ]
            },

            // ----- 05 How it's built -----
            {
                label: "How it's built",
                title: "The bot and the site",
                blocks: [
                    {
                        type: "stack",
                        parts: [
                            { label: "Chatbot", name: "Botpress", host: "with n8n", text: "Answers students' questions using the course and career data." },
                            { label: "Website", name: "React app", host: "Vite", text: "Home, Explore, the mind map and the link to the bot." },
                            { label: "Server", name: "Express API", host: "MySQL", text: "Sign up and log in, with hashed passwords and JWT." }
                        ]
                    }
                ]
            }
        ],

        credits: [],

        references: [
            { label: "Botpress", url: "https://botpress.com" },
            { label: "n8n", url: "https://n8n.io" },
            { label: "Republic Polytechnic, School of Infocomm", url: "https://www.rp.edu.sg" },
            { label: "Skills Framework, SkillsFuture Singapore", url: "https://www.skillsfuture.gov.sg/skills-framework" }
        ]
    }

};

// order of the "Next project" links at the bottom of each page
const PROJECT_ORDER = [
    "pc-build-planner",
    "studyhub",
    "angelos-pizza-co",
    "hdb-resale-analysis",
    "whos-that-bloke",
    "my-travel-list",
    "man-united-since-ferguson",
    "polypath"
];
