const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const context=vm.createContext({document:{addEventListener(){}}});
vm.runInContext(fs.readFileSync(require.resolve('../js/renderer.js'),'utf8'),context);

test('teaching boxes show existing worked steps and closing explanations once',()=>{
 for(const type of ['note_box','alert_box','oral_box','integrazione_box']){
  const result=context.renderSection({id:'example',type,title:'Titolo',content:'<p>Introduzione</p>',
   subsections:[{subtitle:'Passaggio',content:'<p>Calcolo originale</p>',equations:['x="y"']}],
   extra_content:'<p>Conclusione originale</p>'});
  assert.equal(result.split('Calcolo originale').length-1,1,type);
  assert.equal(result.split('Conclusione originale').length-1,1,type);
  assert.match(result,/<h4>Passaggio<\/h4>/);
  assert.match(result,/data-katex-display="x=&quot;y&quot;"/);
 }
});
