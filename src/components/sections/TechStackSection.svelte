<script lang="ts">
  import { inview } from 'svelte-inview';
  import { fly } from 'svelte/transition';
  import { translations, techCategoriesData } from '../../../data/translations';
  import LayoutTemplate from 'lucide-svelte/icons/layout-template';
  import Server from 'lucide-svelte/icons/server';
  import Database from 'lucide-svelte/icons/database';
  import Cloud from 'lucide-svelte/icons/cloud';
  
  export let locale: 'en' | 'es' = 'en';
  $: t = translations[locale];
  
  let visible = false;

  // Brand SVGs are served locally: Devicon v2.16.0, Simple Icons, and the official TanStack/Neon repositories.
  const categories = [
    {
      id: "frontend",
      icon: LayoutTemplate,
      color: "text-cyan-400",
      border: "hover:border-cyan-500/30",
      items: [
        { name: "TypeScript", dot: "bg-blue-500", logo: "/images/tech/typescript.svg" },
        { name: "React", dot: "bg-cyan-400", logo: "/images/tech/react.svg" },
        { name: "Next.js", dot: "bg-white", logo: "/images/tech/nextdotjs.svg" },
        { name: "Angular", dot: "bg-pink-500", logo: "/images/tech/angular.svg" },
        { name: "TanStack Start", dot: "bg-white", logo: "/images/tech/tanstack.svg" },
        { name: "Svelte", dot: "bg-orange-500", logo: "/images/tech/svelte.png" },
        { name: "Tailwind CSS", dot: "bg-cyan-500", logo: "/images/tech/tailwindcss.svg" }
      ]
    },
    {
      id: "backend",
      icon: Server,
      color: "text-emerald-400",
      border: "hover:border-emerald-500/30",
      items: [
        { name: "C#", dot: "bg-green-600", logo: "/images/tech/csharp-original.svg" },
        { name: ".NET", dot: "bg-violet-600", logo: "/images/tech/dot-net-original.svg" },
        { name: "Spring Boot", dot: "bg-green-500", logo: "/images/tech/spring-original.svg" },
        { name: "Node.js", dot: "bg-green-500", logo: "/images/tech/nodedotjs.svg" },
        { name: "Go", dot: "bg-cyan-500", logo: "/images/tech/go.svg" },
        { name: "FastAPI", dot: "bg-emerald-500", logo: "/images/tech/fastapi.svg" },
        { name: "REST APIs", dot: "bg-pink-500", logo: "/images/tech/postman.svg" }
      ]
    },
    {
      id: "database",
      icon: Database,
      color: "text-violet-400",
      border: "hover:border-violet-500/30",
      items: [
        { name: "SQL Server", dot: "bg-red-500", logo: "/images/tech/microsoftsqlserver-plain.svg" },
        { name: "PostgreSQL", dot: "bg-blue-400", logo: "/images/tech/postgresql.svg" },
        { name: "MySQL", dot: "bg-blue-400", logo: "/images/tech/mysql.svg" },
        { name: "Neon", dot: "bg-emerald-400", logo: "/images/tech/neon.svg" },
        { name: "EF Core", dot: "bg-violet-500", logo: "/images/tech/dotnet.svg" },
        { name: "Sequelize", dot: "bg-sky-400", logo: "/images/tech/sequelize.svg" },
        { name: "Prisma", dot: "bg-white", logo: "/images/tech/prisma.svg" },
        { name: "SQLAlchemy", dot: "bg-slate-300", logo: "/images/tech/sqlalchemy.svg" }
      ]
    },
    {
      id: "devops",
      icon: Cloud,
      color: "text-orange-400",
      border: "hover:border-orange-500/30",
      items: [
        { name: "Azure", dot: "bg-blue-600", logo: "/images/tech/azure.png" },
        { name: "AWS", dot: "bg-orange-400", logo: "/images/tech/aws2.png" },
        { name: "Docker", dot: "bg-blue-500", logo: "/images/tech/docker.png" },
        { name: "Git & GitHub", dot: "bg-white", logo: "/images/tech/git.png" },
        { name: "Terraform", dot: "bg-violet-500", logo: "/images/tech/terraform.svg" },
        { name: "n8n", dot: "bg-pink-500", logo: "/images/tech/n8n.svg" }
      ]
    }
  ];
</script>

<section id="stack" class="relative z-10 px-5 py-20 sm:px-6 sm:py-24 max-w-7xl mx-auto border-t border-white/5">
  <div 
    use:inview={{ unobserveOnEnter: true, rootMargin: '-100px' }}
    on:inview_enter={() => visible = true}
  >
    {#if visible}
      <div in:fly={{ y: 30, duration: 800 }}>
        <!-- Header -->
        <div class="mb-12">
          <h3 class="text-xs font-bold tracking-widest uppercase text-white/40 mb-2">{t.techStackLabel}</h3>
          <h2 class="text-3xl md:text-5xl font-bold text-white mb-6 display-type" style="text-transform: uppercase;">{t.techTitle}</h2>
          <p class="text-white/60 text-sm md:text-base max-w-2xl leading-relaxed" style="font-family: 'Outfit', sans-serif;">
            {locale === 'en' ? 'I also integrate agentic AI tools like Claude Code and Cursor, alongside n8n automation, into my workflow to accelerate development and focus on architecture.' : 'También integro herramientas de IA agéntica como Claude Code y Cursor, junto con automatizaciones de n8n, en mi flujo de trabajo para acelerar el desarrollo y enfocarme en la arquitectura.'}
          </p>
        </div>

        <!-- Bento Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {#each categories as category, i}
            <div 
              class="bg-[#0b101e] border border-white/5 rounded-2xl p-6 {category.border} transition-all duration-300 group flex flex-col h-full hover:shadow-[0_0_30px_rgba(255,255,255,0.03)] hover:-translate-y-1"
              in:fly={{ y: 30, duration: 600, delay: 100 + (i * 100) }}
            >
              <div class="flex items-center gap-4 mb-6">
                <div class="p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors">
                  <svelte:component this={category.icon} class="w-6 h-6 {category.color}" />
                </div>
                <h4 class="text-lg font-bold text-white display-type" style="text-transform: uppercase;">{techCategoriesData[category.id][locale]}</h4>
              </div>
              
              <div class="flex flex-col gap-3 flex-grow">
                {#each category.items as item}
                  <div class="flex items-center gap-3 p-2 -mx-2 rounded-lg hover:bg-white/5 transition-colors">
                    {#if item.logo}
                      <div class="w-5 h-5 shrink-0 flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                        <img src={item.logo} alt="" aria-hidden="true" loading="lazy" decoding="async" class="max-w-full max-h-full object-contain" />
                      </div>
                    {:else}
                      <div class="w-2 h-2 rounded-full {item.dot} shadow-[0_0_8px_currentColor] opacity-80"></div>
                    {/if}
                    <span class="text-sm font-medium text-white/70 group-hover:text-white/90 transition-colors">{item.name}</span>
                  </div>
                {/each}
              </div>
            </div>
          {/each}
        </div>
      </div>
    {/if}
  </div>
</section>
