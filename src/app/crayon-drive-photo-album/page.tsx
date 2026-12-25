import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/siteMetadata'
import Link from 'next/link'
import { assetPath } from '@/lib/assetPath'
import { siteConfig } from '@/lib/site.config'
import PageBanner, { GALLERY_BANNER_ACTIONS } from '@/components/ui/PageBanner'
import PhotoAlbum from '@/components/ui/PhotoAlbum'
import { CRAYON_DRIVE_ALBUM, albumPhotos } from '@/lib/galleryAlbums'

export const metadata: Metadata = pageMetadata({
  title: 'Crayon Drive Photo Album',
  description: `Photos from ${siteConfig.name}'s Crayon Drive.`,
  path: '/crayon-drive-photo-album',
})

export default function CrayonDrivePhotoAlbumPage() {
  return (
    <main id="main-content" className="pb-[80px]">
      <PageBanner
        title="Crayon Drive Photo Album"
        image={assetPath('/images/theeverythingproject/crayon-drive/full/photo-10.jpg')}
        imageClassName="object-[50%_45%]"
        actions={GALLERY_BANNER_ACTIONS}
      >
        Photos from {siteConfig.name}&apos;s Crayon Drive, supplying school children on Idjwi with
        supplies for the classroom.
      </PageBanner>

      <section className="max-w-5xl mx-auto px-4 py-14">
        <PhotoAlbum photos={albumPhotos(CRAYON_DRIVE_ALBUM)} />

        <div className="mt-10 text-center">
          <Link
            href="/gallery"
            className="inline-block rounded-full border-2 border-[#111827] px-6 py-2.5 text-[15px] font-[700] text-[#111827] hover:bg-[#111827] hover:text-white transition-colors"
          >
            Back to Gallery
          </Link>
        </div>
      </section>
    </main>
  )
}
