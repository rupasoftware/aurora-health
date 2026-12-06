import { readFileSync, readdirSync } from 'node:fs'
import { basename, extname } from 'node:path'

function listFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name.startsWith('.')) return []
    const path = directory + '/' + entry.name
    return entry.isDirectory() ? listFiles(path) : [path]
  })
}

const assets = listFiles('public').filter((file) => !file.startsWith('public/licenses/') && !file.startsWith('public/_'))
const sources = ['index.html', ...listFiles('src'), ...listFiles('server'), ...assets.filter((file) => extname(file) === '.css')]
  .filter((file) => /\.(css|html|js|scss|vue)$/.test(file))
  .map((file) => readFileSync(file, 'utf8'))
  .join('\n')
const candidates = assets.filter((file) => !sources.includes(basename(file)))

console.log(`${candidates.length} de ${assets.length} assets sem referência literal. Revise os candidatos antes de remover arquivos.`)
for (const file of candidates.sort()) console.log(file)
