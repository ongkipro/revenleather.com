#!/usr/bin/env python3
"""
Unpublish all 20 blog articles and rename blog from 'Jurnal' to 'Journal'.
This cleans the storefront from Indonesian blog posts while keeping offline backup intact.
"""

import sys
import json
import subprocess
import tempfile

def main():
    query = """
    query {
      blogs(first: 5) {
        nodes {
          id
          title
          articles(first: 50) {
            nodes {
              id
              title
              isPublished
            }
          }
        }
      }
    }
    """
    with tempfile.NamedTemporaryFile('w', suffix='.graphql', delete=False) as f:
        f.write(query)
        qpath = f.name

    cmd = ['npx', 'shopify', 'store', 'execute', '--store', 'euzdfv-ur.myshopify.com', '--query-file', qpath]
    res = subprocess.run(cmd, capture_output=True, text=True)
    data = json.loads(res.stdout)
    blog = data['blogs']['nodes'][0]
    print(f"Blog found: {blog['title']} with {len(blog['articles']['nodes'])} articles.")

    mutations = [
        """
        updateBlog: blogUpdate(
          id: "gid://shopify/Blog/101019156534"
          blog: {
            title: "Journal"
          }
        ) {
          userErrors { field message }
        }
        """
    ]

    for idx, art in enumerate(blog['articles']['nodes']):
        m = f"""
        a{idx}: articleUpdate(
          id: "{art['id']}"
          article: {{
            isPublished: false
          }}
        ) {{
          userErrors {{
            field
            message
          }}
        }}
        """
        mutations.append(m)

    batch_query = f"mutation {{\n{''.join(mutations)}\n}}"
    with tempfile.NamedTemporaryFile('w', suffix='.graphql', delete=False) as f:
        f.write(batch_query)
        mpath = f.name

    cmd = ['npx', 'shopify', 'store', 'execute', '--store', 'euzdfv-ur.myshopify.com', '--allow-mutations', '--query-file', mpath]
    res_m = subprocess.run(cmd, capture_output=True, text=True)
    out = json.loads(res_m.stdout)
    
    errors = []
    for k, v in out.items():
        if v.get('userErrors'):
            errors.extend(v['userErrors'])

    if errors:
        print(f"Errors occurred: {errors}")
    else:
        print("✔ Blog renamed to 'Journal' and all 20 articles successfully unpublished!")

if __name__ == '__main__':
    main()
