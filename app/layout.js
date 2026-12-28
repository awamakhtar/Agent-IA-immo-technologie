export const metadata = {
  title: "Africa Invest — Agents Marketing IA",
  description: "Assistants IA marketing pour Africa Invest Immo et Africa Invest Technologies",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
