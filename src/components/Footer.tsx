import Image from 'next/image';
import Link from 'next/link';
import { COMPANY } from './LegalPage';

export default function Footer() {
  return (
    <footer className="text-white" style={{ backgroundColor: '#012A38' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/assets/SyetaLogo-Alternative.png"
                alt="Syeta Labs"
                width={100}
                height={100}
              />
            </div>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Transforming ideas into cutting-edge technology solutions.
            </p>
            <div className="flex gap-3">
              <a href="https://web.facebook.com/syetalabsofficial" className="hover:opacity-80 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">
                <Image src="/assets/facebook_footer.svg" alt="Facebook" width={20} height={20} />
              </a>
              <a href="https://www.linkedin.com/company/syetalabs" className="hover:opacity-80 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">
                <Image src="/assets/linkedin_footer.svg" alt="LinkedIn" width={20} height={20} />
              </a>
              <a href="https://www.instagram.com/syetalabs" className="hover:opacity-80 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">
                <Image src="/assets/instagram_footer.svg" alt="Instagram" width={20} height={20} />
              </a>
              <a href="https://x.com/syetalabs" className="hover:opacity-80 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">
                <Image src="/assets/twitter_footer.svg" alt="Twitter" width={20} height={20} />
              </a>
              <a href="https://github.com/syetalabs" className="hover:opacity-80 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">
                <Image src="/assets/github_footer.svg" alt="GitHub" width={20} height={20} />
              </a>
              <a href="https://www.upwork.com/agencies/1372270430554996736/" className="hover:opacity-80 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">
                <Image src="/assets/upwork_footer.svg" alt="Upwork" width={20} height={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-green-500 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">Web Development</Link></li>
              <li><Link href="#" className="hover:text-green-500 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">Mobile Apps</Link></li>
              <li><Link href="#" className="hover:text-green-500 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">Cloud Solutions</Link></li>
              <li><Link href="#" className="hover:text-green-500 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">AI Integration</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-green-500 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">About Us</Link></li>
              <li><Link href="#" className="hover:text-green-500 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">Careers</Link></li>
              <li><Link href="#" className="hover:text-green-500 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-green-500 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">Contact</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-green-500 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">Documentation</Link></li>
              <li><Link href="#" className="hover:text-green-500 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">Help Center</Link></li>
              <li><Link href="/privacy" className="hover:text-green-500 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-green-500 transition focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-500">
          <p className="mb-2">
            {COMPANY.legalName} · Reg. no. {COMPANY.regNo} · {COMPANY.address} ·{' '}
            <a href={`mailto:${COMPANY.email}`} className="hover:text-green-500">{COMPANY.email}</a>
          </p>
          <p>&copy; {new Date().getFullYear()} Syeta Labs. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
