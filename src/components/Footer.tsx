import { Link } from "react-router-dom";
import logoIcon from "@/assets/logo-full.png";

const Footer = () => {
  return (
    <footer className="bg-architectural-navy text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Company */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-3 group">
              <img src={logoIcon} alt="ImmersiSpace" className="w-10 h-10 group-hover:scale-105 transition-transform" />
              <span className="text-xl font-bold text-white">ImmersiSpace</span>
            </Link>
            <p className="text-white/70 text-sm">
              AI-powered 3D house design platform transforming imagination into reality.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-white/70 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/design" className="text-white/70 hover:text-white transition-colors">Design Studio</Link></li>
              <li><Link to="/about" className="text-white/70 hover:text-white transition-colors">About</Link></li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-semibold mb-4">Features</h3>
            <ul className="space-y-2">
              <li><span className="text-white/70">AI-Powered Design</span></li>
              <li><span className="text-white/70">3D Visualization</span></li>
              <li><span className="text-white/70">Interactive Models</span></li>
              <li><span className="text-white/70">Real-time Editing</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <div className="space-y-2">
              <p className="text-white/70 text-sm">Transform your dream home today</p>
              <Link to="/design" className="inline-block bg-architectural-blue hover:bg-architectural-blue/90 text-white px-4 py-2 rounded-lg transition-colors text-sm">
                Start Designing
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-white/70 text-sm">
            © 2024 ImmersiSpace. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;