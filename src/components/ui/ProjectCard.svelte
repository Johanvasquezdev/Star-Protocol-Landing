<script lang="ts">
  import type { Project } from '../../../types';
  import ArrowUpRight from 'lucide-svelte/icons/arrow-up-right';
  import ChevronLeft from 'lucide-svelte/icons/chevron-left';
  import ChevronRight from 'lucide-svelte/icons/chevron-right';
  import Github from './icons/GithubIcon.svelte';

  export let project: Project;
  export let locale: 'en' | 'es' = 'en';
  export let featured = false;
  export let number: number;
  let active = 0;
  $: gallery = project.gallery ?? [];
  $: current = gallery[active];
  $: isEs = locale === 'es';
  function move(delta: number) {
    if (gallery.length) active = (active + delta + gallery.length) % gallery.length;
  }
  // Measure the stationary shell, not the rotating card, to avoid edge jitter.
  // Pointer input only; links and gallery controls retain their native behavior.
  function tiltCard(node: HTMLElement) {
    const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    function reset() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      node.classList.remove('is-tilting');
      node.style.removeProperty('--tilt-x');
      node.style.removeProperty('--tilt-y');
    }

    function update() {
      frame = 0;
      if (!motion.matches) return reset();
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return reset();
      const clamp = (value: number) => Math.max(-1, Math.min(1, value));
      const x = clamp(((pointerX - rect.left) / rect.width) * 2 - 1);
      const y = clamp(((pointerY - rect.top) / rect.height) * 2 - 1);
      node.style.setProperty('--tilt-x', `${-y * 4.5}deg`);
      node.style.setProperty('--tilt-y', `${x * 4.5}deg`);
      node.classList.add('is-tilting');
    }

    function movePointer(event: PointerEvent) {
      if (!motion.matches || event.pointerType !== 'mouse') return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    }

    node.addEventListener('pointermove', movePointer, { passive: true });
    node.addEventListener('pointerleave', reset);
    node.addEventListener('pointercancel', reset);
    motion.addEventListener('change', reset);
    window.addEventListener('blur', reset);
    return { destroy() {
      reset();
      node.removeEventListener('pointermove', movePointer);
      node.removeEventListener('pointerleave', reset);
      node.removeEventListener('pointercancel', reset);
      motion.removeEventListener('change', reset);
      window.removeEventListener('blur', reset);
    }};
  }
</script>

