import Link from "next/link";

const edge = { left: "gutter-l pr-6 sm:pr-12", right: "gutter-r pl-6 sm:pl-12", full: "gutter-l gutter-r" };

export default function NextPage({
  href, title, text, colour, side = "full",
}: {
  href: string; title: string; text: string; colour: string; side?: keyof typeof edge;
}) {
  return (
    <Link href={href} className={`${colour} ${edge[side]} bright group block overflow-hidden py-16 sm:py-28`}>
      <span className="block text-lg font-semibold sm:text-xl">{text}</span>
      <span className="mt-2 block text-6xl font-extrabold leading-none tracking-[-0.055em] transition-transform duration-300 group-hover:translate-x-5 sm:text-8xl">
        {title}
      </span>
    </Link>
  );
}
