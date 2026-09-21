import json
import re
import subprocess
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
IMAGES_DIR = BASE_DIR / 'images' / 'collections'
CONFIG_PATH = Path('/Users/ongki/Library/Preferences/shopify-cli-store-nodejs/config.json')

COLLECTIONS = [
    {
        'id': 'gid://shopify/Collection/324526407734',
        'handle': 'frontpage',
        'title': 'Home page',
        'filename': 'frontpage.webp',
        'altText': 'Katalog Resmi Reven Leather - Quiet Luxury Leathercraft Indonesia'
    },
    {
        'id': 'gid://shopify/Collection/324528504886',
        'handle': 'handbag-clutch',
        'title': 'Handbag & Clutch',
        'filename': 'handbag-clutch.webp',
        'altText': 'Handbag & Clutch Kulit Sapi Asli Pria - Reven Leather'
    },
    {
        'id': 'gid://shopify/Collection/324528537654',
        'handle': 'sling-bag',
        'title': 'Sling Bag',
        'filename': 'sling-bag.webp',
        'altText': 'Tas Selempang Pria Kulit Sapi Asli - Reven Leather'
    },
    {
        'id': 'gid://shopify/Collection/324528570422',
        'handle': 'dompet-wallet',
        'title': 'Dompet & Wallet',
        'filename': 'dompet-wallet.webp',
        'altText': 'Dompet Kulit Asli Pria Bifold & Card Holder - Reven Leather'
    },
    {
        'id': 'gid://shopify/Collection/324528603190',
        'handle': 'aksesoris-kulit',
        'title': 'Aksesoris Kulit',
        'filename': 'aksesoris-kulit.webp',
        'altText': 'Aksesoris Kulit Asli ID Card Holder & Leather Balm - Reven Leather'
    },
    {
        'id': 'gid://shopify/Collection/324528635958',
        'handle': 'ikat-pinggang-belt',
        'title': 'Ikat Pinggang / Belt',
        'filename': 'ikat-pinggang-belt.webp',
        'altText': 'Ikat Pinggang Kulit Sapi Asli Pria Solid Brass - Reven Leather'
    },
    {
        'id': 'gid://shopify/Collection/324528668726',
        'handle': 'waist-bag',
        'title': 'Waist Bag',
        'filename': 'waist-bag.webp',
        'altText': 'Tas Pinggang & Dada Kulit Asli Pria - Reven Leather'
    },
    {
        'id': 'gid://shopify/Collection/324528701494',
        'handle': 'laptop-sleeve',
        'title': 'Laptop Sleeve',
        'filename': 'laptop-sleeve.webp',
        'altText': 'Sleeve Laptop Kulit Asli Pelindung Elegan - Reven Leather'
    },
    {
        'id': 'gid://shopify/Collection/324528734262',
        'handle': 'backpack-tas-ransel',
        'title': 'Backpack / Tas Ransel',
        'filename': 'backpack-tas-ransel.webp',
        'altText': 'Tas Ransel Kulit Sapi Asli Kapasitas Besar - Reven Leather'
    },
    {
        'id': 'gid://shopify/Collection/324528767030',
        'handle': 'totebag',
        'title': 'Totebag',
        'filename': 'totebag.webp',
        'altText': 'Tas Totebag Kulit Asli Pria Multifungsi - Reven Leather'
    },
    {
        'id': 'gid://shopify/Collection/324528799798',
        'handle': 'layanan-kustom',
        'title': 'Layanan Kustom / Custom Service',
        'filename': 'layanan-kustom.webp',
        'altText': 'Layanan Grafir Nama Laser Personalisasi Produk Kulit - Reven Leather'
    }
]

def get_access_token():
    with open(CONFIG_PATH, 'r', encoding='utf-8') as f:
        cfg = json.load(f)
    session = cfg['7e9cb568cfd431c538f36d1ad3f2b4f6::euzdfv-ur.myshopify.com']['sessionsByUserId']['104152989750']
    return session['accessToken']

