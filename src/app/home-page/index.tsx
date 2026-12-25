import React from 'react'
import Link from 'next/link'
import { Heart } from 'lucide-react'
import { assetPath } from '@/lib/assetPath'
import { GALLERY_ALBUMS } from '@/lib/galleryAlbums'
import { mailtoHref, siteConfig } from '@/lib/site.config'
import LiteYouTubeEmbed from '@/components/home-page/LiteYouTubeEmbed'
import SectionCurve from '@/components/ui/SectionCurve'

type ProgramArea = {
  title: string
  body: string
  // File in public/images/theeverythingproject; the captured site draws this one as a heart glyph.
  icon?: string
}

// Program-area copy carried over verbatim from the captured WordPress home
// page (see the tracking issue for this migration's source inspection).
const PROGRAM_AREAS: readonly ProgramArea[] = [
  {
    title: 'Education',
    icon: 'house.png',
    body: 'School, healthcare, and food security are expenses that no one should be denied because they cannot pay. Many students need support with supplies, fees, and curriculum.',
  },
  {
    title: 'Cultivation',
    icon: 'field.png',
    body: 'Digital farming techniques and international support can be utilized for highest potential yield and greatest food security.',
  },
  {
    title: 'Infrastructure',
    icon: 'process.png',
    body: 'With the implementation of programs we will work to augment existing infrastructure – energy, communications, community centers (Big Houses), transportation, wells, and plumbing.',
  },
  {
    title: 'Quality Life',
    body: 'Simple but substantial development for the future. Enhancing the lives of The Everything Project while also changing the socio-economic dynamic of their communities and generating prosperity throughout the region.',
  },
]

const IMAGES = '/images/theeverythingproject'
const LABEL_LINK = 'etp-label inline-block rounded-full px-8 py-4 text-[16px] transition-colors'

