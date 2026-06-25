import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Home', isButton: true },
    { path: '/about', label: 'About', isButton: false },
    { path: '/contact', label: 'Contact', isButton: false },
    { path: '/privacy-policy', label: 'Privacy Policy', isButton: false },
    { path: '/terms-and-conditions', label: 'Terms & Conditions', isButton: false }
  ];

  const isActive = (path) => location.pathname === path;

  const gradientButtonBase = "rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300";
  const gradientButtonActive = `${gradientButtonBase} bg-gradient-to-r from-teal-400 to-teal-600 shadow-teal-500/30 ring-2 ring-teal-500/50 ring-offset-2 ring-offset-background`;
  const gradientButtonInactive = `${gradientButtonBase} bg-gradient-to-r from-teal-400 to-teal-600 hover:shadow-teal-500/30 hover:-translate-y-0.5 opacity-90 hover:opacity-100`;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 group" aria-label="Navigate to DSA Visualizer Home">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-teal-400 to-teal-600 text-white group-hover:scale-105 transition-transform shadow-md shadow-teal-500/20" aria-hidden="true">
              <Code2 className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">DSA Visualizer</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-3" aria-label="Main Navigation Desktop">
            {navLinks.map((link) => (
              link.isButton ? (
                <Link
                  key={link.path}
                  to={link.path}
                  className={isActive(link.path) ? gradientButtonActive : gradientButtonInactive}
                >
                  {link.label}
                </Link>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive(link.path) 
                      ? 'text-foreground underline decoration-teal-500 decoration-2 underline-offset-4' 
                      : 'text-muted-foreground hover:text-foreground hover:underline decoration-teal-500/50 decoration-2 underline-offset-4'
                  }`}
                >
                  {link.label}
                </Link>
              )
            ))}
          </nav>

          <div className="flex items-center space-x-2">

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden min-h-[44px] min-w-[44px]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close mobile menu" : "Open mobile menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t" aria-label="Main Navigation Mobile">
            <div className="flex flex-col space-y-3 px-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={
                    link.isButton
                      ? isActive(link.path) ? gradientButtonActive : gradientButtonInactive
                      : `px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                          isActive(link.path)
                            ? 'bg-muted text-foreground'
                            : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                        }`
                  }
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;