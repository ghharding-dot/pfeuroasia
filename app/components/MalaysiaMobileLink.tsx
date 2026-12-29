import { malaysiaMobile } from "../lib/contact";

export function MalaysiaMobileLink({ label = "Malaysia mobile" }: { label?: string } = {}) {
  return (
    <span>
      {label}:{" "}
      <a className="malaysia-mobile-link" href={`tel:${malaysiaMobile.international}`} dir="ltr">
        {malaysiaMobile.display}
      </a>
    </span>
  );
}
