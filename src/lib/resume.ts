import { existsSync } from "node:fs";
import { join } from "node:path";

const RESUME_RELATIVE_PATH = "/documents/abdul-ahad-shah-resume.pdf";

/**
 * Checks on the server whether a resume PDF has been placed in `public/documents/`.
 * Prevents broken 404 download links when no PDF is configured.
 */
export function getResumeStatus(): {
  available: boolean;
  href: string;
} {
  const fullPath = join(process.cwd(), "public", "documents", "abdul-ahad-shah-resume.pdf");
  return {
    available: existsSync(fullPath),
    href: RESUME_RELATIVE_PATH,
  };
}
