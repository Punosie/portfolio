import Link from "next/link";

const edge = { left: "gutter-l pr-6 sm:pr-16 cut-l", right: "gutter-r gutter-l lg:!pl-20 cut-r", full: "gutter-l gutter-r" };

export default function NextPage({
  href, title, text, colour, side = "full",
}: {
  href: string; title: string; text: string; colour: string; side?: keyof typeof edge;
}) {
  return (
    <Link href={href} className={`${colour} ${edge[side]} cel bright group block overflow-hidden py-12 sm:py-20`}>
      <span className="block text-lg font-semibold sm:text-xl">{text}</span>
      <span className="title-card mt-2 block text-5xl transition-transform duration-200 group-hover:translate-x-4 sm:text-7xl">{title}</span>
    </Link>
  );
}
