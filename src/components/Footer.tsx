import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/assets/company_logo-hero_section.svg"
                alt="Seyta Labs"
                width={40}
                height={40}
              />
              <span className="font-bold text-lg">Seyta Labs</span>
            </div>
            <div className="flex gap-4">
              <a href="#" className="hover:opacity-80 transition">
                <Image src="/assets/github_footer.svg" alt="GitHub" width={20} height={20} />
              </a>
              <a href="#" className="hover:opacity-80 transition">
                <Image src="/assets/linkedin_footer.svg" alt="LinkedIn" width={20} height={20} />
              </a>
              <a href="#" className="hover:opacity-80 transition">
                <Image src="/assets/twitter_footer.svg" alt="Twitter" width={20} height={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="#" className="hover:text-white transition">Web Development</Link></li>
              <li><Link href="#" className="hover:text-white transition">Mobile Apps</Link></li>
              <li><Link href="#" className="hover:text-white transition">AI Solutions</Link></li>
              <li><Link href="#" className="hover:text-white transition">Consulting</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="#" className="hover:text-white transition">About</Link></li>
              <li><Link href="#" className="hover:text-white transition">Blog</Link></li>
              <li><Link href="#" className="hover:text-white transition">Careers</Link></li>
              <li><Link href="#" className="hover:text-white transition">Press</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="#" className="hover:text-white transition">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-white transition">Contact Support</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 Seyta Labs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
