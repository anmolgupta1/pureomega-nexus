import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Mail, Menu, Phone } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-background border-b border-border shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top contact bar */}
        <div className="border-b border-border py-2">
          <div className="flex flex-wrap justify-between items-center gap-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-4 sm:gap-6">
              <a href="tel:+919448142399" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                <span>+91 9448142399</span>
              </a>
              <a
                href="mailto:rsridhar220962@gmail.com"
                className="hidden sm:flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>rsridhar220962@gmail.com</span>
              </a>
            </div>
            <div className="text-primary font-medium text-xs sm:text-sm">
              14 Years of Manufacturing Excellence
            </div>
          </div>
        </div>
        
        {/* Main navigation */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center">
            <Link to="/" className="text-xl sm:text-2xl font-bold text-primary">
              Aamruth Virgin <span className="text-accent">Omega 3</span>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/#home" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 text-foreground hover:text-primary transition-colors focus:outline-none">
                Products
                <ChevronDown className="w-4 h-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem asChild>
                  <Link to="/products/omega-3-oil" className="cursor-pointer">
                    Virgin Omega 3 Oil
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/products/omega-3-powder" className="cursor-pointer">
                    Virgin Omega 3 Powder
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/#products" className="cursor-pointer">
                    Compare All Products
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Link to="/#benefits" className="text-foreground hover:text-primary transition-colors">
              Benefits
            </Link>
            <Link to="/#about" className="text-foreground hover:text-primary transition-colors">
              About Us
            </Link>
            <Link to="/#quality" className="text-foreground hover:text-primary transition-colors">
              Quality
            </Link>
            <Link to="/#contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>
          
          <div className="flex items-center gap-2 sm:gap-3">
            <Button variant="outline" size="sm" className="hidden sm:inline-flex" asChild>
              <Link to="/products/omega-3-oil#lab-verification">Lab Reports</Link>
            </Button>
            <Button variant="hero" size="sm" className="hidden sm:inline-flex" asChild>
              <Link to="/#contact">Request Samples</Link>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                  <Menu className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuItem asChild>
                  <Link to="/">Home</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/products/omega-3-oil">Virgin Omega 3 Oil</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/products/omega-3-powder">Virgin Omega 3 Powder</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/#benefits">Benefits</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/#quality">Quality</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/#about">About Us</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/#contact">Contact</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;