def graphql_request(token, query):
    req = urllib.request.Request(
        'https://euzdfv-ur.myshopify.com/admin/api/2025-01/graphql.json',
        data=json.dumps({'query': query}).encode('utf-8'),
        headers={
            'Content-Type': 'application/json',
            'X-Shopify-Access-Token': token
        }
    )
    with urllib.request.urlopen(req) as resp:
        return json.loads(resp.read().decode('utf-8'))

def upload_single_collection(token, col, idx, total):
    file_path = IMAGES_DIR / col['filename']
    if not file_path.exists():
        print(f"[{idx}/{total}] [SKIP] File not found: {file_path}")
        return False

    # 1. Staged upload create
    staged_mut = f"""
    mutation {{
      stagedUploadsCreate(input: [{{
        resource: COLLECTION_IMAGE,
        filename: "{col['filename']}",
        mimeType: "image/webp",
        httpMethod: POST
      }}]) {{
        stagedTargets {{
          url
          resourceUrl
          parameters {{
            name
            value
          }}
        }}
        userErrors {{
          field
          message
        }}
      }}
    }}
    """
    res = graphql_request(token, staged_mut)
    staged_data = res.get('data', {}).get('stagedUploadsCreate', {})
    if staged_data.get('userErrors'):
        print(f"[{idx}/{total}] [ERROR] Staged upload creation failed for {col['title']}: {staged_data['userErrors']}")
        return False

    target = staged_data['stagedTargets'][0]
    upload_url = target['url']
    params = target['parameters']

    # 2. Curl upload to Google Cloud Storage
    curl_cmd = ['curl', '-s', '-S', '-X', 'POST', upload_url]
    for p in params:
        curl_cmd.extend(['-F', f"{p['name']}={p['value']}"])
    curl_cmd.extend(['-F', f"file=@{file_path}"])

    curl_proc = subprocess.run(curl_cmd, capture_output=True, text=True)
    if curl_proc.returncode != 0:
        print(f"[{idx}/{total}] [ERROR] Curl upload failed: {curl_proc.stderr}")
        return False

    # Extract location from GCS response
    location_match = re.search(r'<Location>(.*?)</Location>', curl_proc.stdout)
    if location_match:
        final_src = location_match.group(1)
    else:
        # Fallback to key parameter
        key_val = next((p['value'] for p in params if p['name'] == 'key'), None)
        final_src = f"{target['resourceUrl'].rstrip('/')}/{key_val}"

    # 3. Collection update mutation
    update_mut = f"""
    mutation {{
      collectionUpdate(input: {{
        id: "{col['id']}",
        image: {{
          src: "{final_src}",
          altText: "{col['altText']}"
        }}
      }}) {{
        collection {{
          id
          title
          image {{
            url
            altText
          }}
        }}
        userErrors {{
          field
          message
        }}
      }}
    }}
    """
    u_res = graphql_request(token, update_mut)
    col_update = u_res.get('data', {}).get('collectionUpdate', {})
    if col_update.get('userErrors'):
        print(f"[{idx}/{total}] [ERROR] Collection update failed for {col['title']}: {col_update['userErrors']}")
        return False

    updated_img = col_update.get('collection', {}).get('image', {})
    print(f"[{idx}/{total}] ✔ {col['title']} -> CDN: {updated_img.get('url')}")
    return True

def main():
    token = get_access_token()
    total = len(COLLECTIONS)
    print(f"=== Starting Upload of {total} WebP Collection Images to Shopify ===")
    
    success_count = 0
    for idx, col in enumerate(COLLECTIONS, 1):
        if upload_single_collection(token, col, idx, total):
            success_count += 1

    print(f"\n==========================================")
    print(f"✔ Upload Complete! {success_count}/{total} collections updated successfully on Shopify.")
    print(f"==========================================")

if __name__ == '__main__':
    main()
