import { lessons } from "./lessons/index.js";
import { legacyThreeNumberExpressions } from "./lessons/signed-numbers/legacy-three-number-questions.js";
// The eight original fraction questions keep their answers, hints, and completion.
export const legacyFractionMap = [
  ["fractions-add-subtract", 0],
  ["fractions-add-subtract", 8],
  ["fractions-multiply", 4],
  ["fractions-divide", 3],
  ["fractions-mixed", 4],
  ["fractions-mixed", 5],
  ["fractions-mixed", 6],
  ["fractions-mixed", 7],
];
export function migrateFractionProgress(state) {
  const legacy = state?.progress?.["fractions-1"];
  if (!legacy) return state;
  const progress = { ...state.progress };
  delete progress["fractions-1"];
  for (let old = 0; old < legacyFractionMap.length; old++) {
    const [id, index] = legacyFractionMap[old];
    const current = progress[id];
    const p = current
      ? {
          ...current,
          solved: [...current.solved],
          answers: { ...current.answers },
          hints: [...(current.hints || [])],
          reveals: [...(current.reveals || [])],
        }
      : {
          index: 0,
          stage: "example",
          solved: [],
          answers: {},
          hints: [],
          reveals: [],
        };
    if (legacy.solved?.includes(old) && !p.solved.includes(index))
      p.solved.push(index);
    if (
      typeof legacy.answers?.[old] === "string" &&
      p.answers[index] === undefined
    )
      p.answers[index] = legacy.answers[old];
    for (const key of ["hints", "reveals"])
      if (legacy[key]?.includes(old) && !p[key].includes(index))
        p[key].push(index);
    if (state.lesson === "fractions-1" && legacy.index === old) {
      p.index = index;
      p.stage = legacy.stage === "practice" ? "practice" : "example";
    }
    progress[id] = p;
  }
  const active =
    legacyFractionMap[
      Number.isInteger(legacy.index) && legacy.index >= 0 && legacy.index < 8
        ? legacy.index
        : 0
    ][0];
  return {
    ...state,
    progress,
    lesson: state.lesson === "fractions-1" ? active : state.lesson,
  };
}

export function migrateSignedProgress(state) {
  const legacy = state?.progress?.["integers-add-subtract-2"];
  if (!legacy) return state;
  for (const key of ["solved", "hints", "reveals"]) {
    const list = legacy[key] || [];
    if (
      !Array.isArray(list) ||
      list.some(
        (i) =>
          !Number.isInteger(i) ||
          i < 0 ||
          i >= legacyThreeNumberExpressions.length,
      )
    )
      throw Error(
        "The old signed-number progress contains an invalid question number.",
      );
  }
  if (
    !legacy.answers ||
    typeof legacy.answers !== "object" ||
    Array.isArray(legacy.answers)
  )
    throw Error("The old saved answers are invalid.");
  for (const [key, value] of Object.entries(legacy.answers))
    if (
      !/^\d+$/.test(key) ||
      Number(key) >= legacyThreeNumberExpressions.length ||
      typeof value !== "string" ||
      value.length > 500
    )
      throw Error("The old saved answers are invalid.");
  const targets = lessons.filter((l) =>
    ["integers-add-subtract-small-3", "integers-add-subtract-large-3"].includes(
      l.id,
    ),
  );
  const progress = { ...state.progress };
  delete progress["integers-add-subtract-2"];
  let activeLesson = state.lesson;
  for (const [oldIndex, expression] of legacyThreeNumberExpressions.entries()) {
    const matches = targets
      .flatMap((l) =>
        l.problems.map((p, index) => ({ id: l.id, index, expr: p.expr })),
      )
      .filter((p) => p.expr === expression);
    if (matches.length !== 1)
      throw Error(
        "A previous signed-number question could not be mapped uniquely.",
      );
    const { id, index } = matches[0],
      existing = progress[id];
    const p = existing
      ? {
          ...existing,
          solved: [...existing.solved],
          answers: { ...existing.answers },
          hints: [...(existing.hints || [])],
          reveals: [...(existing.reveals || [])],
        }
      : {
          index: 0,
          stage: "example",
          solved: [],
          answers: {},
          hints: [],
          reveals: [],
        };
    for (const key of ["solved", "hints", "reveals"])
      if ((legacy[key] || []).includes(oldIndex) && !p[key].includes(index))
        p[key].push(index);
    if (
      typeof legacy.answers[oldIndex] === "string" &&
      p.answers[index] === undefined
    )
      p.answers[index] = legacy.answers[oldIndex];
    const current =
      Number.isInteger(legacy.index) &&
      legacy.index >= 0 &&
      legacy.index < legacyThreeNumberExpressions.length
        ? legacy.index
        : 0;
    if (state.lesson === "integers-add-subtract-2" && oldIndex === current) {
      activeLesson = id;
      p.index = index;
      p.stage = legacy.stage === "practice" ? "practice" : "example";
    }
    progress[id] = p;
  }
  return { ...state, progress, lesson: activeLesson };
}

