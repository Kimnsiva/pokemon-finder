import "./globals.css";

export const metadata = {
  title: "Pokémon Finder — Search & Explore the Pokédex",
  description:
    "Discover every Pokémon! Search by name or ID, view stats, abilities, types, and official artwork powered by PokéAPI.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app-bg" />
        {children}
      </body>
    </html>
  );
}
