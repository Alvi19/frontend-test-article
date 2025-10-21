import "./globals.css";

export const metadata = {
  title: "Article Dashboard",
  description: "Frontend Test Sharing Vision 2023",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="light">
      <body className="bg-base-200">{children}</body>
    </html>
  );
}
