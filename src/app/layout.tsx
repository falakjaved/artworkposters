import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Artify - Artwork Posters",
  description: "Creative and modern posters to decorate your world.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <nav className="navbar">
          <h1 className="logo">Artify</h1>
          <div className="nav-links">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </nav>

        {/* Page Content */}
        <main className="main">{children}</main>

        {/* Footer */}
        <footer className="footer">
          <p>&copy; {new Date().getFullYear()} Artify Posters. All rights reserved.</p>
          <p className="small-text">Bringing art closer to your walls.</p>
        </footer>
      </body>
    </html>
  );
}
