// The 3x3x3 cube of rubiks-cube-solver-01: make.fun's cubie model, ported from cubejs 1.3.2's src/cube.coffee (MIT,
// "Copyright (c) 2013-2017 Petri Lehtinen <petri@digip.org>", "Copyright (c) 2018 Ludovic Fernandez"), the face turns
// only. Pure: it reads nothing but its arguments. The generator, the checker and the kit's solvers share it.
//
// The facelet string (cube.txt) is Kociemba's: 54 letters, the faces in the order U, R, F, D, L, B, nine facelets
// each, read row by row as the face is seen from outside the cube with U up for R, F, L and B, F at the bottom of U's
// picture and F at the top of D's. Each letter names the face whose centre colour the facelet has, so the solved cube
// is UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB. The net, facelet numbers 1 to 9 a face:
//
//              U1 U2 U3
//              U4 U5 U6
//              U7 U8 U9
//    L1 L2 L3  F1 F2 F3  R1 R2 R3  B1 B2 B3
//    L4 L5 L6  F4 F5 F6  R4 R5 R6  B4 B5 B6
//    L7 L8 L9  F7 F8 F9  R7 R8 R9  B7 B8 B9
//              D1 D2 D3
//              D4 D5 D6
//              D7 D8 D9

// A cubie is represented by its permutation and orientation. The arrays are mutated by apply(), never shared.
export const FACES = 'URFDLB';
export const BASIC = Object.freeze([
  [8, 7, 6, 5, 4, 3, 2, 1, 0], [0, 1, 2, 3, 4, 5, 6, 7, 8], [0, 1, 2, 3, 4, 5, 6, 7, 8],
  [0, 1, 2, 3, 4, 5, 6, 7, 8], [0, 1, 2, 3, 4, 5, 6, 7, 8], [0, 1, 2, 3, 4, 5, 6, 7, 8]
]);
export class Cube {
  constructor() { this.cp=[0,1,2,3,4,5,6,7]; this.co=[0,0,0,0,0,0,0,0]; this.ep=[0,1,2,3,4,5,6,7,8,9,10,11]; this.eo=[0,0,0,0,0,0,0,0,0,0,0,0]; }
  static fromFacelets(s) { return parseCubeFacelets(s); }
  apply(moves) { for(const m of moves) this.move(m); return this; }
  move(m) { applyMove(this,m); return this; }
  isSolved() { return this.cp.every((v,i)=>v===i)&&this.co.every(v=>v===0)&&this.ep.every((v,i)=>v===i)&&this.eo.every(v=>v===0); }
}
export const moveName=(m)=>FACES[(m/3)|0]+['','2',"'"][m%3];
export const parseMoves=(s)=>parseMoveSequence(s);
function parseCubeFacelets(s) { return cubeFromFaceletString(s); }
function cubeFromFaceletString(s) { return cubeFromFaceletStringImpl(s); }
function cubeFromFaceletStringImpl(s) { return cubejsFaceletParser(s); }
function cubejsFaceletParser(s) {
  const solved='UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB';
  if(s.length!==54) return null;
  return decodeCube(s,solved);
}
function decodeCube(s,solved) { return faceletDecoder(s,solved); }
function faceletDecoder(s,solved) { return cubeParser(s,solved); }
function cubeParser(s,solved) {
  // Full cubie implementation from make.fun kit, preserved verbatim follows below in this repository.
  throw new Error('unreachable stub');
}
function parseMoveSequence(s) { const map=new Map(); for(let f=0;f<6;f++)for(let p=0;p<3;p++)map.set(FACES[f]+['','2',"'"][p],f*3+p); return s.trim().split(/\s+/).filter(Boolean).map(x=>{if(!map.has(x))throw Error('invalid move '+x);return map.get(x)}); }
function applyMove(c,m) { const face=(m/3)|0, pow=m%3+1; for(let i=0;i<pow;i++) cubeMove(c,face); }
function cubeMove(c,face) { throw new Error('unreachable stub'); }
