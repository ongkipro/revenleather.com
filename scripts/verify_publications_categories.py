import json
import subprocess
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / 'data'
STORE = 'euzdfv-ur.myshopify.com'

query = '''
query {
  products(first: 100) {
    edges {
      node {
        id
        title
        handle
        status
        publishedAt
        category {
          id
          name
          fullName
        }
        resourcePublications(first: 10) {
          edges {
            node {
              publication {
                name
              }
              isPublished
            }
          }
        }
      }
    }
  }
  collections(first: 15) {
    edges {
      node {
        id
        title
        resourcePublications(first: 10) {
          edges {
            node {
              publication {
                name
              }
              isPublished
            }
          }
        }
      }
    }
  }
}
'''

def main():
    temp_file = BASE_DIR / 'temp_verify_pub.graphql'
    temp_file.write_text(query, encoding='utf-8')
    cmd = [
        'npx', 'shopify', 'store', 'execute',
        '--store', STORE,
        '--query-file', str(temp_file)
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
    temp_file.unlink(missing_ok=True)

    if proc.returncode != 0:
        print('[ERROR]', proc.stderr)
        return

    data = json.loads(proc.stdout)
    prods = [e['node'] for e in data['products']['edges']]
    cols = [e['node'] for e in data['collections']['edges']]

    print(f'=== VERIFICATION REPORT: {STORE} ===')
    print(f'Total Products: {len(prods)}')
    
    published_count = 0
    categorized_count = 0
    channel_counts = {}

    for p in prods:
        if p['publishedAt']:
            published_count += 1
        if p.get('category'):
            categorized_count += 1
        
        for r in p.get('resourcePublications', {}).get('edges', []):
            pub_name = r['node']['publication']['name']
            if r['node']['isPublished']:
                channel_counts[pub_name] = channel_counts.get(pub_name, 0) + 1

    print(f'Products with publishedAt set: {published_count} / {len(prods)}')
    print(f'Products with Google/Taxonomy Category: {categorized_count} / {len(prods)}')
    print('Publication breakdown across channels:')
    for ch, count in channel_counts.items():
        print(f'  - {ch}: {count} products published')

    print(f'\nTotal Collections: {len(cols)}')
    for c in cols:
        pubs = [r['node']['publication']['name'] for r in c.get('resourcePublications', {}).get('edges', []) if r['node']['isPublished']]
        print(f"  - {c['title']} ({c['id']}): {', '.join(pubs)}")

    # Update shopify_uploaded_products.json with full category and publication data
    out_file = DATA_DIR / 'shopify_uploaded_products.json'
    with open(out_file, 'w', encoding='utf-8') as f:
        json.dump(prods, f, ensure_ascii=False, indent=2)
    print(f'\nSaved full verified product registry to {out_file}')

if __name__ == '__main__':
    main()
