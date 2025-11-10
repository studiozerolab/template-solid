const STUDIO_ZERO_URL = import.meta.env.PUBLIC_STUDIO_ZERO_URL || "https://studiozerosite.netlify.app";
const utm_source = "demo-minimal";
export const linkToSZ = STUDIO_ZERO_URL + "/?utm_source=" + utm_source;

const site = {
  name: "Harbor & Co.",
  tagline: "Professional web, design, and strategy services.",
  email: "info@studiozerolab.com",
  phone: "(631) 223-8108",
  address: "123 Main St, Huntington, USA",
  socials: [
    {
      label: "Facebook", href: "https://facebook.com/yourpage", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" >
	<path fill="currentColor" d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95" />
    </svg>`,
    },
    {
      label: "Instagram", href: "https://instagram.com/yourpage", svg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24">
	<path fill="currentColor" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3" />
        </svg>`,
    },
  ],

  // Expose theme keys if you want to reference in components
  theme: {
    primary: "#1D4ED8",
    primaryDark: "#1E3A8A",
    accent: "#F59E0B",
    surface: "#FFFFFF",
    surfaceAlt: "#F8FAFC",
    text: "#0F172A",
    muted: "#475569",
    line: "#E2E8F0",
    // primary: "#2563EB",
  },
};

export default site;