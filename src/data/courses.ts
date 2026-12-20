import advancedHtml from "../assets/app/courses/course-advanced-html.jpg";
import fundamentalsHtml from "../assets/app/courses/course-fundamentals-html.jpg";
import abcFrontend from "../assets/app/courses/course-abc-frontend.jpg";
import negotiation from "../assets/app/courses/course-negotiation.jpg";
import communication from "../assets/app/courses/course-communication.jpg";
import swift from "../assets/app/courses/course-swift.jpg";
import backend from "../assets/app/courses/course-backend.jpg";
import bricks from "../assets/app/courses/course-bricks.jpg";
import vibecode from "../assets/app/courses/course-vibecode.jpg";

export type Course = {
  id: string;
  title: string;
  image: string;
  takenBy: number;
  lessons: number;
  /** Lessons the demo user has finished. Undefined means not started. */
  done?: number;
  price: number;
  oldPrice: number;
  duration: string;
  chapters: { title: string; lessons: string[] }[];
};

const lorem =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

export const courseDescription = [lorem, lorem];

const chapters = (a: string, b: string) => [
  { title: a, lessons: ["Welcome and course overview", "Key ideas you will use", "Your first exercise"] },
  {
    title: b,
    lessons: [
      "Setting goals",
      "Working with feedback",
      "Practice round one",
      "Practice round two",
      "Common mistakes",
      "Case study",
      "Putting it together",
      "Final quiz",
    ],
  },
];

export const courses: Course[] = [
  { id: "advanced-html", title: "Advanced HTML/CSS", image: advancedHtml, takenBy: 120, lessons: 22, done: 14, price: 10500, oldPrice: 14000, duration: "5 hours 20 minutes", chapters: chapters("Modern layout", "Responsive patterns") },
  { id: "fundamentals-html", title: "Fundamentals of HTML/CSS", image: fundamentalsHtml, takenBy: 480, lessons: 36, done: 36, price: 8000, oldPrice: 10000, duration: "7 hours", chapters: chapters("The basics", "Styling pages") },
  { id: "abc-frontend", title: "Getting to know the ABC of Frontend development", image: abcFrontend, takenBy: 1200, lessons: 19, done: 8, price: 9500, oldPrice: 12000, duration: "4 hours 10 minutes", chapters: chapters("How the web works", "Your first app") },
  { id: "negotiation", title: "The sacred art of negotiation", image: negotiation, takenBy: 1140, lessons: 22, done: 0, price: 7000, oldPrice: 9000, duration: "3 hours", chapters: chapters("Preparing to negotiate", "At the table") },
  { id: "communication", title: "Communication: The bedrock of collaboration", image: communication, takenBy: 1200, lessons: 44, done: 3, price: 6500, oldPrice: 8000, duration: "6 hours", chapters: chapters("Listening well", "Speaking clearly") },
  { id: "web-dev", title: "Master Web Development From Basics to Brilliance", image: advancedHtml, takenBy: 1020, lessons: 40, price: 15000, oldPrice: 20000, duration: "12 hours", chapters: chapters("Getting started", "Building real projects") },
  { id: "swift", title: "Swift: Apple's Language Of The Future", image: swift, takenBy: 480, lessons: 28, price: 12000, oldPrice: 16000, duration: "8 hours", chapters: chapters("Swift basics", "Building for iPhone") },
  { id: "backend", title: "Getting To Know The ABC Of Backend Development", image: backend, takenBy: 364, lessons: 30, price: 11000, oldPrice: 14000, duration: "9 hours", chapters: chapters("Servers and APIs", "Databases") },
  { id: "marketing", title: "Marketing: The Hidden Sauce Of Visibility", image: negotiation, takenBy: 1140, lessons: 32, price: 10500, oldPrice: 14000, duration: "5 hours 20 minutes", chapters: chapters("Introduction to Marketing", "Helping you get visibility") },
  { id: "bricks", title: "Communication: The bedrock of collaboration", image: bricks, takenBy: 1200, lessons: 18, price: 9000, oldPrice: 12000, duration: "4 hours", chapters: chapters("Team habits", "Working across time zones") },
  { id: "vibecode", title: "Vibecode: You Speak AI Does The Right", image: vibecode, takenBy: 1460, lessons: 16, price: 8500, oldPrice: 11000, duration: "3 hours 30 minutes", chapters: chapters("Talking to AI", "Shipping with AI") },
];

export const continueLearning = courses.filter((c) => c.done !== undefined);
export const availableCourses = courses.filter((c) => c.done === undefined);

export const findCourse = (id: string) => courses.find((c) => c.id === id);

export const naira = (n: number) => n.toLocaleString("en-NG");
