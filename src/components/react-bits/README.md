# React Bits in Retrato + Secuencia

Source: [React Bits](https://reactbits.dev/get-started/index), [pinned source tree](https://github.com/DavidHDev/react-bits/tree/5427a690fb5f489113f83cbfbde0f29e7f345e0c/src/ts-default). The original license is in LICENSE.md in this folder.

- SplitText (GSAP SplitText): Jose Antonio's name in the hero.
- AnimatedContent (GSAP ScrollTrigger): project copy, service ledger, handoff and contact sections.
- GlareHover: portrait and project screenshots.
- SpotlightCard: demo ticket and handoff.
- Magnet: calls to action only, with a 4 px travel cap.

Local adaptation: SplitText and AnimatedContent keep SSR content visible before hydration. SplitText uses inline spans for valid markup in the hero heading. The headings, links, chapter anchors and native details are intentionally semantic HTML rendered by React. The portfolio SCSS provides the existing palette and editorial layout. The demo restaurant is an independent Astro route. Custom GSAP adds the monogram, portrait entrance and chapter progress. No component bundle is offered for resale.
