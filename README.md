# ToM+ website

Static website for twizometer.fabiojava.it, deployed with Cloudflare Pages (no build command, output directory = repository root).

| Page | What it is |
|------|------------|
| `manual.html` | ToM+ user manual (EN/DE/FR), loaded from `content/*.html` |
| `index.html` | Landing page: products, web server demo and order form (IT/EN/DE/FR) |
| `privacy.html` | Privacy notice for the form (IT/EN/DE/FR) |

## Updating the manual

The manual is generated from the [tom-wizard](https://github.com/fabio-secchiari/tom-wizard) repository. With both repositories side by side and `pandoc` installed:

```bash
tools/update_manual.sh ../tom-wizard
```

It regenerates `content/{en,de,fr}.html` from `markdown/index*.md`, copies `figures/` and `icons/`, and fails if an image referenced by the manual is missing.

## Products

Product cards and all page texts are in `js/site-content.js`, one block per language. Add, remove or edit a product there; the page and the form's product list are built from it.

## Request form

The form sends the request by email through [Web3Forms](https://web3forms.com) (free):

1. On web3forms.com, enter `info.twizometer@gmail.com` to get an Access Key by email.
2. Paste it into `WEB3FORMS_ACCESS_KEY` at the top of `js/site.js`.

Until the key is set, the "Send" button opens the visitor's email app with the message already filled in.
