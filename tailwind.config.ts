/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#1A1410',
        'bg-light': '#F5F0E8',
        'bg-pure-black': '#000000',
        'bg-divider': '#111111',
        'text-dark': '#2A1810',
        'text-light': '#F5F0E8',
        'text-white': '#FFFFFF',
        'accent-warm': '#D4A574',
        'accent-cool': '#8B9DAA',
        'accent-neutral': '#A89984',
        'accent-muted': '#B8A895',
        'detail-navy': '#1A2332',
        'detail-ocean': '#1A2838',
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'],
        garamond: ['var(--font-garamond)', 'serif'],
        source: ['var(--font-source)', 'sans-serif'],
      },
      fontSize: {
        'caption': '11px',
        'poem-sm': '18px',
        'poem': '20px',
        'poem-lg': '24px',
        'display-sm': '28px',
        'display': '32px',
        'display-lg': '36px',
        'display-xl': '42px',
        'title': '48px',
      },
      lineHeight: {
        'tight': '1.4',
        'normal': '1.6',
        'relaxed': '1.8',
        'loose': '1.9',
        'extra': '2.2',
      },
      letterSpacing: {
        'tight': '-0.02em',
        'normal': '0',
        'wide': '0.02em',
        'wider': '0.08em',
        'widest': '0.15em',
      },
    },
  },
};
