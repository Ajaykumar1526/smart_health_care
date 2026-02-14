import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t bg-card/50">
    <div className="container mx-auto flex flex-col items-center gap-4 px-4 py-8 text-center md:flex-row md:justify-between md:text-left">
      <div className="flex items-center gap-2 font-heading text-lg font-bold">
        <Heart className="h-5 w-5 text-primary" />
        <span className="text-gradient">HealthSmart</span>
      </div>
      <div className="flex gap-6 text-sm text-muted-foreground">
        <Link to="/about" className="hover:text-primary transition-colors">About</Link>
        <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
        <Link to="/risk-assessment" className="hover:text-primary transition-colors">Risk Assessment</Link>
      </div>
      <p className="text-sm text-muted-foreground">© 2026 HealthSmart. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
