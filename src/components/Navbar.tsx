import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

const SERVICE_LINKS = [
  { to: '/services/air-conditioner', label: 'AIR CONDITIONER REPAIR SERVICE' },
  { to: '/services/refrigerator', label: 'FRIDGE REPAIR – KOLKATA' },
  { to: '/services/microwave-oven', label: 'MICROWAVE OVEN REPAIR SERVICE' },
  { to: '/services/washing-machine', label: 'WASHING MACHINE REPAIR SERVICE' },
  { to: '/services/geyser', label: 'GEYSER REPAIR SERVICE' },
  { to: '/services/tv-repair', label: 'LED/LCD/CRT/PLASMA TV REPAIR SERVICE' },
];

const BRAND_LINKS = [
  { to: '/brands/whirlpool', label: 'WHIRLPOOL SERVICE CENTER' },
  { to: '/brands/lg', label: 'LG SERVICE CENTRE KOLKATA' },
  { to: '/brands/samsung', label: 'SAMSUNG SERVICE CENTRE KOLKATA' },
  { to: '/brands/ifb', label: 'IFB SERVICE CENTRE KOLKATA' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <img
            src="/images/favicon.svg"
            alt="Vijay Services Logo"
            className="h-12 w-12 shrink-0 object-contain"
          />
          <div className="leading-none">
            <div className="text-xl font-bold tracking-wide sm:text-2xl">
              <span className="text-[#B33939]">VIJAY</span>{' '}
              <span className="text-[#2C5E8A]">SERVICES</span>
            </div>
            <p className="mt-0.5 text-[9px] font-medium text-gray-600 sm:text-[10px]">
              Kolkata&apos;s Best Service Centre for Home Appliances Repair &amp; Service
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-[13px] font-bold uppercase tracking-wide transition-colors ${
                isActive ? 'text-[#4154D6]' : 'text-[#14171C] hover:text-[#4154D6]'
              }`
            }
          >
            HOME
          </NavLink>

          <NavLink
            to="/about-us"
            className={({ isActive }) =>
              `text-[13px] font-bold uppercase tracking-wide transition-colors ${
                isActive ? 'text-[#4154D6]' : 'text-[#14171C] hover:text-[#4154D6]'
              }`
            }
          >
            ABOUT US
          </NavLink>

          <NavLink
            to="/privacy-policy"
            className={({ isActive }) =>
              `text-[13px] font-bold uppercase tracking-wide transition-colors ${
                isActive ? 'text-[#4154D6]' : 'text-[#14171C] hover:text-[#4154D6]'
              }`
            }
          >
            PRIVACY POLICY
          </NavLink>

          <div className="group relative">
            <NavLink
              to="/our-services"
              className={({ isActive }) =>
                `inline-flex items-center gap-1 py-2 text-[13px] font-bold uppercase tracking-wide transition-colors ${
                  isActive ? 'text-[#4154D6]' : 'text-[#14171C] hover:text-[#4154D6]'
                }`
              }
            >
              SERVICES <ChevronDown className="h-3.5 w-3.5" />
            </NavLink>
            <div className="invisible absolute left-0 top-full z-50 w-72 rounded border border-gray-200 bg-white py-1.5 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
              {SERVICE_LINKS.map((s) => (
                <Link
                  key={s.to}
                  to={s.to}
                  className="block px-4 py-2 text-xs font-semibold text-[#14171C] hover:bg-gray-100 hover:text-[#4154D6]"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="group relative">
            <NavLink
              to="/brands-we-work-on"
              className={({ isActive }) =>
                `inline-flex items-center gap-1 py-2 text-[13px] font-bold uppercase tracking-wide transition-colors ${
                  isActive ? 'text-[#4154D6]' : 'text-[#14171C] hover:text-[#4154D6]'
                }`
              }
            >
              BRANDS WE WORK ON <ChevronDown className="h-3.5 w-3.5" />
            </NavLink>
            <div className="invisible absolute left-0 top-full z-50 w-64 rounded border border-gray-200 bg-white py-1.5 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
              {BRAND_LINKS.map((b) => (
                <Link
                  key={b.to}
                  to={b.to}
                  className="block px-4 py-2 text-xs font-semibold text-[#14171C] hover:bg-gray-100 hover:text-[#4154D6]"
                >
                  {b.label}
                </Link>
              ))}
            </div>
          </div>

          <NavLink
            to="/contact-us"
            className={({ isActive }) =>
              `text-[13px] font-bold uppercase tracking-wide transition-colors ${
                isActive ? 'text-[#4154D6]' : 'text-[#14171C] hover:text-[#4154D6]'
              }`
            }
          >
            CONTACT US
          </NavLink>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded p-2 text-[#14171C] hover:bg-gray-100 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-gray-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-2">
            <NavLink to="/" onClick={() => setOpen(false)} className="py-1.5 text-xs font-bold uppercase text-[#14171C]">
              HOME
            </NavLink>
            <NavLink to="/about-us" onClick={() => setOpen(false)} className="py-1.5 text-xs font-bold uppercase text-[#14171C]">
              ABOUT US
            </NavLink>
            <NavLink to="/privacy-policy" onClick={() => setOpen(false)} className="py-1.5 text-xs font-bold uppercase text-[#14171C]">
              PRIVACY POLICY
            </NavLink>
            <NavLink to="/our-services" onClick={() => setOpen(false)} className="py-1.5 text-xs font-bold uppercase text-[#14171C]">
              SERVICES
            </NavLink>
            <NavLink to="/brands-we-work-on" onClick={() => setOpen(false)} className="py-1.5 text-xs font-bold uppercase text-[#14171C]">
              BRANDS WE WORK ON
            </NavLink>
            <NavLink to="/contact-us" onClick={() => setOpen(false)} className="py-1.5 text-xs font-bold uppercase text-[#14171C]">
              CONTACT US
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
