export type SimpleItem = { name: string; price: string };
export type TwoColItem = { name: string; small: string; large: string };

export type ServiceCategory = {
  id: string;
  num: number;
  icon: string;
  name: string;
  sub: string;
  color: string;
  desc: string;
  note: string;
  kind: "simple" | "twocol";
  items: SimpleItem[] | TwoColItem[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "lawn",
    num: 1,
    icon: "🌿",
    name: "Lawn Care & Yard Services",
    sub: "Keep It Looking Sharp",
    color: "#2f9e63",
    desc: "Mowing, trimming, cleanups and seasonal yard work — priced by yard size, with discounts for recurring service.",
    note: "Pricing based on yard size",
    kind: "simple",
    items: [
      { name: "Small Yard Mowing", price: "$45–$60" },
      { name: "Medium Yard Mowing", price: "$65–$85" },
      { name: "Large Yard Mowing", price: "$90–$130" },
      { name: "Bi-Weekly Lawn Service", price: "Save 5–10%" },
      { name: "Monthly Lawn Service", price: "Custom quote" },
      { name: "Weed Eating / Edging", price: "$15–$35 add-on" },
      { name: "Bush Trimming", price: "$45–$120" },
      { name: "Mulch Installation", price: "$80–$250 + materials" },
      { name: "Yard Cleanup", price: "$75–$250" },
      { name: "Leaf Cleanup", price: "$60–$180" },
      { name: "Weed Pulling / Bed Cleanup", price: "$50–$150" },
    ],
  },
  {
    id: "handyman",
    num: 2,
    icon: "🔧",
    name: "Handyman & Small Home Maintenance",
    sub: "Big Or Small, We Fix It",
    color: "#d4af37",
    desc: "From a dripping faucet to mounting your TV — priced by job size, small unit/simple job vs. a larger unit or more involved work.",
    note: "Pricing based on small units and larger units",
    kind: "twocol",
    items: [
      { name: "Slow Sink Drain Clearing", small: "$55–$85", large: "$75–$110" },
      { name: "Replace Faucet", small: "$85–$140", large: "$120–$175" },
      { name: "Replace Shower Head", small: "$40–$65", large: "$55–$80" },
      { name: "Install Toilet Seat", small: "$35–$55", large: "$45–$65" },
      { name: "Replace Toilet Flapper / Fill Valve", small: "$65–$95", large: "$85–$125" },
      { name: "Change Air Filter", small: "$25–$40", large: "$35–$55" },
      { name: "Replace Light Bulbs", small: "$25–$50", large: "$35–$65" },
      { name: "Install Smoke Detector", small: "$50–$85", large: "$65–$100" },
      { name: "Replace Door Knob", small: "$55–$90", large: "$70–$110" },
      { name: "Adjust Sticky Door", small: "$50–$85", large: "$65–$100" },
      { name: "Replace Cabinet Handles", small: "$60–$110", large: "$80–$130" },
      { name: "Hang Pictures / Mirrors", small: "$40–$90", large: "$60–$120" },
      { name: "Install Shelves", small: "$75–$130", large: "$95–$160" },
      { name: "Furniture Assembly", small: "$75–$200", large: "$125–$250" },
      { name: "Caulking Tub or Sink", small: "$80–$130", large: "$100–$150" },
      { name: "Patch Small Drywall Hole", small: "$75–$125", large: "$95–$150" },
      { name: "Replace Blinds", small: "$75–$130", large: "$95–$160" },
      { name: "Replace Light Switch / Outlet", small: "$65–$110", large: "$85–$130" },
      { name: "Mount TV", small: "$100–$180", large: "$150–$250" },
      { name: "Replace Weather Stripping", small: "$55–$95", large: "$75–$120" },
      { name: "Lubricate Doors & Hinges", small: "$25–$45", large: "$35–$60" },
      { name: "Ceiling Fan Cleaning", small: "$35–$65", large: "$50–$85" },
      { name: "Dryer Vent Cleaning", small: "$65–$110", large: "$85–$140" },
    ],
  },
  {
    id: "exterior",
    num: 3,
    icon: "💦",
    name: "Exterior Cleaning & Property Services",
    sub: "Restore The Curb Appeal",
    color: "#457b9d",
    desc: "Pressure washing, gutters, windows and small property repairs — priced by project size.",
    note: "Pricing based on project size",
    kind: "simple",
    items: [
      { name: "Pressure Wash Driveway (Small)", price: "$95–$150" },
      { name: "Pressure Wash Driveway (Large)", price: "$150–$250" },
      { name: "Pressure Wash Patio / Walkway", price: "$85–$180" },
      { name: "Gutter Cleaning (Single Story)", price: "$100–$180" },
      { name: "Gutter Cleaning (Larger Home)", price: "$180–$300" },
      { name: "Window Washing (Exterior)", price: "$75–$180" },
      { name: "Garbage Can Cleaning", price: "$20–$40 each" },
      { name: "Fence Repair", price: "$85–$250" },
      { name: "Mailbox Installation", price: "$75–$150" },
      { name: "House Number Installation", price: "$40–$85" },
    ],
  },
];

export const whyUs = [
  { icon: "💰", title: "Affordable Pricing", desc: "Budget-friendly rates built for everyday homeowners." },
  { icon: "🏠", title: "Rentals Welcome", desc: "Reliable service for rental units and residences alike." },
  { icon: "🧰", title: "One Company", desc: "Lawn, repairs, and cleanups — all under one roof." },
  { icon: "🤝", title: "Local & Honest", desc: "Friendly, honest, and local to Punta Gorda." },
];

export const serviceNotes = [
  "All prices are estimated starting ranges and may vary by condition, materials, travel, or job complexity.",
  "Materials not included unless stated.",
  "Bundle lawn service with maintenance jobs for better value.",
  "Ask about custom monthly service plans.",
];

export const totalServiceCount = serviceCategories.reduce(
  (sum, c) => sum + c.items.length,
  0
);
