import { cp, mkdir, readFile, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const pages = ['index.html', 'public/mediendesign-recklinghausen/index.html', 'public/vereinssport/index.html']
for (const file of pages) {
  const page = await readFile(file, 'utf8')
  const path = file.replace(/^public\//, '').replace(/index\.html$/, '')
  if (page.includes('noindex') || !page.includes('<link rel="canonical" href="https://www.philgoodmedia.de/' + path + '">')) {
    throw new Error('Check indexing and canonical URL on '+file)
  }
}
await rm('dist', { recursive: true, force: true })
await mkdir('dist')
await cp('public', 'dist', { recursive: true })
await cp('index.html', 'dist/index.html')
