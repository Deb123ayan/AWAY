export const Footer = () => {
  return (
    <footer className="bg-background border-t border-border">
      {/* Made in India Section */}
      <div className="bg-black text-white py-16">
        <div className="container-custom text-center">
          <div className="flex justify-center mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-1 bg-orange-500"></div>
              <div className="w-8 h-1 bg-white"></div>
              <div className="w-8 h-1 bg-green-500"></div>
            </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black italic mb-4">MADE IN INDIA</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-6">
            World-class engineering, locally crafted. Designed and manufactured with precision for the global adventurer.
          </p>
          <button className="px-6 py-2 border border-white/30 rounded-full text-sm hover:bg-white/10 transition-colors">
            ⦿ DESIGNED IN NASHIK
          </button>
        </div>
      </div>

      {/* Links Section */}
      <div className="py-12 bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {/* Shop */}
            <div>
              <h4 className="font-bold mb-4 text-sm">SHOP</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition-colors">Roof Boxes</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Roof Racks</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Crossbars</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Accessories</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Best Sellers</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-bold mb-4 text-sm">SUPPORT</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Warranty</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Installation Guides</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Returns</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-bold mb-4 text-sm">COMPANY</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition-colors">About</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Investor Relations</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Press</a></li>
              </ul>
            </div>

            {/* Locations */}
            <div>
              <h4 className="font-bold mb-4 text-sm">LOCATIONS</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition-colors">Find a Store</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Our Dealers</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Pop-up Events</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Global Distributors</a></li>
              </ul>
            </div>

            {/* Join the Journey */}
            <div>
              <h4 className="font-bold mb-4 text-sm">JOIN THE JOURNEY</h4>
              <div className="mb-4">
                <input
                  type="email"
                  placeholder="Enter Email Id"
                  className="w-full px-3 py-2 text-sm bg-background border border-border rounded focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <button className="w-full mt-2 text-sm text-accent hover:underline">→</button>
              </div>
              <div className="flex gap-4">
                <a href="#" className="hover:text-accent transition-colors">
                  <span className="sr-only">Instagram</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" /></svg>
                </a>
                <a href="#" className="hover:text-accent transition-colors">
                  <span className="sr-only">Facebook</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                </a>
                <a href="#" className="hover:text-accent transition-colors">
                  <span className="sr-only">X</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
