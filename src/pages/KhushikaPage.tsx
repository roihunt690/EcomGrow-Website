import { useState, useEffect, useRef } from 'react';
import {
  ArrowRight, CheckCircle2, Star, Droplets, Layers, Sun,
  FlaskConical, Leaf, ShieldCheck, Sparkles, ChevronRight, ChevronDown,
  BadgeCheck,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

interface IngredientTab {
  key: string;
  name: string;
  concentration: string;
  category: string;
  benefits: string[];
  mechanism: string;
  suitedFor: string;
  pairWith: string;
  icon: React.ReactNode;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const ROUTINE_STEPS = [
  {
    step: '01',
    phase: 'Purify',
    icon: Droplets,
    product: 'Barrier-Safe Gentle Cleanser',
    subtitle: 'Amino acid-based, pH 5.5',
    desc: 'A low-irritant, sulphate-free cleanser that dissolves impurities and excess sebum without compromising the skin\'s acid mantle. Formulated at physiological pH for optimal barrier integrity.',
    keyIngredients: ['Sodium Lauroyl Glutamate', 'Panthenol B5', 'Allantoin'],
    benefit: 'Removes 99.8% of surface impurities without stripping',
    rating: 4.9,
    reviews: 2840,
    tag: 'Foundation Step',
    color: '#E8F4F0',
    accent: '#3D8B72',
    image: 'https://images.pexels.com/photos/6621462/pexels-photo-6621462.jpeg?auto=compress&cs=tinysrgb&w=500',
  },
  {
    step: '02',
    phase: 'Treat',
    icon: Sparkles,
    product: '12% Vitamin C + Ferulic Serum',
    subtitle: 'L-Ascorbic acid, pH 3.0–3.5',
    desc: 'A stabilised, high-potency brightening serum combining L-Ascorbic Acid with Ferulic Acid for 8× antioxidant synergy. Targets uneven tone, hyperpigmentation and oxidative skin damage.',
    keyIngredients: ['L-Ascorbic Acid 12%', 'Ferulic Acid 0.5%', 'Vitamin E (Tocopherol)'],
    benefit: 'Clinically proven to reduce dark spots by up to 43% in 8 weeks',
    rating: 4.8,
    reviews: 3610,
    tag: 'Power Step',
    color: '#FDF3E4',
    accent: '#C8783A',
    image: 'https://images.pexels.com/photos/6621356/pexels-photo-6621356.jpeg?auto=compress&cs=tinysrgb&w=500',
  },
  {
    step: '03',
    phase: 'Shield',
    icon: Sun,
    product: 'Triple-Ceramide Barrier Cream SPF 30',
    subtitle: 'Ceramides NP, AP, EOP + Mineral Filter',
    desc: 'A biocompatible moisturiser that replenishes the three ceramides found naturally in the skin. Combines broad-spectrum UV protection with continuous 72-hour hydration from Hyaluronic Acid complex.',
    keyIngredients: ['Ceramide NP + AP + EOP', 'Hyaluronic Acid HA10', 'Zinc Oxide 10%'],
    benefit: 'Restores moisture barrier by 78% after first application',
    rating: 4.9,
    reviews: 4120,
    tag: 'Seal & Protect',
    color: '#EEF1F8',
    accent: '#3A5FA0',
    image: 'https://images.pexels.com/photos/3762452/pexels-photo-3762452.jpeg?auto=compress&cs=tinysrgb&w=500',
  },
];

const INGREDIENT_TABS: IngredientTab[] = [
  {
    key: 'niacinamide',
    name: 'Niacinamide',
    concentration: '10%',
    category: 'Vitamin B3 Derivative',
    icon: <FlaskConical size={16} />,
    benefits: [
      'Minimises the appearance of enlarged pores',
      'Regulates sebum production in oily skin types',
      'Inhibits melanin transfer to reduce post-inflammatory hyperpigmentation',
      'Strengthens the stratum corneum lipid barrier',
    ],
    mechanism: 'Acts as a precursor to NAD+ and NADP+, cofactors essential to 400+ enzymatic reactions including collagen synthesis and DNA repair. Inhibits melanosome transfer via the keratinocyte-melanocyte junction.',
    suitedFor: 'All skin types, especially oily, combination, and acne-prone skin',
    pairWith: 'Ceramides, Hyaluronic Acid, Zinc PCA',
  },
  {
    key: 'ha',
    name: 'Hyaluronic Acid',
    concentration: 'Multi-weight complex',
    category: 'Glycosaminoglycan Humectant',
    icon: <Droplets size={16} />,
    benefits: [
      'Binds up to 1,000× its weight in water at the skin surface',
      'Multi-molecular weight formula penetrates at different skin depths',
      'Temporarily plumps fine lines via volumetric hydration',
      'Compatible with all active ingredients',
    ],
    mechanism: 'High MW HA forms a moisture-retaining film at the surface. Low MW HA penetrates to the dermis to stimulate endogenous HA synthesis. Micro-HA (50kDa) reaches deeper dermal layers for volumetric lift.',
    suitedFor: 'All skin types, essential for dry, dehydrated, and mature skin',
    pairWith: 'Niacinamide, Peptides, Vitamin C, Ceramides',
  },
  {
    key: 'ceramides',
    name: 'Ceramides',
    concentration: 'NP + AP + EOP (1:2:1)',
    category: 'Skin-Identical Lipids',
    icon: <Layers size={16} />,
    benefits: [
      'Restores the skin\'s natural lipid barrier to dermatologist-measured levels',
      'Prevents transepidermal water loss (TEWL)',
      'Reduces sensitivity and reactivity in compromised skin',
      'Provides lasting protection against environmental aggressors',
    ],
    mechanism: 'Ceramides constitute 50% of the stratum corneum lipid matrix. This trio mimics the natural 1:2:1 ratio to interdigitate precisely within lamellar bodies, sealing the intercellular "mortar" between corneocytes.',
    suitedFor: 'Dry, sensitive, eczema-prone, mature, and barrier-compromised skin',
    pairWith: 'Hyaluronic Acid, Peptides, Cholesterol, Free Fatty Acids',
  },
  {
    key: 'retinal',
    name: 'Retinaldehyde',
    concentration: '0.05% – 0.1%',
    category: 'Vitamin A Aldehyde',
    icon: <Sparkles size={16} />,
    benefits: [
      'Converts to retinoic acid 11× faster than retinol',
      'Clinically shown to reduce wrinkle depth by up to 44% in 12 weeks',
      'Stimulates collagen I and III synthesis in the dermis',
      'Significantly less irritating than prescription tretinoin',
    ],
    mechanism: 'Retinaldehyde is one enzymatic step from active retinoic acid, unlike retinol which requires two. Binds directly to nuclear retinoic acid receptors (RARs) to upregulate genes governing cell turnover, collagen, and elastin production.',
    suitedFor: 'Mature, sun-damaged, dull, or acne-prone skin. Evening use only.',
    pairWith: 'Niacinamide (to buffer), Ceramides (to replenish), SPF (mandatory)',
  },
];

const PILLARS = [
  { icon: ShieldCheck, label: 'Dermatologist Tested', desc: 'Clinically validated on all skin types including sensitive and compromised barriers.' },
  { icon: Leaf, label: 'Cruelty-Free', desc: 'PETA certified. Never tested on animals at any stage of development or production.' },
  { icon: FlaskConical, label: 'Fragrance-Free', desc: 'Zero synthetic fragrance or masking agents. Formulated for reactive and sensitised skin.' },
  { icon: Layers, label: 'Biocompatible', desc: 'Skin-identical actives that mimic and support your natural skin biology.' },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star
            key={s}
            size={12}
            className={s <= Math.floor(rating) ? 'fill-amber-400 text-amber-400' : 'fill-stone-200 text-stone-200'}
          />
        ))}
      </div>
      <span className="text-xs text-stone-500 tabular-nums">{rating} ({count.toLocaleString()})</span>
    </div>
  );
}

