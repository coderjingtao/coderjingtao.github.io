import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import './styles/main.css';

import { resumeData, type SkillLevel } from './data/resume';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatRichText(text: string, strongStyle = 'color: var(--r-text-strong);'): string {
  const escaped = escapeHtml(text);
  return escaped.replace(
    /\*\*(.+?)\*\*/g,
    `<strong style="${strongStyle}" class="font-semibold">$1</strong>`
  );
}

function renderLevelBars(level: SkillLevel): string {
  if (level === 'core') {
    return `<span class="level-bars shrink-0" title="Production Core" aria-label="Production Core"><i class="level-bar fill-core"></i><i class="level-bar fill-core"></i><i class="level-bar fill-core"></i></span>`;
  }
  if (level === 'daily') {
    return `<span class="level-bars shrink-0" title="Daily Driver" aria-label="Daily Driver"><i class="level-bar fill-daily"></i><i class="level-bar fill-daily"></i><i class="level-bar"></i></span>`;
  }
  return `<span class="level-bars shrink-0" title="Working Fluency" aria-label="Working Fluency"><i class="level-bar fill-working"></i><i class="level-bar"></i><i class="level-bar"></i></span>`;
}

function renderApp(): string {
  const { profile, highlights, skills, experience, projects, education, certifications } = resumeData;
  const year = new Date().getFullYear();

  const highlightsHtml = highlights
    .map(
      (item) => `
      <div class="surface-inset p-3.5 space-y-1">
        <div class="font-mono-code text-xl sm:text-2xl font-bold tracking-tight tone-text-${item.tone}">
          ${escapeHtml(item.value)}
        </div>
        <div class="text-xs font-medium" style="color: var(--r-text-strong);">${escapeHtml(item.label)}</div>
        <div class="font-mono-code text-xs" style="color: var(--r-text-dim);">${escapeHtml(item.sublabel)}</div>
      </div>`
    )
    .join('');

  const skillFiltersHtml = [
    `<button type="button" class="filter-pill px-3 py-1.5 text-xs font-medium cursor-pointer" data-filter="all" aria-pressed="true">All</button>`,
    ...skills.map(
      (group) =>
        `<button type="button" class="filter-pill px-3 py-1.5 text-xs font-medium cursor-pointer" data-filter="${escapeHtml(group.id)}" aria-pressed="false">${escapeHtml(group.title)}</button>`
    ),
  ].join('');

  const skillGroupsHtml = skills
    .map(
      (group) => `
      <div class="skill-group surface-inset p-4 space-y-3" data-category="${escapeHtml(group.id)}">
        <div class="flex items-center justify-between gap-2">
          <h3 class="font-mono-code text-xs uppercase tracking-wider font-semibold" style="color: var(--r-text-muted);">${escapeHtml(group.title)}</h3>
          <span class="font-mono-code text-xs" style="color: ${group.id === 'ai' ? 'var(--r-cyan-text)' : 'var(--r-text-dim)'};">${escapeHtml(group.tag)}</span>
        </div>
        <ul class="space-y-2.5 text-sm">
          ${group.items
            .map(
              (skill) => `
            <li class="flex items-center justify-between gap-2">
              <span style="color: ${skill.level === 'core' ? 'var(--r-text-strong)' : 'var(--r-text)'};">${escapeHtml(skill.name)}</span>
              ${renderLevelBars(skill.level)}
            </li>`
            )
            .join('')}
        </ul>
      </div>`
    )
    .join('');

  const experienceHtml = experience
    .map(
      (role) => `
      <article class="timeline-node surface-card surface-card-interactive p-6">
        <span class="timeline-dot ${role.current ? 'timeline-dot-current' : 'timeline-dot-past'}" aria-hidden="true"></span>
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="font-display text-lg font-bold tracking-tight" style="color: var(--r-text-strong);">
                ${escapeHtml(role.role)}
              </h3>
              ${
                role.badge
                  ? `<span class="text-xs font-medium px-2 py-0.5 rounded-md tone-badge-indigo">${escapeHtml(role.badge)}</span>`
                  : ''
              }
            </div>
            <p class="text-sm mt-0.5 font-medium" style="color: var(--r-cyan-text);">
              ${escapeHtml(role.company)}
            </p>
          </div>
          <span class="font-mono-code text-xs px-2.5 py-1 rounded-md self-start shrink-0"
                style="background: var(--r-surface-inset); border: 1px solid var(--r-border); color: var(--r-text-muted);">
            ${escapeHtml(role.period)}
          </span>
        </div>

        <ul class="mt-4 space-y-2.5 text-sm leading-relaxed" style="color: var(--r-text);">
          ${role.highlights
            .map(
              (bullet) => `
            <li class="flex gap-2.5">
              <span class="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style="background: var(--r-cyan);"></span>
              <span>${formatRichText(bullet)}</span>
            </li>`
            )
            .join('')}
        </ul>

        <div class="mt-4 pt-4 border-t flex flex-wrap gap-2" style="border-color: var(--r-border);">
          ${role.tech.map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join('')}
        </div>
      </article>`
    )
    .join('');

  const projectsHtml = projects
    .map(
      (project) => `
      <article class="surface-card surface-card-interactive p-6">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="font-mono-code text-xs font-bold px-2 py-0.5 rounded tone-badge-cyan">
                ${escapeHtml(project.number)}
              </span>
              <h3 class="font-display text-base sm:text-lg font-bold tracking-tight" style="color: var(--r-text-strong);">
                ${escapeHtml(project.name)}
              </h3>
            </div>
            <p class="text-xs font-mono-code" style="color: var(--r-text-dim);">
              ${escapeHtml(project.context)}
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <span class="font-mono-code text-xs px-2.5 py-1 rounded-md font-medium tone-badge-${project.badgeTone}">
              ${escapeHtml(project.badge)}
            </span>
            ${
              project.link
                ? `<a href="${escapeHtml(project.link.url)}" target="_blank" rel="noopener noreferrer" class="btn-ghost px-2.5 py-1 text-xs inline-flex items-center gap-1">${escapeHtml(project.link.label)} ↗</a>`
                : ''
            }
          </div>
        </div>

        <p class="text-sm mt-3 leading-relaxed" style="color: var(--r-text-muted);">
          ${formatRichText(project.summary)}
        </p>

        ${
          project.highlights && project.highlights.length > 0
            ? `<ul class="mt-3 space-y-1.5 text-sm leading-relaxed" style="color: var(--r-text);">
                ${project.highlights
                  .map(
                    (bullet) => `
                  <li class="flex gap-2.5">
                    <span class="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style="background: var(--r-indigo);"></span>
                    <span>${formatRichText(bullet)}</span>
                  </li>`
                  )
                  .join('')}
              </ul>`
            : ''
        }

        <div class="mt-4 flex flex-wrap gap-2">
          ${project.tech.map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join('')}
        </div>
      </article>`
    )
    .join('');

  const educationHtml = education
    .map(
      (edu, index) => `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${index > 0 ? 'pt-4 border-t' : ''}" style="${index > 0 ? 'border-color: var(--r-border);' : ''}">
        <div class="space-y-0.5">
          <h3 class="font-display text-base font-bold" style="color: var(--r-text-strong);">
            ${escapeHtml(edu.institution)}
          </h3>
          <p class="text-sm" style="color: var(--r-text-muted);">${escapeHtml(edu.degree)}</p>
        </div>
        <span class="font-mono-code text-xs px-2.5 py-1 rounded-md self-start sm:self-center shrink-0"
              style="background: var(--r-surface-inset); border: 1px solid var(--r-border); color: var(--r-text-muted);">
          ${escapeHtml(edu.period)}
        </span>
      </div>`
    )
    .join('');

  const certificationsHtml = certifications
    .map((cert) => `<span class="tech-chip">${escapeHtml(cert)}</span>`)
    .join('');

  /* ATS Monochrome Sheet HTML (Single Source of Truth) */
  const atsSkillsHtml = skills
    .map(
      (group) =>
        `<p><strong>${escapeHtml(group.title)}:</strong> ${escapeHtml(group.atsSummary)}</p>`
    )
    .join('');

  const atsExperienceHtml = experience
    .map(
      (role) => `
      <div class="ats-role">
        <div class="flex flex-wrap justify-between items-baseline gap-2">
          <strong class="text-[13.5px] text-[#111111]">${escapeHtml(role.role)} — ${escapeHtml(role.company)}</strong>
          <span class="font-mono-code text-xs text-[#444444]">${escapeHtml(role.period)}</span>
        </div>
        <ul class="list-disc pl-5 mt-1 space-y-1 leading-relaxed">
          ${role.highlights
            .map((b) => `<li>${formatRichText(b, 'color: #111111;')}</li>`)
            .join('')}
        </ul>
      </div>`
    )
    .join('');

  const atsProjectsHtml = projects
    .map(
      (project) => `
      <div class="ats-project">
        <div class="flex flex-wrap justify-between items-baseline gap-2">
          <strong class="text-[#111111]">${escapeHtml(project.name)} (${escapeHtml(project.context)})</strong>
          <span class="font-mono-code text-[11px] text-[#444444]">${escapeHtml(project.tech.slice(0, 6).join(' · '))}</span>
        </div>
        <p class="mt-0.5 leading-relaxed">${formatRichText(project.summary, 'color: #111111;')}</p>
        ${
          project.highlights && project.highlights.length > 0
            ? `<ul class="list-disc pl-5 mt-1 space-y-0.5 leading-relaxed">
                ${project.highlights
                  .map((b) => `<li>${formatRichText(b, 'color: #111111;')}</li>`)
                  .join('')}
              </ul>`
            : ''
        }
      </div>`
    )
    .join('');

  const atsEducationHtml = education
    .map(
      (edu) => `
      <div class="flex flex-wrap justify-between items-baseline gap-2">
        <div><strong class="text-[#111111]">${escapeHtml(edu.institution)}</strong> — ${escapeHtml(edu.degree)}</div>
        <span class="font-mono-code text-xs text-[#444444]">${escapeHtml(edu.period)}</span>
      </div>`
    )
    .join('');

  return `
  <div id="resumeApp" class="resume-root" data-mode="web">
    <!-- Sticky Utility Header -->
    <header class="sticky-bar sticky top-0 z-30 no-print">
      <div class="max-w-[980px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <a href="#top" class="flex items-center gap-2.5 shrink-0">
          <span class="nav-logo w-8 h-8 rounded-lg flex items-center justify-center font-mono-code text-xs font-bold tracking-tight">
            ${escapeHtml(profile.monogram)}
          </span>
          <span class="font-display font-semibold text-sm tracking-tight" style="color: var(--r-text-strong);">
            ${escapeHtml(profile.name)}
          </span>
          <span class="hidden md:inline-block font-mono-code text-xs px-1.5 py-0.5 rounded"
                style="background: var(--r-surface-inset); border: 1px solid var(--r-border); color: var(--r-text-dim);">
            SWE / AI
          </span>
        </a>

        <nav aria-label="Resume sections" class="web-nav-links hidden md:flex items-center gap-6 text-xs font-medium" style="color: var(--r-text-muted);">
          <a href="#skills" class="hover:opacity-100 transition-opacity" style="color: inherit;">Skills</a>
          <a href="#experience" class="hover:opacity-100 transition-opacity" style="color: inherit;">Experience</a>
          <a href="#projects" class="hover:opacity-100 transition-opacity" style="color: inherit;">Projects</a>
          <a href="#education" class="hover:opacity-100 transition-opacity" style="color: inherit;">Education</a>
        </nav>

        <div class="flex items-center gap-2">
          <button id="atsToggleBtn" type="button" aria-pressed="false"
                  class="btn-ghost h-8 px-2.5 sm:px-3 text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer">
            <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="8" y1="13" x2="16" y2="13"/>
              <line x1="8" y1="17" x2="13" y2="17"/>
            </svg>
            <span id="atsToggleLabel">ATS Print Preview</span>
          </button>

          <button id="themeToggleBtn" type="button" aria-label="Switch to dark mode"
                  class="btn-ghost h-8 w-8 inline-flex items-center justify-center cursor-pointer" title="Toggle Light / Dark theme">
            <svg id="iconSun" class="w-4 h-4 hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4"/>
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
            </svg>
            <svg id="iconMoon" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          </button>

          <button id="printBtn" type="button"
                  class="btn-cyan h-8 px-2.5 sm:px-3.5 text-xs inline-flex items-center gap-1.5 cursor-pointer">
            <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="6 9 6 2 18 2 18 9"/>
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
              <rect x="6" y="14" width="12" height="8"/>
            </svg>
            <span class="hidden sm:inline">Print / Save PDF</span>
            <span class="sm:hidden">PDF</span>
          </button>
        </div>
      </div>
    </header>

    <!-- MODE 1: INTERACTIVE WEB RESUME -->
    <main id="top" class="web-view relative z-10 max-w-[980px] mx-auto px-4 sm:px-6 pt-8 pb-16 space-y-10">

      <!-- MODULE 1: HERO PROFILE & CAREER HIGHLIGHTS -->
      <section aria-label="Profile and career highlights" class="reveal reveal-d1 grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-7 surface-card p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div class="space-y-4">
            <div class="flex flex-wrap items-center gap-2">
              <span class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium tone-badge-emerald">
                <span class="status-dot" aria-hidden="true"></span>
                ${escapeHtml(profile.availability)}
              </span>
              <span class="font-mono-code text-xs px-2.5 py-1 rounded-full"
                    style="background: var(--r-surface-inset); border: 1px solid var(--r-border); color: var(--r-text-muted);">
                ${escapeHtml(profile.experienceYears)}
              </span>
            </div>

            <div class="flex items-center gap-4 pt-1">
              <div class="monogram-badge shrink-0">
                <div class="monogram-inner w-14 h-14 flex items-center justify-center font-mono-code text-lg font-bold tracking-tight">
                  ${escapeHtml(profile.monogram)}
                </div>
              </div>
              <div class="min-w-0">
                <h1 class="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight" style="color: var(--r-text-strong);">
                  ${escapeHtml(profile.name)}
                </h1>
                <p class="text-sm sm:text-base font-medium mt-0.5" style="color: var(--r-cyan-text);">
                  ${escapeHtml(profile.title)}
                </p>
                <p class="text-xs mt-1 inline-flex items-center gap-1.5" style="color: var(--r-text-muted);">
                  <svg class="w-3.5 h-3.5 shrink-0" style="color: var(--r-cyan-text);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span>${escapeHtml(profile.location)}</span>
                </p>
              </div>
            </div>

            <p class="text-sm leading-relaxed" style="color: var(--r-text-muted);">
              ${formatRichText(profile.summary)}
            </p>
          </div>

          <!-- Contact Links -->
          <div class="flex flex-wrap items-center gap-2 pt-1">
            <button id="copyEmailBtn" type="button" data-email="${escapeHtml(profile.email)}"
                    class="btn-ghost h-9 px-3 text-xs font-mono-code inline-flex items-center gap-2 cursor-pointer">
              <svg class="w-3.5 h-3.5 shrink-0" style="color: var(--r-cyan-text);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
              <span id="copyEmailText">${escapeHtml(profile.email)}</span>
            </button>

            <a href="${escapeHtml(profile.github.url)}" target="_blank" rel="noopener noreferrer"
               class="btn-ghost h-9 px-3 text-xs font-medium inline-flex items-center gap-1.5">
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.95c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.7 5.39-5.26 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
              </svg>
              GitHub
            </a>

            <a href="${escapeHtml(profile.linkedin.url)}" target="_blank" rel="noopener noreferrer"
               class="btn-ghost h-9 px-3 text-xs font-medium inline-flex items-center gap-1.5">
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
              LinkedIn
            </a>
          </div>
        </div>

        <!-- Right: Compact Career Highlights Panel -->
        <div class="lg:col-span-5 surface-card p-6 flex flex-col justify-between gap-4">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <svg class="w-3.5 h-3.5" style="color: var(--r-cyan-text);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
              <span class="font-mono-code text-xs uppercase tracking-wider font-medium" style="color: var(--r-cyan-text);">
                CAREER HIGHLIGHTS
              </span>
            </div>
            <span class="font-mono-code text-xs" style="color: var(--r-text-dim);">Key Impact</span>
          </div>

          <div class="grid grid-cols-2 gap-3">
            ${highlightsHtml}
          </div>

          <div class="pt-2 border-t flex flex-wrap items-center justify-between gap-2 text-xs" style="border-color: var(--r-border);">
            <span style="color: var(--r-text-muted);">Core Focus</span>
            <span class="font-mono-code" style="color: var(--r-text-strong);">${escapeHtml(profile.coreFocus)}</span>
          </div>
        </div>
      </section>

      <!-- MODULE 2: TECHNICAL SKILLS -->
      <section id="skills" aria-labelledby="skills-heading" class="reveal reveal-d2 scroll-mt-20">
        <div class="surface-card p-6 sm:p-7 space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div class="font-mono-code text-xs uppercase tracking-wider font-medium" style="color: var(--r-cyan-text);">
                TECHNICAL SIGNAL
              </div>
              <h2 id="skills-heading" class="font-display text-xl font-bold tracking-tight mt-1" style="color: var(--r-text-strong);">
                Technical Skills
              </h2>
            </div>

            <div class="flex flex-wrap items-center gap-4 text-xs" style="color: var(--r-text-muted);">
              <span class="inline-flex items-center gap-1.5">
                <span class="level-bars" aria-hidden="true"><i class="level-bar fill-core"></i><i class="level-bar fill-core"></i><i class="level-bar fill-core"></i></span>
                Production Core
              </span>
              <span class="inline-flex items-center gap-1.5">
                <span class="level-bars" aria-hidden="true"><i class="level-bar fill-daily"></i><i class="level-bar fill-daily"></i><i class="level-bar"></i></span>
                Daily Driver
              </span>
              <span class="inline-flex items-center gap-1.5">
                <span class="level-bars" aria-hidden="true"><i class="level-bar fill-working"></i><i class="level-bar"></i><i class="level-bar"></i></span>
                Working Fluency
              </span>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter skills by category">
            ${skillFiltersHtml}
          </div>

          <div id="skillGrid" class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            ${skillGroupsHtml}
          </div>
        </div>
      </section>

      <!-- MODULE 3: WORK EXPERIENCE -->
      <section id="experience" aria-labelledby="experience-heading" class="reveal reveal-d3 scroll-mt-20 space-y-5">
        <div class="flex items-end justify-between gap-3">
          <div>
            <div class="font-mono-code text-xs uppercase tracking-wider font-medium" style="color: var(--r-cyan-text);">
              CAREER HISTORY
            </div>
            <h2 id="experience-heading" class="font-display text-xl font-bold tracking-tight mt-1" style="color: var(--r-text-strong);">
              Work Experience
            </h2>
          </div>
          <span class="font-mono-code text-xs" style="color: var(--r-text-dim);">2006 — Present</span>
        </div>

        <div class="timeline-track space-y-5">
          ${experienceHtml}
        </div>
      </section>

      <!-- MODULE 4: SELECTED PROJECTS -->
      <section id="projects" aria-labelledby="projects-heading" class="reveal reveal-d4 scroll-mt-20 space-y-5">
        <div class="flex items-end justify-between gap-3">
          <div>
            <div class="font-mono-code text-xs uppercase tracking-wider font-medium" style="color: var(--r-cyan-text);">
              SELECTED PROJECTS
            </div>
            <h2 id="projects-heading" class="font-display text-xl font-bold tracking-tight mt-1" style="color: var(--r-text-strong);">
              Selected Projects
            </h2>
          </div>
          <span class="font-mono-code text-xs" style="color: var(--r-text-dim);">${projects.length} projects</span>
        </div>

        <div class="space-y-4">
          ${projectsHtml}
        </div>
      </section>

      <!-- MODULE 5: EDUCATION & CERTIFICATIONS -->
      <section id="education" aria-labelledby="education-heading" class="reveal reveal-d5 scroll-mt-20 space-y-5">
        <div>
          <div class="font-mono-code text-xs uppercase tracking-wider font-medium" style="color: var(--r-cyan-text);">
            EDUCATION &amp; CREDENTIALS
          </div>
          <h2 id="education-heading" class="font-display text-xl font-bold tracking-tight mt-1" style="color: var(--r-text-strong);">
            Education &amp; Certifications
          </h2>
        </div>

        <div class="surface-card p-6 space-y-4">
          ${educationHtml}

          <div class="pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3" style="border-color: var(--r-border);">
            <span class="font-mono-code text-xs uppercase tracking-wider font-semibold" style="color: var(--r-text-muted);">
              Certifications
            </span>
            <div class="flex flex-wrap gap-2">
              ${certificationsHtml}
            </div>
          </div>
        </div>
      </section>

      <!-- MINIMAL FOOTER -->
      <footer class="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style="border-color: var(--r-border); color: var(--r-text-dim);">
        <div class="font-mono-code">© ${year} ${escapeHtml(profile.name)} · Dual-Mode Web &amp; ATS Resume</div>
        <div class="flex items-center gap-4">
          <button type="button" id="footerAtsBtn" class="hover:underline cursor-pointer" style="color: var(--r-cyan-text);">Open ATS Print Preview</button>
          <a href="#top" class="hover:underline" style="color: var(--r-text-muted);">Back to top ↑</a>
        </div>
      </footer>
    </main>

    <!-- MODE 2: ATS MONOCHROME A4 PRINT PREVIEW -->
    <section class="ats-view relative z-10 max-w-[920px] mx-auto px-4 sm:px-6 py-8 space-y-5" aria-label="ATS Monochrome Print Preview">
      <div class="no-print surface-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 tone-badge-indigo">
        <div class="flex items-center gap-2.5 text-xs sm:text-sm" style="color: var(--r-text-strong);">
          <span class="w-2 h-2 rounded-full shrink-0" style="background: var(--r-indigo);"></span>
          <span>A4 / Letter Monochrome ATS Preview — exact layout exported via Print / Save PDF</span>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button id="backToWebBtn" type="button" class="btn-ghost h-8 px-3 text-xs font-medium cursor-pointer">
            ← Back to Web Resume
          </button>
          <button id="atsPrintBtn" type="button" class="btn-cyan h-8 px-3.5 text-xs cursor-pointer">
            Print / Save PDF
          </button>
        </div>
      </div>

      <article class="ats-sheet">
        <header class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b-2 border-[#111111]">
          <div>
            <h1 class="font-display text-2xl font-bold tracking-tight text-[#111111]">${escapeHtml(profile.name)}</h1>
            <p class="text-[13px] font-semibold text-[#222222] mt-0.5">${escapeHtml(profile.title)}</p>
          </div>
          <div class="text-[11.5px] font-mono-code text-[#333333] sm:text-right space-y-0.5">
            <div>${escapeHtml(profile.location)} · ${escapeHtml(profile.email)}</div>
            <div>${escapeHtml(profile.linkedin.label)} · ${escapeHtml(profile.github.label)}</div>
          </div>
        </header>

        <h2>Summary</h2>
        <p class="text-[12.5px] leading-relaxed text-[#222222]">
          ${formatRichText(profile.summary, 'color: #111111;')}
        </p>

        <h2>Technical Skills</h2>
        <div class="space-y-1 text-[12.5px] leading-relaxed text-[#222222]">
          ${atsSkillsHtml}
        </div>

        <h2>Work Experience</h2>
        <div class="space-y-3.5 text-[12.5px] text-[#222222]">
          ${atsExperienceHtml}
        </div>

        <h2>Selected Projects</h2>
        <div class="space-y-3 text-[12.5px] text-[#222222]">
          ${atsProjectsHtml}
        </div>

        <h2>Education &amp; Certifications</h2>
        <div class="space-y-1.5 text-[12.5px] text-[#222222]">
          ${atsEducationHtml}
          <p class="pt-1"><strong>Certifications:</strong> ${escapeHtml(certifications.join(' · '))}</p>
        </div>
      </article>
    </section>
  </div>`;
}

