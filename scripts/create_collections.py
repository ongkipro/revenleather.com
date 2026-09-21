import subprocess
import json
from pathlib import Path

STORE = 'euzdfv-ur.myshopify.com'

COLLECTIONS = [
    {
        'title': 'Handbag & Clutch',
        'handle': 'handbag-clutch',
        'descriptionHtml': '<p>Koleksi handbag dan clutch pria berbahan 100% kulit sapi asli premium dari Reven Leather.</p>',
        'rule': {'column': 'TYPE', 'relation': 'EQUALS', 'condition': 'Handbag & Clutch'},
    },
    {
        'title': 'Sling Bag',
        'handle': 'sling-bag',
        'descriptionHtml': '<p>Koleksi tas selempang (sling bag) pria berbahan 100% kulit sapi asli bergaransi 1 tahun.</p>',
        'rule': {'column': 'TYPE', 'relation': 'EQUALS', 'condition': 'Sling Bag'},
    },
    {
        'title': 'Dompet & Wallet',
        'handle': 'dompet-wallet',
        'descriptionHtml': '<p>Koleksi dompet kulit asli pria: bifold, long wallet, kartu, dan uang kertas.</p>',
        'rule': {'column': 'TYPE', 'relation': 'EQUALS', 'condition': 'Dompet & Wallet'},
    },
    {
        'title': 'Aksesoris Kulit',
        'handle': 'aksesoris-kulit',
        'descriptionHtml': '<p>Aksesoris kulit original Reven Leather: ID card holder, card holder, leather balm.</p>',
        'rule': {'column': 'TYPE', 'relation': 'EQUALS', 'condition': 'Aksesoris Kulit'},
    },
    {
        'title': 'Ikat Pinggang / Belt',
        'handle': 'ikat-pinggang-belt',
        'descriptionHtml': '<p>Sabuk dan ikat pinggang pria 100% kulit sapi asli Crazy Horse dan Nappa.</p>',
        'rule': {'column': 'TYPE', 'relation': 'EQUALS', 'condition': 'Ikat Pinggang / Belt'},
    },
    {
        'title': 'Waist Bag',
        'handle': 'waist-bag',
        'descriptionHtml': '<p>Tas pinggang dan dada maskulin berbahan kulit sapi asli premium.</p>',
        'rule': {'column': 'TYPE', 'relation': 'EQUALS', 'condition': 'Waist Bag'},
    },
    {
        'title': 'Laptop Sleeve',
        'handle': 'laptop-sleeve',
        'descriptionHtml': '<p>Sleeve laptop kulit asli untuk ukuran 13 inci hingga 15 inci.</p>',
        'rule': {'column': 'TYPE', 'relation': 'EQUALS', 'condition': 'Laptop Sleeve'},
    },
    {
        'title': 'Backpack / Tas Ransel',
        'handle': 'backpack-tas-ransel',
        'descriptionHtml': '<p>Tas ransel kulit asli kapasitas besar untuk kerja, traveling, dan harian.</p>',
        'rule': {'column': 'TYPE', 'relation': 'EQUALS', 'condition': 'Backpack / Tas Ransel'},
    },
    {
        'title': 'Totebag',
        'handle': 'totebag',
        'descriptionHtml': '<p>Tas tote bag kulit pria dengan kompartemen luas multifungsi.</p>',
        'rule': {'column': 'TYPE', 'relation': 'EQUALS', 'condition': 'Totebag'},
    },
    {
        'title': 'Layanan Kustom / Custom Service',
        'handle': 'layanan-kustom',
        'descriptionHtml': '<p>Layanan grafir nama laser kustom pada dompet dan ID card holder Reven Leather.</p>',
        'rule': {'column': 'TYPE', 'relation': 'EQUALS', 'condition': 'Layanan Kustom / Custom Service'},
    },
]

def create_collection(col):
    mutation = """
    mutation CreateSmartCollection($input: CollectionInput!) {
      collectionCreate(input: $input) {
        collection {
          id
          title
          handle
        }
        userErrors {
          field
          message
        }
      }
    }
    """
    variables = {
        'input': {
            'title': col['title'],
            'handle': col['handle'],
            'descriptionHtml': col['descriptionHtml'],
            'ruleSet': {
                'appliedDisjunctively': False,
                'rules': [col['rule']]
            }
        }
    }
    cmd = [
        'npx', 'shopify', 'store', 'execute',
        '--store', STORE,
        '--allow-mutations',
        '--json',
        '--query', mutation,
        '--variables', json.dumps(variables)
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    return proc.returncode, proc.stdout, proc.stderr

def main():
    print(f'Creating {len(COLLECTIONS)} collections in {STORE}...')
    for col in COLLECTIONS:
        code, out, err = create_collection(col)
        if code == 0:
            print(f"✔ Created collection: {col['title']}")
        else:
            print(f"✖ Failed {col['title']}: {err}")

if __name__ == '__main__':
    main()
