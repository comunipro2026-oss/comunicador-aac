const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('index.html', 'utf8');
const code = html.slice(html.indexOf('let cpMonthlyPrice ='), html.indexOf('// DATA\n'));
const makeElement = () => ({ textContent:'$490', href:null, classList:{ toggle(_name, hidden){this.hidden=hidden;} }, removeAttribute(){this.href=null;} });
async function run(config, ok=true) {
  const links=[makeElement(),makeElement()], statuses=[makeElement(),makeElement()], prices={};
  const opened=[];
  const ctx=vm.createContext({ URL, AbortController, setTimeout, clearTimeout, console,
    _SB_URL:'https://example.invalid', _SB_KEY:'public-key', WA_NUMBER:'59899926775',
    document:{querySelectorAll:selector=>selector==='[data-cp-payment]'?links:statuses,
      getElementById:id=>prices[id] || (prices[id]=makeElement())},
    window:{open:(url)=>opened.push(url)}, fetch:async()=>({ok,json:async()=>config}),
  });
  vm.runInContext(code,ctx);
  await new Promise(resolve=>setImmediate(resolve));
  return {ctx,links,statuses,opened,prices};
}
(async()=>{
  const valid=await run([{precio_pro_individual:600,mp_link_mensual:'https://mpago.la/test-link'}]);
  assert.equal(valid.links[0].href,'https://mpago.la/test-link');
  assert.equal(valid.links[0].classList.hidden,false);
  assert.equal(valid.prices['precio-banner'].textContent,'$600');
  vm.runInContext('contactarWhatsApp()',valid.ctx);
  const message=new URL(valid.opened[0]).searchParams.get('text');
  assert.match(message,/600/); assert.doesNotMatch(message,/Ya realicé/);
  for(const url of ['', 'javascript:alert(1)', 'http://mpago.la/a', 'https://mpago.la.evil.example/a','https://user:pass@mpago.la/a']) {
    const result=await run([{precio_pro_individual:600,mp_link_mensual:url}]);
    assert.equal(result.links[0].href,null); assert.equal(result.links[0].classList.hidden,true);
    assert.match(result.statuses[0].textContent,/Consultá/);
  }
  const failed=await run({},false);
  assert.match(failed.statuses[0].textContent,/No pudimos consultar/);
  vm.runInContext('abrirWACompra()',failed.ctx);
  assert.doesNotMatch(new URL(failed.opened[0]).searchParams.get('text'),/490|600|Ya realicé/);
  const modalIndex=Number(html.match(/#modalBuy\s*\{\s*z-index:\s*(\d+)/)[1]);
  const loginIndex=Number(html.match(/#loginScreen\s*\{[^}]*z-index:\s*(\d+)/)[1]);
  assert.ok(modalIndex>loginIndex);
  console.log('✓ Pago: enlace válido, configuración ausente, URL insegura, error de red y mensaje de WhatsApp.');
})().catch(error=>{console.error(error);process.exitCode=1;});
