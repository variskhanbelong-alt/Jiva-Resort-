import { useState } from 'react';
import { X } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { PageHeader } from '../components/PageHeader';
import { ResilientImage } from '../components/ResilientImage';
import { RESORT_INFO } from '../data/resort';
import { ROOM_CATEGORIES } from '../data/rooms';
import { SOHRA_ATTRACTIONS } from '../data/attractions';

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'Resort & Dining' | 'Rooms & Suites' | 'Sohra Nature';
  imgClassName?: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'resort-aerial',
    src: RESORT_INFO.heroImage,
    alt: 'Aerial twilight view of Jiva Resort Cherrapunjee illuminated against the Sohra hills',
    caption: 'Jiva Resort Cherrapunjee — Aerial twilight view in Sohra',
    category: 'Resort & Dining',
  },
  {
    id: 'resort-gazebo-mist',
    src: RESORT_INFO.panoramaImage,
    alt: 'Misty Sohra valley ridges behind Jiva Resort cottages and thatched lookout gazebo',
    caption: 'Hillside cottages, thatched gazebo & misty Sohra canyon views',
    category: 'Resort & Dining',
  },
  {
    id: 'resort-jiva-grill',
    src: RESORT_INFO.diningImage,
    alt: 'Jiva Grill thatched-roof dining pavilion and outdoor stone terrace',
    caption: 'Jiva Grill — Restaurant pavilion & stone terrace',
    category: 'Resort & Dining',
  },
  {
    id: 'resort-courtyard-bridge',
    src: RESORT_INFO.groundsImage,
    alt: 'Manicured lawn, white arched footbridge, and evening lights at Jiva Resort Cherrapunjee',
    caption: 'Evening courtyard garden, arched footbridge & reflecting pool',
    category: 'Resort & Dining',
  },
  {
    id: 'resort-sunlit-terrace',
    src: RESORT_INFO.experienceImage,
    alt: 'Sunny thatched pavilion and cliffside outdoor seating overlooking Sohra hills',
    caption: 'Thatched viewpoint pavilion & outdoor terrace seating',
    category: 'Resort & Dining',
  },
  {
    id: 'resort-gateway',
    src: RESORT_INFO.gatewayImage,
    alt: 'Main stone entrance gate and Jiva Resort signboard at Saitsohpen, Sohra',
    caption: 'Main resort gateway & arrival driveway',
    category: 'Resort & Dining',
  },
  {
    id: 'resort-reception',
    src: RESORT_INFO.receptionImage,
    alt: 'Main arrival porch, timber canopy, and landscaped flowerbeds at Jiva Resort',
    caption: 'Reception building & flower-lined arrival courtyard',
    category: 'Resort & Dining',
  },
  {
    id: 'resort-walkway',
    src: RESORT_INFO.walkwayImage,
    alt: 'Flagstone walkway past the Help Desk leading to the valley-view gazebo',
    caption: 'Stone garden walkway from reception to the lookout gazebo',
    category: 'Resort & Dining',
  },
  {
    id: 'resort-waterfall',
    src: RESORT_INFO.waterfallImage,
    alt: 'Stone rock-wall cascading garden waterfall inside Jiva Resort Cherrapunjee',
    caption: 'Landscaped stone-wall garden waterfall',
    category: 'Resort & Dining',
  },
  {
    id: 'resort-duck-pond',
    src: RESORT_INFO.pondImage,
    alt: 'White picket-fenced duck pond and miniature garden cottage at Jiva Resort',
    caption: 'Family-friendly garden duck pond & miniature cottage',
    category: 'Resort & Dining',
  },
  {
    id: 'resort-twilight-cottages',
    src: RESORT_INFO.twilightCottagesImage,
    alt: 'Blue-hour garden pathway and illuminated hillside cottage wing',
    caption: 'Blue-hour cottage wing & illuminated stone garden path',
    category: 'Resort & Dining',
  },
  {
    id: 'resort-buddha-garden',
    src: RESORT_INFO.buddhaGardenImage,
    alt: 'Golden Buddha garden sculpture surrounded by mossy boulders and blooms',
    caption: 'Tranquil Buddha garden & thatched cottage backdrop',
    category: 'Resort & Dining',
  },
  {
    id: 'resort-wishing-well',
    src: RESORT_INFO.wishingWellImage,
    alt: 'Lit stone wishing-well gazebo at twilight in the resort garden',
    caption: 'Illuminated wishing-well pavilion at dusk',
    category: 'Resort & Dining',
    imgClassName: 'object-[center_62%]',
  },
  ...ROOM_CATEGORIES.map((room) => ({
    id: `room-${room.id}`,
    src: room.images[0].src,
    alt: room.images[0].alt,
    caption: `${room.name} — ${room.tariffDisplay} ${room.taxLabel}`,
    category: 'Rooms & Suites' as const,
  })),
  {
    id: 'room-wood-panel',
    src: '/assets/aistudio/IMG_612e389a-9d80-40db-8b03-589fbf83f3e0_d6fc722b.webp',
    alt: 'Wood-panelled bedroom interior with celebratory towel arrangement at Jiva Resort',
    caption: 'Wood-panelled guest bedroom & celebration setup',
    category: 'Rooms & Suites',
  },
  {
    id: 'room-valley-window',
    src: '/assets/aistudio/IMG_95e43724-9db3-4dd3-8a62-22d662c402af_92dc37e2.jpg',
    alt: 'Spacious valley-facing bedroom with panoramic hill window and sitting corner',
    caption: 'Valley-view guest room with panoramic hillside window',
    category: 'Rooms & Suites',
  },
  {
    id: 'room-evening-suite',
    src: '/assets/aistudio/IMG_ebc1fa76-4ee2-4051-89b8-e480ba9e046a_1bfabf8b.jpg',
    alt: 'Evening-lit panoramic suite interior with floor-to-ceiling Sohra mountain views',
    caption: 'Panoramic hill-view suite at dusk',
    category: 'Rooms & Suites',
  },
  {
    id: 'room-daylight-suite',
    src: '/assets/aistudio/IMG_448a9b5c-afe3-4d66-bc01-c3d61b75f978_3a578ca9.jpg',
    alt: 'Daylight interior of the panoramic cove-lit suite overlooking Sohra hills',
    caption: 'Daylight panoramic suite & valley seating corner',
    category: 'Rooms & Suites',
  },
  ...SOHRA_ATTRACTIONS.slice(0, 6).map((a) => ({
    id: `attr-${a.id}`,
    src: a.image,
    alt: a.imageAlt,
    caption: `${a.name} — Sohra landmark visual guide`,
    category: 'Sohra Nature' as const,
  })),
];

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <>
      <PageSEO
        title="Photo Gallery | Jiva Resort Cherrapunjee, Sohra"
        description="Explore real photographs of Jiva Resort Cherrapunjee — hillside cottages, Jiva Grill dining pavilion, manicured gardens, rooms & suites, and Sohra waterfalls."
        keywords="Jiva Resort Cherrapunjee photos, Sohra resort gallery, Cherrapunjee rooms photos"
      />

      <PageHeader
        kicker="Visual Showcase"
        title="Gallery of Resort Grounds, Rooms &amp; Sohra Landscapes"
        subtitle="Explore photographs of Jiva Resort Cherrapunjee’s hillside property, Jiva Grill dining terrace, landscaped gardens, rooms &amp; suites, and surrounding Sohra landmarks."
        breadcrumbLabel="Gallery"
      />

      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl" role="group" aria-label="Filter gallery">
            {['All', 'Resort & Dining', 'Rooms & Suites', 'Sohra Nature'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[40px] px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group text-left bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-md transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <ResilientImage
                    src={item.src}
                    alt={item.alt}
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                      item.imgClassName || 'object-center'
                    }`}
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-medium text-slate-500">{item.category}</p>
                  <p className="text-sm font-semibold text-slate-900 mt-1">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.caption}
        >
          <div className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl">
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-slate-900/80 text-white hover:bg-slate-900"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="aspect-[16/10] bg-slate-900">
              <ResilientImage
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-4 sm:p-5 bg-white border-t border-slate-200">
              <p className="text-xs text-slate-500">{lightboxItem.category}</p>
              <p className="text-base font-semibold text-slate-900 mt-0.5">
                {lightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
