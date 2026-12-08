# Jamil Into — Personal Portfolio

A responsive, evidence-led professional portfolio built with semantic HTML, CSS and vanilla JavaScript. Updated December 2026.

## Live website

https://jamilinto1197-ai.github.io/Portfolio/

## Sections

- About — background, working principles and technical focus.
- Projects — selected professional engineering work.
- Case studies — problem statements, constraints, design choices, evidence and status.
- Experience — professional history and education.
- Insights — practical writing about AI-assisted DBA work and team knowledge sharing.
- Contact — professional contact details, availability and résumé download.

Every page carries a meta description, Open Graph tags (preview image `assets/profile-optimized.jpg`) and the favicon `assets/favicon.svg`.

The résumé links on the home and contact pages point to `assets/Jamil-Into-Resume.pdf`, built from `src/resume.html` (one A4 page, content taken from the site; no phone number). The `src/` folder is not published: the Pages workflow stages the site into `_site/` without it (the page also carries `noindex`). After editing it, rebuild the PDF in PowerShell:

```powershell
& 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe' --headless --disable-gpu --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$PWD\assets\Jamil-Into-Resume.pdf" "file:///$($PWD -replace '\\','/')/src/resume.html"
```

## Publication principles

The site is based on a private career evidence review. It deliberately generalizes employer-specific systems and excludes internal server names, customer information, private URLs, credentials, tokens, configuration values and sensitive operational data. Project statuses and outcomes are described conservatively; testing is not presented as production adoption, and unmeasured impact is not claimed.

## Technology

- HTML5, CSS and vanilla JavaScript
- Static hosting on GitHub Pages, deployed by `.github/workflows/pages.yml` on push to `main` (everything except `src/`)

## Contact

- Email: jamil.into@gmail.com
- Phone: +63 963 805 6559
- LinkedIn: https://www.linkedin.com/in/jamilinto/
