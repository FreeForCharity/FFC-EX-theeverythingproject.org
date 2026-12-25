'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiMenu } from 'react-icons/fi'
import { RxCross2 } from 'react-icons/rx'
import { assetPath } from '@/lib/assetPath'
import { siteConfig } from '@/lib/site.config'

type NavItem = { label: string; href: string }

// The charity's real page routes (see the wordpress-to-pages-migration skill
// §3: converted from the captured WordPress pages into real src/app routes).
const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Volunteer', href: '/volunteer' },
  { label: 'Contact Us', href: '/contact-us' },
  { label: 'Donate', href: '/donation' },
]

const SiteNav: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const currentPath = usePathname()?.replace(/(.)\/$/, '$1')

  return (
    <header id="site-nav" className="w-full bg-white shadow-sm sticky top-0 left-0 right-0 z-50">
      <div className="max-w-[1112px] mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="Home">
          <img
            src={assetPath('/images/theeverythingproject/logo.png')}
            alt={siteConfig.name}
            className="h-12 w-auto"
          />
        </Link>

        <nav className="hidden md:block aria-font">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={item.href === currentPath ? 'page' : undefined}
                  className="px-3 py-2 text-[15px] font-[600] aria-[current=page]:text-[#0077b5] text-gray-700 hover:text-[#0077b5] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          className="md:hidden p-2 text-gray-700 hover:text-[#0077b5]"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="site-nav-mobile-menu"
        >
          {isMobileMenuOpen ? <RxCross2 className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <nav
          id="site-nav-mobile-menu"
          className="md:hidden border-t border-gray-100 bg-white px-4 py-3 aria-font"
          aria-label="Mobile"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={item.href === currentPath ? 'page' : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-[15px] font-[600] text-gray-700 hover:bg-gray-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

export default SiteNav
