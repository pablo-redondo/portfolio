import { SITE } from "@/content/site";

export function Footer() {
  return (
    <footer className="live">
      <div className="wrap flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="top-name">Pablo Redondo</p>
        <div className="flex flex-wrap gap-x-7 gap-y-3">
          <a className="link" href={`mailto:${SITE.email}`}>
            Email
          </a>
          <a className="link" href={SITE.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          {SITE.linkedin && (
            <a className="link" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          )}
          {SITE.cvUrl && (
            <a className="link" href={SITE.cvUrl} download>
              CV en PDF
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
