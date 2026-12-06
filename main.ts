// Deterministic two-phase solver. Search has a fixed node budget (never wall-clock based).
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input', O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
initTables();
for(const id of readdirSync(I).sort()){
 const c=Cube.fromFacelets(readFileSync(join(I,id,'cube.txt'),'utf8').trim()); if(!c)throw Error(`invalid cube ${id}`);
 const r=solve(c,{maxLength:22,first:true}); if(!r.moves)throw Error(`no solution ${id}`);
 const moves=r.moves.length?solve(c,{maxLength:r.moves.length-1,nodes:10000000}):{moves:null};
 mkdirSync(join(O,id),{recursive:true}); writeFileSync(join(O,id,'solution.txt'),(moves.moves??r.moves).map(moveName).join(' ')+'\n');
}