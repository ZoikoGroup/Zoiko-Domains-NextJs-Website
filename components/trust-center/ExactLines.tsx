import { Fragment } from "react";

export function ExactLines({
  lines,
  noWrapAtXl = true,
}: {
  lines: readonly string[];
  noWrapAtXl?: boolean;
}) {
  return (
    <>
      {lines.map((line, idx) => (
        <Fragment key={`${idx}-${line}`}>
          <span className={noWrapAtXl ? "xl:whitespace-nowrap" : undefined}>
            {line}
          </span>
          {idx < lines.length - 1 && (
            <>
              <br className="hidden xl:inline" />{" "}
            </>
          )}
        </Fragment>
      ))}
    </>
  );
}
