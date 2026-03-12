import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Istari",
  description: "Guía para los magos del código que buscan dominar las fuerzas de la IA.",
  srcDir: 'docs',
  themeConfig: {
    nav: [
      { text: 'Inicio', link: '/' },
    ],

    sidebar: [
      {
        text: 'Prompt Engineering',
        items: [
          { text: 'Introducción', link: '/prompts' },
          {
            text: 'The Fellowship of the Node',
            collapsed: true,
            items: [
              { text: 'The Manifest', link: '/prompts/overview' },
              { text: 'The Wizard', link: '/prompts/goat' },
              { text: 'The Ring-Bearer', link: '/prompts/architect' },
              { text: 'The Ranger', link: '/prompts/developer' },
              { text: 'The Squire', link: '/prompts/debugger' },
              { text: 'The Elven', link: '/prompts/refactorer' },
              { text: 'The Sentinel', link: '/prompts/reviewer' },
              { text: 'The Warden', link: '/prompts/gatekeeper' },
              { text: 'The Forge-Master', link: '/prompts/devops' },
              { text: 'The Chronicler', link: '/prompts/writer' },
            ]
          },
        ]
      },
      {
        text: 'Fundamentos',
        items: [
          { text: 'Introducción', link: '/overview' },
          { text: 'AGENTS.md', link: '/agents' },
          { text: 'Skills', link: '/skills' },
          { text: 'Para Profundizar', link: '/resources' }
        ]
      },
      {
        text: 'Multi Agentes',
        items: [
          { text: 'Introducción', link: '/coming_soon' },
        ]
      },
      {
        text: 'Spec Driven Development',
        items: [
          { text: 'Introducción', link: '/coming_soon' },
        ]
      },
      {
        text: 'MCP',
        items: [
          { text: 'Introducción', link: '/coming_soon' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
