# v. Bergmann & Partner

A German-language website for a Munich law firm specialising in inheritance law and wealth succession.

**Live demo:** https://e-wola.github.io/BergmannPartner/

> This is a design case study. Contact details and texts are sample content, and the enquiry form does not send messages. Nothing on the site is legal or tax advice.

## Pages
- **Home:** 3D stone block with inheritance calculator, services by situation, ten-year rule for gifts, deadlines, process and fees
- **Testament und Erbvertrag:** three risky sentences explained, four forms compared, execution of wills
- **Schenken zu Lebzeiten:** gift tax in one step or two, reservations
- **Unternehmensnachfolge:** will and articles of association compared, holding periods
- **Erbengemeinschaft:** four ways out, who may decide what
- **Pflichtteil:** two points of view, who is entitled
- **Impressum, Datenschutz**

## Features
- The block splits into the statutory shares for the family situation entered, with value, inheritance tax and compulsory portion
- The result can be carried over into the enquiry form
- Works without WebGL, respects the reduced-motion setting, responsive from 320 px
- No cookies or tracking

## Run it locally
```bash
node build.mjs
php -S localhost:8910 -t site src/router.php
```
To change the 3D block: `npm install` in `src/scene3d`, then `node src/scene3d/bundle.mjs` from the project folder.

## Credits
Font Host Grotesk (SIL Open Font License). 3D with three.js, animation with GSAP. Photographs are AI-generated and do not show real people or cases.
