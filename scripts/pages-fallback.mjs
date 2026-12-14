// GitHub Pages has no rewrite rules. Copying index.html to 404.html makes clean URLs such as
// /verdant-website/shop open the app instead of GitHub's 404 page; .nojekyll serves files as they are.
import { copyFileSync, writeFileSync } from 'node:fs'

copyFileSync('dist/index.html', 'dist/404.html')
writeFileSync('dist/.nojekyll', '')
console.log('GitHub Pages: wrote dist/404.html and dist/.nojekyll')
