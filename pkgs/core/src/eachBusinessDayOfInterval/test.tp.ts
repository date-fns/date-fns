import { vi } from "vitest";
import { tpyEachBusinessDayOfInterval } from "./index.tp.ts";

vi.mock(import("./index.ts"), () => ({
  eachBusinessDayOfInterval: tpyEachBusinessDayOfInterval,
}));

await import("./test.ts");
