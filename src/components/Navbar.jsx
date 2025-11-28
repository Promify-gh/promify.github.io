import { Link } from "react-router-dom";
import { Button } from "/components/ui/button";
export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-6 backdrop-blur-lg bg-white/5 sticky top-0 z-50 shadow-lg">
      <h1 className="text-3xl font-extrabold bg-gradient-to-r from-[#00C2FF] to-[#0056FF] bg-clip-text text-transparent">
        Promify
      </h1>
      <ul className="hidden md:flex gap-8 text-lg">
        <li><Link to="/" className="hover:text-[#00C2FF] transition">Home</Link></li>
        <li><Link to="/about" className="hover:text-[#00C2FF] transition">About</Link></li>
        <li><Link to="/services" className="hover:text-[#00C2FF] transition">Services</Link></li>
        <li><Link to="/portfolio" className="hover:text-[#00C2FF] transition">Portfolio</Link></li>
        <li><Link to="/contact" className="hover:text-[#00C2FF] transition">Contact</Link></li>
      </ul>
      <Button className="bg-gradient-to-r from-[#00C2FF] to-[#0056FF] px-5 py-2 rounded-xl text-white font-semibold shadow-lg hover:opacity-90 transition">
        Get Free Quote
      </Button>
    </nav>
  );
}
