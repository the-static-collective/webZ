import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {field,events,presets,validate} from '../strange-loom/field.mjs';
import WrappingStack from './vendor/bytebeat/WrappingStack.mjs';
const require=createRequire(import.meta.url);
const lock=JSON.parse(readFileSync(new URL('./donor-lock.json',import.meta.url),'utf8'));
export function verify(){for(const [p,id] of Object.entries(lock.files)){const b=readFileSync(new URL(p,import.meta.url));if(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')!==id)throw Error('Donor bytes altered: '+p);}return true;}
verify();
const simplify=require('./vendor/simplify/simplify.cjs');
export function genome(){return {schema:'webz.alchemical-loom/v1',ast:presets.interference,t:3,size:24,tolerance:1.2,memory:4,ink:'earth'};}
export function check(g){if(!g||Object.keys(g).sort().join(',')!=='ast,ink,memory,schema,size,t,tolerance'||g.schema!=='webz.alchemical-loom/v1'||!Number.isInteger(g.memory)||g.memory<1||g.memory>8||!Number.isFinite(g.tolerance)||g.tolerance<0||g.tolerance>8||!['earth','night'].includes(g.ink))throw Error('Invalid genome');const ast=validate(g.ast);field(ast,g.t,g.size);return {...g,ast};}
export function weave(g){g=check(g);const q=field(g.ast,g.t,g.size),step=300/q.size,paths=[];for(let row=0;row<q.size;row++){const stack=new WrappingStack(g.memory);const raw=[];for(let col=0;col<q.size;col++){const v=q.values[row*q.size+col];stack.push(v);let sum=0;for(let k=0;k<g.memory;k++)sum+=stack.pick(k);raw.push({x:10+(col+.5)*step,y:10+(row+.5)*step+sum/g.memory*step*.8});}const points=simplify(raw,g.tolerance,true);paths.push({raw,points});}return {schema:'webz.alchemical-paths/v1',genome:g,paths,events:events(g.ast,2000)};}
export function svg(g){const w=weave(g),f=n=>n.toFixed(3),p=g.ink==='earth'?['#eee6d4','#314d43','#aa583a']:['#142b30','#77b9b3','#dbbc87'];return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320"><rect width="320" height="320" fill="'+p[0]+'"/>'+w.paths.map((line,i)=>'<polyline points="'+line.points.map(v=>f(v.x)+','+f(v.y)).join(' ')+'" stroke="'+p[1+i%2]+'" stroke-width="1.2" fill="none" stroke-linejoin="round"/>').join('')+'</svg>';}
export function receipt(g){const w=weave(g),s=svg(g);return {schema:'webz.alchemical-receipt/v1',genome:w.genome,rawPoints:w.paths.reduce((n,p)=>n+p.raw.length,0),outputPoints:w.paths.reduce((n,p)=>n+p.points.length,0),svgSha256:createHash('sha256').update(s).digest('hex'),events:w.events,authority:'none'};}
