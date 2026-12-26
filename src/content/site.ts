/**
 * Everything the team is likely to edit lives in this file.
 *
 * A value of `null` means "we don't have this yet". The page leaves that item out completely,
 * so visitors never see an empty box. Fill the value in and it appears.
 */

export type CapTest = {
  must: string;
  target: string;
  result: string;
  state: "open" | "part" | "passed" | "failed";
};

export const fillIns = {
  /** YouTube embed address, e.g. "https://www.youtube-nocookie.com/embed/VIDEO_ID" */
  videoEmbedUrl: null as string | null,
  /** Path in public/, e.g. "/images/team.jpg" */
  teamPhoto: null as string | null,
  /** A photo of the printed cap or the test rig, with an honest caption. */
  capPhoto: null as { src: string; alt: string; caption: string } | null,
  surveyResponses: null as number | null,
  surveyFinding: null as string | null,
  pilotDosesLogged: null as number | null,
  pilotFinding: null as string | null,
  /** Only use a quote with the person's permission. */
  quote: null as { text: string; who: string } | null,
  contactEmail: null as string | null,
};

export const nav = [
  { href: "#problem", label: "Problem" },
  { href: "#press", label: "The cap" },
  { href: "#app", label: "The app" },
  { href: "#testing", label: "Testing" },
  { href: "#team", label: "Team" },
];

export const capTests: CapTest[] = [
  {
    must: "Catch real presses",
    target: "At least 98% of 200 or more",
    result: "Not tested yet",
    state: "open",
  },
  {
    must: "Stay quiet in a school bag",
    target: "1 false record or fewer in 8 hours",
    result: "Not tested yet",
    state: "open",
  },
  {
    must: "Not change how hard you press",
    target: "Within 5% of normal",
    result: "Not tested yet",
    state: "open",
  },
  {
    must: "Stay out of the air path",
    target: "At least 5 mm clear",
    result: "Rev B4 needs a new check",
    state: "part",
  },
  {
    must: "Reach the app by itself",
    target: "Within 24 hours",
    result: "Not tested yet",
    state: "open",
  },
  {
    must: "Never show a dead cap as a missed dose",
    target: "Shows “unknown”",
    result: "Passed in software",
    state: "passed",
  },
];

export const plan = [
  {
    when: "Now",
    what: "Test the cap",
    detail: "On a rig with a dummy inhaler. Pass, fix or rethink.",
  },
  {
    when: "January 2027",
    what: "Ask doctors",
    detail: "What is missing from the one-page summary?",
  },
  {
    when: "February to March",
    what: "Run a four-week pilot",
    detail: "Caps join only if they pass our tests.",
  },
  {
    when: "Mid 2027",
    what: "Review privacy",
    detail: "Before more families trust us with health data.",
  },
  {
    when: "Late 2027",
    what: "Drop the hub",
    detail: "A phone app that talks to the cap directly.",
  },
];

export const ideas = [
  {
    name: "One inhaler, two medicines",
    fate: "Dropped",
    why: "It would be a new drug device needing medicine approval, and combined inhalers already exist.",
  },
  {
    name: "A dock for both inhalers",
    fate: "Set aside",
    why: "It knows an inhaler was moved. It can’t know it was used.",
  },
  {
    name: "A sticker and an app",
    fate: "In use today",
    why: "It needs no battery and fits any inhaler. You still have to remember it.",
  },
  {
    name: "A cap that senses the press",
    fate: "In development",
    why: "The press itself makes the record, so there is nothing to remember.",
  },
];

export const sources = [
  {
    id: "asthma-children",
    text: "HealthHub, Ministry of Health Singapore. Asthma (common childhood illnesses), 2024.",
    href: "https://www.healthhub.sg/health-conditions/common-childhood-illnesses-asthma",
  },
  {
    id: "self-report",
    text: "Mosnaim GS et al. Journal of Asthma, 2022. 100 US adults with uncontrolled asthma, medians over 14 days.",
    href: "https://doi.org/10.1080/02770903.2021.1996600",
  },
  {
    id: "reminders",
    text: "Chan AHY et al. Lancet Respiratory Medicine, 2015. 220 children aged 6 to 15, New Zealand, medians over 6 months.",
    href: "https://doi.org/10.1016/S2213-2600(15)00008-9",
  },
  {
    id: "psi",
    text: "National Environment Agency, 24-hour PSI by region, via data.gov.sg. Highest region each day.",
    href: "https://data.gov.sg",
  },
  {
    id: "moh",
    text: "Ministry of Health Singapore, parliamentary reply, 3 November 2026. Haze-related attendances.",
    href: "https://www.moh.gov.sg/newsroom/increase-in-haze-related-attendances-at-polyclinics-and-emergency-departments-during-recent-haze-episode/",
  },
  {
    id: "price",
    text: "MyTherapy, July 2019. FindAir ONE listed at €59 (promotion) and €89.",
    href: "https://mytherapyapp.com/blog/smart-inhalers-asthma",
  },
  {
    id: "hailie",
    text: "Hailie. Each sensor is sold for a named inhaler.",
    href: "https://www.hailie.com/de/collections",
  },
  {
    id: "cost",
    text: "Finkelstein EA et al. BMJ Open Respiratory Research, 2021. Cost of asthma in Singapore.",
    href: "https://doi.org/10.1136/bmjresp-2020-000654",
  },
  {
    id: "population",
    text: "Singapore Department of Statistics, residents by age group, June 2026.",
    href: "https://data.gov.sg/datasets/d_3cf667d761b4bdc6d4d3d3aeec37dea5/view",
  },
];
