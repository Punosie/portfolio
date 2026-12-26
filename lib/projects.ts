export const projects = [
  {
    id: "sk-stat",
    title: "SK Stat",
    tagline: "From raw field data to thesis-ready tables.",
    description:
      "Free statistics for agricultural research. 55 analyses, checked against R, statsmodels and SciPy to 4 decimals. Built with Shashank.",
    stack: "Python, FastAPI, JavaScript",
    image: "/projects/sk-stat.webp",
    alt: "SK Stat home page, with a field plan of 15 plots shaded by yield above the table of treatment means",
    links: [
      { label: "Open SK Stat", href: "https://sk-stat.vercel.app" },
      { label: "Code", href: "https://github.com/Punosie/sk-stat" },
    ],
  },
  {
    id: "kneadly",
    title: "Kneadly",
    tagline: "One order sheet for every bakery branch.",
    description:
      "B2B ordering for bakeries. Clients order for all their branches at once, and each branch gets its own purchase order and GST invoice.",
    stack: "TypeScript, Next.js, Prisma, Postgres",
    image: "/projects/kneadly.webp",
    alt: "Kneadly sign-in page for Wise Knead Bakes, beside photos of croissants, samosas and muffins",
    links: [
      {
        label: "Watch the demo",
        href: "https://drive.google.com/file/d/1PNNhWQklmeVfeJxbS0yw6teRHz2OKIaU/view",
      },
      { label: "Live site", href: "https://wiseknead.vercel.app/login" },
      { label: "Code", href: "https://github.com/Punosie/kneadly" },
    ],
  },
  {
    id: "dhanmantri",
    title: "DhanMantri",
    tagline: "The NIFTY 50 at a glance.",
    description:
      "A daily market heatmap, charts back to 2000, stock comparison, a screener and a practice portfolio.",
    stack: "React, Express, Python, MongoDB",
    image: "/projects/dhanmantri.webp",
    alt: "DhanMantri market page, a heatmap of the NIFTY 50 with each company sized by value and coloured by the day's change",
    links: [
      { label: "Open DhanMantri", href: "https://dhanmantri-app.vercel.app" },
      { label: "Code", href: "https://github.com/Punosie/DhanMantri" },
    ],
  },
  {
    id: "weightmate",
    title: "WeightMate",
    tagline: "Family and friends, one goal together.",
    description:
      "A weight tracker you share. A smoothed trend ignores daily ups and downs, groups work towards one goal, and each person chooses what the group sees.",
    stack: "React, Express, Firestore",
    image: "/projects/weightmate.webp",
    alt: "WeightMate demo with sample people, showing today's check-in, a weight trend and a family group",
    links: [
      { label: "Open WeightMate", href: "https://weightmate.vercel.app" },
      { label: "Demo", href: "https://weightmate.vercel.app/demo" },
      { label: "Code", href: "https://github.com/Punosie/WeightMate" },
    ],
  },
];
