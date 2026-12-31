<script lang="ts">
  import { featuredProjects } from '../../../data/projects';
  import { translations } from '../../../data/translations';
  import ProjectCard from '../ui/ProjectCard.svelte';

  export let locale: 'en' | 'es' = 'en';
  $: t = translations[locale];
  const priority = ['MedAgenda', 'PyroGravity', 'IT Support Toolkit', 'Monte Carlo Simulation', 'Artemis Banking Pro', 'Méridas', 'Armelis', 'Proxmox Homelab'];
  const lead = priority.slice(0,4).map(name => featuredProjects.find(p=>p.name === name)).filter(Boolean) as typeof featuredProjects;
  const supporting = priority.slice(4).map(name => featuredProjects.find(p=>p.name === name)).filter(Boolean) as typeof featuredProjects;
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
    <section class="organizations" aria-labelledby="organizations-heading">
      <div class="more-intro">
        <h3 id="organizations-heading">{locale === 'es' ? 'Clientes y empresas' : 'Clients & organizations'}</h3>
        <span>{locale === 'es' ? 'Trabajo profesional y colaboración' : 'Professional work & collaboration'}</span>
      </div>
      <div class="organization-grid">
        <article class="organization-card">
          <p class="organization-label">{locale === 'es' ? 'PROYECTO PARA CLIENTE · DISEÑO WEB' : 'CLIENT PROJECT · WEB DESIGN'}</p>
          <div class="organization-brand"><img src="/images/projects/multiplo-logo.png" alt="Múltiplo JP" class="organization-logo logo-light" width="84" height="52" loading="lazy" /><h4>Múltiplo JP</h4></div>
          <p>{locale === 'es' ? 'Rediseño de presencia web para una empresa de parqueos automatizados, con navegación revisada, páginas de sistemas y galería de proyectos. Prototipo web y tema de WordPress trabajados según las revisiones del cliente.' : 'Website redesign for an automated parking company, with revised navigation, system pages and a project gallery. Web prototype and WordPress theme work informed by client feedback.'}</p>
          <figure class="organization-media"><a href="/images/projects/multiplo-local-preview.png" target="_blank" rel="noreferrer"><img src="/images/projects/multiplo-local-preview.png" alt={locale === 'es' ? 'Página principal del rediseño de Múltiplo JP' : 'Homepage of the Múltiplo JP redesign'} width="1440" height="1000" loading="lazy" /></a><figcaption>{locale === 'es' ? 'Captura real de la versión local publicada como prototipo web.' : 'Actual screenshot of the local web prototype build.'}</figcaption></figure>
          <a href="https://multiplojps.pages.dev/" target="_blank" rel="noreferrer">{locale === 'es' ? 'Ver sitio web ↗' : 'View website ↗'}</a>
        </article>
        <article class="organization-card">
          <p class="organization-label">{locale === 'es' ? 'EXPERIENCIA PROFESIONAL · IT' : 'PROFESSIONAL EXPERIENCE · IT'}</p>
          <h4>Blue Hawk Technologies</h4>
          <p>{locale === 'es' ? 'Experiencia profesional en soporte técnico, help desk y desarrollo de software. Sistemas corporativos relacionados con operaciones de IT y gestión de activos.' : 'Professional experience in IT support, help desk and software development. Corporate systems related to IT operations and asset management.'}</p>
          <div class="organization-system">
            <div class="organization-brand"><img src="/images/projects/bluehawk-ops-logo.svg" alt="Blue Hawk Ops" class="system-logo" width="48" height="48" loading="lazy" /><h5>Blue Hawk Ops</h5></div>
            <p>{locale === 'es' ? 'Consola NOC de observabilidad, telemetría y reconciliación de infraestructura.' : 'NOC console for observability, telemetry and infrastructure reconciliation.'}</p>
            <div class="org-links">
              <a href="https://ops.bluehawktech.com" target="_blank" rel="noreferrer">{locale === 'es' ? 'Portal corporativo ↗' : 'Corporate portal ↗'}</a>
              <a href="https://github.com/johanBlueHawk/BlueHawk-Ops" target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
            <figure class="organization-media"><a href="/images/projects/ops-local-preview.png" target="_blank" rel="noreferrer"><img src="/images/projects/ops-local-preview.png" alt={locale === 'es' ? 'Consola real de Blue Hawk Ops con laboratorio ficticio' : 'Actual Blue Hawk Ops console with fictional lab data'} width="1440" height="1000" loading="lazy" /></a><figcaption>{locale === 'es' ? 'Interfaz local real · datos sintéticos, sin conexión a clientes.' : 'Actual local interface · synthetic data, no client connection.'}</figcaption></figure>
          </div>
          <div class="organization-system">
            <div class="organization-brand"><img src="/images/projects/bluehawk-inventory-logo.png" alt="Blue Hawk Technologies" class="organization-logo logo-light" width="84" height="48" loading="lazy" /><h5>BlueHawk Inventory</h5></div>
            <p>{locale === 'es' ? 'Plataforma de registro, auditoría, etiquetado QR y trazabilidad de activos tecnológicos.' : 'Technology asset registration, auditing, QR labeling and traceability platform.'}</p>
            <div class="org-links">
              <a href="https://inventory.bluehawktech.com" target="_blank" rel="noreferrer">{locale === 'es' ? 'Portal corporativo ↗' : 'Corporate portal ↗'}</a>
              <a href="https://github.com/johanBlueHawk/bluehawk-inventory" target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
            <figure class="organization-media"><a href="/images/projects/inventory-local-preview.png" target="_blank" rel="noreferrer"><img src="/images/projects/inventory-local-preview.png" alt={locale === 'es' ? 'Panel real de inventario con activos de prueba' : 'Actual inventory dashboard with fictional test assets'} width="1440" height="1000" loading="lazy" /></a><figcaption>{locale === 'es' ? 'Interfaz local real · activos ficticios y auditoría de prueba.' : 'Actual local interface · fictional assets and sample audit activity.'}</figcaption></figure>
          </div>
          <p class="organization-note">{locale === 'es' ? 'Los portales pueden requerir acceso autorizado. No se muestran datos internos de clientes.' : 'Portals may require authorized access. Internal and client data are not shown.'}</p>
        </article>
      </div>
    </section>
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
  .support-grid {grid-template-columns:repeat(2,minmax(0,1fr));margin-top:20px}
  .more-grid {grid-template-columns:repeat(2,minmax(0,1fr))}
  .more-intro {display:flex;align-items:end;justify-content:space-between;gap:15px;margin:56px 0 20px;border-bottom:1px solid #264357;padding-bottom:15px}
  .more-intro h3 {color:#f4f9fc;font-size:25px;letter-spacing:-.03em;font-weight:650}
  .more-intro span {color:#97b1be;font-size:13px}
  @media(max-width:1000px){.support-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media(max-width:680px){.lead-grid,.support-grid,.more-grid{grid-template-columns:1fr}.section-intro{align-items:start}.project-count{font-size:25px}.more-intro{align-items:start;flex-direction:column}.projects-section{padding-top:38px;padding-bottom:38px}}
  .organization-grid {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;align-items:start}
  .organization-card {border:1px solid #315168;border-radius:16px;padding:23px;background:linear-gradient(135deg,rgba(9,28,42,.92),rgba(5,14,25,.93))}
  .organization-card h4 {font-size:1.4rem;line-height:1.2;font-weight:680;color:#fff;margin:9px 0 13px}
  .organization-label {font:650 10px/1.5 "Outfit",sans-serif;text-transform:uppercase;letter-spacing:.11em;color:#75d4f2;margin:0}
  .organization-card p:not(.organization-label) {font-size:14px;line-height:1.65;color:#d4e4ee;margin:0}
  .organization-brand {display:flex;gap:13px;align-items:center;margin:10px 0 13px}
  .organization-brand h4,.organization-brand h5 {margin:0}
  .organization-logo,.system-logo {display:block;object-fit:contain;flex:none;border-radius:8px;padding:5px;background:#0c1a2a;border:1px solid #5b7487}
  .logo-light {background:#f4f8fa}
  .organization-media {margin:14px 0 3px}
  .organization-media a {display:block;min-height:0;margin:0;border:1px solid #315168;border-radius:9px;overflow:hidden;background:#050a11}
  .organization-media img {display:block;width:100%;height:auto;aspect-ratio:36/25;object-fit:contain}
  .organization-media figcaption {color:#a8c0cf;font-size:11px;line-height:1.45;margin-top:7px}
  .organization-system {padding-top:14px;margin-top:14px;border-top:1px solid #29495b}
  .organization-system h5 {color:#fff;font-size:1rem;font-weight:650;margin:0 0 5px}
  .org-links {display:flex;gap:15px;flex-wrap:wrap}
  .organization-card a {display:inline-flex;align-items:center;min-height:44px;margin-top:5px;font-weight:650;font-size:13px;color:#8ce4ff;text-decoration:underline;text-underline-offset:4px}
  .organization-card a:focus-visible {outline:2px solid #7ae1fe;outline-offset:4px}
  .organization-card p.organization-note {margin-top:8px;color:#9eb7c5;font-size:12px}
  @media(max-width:680px){.organization-grid{grid-template-columns:1fr}.organization-card{padding:17px}}
</style>