/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        
        company: {
          primary: "hsl(var(--company-primary))",
          "primary-hover": "hsl(var(--company-primary-hover))",
          secondary: "hsl(var(--company-secondary))",
        },
        
        gray: {
          50: "hsl(var(--gray-50))",
          100: "hsl(var(--gray-100))",
          600: "hsl(var(--gray-600))",
          800: "hsl(var(--gray-800))",
          900: "hsl(var(--gray-900))",
        },
        
        green: {
          500: "hsl(var(--company-secondary))",
          600: "hsl(var(--company-primary))",
          700: "hsl(var(--company-primary-hover))",
        },
        
        white: "hsl(var(--white))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'Arial', 'Helvetica', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}
