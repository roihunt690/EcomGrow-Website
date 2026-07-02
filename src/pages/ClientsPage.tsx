import { useState } from 'react';
import { SEOHead } from '../components/SEOHead';

type Category = 'All' | 'Food & Beverage' | 'Fashion' | 'Beauty' | 'Health & Wellness' | 'Jewellery' | 'Home Decor' | 'Others';

interface Client {
  name: string;
  category: Category[];
  logoImg?: string;
  logoText?: string;
  bgColor: string;
  textColor?: string;
}

const clients: Client[] = [
  {
    name: "Haldiram's",
    category: ['Food & Beverage'],
    logoImg: '/client-haldiram.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'UNIBIC',
    category: ['Food & Beverage'],
    logoImg: '/client-unibic.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Blue Tokai',
    category: ['Food & Beverage'],
    logoImg: '/client-blue-tokai.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Alpino',
    category: ['Food & Beverage'],
    logoImg: '/client-alpino.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Fitco',
    category: ['Food & Beverage'],
    logoImg: '/client-fitco.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Anju Modi',
    category: ['Fashion'],
    logoImg: '/client-anju-modi.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'ampm',
    category: ['Fashion'],
    logoImg: '/client-ampm.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Charu',
    category: ['Fashion'],
    logoImg: '/client-charu.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'The Dance Bible',
    category: ['Fashion'],
    logoImg: '/client-the-dance-bible.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Oye Happy',
    category: ['Fashion'],
    logoImg: '/client-oye-happy.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Karuna Khaitan',
    category: ['Fashion'],
    logoImg: '/client-karuna-khaitan.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Thela Gaadi',
    category: ['Fashion'],
    logoImg: '/client-thela-gadi.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Ciceroni',
    category: ['Fashion'],
    logoImg: '/client-ciceroni.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Symplico',
    category: ['Fashion'],
    logoImg: '/client-symplico.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Mumma',
    category: ['Fashion'],
    logoImg: '/client-mumma.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Kosataga',
    category: ['Fashion'],
    logoImg: '/client-kosataga.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Mouktika',
    category: ['Fashion'],
    logoImg: '/client-muktika.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'GoDS',
    category: ['Fashion'],
    logoImg: '/client-goods.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'MAIVY',
    category: ['Fashion'],
    logoImg: '/client-maivy.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Cocoberry',
    category: ['Food & Beverage'],
    logoImg: '/client-cocoberry.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'FitFeast',
    category: ['Food & Beverage'],
    logoImg: '/client-fitfeast.webp',
    bgColor: '#0D1B2A',
  },
  {
    name: 'St.Botanica',
    category: ['Beauty'],
    logoImg: '/client-st-botanica.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Lotus Organics+',
    category: ['Beauty'],
    logoImg: '/client-lotus-organics.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Satliva',
    category: ['Beauty'],
    logoImg: '/client-satliva.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: "Banjara's",
    category: ['Beauty'],
    logoImg: '/client-banjara.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Sanfe',
    category: ['Beauty'],
    logoImg: '/client-sanfe.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Lotus Herbals',
    category: ['Beauty'],
    logoImg: '/client-lotus-herbals.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Plush',
    category: ['Beauty'],
    logoImg: '/BeFunky-design-49.png',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Oriental Botanics',
    category: ['Beauty'],
    logoImg: '/BeFunky-design-37-3.png',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Ikkai',
    category: ['Beauty'],
    logoImg: '/client-ikai.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Blue Nectar',
    category: ['Beauty'],
    logoImg: '/client-blue-nectar.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Tiny Mighty',
    category: ['Beauty'],
    logoImg: '/client-tiny-mighty.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'The Skin Story',
    category: ['Beauty'],
    logoImg: '/client-the-skin-story.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'The Beard Story',
    category: ['Beauty'],
    logoImg: '/client-the-beard-story.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Silver Dollar',
    category: ['Beauty'],
    logoImg: '/client-silver-dollar.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Sonnet Wellness',
    category: ['Beauty'],
    logoImg: '/client-sonnet-wellness.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Pilgrim',
    category: ['Beauty'],
    logoImg: '/client-pilgrims.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Detoxie',
    category: ['Beauty'],
    logoImg: '/client-detoxie.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Seer Secrets',
    category: ['Beauty'],
    logoImg: '/client-seer-secrets.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Mom & World',
    category: ['Beauty'],
    logoImg: '/client-mom-and-world.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'The Glow Rituals',
    category: ['Beauty'],
    logoImg: '/client-the-glow-rituals.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Maharishi Ayurveda',
    category: ['Health & Wellness'],
    logoImg: '/client-maharishi-ayurveda.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Laurik',
    category: ['Health & Wellness'],
    logoImg: '/BeFunky-design-38-150x150 copy copy copy.png',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Strive',
    category: ['Health & Wellness'],
    logoImg: '/BeFunky-design-39-150x150 copy copy copy.png',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Neuherbs',
    category: ['Health & Wellness'],
    logoImg: '/BeFunky-design-40-150x150 copy copy copy.png',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Zenvista',
    category: ['Health & Wellness'],
    logoImg: '/BeFunky-design-41-150x150 copy copy copy.png',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Vedapure Naturals',
    category: ['Health & Wellness'],
    logoImg: '/client-vedapure-naturals.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Praakritik',
    category: ['Health & Wellness'],
    logoImg: '/client-prakartik.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'MuscleXP',
    category: ['Health & Wellness'],
    logoImg: '/client-musce-xp-client.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Floristaa',
    category: ['Jewellery'],
    logoImg: '/client-floristaa.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Art Karat',
    category: ['Jewellery'],
    logoImg: '/BeFunky-design-38-1-150x150.png',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Modigold',
    category: ['Jewellery'],
    logoImg: '/modigold.png',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Kapoor Lamp Shades',
    category: ['Home Decor'],
    logoImg: '/client-kapoor-lamp-shades.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'FabUs',
    category: ['Home Decor'],
    logoImg: '/client-fabus.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Gulmohar Lane',
    category: ['Home Decor'],
    logoImg: '/client-gulmohar-lane.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'BBH Homes',
    category: ['Home Decor'],
    logoImg: '/client-bbh-homes.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Address Home',
    category: ['Home Decor'],
    logoImg: '/BeFunky-design-38-2-150x150 copy.png',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Soothing Crystals',
    category: ['Home Decor'],
    logoImg: '/client-soothing-crystals.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'Bharat Grandeur Homes',
    category: ['Others'],
    logoImg: '/client-bharat-grandeur-homes.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'GoHigh',
    category: ['Others'],
    logoImg: '/client-go-high.webp',
    bgColor: '#FFFFFF',
  },
  {
    name: 'SoundSkins',
    category: ['Others'],
    logoImg: '/client-sounds-skin.webp',
    bgColor: '#FFFFFF',
  },
];

