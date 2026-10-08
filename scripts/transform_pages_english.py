#!/usr/bin/env python3
"""
Transform all 9 Shopify Static Pages into International English Quiet Luxury.
- Translates HTML bodies into elegant English craftsmanship prose
- Updates page titles and handles (with 301 redirects)
- Sets global:title_tag and global:description_tag SEO metafields
"""

import sys
import json
import time
import subprocess
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
STORE = 'euzdfv-ur.myshopify.com'

PAGES_DATA = [
    {
        "id": "gid://shopify/Page/126280728630",
        "title": "Contact Us",
        "handle": "contact-us",
        "seo_title": "Reven Leather Contact Us - Global Customer Care & Atelier",
        "seo_desc": "Get in touch with Reven Leather. Inquire about orders, worldwide shipping, 1-year warranty claims, and bespoke corporate leathercraft orders.",
        "body": """<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Customer Care &amp; Workshop</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">We Are Here to Assist You</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Whether you have questions about our full-grain leather, need styling recommendations, require assistance with international orders, or wish to commission custom corporate gifting, our concierge team is at your disposal.
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-8 not-prose">
    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-2xl hover:border-[#C29B4A] transition-colors">
      <div class="w-10 h-10 rounded-lg bg-[#C29B4A]/10 text-[#8F4820] flex items-center justify-center font-serif font-bold text-lg mb-4">01</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900 mb-1">Customer Care</h3>
      <p class="text-xs text-neutral-500 mb-3">Orders, Shipping &amp; Warranty Support</p>
      <p class="text-sm text-neutral-700 leading-relaxed mb-3">
        Monday – Saturday: 08:00 – 17:00 (GMT+7)<br>
        Sunday &amp; Public Holidays: Closed
      </p>
      <a href="mailto:support@revenleather.com" class="inline-flex items-center text-xs font-semibold text-[#8F4820] hover:text-[#C29B4A] transition-colors">
        support@revenleather.com &rarr;
      </a>
    </div>

    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-2xl hover:border-[#C29B4A] transition-colors">
      <div class="w-10 h-10 rounded-lg bg-[#C29B4A]/10 text-[#8F4820] flex items-center justify-center font-serif font-bold text-lg mb-4">02</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900 mb-1">B2B &amp; Corporate</h3>
      <p class="text-xs text-neutral-500 mb-3">Custom Laser Monogramming &amp; Volume Orders</p>
      <p class="text-sm text-neutral-700 leading-relaxed mb-3">
        Dedicated account manager for enterprise merchandise, bulk gifting, and bespoke leather design.
      </p>
      <a href="mailto:b2b@revenleather.com" class="inline-flex items-center text-xs font-semibold text-[#8F4820] hover:text-[#C29B4A] transition-colors">
        b2b@revenleather.com &rarr;
      </a>
    </div>

    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-2xl hover:border-[#C29B4A] transition-colors">
      <div class="w-10 h-10 rounded-lg bg-[#C29B4A]/10 text-[#8F4820] flex items-center justify-center font-serif font-bold text-lg mb-4">03</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900 mb-1">Our Workshop Atelier</h3>
      <p class="text-xs text-neutral-500 mb-3">CV Reven Kreatif Industri</p>
      <p class="text-sm text-neutral-700 leading-relaxed mb-3">
        Jl. Karangrejo No. 88, Bululawang<br>
        Malang Regency, East Java 65171<br>
        Indonesia
      </p>
      <span class="text-xs text-neutral-500">Visits by appointment only</span>
    </div>
  </div>

  <div class="p-6 sm:p-8 border border-neutral-200 bg-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 not-prose shadow-xs">
    <div class="space-y-1.5 text-center sm:text-left">
      <h3 class="font-serif text-xl font-normal text-neutral-900">Need Immediate Assistance?</h3>
      <p class="text-xs text-neutral-600 max-w-lg leading-relaxed">
        Connect directly with our workshop concierge via WhatsApp for live order updates, tracking inquiries, or styling advice.
      </p>
    </div>
    <a href="https://wa.me/6285852289466?text=Hello%20Reven%20Leather%20Concierge,%20I%20need%20assistance%20with%20my%20order" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-[#8F4820] hover:bg-[#783915] text-white rounded-full text-xs font-medium tracking-wider uppercase transition-colors shrink-0 shadow-sm">
      <span>Chat with Concierge</span>
    </a>
  </div>
</div>"""
    },
    {
        "id": "gid://shopify/Page/126298751030",
        "title": "About Us",
        "handle": "about-us",
        "seo_title": "Reven Leather About Us - Heritage Full-Grain Leathercraft",
        "seo_desc": "Discover Reven Leather. Born from generational leathercrafters, dedicated to handcrafted 100% full-grain cowhide goods built to endure for life.",
        "body": """<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Philosophy &amp; Dedication</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">Authentic Leathercraft from East Java</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Amid an industry saturated with disposable synthetic goods, Reven Leather was founded on a steadfast conviction: the discerning gentleman deserves daily carry instruments that honor their material, endure relentless use, and mature gracefully over time.
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-8 not-prose">
    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-xl hover:border-[#C29B4A] transition-colors">
      <div class="w-10 h-10 rounded-lg bg-[#C29B4A]/10 text-[#8F4820] flex items-center justify-center font-serif font-bold text-lg mb-4">01</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900 mb-2">100% Genuine Full-Grain</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Zero imitation, PU, or bonded PVC. We exclusively select premium full-grain cowhides in Crazy Horse, Pull-Up, and Nappa tannages from premier Indonesian tanneries.
      </p>
    </div>

    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-xl hover:border-[#C29B4A] transition-colors">
      <div class="w-10 h-10 rounded-lg bg-[#C29B4A]/10 text-[#8F4820] flex items-center justify-center font-serif font-bold text-lg mb-4">02</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900 mb-2">Artisan Village Heritage</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Handcrafted by generational master artisans in Bululawang, East Java. Our workshop empowers local craftsmen with dignified, ethical, and thriving employment.
      </p>
    </div>

    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-xl hover:border-[#C29B4A] transition-colors">
      <div class="w-10 h-10 rounded-lg bg-[#C29B4A]/10 text-[#8F4820] flex items-center justify-center font-serif font-bold text-lg mb-4">03</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900 mb-2">Natural Patina Evolution</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Guided by the ethos <em>"More Than Leather, It's Character"</em>. Our leather absorbs natural oils through daily handling, developing a lustrous, one-of-a-kind vintage patina.
      </p>
    </div>
  </div>

  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-neutral-900 text-white rounded-2xl text-center not-prose my-10">
    <div class="p-3 border-r border-neutral-800 last:border-0">
      <div class="font-serif text-3xl font-bold text-[#C29B4A]">2014</div>
      <div class="text-xs text-neutral-400 mt-1 uppercase tracking-wider">Established</div>
    </div>
    <div class="p-3 border-r border-neutral-800 last:border-0">
      <div class="font-serif text-3xl font-bold text-[#C29B4A]">100%</div>
      <div class="text-xs text-neutral-400 mt-1 uppercase tracking-wider">Full-Grain Cowhide</div>
    </div>
    <div class="p-3 border-r border-neutral-800 last:border-0">
      <div class="font-serif text-3xl font-bold text-[#C29B4A]">1 Year</div>
      <div class="text-xs text-neutral-400 mt-1 uppercase tracking-wider">Craft Guarantee</div>
    </div>
    <div class="p-3">
      <div class="font-serif text-3xl font-bold text-[#C29B4A]">Global</div>
      <div class="text-xs text-neutral-400 mt-1 uppercase tracking-wider">Worldwide Shipping</div>
    </div>
  </div>

  <div class="space-y-4">
    <h3 class="font-serif text-2xl font-normal text-neutral-900">Uncompromising Standards of Durability</h3>
    <p class="text-neutral-700 leading-relaxed">
      For us, every bag, clutch, and wallet is a vital instrument of modern life. Structural longevity is paramount: bonded nylon thread coated in wax to resist fraying, Japanese YKK brass zippers with rust-proof alloys, and hand-burnished edges finished with natural organic beeswax.
    </p>
    <p class="text-neutral-700 leading-relaxed">
      Now operating under <strong>CV Reven Kreatif Industri</strong>, we continue our mission to deliver honest Indonesian craftsmanship to discerning clients across the globe.
    </p>
  </div>
</div>"""
    },
    {
        "id": "gid://shopify/Page/126298783798",
        "title": "Our Heritage",
        "handle": "our-heritage",
        "seo_title": "Reven Leather Our Heritage - The Story Behind The Craft",
        "seo_desc": "Read the authentic journey of Reven Leather since 2014. Empowering master Indonesian leather artisans to bring honest full-grain goods worldwide.",
        "body": """<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Our Story</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">From Humble Beginnings to Global Craftsmanship</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      A journey of perseverance: connecting centuries of traditional village leathercraft with the modern international world.
    </p>
  </div>

  <div class="border-l-4 border-[#C29B4A] pl-6 py-2 my-8 not-prose bg-neutral-50 rounded-r-xl">
    <p class="font-serif text-lg md:text-xl text-neutral-900 italic leading-relaxed">
      "We did not begin in a grand factory. We began with a weathered motorcycle carrying packages one by one to courier depots late at night, with a heartfelt promise to our village artisans that their work was valuable and cherished."
    </p>
    <div class="mt-3 text-xs uppercase tracking-wider text-neutral-500 font-medium">
      — Galih Tri Pamungkas, Founder of Reven Leather
    </div>
  </div>

  <div class="space-y-6 not-prose my-10">
    <h3 class="font-serif text-2xl font-normal text-neutral-900">Milestones of Our Craft</h3>
    <div class="space-y-4">
      <div class="flex gap-4 p-5 bg-white border border-neutral-200 rounded-xl">
        <div class="text-[#C29B4A] font-serif font-bold text-xl shrink-0 w-16">2014</div>
        <div>
          <h4 class="font-semibold text-neutral-900 mb-1">A Promise to Village Artisans</h4>
          <p class="text-sm text-neutral-600">Seeing generational leatherworkers in Bululawang struggling with sporadic demand, 20-year-old student Galih and co-founder Fajar borrowed wallet samples, photographed them on natural wood terraces, and promoted them online to secure steady orders.</p>
        </div>
      </div>

      <div class="flex gap-4 p-5 bg-white border border-neutral-200 rounded-xl">
        <div class="text-[#C29B4A] font-serif font-bold text-xl shrink-0 w-16">2016</div>
        <div>
          <h4 class="font-semibold text-neutral-900 mb-1">Sustainable Artisan Guild</h4>
          <p class="text-sm text-neutral-600">As orders expanded rapidly, craftsmen who had left the village for urban manual labor returned home to Bululawang, earning dignified wages while mastering advanced bench leatherwork.</p>
        </div>
      </div>

      <div class="flex gap-4 p-5 bg-white border border-neutral-200 rounded-xl">
        <div class="text-[#C29B4A] font-serif font-bold text-xl shrink-0 w-16">2019</div>
        <div>
          <h4 class="font-semibold text-neutral-900 mb-1">Incorporation &amp; Dedicated Atelier</h4>
          <p class="text-sm text-neutral-600">Formally established CV Reven Kreatif Industri, constructing a dedicated artisan workshop in Karangrejo Bululawang with dedicated leather cutting, skiving, stitching, and quality control lines.</p>
        </div>
      </div>

      <div class="flex gap-4 p-5 bg-white border border-neutral-200 rounded-xl">
        <div class="text-[#C29B4A] font-serif font-bold text-xl shrink-0 w-16">Today</div>
        <div>
          <h4 class="font-semibold text-neutral-900 mb-1">Global Quiet Luxury</h4>
          <p class="text-sm text-neutral-600">Having delighted over 100,000 patrons across Southeast Asia, Reven Leather now ships worldwide, delivering genuine full-grain leather goods directly from our East Java workshop to international collectors.</p>
        </div>
      </div>
    </div>
  </div>
</div>"""
    },
    {
        "id": "gid://shopify/Page/126298816566",
        "title": "Material & Craftsmanship",
        "handle": "materials-craftsmanship",
        "seo_title": "Reven Leather Materials & Craftsmanship - Full Grain Leather",
        "seo_desc": "Explore the artisan materials behind Reven Leather: 100% full-grain cowhide, Japanese YKK hardware, and hand-waxed bonded nylon stitching.",
        "body": """<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Craftsmanship</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">Why 100% Full-Grain Cowhide?</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Authentic cowhide is an organic, living medium. Each hide bears an unrepeatable signature of natural grain and fiber density that can never be imitated by synthetic alternatives.
    </p>
  </div>

  <div class="space-y-6 not-prose my-10">
    <h3 class="font-serif text-2xl font-normal text-neutral-900">Our 3 Signature Leather Tannages</h3>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="p-6 bg-neutral-50 border border-neutral-200 rounded-xl space-y-3">
        <div class="text-[#8F4820] font-serif font-bold text-lg">01. Crazy Horse Leather</div>
        <div class="text-xs uppercase tracking-wider text-neutral-500 font-mono">Infused Wax Cowhide</div>
        <p class="text-sm text-neutral-600 leading-relaxed">
          Infused with hot natural oils and waxes into the outer grain. Scratches effortlessly buff out with body heat from your thumb, evolving a rugged vintage patina over years of use.
        </p>
      </div>

      <div class="p-6 bg-neutral-50 border border-neutral-200 rounded-xl space-y-3">
        <div class="text-[#8F4820] font-serif font-bold text-lg">02. Oil Pull-Up Cowhide</div>
        <div class="text-xs uppercase tracking-wider text-neutral-500 font-mono">Supple Two-Tone Leather</div>
        <p class="text-sm text-neutral-600 leading-relaxed">
          Saturated with rich natural oils that migrate when flexed or pulled, revealing exquisite two-tone color depth and a remarkably supple, buttery handfeel.
        </p>
      </div>

      <div class="p-6 bg-neutral-50 border border-neutral-200 rounded-xl space-y-3">
        <div class="text-[#8F4820] font-serif font-bold text-lg">03. Silky Nappa Leather</div>
        <div class="text-xs uppercase tracking-wider text-neutral-500 font-mono">Full-Grain Dress Calfskin</div>
        <p class="text-sm text-neutral-600 leading-relaxed">
          Refined, smooth, and lightweight with a natural matte sheen. Selected for executive briefcases, sleek cardholders, and bespoke woven leather accessories.
        </p>
      </div>
    </div>
  </div>

  <div class="space-y-4">
    <h3 class="font-serif text-2xl font-normal text-neutral-900">Engineered Components &amp; Hardware</h3>
    <p class="text-neutral-700 leading-relaxed">
      A leather bag is only as strong as its weakest seam or zipper. We exclusively fit genuine Japanese <strong>YKK metal zippers</strong> with custom heavy-duty pulls, high-tensile <strong>bonded nylon threads</strong> that will never rot or snap, and solid zinc-alloy hardware cast to endure tens of thousands of actuations.
    </p>
  </div>
</div>"""
    },
    {
        "id": "gid://shopify/Page/126299504694",
        "title": "Leather Care Guide",
        "handle": "leather-care",
        "seo_title": "Reven Leather Care Guide - Maintaining Full-Grain Patina",
        "seo_desc": "Learn how to clean, condition, and protect full-grain leather bags and wallets. Master the art of developing a rich patina with Reven Leather.",
        "body": """<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Artisan Care Guide</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">Nurturing Authentic Full-Grain Leather</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Real leather breathes, adapts to your touch, and matures alongside you. With modest regular care, your Reven Leather piece will outlast decades of travel and everyday use.
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-8 not-prose">
    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-2xl hover:border-[#C29B4A] transition-colors">
      <div class="inline-block px-2.5 py-1 rounded-full bg-[#C29B4A]/10 text-[#8F4820] text-xs font-mono font-semibold mb-3">01. Crazy Horse</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900 mb-2">Handling Surface Marks</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Light surface scuffs on Crazy Horse leather are a natural feature of its wax layer. Simply rub the marked area with the warmth of your thumb or a dry microfiber cloth. The heat redistributes the wax and softens the tone.
      </p>
    </div>

    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-2xl hover:border-[#C29B4A] transition-colors">
      <div class="inline-block px-2.5 py-1 rounded-full bg-[#C29B4A]/10 text-[#8F4820] text-xs font-mono font-semibold mb-3">02. Routine Conditioning</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900 mb-2">Rehydrating the Fibers</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Every 3 to 6 months, apply a pea-sized amount of organic beeswax leather balm or conditioning cream using a clean cotton cloth in circular motions. Allow it to absorb for 20 minutes, then buff lightly for a supple sheen.
      </p>
    </div>

    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-2xl hover:border-[#C29B4A] transition-colors">
      <div class="inline-block px-2.5 py-1 rounded-full bg-[#C29B4A]/10 text-[#8F4820] text-xs font-mono font-semibold mb-3">03. Storage &amp; Moisture</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900 mb-2">Air Circulation</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Never store leather in airtight plastic bags. Keep your piece in its breathable cotton dustbag in a well-ventilated space. If exposed to rain, blot gently with a dry towel and let dry naturally away from radiators or direct sun.
      </p>
    </div>
  </div>
</div>"""
    },
    {
        "id": "gid://shopify/Page/126299537462",
        "title": "Frequently Asked Questions",
        "handle": "faq",
        "seo_title": "Reven Leather FAQ - Shipping Orders Warranty & Customization",
        "seo_desc": "Find quick answers regarding international shipping, USD payment methods, full-grain leather warranty, and custom laser engraving at Reven Leather.",
        "body": """<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Help Center</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">Frequently Asked Questions</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Everything you need to know about our full-grain leather, worldwide delivery, secure payments, warranty coverage, and custom engraving services.
    </p>
  </div>

  <div class="space-y-4 not-prose">
    <div class="border border-neutral-200 rounded-2xl p-6 bg-white space-y-2 hover:border-[#C29B4A] transition-colors shadow-xs">
      <span class="text-[11px] font-mono font-semibold uppercase text-[#8F4820] tracking-wider">01. Materials &amp; Authenticity</span>
      <h3 class="font-serif text-lg font-normal text-neutral-900">Are all Reven Leather goods made from 100% genuine cowhide?</h3>
      <p class="text-sm text-neutral-600 leading-relaxed pt-1">
        Yes, unconditionally. We exclusively craft from natural full-grain cowhide hides without synthetic PVC, PU, or imitation fillers. We back this with our 10x money-back authenticity guarantee.
      </p>
    </div>

    <div class="border border-neutral-200 rounded-2xl p-6 bg-white space-y-2 hover:border-[#C29B4A] transition-colors shadow-xs">
      <span class="text-[11px] font-mono font-semibold uppercase text-[#8F4820] tracking-wider">02. Worldwide Shipping</span>
      <h3 class="font-serif text-lg font-normal text-neutral-900">How long does international shipping take, and what does it cost?</h3>
      <p class="text-sm text-neutral-600 leading-relaxed pt-1">
        We offer Standard Tracked International Shipping for a flat $9.99 USD (Free on all orders over $85 USD), delivering in 7–14 business days. Express Delivery via DHL/FedEx arrives in 3–5 business days for $24.99 USD. Full tracking numbers are provided upon dispatch.
      </p>
    </div>

    <div class="border border-neutral-200 rounded-2xl p-6 bg-white space-y-2 hover:border-[#C29B4A] transition-colors shadow-xs">
      <span class="text-[11px] font-mono font-semibold uppercase text-[#8F4820] tracking-wider">03. Currencies &amp; Payment</span>
      <h3 class="font-serif text-lg font-normal text-neutral-900">Which payment methods and currencies are supported?</h3>
      <p class="text-sm text-neutral-600 leading-relaxed pt-1">
        Our store base currency is USD ($), with automatic local currency display via Shopify Markets (GBP, EUR, AUD, CAD, SGD, and more). We accept all major Credit/Debit Cards (Visa, Mastercard, Amex), Apple Pay, and Google Pay with bank-grade SSL encryption.
      </p>
    </div>

    <div class="border border-neutral-200 rounded-2xl p-6 bg-white space-y-2 hover:border-[#C29B4A] transition-colors shadow-xs">
      <span class="text-[11px] font-mono font-semibold uppercase text-[#8F4820] tracking-wider">04. Warranty &amp; Claims</span>
      <h3 class="font-serif text-lg font-normal text-neutral-900">How do I claim a repair under the 1-year warranty?</h3>
      <p class="text-sm text-neutral-600 leading-relaxed pt-1">
        Simply contact our concierge team at support@revenleather.com or via WhatsApp with your order number and photos of the affected component. Our workshop will resolve your claim with free repair or replacement within 24 hours.
      </p>
    </div>

    <div class="border border-neutral-200 rounded-2xl p-6 bg-white space-y-2 hover:border-[#C29B4A] transition-colors shadow-xs">
      <span class="text-[11px] font-mono font-semibold uppercase text-[#8F4820] tracking-wider">05. Custom Laser Monogramming</span>
      <h3 class="font-serif text-lg font-normal text-neutral-900">Can I personalize my leather piece with my initials or name?</h3>
      <p class="text-sm text-neutral-600 leading-relaxed pt-1">
        Yes! Select the laser engraving option on product pages or visit our Bespoke Personalization service. We etch your chosen initials or text with micron precision into the grain for a timeless custom gift.
      </p>
    </div>
  </div>
</div>"""
    },
    {
        "id": "gid://shopify/Page/126299570230",
        "title": "Bespoke & Corporate Inquiries",
        "handle": "bespoke-corporate",
        "seo_title": "Reven Leather Bespoke Orders - Laser Monogram & Corporate",
        "seo_desc": "Discover personalized laser engraving and bespoke corporate leather merchandise by Reven Leather. Handcrafted full-grain gifts built to impress.",
        "body": """<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Exclusivity &amp; Personalization</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">Precision Laser Monogramming &amp; Corporate Gifting</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Impart an unforgettable personal signature on genuine full-grain leather. Whether commissioned for an intimate heirloom gift or a luxury corporate partnership, our atelier delivers excellence from East Java.
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-8 my-8 not-prose">
    <div class="border border-neutral-200 p-7 bg-neutral-50 rounded-2xl space-y-4 hover:border-[#C29B4A] transition-colors">
      <div class="inline-block px-3 py-1 rounded-full bg-[#C29B4A]/10 text-[#8F4820] text-xs font-mono font-semibold">Individual Service</div>
      <h3 class="font-serif text-2xl font-normal text-neutral-900">Personal Laser Engraving</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Personalize your wallet, clutch, bag, or cardholder with full names, initials, commemorative dates, or meaningful quotes.
      </p>
      <ul class="text-xs text-neutral-600 space-y-2 pt-2 border-t border-neutral-200">
        <li class="flex items-center gap-2">&bull; Precision high-resolution fiber laser technology</li>
        <li class="flex items-center gap-2">&bull; Natural dark burnished tone matching full-grain leather</li>
        <li class="flex items-center gap-2">&bull; Dispatched within standard handling time</li>
      </ul>
    </div>

    <div class="border border-neutral-200 p-7 bg-neutral-50 rounded-2xl space-y-4 hover:border-[#C29B4A] transition-colors">
      <div class="inline-block px-3 py-1 rounded-full bg-[#C29B4A]/10 text-[#8F4820] text-xs font-mono font-semibold">Enterprise &amp; Institutional</div>
      <h3 class="font-serif text-2xl font-normal text-neutral-900">Corporate &amp; VIP Gifting</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Trusted partner for corporate gift suites, executive leather portfolios, ID lanyard badges, and luxury client merchandise.
      </p>
      <ul class="text-xs text-neutral-600 space-y-2 pt-2 border-t border-neutral-200">
        <li class="flex items-center gap-2">&bull; Minimum order quantities starting at only 30 units</li>
        <li class="flex items-center gap-2">&bull; Custom debossed metal dies or high-resolution laser logos</li>
        <li class="flex items-center gap-2">&bull; Bespoke rigid gift boxes with satin or suede lining</li>
      </ul>
    </div>
  </div>

  <div class="p-6 sm:p-8 border border-neutral-200 bg-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 not-prose shadow-xs">
    <div class="space-y-1.5 text-center sm:text-left">
      <h3 class="font-serif text-xl font-normal text-neutral-900">Inquire About Corporate Gifting</h3>
      <p class="text-xs text-neutral-600 max-w-lg leading-relaxed">
        Request our wholesale catalog, tiered volume pricing, and free digital 3D logo mockups with our corporate account manager.
      </p>
    </div>
    <a href="https://wa.me/6285852289466?text=Hello%20Reven%20Leather,%20I%20would%20like%20to%20inquire%20about%20corporate%20custom%20leather%20orders" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-[#8F4820] hover:bg-[#783915] text-white rounded-full text-xs font-medium tracking-wider uppercase transition-colors shrink-0 shadow-sm">
      <span>Corporate Consultation</span>
    </a>
  </div>
</div>"""
    },
    {
        "id": "gid://shopify/Page/126299602998",
        "title": "Worldwide Shipping & Tracking",
        "handle": "shipping",
        "seo_title": "Reven Leather Worldwide Shipping - Global Delivery & Rates",
        "seo_desc": "Read our global shipping policy: fast tracked international delivery, door-to-door tracking numbers, and safe padded packaging for every order.",
        "body": """<div class="prose max-w-none space-y-8 text-neutral-800">
  <div class="text-center max-w-2xl mx-auto space-y-3 pt-2">
    <span class="text-xs uppercase tracking-[0.25em] font-semibold text-[#C29B4A]">Logistics &amp; Distribution</span>
    <h2 class="font-serif text-3xl md:text-4xl text-neutral-900 font-normal">Worldwide Shipping &amp; Delivery Standards</h2>
    <p class="text-neutral-600 leading-relaxed text-base">
      Every handcrafted piece is packed with multi-layered protection and dispatched promptly via premier international couriers so it arrives in pristine condition.
    </p>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8 not-prose">
    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-2xl space-y-3">
      <div class="w-8 h-8 rounded-lg bg-[#C29B4A]/10 text-[#8F4820] flex items-center justify-center font-serif font-bold text-sm">A</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900">Dispatch &amp; Order Handling</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        Orders confirmed before <strong>15:00 GMT+7</strong> (Monday – Saturday) are processed and prepared for export the same day. Orders placed on Sunday or public holidays depart the following business day.
      </p>
    </div>

    <div class="border border-neutral-200 p-6 bg-neutral-50 rounded-2xl space-y-3">
      <div class="w-8 h-8 rounded-lg bg-[#C29B4A]/10 text-[#8F4820] flex items-center justify-center font-serif font-bold text-sm">B</div>
      <h3 class="font-serif text-xl font-normal text-neutral-900">Premier Global Logistics</h3>
      <p class="text-sm text-neutral-600 leading-relaxed">
        We partner with world-renowned international carriers including <strong>DHL Express</strong>, <strong>FedEx Priority</strong>, and global tracked post networks, ensuring full door-to-door visibility.
      </p>
    </div>
  </div>

  <div class="bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 space-y-4 not-prose shadow-xs">
    <h3 class="font-serif text-xl font-normal text-neutral-900">International Transit Times &amp; Rates</h3>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">
      <div class="p-5 bg-neutral-50 rounded-xl border border-neutral-200 space-y-2">
        <div class="font-semibold text-neutral-900 text-sm">Standard Tracked International</div>
        <p class="text-[#8F4820] font-mono font-bold text-base">$9.99 USD <span class="text-xs font-normal text-neutral-500">(Free over $85 USD)</span></p>
        <p class="text-neutral-500 leading-relaxed">7 – 14 Business Days to US, UK, EU, Australia, Canada, and Asia-Pacific destinations.</p>
      </div>
      <div class="p-5 bg-neutral-50 rounded-xl border border-neutral-200 space-y-2">
        <div class="font-semibold text-neutral-900 text-sm">Express Priority Courier</div>
        <p class="text-[#8F4820] font-mono font-bold text-base">$24.99 USD Flat</p>
        <p class="text-neutral-500 leading-relaxed">3 – 5 Business Days via DHL Express / FedEx Priority with signature upon delivery.</p>
      </div>
    </div>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose">
    <div class="p-6 border border-neutral-200 bg-neutral-50 rounded-2xl space-y-2">
      <h4 class="font-serif text-lg font-normal text-neutral-900">Luxury Multi-Layer Packaging</h4>
      <p class="text-xs text-neutral-600 leading-relaxed">
        Each leather piece is wrapped in a breathable cotton dustbag, protected with moisture-absorbing silica gel packets, cushioned within a heavy-gauge rigid presentation box, and sealed in a weatherproof outer polymailer.
      </p>
    </div>
    <div class="p-6 border border-neutral-200 bg-neutral-50 rounded-2xl space-y-2">
      <h4 class="font-serif text-lg font-normal text-neutral-900">Customs, Duties &amp; Taxes</h4>
      <p class="text-xs text-neutral-600 leading-relaxed">
        International orders are dispatched on a DDU/DAP basis. Shipments are declared transparently with proper HS commodity codes to ensure smooth and swift customs clearance.
      </p>
    </div>
  </div>

  <div class="p-6 sm:p-8 bg-neutral-900 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 not-prose">
    <div class="space-y-1.5 text-center sm:text-left">
      <h3 class="font-serif text-xl font-normal text-[#C29B4A]">Track Your Order</h3>
      <p class="text-xs text-neutral-400 font-light max-w-md">
        Your tracking link is emailed automatically upon courier handover. Need assistance tracking your parcel? Our logistics team is ready to assist.
      </p>
    </div>
    <a href="https://wa.me/6285852289466?text=Hello%20Reven%20Leather,%20I%20need%20help%20tracking%20my%20international%20shipment" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-[#C29B4A] hover:bg-[#d6ad55] text-neutral-900 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors shrink-0 shadow-sm">
      <span>Logistics Concierge</span>
    </a>
  </div>
</div>"""
    }
]

