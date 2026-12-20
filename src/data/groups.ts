import hands from "../assets/app/groups/group-hands.jpg";
import network from "../assets/app/groups/group-network.jpg";
import megaphone from "../assets/app/groups/group-megaphone.jpg";
import { people } from "./people";

export type Group = { id: number; image: string; members: string[]; others: number; facilitator: string; about: string };

// Each group works on its own project, so each one reads differently.
const details = [
  { facilitator: "Facilitated by Amaka Obi", about: "Building a smart productivity app that plans your day from your calendar and to-do list. This is the main discussion group for the project; designs, tasks and weekly demos are shared here." },
  { facilitator: "Facilitated by Tunde Bakare", about: "A small team rebuilding a local clinic's appointment booking site, with a focus on speed on slow mobile networks. Expect code reviews every Tuesday and a live user test at the end." },
  { facilitator: "Facilitated by Zainab Musa", about: "Designing and coding a campaign landing page for a student-run radio station. Good for anyone who wants practice turning a Figma file into a responsive page." },
  { facilitator: "Facilitated by David Okafor", about: "Creating an open source component library for African payment flows, from card forms to mobile money. You will write components, tests and the documentation site." },
  { facilitator: "Facilitated by Chioma Eze", about: "Building a dashboard that tracks study habits for exam candidates, using real anonymised data. A good fit if you enjoy charts, data and clean layouts." },
  { facilitator: "Facilitated by Ibrahim Sani", about: "Shipping a simple marketplace for local artisans to list and sell their work. The group covers the frontend, a small API and getting the first ten sellers onboard." },
];
const images = [hands, network, megaphone, hands, network, megaphone];
const ids = [24, 23, 22, 21, 20, 19];

export const groups: Group[] = ids.map((id, i) => ({
  id,
  image: images[i],
  members: [people[i % 8], people[(i + 1) % 8], people[(i + 2) % 8], people[(i + 3) % 8]],
  others: 56 - i * 3,
  facilitator: details[i].facilitator,
  about: details[i].about,
}));
