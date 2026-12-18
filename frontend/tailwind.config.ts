import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // ── Exact Stitch design tokens ──────────────────────────────────────
        'primary':                    '#006c49',
        'on-primary':                 '#ffffff',
        'primary-container':          '#10b981',
        'on-primary-container':       '#00422b',
        'primary-fixed':              '#6ffbbe',
        'primary-fixed-dim':          '#4edea3',
        'on-primary-fixed':           '#002113',
        'on-primary-fixed-variant':   '#005236',
        'inverse-primary':            '#4edea3',
        'surface-tint':               '#006c49',

        'secondary':                  '#0058be',
        'on-secondary':               '#ffffff',
        'secondary-container':        '#2170e4',
        'on-secondary-container':     '#fefcff',
        'secondary-fixed':            '#d8e2ff',
        'secondary-fixed-dim':        '#adc6ff',
        'on-secondary-fixed':         '#001a42',
        'on-secondary-fixed-variant': '#004395',

        'tertiary':                   '#855300',
        'on-tertiary':                '#ffffff',
        'tertiary-container':         '#e29100',
        'on-tertiary-container':      '#523200',
        'tertiary-fixed':             '#ffddb8',
        'tertiary-fixed-dim':         '#ffb95f',
        'on-tertiary-fixed':          '#2a1700',
        'on-tertiary-fixed-variant':  '#653e00',

        'background':                 '#f8f9ff',
        'on-background':              '#0b1c30',
        'surface':                    '#f8f9ff',
        'on-surface':                 '#0b1c30',
        'surface-variant':            '#d3e4fe',
        'on-surface-variant':         '#3c4a42',
        'surface-container-lowest':   '#ffffff',
        'surface-container-low':      '#eff4ff',
        'surface-container':          '#e5eeff',
        'surface-container-high':     '#dce9ff',
        'surface-container-highest':  '#d3e4fe',
        'surface-dim':                '#cbdbf5',
        'surface-bright':             '#f8f9ff',
        'inverse-surface':            '#213145',
        'inverse-on-surface':         '#eaf1ff',

        'outline':                    '#6c7a71',
        'outline-variant':            '#bbcabf',

        'error':                      '#ba1a1a',
        'on-error':                   '#ffffff',
        'error-container':            '#ffdad6',
        'on-error-container':         '#93000a',
      },

      spacing: {
        'margin-mobile':  '16px',
        'margin-desktop': '40px',
        'unit':           '8px',
        'stack-sm':       '8px',
        'stack-md':       '16px',
        'stack-lg':       '32px',
        'gutter':         '24px',
        'container-max':  '1200px',
      },

      borderRadius: {
        DEFAULT: '0.25rem',
        lg:      '0.5rem',
        xl:      '0.75rem',
        '2xl':   '1rem',
        '3xl':   '1.5rem',
        full:    '9999px',
      },

      fontFamily: {
        'display':          ['Lexend', 'sans-serif'],
        'headline-lg':      ['Lexend', 'sans-serif'],
        'headline-md':      ['Lexend', 'sans-serif'],
        'body-lg':          ['Plus Jakarta Sans', 'sans-serif'],
        'body-md':          ['Plus Jakarta Sans', 'sans-serif'],
        'label-md':         ['Plus Jakarta Sans', 'sans-serif'],
        'label-sm':         ['Plus Jakarta Sans', 'sans-serif'],
      },

      fontSize: {
        'display':       ['48px', { lineHeight: '56px', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-lg':   ['32px', { lineHeight: '40px', letterSpacing: '-0.01em', fontWeight: '600' }],
        'headline-md':   ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'body-lg':       ['18px', { lineHeight: '28px', fontWeight: '400' }],
        'body-md':       ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'label-md':      ['14px', { lineHeight: '20px', letterSpacing: '0.05em', fontWeight: '600' }],
        'label-sm':      ['12px', { lineHeight: '16px', fontWeight: '500' }],
      },

      boxShadow: {
        'soft':    '0px 4px 20px rgba(0,0,0,0.04)',
        'card':    '0px 2px 8px rgba(0,0,0,0.06)',
        'elevated':'0px 8px 32px rgba(0,0,0,0.10)',
      },

      transitionProperty: {
        'theme': 'background-color, color, border-color, fill, stroke',
      },
    },
  },
  plugins: [],
}

export default config
