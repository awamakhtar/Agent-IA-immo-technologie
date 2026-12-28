/**
 * Compile le prompt système + toute la base de connaissances (knowledge/*.md)
 * en un module JavaScript (lib/generated-prompts.js), pour garantir que
 * ce contenu soit inclus dans le build Vercel (les lectures de fichiers
 * dynamiques à l'exécution ne sont pas fiables dans les fonctions serverless).
 *
 * Ce script tourne automatiquement avant chaque build (voir "prebuild" dans
 * package.json), donc si tu modifies un fichier .md, il suffit de relancer
 * le build (ou de re-déployer sur Vercel) pour que le changement soit pris
 * en compte.
 */

const fs = require("fs");
const path = require("path");

const AGENT_DATA_DIR = path.join(__dirname, "..", "agent-data");
const OUTPUT_PATH = path.join(__dirname, "..", "lib", "generated-prompts.js");
// Un dossier par agent dans agent-data/ : <id>/system-prompt.md + <id>/knowledge/**.md
const AGENT_FOLDERS = { immo: "africa-invest-immo", ait: "africa-invest-technologies" };

function walkMarkdownFiles(dir) {
  let results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(walkMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
      results.push(fullPath);
    }
  }
  return results;
}

function buildPrompt(folder) {
  const dir = path.join(AGENT_DATA_DIR, folder);
  const systemPrompt = fs.readFileSync(path.join(dir, "system-prompt.md"), "utf8");
  const knowledgeDir = path.join(dir, "knowledge");
  const files = walkMarkdownFiles(knowledgeDir);
  const chunks = files.map((filePath) => {
    const relative = path.relative(knowledgeDir, filePath).split(path.sep).join("/");
    return `--- CONTENU: knowledge/${relative} ---\n${fs.readFileSync(filePath, "utf8")}`;
  });
  return { prompt: `${systemPrompt}\n\n# BASE DE CONNAISSANCES\n\n${chunks.join("\n\n")}`, count: files.length };
}

function main() {
  const out = {};
  for (const [id, folder] of Object.entries(AGENT_FOLDERS)) {
    const { prompt, count } = buildPrompt(folder);
    out[id] = prompt;
    console.log(`✅ ${id} : prompt système + ${count} fichiers .md compilés.`);
  }
  const libDir = path.dirname(OUTPUT_PATH);
  if (!fs.existsSync(libDir)) fs.mkdirSync(libDir, { recursive: true });
  fs.writeFileSync(
    OUTPUT_PATH,
    "// Fichier généré automatiquement par scripts/build-knowledge.js — ne pas éditer à la main.\n" +
      "export const SYSTEM_PROMPTS = " + JSON.stringify(out) + ";\n",
    "utf8"
  );
}

main();