function mount(): void {
  const root = document.getElementById('app');
  if (!root) return;
  root.innerHTML = renderApp();

  const app = document.getElementById('resumeApp') as HTMLElement;
  const themeToggleBtn = document.getElementById('themeToggleBtn') as HTMLButtonElement;
  const iconSun = document.getElementById('iconSun') as HTMLElement;
  const iconMoon = document.getElementById('iconMoon') as HTMLElement;
  const atsToggleBtn = document.getElementById('atsToggleBtn') as HTMLButtonElement;
  const atsToggleLabel = document.getElementById('atsToggleLabel') as HTMLElement;
  const backToWebBtn = document.getElementById('backToWebBtn') as HTMLButtonElement;
  const footerAtsBtn = document.getElementById('footerAtsBtn') as HTMLButtonElement;
  const printBtn = document.getElementById('printBtn') as HTMLButtonElement;
  const atsPrintBtn = document.getElementById('atsPrintBtn') as HTMLButtonElement;
  const copyEmailBtn = document.getElementById('copyEmailBtn') as HTMLButtonElement;
  const copyEmailText = document.getElementById('copyEmailText') as HTMLElement;
  const filterPills = document.querySelectorAll<HTMLButtonElement>('.filter-pill');
  const skillGroups = document.querySelectorAll<HTMLElement>('.skill-group');
  const colorSchemeMeta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');

  function syncThemeIcons(theme: 'light' | 'dark'): void {
    const isDark = theme === 'dark';
    iconSun.classList.toggle('hidden', !isDark);
    iconMoon.classList.toggle('hidden', isDark);
    themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  function applyTheme(theme: 'light' | 'dark', persist = true): void {
    document.documentElement.dataset.theme = theme;
    if (colorSchemeMeta) colorSchemeMeta.content = theme;
    syncThemeIcons(theme);
    if (persist) {
      try {
        localStorage.setItem('resume-theme', theme);
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }
    }
  }

  const initialTheme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  syncThemeIcons(initialTheme);

  themeToggleBtn.addEventListener('click', () => {
    const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    applyTheme(current === 'light' ? 'dark' : 'light');
  });

  window.addEventListener('storage', (event) => {
    if (event.key === 'resume-theme' && (event.newValue === 'light' || event.newValue === 'dark')) {
      applyTheme(event.newValue, false);
    }
  });

  function setMode(mode: 'web' | 'ats'): void {
    app.dataset.mode = mode;
    const isAts = mode === 'ats';
    atsToggleBtn.setAttribute('aria-pressed', String(isAts));
    atsToggleLabel.textContent = isAts ? 'Exit ATS Preview' : 'ATS Print Preview';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  atsToggleBtn.addEventListener('click', () => {
    setMode(app.dataset.mode === 'ats' ? 'web' : 'ats');
  });
  backToWebBtn.addEventListener('click', () => setMode('web'));
  footerAtsBtn.addEventListener('click', () => setMode('ats'));

  const triggerPrint = () => window.print();
  printBtn.addEventListener('click', triggerPrint);
  atsPrintBtn.addEventListener('click', triggerPrint);

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const target = pill.dataset.filter ?? 'all';
      filterPills.forEach((p) => p.setAttribute('aria-pressed', String(p === pill)));
      skillGroups.forEach((group) => {
        const show = target === 'all' || group.dataset.category === target;
        group.classList.toggle('is-hidden', !show);
      });
    });
  });

  let copyTimer: number | undefined;
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email ?? '';
    try {
      await navigator.clipboard.writeText(email);
      copyEmailText.textContent = 'Copied to clipboard ✓';
    } catch {
      copyEmailText.textContent = email;
    }
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copyEmailText.textContent = email;
    }, 1800);
  });
}

mount();