const HomePage: React.FC = () => {
  return (
    <div>
      {/* Hero */}
      <section id="hero" className="relative isolate overflow-hidden bg-[#222120] text-white">
        <img
          src={assetPath(`${IMAGES}/albums/idjwi/photo-12.jpg`)}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_40%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 to-black/25" />
        <div className="mx-auto max-w-[1080px] px-4 py-[70px] md:py-[100px]">
          <h1 className="max-w-[680px] text-[44px] font-[700] leading-[1.35] md:text-[80px] md:leading-[1.5]">
            {siteConfig.name}
          </h1>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/donation"
              className={`${LABEL_LINK} bg-[#ce1020] text-white hover:bg-[#a80d1a]`}
            >
              Donate
            </Link>
            <Link
              href="/contact-us"
              className={`${LABEL_LINK} bg-[#f7d716] text-[#222120] hover:bg-[#ffe75c]`}
            >
              Contact
            </Link>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section id="mission" className="relative overflow-hidden bg-[#222120] text-white">
        <div className="mx-auto max-w-[632px] px-4 pt-[40px]">
          <h2 className="mb-6 text-[36px] font-[700] md:text-[50px]">Our Mission</h2>
          <p className="mb-7 text-[18px] leading-[36px]">
            The Everything Project was founded to implement essential programs, humanitarian aid,
            and development on the Isle Idjwi for vulnerable and at risk people. For a greater Lac
            Kivu.
          </p>
          <p className="mb-5 text-[18px] leading-[36px]">
            Beginning with our networks in Mweso, Minova, as well as clients and children who are
            dependent upon Don Bosco and JVA around Goma. With them we will begin working towards
            programs on Idjwi.
          </p>
          <p className="text-[18px] leading-[36px]">
            Programs on Idjwi will include schools, farms, infrastructure and development for
            quality of life. Until funding is in place for major programs we intend to continue to
            do what we can for the vulnerable individuals and their needs while networking with
            other organizations and potential aid for them.
          </p>
        </div>
        <div className="relative mx-auto mt-2 h-[240px] max-w-[1080px] md:h-[340px]">
          <img
            src={assetPath(`${IMAGES}/albums/minova/photo-17.jpg`)}
            alt="Children in the Minova camp waving to visitors"
            loading="lazy"
            className="h-full w-full object-cover object-[50%_70%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#222120] to-transparent" />
        </div>
        <SectionCurve shape="fall" color="#ffffff" />
      </section>

      {/* Project gallery preview */}
      <section id="gallery-preview" className="relative bg-white">
        <div className="mx-auto max-w-[1280px] px-4 pb-[90px] pt-[50px] md:pb-[150px]">
          <h2 className="mb-10 text-center text-[34px] font-[700] text-[#333] md:mb-16 md:text-[50px]">
            Our Project Gallery
          </h2>
          <ul className="flex flex-wrap justify-center gap-1">
            {GALLERY_ALBUMS.map((item) => (
              <li key={item.label} className="w-[calc(50%-2px)] sm:w-[246px]">
                <Link href={item.href} className="block hover:opacity-85">
                  <img
                    src={assetPath(`${IMAGES}/gallery/${item.cover}`)}
                    alt=""
                    className="aspect-[246/138] w-full object-cover"
                    loading="lazy"
                  />
                  <span className="block px-1 py-2 text-center text-[15px] text-[#444]">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center">
            <Link href="/gallery" className="text-[17px] text-[#0077b5] underline">
              View Full Gallery
            </Link>
          </p>
        </div>
        <SectionCurve shape="rise" color="#f7f7f7" />
      </section>

      {/* Programs */}
      <section id="programs" className="relative bg-[#f7f7f7]">
        <div className="mx-auto max-w-[1112px] px-4 pb-[110px] pt-[40px] md:pb-[190px]">
          <p className="etp-label text-center text-[18px] font-[500] text-[#6b6b6b] md:text-[20px]">
            The Seeds of Sustainability
          </p>
          <h2 className="mx-auto mb-14 mt-3 max-w-[460px] text-center text-[34px] font-[700] uppercase leading-[1] tracking-[2px] text-[#333] md:text-[50px]">
            The Tools of Prosperity
          </h2>
          <div className="grid grid-cols-1 gap-x-9 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {PROGRAM_AREAS.map((program) => (
              <div key={program.title} className="text-center">
                {program.icon ? (
                  <img
                    src={assetPath(`${IMAGES}/${program.icon}`)}
                    alt=""
                    className="mx-auto h-16 w-16 object-contain"
                    loading="lazy"
                  />
                ) : (
                  <Heart
                    aria-hidden="true"
                    className="mx-auto h-16 w-16 text-[#d8a064]"
                    strokeWidth={1.5}
                  />
                )}
                <h3 className="etp-label mt-8 text-[18px] font-[500] text-[#333]">
                  {program.title}
                </h3>
                <p className="mt-4 text-[16px] leading-[32px] text-[#555]">{program.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-[59px]">
            <div className="rounded-[10px] bg-gradient-to-b from-[#00a2eb] to-[#fff133] px-6 py-11 text-center text-[#222120] shadow-[0_60px_80px_-50px_rgba(0,0,0,0.35)]">
              <h3 className="text-[34px] font-[700] md:text-[40px]">Crayon Drive</h3>
              <p className="mt-4 text-[18px]">The Everything Project has begun a Crayon drive.</p>
              <Link
                href="/crayon-drive-photo-album"
                className={`${LABEL_LINK} mt-6 bg-[#40521f] text-white hover:bg-[#2f3d16]`}
              >
                View Album
              </Link>
            </div>
            <div id="video">
              <LiteYouTubeEmbed
                videoId="eNO83azoVyk"
                title="Christmas at JVA Orphanage"
                thumbnail={assetPath(`${IMAGES}/jva-christmas-video.jpg`)}
              />
              <h2 className="mt-3 text-center text-[18px] font-[700] text-[#333]">
                Christmas at JVA Orphanage
              </h2>
            </div>
          </div>
        </div>
        <SectionCurve shape="fall" color="#222120" />
      </section>

      {/* Contact */}
      <section
        id="message"
        className="relative isolate overflow-hidden bg-[#222120] pb-[60px] pt-[30px] text-white"
      >
        <img
          src={assetPath(`${IMAGES}/albums/minova/photo-01.jpg`)}
          alt=""
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#222120] from-20% to-black/45" />
        <div className="mx-auto max-w-[1112px] px-4 text-center">
          <div className="rounded-[10px] bg-[#0077b5] px-6 py-12">
            <h2 className="text-[36px] font-[700] md:text-[50px]">Send a Message</h2>
            <p className="mx-auto mt-4 max-w-xl text-[18px] leading-[32px]">
              Write to us with questions about our programs, a donation, or getting involved.
            </p>
            <a
              href={mailtoHref()}
              className={`${LABEL_LINK} mt-6 bg-white text-[#005f91] hover:bg-gray-100`}
            >
              Email Us
            </a>
          </div>
          <h2 className="mt-12 text-[36px] font-[700] md:text-[50px]">Join Our Email List</h2>
          <a
            href={mailtoHref('Please add me to your email list')}
            className={`${LABEL_LINK} mt-8 w-full max-w-[511px] bg-[#ffd800] text-[#222120] hover:bg-[#ffe75c]`}
          >
            Subscribe by email
          </a>
        </div>
      </section>
    </div>
  )
}

export default HomePage