function RoutineCard({ step, index }: { step: typeof ROUTINE_STEPS[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = step.icon;

  return (
    <article
      className="group relative bg-white rounded-2xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 flex flex-col"
      style={{ '--accent': step.accent } as React.CSSProperties}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ background: step.color }}>
        <img
          src={step.image}
          alt={step.product}
          loading={index === 0 ? 'eager' : 'lazy'}
          className="w-full h-52 object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="bg-white/95 backdrop-blur-sm text-xs font-semibold px-3 py-1 rounded-full text-stone-700 shadow-sm">
            {step.tag}
          </span>
        </div>
        <div
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-white"
          style={{ background: step.accent }}
        >
          <Icon size={15} />
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        {/* Step label */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-bold tracking-[0.2em] text-stone-400 uppercase">Step {step.step}</span>
          <span className="h-px flex-1 bg-stone-100" />
          <span
            className="text-[10px] font-bold tracking-[0.15em] uppercase px-2 py-0.5 rounded-full"
            style={{ color: step.accent, background: step.color }}
          >
            {step.phase}
          </span>
        </div>

        <h3 className="text-[#1A1A1A] font-semibold text-base mb-1 leading-tight" style={{ fontFamily: "'Georgia', serif" }}>
          {step.product}
        </h3>
        <p className="text-xs text-stone-400 font-mono mb-3">{step.subtitle}</p>

        <p className="text-stone-600 text-sm leading-relaxed mb-4 flex-1">{step.desc}</p>

        {/* Benefit callout */}
        <div
          className="rounded-xl p-3 mb-4 flex items-start gap-2"
          style={{ background: step.color }}
        >
          <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0" style={{ color: step.accent }} />
          <p className="text-xs font-medium leading-snug" style={{ color: step.accent }}>
            {step.benefit}
          </p>
        </div>

        {/* Key ingredients */}
        <div className="mb-4">
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full flex items-center justify-between text-xs font-semibold text-stone-500 uppercase tracking-widest hover:text-stone-700 transition-colors"
          >
            Key Actives
            <ChevronDown
              size={14}
              className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
            />
          </button>
          <div className={`overflow-hidden transition-all duration-300 ${expanded ? 'max-h-32 mt-2' : 'max-h-0'}`}>
            <ul className="space-y-1">
              {step.keyIngredients.map((ing) => (
                <li key={ing} className="flex items-center gap-2 text-xs text-stone-600">
                  <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: step.accent }} />
                  {ing}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <StarRating rating={step.rating} count={step.reviews} />
      </div>
    </article>
  );
}

function IngredientSpotlight() {
  const [active, setActive] = useState('niacinamide');
  const tab = INGREDIENT_TABS.find((t) => t.key === active)!;

  return (
    <section className="py-24 px-6" style={{ background: '#F7F5F2' }}>
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <span className="inline-block text-[10px] font-bold tracking-[0.3em] uppercase text-teal-600 bg-teal-50 border border-teal-100 px-3 py-1 rounded-full mb-4">
            Formulation Transparency
          </span>
          <h2
            className="text-3xl sm:text-4xl text-stone-900 mb-4"
            style={{ fontFamily: "'Georgia', serif", fontWeight: 400 }}
          >
            Ingredients You Can Trust
          </h2>
          <p className="text-stone-500 max-w-xl mx-auto text-sm leading-relaxed">
            Every active is chosen for clinical evidence, optimal concentration, and biological compatibility. No filler chemistry.
          </p>
        </header>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {INGREDIENT_TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                active === t.key
                  ? 'bg-stone-900 text-white border-stone-900 shadow-md'
                  : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400 hover:text-stone-800'
              }`}
            >
              {t.icon}
              {t.name}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left */}
            <div className="p-8 border-b lg:border-b-0 lg:border-r border-stone-100">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700">
                  {tab.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-stone-900" style={{ fontFamily: "'Georgia', serif" }}>
                    {tab.name}
                  </h3>
                  <p className="text-xs text-stone-400 font-mono">{tab.category}</p>
                </div>
                <span className="ml-auto bg-teal-50 text-teal-700 text-xs font-bold px-3 py-1 rounded-full border border-teal-100">
                  {tab.concentration}
                </span>
              </div>

              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-400 mb-3">Clinical Benefits</h4>
              <ul className="space-y-2.5 mb-6">
                {tab.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-stone-700">
                    <CheckCircle2 size={14} className="text-teal-500 mt-0.5 flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-stone-50 rounded-xl p-3">
                  <p className="text-[9px] font-bold tracking-widest uppercase text-stone-400 mb-1">Suited For</p>
                  <p className="text-xs text-stone-700 leading-snug">{tab.suitedFor}</p>
                </div>
                <div className="bg-stone-50 rounded-xl p-3">
                  <p className="text-[9px] font-bold tracking-widest uppercase text-stone-400 mb-1">Pairs With</p>
                  <p className="text-xs text-stone-700 leading-snug">{tab.pairWith}</p>
                </div>
              </div>
            </div>

            {/* Right – mechanism */}
            <div className="p-8 bg-stone-50/40">
              <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-400 mb-3">Mechanism of Action</h4>
              <p className="text-sm text-stone-600 leading-relaxed mb-8">{tab.mechanism}</p>

              <div className="border-t border-stone-100 pt-6">
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-stone-400 mb-3">
                  Found In Our Routine
                </p>
                <div className="flex flex-wrap gap-2">
                  {ROUTINE_STEPS.map((s) => (
                    <span
                      key={s.step}
                      className="text-xs px-3 py-1.5 rounded-full font-medium border"
                      style={{ background: s.color, color: s.accent, borderColor: `${s.accent}30` }}
                    >
                      Step {s.step} · {s.phase}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials Data ────────────────────────────────────────────────────────

interface Testimonial {
  id: number;
  name: string;
  initials: string;
  avatarBg: string;
  skinTags: string[];
  rating: number;
  timeAgo: string;
  product: string;
  headline: string;
  body: string;
  highlight: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Priya Sharma',
    initials: 'PS',
    avatarBg: '#D4A8A0',
    skinTags: ['Dry / Sensitive Skin'],
    rating: 5,
    timeAgo: '2 weeks ago',
    product: 'Triple-Ceramide Barrier Cream',
    headline: 'Finally healed my damaged barrier after years of over-exfoliating.',
    body: "I spent two years unknowingly destroying my moisture barrier with harsh acids. Within 10 days of using the Barrier Cream, the constant tightness and flaking completely stopped. My skin actually feels like it has a protective layer again — something I haven't experienced since my teens.",
    highlight: 'Barrier restored in 10 days',
  },
  {
    id: 2,
    name: 'Ananya Mehta',
    initials: 'AM',
    avatarBg: '#A8C4B0',
    skinTags: ['Combination / Acne-Prone', 'Post-Inflammatory Hyperpigmentation'],
    rating: 5,
    timeAgo: '1 month ago',
    product: '12% Vitamin C + Ferulic Serum',
    headline: 'My stubborn PIH faded more in 6 weeks than in 6 months of other serums.',
    body: "I've tried at least four Vitamin C serums in the past. Most oxidised within weeks and caused breakouts. This one is genuinely different — stable formula, no orange staining, and I can see my post-acne marks fading week by week. I pair it with the Gentle Cleanser every morning and the routine feels effortless.",
    highlight: 'PIH visibly reduced in 6 weeks',
  },
  {
    id: 3,
    name: 'Rohan Kapoor',
    initials: 'RK',
    avatarBg: '#B0B8D4',
    skinTags: ['Oily / Congested', 'Large Pores'],
    rating: 5,
    timeAgo: '3 weeks ago',
    product: 'Barrier-Safe Gentle Cleanser',
    headline: 'Changed how I understand cleansing entirely.',
    body: 'I used to think tighter = cleaner. This fragrance-free cleanser leaves zero squeaky feeling — just soft, balanced skin. My congestion has reduced noticeably and my moisturiser absorbs so much better now. The pH explanation on the packaging actually made me curious to learn more about skincare science.',
    highlight: 'Congestion reduced in 2 weeks',
  },
  {
    id: 4,
    name: 'Nisha Reddy',
    initials: 'NR',
    avatarBg: '#D4C8A0',
    skinTags: ['Mature Skin', 'Dryness / Fine Lines'],
    rating: 5,
    timeAgo: '5 weeks ago',
    product: 'Triple-Ceramide Barrier Cream SPF 30',
    headline: 'The only moisturiser my 54-year-old skin has responded to in years.',
    body: `At my age, most "hydrating" creams feel heavy or just sit on top of the skin. This one melts in like water and I wake up with genuinely plump skin. The SPF doesn't leave a white cast either, which I was worried about. I've recommended it to every woman in my book club.`,
    highlight: 'Deep overnight hydration at 54',
  },
  {
    id: 5,
    name: 'Kavya Iyer',
    initials: 'KI',
    avatarBg: '#C4B0D4',
    skinTags: ['Sensitive / Reactive', 'Rosacea-Prone'],
    rating: 5,
    timeAgo: '2 months ago',
    product: 'Full Routine (All 3 Steps)',
    headline: "The first skincare brand that hasn't triggered a flare-up.",
    body: `I have rosacea and I've been burned (literally) by "clean" brands before. The zero-fragrance formulation here is not just a marketing claim — I can feel the difference. No burning, no redness spikes, and my skin tone is more even than it's been in three years. The barrier cream is permanently in my routine.`,
    highlight: 'Zero irritation across 8 weeks',
  },
  {
    id: 6,
    name: 'Shreya Pillai',
    initials: 'SP',
    avatarBg: '#A8D4C4',
    skinTags: ['Normal / Combination', 'Dullness / Uneven Tone'],
    rating: 5,
    timeAgo: '6 weeks ago',
    product: '12% Vitamin C + Ferulic Serum',
    headline: `People keep asking if I've "done something" to my skin.`,
    body: "After 6 weeks on the Vitamin C serum, the glow is genuinely visible. Colleagues ask if I've been on holiday. My skin looks brighter under any lighting and the texture is smoother to the touch. I was sceptical of the price point but the efficacy speaks for itself — this is the real deal, not another fancy water.",
    highlight: 'Visible luminosity in 6 weeks',
  },
];

// ─── Testimonials Component ────────────────────────────────────────────────────

function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-24 px-6 overflow-hidden" style={{ background: '#F0EDE7' }}>
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <header className="text-center mb-14">
          <span className="inline-block text-[10px] font-bold tracking-[0.3em] uppercase text-amber-700 bg-amber-50 border border-amber-100 px-3 py-1 rounded-full mb-4">
            Community Reviews
          </span>
          <h2
            className="text-3xl sm:text-4xl text-stone-900 mb-3"
            style={{ fontFamily: "'Georgia', serif", fontWeight: 400 }}
          >
            Real Skin,{' '}
            <em style={{ fontStyle: 'italic', color: '#8C6E50' }}>Real Results.</em>
          </h2>
          <p className="text-stone-500 text-sm leading-relaxed max-w-md mx-auto">
            Trusted by over{' '}
            <span className="font-semibold text-stone-700">10,000+ radiant faces</span>{' '}
            across India. Every review is verified and unfiltered.
          </p>

          {/* Aggregate rating bar */}
          <div className="inline-flex items-center gap-3 mt-5 bg-white border border-stone-200 rounded-full px-5 py-2.5 shadow-sm">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={14} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-sm font-bold text-stone-800">4.9</span>
            <span className="text-stone-300 text-xs">|</span>
            <span className="text-xs text-stone-500">10,240 verified reviews</span>
          </div>
        </header>

        {/* ── Desktop masonry grid ── */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-5 items-start">
          {/* Column 1 */}
          <div className="flex flex-col gap-5">
            {[TESTIMONIALS[0], TESTIMONIALS[3]].map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
          {/* Column 2 — offset for masonry feel */}
          <div className="flex flex-col gap-5 lg:mt-8">
            {[TESTIMONIALS[1], TESTIMONIALS[4]].map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
          {/* Column 3 */}
          <div className="flex flex-col gap-5">
            {[TESTIMONIALS[2], TESTIMONIALS[5]].map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>

        {/* ── Mobile/tablet horizontal carousel ── */}
        <div className="lg:hidden -mx-6">
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto px-6 pb-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="snap-start flex-shrink-0 w-[82vw] sm:w-[55vw] max-w-sm">
                <TestimonialCard testimonial={t} />
              </div>
            ))}
          </div>
          {/* Scroll hint */}
          <p className="text-center text-[11px] text-stone-400 mt-2 tracking-wide">
            Swipe to read more &rarr;
          </p>
        </div>

      </div>
    </section>
  );
}

function TestimonialCard({ testimonial: t }: { testimonial: Testimonial }) {
  return (
    <article className="group bg-white rounded-2xl border border-stone-100 p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col gap-4">

      {/* Skin tags */}
      <div className="flex flex-wrap gap-1.5">
        {t.skinTags.map((tag) => (
          <span
            key={tag}
            className="text-[10px] font-semibold tracking-wide bg-stone-100 text-stone-600 px-2.5 py-1 rounded-full border border-stone-200"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Stars */}
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star
            key={s}
            size={13}
            className={s <= t.rating ? 'fill-amber-400 text-amber-400' : 'fill-stone-200 text-stone-200'}
          />
        ))}
      </div>

      {/* Highlight pill */}
      <div className="inline-flex items-center gap-1.5 self-start bg-teal-50 border border-teal-100 text-teal-700 text-[10px] font-bold tracking-wide uppercase px-3 py-1 rounded-full">
        <CheckCircle2 size={10} />
        {t.highlight}
      </div>

      {/* Content */}
      <div>
        <h3 className="text-sm font-semibold text-stone-900 leading-snug mb-2"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          "{t.headline}"
        </h3>
        <p className="text-sm text-stone-500 leading-relaxed">{t.body}</p>
      </div>

      {/* Product tag */}
      <div className="text-[10px] font-bold tracking-widest uppercase text-stone-400 border-t border-stone-100 pt-3">
        Used: <span className="text-stone-600">{t.product}</span>
      </div>

      {/* Reviewer row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
            style={{ background: t.avatarBg }}
          >
            {t.initials}
          </div>
          <div>
            <p className="text-xs font-semibold text-stone-800">{t.name}</p>
            <p className="text-[10px] text-stone-400">{t.timeAgo}</p>
          </div>
        </div>

        {/* Verified badge */}
        <div className="flex items-center gap-1 text-[10px] font-semibold text-teal-600">
          <BadgeCheck size={13} className="text-teal-500" />
          Verified Purchase
        </div>
      </div>
    </article>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export function KhushikaPage() {
  const [scrollPct, setScrollPct] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const h = heroRef.current?.offsetHeight || 1;
      setScrollPct(Math.min(window.scrollY / h, 1));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F5F2]">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-[92vh] flex items-center overflow-hidden"
        style={{
          background: 'linear-gradient(150deg, #EDE9E0 0%, #E4DDD2 45%, #D8CFC2 100%)',
        }}
      >
        {/* Parallax blobs */}
        <div
          className="absolute -top-40 right-0 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(200,169,110,0.18) 0%, transparent 68%)',
            transform: `translateY(${scrollPct * 60}px)`,
            transition: 'transform 0.1s linear',
          }}
        />
        <div
          className="absolute bottom-0 -left-20 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(61,139,114,0.12) 0%, transparent 70%)',
            transform: `translateY(${-scrollPct * 40}px)`,
            transition: 'transform 0.1s linear',
          }}
        />

        <div className="max-w-6xl mx-auto px-6 w-full py-20 relative z-10">
          <div className="grid lg:grid-cols-[1fr_420px] gap-16 items-center">
            {/* Copy */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 bg-white/70 backdrop-blur-sm border border-stone-200/60 rounded-full px-4 py-2 mb-8 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                <span className="text-[11px] font-semibold tracking-[0.2em] text-stone-600 uppercase">
                  Clinical Skincare · Evidence-Based · India
                </span>
              </div>

              <h1
                className="text-[2.8rem] sm:text-[3.8rem] lg:text-[4.6rem] text-stone-900 leading-[1.05] mb-6"
                style={{ fontFamily: "'Georgia', 'Times New Roman', serif", fontWeight: 400 }}
              >
                Science-Backed,<br />
                <em className="text-[#8C6E50]" style={{ fontStyle: 'italic' }}>Cultivated</em><br />
                for Radiance.
              </h1>

              <p className="text-stone-600 text-lg leading-[1.75] mb-8 max-w-lg font-light">
                Khushika is a dermatologist-co-developed skincare line built on one principle: skin should be treated with the same precision as medicine. Every formulation is evidence-driven, fragrance-free, and biocompatible.
              </p>

              {/* Pillar chips */}
              <div className="flex flex-wrap gap-2 mb-10">
                {['Fragrance-Free', 'Dermatologist Tested', 'Cruelty-Free', 'Biocompatible'].map((p) => (
                  <span
                    key={p}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase bg-white/80 border border-stone-200 text-stone-600 px-3 py-1.5 rounded-full"
                  >
                    <CheckCircle2 size={10} className="text-teal-500" />
                    {p}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#routine"
                  className="inline-flex items-center justify-center gap-2 bg-stone-900 text-white px-8 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-stone-700 active:scale-95 transition-all duration-200 shadow-lg shadow-stone-900/15"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('routine')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Explore the Routine
                  <ArrowRight size={15} />
                </a>
                <a
                  href="#quiz"
                  className="inline-flex items-center justify-center gap-2 bg-white/80 backdrop-blur-sm border border-stone-300 text-stone-700 px-8 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-white hover:border-stone-400 active:scale-95 transition-all duration-200"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Find Your Routine
                </a>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-8 mt-12 pt-10 border-t border-stone-300/50">
                {[
                  { num: '15,000+', sub: 'Active Users' },
                  { num: '97.4%', sub: 'Would Repurchase' },
                  { num: '12 Wks', sub: 'Avg. Visible Results' },
                ].map((s) => (
                  <div key={s.sub}>
                    <p className="text-2xl font-semibold text-stone-900 tabular-nums" style={{ fontFamily: "'Georgia', serif" }}>
                      {s.num}
                    </p>
                    <p className="text-[11px] text-stone-400 uppercase tracking-wide mt-0.5">{s.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero image card */}
            <div className="hidden lg:block relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=700"
                  alt="Khushika skincare ritual"
                  className="w-full h-[580px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent" />
              </div>

              {/* Float card */}
              <div className="absolute -bottom-6 -left-8 bg-white rounded-2xl shadow-xl p-4 border border-stone-100 w-52">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-lg bg-teal-50 flex items-center justify-center">
                    <ShieldCheck size={14} className="text-teal-600" />
                  </div>
                  <p className="text-xs font-semibold text-stone-800">Barrier-First Philosophy</p>
                </div>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Every product designed to reinforce, not disrupt, your natural skin barrier.
                </p>
              </div>

              {/* Float tag */}
              <div className="absolute -top-4 -right-4 bg-teal-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg tracking-widest uppercase">
                IFRA Certified
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PILLARS ──────────────────────────────────────────────────── */}
      <section className="py-16 bg-stone-900" aria-label="Brand pillars">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex flex-col items-start gap-3 p-5 rounded-2xl border border-white/8 bg-white/5 hover:bg-white/10 transition-colors duration-300">
                <div className="w-10 h-10 rounded-xl bg-teal-500/15 flex items-center justify-center">
                  <Icon size={18} className="text-teal-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white mb-1">{label}</p>
                  <p className="text-xs text-stone-400 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROUTINE GRID ─────────────────────────────────────────────── */}
      <section id="routine" className="py-24 px-6 bg-[#F7F5F2]">
        <div className="max-w-6xl mx-auto">
          <header className="text-center mb-14">
            <span className="inline-block text-[10px] font-bold tracking-[0.3em] uppercase text-teal-600 bg-teal-50 border border-teal-100 px-3 py-1 rounded-full mb-4">
              The Core Routine
            </span>
            <h2
              className="text-3xl sm:text-4xl text-stone-900 mb-4"
              style={{ fontFamily: "'Georgia', serif", fontWeight: 400 }}
            >
              Three Steps. Clinically Complete.
            </h2>
            <p className="text-stone-500 max-w-xl mx-auto text-sm leading-relaxed">
              A morning ritual engineered around skin physiology. No redundancy, no filler steps — each product serves a distinct, non-overlapping biological function.
            </p>
          </header>

          {/* Progress connector — desktop only */}
          <div className="hidden lg:flex items-center justify-center gap-0 mb-10" aria-hidden="true">
            {['Purify', 'Treat', 'Shield'].map((s, i) => (
              <div key={s} className="flex items-center">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-full bg-stone-900 text-white text-[11px] font-bold flex items-center justify-center">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <span className="text-[10px] tracking-widest uppercase text-stone-400">{s}</span>
                </div>
                {i < 2 && <div className="w-40 h-px bg-stone-300 mx-3 mt-[-14px]" />}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {ROUTINE_STEPS.map((step, i) => (
              <RoutineCard key={step.step} step={step} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── INGREDIENT SPOTLIGHT ──────────────────────────────────────── */}
      <IngredientSpotlight />

      {/* ── QUIZ TEASER ──────────────────────────────────────────────── */}
      <section id="quiz" className="py-24 px-6" style={{ background: '#1A1A1A' }}>
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block text-[10px] font-bold tracking-[0.3em] uppercase text-teal-400 bg-teal-400/10 border border-teal-400/20 px-3 py-1 rounded-full mb-6">
            Personalisation Engine
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl text-white mb-6 leading-[1.12]"
            style={{ fontFamily: "'Georgia', serif", fontWeight: 400 }}
          >
            Your Skin Is Unique.<br />
            <em style={{ fontStyle: 'italic', color: '#C8A96E' }}>Your Routine Should Be Too.</em>
          </h2>
          <p className="text-stone-400 text-base leading-relaxed mb-10 max-w-2xl mx-auto">
            Our dermatologist-designed skin quiz analyses your skin type, primary concerns, environmental stressors, and current routine to generate a personalised protocol — with precise active concentrations and application order.
          </p>

          {/* Quiz preview chips */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {[
              'Skin Type Analysis',
              'Concern Mapping',
              'Sensitivity Screening',
              'Active Tolerance Check',
              'Personalised Routine',
            ].map((item, i) => (
              <div key={item} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
                <span className="w-5 h-5 rounded-full bg-teal-500/20 text-teal-400 text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <span className="text-xs text-stone-300 font-medium">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center justify-center gap-2 bg-teal-500 text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-teal-400 active:scale-95 transition-all duration-200 shadow-lg shadow-teal-500/25">
              Take the Skin Quiz — Free
              <ChevronRight size={15} />
            </button>
            <button className="inline-flex items-center justify-center gap-2 bg-white/8 border border-white/15 text-white px-10 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-white/15 active:scale-95 transition-all duration-200">
              Speak to a Dermatologist
            </button>
          </div>

          <p className="text-xs text-stone-500 mt-6">
            Takes 3 minutes · No account required · Curated by certified dermatologists
          </p>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────── */}
      <TestimonialsSection />

      {/* ── SOCIAL PROOF ─────────────────────────────────────────────── */}
      <section className="py-16 px-6 bg-white border-t border-stone-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { metric: '4.9 / 5.0', label: 'Average Rating', sub: 'Across 10,000+ reviews' },
              { metric: '97%', label: 'Barrier Improvement', sub: 'Measured at 4 weeks' },
              { metric: '£0', label: 'Synthetic Fragrance', sub: 'Across all formulations' },
              { metric: '3rd Party', label: 'Lab Verified', sub: 'Every ingredient, every batch' },
            ].map((s) => (
              <div key={s.label} className="p-6 rounded-2xl bg-stone-50 border border-stone-100">
                <p
                  className="text-3xl font-semibold text-stone-900 mb-1"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  {s.metric}
                </p>
                <p className="text-sm font-semibold text-stone-700 mb-1">{s.label}</p>
                <p className="text-xs text-stone-400">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}