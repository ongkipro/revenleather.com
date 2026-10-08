#!/usr/bin/env python3
"""
Shopify Live Store Complete Backup Script for revenleather.com
Store: euzdfv-ur.myshopify.com

Backs up:
- Products (JSON & CSV) with prices, variants, inventory, SEO, metafields, options, HTML descriptions
- Collections (JSON) with descriptions, SEO, rules, hero images
- Pages (JSON) with full body HTML, SEO, metafields
- Blogs & Articles (JSON) with full content, summary, tags, author, SEO, images
- Shop Info (JSON)
- All Images downloaded locally (products, collections, articles, embedded HTML images)
- Image Manifest & Execution Summary
"""

import os
import sys
import json
import csv
import re
import time
import subprocess
import urllib.request
import urllib.parse
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed

BASE_DIR = Path(__file__).resolve().parent.parent
STORE = 'euzdfv-ur.myshopify.com'
BACKUP_DIR = BASE_DIR / 'backup_shopify_live'
DATA_DIR = BACKUP_DIR / 'data'
IMG_DIR = BACKUP_DIR / 'images'
PRODUCTS_IMG_DIR = IMG_DIR / 'products'
COLLECTIONS_IMG_DIR = IMG_DIR / 'collections'
ARTICLES_IMG_DIR = IMG_DIR / 'articles'
EMBEDDED_IMG_DIR = IMG_DIR / 'embedded'

def ensure_dirs():
    for d in [DATA_DIR, PRODUCTS_IMG_DIR, COLLECTIONS_IMG_DIR, ARTICLES_IMG_DIR, EMBEDDED_IMG_DIR]:
        d.mkdir(parents=True, exist_ok=True)

def run_shopify_query(query_str):
    temp_file = BASE_DIR / f'temp_backup_{int(time.time() * 1000)}.graphql'
    temp_file.write_text(query_str.strip(), encoding='utf-8')
    cmd = [
        'npx', 'shopify', 'store', 'execute',
        '--store', STORE,
        '--query-file', str(temp_file)
    ]
    try:
        res = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
        if res.returncode != 0:
            print(f"[ERROR] Query failed with exit code {res.returncode}:\n{res.stderr[-1000:]}")
            return None
        return json.loads(res.stdout)
    except Exception as e:
        print(f"[EXCEPTION] Failed executing query: {e}")
        return None
    finally:
        temp_file.unlink(missing_ok=True)

def fetch_shop_info():
    print("▶ Fetching shop information...")
    query = """
    query {
      shop {
        name
        email
        myshopifyDomain
        primaryDomain {
          host
          url
        }
        currencyCode
        description
      }
    }
    """
    res = run_shopify_query(query)
    if res and 'shop' in res:
        return res['shop']
    return {}

def fetch_all_products():
    print("▶ Fetching all products from Shopify...")
    all_products = []
    cursor = None
    has_next = True
    page = 1

    while has_next:
        after_clause = f', after: "{cursor}"' if cursor else ''
        query = f"""
        query {{
          products(first: 50{after_clause}) {{
            pageInfo {{
              hasNextPage
              endCursor
            }}
            nodes {{
              id
              title
              handle
              descriptionHtml
              description
              vendor
              productType
              tags
              status
              isGiftCard
              createdAt
              updatedAt
              publishedAt
              category {{
                id
                name
                fullName
              }}
              seo {{
                title
                description
              }}
              metafields(first: 30) {{
                nodes {{
                  namespace
                  key
                  value
                  type
                  description
                }}
              }}
              options {{
                id
                name
                position
                values
              }}
              images(first: 50) {{
                nodes {{
                  id
                  url
                  altText
                  width
                  height
                }}
              }}
              variants(first: 100) {{
                nodes {{
                  id
                  title
                  sku
                  barcode
                  price
                  compareAtPrice
                  inventoryQuantity
                  availableForSale
                  taxable
                  selectedOptions {{
                    name
                    value
                  }}
                  image {{
                    id
                    url
                  }}
                }}
              }}
            }}
          }}
        }}
        """
        res = run_shopify_query(query)
        if not res or 'products' not in res:
            print(f"[ERROR] Failed fetching products page {page}")
            break
        
        nodes = res['products']['nodes']
        all_products.extend(nodes)
        page_info = res['products']['pageInfo']
        has_next = page_info['hasNextPage']
        cursor = page_info['endCursor']
        print(f"  Page {page}: fetched {len(nodes)} products (accumulated: {len(all_products)})")
        page += 1

    return all_products

