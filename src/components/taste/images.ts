/**
 * Responsive WebP sources for photos in src/assets/lifestyle/, shared by TImg.astro and the
 * hero preload in the page head (both must name the same files so the preload is used).
 */
import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("/src/assets/lifestyle/*.webp", {
  eager: true,
});

export interface Sources {
  src: string;
  srcset: string;
  width: number;
  height: number;
}

export async function sources(name: string): Promise<Sources> {
  const meta = files[`/src/assets/lifestyle/${name}.webp`]?.default;
  if (!meta) throw new Error(`No photo src/assets/lifestyle/${name}.webp`);
  const widths = [480, 800, 1200, 1600].filter((w) => w < meta.width).concat(meta.width);
  const images = await Promise.all(
    widths.map((width) => getImage({ src: meta, width, format: "webp", quality: 74 })),
  );
  const largest = images.at(-1);
  if (!largest) throw new Error(`No sizes for ${name}`);
  return {
    src: largest.src,
    srcset: images.map((img, i) => `${img.src} ${widths[i]}w`).join(", "),
    width: meta.width,
    height: meta.height,
  };
}
