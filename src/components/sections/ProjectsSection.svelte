<script lang="ts">
  import { featuredProjects } from '../../../data/projects';
  import { translations } from '../../../data/translations';
  import ProjectCard from '../ui/ProjectCard.svelte';

  export let locale: 'en' | 'es' = 'en';
  $: t = translations[locale];
  const priority = ['MedAgenda', 'PyroGravity', 'Artemis Banking Pro', 'Méridas', 'Proxmox Homelab'];
  const lead = priority.slice(0,2).map(name => featuredProjects.find(p=>p.name === name)).filter(Boolean) as typeof featuredProjects;
  const supporting = priority.slice(2).map(name => featuredProjects.find(p=>p.name === name)).filter(Boolean) as typeof featuredProjects;
  const others = featuredProjects.filter(p=>!priority.includes(p.name));
</script>

<section id="projects" class="projects-section relative z-10 px-5 sm:px-6">
  <div class="mx-auto max-w-7xl">
    <header class="section-intro">
      <div>
        <p class="eyebrow">{locale === 'es' ? 'PORTAFOLIO / PRODUCCIÓN Y LABORATORIO' : 'PORTFOLIO / PRODUCTS & LABS'}</p>
        <h2 class="section-title text-3xl font-semibold leading-tight text-white sm:text-5xl">{t.projectsTitle}</h2>
        <p class="subheading">{t.projectsSubtitle}</p>
      </div>
      <span class="project-count">{String(featuredProjects.length).padStart(2,'0')} <small>{locale==='es'?'Proyectos':'Projects'}</small></span>
    </header>
    <div class="lead-grid">
      {#each lead as project, i}<ProjectCard {project} {locale} featured number={i+1}/>{/each}
    </div>
    <div class="support-grid">
      {#each supporting as project, i}<ProjectCard {project} {locale} number={i+lead.length+1}/>{/each}
    </div>
    <div class="more-intro">
      <h3>{locale === 'es' ? 'Más proyectos' : 'More projects'}</h3>
      <span>{locale === 'es' ? 'Otras áreas de ingeniería' : 'Additional engineering work'}</span>
    </div>
    <div class="more-grid">
      {#each others as project, i}<ProjectCard {project} {locale} number={i+lead.length+supporting.length+1}/>{/each}
    </div>
  </div>
</section>

<style>
  .projects-section {padding-top:70px;padding-bottom:70px;scroll-margin-top:100px}
  .section-intro {display:flex;align-items:end;justify-content:space-between;gap:24px;border-bottom:1px solid #285066;padding-bottom:24px;margin-bottom:26px}
  .eyebrow {font:650 11px/1.5 "Outfit",sans-serif;color:#71cdee;letter-spacing:.18em;margin:0 0 12px}
  .subheading {color:#bdd1dd;max-width:70ch;font-size:16px;line-height:1.65;margin-top:14px}
  .project-count {color:#8ad8f2;font:600 34px/1 "Outfit",sans-serif;white-space:nowrap}
  .project-count small {display:block;color:#9db7c5;font-size:11px;letter-spacing:.12em;margin-top:8px;text-transform:uppercase}
  .lead-grid,.support-grid,.more-grid {display:grid;gap:20px;align-items:stretch}
  .lead-grid {grid-template-columns:repeat(2,minmax(0,1fr))}
  .support-grid {grid-template-columns:repeat(3,minmax(0,1fr));margin-top:20px}
  .more-grid {grid-template-columns:repeat(2,minmax(0,1fr))}
  .more-intro {display:flex;align-items:end;justify-content:space-between;gap:15px;margin:56px 0 20px;border-bottom:1px solid #264357;padding-bottom:15px}
  .more-intro h3 {color:#f4f9fc;font-size:25px;letter-spacing:-.03em;font-weight:650}
  .more-intro span {color:#97b1be;font-size:13px}
  @media(max-width:1000px){.support-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.support-grid>:last-child{grid-column:1/-1}}
  @media(max-width:680px){.lead-grid,.support-grid,.more-grid{grid-template-columns:1fr}.section-intro{align-items:start}.project-count{font-size:25px}.more-intro{align-items:start;flex-direction:column}.projects-section{padding-top:38px;padding-bottom:38px}}
</style>