def fetch_all_collections():
    print("▶ Fetching all collections from Shopify...")
    all_collections = []
    cursor = None
    has_next = True
    page = 1

    while has_next:
        after_clause = f', after: "{cursor}"' if cursor else ''
        query = f"""
        query {{
          collections(first: 50{after_clause}) {{
            pageInfo {{
              hasNextPage
              endCursor
            }}
            nodes {{
              id
              title
              handle
              descriptionHtml
              updatedAt
              seo {{
                title
                description
              }}
              metafields(first: 30) {{
                nodes {{
                  namespace
                  key
                  value
                  type
                }}
              }}
              image {{
                id
                url
                altText
                width
                height
              }}
              ruleSet {{
                appliedDisjunctively
                rules {{
                  column
                  relation
                  condition
                }}
              }}
              sortOrder
              products(first: 100) {{
                nodes {{
                  id
                  handle
                  title
                }}
              }}
            }}
          }}
        }}
        """
        res = run_shopify_query(query)
        if not res or 'collections' not in res:
            print(f"[ERROR] Failed fetching collections page {page}")
            break
        
        nodes = res['collections']['nodes']
        all_collections.extend(nodes)
        page_info = res['collections']['pageInfo']
        has_next = page_info['hasNextPage']
        cursor = page_info['endCursor']
        print(f"  Page {page}: fetched {len(nodes)} collections (accumulated: {len(all_collections)})")
        page += 1

    return all_collections

def fetch_all_pages():
    print("▶ Fetching all pages from Shopify...")
    all_pages = []
    cursor = None
    has_next = True
    page = 1

    while has_next:
        after_clause = f', after: "{cursor}"' if cursor else ''
        query = f"""
        query {{
          pages(first: 50{after_clause}) {{
            pageInfo {{
              hasNextPage
              endCursor
            }}
            nodes {{
              id
              title
              handle
              body
              bodySummary
              createdAt
              updatedAt
              isPublished
              metafields(first: 30) {{
                nodes {{
                  namespace
                  key
                  value
                  type
                }}
              }}
            }}
          }}
        }}
        """
        res = run_shopify_query(query)
        if not res or 'pages' not in res:
            print(f"[ERROR] Failed fetching pages page {page}")
            break
        
        nodes = res['pages']['nodes']
        all_pages.extend(nodes)
        page_info = res['pages']['pageInfo']
        has_next = page_info['hasNextPage']
        cursor = page_info['endCursor']
        print(f"  Page {page}: fetched {len(nodes)} pages (accumulated: {len(all_pages)})")
        page += 1

    return all_pages

def fetch_all_blogs_and_articles():
    print("▶ Fetching all blogs and articles from Shopify...")
    query = """
    query {
      blogs(first: 50) {
        nodes {
          id
          title
          handle
          commentPolicy
          createdAt
          updatedAt
        }
      }
    }
    """
    res = run_shopify_query(query)
    if not res or 'blogs' not in res:
        print("[ERROR] Failed fetching blogs")
        return []

    blogs = res['blogs']['nodes']
    for blog in blogs:
        blog_id = blog['id']
        blog['articles'] = []
        cursor = None
        has_next = True
        art_page = 1
        while has_next:
            after_clause = f', after: "{cursor}"' if cursor else ''
            art_query = f"""
            query {{
              articles(first: 50{after_clause}, query: "blog_id:{blog_id.split('/')[-1]}") {{
                pageInfo {{
                  hasNextPage
                  endCursor
                }}
                nodes {{
                  id
                  title
                  handle
                  body
                  summary
                  tags
                  publishedAt
                  createdAt
                  updatedAt
                  author {{
                    name
                  }}
                  image {{
                    id
                    url
                    altText
                    width
                    height
                  }}
                  metafields(first: 30) {{
                    nodes {{
                      namespace
                      key
                      value
                      type
                    }}
                  }}
                }}
              }}
            }}
            """
            art_res = run_shopify_query(art_query)
            if not art_res or 'articles' not in art_res:
                print(f"[ERROR] Failed fetching articles for blog {blog['title']}")
                break
            
            nodes = art_res['articles']['nodes']
            blog['articles'].extend(nodes)
            page_info = art_res['articles']['pageInfo']
            has_next = page_info['hasNextPage']
            cursor = page_info['endCursor']
            print(f"  Blog '{blog['title']}': page {art_page} fetched {len(nodes)} articles (total: {len(blog['articles'])})")
            art_page += 1

    return blogs

