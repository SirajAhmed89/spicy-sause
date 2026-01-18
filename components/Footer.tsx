import { Flame, Instagram, Twitter, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-black pt-24 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Flame className="text-[#f94306] w-10 h-10" />
              <span className="font-bold text-2xl tracking-tight text-white uppercase">Zest & Sting</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
              Hand-crafted habanero blend for the brave. A vibrant dance of organic peppers and citrus zest that wakes up your soul.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#f94306] flex items-center justify-center text-white transition-all hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#f94306] flex items-center justify-center text-white transition-all hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#f94306] flex items-center justify-center text-white transition-all hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#shop" className="text-gray-400 hover:text-[#f94306] transition-colors">Shop</a></li>
              <li><a href="#story" className="text-gray-400 hover:text-[#f94306] transition-colors">Our Story</a></li>
              <li><a href="#recipes" className="text-gray-400 hover:text-[#f94306] transition-colors">Recipes</a></li>
              <li><a href="#wholesale" className="text-gray-400 hover:text-[#f94306] transition-colors">Wholesale</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-[#f94306] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wide">Support</h4>
            <ul className="space-y-3">
              <li><a href="#faq" className="text-gray-400 hover:text-[#f94306] transition-colors">FAQ</a></li>
              <li><a href="#shipping" className="text-gray-400 hover:text-[#f94306] transition-colors">Shipping</a></li>
              <li><a href="#returns" className="text-gray-400 hover:text-[#f94306] transition-colors">Returns</a></li>
              <li><a href="#privacy" className="text-gray-400 hover:text-[#f94306] transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="text-gray-400 hover:text-[#f94306] transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-white/10 pt-12 mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <Mail className="w-12 h-12 text-[#f94306] mx-auto mb-4" />
            <h4 className="text-white font-bold text-2xl mb-3">Join the Heat Club</h4>
            <p className="text-gray-400 mb-6">Get exclusive recipes, early access to new flavors, and spicy deals.</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-[#f94306] transition-colors"
              />
              <button className="px-8 py-3 bg-[#f94306] hover:bg-orange-600 text-white font-bold rounded-full transition-all hover:scale-105 shadow-[0_0_15px_rgba(249,67,6,0.4)]">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">© 2026 Zest & Sting Hot Sauce. All rights reserved.</p>
          <div className="flex items-center gap-6 text-sm text-gray-600">
            <span>Made with 🔥 in California</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
