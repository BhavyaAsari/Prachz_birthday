import "./globals.css";

export const metadata = {
  title: "A Birthday Surprise ❤️",
  description: "A little world made just for you.",
   robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}


