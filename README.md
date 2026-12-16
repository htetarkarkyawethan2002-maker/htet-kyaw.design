# Htet Kyaw — Portfolio

Built from the Figma prototype (all 14 screens).

    npm ci
    npm run dev
    npm run build

To refresh images from Figma, run `npm run assets`. The download links expire about seven days after
they are generated; if they fail, export the layers and save them in `public/assets/` using the names
listed in `scripts/fetch-assets.sh`.

Routes: `/`, `/games`, `/games/{twine,bitsy,godot}`, `/websites-apps`, `/graphic-design`,
`/graphic-design/portfolio`, `/projects/{cuny-arts,paws-shelter,nyc-landmarks,bmcc-connect,red-rum-art-haus,neon-game-lab}`.

Pushing to `main` builds and deploys the site with GitHub Pages. The URL is
`https://<owner>.github.io/htet-kyaw.design/`.
