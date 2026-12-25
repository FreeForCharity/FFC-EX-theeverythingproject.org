import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/siteMetadata'
import { assetPath } from '@/lib/assetPath'
import { siteConfig } from '@/lib/site.config'
import PageBanner, { BANNER_TAN, BANNER_YELLOW } from '@/components/ui/PageBanner'

export const metadata: Metadata = pageMetadata({
  title: 'Volunteer',
  description: `Become a volunteer with ${siteConfig.name}.`,
  path: '/volunteer',
})

const INTEREST_AREAS = ['Promotion', 'Programs', 'Expertise', 'Other'] as const

export default function VolunteerPage() {
  const subject = encodeURIComponent(`Volunteering with ${siteConfig.name}`)
  const body = encodeURIComponent(
    'Hi,\n\nI would like to volunteer. Here is a bit about me:\n\nName:\nAreas I am interested in (Promotion / Programs / Expertise / Other):\nRelevant experience:\n'
  )
  const mailtoHref = `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`

  return (
    <main id="main-content" className="pb-[80px]">
      <PageBanner
        title="Volunteer"
        image={assetPath('/images/theeverythingproject/albums/idjwi/photo-01.jpg')}
        imageClassName="object-[50%_45%]"
        actions={[
          { label: 'Become a Volunteer', href: '#form', className: BANNER_TAN },
          { label: 'Make a Donation', href: '/donation', className: BANNER_YELLOW },
        ]}
      >
        {siteConfig.name} relies on volunteers to help with promotion, program support, and
        professional expertise for our work on the Isle Idjwi.
      </PageBanner>

      <section id="form" className="scroll-mt-20 max-w-xl mx-auto px-4 py-14 text-center">
        <div className="rounded-xl border border-gray-200 p-8">
          <h2 className="text-[20px] font-[700] text-[#111827] mb-4">
            Tell us how you&apos;d like to help
          </h2>
          <p className="text-[15px] leading-[24px] text-[#555] mb-4">
            We currently coordinate volunteers by email. Let us know your name and which of the
            following areas you&apos;re interested in, and a bit about your past experience:
          </p>
          <ul className="mb-6 flex flex-wrap justify-center gap-2">
            {INTEREST_AREAS.map((area) => (
              <li
                key={area}
                className="rounded-full bg-gray-100 px-4 py-1.5 text-[14px] font-[600] text-[#333]"
              >
                {area}
              </li>
            ))}
          </ul>
          <a
            href={mailtoHref}
            className="etp-label inline-block rounded-full bg-[#ce1020] px-8 py-4 text-[16px] text-white hover:bg-[#a80d1a] transition-colors"
          >
            Email us to volunteer
          </a>
          <p className="mt-4 text-[14px] text-[#777] break-all">{siteConfig.contactEmail}</p>
        </div>
      </section>
    </main>
  )
}
