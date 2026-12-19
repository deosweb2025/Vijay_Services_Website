import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/siteData';

const SERVICE_LINKS = [
  ...SERVICES.map((s) => ({
    to: `/services/${s.id}`,
    label: s.navLabel,
  })),
  { to: '/our-services', label: 'All Appliance Services in Kolkata' },
];

const BRAND_LINKS = [
  { to: '/brands/whirlpool', label: 'Whirlpool Service Centre in Kolkata' },
  { to: '/brands/lg', label: 'LG Service Centre in Kolkata' },
  { to: '/brands/samsung', label: 'Samsung Service Centre in Kolkata' },
  { to: '/brands/ifb', label: 'IFB Service Centre in Kolkata' },
  { to: '/brands/daikin', label: 'Daikin AC Service Centre in Kolkata' },
  { to: '/brands/voltas', label: 'Voltas Service Centre in Kolkata' },
  { to: '/brands-we-work-on', label: 'View All 17+ Brands in Kolkata' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileBrandsOpen, setMobileBrandsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <img
            src="/images/favicon.svg"
            alt="Vijay Services Kolkata Logo"
            className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
          />
          <div className="leading-none">
            <div className="text-lg font-extrabold tracking-wide sm:text-xl">
              <span className="text-[#B33939]">VIJAY</span>{' '}
              <span className="text-[#2C5E8A]">SERVICES</span>
            </div>
            <p className="mt-0.5 text-[10px] font-medium text-gray-600">
              Home Appliance Repair &amp; Service in Kolkata
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary Navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `text-[13px] font-bold uppercase tracking-wide transition-colors ${
                isActive ? 'text-[#2C5E8A]' : 'text-[#14171C] hover:text-[#2C5E8A]'
              }`
            }
          >
            HOME
          </NavLink>

          <NavLink
            to="/about-us"
            className={({ isActive }) =>
              `text-[13px] font-bold uppercase tracking-wide transition-colors ${
                isActive ? 'text-[#2C5E8A]' : 'text-[#14171C] hover:text-[#2C5E8A]'
              }`
            }
          >
            ABOUT US
          </NavLink>

          <div className="group relative">
            <NavLink
              to="/our-services"
              className={({ isActive }) =>
                `inline-flex items-center gap-1 py-2 text-[13px] font-bold uppercase tracking-wide transition-colors ${
                  isActive ? 'text-[#2C5E8A]' : 'text-[#14171C] hover:text-[#2C5E8A]'
                }`
              }
            >
              SERVICES <ChevronDown className="h-3.5 w-3.5" />
            </NavLink>
            <div className="invisible absolute left-0 top-full z-50 w-72 rounded-md border border-gray-200 bg-white py-1.5 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              {SERVICE_LINKS.map((s) => (
                <Link
                  key={s.to}
                  to={s.to}
                  className="block whitespace-nowrap px-4 py-2 text-xs font-semibold text-[#14171C] transition hover:bg-blue-50 hover:text-[#2C5E8A]"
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
                  isActive ? 'text-[#2C5E8A]' : 'text-[#14171C] hover:text-[#2C5E8A]'
                }`
              }
            >
              BRANDS <ChevronDown className="h-3.5 w-3.5" />
            </NavLink>
            <div className="invisible absolute left-0 top-full z-50 w-72 rounded-md border border-gray-200 bg-white py-1.5 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              {BRAND_LINKS.map((b) => (
                <Link
                  key={b.to}
                  to={b.to}
                  className="block whitespace-nowrap px-4 py-2 text-xs font-semibold text-[#14171C] transition hover:bg-blue-50 hover:text-[#2C5E8A]"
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
                isActive ? 'text-[#2C5E8A]' : 'text-[#14171C] hover:text-[#2C5E8A]'
              }`
            }
          >
            CONTACT US
          </NavLink>

          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#2C5E8A] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#1f476b]"
          >
            <Phone className="h-3.5 w-3.5" />
            {BUSINESS_INFO.phone}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded p-2 text-[#14171C] hover:bg-gray-100 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-gray-200 bg-white px-4 py-3 lg:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-1">
            <NavLink
              to="/"
              end
              onClick={() => setOpen(false)}
              className="rounded px-2 py-2 text-xs font-bold uppercase text-[#14171C] hover:bg-gray-50"
            >
              HOME
            </NavLink>
            <NavLink
              to="/about-us"
              onClick={() => setOpen(false)}
              className="rounded px-2 py-2 text-xs font-bold uppercase text-[#14171C] hover:bg-gray-50"
            >
              ABOUT US
            </NavLink>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded px-2 py-2 text-xs font-bold uppercase text-[#14171C] hover:bg-gray-50"
                aria-expanded={mobileServicesOpen}
              >
                <span>SERVICES IN KOLKATA</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="ml-3 flex flex-col border-l border-gray-200 pl-3">
                  {SERVICE_LINKS.map((s) => (
                    <Link
                      key={s.to}
                      to={s.to}
                      onClick={() => setOpen(false)}
                      className="py-1.5 text-xs font-medium text-gray-700 hover:text-[#2C5E8A]"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setMobileBrandsOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded px-2 py-2 text-xs font-bold uppercase text-[#14171C] hover:bg-gray-50"
                aria-expanded={mobileBrandsOpen}
              >
                <span>BRANDS WE WORK ON</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${mobileBrandsOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileBrandsOpen && (
                <div className="ml-3 flex flex-col border-l border-gray-200 pl-3">
                  {BRAND_LINKS.map((b) => (
                    <Link
                      key={b.to}
                      to={b.to}
                      onClick={() => setOpen(false)}
                      className="py-1.5 text-xs font-medium text-gray-700 hover:text-[#2C5E8A]"
                    >
                      {b.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/contact-us"
              onClick={() => setOpen(false)}
              className="rounded px-2 py-2 text-xs font-bold uppercase text-[#14171C] hover:bg-gray-50"
            >
              CONTACT US
            </NavLink>
            <NavLink
              to="/privacy-policy"
              onClick={() => setOpen(false)}
              className="rounded px-2 py-2 text-xs font-bold uppercase text-[#14171C] hover:bg-gray-50"
            >
              PRIVACY POLICY
            </NavLink>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded bg-[#2C5E8A] px-4 py-2.5 text-xs font-bold text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              Call {BUSINESS_INFO.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