def export_products_csv(products, csv_file_path):
    print("▶ Generating standard Shopify CSV for products...")
    headers = [
        'Handle', 'Title', 'Body (HTML)', 'Vendor', 'Product Category', 'Type', 'Tags',
        'Published', 'Option1 Name', 'Option1 Value', 'Option2 Name', 'Option2 Value',
        'Option3 Name', 'Option3 Value', 'Variant SKU', 'Variant Grams', 'Variant Inventory Tracker',
        'Variant Inventory Qty', 'Variant Inventory Policy', 'Variant Fulfillment Service',
        'Variant Price', 'Variant Compare At Price', 'Variant Requires Shipping', 'Variant Taxable',
        'Variant Barcode', 'Image Src', 'Image Position', 'Image Alt Text', 'Gift Card',
        'SEO Title', 'SEO Description', 'Google Shopping / Google Product Category',
        'Status'
    ]

    rows = []
    for p in products:
        handle = p.get('handle', '')
        title = p.get('title', '')
        body_html = p.get('descriptionHtml', '')
        vendor = p.get('vendor', '')
        product_cat = (p.get('category') or {}).get('fullName', '')
        ptype = p.get('productType', '')
        tags = ', '.join(p.get('tags', []))
        status = p.get('status', 'ACTIVE')
        published = 'TRUE' if p.get('publishedAt') else 'FALSE'
        
        # SEO
        seo = p.get('seo') or {}
        seo_title = seo.get('title') or ''
        seo_desc = seo.get('description') or ''
        if not seo_title or not seo_desc:
            for mf in (p.get('metafields') or {}).get('nodes', []):
                if mf.get('key') == 'title_tag':
                    seo_title = seo_title or mf.get('value', '')
                elif mf.get('key') == 'description_tag':
                    seo_desc = seo_desc or mf.get('value', '')

        variants = (p.get('variants') or {}).get('nodes', [])
        images = (p.get('images') or {}).get('nodes', [])
        options = p.get('options', [])
        
        max_len = max(len(variants), len(images), 1)

        for i in range(max_len):
            is_first = (i == 0)
            v = variants[i] if i < len(variants) else None
            img = images[i] if i < len(images) else None

            # Option values
            opt1_name, opt1_val = '', ''
            opt2_name, opt2_val = '', ''
            opt3_name, opt3_val = '', ''

            if v:
                sel_opts = v.get('selectedOptions', [])
                if len(sel_opts) > 0:
                    opt1_name = sel_opts[0].get('name', '')
                    opt1_val = sel_opts[0].get('value', '')
                if len(sel_opts) > 1:
                    opt2_name = sel_opts[1].get('name', '')
                    opt2_val = sel_opts[1].get('value', '')
                if len(sel_opts) > 2:
                    opt3_name = sel_opts[2].get('name', '')
                    opt3_val = sel_opts[2].get('value', '')
            elif is_first and options:
                if len(options) > 0:
                    opt1_name = options[0].get('name', 'Title')
                    opt1_val = 'Default Title'

            row = [
                handle,
                title if is_first else '',
                body_html if is_first else '',
                vendor if is_first else '',
                product_cat if is_first else '',
                ptype if is_first else '',
                tags if is_first else '',
                published if is_first else '',
                opt1_name,
                opt1_val,
                opt2_name,
                opt2_val,
                opt3_name,
                opt3_val,
                v.get('sku', '') if v else '',
                '500' if v else '',
                'shopify' if v else '',
                str(v.get('inventoryQuantity', 100)) if v and v.get('inventoryQuantity') is not None else '',
                'deny' if v else '',
                'manual' if v else '',
                str(v.get('price', '')) if v else '',
                str(v.get('compareAtPrice', '') or '') if v else '',
                'TRUE' if v else '',
                'TRUE' if v and v.get('taxable') else ('FALSE' if v else ''),
                v.get('barcode', '') if v else '',
                img.get('url', '') if img else '',
                str(i + 1) if img else '',
                img.get('altText', '') if img else '',
                'FALSE' if is_first else '',
                seo_title if is_first else '',
                seo_desc if is_first else '',
                product_cat if is_first else '',
                status.lower() if is_first else ''
            ]
            rows.append(row)

    with open(csv_file_path, 'w', encoding='utf-8', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        writer.writerows(rows)
    print(f"  Saved {len(rows)} CSV rows to {csv_file_path}")

def clean_filename_from_url(url, fallback_prefix):
    clean_url = url.split('?')[0]
    filename = clean_url.split('/')[-1]
    # Sanitization
    filename = re.sub(r'[^a-zA-Z0-9_\.-]', '_', filename)
    if not filename or len(filename) < 4:
        filename = f"{fallback_prefix}_{int(time.time()*1000)}.jpg"
    return filename

def download_single_image(task):
    url, target_path, meta = task
    headers = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)'}
    
    if target_path.exists() and target_path.stat().st_size > 0:
        return {
            'status': 'ALREADY_EXISTS',
            'url': url,
            'path': str(target_path),
            'size': target_path.stat().st_size,
            'meta': meta
        }

    target_path.parent.mkdir(parents=True, exist_ok=True)

    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, timeout=20) as resp:
                data = resp.read()
                target_path.write_bytes(data)
                return {
                    'status': 'DOWNLOADED',
                    'url': url,
                    'path': str(target_path),
                    'size': len(data),
                    'meta': meta
                }
        except Exception as e:
            time.sleep(1 + attempt)
            if attempt == 2:
                return {
                    'status': 'FAILED',
                    'url': url,
                    'path': str(target_path),
                    'error': str(e),
                    'meta': meta
                }

