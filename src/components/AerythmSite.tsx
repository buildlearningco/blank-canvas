// The Aerythm website: one page, top to bottom in this order.
// Text that changes often (test results, plan, sources, missing photos and links) is in
// src/content/site.ts. Each section's own words are in its file in src/components/site/.
import { AppToday } from "./site/AppToday";
import { Air } from "./site/Air";
import { CapStage } from "./site/CapStage";
import { Compare } from "./site/Compare";
import { Footer } from "./site/Footer";
import { Header } from "./site/Header";
import { Hero } from "./site/Hero";
import { Impact } from "./site/Impact";
import { Inside } from "./site/Inside";
import { Path } from "./site/Path";
import { Press } from "./site/Press";
import { Problem } from "./site/Problem";
import { Story } from "./site/Story";
import { Team } from "./site/Team";
import { Testing } from "./site/Testing";

export function AerythmSite() {
  return (
    <div className="aerythm">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        {/* These four share one 3D model that stays in place while they scroll past. */}
        <CapStage>
          <Hero />
          <Problem />
          <Press />
          <Inside />
        </CapStage>
        <Path />
        <AppToday />
        <Air />
        <Compare />
        <Testing />
        <Story />
        <Impact />
        <Team />
      </main>
      <Footer />
    </div>
  );
}
