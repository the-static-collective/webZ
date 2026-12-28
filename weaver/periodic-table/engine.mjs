import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {field,svg,events,validate,presets} from '../strange-loom/field.mjs';
import {weave,genome} from '../alchemical-loom/engine.mjs';
import {verifyDonors} from '../hyperloom/engine.mjs';
import {registry,search,validateRecipe} from './registry.mjs';
verifyDonors();
const require=createRequire(import.meta.url);
const {evaluateHyperFoodTrace}=require('../hyperloom/vendor/hyperfood/trace.cjs');
const hash=x=>createHash('sha256').update(typeof x==='string'?x:JSON.stringify(x)).digest('hex');
function ink(w){const f=n=>n.toFixed(3);return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320"><rect width="320" height="320" fill="#eee6d4"/>'+w.paths.map((p,i)=>'<polyline points="'+p.points.map(v=>f(v.x)+','+f(v.y)).join(' ')+'" fill="none" stroke="'+(i%2?'#aa583a':'#314d43')+'" stroke-width="1.2" stroke-linejoin="round"/>').join('')+'</svg>';}
function pulse(surface,grid){const durationMs=2000,target={width:320,height:180,fps:24,alpha:false};const asset={id:'periodic-surface',mediaType:'image/svg+xml',sha256:hash(surface),byteLength:Buffer.byteLength(surface)};const spec={schema:'haunted-toaster/hyperfood-spec/v0.1',assets:[asset],seed:13,target,organism:{id:'PULSE',version:'0.1.0'},inputs:{surface:{asset:asset.id},events:{timingField:'events'}},timing:{durationMs,events:grid},parameters:{attackMs:70,holdMs:30,decayMs:180,phaseOffsetMs:0,scaleAmount:.08,rotationDeg:2,translateXPx:3,translateYPx:-2,opacityAmount:0,brightnessAmount:.12,blurPx:0}};return {source:asset,trace:evaluateHyperFoodTrace(spec,Array.from({length:48},(_,i)=>Math.round(i*1000/24)))};}
const handlers={'field.sample':a=>field(a,3,24),'form.dots':q=>svg(q,'dots'),'form.threads':q=>svg(q,'threads'),'form.tiles':q=>svg(q,'tiles'),'memory.weave':a=>weave({...genome(),ast:a}),'form.ink':ink,'time.events':a=>events(a,2000),'time.pulse':pulse};
export function execute(recipe,ast){const outputType=validateRecipe(recipe),expression=validate(ast),steps=[];function run(r){if(r.input)return expression;const args=r.args.map(run);const v=handlers[r.op](...args);steps.push({op:r.op,inputs:args.map(hash),output:hash(v)});return v;}const output=run(recipe);return {schema:'webz.periodic-art.execution/v1',recipe:JSON.parse(JSON.stringify(recipe)),expression,outputType,output,steps,outputSha256:hash(output),authority:'none'};}
export function survey(goal,ast=presets.interference){return search(goal).map(recipe=>{try{return {state:'executed',...execute(recipe,ast)};}catch(e){return {state:'refused',recipe,reason:String(e.message),authority:'none'};}});}
export {registry,search,validateRecipe,presets};
