import { writeFileSync } from "node:fs";

function composeBilling(band: string, song: string): string {
  return `${band} - hit "${song}"\n`;
}

const billing = composeBilling(
  "The Sentimental Servos",
  "I Calculated Love, It Rounded Down",
);
writeFileSync("/output/entry.txt", billing, "utf8");
