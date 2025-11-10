import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import mapUrl from '../assets/map.svg'; // <-- ensure this path is correct
import './SvgAnimation.css';

const FALLBACK_SVG = `
  <svg viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M20 160 C120 10 240 10 340 160" stroke="#111" stroke-width="4" fill="none"/>
    <path d="M60 120 C160 30 280 30 380 120" stroke="#ff5a5f" stroke-width="3" fill="none"/>
    <path d="M420 160 L560 40" stroke="#111" stroke-width="4" fill="none"/>
  </svg>
`;

const SvgAnimation = () => {
  const containerRef = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    let mounted = true;

    const inlineSVG = async () => {
      const container = containerRef.current;
      if (!container) return;

      try {
        console.log('[SvgAnimation] fetching:', mapUrl);
        const res = await fetch(mapUrl);
        console.log('[SvgAnimation] fetch status:', res.status);
        const text = await res.text();
        if (!mounted) return;

        // put SVG markup into container
        container.innerHTML = text;
        console.log('[SvgAnimation] injected length:', container.innerHTML.length);

        // find svg element
        const svg = container.querySelector('svg') || container;
        if (svg) {
          // ensure CSS controls sizing
          try { svg.removeAttribute('width'); svg.removeAttribute('height'); } catch {}
        }

        // find drawable shapes
        let shapes = svg.querySelectorAll ? svg.querySelectorAll('path, line, polyline, rect, circle, ellipse') : [];
        console.log('[SvgAnimation] shapes found:', shapes.length);

        // if none found, fallback to built-in test svg
        if (!shapes || shapes.length === 0) {
          console.warn('[SvgAnimation] no shapes found — using fallback SVG');
          container.innerHTML = FALLBACK_SVG;
          const fallbackSvg = container.querySelector('svg');
          shapes = fallbackSvg.querySelectorAll('path, line, polyline, rect, circle, ellipse');
        }

        // ensure shapes visible: if stroke is white/invisible, set a visible stroke
        shapes.forEach((el) => {
          // prefer existing stroke, but force a fallback
          const currentStroke = el.getAttribute('stroke') || window.getComputedStyle(el).stroke;
          if (!currentStroke || currentStroke === 'none' || currentStroke === 'rgb(255, 255, 255)' || currentStroke === '#ffffff') {
            el.setAttribute('stroke', '#0b1226'); // dark fallback
          }
          if (!el.getAttribute('fill')) el.setAttribute('fill', 'none');
        });

        // prepare stroke dash values
        shapes.forEach((el) => {
          let len = 300;
          try { len = el.getTotalLength(); } catch (e) { /* ignore */ }
          const L = Math.ceil(len);
          el.style.strokeDasharray = `${L} ${L}`;
          el.style.strokeDashoffset = String(L);
          el.style.willChange = 'stroke-dashoffset, opacity';
          el.classList.add('svg-anim-shape');
        });

        // create timeline
        const tl = gsap.timeline({ repeat: -1, defaults: { duration: 1, ease: 'power1.in' } });
        tlRef.current = tl;
        shapes.forEach((el, i) => tl.to(el, { strokeDashoffset: 0 }, i * 0.14));
        tl.to({}, { duration: 0.45 });
        shapes.forEach((el, i) => {
          const dash = parseFloat(el.style.strokeDasharray.split(' ')[0]) || 300;
          tl.to(el, { strokeDashoffset: dash }, shapes.length * 0.14 + i * 0.12);
        });

        // show the svg
        gsap.set(container, { opacity: 1 });
        // play timeline immediately
        tl.play();
      } catch (err) {
        console.error('[SvgAnimation] error loading svg:', err);
        // fallback: inject fallback svg and animate it
        container.innerHTML = FALLBACK_SVG;
        const fallbackSvg = container.querySelector('svg');
        if (!fallbackSvg) return;
        const shapes = fallbackSvg.querySelectorAll('path');
        shapes.forEach((el) => {
          const L = Math.ceil(el.getTotalLength ? el.getTotalLength() : 300);
          el.style.strokeDasharray = `${L} ${L}`;
          el.style.strokeDashoffset = String(L);
          el.style.willChange = 'stroke-dashoffset';
          if (!el.getAttribute('fill')) el.setAttribute('fill', 'none');
        });
        const tl = gsap.timeline({ repeat: -1, defaults: { duration: 1, ease: 'power1.in' } });
        tlRef.current = tl;
        shapes.forEach((el, i) => tl.to(el, { strokeDashoffset: 0 }, i * 0.14));
        tl.to({}, { duration: 0 });
        shapes.forEach((el, i) => {
          const dash = parseFloat(el.style.strokeDasharray.split(' ')[0]) || 300;
          tl.to(el, { strokeDashoffset: dash }, shapes.length * 0.14 + i * 0.12);
        });
        gsap.set(container, { opacity: 0});
        tl.play();
      }
    };

    inlineSVG();

    return () => {
      mounted = false;
      if (tlRef.current) { tlRef.current.kill(); tlRef.current = null; }
    };
  }, []);

  return (
    <div
      className="svg-stage debug-visible"
      ref={containerRef}
      aria-hidden="false"
      role="img"
      aria-label="Animated map"
    />
  );
};

export default SvgAnimation;
