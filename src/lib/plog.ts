import fs from "node:fs";
import path from "node:path";

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
const videoExtensions = new Set([".mp4"]);

export type PlogMedia = {
  /** Full-size file. */
  src: string;
  /** Small copy for grids (public/plog/thumbs/<name>.jpg), or the full file if none. */
  thumb: string;
  alt: string;
  title: string;
  type: "image" | "video";
};

/**
 * Every photo and video in public/plog, sorted by file name.
 * Thumbnails are made by `npm run thumbs` (scripts/make-thumbs.py).
 */
export function getPlogMedia(): PlogMedia[] {
  const plogDirectory = path.join(process.cwd(), "public", "plog");

  if (!fs.existsSync(plogDirectory)) {
    return [];
  }

  return fs
    .readdirSync(plogDirectory)
    .filter((fileName) => {
      const filePath = path.join(plogDirectory, fileName);
      const extension = path.extname(fileName).toLowerCase();
      return (
        fs.statSync(filePath).isFile() &&
        (imageExtensions.has(extension) || videoExtensions.has(extension))
      );
    })
    .sort((first, second) => first.localeCompare(second))
    .map((fileName) => {
      const extension = path.extname(fileName).toLowerCase();
      const baseName = path.basename(fileName, path.extname(fileName));
      const title = baseName.replace(/[-_]+/g, " ");
      const src = `/plog/${encodeURIComponent(fileName)}`;
      const thumbName = `${baseName}.jpg`;
      const hasThumb = fs.existsSync(path.join(plogDirectory, "thumbs", thumbName));

      return {
        src,
        thumb: hasThumb ? `/plog/thumbs/${encodeURIComponent(thumbName)}` : src,
        alt: title,
        title,
        type: videoExtensions.has(extension) ? "video" : "image",
      };
    });
}