export function migrateLessonProgress(state) {
  return migrateAlgebraProgress(migrateSignedProgress(migrateFractionProgress(state)));
}

export function migrateAlgebraProgress(state) {
  const legacy = state?.progress?.["algebra-equations"];
  if (!legacy) return state;
  for (const key of ["solved", "hints", "reveals"]) {
    if (!Array.isArray(legacy[key] || []) || (legacy[key] || []).some((index) => !Number.isInteger(index) || index < 0 || index >= 16)) {
      throw Error("The previous equation progress contains an invalid problem number.");
    }
  }
  if (!legacy.answers || typeof legacy.answers !== "object" || Array.isArray(legacy.answers)) throw Error("The saved equation answers are invalid.");
  for (const [key, value] of Object.entries(legacy.answers)) {
    if (!/^\d+$/.test(key) || Number(key) >= 16 || typeof value !== "string" || value.length > 500) throw Error("The saved equation answers are invalid.");
  }
  if (legacy.failedChecks !== undefined) {
    if (!legacy.failedChecks || typeof legacy.failedChecks !== "object" || Array.isArray(legacy.failedChecks)) throw Error("The saved equation attempts are invalid.");
    for (const [key, value] of Object.entries(legacy.failedChecks)) {
      if (!/^\d+$/.test(key) || Number(key) >= 16 || !Number.isInteger(value) || value < 0 || value > 2) throw Error("The saved equation attempts are invalid.");
    }
  }
  const progress = { ...state.progress };
  delete progress["algebra-equations"];
  const active = Number.isInteger(legacy.index) && legacy.index >= 0 && legacy.index < 16 ? legacy.index : 0;
  for (const [id, offset] of [["algebra-one-step", 0], ["algebra-two-step", 8]]) {
    const existing = progress[id];
    const next = existing ? structuredClone(existing) : { index: 0, stage: "example", solved: [], answers: {}, hints: [], reveals: [] };
    for (let index = 0; index < 8; index++) {
      const old = index + offset;
      for (const key of ["solved", "hints", "reveals"]) {
        next[key] ||= [];
        if (legacy[key]?.includes(old) && !next[key].includes(index)) next[key].push(index);
      }
      if (legacy.answers[old] !== undefined && next.answers[index] === undefined) next.answers[index] = legacy.answers[old];
      if (legacy.failedChecks?.[old] !== undefined) {
        next.failedChecks ||= {};
        next.failedChecks[index] = Math.max(next.failedChecks[index] || 0, legacy.failedChecks[old]);
      }
      if (state.lesson === "algebra-equations" && old === active) {
        next.index = index;
        next.stage = legacy.stage === "practice" ? "practice" : "example";
      }
    }
    progress[id] = next;
  }
  return { ...state, progress, lesson: state.lesson === "algebra-equations" ? (active < 8 ? "algebra-one-step" : "algebra-two-step") : state.lesson };
}
