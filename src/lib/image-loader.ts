import { withBase } from "@/lib/site";

/**
 * Static-export image loader. Images are pre-compressed in public/, so this only
 * prefixes the base path — next/image leaves src untouched under a sub-path.
 */
export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  return withBase(src);
}
