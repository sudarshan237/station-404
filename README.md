# Station 40.4 — The Last Transmission

World: **Haunted** · haX.baby 404 Hackathon

A missing URL becomes the last known frequency of an abandoned radio station. The visitor tunes a shortwave receiver; the operator's final message is scrambled by static and resolves as the dial approaches **40.4 MHz**. The message is personalised with the exact URL the visitor requested, and a clear link leads home.

## Features
- Real HTTP 404: Netlify serves `404.html` with status 404 for every unknown path, including nested ones. There is deliberately no `_redirects` rule.
- Signal clarity, static audio and waveform all derive from distance to 40.4 MHz.
- Generated audio via Web Audio (off by default, toggle with button).
- Keyboard accessible (native range input, arrow keys), screen-reader live region, visible focus.
- `prefers-reduced-motion` respected. Responsive, works on mobile.
- Zero dependencies, no third-party assets, no fonts, no network requests.

## Verify
```powershell
$s="https://station-404.netlify.app"
"/","/404.html","/nope","/deep/lost/page" | % { "{0,-18} {1}" -f $_, (curl.exe -s -o NUL -w "%{http_code}" "$s$_") }
```
Expected: `/` 200, `/nope` 404, `/deep/lost/page` 404. (`/404.html` requested directly may return 200 on Netlify; that is normal.)

## Credits & AI disclosure
Code, copy and structure were developed with AI assistance (ChatGPT for the first version; Claude for the rebuild) and reviewed and tested by the author. No third-party images, audio or fonts.
