import type { Metadata } from "next";
import Link from "next/link";
import ServiceHero from "@/components/ServiceHero";
import TrustBar from "@/components/TrustBar";
import ProcessSteps from "@/components/ProcessSteps";
import FAQAccordion from "@/components/FAQAccordion";
import FlooringQuickForm from "@/components/FlooringQuickForm";
import { BookOnlineButton } from "@/components/BookingLink";
import ServiceCityLinksStrip from "@/components/ServiceCityLinksStrip";
import JsonLd from "@/components/JsonLd";
import DesignConcepts from "@/components/DesignConcepts";
import { CS } from "@/lib/constants";
import { CALLBACK_PROMISE_SHORT, MISSED_CALL_LINE } from "@/lib/callback-promise";
import { BUSINESS_REF, businessEntity } from "@/lib/business-schema";
import { getBusinessHours, hoursSchema } from "@/lib/omm-hours";

export const metadata: Metadata = {
  // Built around the Yucaipa showroom (2026-11-29, Greg) so "flooring
  // contractor yucaipa" lands here instead of on the homepage. Showroom
  // facts are only the ones already on the site: the address and "see
  // flooring and remodeling materials in person". No typed-in hours.
  title: {
    absolute:
      "Yucaipa Flooring Showroom & Installation | Construction Station",
  },
  description:
    "See flooring and remodeling materials in person at our showroom, 33145 Yucaipa Blvd, Yucaipa. Hardwood, LVP, laminate, carpet and tile installed. Free estimates. CSLB #1108879.",
  alternates: {
    canonical: "/services/flooring-installation-yucaipa-ca",
  },
};

// AI-generated renderings (Ideogram): shown only under DesignConcepts, never as built work.
const CONCEPTS = [
  { src: "https://ihvgrybmtngekmfjpxnz.supabase.co/storage/v1/object/public/user-assets/business-1/Service%20Images/v3/flooring-v3.jpg", alt: "AI-generated rendering of luxury vinyl plank flooring in an open living room (design concept)" },
];

const STEPS = [
  {
    number: "01",
    title: "Free In-Home Estimate",
    description:
      "We measure your space, review your lifestyle needs, and recommend the best flooring products for your budget.",
  },
  {
    number: "02",
    title: "Material Selection",
    description:
      "Choose from hundreds of hardwood, LVP, laminate, carpet, and tile samples — we bring options to you.",
  },
  {
    number: "03",
    title: "Subfloor Preparation",
    description:
      "We remove old flooring, level the subfloor, and install any required moisture barriers before a single plank is laid.",
  },
  {
    number: "04",
    title: "Expert Installation",
    description:
      "Installed to manufacturer spec — no shortcuts, no excuses. Installed by professional installers we've worked with for years, under our license (CSLB #1108879).",
  },
  {
    number: "05",
    title: "Trim, Transitions & Walkthrough",
    description:
      "Baseboards, thresholds, and transitions finished to perfection. Final walkthrough before invoice.",
  },
];

