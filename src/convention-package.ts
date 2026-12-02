// Resolve the installed data dependency relative to this adapter, never to the agent's cwd.
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

export const CONVENTIONS_ROOT = dirname(createRequire(import.meta.url).resolve("@forgeonehundred/atdd-conventions/package.json"));
export const conventionPath = (...parts: string[]): string => join(CONVENTIONS_ROOT, ...parts);
