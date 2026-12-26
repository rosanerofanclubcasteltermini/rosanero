// Calcolo del codice fiscale
function calcolaCF(nome,cognome,nascita,sesso,codice){
  const pulisci=t=>t.normalize('NFD').toUpperCase().replace(/[^A-Z]/g,'');
  const parte=(t,eNome)=>{
    const c=t.replace(/[AEIOU]/g,''), v=t.replace(/[^AEIOU]/g,'');
    if(eNome&&c.length>3)return c[0]+c[2]+c[3];
    return (c+v+'XXX').slice(0,3);
  };
  const [a,m,g]=nascita.split('-');
  const base=parte(pulisci(cognome))+parte(pulisci(nome),true)+a.slice(2)+'ABCDEHLMPRST'[m-1]
    +String(Number(g)+(sesso==='F'?40:0)).padStart(2,'0')+codice;
  const dispari=[1,0,5,7,9,13,15,17,19,21,2,4,18,20,11,3,6,8,12,14,16,10,22,25,24,23];
  let somma=0;
  [...base].forEach((ch,i)=>{
    const n=/\d/.test(ch)?Number(ch):ch.charCodeAt(0)-65;
    somma+=i%2===0?dispari[n]:n;
  });
  return base+String.fromCharCode(65+somma%26);
}
function aggiornaCF(){
  const v=id=>document.getElementById(id).value.trim();
  const codice=COMUNI[v('luogo')];
  if(v('nome')&&v('cognome')&&v('nascita')&&v('sesso')&&codice)
    document.getElementById('cf').value=calcolaCF(v('nome'),v('cognome'),v('nascita'),v('sesso'),codice);
  else document.getElementById('cf').value='';
}
['nome','cognome','nascita','sesso','luogo'].forEach(id=>document.getElementById(id).addEventListener('input',aggiornaCF));
['luogo','m_luogo'].forEach(id=>document.getElementById(id).addEventListener('input',e=>{
  const t=e.target.value.toLowerCase();
  const trovati=t.length<2?[]:Object.keys(COMUNI).filter(k=>k.toLowerCase().startsWith(t)).slice(0,20);
  document.getElementById('comuni').replaceChildren(...trovati.map(k=>new Option(k)));
}));
