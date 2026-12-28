// Descriptors are a finite local catalogue; no dynamic code loading or admission.
const defs=[
  {
    "id": "field.sample",
    "family": "FIELD",
    "inputs": [
      "Expression"
    ],
    "output": "ScalarField",
    "source": "strange-loom/field.mjs",
    "limits": "32x32; AST 64 nodes"
  },
  {
    "id": "form.dots",
    "family": "FORM",
    "inputs": [
      "ScalarField"
    ],
    "output": "SVG",
    "source": "strange-loom/field.mjs",
    "limits": "1024 marks"
  },
  {
    "id": "form.threads",
    "family": "FORM",
    "inputs": [
      "ScalarField"
    ],
    "output": "SVG",
    "source": "strange-loom/field.mjs",
    "limits": "1024 marks"
  },
  {
    "id": "form.tiles",
    "family": "FORM",
    "inputs": [
      "ScalarField"
    ],
    "output": "SVG",
    "source": "strange-loom/field.mjs",
    "limits": "1024 marks"
  },
  {
    "id": "memory.weave",
    "family": "MEMORY",
    "inputs": [
      "Expression"
    ],
    "output": "PathSet",
    "source": "alchemical-loom/engine.mjs",
    "limits": "32x32; memory <=8; tolerance <=8"
  },
  {
    "id": "form.ink",
    "family": "FORM",
    "inputs": [
      "PathSet"
    ],
    "output": "SVG",
    "source": "periodic-table/engine.mjs",
    "limits": "1024 points"
  },
  {
    "id": "time.events",
    "family": "TIME",
    "inputs": [
      "Expression"
    ],
    "output": "EventGrid",
    "source": "strange-loom/field.mjs",
    "limits": "2000ms; 9 samples"
  },
  {
    "id": "time.pulse",
    "family": "TIME",
    "inputs": [
      "SVG",
      "EventGrid"
    ],
    "output": "TransformTrace",
    "source": "hyperloom/vendor/hyperfood/trace.cjs",
    "limits": "48 absolute samples; PULSE@0.1.0"
  }
];
export const registry=()=>JSON.parse(JSON.stringify(defs));
function discover(defs,goal,budget=6){
 if(!["SVG","TransformTrace","ScalarField","PathSet","EventGrid","Expression"].includes(goal)||!Number.isInteger(budget)||budget<1||budget>6)throw Error("Invalid search");
 function exact(type,n){if(n<1)return [];if(type==="Expression")return n===1?[{input:"Expression"}]:[];let out=[];
 for(const op of defs.filter(x=>x.output===type)){const k=op.inputs.length;if(k===1){for(const a of exact(op.inputs[0],n-1))out.push({op:op.id,args:[a]});}else if(k===2){for(let l=1;l<n-1;l++)for(const a of exact(op.inputs[0],l))for(const b of exact(op.inputs[1],n-1-l))out.push({op:op.id,args:[a,b]});}if(out.length>64)throw Error("Search budget exceeded");}return out;}
 const out=[];for(let n=1;n<=budget;n++)out.push(...exact(goal,n));if(out.length>64)throw Error("Search budget exceeded");return out;
}
function typeOf(defs,recipe){let nodes=0;function visit(r,depth){if(++nodes>6||depth>6||!r||typeof r!=="object"||Array.isArray(r))throw Error("Recipe budget");const keys=Object.keys(r).sort().join(",");if(keys==="input"&&r.input==="Expression")return "Expression";if(keys!=="args,op"||!Array.isArray(r.args))throw Error("Invalid recipe");const op=defs.find(x=>x.id===r.op);if(!op||r.args.length!==op.inputs.length)throw Error("Unknown operator or arity");r.args.forEach((a,i)=>{if(visit(a,depth+1)!==op.inputs[i])throw Error("Type mismatch");});return op.output;}return visit(recipe,1);}
export const search=(goal,budget=6)=>discover(defs,goal,budget);
export const validateRecipe=recipe=>typeOf(defs,recipe);
