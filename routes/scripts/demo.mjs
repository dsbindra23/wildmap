import { readFileSync, writeFileSync } from 'node:fs';
import { legs } from '../demo/legs.mjs';
const read = path => readFileSync(path,'utf8');
const html = read('demo/template.html')
  .replace('<!doctype html>', () => '<!doctype html>\n<!--\n'+read('LICENSE')+'-->')
  .replace('/* LIBRARY */',()=>read('packages/routes/index.mjs').replace(/^export /gm,''))
  .replace('/* FIXTURES */',()=> 'const legs = '+JSON.stringify(legs).replaceAll('<','\\u003c')+';');
if(process.argv.includes('--check')){
  if(read('public/explorer.html')!==html) throw Error('Run npm run demo and commit the generated HTML');
} else writeFileSync('public/explorer.html',html);
