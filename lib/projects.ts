export type Link = { label: string; href: string };

export const featured = [
  {
    id: "sk-stat",
    title: "SK Stat",
    tagline: "From raw field data to thesis-ready tables.",
    description:
      "Free statistics for agricultural research. 48 analyses, from ANOVA to path analysis, checked against R, statsmodels and SciPy to 4 decimals. Built with Shashank.",
    stack: "Python, FastAPI, JavaScript",
    image: "/projects/sk-stat.webp",
    alt: "SK Stat home page, with a search box for analyses and a 3D response surface",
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
      "White-label B2B ordering for bakeries. Clients order for all their branches at once, and each branch gets its own purchase order and GST invoice. Both sides follow the order through to dispatch.",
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
      "A daily market heatmap, charts back to 2000, stock comparison, a screener and a practice portfolio. Every run reloads each stock's full price history, because splits and dividends rewrite past prices.",
    stack: "React, Express, Python, MongoDB",
    image: "/projects/dhanmantri.webp",
    alt: "DhanMantri market page, a heatmap of the NIFTY 50 with each company sized by value and coloured by the day's change",
    links: [
      { label: "Open DhanMantri", href: "https://dhanmantri-app.vercel.app" },
      { label: "Code", href: "https://github.com/Punosie/DhanMantri" },
    ],
  },
];

export const earlier = [
  {
    title: "TradeSim",
    description:
      "Crypto trade simulator on a live order book, with slippage, fees and a 60-second price prediction.",
    stack: "React, FastAPI, scikit-learn",
    links: [
      { label: "Live", href: "https://tradesim-shubhabha.vercel.app/" },
      { label: "Code", href: "https://github.com/Punosie/TradeSim" },
    ],
  },
  {
    title: "D2C AI Employee",
    description:
      "An agent that answers questions about a store's Shopify, Meta Ads and Sheets data, citing the source row for every number.",
    stack: "Python, FastAPI, Next.js",
    links: [
      { label: "Live", href: "https://d2c-ai-employee-ui.vercel.app/" },
      { label: "Code", href: "https://github.com/Punosie/D2C-AI-Employee" },
    ],
  },
  {
    title: "facebook-graph-mcp",
    description:
      "MCP server that gives AI agents typed access to the Facebook Graph API.",
    stack: "Python, FastMCP",
    links: [
      { label: "Code", href: "https://github.com/Punosie/facebook-graph-mcp" },
    ],
  },
  {
    title: "Streamify",
    description:
      "Analytics dashboard for a music streaming service: users, streams, revenue and top artists.",
    stack: "React, Chakra UI, Recharts",
    links: [
      { label: "Live", href: "https://punosie.github.io/Streamify/" },
      { label: "Code", href: "https://github.com/Punosie/Streamify" },
    ],
  },
  {
    title: "WeightMate",
    description: "Weight tracker with accounts and progress charts.",
    stack: "React, Express, MongoDB",
    links: [
      { label: "Live", href: "https://weightmate.vercel.app/" },
      { label: "Code", href: "https://github.com/Punosie/WeightMate" },
    ],
  },
];
