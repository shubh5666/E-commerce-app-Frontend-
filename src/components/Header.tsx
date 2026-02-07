import { Search, User, ShoppingBag } from 'lucide-react';

const Header = () => {
  const navLinks = ['SHOP', 'NEW IN', 'OFFERS', 'ABOUT', 'CONTACT US'];

  return (
    <header className="border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-foreground flex items-center justify-center">
              <span className="text-background text-xs font-bold">✕</span>
            </div>
            <span className="text-sm font-semibold tracking-wide">LOGO</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link} href="#" className="nav-link">
                {link}
              </a>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-muted rounded transition-colors">
              <Search className="w-4 h-4" />
            </button>
            <button className="p-2 hover:bg-muted rounded transition-colors">
              <User className="w-4 h-4" />
            </button>
            <button className="p-2 hover:bg-muted rounded transition-colors relative">
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
