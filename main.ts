// midnight-toast-recipe-20261202 — make.fun entry
// Writes one short toast recipe to /output/entry.txt: one slice of bread
// plus four ordinary pantry ingredients (butter, instant coffee, chocolate
// spread, sea salt), with quantities and steps a first-time cook can follow.
// No network, fully deterministic; the only side effect is the output file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE =
  "Oles 1 iris roti dengan 1 sdt mentega, panggang sampai harum. Tabur 1 sdt kopi instan di atas 1 sdm selai cokelat yang dioles tebal, lalu 1/2 sdt garam laut. Kopi pahit membangunkan cokelat; garam bikin semuanya meledak. Garing di luar, lumer di dalam.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate: the entry must be UTF-8 text of 1-600 characters, not whitespace only.
// The grader runs this program twice in separate sandboxes, so the recipe is
// a fixed constant: every run writes byte-identical output.
if (RECIPE.length < 1 || RECIPE.length > 600) {
  throw new Error(`entry length ${RECIPE.length} is outside the 1-600 character gate`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("entry must not be whitespace only");
}

// Create the output folder if needed, never remove it.
mkdirSync(OUT_DIR, { recursive: true });

// Write the recipe with no trailing newline.
writeFileSync(OUT_FILE, RECIPE, "utf8");

// Read-back verification: the file on disk must be byte-identical to the
// recipe above, so a stale or partial write can never slip through.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== RECIPE) {
  throw new Error("read-back verification failed: /output/entry.txt does not match the recipe");
}
if (written.length < 1 || written.length > 600) {
  throw new Error(`read-back length ${written.length} is outside the 1-600 character gate`);
}
