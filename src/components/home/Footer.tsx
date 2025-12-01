// components/Footer.tsx (updated to match HTML's footer)

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-[hsl(var(--border))] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <Link href="#" className="flex items-center gap-2">
              <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--cyan))] bg-clip-text text-transparent">smeclabs</span>
            </Link>
            <p className="mt-4 text-sm text-[hsl(var(--charcoal))]">India&apos;s leading center for technology and management training.</p>
          </div>
          <div className="text-sm">
            <h4 className="font-semibold">Quick Links</h4>
            <nav className="mt-4 flex flex-col gap-2">
              <Link href="#" className="hover:text-[hsl(var(--primary))]">Home</Link>
              <Link href="#courses" className="hover:text-[hsl(var(--primary))]">Courses</Link>
              <Link href="#" className="hover:text-[hsl(var(--primary))]">Events</Link>
              <Link href="#placements" className="hover:text-[hsl(var(--primary))]">Placements</Link>
            </nav>
          </div>
          <div className="text-sm">
            <h4 className="font-semibold">Domains</h4>
            <nav className="mt-4 flex flex-col gap-2">
              <Link href="#" className="hover:text-[hsl(var(--primary))]">IT/Software</Link>
              <Link href="#" className="hover:text-[hsl(var(--primary))]">Oil & Gas</Link>
              <Link href="#" className="hover:text-[hsl(var(--primary))]">Automation</Link>
              <Link href="#" className="hover:text-[hsl(var(--primary))]">Electrical</Link>
            </nav>
          </div>
          <div className="text-sm col-span-2 md:col-span-1">
            <h4 className="font-semibold">Contact Info</h4>
            <div className="mt-4 flex flex-col gap-2 text-[hsl(var(--charcoal))]">
              <p>SMEClabs, Kochi, Kerala, India</p>
              <p>info@smeclabs.com</p>
              <p>+91-9995801205</p>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-[hsl(var(--border))] pt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-sm">
          <p className="text-[hsl(var(--charcoal))]">© {new Date().getFullYear()} SMEClabs. All rights reserved.</p>
          <nav className="flex flex-wrap gap-4">
            <Link href="#" className="hover:text-[hsl(var(--primary))]">Privacy</Link>
            <Link href="#" className="hover:text-[hsl(var(--primary))]">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}