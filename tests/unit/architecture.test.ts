import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const SRC_DIR = path.resolve(import.meta.dirname, "../../src");

function collectSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(fullPath));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      results.push(fullPath);
    }
  }
  return results;
}

describe("Clean Architecture & Writing Filter invariants", () => {
  const allSourceFiles = collectSourceFiles(SRC_DIR);

  it("client components do not import server-only data/content runtime modules", () => {
    const violations: string[] = [];

    for (const filePath of allSourceFiles) {
      const content = fs.readFileSync(filePath, "utf8");
      const trimmed = content.trimStart();
      if (!trimmed.startsWith(`"use client"`) && !trimmed.startsWith(`'use client'`)) {
        continue;
      }

      if (/from\s+["']@\/data\/site["']/.test(content)) {
        violations.push(`${path.relative(SRC_DIR, filePath)} imports @/data/site`);
      }
      if (/from\s+["']node:fs["']/.test(content)) {
        violations.push(`${path.relative(SRC_DIR, filePath)} imports node:fs`);
      }
      // Value imports of @/lib/content are forbidden in client components (import type is fine)
      const contentImports = content.match(/^import\s+(?!type\b).*from\s+["']@\/lib\/content["']/gm);
      if (contentImports) {
        violations.push(
          `${path.relative(SRC_DIR, filePath)} has runtime import from @/lib/content`
        );
      }
    }

    expect(violations).toEqual([]);
  });

  it("human-facing site copy contains zero em-dashes", () => {
    const copyDirs = ["data", "app", "components"].map((d) =>
      path.join(SRC_DIR, d)
    );
    const violations: string[] = [];

    for (const dir of copyDirs) {
      for (const filePath of collectSourceFiles(dir)) {
        const content = fs.readFileSync(filePath, "utf8");
        if (content.includes("—")) {
          violations.push(path.relative(SRC_DIR, filePath));
        }
      }
    }

    expect(violations).toEqual([]);
  });
});
