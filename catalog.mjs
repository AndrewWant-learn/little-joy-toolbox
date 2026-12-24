const owner = 'AndrewWant-learn'
const topic = 'little-joy-toolbox'
const versionPattern = /^(0|[1-9]\d*)(\.(0|[1-9]\d*)){2}$/

export function metadata(id,data,guide) {
  const {name,description,version,category,website,download} = data
  const fail = key => {throw Error(id+': invalid '+key)}
  if(!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(id)) fail('repository name')
  for(const [key,value] of Object.entries({name,description,category,guide,version})) {
    if(typeof value !== 'string' || !value.trim()) fail(key)
  }
  if(!/^[\x20-\x7e]+$/.test(name) || !/[a-zA-Z]/.test(name)) fail('English name')
  if(!versionPattern.test(version)) fail('version')
  for(const url of [website,download]) {
    if(url!==undefined && (typeof url!=='string' || new URL(url).protocol!=='https:')) fail('URL')
  }
  return {id,name,description,category,guide,version,launch:website,download}
}

async function request(path, optional=false) {
  const headers = {Accept:'application/vnd.github+json'}
  if(process.env.GITHUB_TOKEN) headers.Authorization='Bearer '+process.env.GITHUB_TOKEN
  const result = await fetch('https://api.github.com'+path,{headers,signal:AbortSignal.timeout(30000)})
  if(optional && result.status===404) return null
  if(!result.ok) throw Error(path+' returned '+result.status)
  return result.json()
}

export async function discover(get=request) {
  const tools=[]
  for(let page=1;;page++) {
    const repos=await get('/users/'+owner+'/repos?type=owner&sort=full_name&per_page=100&page='+page)
    for(const repo of repos) {
      const id=repo.name
      if(repo.private || repo.archived || repo.fork || id===topic ||
         repo.owner.login!==owner || !repo.topics.includes(topic)) continue
      const base='/repos/'+owner+'/'+id
      async function read(name) {
        const file=await get(base+'/contents/'+name)
        if(file.encoding!=='base64') throw Error(id+': cannot read '+name)
        return Buffer.from(file.content,'base64').toString('utf8').replace(/^\uFEFF/,'').trim()
      }
      const tool=metadata(id,JSON.parse(await read('tool.json')),await read('README.md'))
      tool.source='https://github.com/'+owner+'/'+id
      const release=await get(base+'/releases/latest',true)
      if(release) {
        const version=release.tag_name.replace(/^v/,'')
        if(!versionPattern.test(version)) throw Error(id+': expected vX.Y.Z release tag')
        tool.version=version
        tool.download=release.html_url
      }
      tools.push(tool)
    }
    if(repos.length<100) return tools
  }
}
