import { Fragment, type ReactNode } from "react";
import Image from "next/image";

import { docImagePath, type DocBlock, type DocPost, type DocRun } from "@/lib/docs-blog";
import { SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Inline text of a Doc paragraph: bold, italic and links. */
function Runs({ runs }: { runs: DocRun[] }) {
  return runs.map((run, i) => {
    let node: ReactNode = run.t;
    if (run.i) node = <em>{node}</em>;
    if (run.b) node = <strong className="text-ink font-semibold">{node}</strong>;
    if (run.href) {
      const external = /^https?:/.test(run.href) && !run.href.startsWith(SITE_URL);
      node = (
        <a
          href={run.href}
          className="text-ink decoration-orange/60 hover:text-orange underline decoration-1 underline-offset-[3px] transition-colors duration-300"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {node}
        </a>
      );
    }
    return <Fragment key={i}>{node}</Fragment>;
  });
}

const TEXT = "text-[clamp(16px,1.25vw,18px)] leading-[1.75] text-gray-800";

/** The body of a Google Docs article, styled like the project stories. */
export function DocBlocks({ post }: { post: DocPost }) {
  return (
    <div className="flex max-w-[760px] min-w-0 flex-col [&>*:first-child]:mt-0">
      {post.blocks.map((block, i) => (
        <Block key={i} block={block} post={post} />
      ))}
    </div>
  );
}

function Block({ block, post }: { block: DocBlock; post: DocPost }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-[clamp(40px,4.5vw,60px)] text-[clamp(1.4rem,2.2vw,1.9rem)] leading-[1.2] font-medium tracking-[-0.02em] text-balance">
          <Runs runs={block.runs} />
        </h2>
      );
    case "h3":
      return (
        <h3 className="mt-9 text-[clamp(1.1rem,1.5vw,1.3rem)] leading-[1.3] font-semibold tracking-[-0.01em]">
          <Runs runs={block.runs} />
        </h3>
      );
    case "p":
      return (
        <p className={cn(TEXT, "mt-4 whitespace-pre-line")}>
          <Runs runs={block.runs} />
        </p>
      );
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List
          className={cn(
            TEXT,
            "marker:text-orange mt-4 flex flex-col gap-2 pl-6",
            block.type === "ul" ? "list-disc" : "list-decimal"
          )}
        >
          {block.items.map((item, i) => (
            <li key={i} className="pl-1" style={item.level ? { marginLeft: `${item.level * 1.5}rem` } : undefined}>
              <Runs runs={item.runs} />
            </li>
          ))}
        </List>
      );
    }
    case "img":
      return (
        <figure className="mt-9 mb-2 flex justify-center">
          <Image
            src={docImagePath(post, block)}
            alt={block.alt}
            width={block.w || 1600}
            height={block.h || 1000}
            sizes="(min-width: 1024px) 760px, 92vw"
            className="h-auto w-full rounded-xl border border-gray-200"
            // Docs sizes images in points on a ~624pt-wide page; at 1.25px per
            // point a full-width image fills the column and a small one stays small.
            style={block.w ? { maxWidth: Math.round(block.w * 1.25) } : undefined}
          />
        </figure>
      );
    case "hr":
      return <hr className="mt-10 mb-2 border-gray-200" />;
    case "table": {
      const [head, ...rows] = block.rows;
      return (
        <div className="mt-8 overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full border-collapse text-left text-[15px] leading-snug">
            <thead className="bg-[#F5F5F5]">
              <tr>
                {head.map((cell, i) => (
                  <th key={i} className="px-4 py-3 font-semibold">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, r) => (
                <tr key={r} className="border-t border-gray-200">
                  {row.map((cell, c) => (
                    <td key={c} className="px-4 py-3 text-gray-700">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  }
}
