# ChatterTech AI Website

AI receptionist, assistant, and custom agent platform — design, deploy, and manage your AI employees.

**Live:** [chattertechai.com](https://chattertechai.com)

## Deploy

Static site hosted on GitHub Pages. Push to `main` to deploy.

```bash
git add .
git commit -m "Update site"
git push origin main
```

## Structure

```
├── index.html           # Landing page
├── design-tokens.css    # Design system tokens (Figma variable source)
├── components/          # Figma Code Connect stubs
├── CNAME                # Custom domain
└── FIGMA_DESIGN_SPEC.md # Figma connector workflow
```

## Local preview

```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

## License

Copyright (c) 2025 Joshua Hendricks Cole (DBA: Corporation of Light). All Rights Reserved. PATENT PENDING.
