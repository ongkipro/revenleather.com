#!/usr/bin/env python3
"""
Reven Leather Collections International English Transformation Script
Updates all 11 collections on Shopify with polished English titles, descriptions, and SEO metadata.
"""

import sys
import json
import time
import subprocess
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
STORE = 'euzdfv-ur.myshopify.com'

COLLECTIONS_DATA = {
    "frontpage": {
        "title": "Featured Collection",
        "descriptionHtml": "<p>Discover the flagship curation of handcrafted full-grain leather bags, wallets, and accessories by Reven Leather. Designed for quiet luxury, functional elegance, and a lifetime of patina development.</p>",
        "seoTitle": "Featured Handcrafted Leather Goods | Reven Leather",
        "seoDescription": "Shop the official featured collection of 100% full-grain cowhide leather bags, wallets, and accessories by Reven Leather. Built with heavy-duty YKK hardware and a 1-year warranty."
    },
    "handbag-clutch": {
        "title": "Clutches & Daily Pouches",
        "descriptionHtml": "<p>Handcrafted men's leather clutches, organizer pouches, and wristlets fashioned from 100% full-grain cowhide. Refined silhouettes engineered for cards, cash, tech essentials, and effortless daily carry.</p>",
        "seoTitle": "Men's Leather Clutches & Daily Pouches | Reven Leather",
        "seoDescription": "Explore luxury men's leather clutches, organizer pouches, and wristlets handcrafted from full-grain cowhide. Premium YKK zippers, 1-year warranty, free worldwide shipping over $85."
    },
    "sling-bag": {
        "title": "Crossbody & Sling Bags",
        "descriptionHtml": "<p>Versatile hands-free leather crossbody and sling bags built from rugged Crazy Horse and supple pull-up cowhide. Ergonomically shaped for daily commutes, travel, and urban exploration.</p>",
        "seoTitle": "Men's Leather Crossbody & Sling Bags | Reven Leather",
        "seoDescription": "Handcrafted full-grain leather sling bags and crossbody packs for men. Rugged brass hardware, reinforced nylon stitching, and lifetime patina aging."
    },
    "dompet-wallet": {
        "title": "Wallets & Cardholders",
        "descriptionHtml": "<p>Slim bifold wallets, long breast wallets, and minimalist card cases handcrafted from premium full-grain leather. Compact profiles designed to age gracefully with daily use.</p>",
        "seoTitle": "Full-Grain Leather Wallets & Cardholders | Reven Leather",
        "seoDescription": "Shop handcrafted men's leather wallets: bifold, trifold, long wallets, and RFID card cases in vintage Crazy Horse leather. 1-year master craftsman warranty."
    },
    "aksesoris-kulit": {
        "title": "Leather Accessories & Care",
        "descriptionHtml": "<p>Artisanal leather essentials including key organizers, tech accessories, natural leather conditioning balms, and handcrafted small goods designed to complement your carry.</p>",
        "seoTitle": "Handcrafted Leather Accessories & Care | Reven Leather",
        "seoDescription": "Elevate your everyday carry with handcrafted leather accessories, key organizers, and premium leather conditioning balms by Reven Leather."
    },
    "ikat-pinggang-belt": {
        "title": "Full-Grain Leather Belts",
        "descriptionHtml": "<p>Solid single-strip full-grain steerhide leather belts paired with heavy-duty solid brass and gunmetal buckles. Zero fillers, zero bonded layers — built to endure decades.</p>",
        "seoTitle": "Men's Full-Grain Cowhide Leather Belts | Reven Leather",
        "seoDescription": "Discover rugged, handcrafted men's leather belts cut from 100% solid full-grain steerhide. Solid alloy buckles, reinforced stitching, 1-year warranty."
    },
    "waist-bag": {
        "title": "Waist & Hip Packs",
        "descriptionHtml": "<p>Streamlined leather hip packs and waist bags for the modern minimalist. Premium weather-resistant full-grain cowhide with quick-access compartments.</p>",
        "seoTitle": "Men's Leather Waist Packs & Hip Bags | Reven Leather",
        "seoDescription": "Handcrafted full-grain leather waist bags and fanny packs. Built with Japanese YKK zippers and breathable ergonomic backing for daily adventures."
    },
    "laptop-sleeve": {
        "title": "Leather Laptop Sleeves",
        "descriptionHtml": "<p>Protective luxury laptop envelopes and document cases crafted from thick full-grain cowhide with plush suede-touch microfiber lining. Available for 13-inch, 14-inch, and 16-inch laptops.</p>",
        "seoTitle": "Handcrafted Leather Laptop Sleeves & Cases | Reven Leather",
        "seoDescription": "Protect your MacBook and laptop in understated style with handcrafted full-grain leather sleeves by Reven Leather. Padded suede interior, 1-year warranty."
    },
    "backpack-tas-ransel": {
        "title": "Leather Backpacks & Rucksacks",
        "descriptionHtml": "<p>Commanding full-grain leather backpacks engineered for business executives, digital nomads, and weekend travelers. Generous padded laptop compartments and ergonomic shoulder straps.</p>",
        "seoTitle": "Men's Full-Grain Leather Backpacks | Reven Leather",
        "seoDescription": "Rugged yet sophisticated men's leather backpacks handcrafted from 100% full-grain cowhide. Ergonomic padded straps, YKK brass hardware, 1-year guarantee."
    },
    "totebag": {
        "title": "Leather Totes & Carryalls",
        "descriptionHtml": "<p>Spacious multi-pocket leather totebags marrying timeless utility with architectural refinement. Reinforced leather handles capable of carrying heavy loads comfortably.</p>",
        "seoTitle": "Handcrafted Leather Totes & Carryalls | Reven Leather",
        "seoDescription": "Shop spacious men's and unisex full-grain leather tote bags by Reven Leather. Heavy-duty construction, internal organizer sleeves, free worldwide shipping."
    },
    "layanan-kustom": {
        "title": "Bespoke Personalization & Laser Engraving",
        "descriptionHtml": "<p>Make it distinctly yours. Complimentary laser monogramming and custom engraving services for names, initials, or corporate logos across select Reven Leather goods.</p>",
        "seoTitle": "Custom Laser Engraving & Personalization | Reven Leather",
        "seoDescription": "Personalize your leather bag or wallet with precision laser engraving by Reven Leather. Ideal for corporate gifts, milestone anniversaries, and bespoke gifts."
    }
}

