const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '../app.js'), 'utf8');
const engine = source.slice(source.indexOf('function initialState'), source.indexOf('function notation'));
const ctx = vm.createContext({});
vm.runInContext(engine + ';this.engine={initialState,cloneForTest,allLegal,legalMovesFor,applyMove,inCheck};', ctx);
const E = ctx.engine;
function play(s, from, to, promotion) {
  const c = x => 'abcdefgh'.indexOf(x[0]), r = x => 8-Number(x[1]);
  const move = E.legalMovesFor(s,r(from),c(from)).find(m=>m.tr===r(to)&&m.tc===c(to));
  assert.ok(move, `${from}-${to} doit être légal`); E.applyMove(s,move,promotion);
}
function empty() {const s=E.initialState(); s.board=Array.from({length:8},()=>Array(8).fill(null));return s;}
test('arbre des coups initial : 20, 400, 8902 positions',()=>{
  function perft(s,d){if(!d)return 1;return E.allLegal(s).reduce((n,m)=>{const t=E.cloneForTest(s);E.applyMove(t,m);return n+perft(t,d-1);},0);}
  for(const [d,n] of [[1,20],[2,400],[3,8902]])assert.equal(perft(E.initialState(),d),n);
});
test('roque déplace le roi et la tour et retire les droits',()=>{
  const s=empty();s.board[7][4]={t:'k',c:'w'};s.board[7][7]={t:'r',c:'w'};s.board[0][4]={t:'k',c:'b'};
  play(s,'e1','g1');assert.equal(s.board[7][5].t,'r');assert.equal(s.castling.w.k,false);
});
test('interdit un roque à travers une case attaquée',()=>{
  const s=empty();s.board[7][4]={t:'k',c:'w'};s.board[7][7]={t:'r',c:'w'};s.board[0][4]={t:'k',c:'b'};s.board[0][5]={t:'r',c:'b'};
  assert.ok(!E.legalMovesFor(s,7,4).some(m=>m.castle==='k'));
});
test('prise en passant retire le pion capturé',()=>{
  const s=E.initialState();for(const [f,t] of [['e2','e4'],['a7','a6'],['e4','e5'],['d7','d5'],['e5','d6']])play(s,f,t);
  assert.equal(s.board[3][3],null);assert.equal(s.board[2][3].c,'w');
});
test('promotion choisie et mat du berger court',()=>{
  const s=empty();s.board[7][4]={t:'k',c:'w'};s.board[0][7]={t:'k',c:'b'};s.board[1][0]={t:'p',c:'w'};
  play(s,'a7','a8','n');assert.equal(s.board[0][0].t,'n');
  const t=E.initialState();for(const [f,to] of [['f2','f3'],['e7','e5'],['g2','g4'],['d8','h4']])play(t,f,to);
  assert.equal(E.inCheck(t,'w'),true);assert.equal(E.allLegal(t).length,0);
});
test('pat : aucun coup légal sans échec',()=>{
  const s=empty();s.turn='b';s.board[0][0]={t:'k',c:'b'};s.board[2][2]={t:'k',c:'w'};s.board[2][1]={t:'q',c:'w'};
  assert.equal(E.inCheck(s,'b'),false);assert.equal(E.allLegal(s).length,0);
});
