import type { ReactNode } from "react";
import Scene from "@/components/anime/scenes";

type Props = {
  scene: string;
  colour: string;
  title: string;
  text: string;
  /** Place in its row, and which way the gaps lean. Only matters on wide screens. */
  at: "first" | "mid" | "last";
  lean: "left" | "right";
  /** Drawing beside the caption on phones, to keep the page short. */
  row?: boolean;
  /** Least height of the drawing. */
  art?: string;
  className?: string;
  href?: string;
  children?: ReactNode;
};

/** An inked manga panel: a drawing on soft focus lines, with a caption box. */
export default function Panel({ scene, colour, title, text, at, lean, row, art = "min-h-44", className = "", href, children }: Props) {
  return (
    <div className={`panel panel-${at}-${lean} ${colour} tile relative min-w-0 ${className}`}>
      <div className={`panel-in rays flex h-full ${row ? "flex-row sm:flex-col" : "flex-col"}`}>
        <div className={`relative ${row ? "w-[32%] shrink-0 sm:w-auto sm:flex-1" : "flex-1"} ${art}`}>
          <Scene name={scene} className={`absolute !overflow-visible ${row ? "inset-2 sm:inset-x-6 sm:bottom-0 sm:top-4" : "inset-x-6 bottom-0 top-4"}`} />
        </div>
        <div className={`caption ${row ? "min-w-0 flex-1 sm:flex-none" : ""}`}>
          <h3 className="dela break-words text-lg sm:text-xl">
            {href ? <a href={href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">{title}</a> : title}
          </h3>
          <p className="mt-1.5 leading-normal">{text}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
