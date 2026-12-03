// src/courses/index.js
import course01 from "./course01";

export const COURSES = [
  course01,
];

export const DEFAULT_COURSE_ID = COURSES[0].id;

export function getCourse(id) {
  return COURSES.find((course) => course.id === id) ?? COURSES[0];
}