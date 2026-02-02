import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-serif font-bold text-white mb-4">
              Dr. Maya Reynolds
            </h3>
            <p className="text-gray-400">
              Licensed clinical psychologist in Santa Monica, CA, specializing in anxiety, panic, trauma,
              burnout, and perfectionism for adults across California.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#office" className="hover:text-white transition-colors">
                  Our Office
                </Link>
              </li>
              <li>
                <Link href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>123th Street 45 W</li>
              <li>Santa Monica, CA 90401</li>
              <li>
                <a href="tel:+13105550143" className="hover:text-white transition-colors">
                  (310) 555-0143
                </a>
              </li>
              <li>
                <a href="mailto:contact@drmayareynolds.com" className="hover:text-white transition-colors">
                  contact@drmayareynolds.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Dr. Maya Reynolds. All rights reserved.</p>
          <p className="mt-2">Licensed Clinical Psychologist, PsyD | California</p>
        </div>
      </div>
    </footer>
  );
}



