import type { CaseStudyCodeChange } from "@/content/types";

export function CodeDiff({ change }: { change: CaseStudyCodeChange }) {
  return (
    <figure className="code">
      {change.file && <figcaption>{change.file}</figcaption>}
      <pre data-side="before" tabIndex={0} aria-label="Antes">
        {change.before.replace(/^/gm, "- ")}
      </pre>
      <pre data-side="after" tabIndex={0} aria-label="Después">
        {change.after.replace(/^/gm, "+ ")}
      </pre>
    </figure>
  );
}

export function CodeBlock({ file, code }: { file: string; code: string }) {
  return (
    <figure className="code">
      <figcaption>{file}</figcaption>
      <pre tabIndex={0} aria-label={file}>
        {code}
      </pre>
    </figure>
  );
}
