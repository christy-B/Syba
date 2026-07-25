import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);

function projectPath(path) {
  return new URL(path, root);
}

test("contains every public page in src/app", () => {
  const routes = [
    "src/app/page.tsx",
    "src/app/a-propos/page.tsx",
    "src/app/cgv/page.tsx",
    "src/app/confidentialite/page.tsx",
    "src/app/contact/page.tsx",
    "src/app/cookies/page.tsx",
    "src/app/mentions-legales/page.tsx",
    "src/app/portfolio/page.tsx",
    "src/app/prestations/page.tsx",
  ];

  for (const route of routes) {
    assert.ok(existsSync(projectPath(route)), `${route} est absent`);
  }
});

test("keeps shared components and content outside the route tree", () => {
  const components = [
    "src/components/ContactForm.tsx",
    "src/components/CookieBanner.tsx",
    "src/components/LegalPdfPage.tsx",
    "src/components/SiteFooter.tsx",
    "src/components/SiteHeader.tsx",
  ];

  for (const component of components) {
    assert.ok(existsSync(projectPath(component)), `${component} est absent`);
  }

  assert.ok(existsSync(projectPath("src/data/index.ts")));
  assert.ok(existsSync(projectPath("src/lib/site-path.ts")));
});

test("keeps the official contact content and favicon", () => {
  const contact = readFileSync(projectPath("src/app/contact/page.tsx"), "utf8");
  const footer = readFileSync(projectPath("src/components/SiteFooter.tsx"), "utf8");

  assert.match(contact, /syba\.agency@gmail\.com/);
  assert.match(contact, /3 Rue Paul Langevin/);
  assert.match(footer, />Services</);
  assert.ok(existsSync(projectPath("public/favicon.png")));
});

test("is configured for GitHub Pages", () => {
  const nextConfig = readFileSync(projectPath("next.config.ts"), "utf8");
  const workflow = readFileSync(projectPath(".github/workflows/deploy-pages.yml"), "utf8");

  assert.match(nextConfig, /output: "export"/);
  assert.match(nextConfig, /basePath/);
  assert.match(workflow, /NEXT_PUBLIC_BASE_PATH: \/Syba/);
  assert.match(workflow, /actions\/deploy-pages@v4/);
});
