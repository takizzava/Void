// entrypoint for the web package

declare module "confdetect-wasm";

import initWasm, { ConfDetect } from "confdetect-wasm";
import { useConfidentialCheck } from "./hooks";
import { ConfirmationDialog } from "./ConfirmationDialog";

let detector: ConfDetect | null = null;

export async function initConfDetect(rules: string) {
  await initWasm();
  detector = new ConfDetect(rules);
}

export function isConfidential(input: string, fieldName?: string): boolean {
  if (!detector) {
    throw new Error("ConfDetect not initialized");
  }
  return detector.is_confidential(input, fieldName || null);
}

export function detectType(input: string, fieldName?: string): string | null {
  if (!detector) {
    throw new Error("ConfDetect not initialized");
  }
  return detector.detect_type(input, fieldName || null) || null;
}

export function detectRule(input: string, fieldName?: string): string | null {
  if (!detector) {
    throw new Error("ConfDetect not initialized");
  }
  return detector.detect_rule(input, fieldName || null) || null;
}

export { useConfidentialCheck, ConfirmationDialog };
