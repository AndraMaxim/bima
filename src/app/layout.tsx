import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body>
        {/* Skip to content link – accessibility */}
        <a href="#main" className="skipLink">
          Sari la conținut
        </a>

        {children}
      </body>
    </html>
  );
}
