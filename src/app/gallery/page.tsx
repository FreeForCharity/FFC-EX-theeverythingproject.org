import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/siteMetadata'
import Link from 'next/link'
import { assetPath } from '@/lib/assetPath'
import { siteConfig } from '@/lib/site.config'
import PageBanner, { GALLERY_BANNER_ACTIONS } from '@/components/ui/PageBanner'
import { GALLERY_ALBUMS } from '@/lib/galleryAlbums'

export const metadata: Metadata = pageMetadata({
  title: 'Gallery',
  description: `Photos from ${siteConfig.name}'s programs and communities around Lake Kivu.`,
  path: '/gallery',
})

export default function GalleryPage() {
  return (
    <main id="main-content" className="pb-[80px]">
      <PageBanner
        title="Our Project Gallery"
        image={assetPath('/images/theeverythingproject/crayon-drive/full/photo-10.jpg')}
        imageClassName="object-[50%_45%]"
        actions={GALLERY_BANNER_ACTIONS}
      />

      <section className="max-w-5xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ALBUMS.map((item) => {
            const cardClassName =
              'group block overflow-hidden rounded-xl border border-gray-100 shadow-sm'
            const cardContent = (
              <>
                <img
                  src={assetPath(`/images/theeverythingproject/gallery/${item.cover}`)}
                  alt={item.label}
                  className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="p-4">
                  <p className="text-[16px] font-[700] text-[#111827]">{item.label}</p>
                  {item.href && (
                    <p className="mt-1 text-[13px] font-[600] text-[#0077b5]">
                      View full album &rarr;
                    </p>
                  )}
                </div>
              </>
            )

            return item.href ? (
              <Link key={item.label} href={item.href} className={cardClassName}>
                {cardContent}
              </Link>
            ) : (
              <div key={item.label} className={cardClassName}>
                {cardContent}
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}
