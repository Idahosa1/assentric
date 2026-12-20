// Course descriptions for the details page. Two short paragraphs each:
// what the course covers, then who it suits and what you leave with.
export const descriptions: Record<string, [string, string]> = {
  "advanced-html": [
    "Go past the basics of HTML and CSS and learn the layout tools that modern sites are built on. You will work with CSS Grid, container queries, custom properties and cascade layers, and see how semantic markup makes pages easier to style, test and maintain.",
    "This course suits developers who can already build a simple page and want their layouts to hold up on every screen size. By the end you will rebuild a full landing page from a design file, with no layout hacks left in the code.",
  ],
  "fundamentals-html": [
    "Start from an empty file and learn how web pages are put together. The course covers document structure, text and links, images, forms, the box model and the basics of Flexbox, with short exercises after every lesson.",
    "No experience is needed. Each chapter ends with a small page you build yourself, so you finish with a set of working pages and a clear picture of what HTML does and what CSS does.",
  ],
  "abc-frontend": [
    "A plain-language tour of frontend development: how browsers load a page, what HTML, CSS and JavaScript each do, and how a framework such as React fits on top. Every idea comes with a small demo you can change and break.",
    "It is written for career changers and designers who want to understand the code behind interfaces. You leave knowing the vocabulary, the tools, and which skill to learn next.",
  ],
  negotiation: [
    "Negotiation is part of every job, from salary talks to project deadlines. This course teaches you to prepare properly, find out what the other side actually needs, and make offers that leave room to move.",
    "Role-play exercises with feedback cover the conversations people avoid most: asking for a raise, pushing back on scope, and saying no without burning a bridge.",
  ],
  communication: [
    "Teams rarely fail on skill. They fail on misunderstandings. This course covers clear written updates, useful meetings, giving and receiving feedback, and explaining technical work to people who do not share your background.",
    "Each lesson ends with a template or checklist you can use the same day, such as a weekly update format and a short guide for running a decision meeting.",
  ],
  "web-dev": [
    "A complete path from your first HTML tag to a deployed web app. You will learn responsive layouts, JavaScript, working with APIs, a frontend framework, and how to put your work online.",
    "The course is project based: you build a portfolio site, a weather app and a small full stack project. It is long, so plan for a few weeks, but you finish with real work to show.",
  ],
  swift: [
    "Learn Swift, the language behind apps for iPhone, iPad and Mac. The course covers the core language, optionals, structs and classes, then moves into SwiftUI to build interfaces that respond to data.",
    "You will finish by building a habit tracker app with lists, navigation and saved data. Some programming experience helps, but every concept is explained from the start.",
  ],
  backend: [
    "Find out what happens after a user clicks a button: servers, APIs, databases and authentication. The course explains each part with diagrams first, then with working code.",
    "It suits frontend developers who want to understand the whole system, and beginners deciding whether backend work is for them. You build a small API with a database by the final chapter.",
  ],
  marketing: [
    "Good products still need people to find them. This course covers positioning, writing copy that explains what you do, choosing channels, and measuring what is working without drowning in dashboards.",
    "It is aimed at founders, freelancers and developers launching side projects. You will write a one-page marketing plan for your own product as you go.",
  ],
  bricks: [
    "Collaboration across time zones and disciplines needs habits, not just tools. This course looks at how strong teams share context, hand work over, and keep decisions written down where everyone can find them.",
    "You will practise writing project briefs and handover notes, and leave with a simple team agreement you can adapt for your own group.",
  ],
  vibecode: [
    "Learn to build software by describing what you want to an AI model, then reviewing and shaping what it produces. The course covers writing clear prompts, breaking work into steps, and checking generated code properly.",
    "It is practical rather than theoretical. You will ship a small working app by guiding an AI assistant, and learn where human judgement still matters most.",
  ],
  "typescript-react": [
    "Add TypeScript to your React work without slowing down. You will type props, state, hooks, context and API responses, and learn the handful of patterns that cover most real components.",
    "The course assumes you already know React. By the end you will convert a small JavaScript app to TypeScript and fix the bugs the compiler finds along the way.",
  ],
  "clean-css": [
    "CSS gets messy when a project grows. This course covers naming conventions, design tokens, component-scoped styles and cascade layers, so styles stay predictable as more people touch them.",
    "You will refactor a cluttered stylesheet into a tidy, token-based system and set up linting rules that keep it that way.",
  ],
  "git-github": [
    "Git is easier when you understand what it is doing. This course explains commits, branches, merging and rebasing with clear diagrams, then moves to team habits on GitHub: pull requests, reviews and resolving conflicts.",
    "You will practise on a shared practice repository, so you get to make mistakes and fix them before it matters at work.",
  ],
  "python-data": [
    "Use Python to clean, explore and chart real data. The course covers the language basics, then pandas for tables and matplotlib for charts, using public datasets throughout.",
    "No data background is needed. You finish with a short analysis notebook that answers a real question, written up so someone else can follow it.",
  ],
  "node-apis": [
    "Build REST APIs with Node.js from the ground up. You will handle routing, validation, authentication and errors, connect a database, and write tests for your endpoints.",
    "The course suits JavaScript developers who want to work on the server. The final project is a small task-tracking API, deployed and documented.",
  ],
  "ui-design": [
    "Learn the design basics that make interfaces feel right: spacing, alignment, type scales, colour and hierarchy. Each idea is shown with before and after examples taken from real apps.",
    "It is written for developers who want to make better decisions when there is no designer around. You will redesign one of your own screens by the end.",
  ],
  "public-speaking": [
    "Nerves are normal; this course helps you work with them. It covers planning a talk, opening strongly, using slides sparingly, and handling questions you did not expect.",
    "You will record short practice talks and review them against a simple checklist, so you can see your own progress lesson by lesson.",
  ],
  "testing-js": [
    "Write tests that catch real bugs without slowing your team down. The course covers unit tests, component tests and end-to-end tests, and when each one is worth writing.",
    "You will add a test suite to an existing app, set it to run on every pull request, and learn how to keep tests fast and readable as the app grows.",
  ],
  "sql-basics": [
    "SQL is how most companies ask questions of their data. This course starts with selecting and filtering, then moves to joins, grouping and simple reports.",
    "Every lesson uses the same sample database of a small online shop, so by the end you can answer real business questions on your own.",
  ],
  "product-thinking": [
    "Engineers who understand the product make better technical decisions. This course covers talking to users, defining problems clearly, measuring outcomes and making trade-offs you can explain.",
    "You will write a short product brief for a feature at your own company or project, and learn how to push back on requests that do not solve the real problem.",
  ],
  accessibility: [
    "Around one in six people lives with a disability, and many of them use the web with assistive technology. This course covers semantic HTML, keyboard support, screen readers, colour contrast and accessible forms.",
    "You will audit a real page, fix what you find, and learn how to test accessibility as part of your normal workflow rather than as a final check.",
  ],
  "kotlin-android": [
    "Learn Kotlin and build Android apps with Jetpack Compose. The course covers the language, then layouts, navigation, state and saving data on the device.",
    "You finish with a notes app running on your own phone. Experience with another programming language helps, but it is not required.",
  ],
  leadership: [
    "Moving from engineer to team lead changes your job more than your title. This course covers one-to-ones, delegating well, running planning, and giving feedback that people can act on.",
    "It draws on interviews with first-time leads about what surprised them, and leaves you with a ninety-day plan for your new role.",
  ],
  devops: [
    "Get code from your laptop to production safely. The course covers version control workflows, automated builds and tests, deployment pipelines, and basic monitoring and alerts.",
    "You will set up a full pipeline for a small app, so every change is tested and deployed automatically, and you can see when something goes wrong.",
  ],
  "figma-devs": [
    "Read design files the way designers intend. This course covers frames, auto layout, components, variables and inspect mode, so you can turn a Figma file into code with fewer questions back and forth.",
    "It is short and practical. You will build one screen from a real design file and learn what to ask a designer when something is missing.",
  ],
  "interview-prep": [
    "Prepare for frontend interviews with less guesswork. The course covers JavaScript and React questions, live coding, take-home tasks and the system design questions that come up for mid-level roles.",
    "You will also practise talking about your own projects clearly, which is often what decides the offer.",
  ],
  "remote-work": [
    "Working remotely gives you freedom and removes structure. This course covers planning your week, protecting focus time, staying visible to your team, and knowing when to log off.",
    "Each lesson is short and ends with one habit to try for a week, so you can build a routine that suits you rather than copying someone else's.",
  ],
};
