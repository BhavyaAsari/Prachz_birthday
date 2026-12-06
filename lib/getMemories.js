import fs from "fs";
import path from "path";
import { memoryDetails } from "./memoryDetails";

export function getMemories() {
  const dir = path.join(process.cwd(), "public", "images", "memories");
  const ok = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => ok.includes(path.extname(f).toLowerCase()))
    .sort()
    .map((file, index) => {
      const d = memoryDetails[file] || {};
      return {
        id: index + 1,
        image: `/images/memories/${file}`,
        caption:
          d.caption ||
          path.parse(file).name
            .replace(/[-_]/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase()),
        date: d.date || "",
        place: d.place || "",
        mood: d.mood || "",
        note: d.note || "",
        thought: d.thought || "",
      };
    });
}