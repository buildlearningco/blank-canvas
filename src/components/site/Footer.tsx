import { sources } from "@/content/site";

import { Mark } from "./shared";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Mark size={44} />
            <p>Know when you took it.</p>
          </div>
          <p>
            Aerythm does not give medical advice, diagnose, or change anyone’s dose. Follow your
            doctor’s plan. The cap is a prototype in development and has not been clinically tested.
          </p>
        </div>
        <details>
          <summary>Sources and credits</summary>
          <ol>
            {sources.map((source) => (
              <li key={source.id}>
                <a href={source.href} rel="noreferrer" target="_blank">
                  {source.text}
                </a>
              </li>
            ))}
          </ol>
          <p>
            The dummy inhaler in the 3D model is shaped like a Flixotide Evohaler. Product names
            belong to their owners, and none of them is connected with Aerythm. Claude, an AI
            assistant by Anthropic, helped with research, drafting and building this website.
          </p>
        </details>
        <p className="footer-end">
          © 2026 Aerythm, Singapore. No pilot user’s health data appears on this site.
        </p>
      </div>
    </footer>
  );
}
