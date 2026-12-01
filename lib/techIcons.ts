// Pemetaan nama tag teknologi ke logo Devicon (dipakai ProjectCard dan ProjectDrawer)
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const icons: Record<string, string> = {
  Laravel: `${DEVICON}/laravel/laravel-original.svg`,
  ReactJS: `${DEVICON}/react/react-original.svg`,
  "React.js": `${DEVICON}/react/react-original.svg`,
  "Node.js": `${DEVICON}/nodejs/nodejs-original.svg`,
  "Express.js": `${DEVICON}/express/express-original.svg`,
  "Tailwind CSS": `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
  MySQL: `${DEVICON}/mysql/mysql-original.svg`,
  PostgreSQL: `${DEVICON}/postgresql/postgresql-original.svg`,
  JWT: `${DEVICON}/jwt/jwt-original.svg`,
  "Alpine.js": `${DEVICON}/alpinejs/alpinejs-original.svg`,
  "Chart.js": `${DEVICON}/chartjs/chartjs-original.svg`,
  JavaScript: `${DEVICON}/javascript/javascript-original.svg`,
  Postman: `${DEVICON}/postman/postman-original.svg`,
  GitHub: `${DEVICON}/github/github-original.svg`,
  Nextjs: `${DEVICON}/nextjs/nextjs-original.svg`,
  Typescript: `${DEVICON}/typescript/typescript-original.svg`,
  Figma: `${DEVICON}/figma/figma-original.svg`,
  WordPress: `${DEVICON}/wordpress/wordpress-plain.svg`,
  PHP: `${DEVICON}/php/php-original.svg`,
  Bootstrap: `${DEVICON}/bootstrap/bootstrap-original.svg`,
  HTML: `${DEVICON}/html5/html5-original.svg`,
  CSS: `${DEVICON}/css3/css3-original.svg`,
  JS: `${DEVICON}/javascript/javascript-original.svg`,
};

// Mengembalikan URL logo, atau undefined jika tag belum punya logo
export const getTechIcon = (tag: string): string | undefined => icons[tag];
