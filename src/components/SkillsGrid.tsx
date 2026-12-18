import type { IconType } from 'react-icons'
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiHtml5,
  SiCss,
  SiMysql,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiNextdotjs,
  SiDiagramsdotnet,
  SiFigma,
  SiVitest,
  SiEslint,
  SiGithubactions,
  SiDocker,
} from 'react-icons/si'
import { skills, type SkillIcon } from '../data/resume'

const skillMeta: Record<SkillIcon, { Icon: IconType; color: string }> = {
  typescript:    { Icon: SiTypescript,     color: '#3178C6' },
  javascript:    { Icon: SiJavascript,     color: '#F7DF1E' },
  python:        { Icon: SiPython,         color: '#3776AB' },
  html:          { Icon: SiHtml5,          color: '#E34F26' },
  css:           { Icon: SiCss,           color: '#1572B6' },
  mysql:         { Icon: SiMysql,          color: '#4479A1' },
  postgresql:    { Icon: SiPostgresql,     color: '#4169E1' },

  react:         { Icon: SiReact,          color: '#61DAFB' },
  tailwind:      { Icon: SiTailwindcss,    color: '#06B6D4' },
  bootstrap:     { Icon: SiBootstrap,      color: '#7952B3' },
  node:          { Icon: SiNodedotjs,      color: '#5FA04E' },
  nextjs:        { Icon: SiNextdotjs,      color: '#A3A3A3' }, // light grey so it's visible on dark bg

  drawio:        { Icon: SiDiagramsdotnet, color: '#F08705' },
  figma:         { Icon: SiFigma,          color: '#F24E1E' },

  vitest:        { Icon: SiVitest,         color: '#6E9F18' },
  eslint:        { Icon: SiEslint,         color: '#4B32C3' },
  githubactions: { Icon: SiGithubactions,  color: '#2088FF' },
  docker:        { Icon: SiDocker,         color: '#2496ED' },
}

export default function SkillsGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {skills.map((group) => (
        <div key={group.title} className="card p-6">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-flame-600 dark:text-flame-400">
            {group.title}
          </h3>

          <ul className="flex flex-wrap gap-2">
            {group.items.map(({ name, icon }) => {
              const { Icon, color } = skillMeta[icon]
              return (
                <li
                  key={name}
                  className="group flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:border-flame-500/40 hover:text-flame-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-flame-400"
                >
                  <Icon
                    className="h-4 w-4 shrink-0"
                    style={{ color }}
                    aria-hidden="true"
                  />
                  <span>{name}</span>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}