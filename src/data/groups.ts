import hands from "../assets/app/groups/group-hands.jpg";
import network from "../assets/app/groups/group-network.jpg";
import megaphone from "../assets/app/groups/group-megaphone.jpg";
import { people } from "./people";

export type Group = { id: number; image: string; members: string[]; others: number; facilitator: string; about: string };

const about =
  "This group is for everyone working on the smart productivity app project. This will be the main discussion group, resources will be sent here.";
const images = [hands, network, megaphone, hands, network, megaphone];
const ids = [24, 23, 22, 21, 20, 19];

export const groups: Group[] = ids.map((id, i) => ({
  id,
  image: images[i],
  members: [people[i % 8], people[(i + 1) % 8], people[(i + 2) % 8], people[(i + 3) % 8]],
  others: 56 - i * 3,
  facilitator: "Facilitator",
  about,
}));
