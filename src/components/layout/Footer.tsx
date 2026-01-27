import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 mt-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h2 className="font-serif text-2xl font-light tracking-widest mb-4">
              ANT'S GALLERY
            </h2>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-md">
              Curating exceptional contemporary art for discerning collectors. 
              Each piece in our collection is selected for its artistic merit 
              and cultural significance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans text-xs tracking-widest uppercase mb-4 text-primary-foreground/50">
              Explore
            </h3>
            <nav className="flex flex-col space-y-3">
              <Link to="/catalogue" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                Catalogue
              </Link>
              <Link to="/artists" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                Artists
              </Link>
              <Link to="/about" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                About
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-sans text-xs tracking-widest uppercase mb-4 text-primary-foreground/50">
              Contact
            </h3>
            <div className="flex flex-col space-y-3 text-sm text-primary-foreground/70">
              <p>info@antsgallery.com</p>
              <p>+44 20 7123 4567</p>
              <p>London, United Kingdom</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/10">
          <p className="text-xs text-primary-foreground/50 text-center">
            © {new Date().getFullYear()} Ant's Gallery. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
