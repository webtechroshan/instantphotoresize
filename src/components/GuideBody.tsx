import Image from "next/image";
import type { Block } from "@/data/guides";

/** Stable anchor for a heading, shared with the article's table of contents. */
export function headingId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Renders a guide's structured blocks so article content stays plain data, not JSX. */
export function GuideBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-neutral-700">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2
                key={i}
                id={headingId(block.text)}
                className="scroll-mt-20 pt-4 text-lg font-semibold tracking-tight text-neutral-900 sm:text-xl"
              >
                {block.text}
              </h2>
            );
          case "p":
            return <p key={i}>{block.text}</p>;
          case "ul":
            return (
              <ul key={i} className="list-disc space-y-1.5 pl-5">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="list-decimal space-y-1.5 pl-5">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            );
          case "note":
            return (
              <p
                key={i}
                className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900"
              >
                {block.text}
              </p>
            );
          case "image":
            return (
              <figure key={i} className="my-6">
                <Image
                  src={block.src}
                  alt={block.alt}
                  width={block.width}
                  height={block.height}
                  className="w-full rounded-xl border border-neutral-200 bg-white"
                />
                <figcaption className="mt-2 text-sm text-neutral-500">{block.caption}</figcaption>
              </figure>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-neutral-50 text-left">
                      {block.head.map((cell) => (
                        <th
                          key={cell}
                          className="border border-neutral-200 px-3 py-2 font-semibold text-neutral-900"
                        >
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row) => (
                      <tr key={row.join("|")}>
                        {row.map((cell) => (
                          <td key={cell} className="border border-neutral-200 px-3 py-2">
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
      })}
    </div>
  );
}
