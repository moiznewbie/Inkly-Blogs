import "./globals.css";

export const metadata = {
  title: "Blog App",
  description: "Created By Moiz Shahid",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
