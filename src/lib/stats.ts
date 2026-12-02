// Stable portfolio facts. Volatile third-party profile totals are not cached here.
export type Stat = {
  value: string;
  label: string;
  sourceUrl: string;
};

export const UPWORK_PROFILE_URL =
  "https://www.upwork.com/freelancers/~01387050d017e0878f";

export const STATS: Stat[] = [
  {
    value: "10+",
    label: "years shipping production software",
    sourceUrl: UPWORK_PROFILE_URL,
  },
  {
    value: "6 mo",
    label:
      "to deliver the Bluegrass claims platform with three portals",
    sourceUrl: "/work/bluegrass-damage-appraisal",
  },
  {
    value: "3",
    label: "people covering engineering, brand and sales",
    sourceUrl: "/about",
  },
];
