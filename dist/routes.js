import { lessons, topics } from "./lessons.js";

const views = new Set(["lab", "progress", "settings", "admin"]);

export function routeFor(state) {
  if (state.view !== "lessons") return `#/${state.view}`;
  if (state.activity) return `#/activities/${state.activity.topic}/${state.activity.mode.replace("-setup", "")}`;
  if (state.lesson) return `#/lessons/${state.lesson}`;
  return state.topic && state.topic !== "all" ? `#/topics/${state.topic}` : "#/lessons";
}

export function readRoute(hash) {
  if (!hash || hash === "#") return null;
  const parts = hash.replace(/^#\/?/, "").split("/");
  if (parts.length === 1 && views.has(parts[0])) return { view: parts[0] };
  if (parts[0] === "lessons" && parts.length <= 2) {
    const id = parts[1] === "algebra-equations" ? "algebra-one-step" : parts[1];
    if (!id) return { view: "lessons", topic: "all", lesson: null };
    const lesson = lessons.find((item) => item.id === id);
    if (lesson) return { view: "lessons", topic: lesson.topic, lesson: id };
  }
  const topic = topics.find(({ id }) => id === parts[1]);
  if (parts[0] === "topics" && parts.length === 2 && topic) return { view: "lessons", topic: topic.id, lesson: null };
  const mode = parts[2];
  const available = topic && !topic.lessonsOnly && (mode === "review" || (mode === "quiz" && topic.quizPassKey) || (mode === "warmup" && ["integers", "pemdas"].includes(topic.id)));
  if (parts[0] === "activities" && parts.length === 3 && available) return { view: "lessons", topic: topic.id, lesson: null, mode };
  return { view: "lessons", topic: "all", lesson: null };
}