def run_shopify_query(query_str):
    temp_file = BASE_DIR / f'temp_page_{int(time.time() * 1000)}.graphql'
    temp_file.write_text(query_str.strip(), encoding='utf-8')
    cmd = [
        'npx', 'shopify', 'store', 'execute',
        '--store', STORE,
        '--allow-mutations',
        '--query-file', str(temp_file)
    ]
    try:
        res = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
        if res.returncode != 0:
            print(f"[ERROR] Mutation error:\n{res.stderr[-800:]}")
            return None
        return json.loads(res.stdout)
    except Exception as e:
        print(f"[EXCEPTION] Failed: {e}")
        return None
    finally:
        temp_file.unlink(missing_ok=True)

def main():
    print(f"Transforming {len(PAGES_DATA)} Static Pages into English Quiet Luxury...")
    
    for idx, page in enumerate(PAGES_DATA, 1):
        print(f"\n[{idx}/{len(PAGES_DATA)}] Updating Page: '{page['title']}' (Handle: {page['handle']})...")
        print(f"  SEO Title ({len(page['seo_title'])}c): {page['seo_title']}")
        print(f"  SEO Desc  ({len(page['seo_desc'])}c): {page['seo_desc']}")
        
        mutation = f"""
        mutation {{
          pageUpdate(
            id: "{page['id']}"
            page: {{
              title: {json.dumps(page['title'])}
              handle: "{page['handle']}"
              redirectNewHandle: true
              body: {json.dumps(page['body'])}
              metafields: [
                {{
                  namespace: "global"
                  key: "title_tag"
                  value: {json.dumps(page['seo_title'])}
                  type: "single_line_text_field"
                }}
                {{
                  namespace: "global"
                  key: "description_tag"
                  value: {json.dumps(page['seo_desc'])}
                  type: "single_line_text_field"
                }}
              ]
            }}
          ) {{
            page {{
              id
              title
              handle
            }}
            userErrors {{
              field
              message
            }}
          }}
        }}
        """
        res = run_shopify_query(mutation)
        if res and 'pageUpdate' in res:
            errs = res['pageUpdate'].get('userErrors', [])
            if errs:
                print(f"  [ERROR] User errors: {errs}")
            else:
                p = res['pageUpdate']['page']
                print(f"  ✔ Page updated: {p['title']} ({p['handle']})")
        else:
            print(f"  [ERROR] Mutation failed for {page['title']}")

    print("\nVerifying all pages...")
    verify_query = """
    query {
      pages(first: 15) {
        nodes {
          id
          title
          handle
          metafields(first: 5) {
            nodes {
              key
              value
            }
          }
        }
      }
    }
    """
    v_res = run_shopify_query(verify_query)
    if v_res and 'pages' in v_res:
        print("\n=== CURRENT LIVE STATIC PAGES ===")
        for p in v_res['pages']['nodes']:
            print(f"- {p['title']} | Handle: {p['handle']}")
            for m in p['metafields']['nodes']:
                print(f"    {m['key']}: {m['value'][:60]}...")

if __name__ == '__main__':
    main()