def download_all_images(products, collections, blogs, pages):
    print("▶ Compiling image download queue...")
    download_tasks = []
    seen_urls = set()

    # 1. Product images
    for p in products:
        handle = p.get('handle', 'unknown')
        p_imgs = (p.get('images') or {}).get('nodes', [])
        for idx, img in enumerate(p_imgs):
            url = img.get('url')
            if not url or url in seen_urls:
                continue
            seen_urls.add(url)
            fname = f"{idx+1:02d}_{clean_filename_from_url(url, f'{handle}_{idx+1}')}"
            target_path = PRODUCTS_IMG_DIR / handle / fname
            download_tasks.append((url, target_path, {'type': 'product', 'handle': handle, 'alt': img.get('altText')}))

    # 2. Collection images
    for c in collections:
        handle = c.get('handle', 'unknown')
        img = c.get('image')
        if img and img.get('url'):
            url = img.get('url')
            if url not in seen_urls:
                seen_urls.add(url)
                fname = clean_filename_from_url(url, f"{handle}_hero")
                target_path = COLLECTIONS_IMG_DIR / handle / fname
                download_tasks.append((url, target_path, {'type': 'collection', 'handle': handle, 'alt': img.get('altText')}))

    # 3. Article images
    for blog in blogs:
        for art in blog.get('articles', []):
            handle = art.get('handle', 'unknown')
            img = art.get('image')
            if img and img.get('url'):
                url = img.get('url')
                if url not in seen_urls:
                    seen_urls.add(url)
                    fname = clean_filename_from_url(url, f"{handle}_featured")
                    target_path = ARTICLES_IMG_DIR / handle / fname
                    download_tasks.append((url, target_path, {'type': 'article', 'handle': handle, 'alt': img.get('altText')}))

    # 4. Embedded HTML images from descriptions & articles
    all_html_content = []
    for p in products:
        all_html_content.append(p.get('descriptionHtml', ''))
    for c in collections:
        all_html_content.append(c.get('descriptionHtml', ''))
    for pg in pages:
        all_html_content.append(pg.get('body', ''))
    for blog in blogs:
        for art in blog.get('articles', []):
            all_html_content.append(art.get('body', ''))

    cdn_pattern = re.compile(r'https://cdn\.shopify\.com/s/files/[^\s"\'<>)]+')
    for html in all_html_content:
        if not html:
            continue
        matches = cdn_pattern.findall(html)
        for url in matches:
            if url not in seen_urls:
                seen_urls.add(url)
                fname = clean_filename_from_url(url, 'embedded')
                target_path = EMBEDDED_IMG_DIR / fname
                download_tasks.append((url, target_path, {'type': 'embedded', 'url': url}))

    total_tasks = len(download_tasks)
    print(f"▶ Total unique images to download: {total_tasks}")

    results = []
    start_time = time.time()
    downloaded_count = 0
    failed_count = 0
    cached_count = 0
    total_bytes = 0

    with ThreadPoolExecutor(max_workers=20) as executor:
        future_to_task = {executor.submit(download_single_image, task): task for task in download_tasks}
        for future in as_completed(future_to_task):
            res = future.result()
            results.append(res)
            st = res.get('status')
            if st == 'DOWNLOADED':
                downloaded_count += 1
                total_bytes += res.get('size', 0)
            elif st == 'ALREADY_EXISTS':
                cached_count += 1
                total_bytes += res.get('size', 0)
            else:
                failed_count += 1
            
            done = downloaded_count + cached_count + failed_count
            if done % 50 == 0 or done == total_tasks:
                elapsed = time.time() - start_time
                mb = total_bytes / (1024 * 1024)
                print(f"  Progress: {done}/{total_tasks} images ({downloaded_count} new, {cached_count} cached, {failed_count} failed) - {mb:.2f} MB ({elapsed:.1f}s)")

    manifest_path = DATA_DIR / 'image_manifest.json'
    with open(manifest_path, 'w', encoding='utf-8') as f:
        json.dump(results, f, ensure_ascii=False, indent=2)
    print(f"  Saved image manifest to {manifest_path}")

    return {
        'total_images': total_tasks,
        'downloaded': downloaded_count,
        'cached': cached_count,
        'failed': failed_count,
        'total_bytes': total_bytes,
        'total_mb': round(total_bytes / (1024 * 1024), 2)
    }

