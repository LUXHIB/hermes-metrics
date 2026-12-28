import {makePage,open,run,assert} from './render.mjs';

await run([
  ['French savings labels and accessibility switch live',async()=>{
    const {page}=await makePage({desktop:true,language:'fr',server:{edit:(name,d)=>{if(name==='insights')d.leads=[{id:'sample',key:'sample',text:'Fictional finding',action:'Check usage.',fr:{text:'Constat fictif',action:'Vérifiez l’utilisation.'},gain_usd:12,filter:{project:'No matching project'}}];}}});
    try {
      await open(page,'/#/usage?tab=leads&days=7');
      await page.locator('.hm-lead-list').waitFor();
      await page.getByText('Constat fictif').waitFor();
      assert.match(await page.locator('.hm-answer').innerText(),/économiser/);
      await page.getByRole('button',{name:'Voir les tâches'}).waitFor();
      await page.getByText('sur 7 jours, estimation').waitFor();
      await page.locator('.hm-how summary').click();
      await page.getByText(/Les économies sont estimées/).waitFor();
      await page.evaluate(()=>window.hmSetLanguage('en'));
      await page.getByRole('button',{name:'See the tasks'}).waitFor();
      await page.getByText('Fictional finding').waitFor();
    } finally {await page.close();}
  }],
  ['French fix dialog localizes its controls and errors',async()=>{
    const server={previewStatus:500,edit:(name,d)=>{if(name==='insights'){d.leads=[{id:'sample',key:'sample',text:'Fictional finding',gain_usd:12,filter:{}}];d.fix={assignee:'builder',cards:{}};}}};
    const {page}=await makePage({desktop:true,language:'fr',server});
    try {
      await open(page,'/#/usage?tab=leads');
      await page.getByRole('button',{name:'Corriger'}).click();
      await page.getByRole('alert').filter({hasText:'Impossible de charger l’aperçu.'}).waitFor();
      server.previewStatus=null;
      await page.getByRole('button',{name:'Réessayer'}).click();
      await page.getByRole('option',{name:'Fictional (actuel)'}).waitFor({state:'attached'});
      await page.getByText('Usage : un titre fictif').waitFor();
      assert.equal(server.previewed.language,'fr');
      await page.evaluate(()=>window.hmSetLanguage('en'));
      await page.getByText('Usage: a fictional title').waitFor();
      assert.equal(server.previewed.language,undefined);
    } finally {await page.close();}
  }],
]);
