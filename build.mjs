import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, renameSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { discover, metadata } from './catalog.mjs'

const home = dirname(fileURLToPath(import.meta.url))
const root = dirname(home)
const pages = process.argv.includes('--pages')
const read = path => readFileSync(path,'utf8').replace(/^\uFEFF/,'').replaceAll('\r\n','\n')
const tools = pages ? await discover() : []
if (!pages) {
  for (const dir of readdirSync(root,{withFileTypes:true})) {
    const id = dir.name
    const folder = join(root,id)
    if (!dir.isDirectory() || folder===home || !existsSync(join(folder,'tool.json'))) continue
    const data = JSON.parse(read(join(folder,'tool.json')))
    const tool = metadata(id,data,read(join(folder,'README.md')))
    if(data.entry !== undefined) {
      if(typeof data.entry !== 'string' || !/^[\w.-]+(\/[\w.-]+)*$/.test(data.entry) ||
         data.entry.split('/').some(p=>p.startsWith('.')) || !existsSync(join(folder,data.entry))) {
        throw Error(id+': invalid local entry')
      }
      tool.launch='../'+id+'/'+data.entry
    }
    tools.push(tool)
  }
}
tools.sort((a,b)=>a.id.localeCompare(b.id))
const html = read(join(home,'template.html')).replace('/* CATALOG */[]',()=>JSON.stringify(tools).replaceAll('<','\\u003c'))
const dest = pages ? join(home,'.pages') : home
if(pages) mkdirSync(dest,{recursive:true})
const target = join(dest,'index.html')
writeFileSync(target+'.tmp',html)
renameSync(target+'.tmp',target)
console.log('Little Joy Toolbox | '+tools.length+' tools')