def run_shopify_query(query_str):
    temp_file = BASE_DIR / f'temp_col_{int(time.time() * 1000)}.graphql'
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
            print(f"[ERROR] Mutation error:\n{res.stderr[-1000:]}")
            return None
        return json.loads(res.stdout)
    except Exception as e:
        print(f"[EXCEPTION] Failed: {e}")
        return None
    finally:
        temp_file.unlink(missing_ok=True)

def main():
    print("=" * 60)
    print("REVEN LEATHER COLLECTIONS TRANSFORMATION (ENGLISH)")
    print("=" * 60)

    # 1. Fetch current live collections to get IDs and Handles
    query = """
    query {
      collections(first: 50) {
        nodes {
          id
          title
          handle
        }
      }
    }
    """
    res = run_shopify_query(query)
    if not res or 'collections' not in res:
        print("[ERROR] Failed to fetch collections from Shopify")
        return

    live_cols = res['collections']['nodes']
    print(f"Fetched {len(live_cols)} live collections.")

    success_count = 0
    fail_count = 0

    for col in live_cols:
        col_id = col['id']
        handle = col['handle']
        old_title = col['title']

        update_data = COLLECTIONS_DATA.get(handle)
        if not update_data:
            print(f"Skipping {handle} (not in update dictionary)")
            continue

        new_title = update_data['title']
        desc_json = json.dumps(update_data['descriptionHtml'])
        seo_title_json = json.dumps(update_data['seoTitle'])
        seo_desc_json = json.dumps(update_data['seoDescription'])

        print(f"Updating collection '{old_title}' -> '{new_title}' ({handle})...")

        mut = f"""
        mutation {{
          collectionUpdate(
            input: {{
              id: "{col_id}",
              title: "{new_title}",
              descriptionHtml: {desc_json},
              seo: {{
                title: {seo_title_json},
                description: {seo_desc_json}
              }}
            }}
          ) {{
            collection {{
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

        mres = run_shopify_query(mut)
        if mres and not mres.get('collectionUpdate', {}).get('userErrors'):
            print(f"  ✔ Updated: {new_title}")
            success_count += 1
        else:
            print(f"  ✖ Failed to update {handle}: {mres}")
            fail_count += 1

        time.sleep(0.3)

    print("=" * 60)
    print(f"COLLECTIONS UPDATE FINISHED: {success_count} succeeded, {fail_count} failed")
    print("=" * 60)

if __name__ == '__main__':
    main()
