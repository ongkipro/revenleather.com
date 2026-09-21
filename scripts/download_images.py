import json
import urllib.request
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import time

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / 'data'
IMAGES_DIR = BASE_DIR / 'images'
IMAGES_DIR.mkdir(exist_ok=True)

HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
}

def download_file(url, target_path):
    if target_path.exists() and target_path.stat().st_size > 1000:
        return True, 'skipped'
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = resp.read()
            if len(data) < 500:
                return False, 'too_small'
            target_path.parent.mkdir(parents=True, exist_ok=True)
            with open(target_path, 'wb') as f:
                f.write(data)
        return True, 'downloaded'
    except Exception as e:
        return False, str(e)

def main():
    with open(DATA_DIR / 'products.json', 'r', encoding='utf-8') as f:
        products = json.load(f)

    tasks = []
    for p in products:
        handle = p['handle']
        prod_dir = IMAGES_DIR / handle
        
        # 1. Gallery images
        for idx, img_url in enumerate(p.get('images', []), 1):
            target = prod_dir / f'gallery-{idx:02d}.jpg'
            tasks.append((img_url, target, f'{handle} gallery-{idx:02d}'))
            
        # 2. Variant images
        for v in p.get('variants', []):
            var_url = v.get('imageUrl')
            if var_url:
                opt_slug = v['title'].replace('/', '-').replace(' ', '_').lower()
                target = prod_dir / f'variant-{opt_slug}.jpg'
                tasks.append((var_url, target, f'{handle} variant-{opt_slug}'))

    print(f'Prepared {len(tasks)} image download tasks across {len(products)} products.')
    
    start_time = time.time()
    success_count = 0
    fail_count = 0
    skip_count = 0

    def worker(task):
        url, path, label = task
        ok, reason = download_file(url, path)
        return ok, reason, label

    with ThreadPoolExecutor(max_workers=12) as executor:
        for ok, reason, label in executor.map(worker, tasks):
            if ok:
                if reason == 'skipped':
                    skip_count += 1
                else:
                    success_count += 1
            else:
                fail_count += 1
                print(f'[FAIL] {label}: {reason}')

    duration = time.time() - start_time
    print(f'\nDownload complete in {duration:.1f}s!')
    print(f'Downloaded: {success_count} | Skipped (already exists): {skip_count} | Failed: {fail_count}')

if __name__ == '__main__':
    main()
