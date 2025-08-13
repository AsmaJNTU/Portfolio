npm create vite@latest
React
Javascript
npm install 
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
npm run dev


## Don't forgot to change the index.css and tailwind.config.js file

<!-- for tailwind.config.js -->
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}



<!-- for index.css -->
@tailwind base;
@tailwind components;
@tailwind utilities;


<!-- further queries -->
npm i aos
npm i react-icons