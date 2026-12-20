export type Badge = "Excellent" | "Very good" | "Good" | "Fair";
export type TestRow = {
  id: string;
  name: string;
  content: string;
  type: "Exam" | "Practice";
  percentile: number;
  badge: Badge;
  date: string;
};

export const history: TestRow[] = [
  { id: "t1", name: "Frontend dev - Lagos", content: "HTML, CSS, JavaScript, React", type: "Exam", percentile: 88.5, badge: "Excellent", date: "20 Jan 2026  10:24" },
  { id: "t2", name: "Practice Run #102", content: "HTML, CSS, JavaScript, React", type: "Practice", percentile: 70, badge: "Very good", date: "12 Jan 2026  13:10" },
  { id: "t3", name: "Practice Run #101", content: "HTML, CSS, JavaScript, React", type: "Practice", percentile: 49.5, badge: "Good", date: "29 Dec 2025  12:36" },
  { id: "t4", name: "Practice Run #100", content: "HTML, CSS, JavaScript, React", type: "Practice", percentile: 36, badge: "Fair", date: "10 Aug 2025  12:36" },
  { id: "t5", name: "TypeScript check-in", content: "TypeScript, React", type: "Practice", percentile: 64, badge: "Good", date: "02 Aug 2025  09:15" },
  { id: "t6", name: "Frontend dev - Abuja", content: "HTML, CSS, JavaScript", type: "Exam", percentile: 81, badge: "Very good", date: "21 Jul 2025  14:02" },
  { id: "t7", name: "Practice Run #99", content: "CSS, Accessibility", type: "Practice", percentile: 58, badge: "Good", date: "11 Jul 2025  16:40" },
];
