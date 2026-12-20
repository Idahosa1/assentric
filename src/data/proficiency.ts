import html from "../assets/app/tech/html.svg";
import js from "../assets/app/tech/js.svg";
import css from "../assets/app/tech/css.svg";
import react from "../assets/app/tech/react.svg";
import ts from "../assets/app/tech/ts.svg";
import angular from "../assets/app/tech/angular.svg";
import swift from "../assets/app/tech/swift.svg";
import kotlin from "../assets/app/tech/kotlin.svg";
import vue from "../assets/app/tech/vue.svg";
import node from "../assets/app/tech-back/node.svg";
import python from "../assets/app/tech-back/python.svg";
import go from "../assets/app/tech-back/go.svg";
import java from "../assets/app/tech-back/java.svg";
import php from "../assets/app/tech-back/php.svg";
import ruby from "../assets/app/tech-back/ruby.svg";
import csharp from "../assets/app/tech-back/csharp.svg";
import rust from "../assets/app/tech-back/rust.svg";
import sql from "../assets/app/tech-back/sql.svg";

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

// Backend icons are drawn for the demo in the same outline style as the Figma frontend set.
export const backend: Skill[] = [
  { name: "Node.js", icon: node, w: 16, h: 16, value: 88 },
  { name: "Python", icon: python, w: 16, h: 16, value: 72 },
  { name: "Go", icon: go, w: 16, h: 16, value: 54 },
  { name: "Java", icon: java, w: 16, h: 16, value: 47 },
  { name: "PHP", icon: php, w: 16, h: 16, value: 33 },
  { name: "Ruby", icon: ruby, w: 16, h: 16, value: 18 },
  { name: "C#", icon: csharp, w: 16, h: 16, value: 41 },
  { name: "Rust", icon: rust, w: 16, h: 16, value: 9 },
  { name: "SQL", icon: sql, w: 16, h: 16, value: 76 },
];
