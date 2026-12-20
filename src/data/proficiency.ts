import html from "../assets/app/tech/html.svg";
import js from "../assets/app/tech/js.svg";
import css from "../assets/app/tech/css.svg";
import react from "../assets/app/tech/react.svg";
import ts from "../assets/app/tech/ts.svg";
import angular from "../assets/app/tech/angular.svg";
import swift from "../assets/app/tech/swift.svg";
import kotlin from "../assets/app/tech/kotlin.svg";
import vue from "../assets/app/tech/vue.svg";

export type Skill = { name: string; icon: string; w: number; h: number; value: number };

export const frontend: Skill[] = [
  { name: "HTML", icon: html, w: 16, h: 16, value: 100 },
  { name: "JavaScript", icon: js, w: 16, h: 16, value: 83 },
  { name: "CSS", icon: css, w: 16, h: 16, value: 94 },
  { name: "React", icon: react, w: 15.8, h: 14.1078, value: 79 },
  { name: "TypeScript", icon: ts, w: 13.4667, h: 13.466, value: 63 },
  { name: "Angular", icon: angular, w: 14.1334, h: 14.8, value: 21 },
  { name: "Swift", icon: swift, w: 14.1337, h: 12.1343, value: 69 },
  { name: "Kotlin", icon: kotlin, w: 10.8594, h: 11.8, value: 46 },
  { name: "Vue", icon: vue, w: 13.1302, h: 11.367, value: 1 },
];

// A second view for the filter, so it does something in the demo.
export const lastMonth: Skill[] = frontend.map((s, i) => ({ ...s, value: Math.max(1, Math.round(s.value * [0.8, 0.7, 0.9, 0.6, 0.75, 1, 0.5, 0.8, 1][i])) }));
