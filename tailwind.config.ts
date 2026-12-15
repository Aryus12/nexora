import type { Config } from 'tailwindcss';
const config: Config = {
  content:['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme:{
    extend:{
      colors:{
        navy:'#101D35',
        blue:'#2563EB',
        teal:'#13B8A6',
        'light-gray':'#F5F7FA',
        'secondary-gray':'#64748B'
      },
      fontFamily:{
        manrope:['Manrope', 'sans-serif'],
        inter:['Inter', 'sans-serif']
      }
    }
  },
  plugins:[]
};
export default config;
