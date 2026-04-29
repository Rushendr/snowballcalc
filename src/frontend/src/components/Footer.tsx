const NAV_LINKS = [
  { label: "Home", href: "https://hubcity.net" },
  { label: "Other Tools", href: "https://hubcity.net/businesstools.html" },
  { label: "Crypto Tools", href: "https://hubcity.net/cryptotools.html" },
  { label: "Contact Us", href: "https://hubcity.net/contacthubcity.html" },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm font-bold opacity-90">
            © {new Date().getFullYear()} TIGOY.com | Hubcity.com. All Rights
            Reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold opacity-70 hover:opacity-100 transition-opacity duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
