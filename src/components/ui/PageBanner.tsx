import React from 'react'
import Link from 'next/link'
import { assetPath } from '@/lib/assetPath'
import SectionCurve from '@/components/ui/SectionCurve'

type BannerAction = { label: string; href: string; className: string }

type PageBannerProps = {
  title: string
  image: string
  imageClassName?: string
  actions?: readonly BannerAction[]
  children?: React.ReactNode
}

export const BANNER_TAN = 'bg-[#d0a16b] text-[#222120] hover:bg-[#dcb485]'
export const BANNER_YELLOW = 'bg-[#e2e600] text-[#222120] hover:bg-[#f0f33d]'
export const BANNER_BLUE = 'bg-[#0077b5] text-white hover:bg-[#005f91]'

export const GALLERY_BANNER_ACTIONS: readonly BannerAction[] = [
  { label: 'Contact Us', href: '/contact-us', className: BANNER_TAN },
  { label: 'Make Donation', href: '/donation', className: BANNER_YELLOW },
]

const PageBanner: React.FC<PageBannerProps> = ({
  title,
  image,
  imageClassName = 'object-center',
  actions = [],
  children,
}) => (
  <section className="relative isolate overflow-hidden bg-[#222120] text-white">
    <img
      src={assetPath(image)}
      alt=""
      fetchPriority="high"
      className={`absolute inset-0 -z-20 h-full w-full object-cover ${imageClassName}`}
    />
    <div className="absolute inset-0 -z-10 bg-black/50" />
    <div className="mx-auto max-w-4xl px-4 pb-[90px] pt-[70px] text-center md:pb-[150px] md:pt-[110px]">
      <h1 className="text-[36px] font-[700] leading-tight md:text-[60px]">{title}</h1>
      {children && <p className="mx-auto mt-4 max-w-3xl text-[17px] leading-[28px]">{children}</p>}
      {actions.length > 0 && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {actions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className={`etp-label rounded-full px-8 py-4 text-[16px] font-[500] transition-colors ${action.className}`}
            >
              {action.label}
            </Link>
          ))}
        </div>
      )}
    </div>
    <SectionCurve shape="rise" color="#ffffff" />
  </section>
)

export default PageBanner
