// The Battery's Last Text to Its Charger
// A one-line text message from a phone battery at 1% to the charger
// that left it waiting all day. Writes the text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "waited all day at 1% while you scrolled in bed. plug me in NOW or i die mid-sentence and take your 7am alarm down with me.";

// The gate: 1-200 chars, not only whitespace. Fail loudly instead of
// shipping a line the gate would refuse.
if (TEXT.length < 1 || TEXT.length > 200 || !TEXT.trim()) {
  throw new Error(`entry is ${TEXT.length} chars, outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