const categories: Category[] = [
  'All',
  'Food & Beverage',
  'Fashion',
  'Beauty',
  'Health & Wellness',
  'Jewellery',
  'Home Decor',
  'Others',
];

function ClientLogo({ client }: { client: Client }) {
  return (
    <div className="group relative flex items-center justify-center p-6 rounded-2xl border border-gray-100 bg-white hover:border-gray-300 hover:shadow-xl transition-all duration-300 cursor-default min-h-[140px]">
      {client.logoImg ? (
        <img
          src={client.logoImg}
          alt={client.name}
          className="max-h-20 max-w-full object-contain transition-all duration-300 group-hover:scale-110"
          style={{ background: client.bgColor !== '#FFFFFF' ? client.bgColor : 'transparent' }}
        />
      ) : (
        <div
          className="flex items-center justify-center w-full h-20 rounded-xl px-4 transition-all duration-300 group-hover:scale-110"
          style={{
            background: client.bgColor,
            boxShadow: client.bgColor === '#FFFFFF' ? '0 2px 12px rgba(0,0,0,0.08)' : '0 4px 16px rgba(0,0,0,0.2)',
          }}
        >
          <span
            className="font-black leading-none text-center select-none"
            style={{
              color: client.textColor,
              fontSize: client.name === 'UNIBIC' ? '28px' : client.name === 'Blue Tokai' ? '14px' : '18px',
              letterSpacing: client.name === 'Blue Tokai' ? '0.12em' : '0.01em',
              fontFamily: client.name === 'UNIBIC' ? 'Impact, sans-serif' : 'inherit',
            }}
          >
            {client.logoText}
          </span>
        </div>
      )}

      <div className="absolute bottom-3 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none">
        <span className="text-xs font-semibold text-gray-500 bg-white/95 px-2.5 py-0.5 rounded-full border border-gray-100 shadow-sm">
          {client.name}
        </span>
      </div>
    </div>
  );
}

export function ClientsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filtered = activeCategory === 'All'
    ? clients
    : clients.filter(c => c.category.includes(activeCategory));

  return (
    <>
      <SEOHead
        title="Our Clients – Brands We've Grown | EcomGrow"
        description="Explore the brands EcomGrow has partnered with across Food & Beverage, Fashion, Beauty, Jewellery, Home Decor, and more. Trusted by India's leading D2C brands."
        canonical="https://ecomgrow.in/clients"
      />

      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="pt-16 pb-10 px-4 sm:px-6 text-center bg-gradient-to-b from-[#F7FAFF] to-white">
          <div className="max-w-3xl mx-auto">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0B6FFF] bg-[#0B6FFF]/8 px-3 py-1.5 rounded-full mb-4 border border-[#0B6FFF]/20">
              Trusted Partners
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B1F33] mb-4 leading-tight">
              Brands We've Grown
            </h1>
            <p className="text-lg text-[#3D5A73] max-w-xl mx-auto leading-relaxed">
              From emerging D2C labels to household names — here are some of the brands that trust EcomGrow to drive their marketplace growth.
            </p>
          </div>
        </section>

        {/* Category Tabs */}
        <section className="sticky top-[73px] z-30 bg-white border-b border-gray-100 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-1 overflow-x-auto py-3" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative flex-shrink-0 px-4 py-2 text-sm font-semibold rounded-full border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B6FFF] ${
                    activeCategory === cat
                      ? 'bg-[#0B1F33] text-white border-[#0B1F33] shadow-sm'
                      : 'bg-white text-[#3D5A73] border-gray-200 hover:border-[#0B1F33]/40 hover:text-[#0B1F33]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Logo Grid */}
        <section className="py-14 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            {filtered.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-[#8CA9C0] text-lg font-medium">No clients in this category yet.</p>
                <p className="text-[#8CA9C0] text-sm mt-1">Check back soon!</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {filtered.map((client) => (
                  <ClientLogo key={client.name} client={client} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA Strip */}
        <section className="bg-[#F7FAFF] border-t border-[#E6ECF2] py-14 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F33] mb-3">
              Want to be our next success story?
            </h2>
            <p className="text-[#3D5A73] mb-7 text-base max-w-lg mx-auto">
              Book a free strategy call and find out how EcomGrow can accelerate your marketplace growth.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0B6FFF] text-white font-bold text-sm rounded-xl shadow-md hover:bg-[#0957D0] transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            >
              Book a Free Strategy Call
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