def main():
    start_overall = time.time()
    ensure_dirs()

    print("=" * 60)
    print(f"SHOPIFY COMPLETE BACKUP: {STORE}")
    print(f"Target Directory: {BACKUP_DIR}")
    print("=" * 60)

    # 1. Shop Info
    shop_info = fetch_shop_info()
    with open(DATA_DIR / 'shop_info.json', 'w', encoding='utf-8') as f:
        json.dump(shop_info, f, ensure_ascii=False, indent=2)
    print(f"✔ Shop info saved ({shop_info.get('name', 'N/A')})")

    # 2. Products
    products = fetch_all_products()
    with open(DATA_DIR / 'products.json', 'w', encoding='utf-8') as f:
        json.dump(products, f, ensure_ascii=False, indent=2)
    print(f"✔ {len(products)} products saved to data/products.json")

    # 3. Products CSV
    export_products_csv(products, DATA_DIR / 'products.csv')
    print("✔ Products CSV saved to data/products.csv")

    # 4. Collections
    collections = fetch_all_collections()
    with open(DATA_DIR / 'collections.json', 'w', encoding='utf-8') as f:
        json.dump(collections, f, ensure_ascii=False, indent=2)
    print(f"✔ {len(collections)} collections saved to data/collections.json")

    # 5. Pages
    pages = fetch_all_pages()
    with open(DATA_DIR / 'pages.json', 'w', encoding='utf-8') as f:
        json.dump(pages, f, ensure_ascii=False, indent=2)
    print(f"✔ {len(pages)} pages saved to data/pages.json")

    # 6. Blogs & Articles
    blogs = fetch_all_blogs_and_articles()
    with open(DATA_DIR / 'blogs_and_articles.json', 'w', encoding='utf-8') as f:
        json.dump(blogs, f, ensure_ascii=False, indent=2)
    total_articles = sum(len(b.get('articles', [])) for b in blogs)
    print(f"✔ {len(blogs)} blogs with {total_articles} articles saved to data/blogs_and_articles.json")

    # 7. Images
    img_summary = download_all_images(products, collections, blogs, pages)

    # 8. Execution Summary
    elapsed_overall = round(time.time() - start_overall, 2)
    total_variants = sum(len((p.get('variants') or {}).get('nodes', [])) for p in products)
    
    summary = {
        'timestamp': time.strftime('%Y-%m-%d %H:%M:%S UTC', time.gmtime()),
        'store': STORE,
        'shop_name': shop_info.get('name'),
        'primary_domain': (shop_info.get('primaryDomain') or {}).get('host'),
        'counts': {
            'products': len(products),
            'variants': total_variants,
            'collections': len(collections),
            'pages': len(pages),
            'blogs': len(blogs),
            'articles': total_articles,
            'images': img_summary['total_images'],
            'images_downloaded_size_mb': img_summary['total_mb']
        },
        'files': {
            'shop_info': str(DATA_DIR / 'shop_info.json'),
            'products_json': str(DATA_DIR / 'products.json'),
            'products_csv': str(DATA_DIR / 'products.csv'),
            'collections_json': str(DATA_DIR / 'collections.json'),
            'pages_json': str(DATA_DIR / 'pages.json'),
            'blogs_and_articles_json': str(DATA_DIR / 'blogs_and_articles.json'),
            'image_manifest': str(DATA_DIR / 'image_manifest.json'),
            'images_dir': str(IMG_DIR)
        },
        'duration_seconds': elapsed_overall,
        'status': 'SUCCESS'
    }

    with open(DATA_DIR / 'summary.json', 'w', encoding='utf-8') as f:
        json.dump(summary, f, ensure_ascii=False, indent=2)

    print("\n" + "=" * 60)
    print("BACKUP COMPLETED SUCCESSFULLY")
    print(f"Total Products: {len(products)} ({total_variants} variants)")
    print(f"Total Collections: {len(collections)}")
    print(f"Total Pages: {len(pages)}")
    print(f"Total Articles: {total_articles}")
    print(f"Total Images Saved: {img_summary['total_images']} ({img_summary['total_mb']} MB)")
    print(f"Total Time: {elapsed_overall}s")
    print("=" * 60)

if __name__ == '__main__':
    main()
