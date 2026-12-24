import test from 'node:test'
import assert from 'node:assert/strict'
import {discover,metadata} from './catalog.mjs'

const topic='little-joy-toolbox'
const repo={name:'sample-tool',owner:{login:'AndrewWant-learn'},topics:[topic]}
const data={name:'Sample Tool',category:'Files',description:'Test only',version:'0.1.0',entry:'index.html',website:'https://example.org/'}
const file=text=>({encoding:'base64',content:Buffer.from(text).toString('base64')})
function api(release){
  return async path=>{
    if(path.includes('&page=1')) return Array(100).fill({...repo,topics:[]})
    if(path.includes('&page=2')) return [repo,...[{private:true},{archived:true},{fork:true},{name:topic},{owner:{login:'other'}}].map(x=>({...repo,...x}))]
    if(path.endsWith('/tool.json')) return file(JSON.stringify(data))
    if(path.endsWith('/README.md')) return file('Test guide')
    if(path.endsWith('/releases/latest')) return release
    throw Error(path)
  }
}
test('only tagged public owner projects appear, including later pages',async()=>{
  const tools=await discover(api(null))
  assert.equal(tools.length,1)
  assert.equal(tools[0].version,'0.1.0')
  assert.equal(tools[0].launch,data.website)
  assert.equal(tools[0].guide,'Test guide')
  assert.equal(tools[0].source,'https://github.com/AndrewWant-learn/sample-tool')
})
test('latest release updates version and download together',async()=>{
  for(const tag of ['v1.0.0','v1.0.1']){
    const url='https://github.com/AndrewWant-learn/sample-tool/releases/tag/'+tag
    const [tool]=await discover(api({tag_name:tag,html_url:url}))
    assert.equal(tool.download,url)
    assert.equal(tool.version,tag.slice(1))
  }
})
test('bad input or a failed API call stops publication',async()=>{
  assert.throws(()=>metadata('sample-tool',{...data,website:'javascript:void(0)'},'Guide'))
  await assert.rejects(discover(api({tag_name:'nightly'})))
  await assert.rejects(discover(async()=>{throw Error('offline')}))
})
