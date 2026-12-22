/** Points at the ready-made sizes from `npm run images`, so no visitor waits for a resize. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return src.replace(/\.webp$/, `-${width}.webp`);
}
