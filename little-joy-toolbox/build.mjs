import { readdirSync, readFileSync, writeFileSync, statSync, mkdirSync, cpSync, lstatSync } from 'node:fs'
import { join, dirname, resolve, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const home = dirname(fileURLToPath(import.meta.url))
const root = dirname(home)
const pages = process.argv.includes('--pages')
const site = join(root,'.pages')
if (pages) mkdirSync(site)
const read = path => readFileSync(path, 'utf8').replace(/^\uFEFF/, '').replaceAll('\r\n','\n')
const tools = []
for (const dir of readdirSync(root, {withFileTypes:true})) {
  const id = dir.name
  if (!dir.isDirectory() || id.startsWith('.') || ['little-joy-toolbox','node_modules'].includes(id)) continue
  const folder = join(root,id)
  const fail = key => {throw Error(id + ': invalid ' + key)}
  if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(id)) fail('folder name')
  const {name,version,description,category,entry,download} = JSON.parse(read(join(folder,'tool.json')))
  const guide = read(join(folder,'README.md')).trim()
  for (const [key,value] of Object.entries({name,description,category,guide})) {
    if(typeof value !== 'string' || !value.trim()) fail(key)
  }
  if (!/^[\x20-\x7e]+$/.test(name) || !/[a-zA-Z]/.test(name)) fail('English name')
  if (typeof version !== 'string' || !/^(0|[1-9]\d*)(\.(0|[1-9]\d*)){2}$/.test(version)) fail('version')
  let launch
  if(entry !== undefined) {
    if(typeof entry !== 'string' || !/^[\w./-]+$/.test(entry) || entry.startsWith('/') || entry.split('/').includes('..')) fail('entry')
    const path = resolve(folder,entry)
    if (!relative(folder,path).split(sep)[0] || !statSync(path).isFile()) fail('entry')
    launch = '../'+id+'/'+entry
    if (pages) {
      launch = undefined
      if (entry.startsWith('public/')) {
        cpSync(join(folder,'public'),join(site,id),{
          recursive:true,
          filter:src=>{
            if(lstatSync(src).isSymbolicLink() || /[\\/]\./.test(relative(folder,src))) fail('public file')
            return true
          }
        })
        launch = './'+id+'/'+entry.slice('public/'.length)
      }
    }
  }
  if(download !== undefined && (typeof download !== 'string' || new URL(download).protocol !== 'https:')) fail('download')
  tools.push({id,name,version,description,category,launch,download,guide})
}
tools.sort((a,b)=>a.id.localeCompare(b.id))
const html = read(join(home,'template.html')).replace('/* CATALOG */[]',()=>JSON.stringify(tools).replaceAll('<','\\u003c'))
const target = join(pages ? site : home,'index.html')
if(process.argv.includes('--check')) {
  if(read(target)!==html) throw Error('Stale catalog. Run node little-joy-toolbox/build.mjs')
} else writeFileSync(target,html)
console.log('Little Joy Toolbox | '+tools.length+' tools')
