export function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h2 className="font-serif text-xl mb-4">Aurum Studio</h2>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              Handcrafted jewelry made with intention. Each piece is created in
              our small studio, using ethically sourced materials and traditional
              techniques passed down through generations.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-4 tracking-wide">Shop</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="/shop" className="hover:text-foreground transition-colors">
                  All Jewelry
                </a>
              </li>
              <li>
                <a href="/shop?category=rings" className="hover:text-foreground transition-colors">
                  Rings
                </a>
              </li>
              <li>
                <a href="/shop?category=necklaces" className="hover:text-foreground transition-colors">
                  Necklaces
                </a>
              </li>
              <li>
                <a href="/shop?category=earrings" className="hover:text-foreground transition-colors">
                  Earrings
                </a>
              </li>
              <li>
                <a href="/shop?category=bracelets" className="hover:text-foreground transition-colors">
                  Bracelets
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-4 tracking-wide">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Aurum Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
