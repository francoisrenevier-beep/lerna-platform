import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

// Configuration introduite avec la refonte éditoriale : le script `lint`
// existait sans configuration. Les règles ci-dessous signalaient du code
// antérieur (contenus pédagogiques, pages authentifiées) ; elles sont
// rétrogradées en avertissements pour ne pas bloquer, sans masquer la dette.
const config = [
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Le français écrit des apostrophes partout dans le JSX : bruit pur.
      "react/no-unescaped-entities": "off",
      "@next/next/no-html-link-for-pages": "warn",
      "@typescript-eslint/no-explicit-any": "warn",
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/static-components": "warn",
      "react-hooks/immutability": "warn",
      "react-hooks/purity": "warn",
    },
  },
  {
    ignores: [".next/**", "node_modules/**", "public/sw.js", "next-env.d.ts"],
  },
]

export default config
