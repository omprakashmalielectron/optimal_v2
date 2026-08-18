import "./globals.css";

export const metadata = {
  title: "Optimal | Office Procurement in Pune",
  description:
    "Optimal is a Pune-based office procurement partner providing maintenance-related goods, bulk pricing and flexible payment arrangements for businesses.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}