const FAQS = [
  {
    q: "Which is better — laminate or LVP (luxury vinyl plank)?",
    a: "There's no single winner — the right choice depends on the room and how you live. Both are premium options, and laminate has made a real comeback. Laminate tends to win on scratch resistance: its hard wear surface (measured by AC rating) stands up to daily abuse better than most LVP. It also resists dents well thanks to its dense core, dampens sound nicely, and often reads more like real wood. LVP's strength is water — its synthetic core is fully waterproof, making it the safer pick for full bathrooms, laundry rooms, and any space that sees standing water. We help you match the material to each room rather than forcing one product everywhere.",
  },
  {
    q: "What is an AC rating on laminate flooring?",
    a: "AC stands for Abrasion Class — it measures how well a laminate's surface resists wear, scratches, and scuffing, on a scale from AC1 to AC5. For most homes, AC3 handles entryways, hallways, and busy family spaces with ease; AC4 and AC5 step up into light commercial and heavy-traffic use. All of the laminate we carry is rated at least AC4, so even our entry-level option is built for any residential use and moderate commercial traffic.",
  },
  {
    q: "Is laminate flooring really waterproof now?",
    a: "Modern premium laminates have come a long way — many are now water-resistant or waterproof at the surface and can handle spills that would have ruined older laminate. Be realistic, though: most waterproof laminates protect against water for a limited window, not an indefinite flood. For rooms where standing water is a genuine risk, we'll usually steer you toward LVP. For kitchens, living areas, and bedrooms, today's waterproof laminate is an excellent, durable choice.",
  },
  {
    q: "Does LVP scratch easily?",
    a: "Quality LVP holds up well to everyday wear and has a protective wear layer, but here's the honest tradeoff: because vinyl is a softer material, dragged furniture or sharp objects can scratch or gouge it more visibly than laminate. Some premium LVP carries strong scratch ratings and performs very well. If scratch resistance is your top priority — big dogs, kids, heavy traffic — laminate often has the edge. If waterproofing matters more, LVP is worth the tradeoff.",
  },
  {
    q: "How do I judge the quality of LVP?",
    a: "LVP doesn't use the AC scale — instead, look at its wear layer, measured in mils (thousandths of an inch). That clear top layer protects against scratches, dents, and stains. As a rough guide: 6-12 mil suits low-traffic rooms like bedrooms; 12-20 mil is the sweet spot for busy spaces like kitchens, living rooms, and hallways with kids and pets; and 20-30 mil is built for heavy commercial-grade traffic. Don't confuse the wear layer with overall plank thickness — thickness affects feel and how well it hides subfloor imperfections, but the wear layer determines durability.",
  },
  {
    q: "How long does new flooring last?",
    a: "With proper installation and normal care, both quality laminate and LVP typically last 15-20+ years. The bigger factors are installation quality and matching the right product to the room — which is where working with an experienced flooring team pays off.",
  },
  {
    q: "What about tile and hardwood?",
    a: "Tile and hardwood largely come down to personal preference and the look you're after. Tile is exceptionally durable — it can last virtually a lifetime — and is a great choice in bathrooms and kitchens where water is a bigger concern. Hardwood brings warmth and timeless character. Between these and laminate/LVP, it comes down to your style, the room, and how you live. We'll walk you through the options.",
  },
  {
    q: "What is subfloor prep, and will my project need it?",
    a: "Honestly, we often can't know the full scope of subfloor work until the existing floor comes up — that's the nature of remodeling. What we can tell you: both laminate and LVP need a level subfloor to install correctly and last. If we're installing over concrete, we put down a moisture barrier first (we do this on every concrete install). For most homes there's at least some subfloor prep involved, so we advise budgeting an extra 10% for potential subfloor repairs. Often it's not needed — but planning for it means no surprises if it is.",
  },
  {
    q: "What flooring is best for kitchens and bathrooms?",
    a: "For kitchens, we recommend luxury vinyl plank (LVP) or large-format porcelain tile. LVP is 100% waterproof, comfortable underfoot, and installs quickly — ideal for full kitchen floors. Porcelain tile is unmatched for durability and design flexibility, especially around the dishwasher, sink, and range where water exposure is highest. For bathrooms, porcelain tile is our standard recommendation: slip-resistant floor tile, waterproof wall tile in the shower, and LVP as an option for dry areas outside the shower zone. Avoid solid hardwood in kitchens or bathrooms — engineered hardwood can work in kitchens with diligent spill management, but we generally steer clients toward LVP or tile in any room with meaningful water exposure.",
  },
  {
    q: "How do I maintain luxury vinyl plank flooring?",
    a: "LVP is among the easiest floors to maintain. Daily: sweep or use a microfiber mop to remove dirt and grit — abrasive particles are the primary cause of surface wear. Weekly: damp mop with a pH-neutral floor cleaner. Avoid steam mops (heat can warp the core), ammonia-based cleaners, and bleach. Protect from scratches by using felt pads on all furniture legs and lift (don't drag) heavy items. For UV protection, use blinds or UV-blocking window film in west-facing rooms — sustained direct sunlight can fade and expand LVP over time. Gouges in the wear layer cannot be repaired; the damaged plank must be replaced, which is why we recommend keeping a few boxes of leftover planks after installation. With proper care, quality LVP lasts 15–25 years.",
  },
];

const localBusinessSchema = {
  "@context": "https://schema.org",
  ...businessEntity(),
  areaServed: [
    "Yucaipa, CA",
    "Redlands, CA",
    "Beaumont, CA",
    "Loma Linda, CA",
    "Banning, CA",
    "San Bernardino, CA",
    "Riverside, CA",
    "Inland Empire, CA",
  ],
  priceRange: "$$",
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "license",
    name: `California Contractors State License Board (CSLB) ${CS.license}`,
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Flooring Installation",
  name: "Flooring Installation Yucaipa CA",
  provider: BUSINESS_REF,
  areaServed: { "@type": "Place", name: "Inland Empire, California" },
  description:
    "Full-service flooring installation — hardwood, LVP, laminate, carpet, and tile. Includes subfloor prep, old flooring removal, and trim installation.",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Flooring Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Hardwood Flooring Installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Luxury Vinyl Plank (LVP) Installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Laminate Flooring Installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Carpet Installation" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tile Flooring Installation" } },
    ],
  },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description: "Free in-home flooring estimate",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a as string },
  })),
};

