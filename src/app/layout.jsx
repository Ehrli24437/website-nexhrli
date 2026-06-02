import "@/styles/globals.css";
import PwaRegister from "@/components/pwa-register";

export const metadata = {
  title: "EliteTrades - Trading Analytics and Journal",
  description: "A premium trading analytics, P&L calendar, journaling, and AI coaching platform.",
  manifest: "/manifest.webmanifest",
  themeColor: "#030610",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "EliteTrades"
  }
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#030610"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        {children}
        <PwaRegister />
      </body>
    </html>
  );
}
