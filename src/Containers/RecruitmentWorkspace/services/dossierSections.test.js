import { describe, expect, it } from 'vitest';
import { readDossierSections } from './dossierSections';
describe('partial dossier reads', () => {
  it('preserves loaded sections and explicitly identifies the failed section', async () => {
    const result = await readDossierSections({profile:{label:'Profiel',load:async()=>({id:'C-1'}),fallback:null},notes:{label:'Notities',load:async()=>{throw new Error('offline');},fallback:[]}});
    expect(result).toEqual({data:{profile:{id:'C-1'},notes:[]},failed:['Notities']});
  });
  it('keeps a known list snapshot visible if the detail read fails', async () => {
    const result = await readDossierSections({profile:{label:'Profiel',load:async()=>{throw new Error('offline');},fallback:{id:'C-1',name:'Bekende klant'}}});
    expect(result.data.profile.name).toBe('Bekende klant');
    expect(result.failed).toEqual(['Profiel']);
  });
  it('does not label a successfully loaded empty section as an error', async () => {
    expect(await readDossierSections({notes:{label:'Notities',load:async()=>[],fallback:[]}})).toEqual({data:{notes:[]},failed:[]});
  });
});
