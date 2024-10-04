/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {

    container:{
      padding:{
        DEFAULT:'15px'
      }
    },

    screen:{
      sm:'640px',
      md:'768px',
      lg:'960px',
      xl:'1330px'
    },
    
    extend: {

      colors:{
        primary:'#2c3855',
        accent:{
          DEFAULT:'#1cbccf',
          secondary:'#18abbc',
          tertiary:'#90c6cd'
        },
        grey:'#e8f0f1'
      },
      fontFamily:{
        primary:'Poppins'
      },
      boxShadow:{
        custom1:'0px 2px 40px 0px rgba(8,70,78,0.08)',
        custom2:'0px 0px 30px 0px rgba(8,73,81,0.06)'

      },
    
      // colors:{
      //   'primary':'#3238f2',
      //   'lion':'#aa8453',
      //   'lion-dark':'#937248',
      //   'eerie-black':'#222222',
      //   'coyote':'#80633e',
      //   'nero':'#202020',
      //   'nero-dark':'#1e1e1e',
      //   'light-gray':'#e9e9e9'
      // },

      // fontFamily:{
      //   // 'display':['Poppins', 'san-serif'],
      //   // 'body':['Inter', 'sans-serif'],
      //   'barlow':['Barlow', 'san-serif'],
      //   'glida':['Barlow Condensed', 'sans-serif'],
      //   'mont':['Glida Display','serif'],
      //   'barlow-cond':['Mountserrat', 'sans-serif']
      // },
      

    }
  },
  plugins: [],

};