<div class="tilt-shell" use:tiltCard>
<article class:featured class="project-card">
  <header>
    <div class="project-brand">
      {#if project.logo}
        <img class="brand-mark" src={project.logo.src} alt={project.logo.alt[locale]} width="52" height="52" loading="lazy" />
      {/if}
      <div>
        <p class="type">{project.type[locale]}</p>
        <h3>{project.name}</h3>
      </div>
    </div>
    <span class="index" aria-hidden="true">{String(number).padStart(2, '0')}</span>
  </header>
  {#if project.status}
    <p class="status"><span></span>{project.status[locale]}</p>
  {/if}

  {#if current}
    <div class="gallery" role="group" aria-label={isEs ? 'Galería de ' + project.name : project.name + ' gallery'}>
      <a class="image-frame" href={current.src} target="_blank" rel="noreferrer" aria-label={(isEs ? 'Abrir imagen: ' : 'Open image: ') + current.alt[locale]}>
        <img class="screen" src={current.src} alt={current.alt[locale]} loading={featured ? 'eager' : 'lazy'} decoding="async" />
        <span class="expand"><ArrowUpRight size={15} /></span>
      </a>
      <div class="gallery-bar">
        <p aria-live="polite">{current.alt[locale]}</p>
        {#if gallery.length > 1}
          <div class="gallery-actions">
            <button on:click={() => move(-1)} aria-label={isEs ? 'Imagen anterior de ' + project.name : 'Previous image of ' + project.name}><ChevronLeft size={17}/></button>
            <span class="counter">{active + 1} / {gallery.length}</span>
            <button on:click={() => move(1)} aria-label={isEs ? 'Siguiente imagen de ' + project.name : 'Next image of ' + project.name}><ChevronRight size={17}/></button>
          </div>
        {/if}
      </div>
      {#if gallery.length > 1}
        <div class="thumbnails">
          {#each gallery as shot, i}
            <button class:active={i === active} aria-pressed={i === active} aria-label={shot.alt[locale]} on:click={() => active = i}>
              <img src={shot.src} alt="" loading="lazy" />
            </button>
          {/each}
        </div>
      {/if}
    </div>
  {/if}

  <p class="description">{project.description[locale]}</p>
  {#if project.impact}<p class="impact">{project.impact[locale]}</p>{/if}
  {#if project.role}<p class="role">{project.role[locale]}</p>{/if}
  <ul class="tags" aria-label={isEs ? 'Tecnologías' : 'Technologies'}>
    {#each (project.stack ?? project.tags).slice(0,6) as tag}<li>{tag}</li>{/each}
  </ul>
  <footer>
    {#if project.demo}
      <a class="primary" href={project.demo} target="_blank" rel="noreferrer">{project.demoLabel?.[locale] ?? (isEs ? 'Ver sistema' : 'Live demo')} <ArrowUpRight size={16}/></a>
    {/if}
    {#if project.download}
      <a class="primary" href={project.download} target="_blank" rel="noreferrer">{isEs ? 'Descargar Windows' : 'Download for Windows'} <ArrowUpRight size={16}/></a>
    {/if}
    {#if project.github}
      <a class="secondary" href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={14}/></a>
    {/if}
    {#if !current}
      <span class="pending">{project.evidenceNote?.[locale] ?? (isEs ? 'Capturas pendientes' : 'Screenshots pending')}</span>
    {/if}
  </footer>
</article>
</div>

<style>
  .tilt-shell { position:relative;min-width:0;height:100%; }
  @media (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) {
    .tilt-shell .project-card {
      transform:perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1);
      transform-origin:center;
      transition:transform .24s ease-out,border-color .24s ease,box-shadow .24s ease;
    }
    .tilt-shell:global(.is-tilting) { z-index:2; }
    .tilt-shell:global(.is-tilting) .project-card {
      transform:perspective(1200px) rotateX(var(--tilt-x,0deg)) rotateY(var(--tilt-y,0deg)) scale(1.008);
      transition:transform .10s ease-out,border-color .24s ease,box-shadow .24s ease;
      border-color:#4b879e;
      box-shadow:0 15px 36px #0005;
      will-change:transform;
    }
  }

  .project-card { display:flex; flex-direction:column; gap:14px; height:100%; min-width:0; padding:24px; border:1px solid #203a49; border-radius:18px; background:linear-gradient(135deg,rgba(9,25,39,.94),rgba(4,10,19,.94)); box-shadow:0 10px 32px #0003; }
  .project-card.featured { border-color:#28627c; padding:28px; gap:16px; background:linear-gradient(145deg,rgba(7,34,51,.95),rgba(5,12,23,.97) 58%); }
  header { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; }
  .project-brand {display:flex;align-items:center;gap:14px;min-width:0}
  .brand-mark {width:52px;height:52px;object-fit:contain;flex:none;padding:6px;background:#ffffff08;border:1px solid #ffffff15;border-radius:10px}
  .type {font:650 10px/1.5 "Outfit",sans-serif;text-transform:uppercase;letter-spacing:.11em;color:#75d4f2;margin:0 0 6px}
  h3 {font-size:clamp(1.35rem,2.4vw,1.85rem);line-height:1.15;color:#fff;font-weight:680;letter-spacing:-.04em;margin:0;overflow-wrap:anywhere}
  .featured h3 {font-size:clamp(1.65rem,3.2vw,2.45rem)}
  .index {font:500 12px/1 monospace;color:#8dabbc;letter-spacing:.12em;padding-top:6px}
  .status {display:flex;align-items:center;gap:7px;font:600 11px/1.3 "Outfit",sans-serif;color:#bcd0d9;margin:0}
  .status span {height:6px;width:6px;background:var(--c-fire);border-radius:50%;box-shadow:0 0 10px #00bfff80}
  .gallery {min-width:0}
  .image-frame {display:block;position:relative;aspect-ratio:16/10;background:#050a11;border:1px solid #2d5268;border-radius:9px;overflow:hidden}
  .screen {height:100%;width:100%;object-fit:contain;display:block}
  .expand {position:absolute;top:9px;right:9px;background:#07131deb;border:1px solid #80c9e56b;border-radius:8px;padding:7px;color:#fff}
  .gallery-bar {display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:7px;min-height:36px}
  .gallery-bar p {font-size:11px;color:#a8c0cf;line-height:1.35;margin:0}
  .gallery-actions {display:flex;align-items:center;gap:6px;flex:none}
  .gallery-actions button {display:grid;place-items:center;width:36px;height:36px;border:1px solid #305263;border-radius:8px;color:#c9f1ff;background:#0e2030;cursor:pointer}
  .counter {color:#bdd6e2;font:600 11px monospace;white-space:nowrap}
  .thumbnails {display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}
  .thumbnails button {cursor:pointer;border:1px solid #47606b;border-radius:5px;width:60px;height:40px;overflow:hidden;background:#060b11;padding:0;opacity:.65}
  .thumbnails button.active {border:2px solid var(--c-fire);opacity:1}
  .thumbnails img {width:100%;height:100%;object-fit:cover}
  .description {font-size:15px;line-height:1.65;color:#e2eaf0;margin:0}
  .impact {font-size:13px;line-height:1.6;color:#b4cbd8;border-left:2px solid #3583a3;padding-left:11px;margin:0}
  .role {font:550 11px/1.55 "Outfit",sans-serif;color:#9bc3d5;letter-spacing:.05em;margin:0}
  .tags {display:flex;flex-wrap:wrap;gap:6px;padding:0;margin:0;list-style:none}
  li {font:500 11px/1.3 "Outfit",sans-serif;color:#c8d7e2;border:1px solid #38505e;border-radius:4px;padding:5px 8px}
  footer {margin-top:auto;padding-top:10px;display:flex;flex-wrap:wrap;align-items:center;gap:10px}
  footer a {display:inline-flex;align-items:center;gap:8px;min-height:44px;border-radius:8px;padding:9px 14px;font:650 13px/1 "Outfit",sans-serif;text-decoration:none}
  .primary {background:var(--c-fire);color:#06111b}
  .secondary {color:#97dcf3;border:1px solid #4b879e;background:#0d2434}
  .pending {font-size:11px;color:#9bb1bf}
  a:focus-visible,button:focus-visible {outline:2px solid #7ae1fe;outline-offset:3px}
  @media(max-width:640px){.project-card,.project-card.featured{padding:17px;gap:13px}.brand-mark{width:44px;height:44px}.image-frame{aspect-ratio:16/10}.gallery-bar p{font-size:10px}.gallery-actions button{height:40px;width:40px}}
  @media(prefers-reduced-motion:no-preference){button,a{transition:background .18s,border-color .18s}}
</style>