export default async function FlooringInstallationPage() {
  const hours = await getBusinessHours();
  return (
    <>
      <JsonLd data={{ ...localBusinessSchema, ...hoursSchema(hours) }} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />

      {/* 1. Hero */}
      <ServiceHero
        eyebrow="Service · Flooring"
        title="Flooring Installation in Yucaipa CA"
        italicWord="Yucaipa CA"
        subtitle="Hardwood, luxury vinyl plank, laminate, carpet, and tile — installed right the first time by professional installers we've worked with for years, under our license (CSLB #1108879). Serving the Inland Empire since 2008."
      />

      {/* 2. Trust bar */}
      <TrustBar />

      {/* 3. Overview */}
      <article className="bg-white py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-12 gap-6 mb-10 items-start">
            <div className="col-span-12 md:col-span-3">
              <div className="text-gold text-xs tracking-[0.3em] uppercase">
                Overview
              </div>
              <div className="hidden md:block w-12 h-px bg-gold mt-3" />
            </div>
            <div className="col-span-12 md:col-span-9 prose prose-lg max-w-none">
              <p className="text-navy/85 text-lg leading-[1.7] mb-6">
                The right flooring transforms a house. The wrong installation
                ruins it. Construction Station has been installing floors across
                Yucaipa and the Inland Empire since 2008 — and we treat every
                square foot with the same care we bring to a full kitchen
                remodel.
              </p>
              <p className="text-navy/75 leading-[1.8] mb-5">
                We&rsquo;re a full-service flooring contractor, not a big-box
                install crew. That means we handle everything: removing your
                existing floors, diagnosing and repairing the subfloor,
                installing your chosen material, and finishing with trim,
                baseboards, and transitions that look like they were always
                there. One call, one contract, one warranty.
              </p>

              <h2 className="font-display text-navy text-3xl mt-10 mb-4">
                Visit Our Yucaipa Showroom
              </h2>
              <p className="text-navy/75 leading-[1.8] mb-5">
                See flooring and remodeling materials in person at our
                showroom,{" "}
                <strong className="text-navy">
                  33145 Yucaipa Blvd, Yucaipa, CA 92399
                </strong>
                . Prefer to choose at home? We bring samples to you, from
                hundreds of hardwood, LVP, laminate, carpet, and tile options.
                The showroom carries Shaw and Mohawk carpet and hard-surface
                flooring, plus other lines, and our main tile suppliers are
                Daltile and Arizona Tile, along with other brands.
                Founded in 2008 as Carpet Station; now Construction Station
                Flooring and Design. Our flooring side still operates as
                Carpet Station. Hours and directions are on our{" "}
                <Link
                  href="/contact"
                  className="text-gold-dark underline decoration-gold/50 hover:text-navy transition-colors"
                >
                  contact page
                </Link>
                .
              </p>

              <h2 className="font-display text-navy text-3xl mt-10 mb-4">
                Flooring Types We Install
              </h2>

              <h3 className="font-display text-navy text-xl mt-6 mb-2">
                Hardwood Flooring
              </h3>
              <p className="text-navy/75 leading-[1.8] mb-4">
                Nothing matches the warmth and character of real wood. We
                install both{" "}
                <strong className="text-navy">solid hardwood</strong> and{" "}
                <strong className="text-navy">engineered hardwood</strong>{" "}
                throughout Yucaipa, Redlands, and the surrounding Inland Empire.
                Engineered hardwood is often the smarter choice for Southern
                California homes — its cross-ply construction handles the
                region&rsquo;s dry climate and temperature swings better than
                solid hardwood, with the same authentic wood surface you can
                sand and refinish over time. Species options include oak, maple,
                hickory, walnut, and more. We also offer{" "}
                <strong className="text-navy">sand-and-finish services</strong>{" "}
                to restore existing hardwood floors to like-new condition.
              </p>

              <h3 className="font-display text-navy text-xl mt-6 mb-2">
                Luxury Vinyl Plank (LVP)
              </h3>
              <p className="text-navy/75 leading-[1.8] mb-4">
                LVP has become the top flooring choice for Inland Empire
                homeowners — and with good reason. It&rsquo;s{" "}
                <strong className="text-navy">100% waterproof</strong>,
                scratch-resistant, and available in hundreds of realistic wood
                and stone looks. LVP installs over most existing subfloors
                without glue or nails, which means faster installation and
                easier future replacement. It&rsquo;s pet-friendly,
                kid-friendly, and stands up to the high foot traffic and UV
                exposure of Southern California living.
              </p>

              <h3 className="font-display text-navy text-xl mt-6 mb-2">
                Laminate Flooring
              </h3>
              <p className="text-navy/75 leading-[1.8] mb-4">
                Laminate delivers a hardwood look at a lower price point.
                Modern laminate products feature{" "}
                <strong className="text-navy">
                  textured embossed-in-register surfaces
                </strong>{" "}
                that closely mimic real wood grain, with AC4 or AC5 wear
                ratings that hold up in high-traffic living rooms, hallways,
                and home offices. We install water-resistant laminate that
                handles the occasional spill, though it&rsquo;s best avoided
                in full wet areas like bathrooms.
              </p>

              <h3 className="font-display text-navy text-xl mt-6 mb-2">
                Carpet
              </h3>
              <p className="text-navy/75 leading-[1.8] mb-4">
                Carpet remains the preferred choice for bedrooms, media rooms,
                and bonus rooms where comfort and acoustic performance
                matter most. We install{" "}
                <strong className="text-navy">
                  stain-resistant nylon and polyester carpets
                </strong>{" "}
                in plush, Berber, frieze, and pattern styles. Our installers
                power-stretch every installation — no wrinkles, no bubbles,
                no callbacks. Paired with a quality pad, carpet adds years of
                warmth and comfort underfoot.
              </p>

              <h3 className="font-display text-navy text-xl mt-6 mb-2">
                Tile Flooring (Porcelain, Ceramic &amp; Natural Stone)
              </h3>
              <p className="text-navy/75 leading-[1.8] mb-5">
                For kitchens, bathrooms, entryways, and outdoor-to-indoor
                transitions, tile is unmatched in durability and design
                flexibility. We install{" "}
                <strong className="text-navy">
                  large-format porcelain tile
                </strong>{" "}
                (up to 24&times;48&rdquo;), classic ceramic, subway tile, and
                natural stone including travertine, slate, and marble. Our
                tile installers are trained in both{" "}
                <strong className="text-navy">
                  rectified and non-rectified settings
                </strong>
                , pattern layouts (herringbone, basketweave, Versailles), and
                the precision leveling systems required for large-format
                installations without lippage.
              </p>

              <h2 className="font-display text-navy text-3xl mt-10 mb-4">
                Why Choose Construction Station for Flooring?
              </h2>
              <p className="text-navy/75 leading-[1.8] mb-4">
                Licensed under CSLB{" "}
                <strong className="text-navy">#1108879</strong> and carrying
                full liability and workers&rsquo; comp insurance, Construction
                Station brings the same licensed accountability to your flooring
                project that we bring to a full home remodel.
              </p>
              <p className="text-navy/75 leading-[1.8] mb-4">
                Our installers are professionals we&rsquo;ve worked with for
                years, working under our license (CSLB #1108879). They&rsquo;re
                the same installers who floor our kitchen and bathroom
                remodels, which means we
                know how to work around cabinetry, plumbing stub-outs,
                transitions between rooms, and other real-world challenges that
                trip up single-trade flooring shops.
              </p>
              <p className="text-navy/75 leading-[1.8] mb-4">
                We serve Yucaipa, Redlands, Beaumont, Loma Linda, Banning,
                Calimesa, San Bernardino, Riverside, Rancho Cucamonga, Ontario,
                and surrounding Inland Empire communities. All projects start
                with a{" "}
                <strong className="text-navy">free in-home estimate</strong> —
                no obligation, no sales pressure, just an honest assessment and
                written price within 5 business days.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Photo Gallery */}
      <DesignConcepts title="Flooring design ideas" images={CONCEPTS} />

      {/* 4. Process */}
      <ProcessSteps steps={STEPS} />

      {/* 5. Project Gallery */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-10 h-px bg-gold" />
              <span className="text-gold text-xs uppercase tracking-[0.4em]">
                Our Work
              </span>
              <span className="w-10 h-px bg-gold" />
            </div>
            <h2 className="font-display text-navy text-4xl md:text-5xl lg:text-6xl leading-[1]">
              Recent flooring{" "}
              <span className="italic text-gold">projects</span>.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                type: "Luxury Vinyl Plank",
                location: "Yucaipa, CA",
                year: "2025",
                sqft: "1,400 sq ft",
                detail:
                  "Whole-home LVP re-floor replacing 25-year-old carpet and tile. Herringbone entry transition, custom stair nosings.",
              },
              {
                type: "Engineered Hardwood",
                location: "Redlands, CA",
                year: "2024",
                sqft: "900 sq ft",
                detail:
                  "Wide-plank European oak in main living areas. Sand-and-finish matched to existing hardwood in bedrooms.",
              },
              {
                type: "Large-Format Porcelain Tile",
                location: "Loma Linda, CA",
                year: "2024",
                sqft: "600 sq ft",
                detail:
                  "24×48\" rectified porcelain in kitchen and great room. Level-5 subfloor prep, minimal-grout-joint installation.",
              },
            ].map((p) => (
              <div
                key={p.location}
                className="bg-cream border border-navy/10 p-8 hover:border-gold transition-colors"
              >
                <div className="text-gold text-xs tracking-[0.3em] uppercase mb-2">
                  {p.type}
                </div>
                <div className="font-display text-navy text-2xl mb-1">
                  {p.location}
                </div>
                <div className="text-navy/50 text-sm mb-4">
                  {p.year} · {p.sqft}
                </div>
                <p className="text-navy/70 text-sm leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <FAQAccordion faqs={FAQS} />

      {/* 7. Online booking */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-5 lg:px-10">
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-10 h-px bg-gold" />
              <span className="text-gold text-xs uppercase tracking-[0.4em]">
                Free Consultation
              </span>
              <span className="w-10 h-px bg-gold" />
            </div>
            <h2 className="font-display text-navy text-4xl md:text-5xl leading-[1] mb-4">
              Ready to talk?{" "}
              <span className="italic text-gold">Pick a time.</span>
            </h2>
            <p className="text-navy/65 max-w-lg mx-auto text-sm leading-relaxed">
              Book a free in-home flooring consultation directly on our calendar.
              We&rsquo;ll measure your space, bring samples, and follow up with a
              written estimate within 5 business days.
            </p>
          </div>
          <BookOnlineButton project="flooring" />
        </div>
      </section>

      {/* 8. Call CTA */}
      <section className="bg-navy texture-navy text-white py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-5 lg:px-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-10 h-px bg-gold" />
            <span className="text-gold text-xs uppercase tracking-[0.4em]">
              Ready Now?
            </span>
            <span className="w-10 h-px bg-gold" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl leading-[1] mb-4">
            Call us directly.
          </h2>
          <p className="text-white/65 mb-8 text-sm leading-relaxed">
            Speak with a flooring specialist. {MISSED_CALL_LINE} Licensed CSLB
            #1108879.
          </p>
          <a
            href={CS.phoneHref}
            className="inline-flex items-center gap-3 bg-gold text-navy font-body font-semibold px-10 py-5 text-xl hover:bg-yellow-400 transition-colors tracking-wide"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {CS.phone}
          </a>
        </div>
      </section>

      {/* 9. Free estimate form */}
      <section className="bg-cream py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-px bg-gold" />
                <span className="text-gold text-xs uppercase tracking-[0.4em]">
                  Free Estimate
                </span>
              </div>
              <h2 className="font-display text-navy text-4xl md:text-5xl leading-[1.05] mb-5">
                Prefer us to{" "}
                <span className="italic text-gold">call you?</span>
              </h2>
              <p className="text-navy/70 leading-relaxed mb-6">
                Leave your name and number — {CALLBACK_PROMISE_SHORT} No
                obligation, no high-pressure sales call; a team member follows
                up during business hours.
              </p>
              <div className="space-y-3 text-sm text-navy/70">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 bg-gold/20 border border-gold flex items-center justify-center text-gold text-xs font-bold shrink-0">
                    ✓
                  </span>
                  A call within 2 minutes (8 AM–9 PM)
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 bg-gold/20 border border-gold flex items-center justify-center text-gold text-xs font-bold shrink-0">
                    ✓
                  </span>
                  Free in-home measurement included
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 bg-gold/20 border border-gold flex items-center justify-center text-gold text-xs font-bold shrink-0">
                    ✓
                  </span>
                  Written estimate within 5 business days
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 bg-gold/20 border border-gold flex items-center justify-center text-gold text-xs font-bold shrink-0">
                    ✓
                  </span>
                  Licensed CSLB #1108879 · No obligation, ever
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <FlooringQuickForm />
            </div>
          </div>
        </div>
      </section>

      <ServiceCityLinksStrip serviceKey="flooring" />
    </>
  );
}
