import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/siteMetadata'
import { assetPath } from '@/lib/assetPath'
import { mailtoHref, siteConfig } from '@/lib/site.config'
import PageBanner, { BANNER_BLUE, BANNER_YELLOW } from '@/components/ui/PageBanner'

export const metadata: Metadata = pageMetadata({
  title: 'Contact Us',
  description: `Get in touch with ${siteConfig.name}.`,
  path: '/contact-us',
})

export default function ContactUsPage() {
  return (
    <main id="main-content" className="pb-[80px]">
      <PageBanner
        title="Contact Us"
        image={assetPath('/images/theeverythingproject/albums/idjwi/photo-14.jpg')}
        imageClassName="object-[50%_20%]"
        actions={[
          { label: 'Send a Message', href: '#message', className: BANNER_YELLOW },
          { label: 'Make a Donation', href: '/donation', className: BANNER_BLUE },
        ]}
      >
        Questions about our programs, a donation, or getting involved? Reach out — we&apos;d love to
        hear from you.
      </PageBanner>

      <section id="message" className="scroll-mt-20 mx-auto max-w-[1112px] px-4 py-10 md:py-14">
        <div className="rounded-[10px] bg-[#0077b5] px-6 py-14 text-center text-white shadow-[0_60px_80px_-50px_rgba(0,0,0,0.35)] md:py-20">
          <h2 className="text-[34px] font-[700] md:text-[50px]">Send a message</h2>
          <p className="mx-auto mb-8 mt-4 max-w-xl text-[18px] leading-[32px]">
            Email us and we&apos;ll get back to you.
          </p>
          <a
            href={mailtoHref()}
            className="inline-block break-all rounded-full bg-white px-5 py-4 text-[15px] sm:px-8 sm:text-[17px] font-[700] text-[#005f91] transition-colors hover:bg-gray-100"
          >
            {siteConfig.contactEmail}
          </a>
          {siteConfig.phone.display && (
            <p className="mt-8 text-[17px]">
              Or call:{' '}
              <a href={`tel:${siteConfig.phone.tel}`} className="font-[700] underline">
                {siteConfig.phone.display}
              </a>
            </p>
          )}
          {siteConfig.addresses.map((address) => (
            <p key={address.label} className="mt-3 text-[16px]">
              {address.lines.join(', ')}
            </p>
          ))}
        </div>
      </section>
    </main>
  )
}
