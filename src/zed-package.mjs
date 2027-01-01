import {zip} from './archive.mjs'
import {generate} from './builder.mjs'
import {metadata} from './ports.mjs'
import {read,writeSet} from './common.mjs'

export const zedVersion=metadata('zed').version
export const directory='packages/zed'
export const archiveName='Silkleaf-Zed-'+zedVersion+'.zip'

// Zed reads these files from a Git commit, so they must be tracked alongside the generator.
export function zedFiles() {
  const theme=generate('zed').files.get('zed/silkleaf.json')
  const manifest=[
    'id = "silkleaf-theme"',
    'name = "Silkleaf"',
    'version = "'+zedVersion+'"',
    'schema_version = 1',
    'authors = ["Truc (trucht)"]',
    'description = "A bamboo grove at three times of day. Glow brings morning mist, Blush filters afternoon sunlight, and Hush pairs moonlight with fireflies."',
    'repository = "https://github.com/trucht/silkleaf"',
    'themes = ["themes/silkleaf.json"]',
    ''
  ].join('\n')
  return new Map([['extension.toml',manifest],['themes/silkleaf.json',theme]])
}

export function syncZed(verify=false) {
  writeSet(directory,zedFiles(),verify)
}

export function zedArchive() {
  syncZed(true)
  const paths=['extension.toml','themes/silkleaf.json','LICENSE']
  const files=paths.map(path=>['silkleaf-theme/'+path,read(directory+'/'+path)])
  return zip(files)
}
export function packageZed() {
  writeSet('release',[[archiveName,zedArchive()]])
  return 'release/'+archiveName
}
