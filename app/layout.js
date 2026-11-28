import "./globals.css";

export const metadata = {
  title: "Log ind | VEYRO",
  description: "Velkommen til VEYRO.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="da">
      <body>{children}</body>
    </html>
  );
}
