import "./globals.css";

export const metadata = {
  title: "GrowthGrid — Digital growth, made effortless",
  description:
    "Thoughtful websites, personal brands, and digital marketing for businesses ready to grow.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
