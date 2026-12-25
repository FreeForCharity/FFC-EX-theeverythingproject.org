import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/siteMetadata'
import Link from 'next/link'
import { assetPath } from '@/lib/assetPath'
import { siteConfig } from '@/lib/site.config'
import PageBanner from '@/components/ui/PageBanner'
import DonationForm from '@/components/donation-form'

export const metadata: Metadata = pageMetadata({
  title: 'Donate',
  description: `Support ${siteConfig.name}'s humanitarian aid and development programs on the Isle Idjwi.`,
  path: '/donation',
})

export default function DonationPage() {
  const subject = encodeURIComponent(`Donation to ${siteConfig.name}`)
  const mailtoHref = `mailto:${siteConfig.contactEmail}?subject=${subject}`
  const paypal = siteConfig.integrations.paypal

  const emailInstead = (heading: string, message: string) => (
    <div className="rounded-xl border border-gray-200 p-8 text-center">
      <h2 className="text-[22px] font-[700] text-[#111827] mb-3">{heading}</h2>
      <p className="text-[15px] leading-[24px] text-[#555] mb-6">{message}</p>
      <a
        href={mailtoHref}
        className="etp-label inline-block rounded-full bg-[#ce1020] px-8 py-4 text-[16px] text-white hover:bg-[#a80d1a] transition-colors"
      >
        Email us to donate
      </a>
      <p className="mt-4 text-[14px] text-[#777]">
        {siteConfig.contactEmail}
        {siteConfig.phone.display ? ` · ${siteConfig.phone.display}` : ''}
      </p>
    </div>
  )

  return (
    <main id="main-content" className="pb-[80px]">
      <PageBanner
        title="Make a Donation"
        image={assetPath('/images/theeverythingproject/albums/jva/photo-05.jpg')}
        imageClassName="object-[50%_35%]"
      >
        Every gift helps fund essential programs, humanitarian aid, and development on the Isle
        Idjwi for vulnerable and at-risk people around Lake Kivu.
      </PageBanner>

      <section className="max-w-2xl mx-auto px-4 py-14">
        {paypal.clientId ? (
          <DonationForm
            clientId={paypal.clientId}
            currency={paypal.currency}
            charityName={siteConfig.name}
            emailHref={mailtoHref}
            fallback={emailInstead(
              "The PayPal donation form didn't load",
              "An ad blocker or a network filter can stop PayPal from loading. Please reload this page or try another browser. You can also email or call us, and we'll help you donate."
            )}
          />
        ) : (
          emailInstead(
            "Online donations aren't available right now",
            "Please email or call us, and we'll help you donate."
          )
        )}

        <p className="mt-8 text-center text-[14px] text-[#777]">
          Want to help another way?{' '}
          <Link href="/volunteer" className="underline hover:text-[#ce1020]">
            Volunteer with us
          </Link>{' '}
          or{' '}
          <Link href="/contact-us" className="underline hover:text-[#ce1020]">
            get in touch
          </Link>
          .
        </p>
      </section>
    </main>
  )
}
