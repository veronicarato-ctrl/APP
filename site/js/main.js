{
  const year=document.getElementById('y');
  if(year)year.textContent=new Date().getFullYear();

  const copy=document.getElementById('copy');
  if(copy){
    const out=document.getElementById('copied');
    copy.addEventListener('click',async()=>{
      try{await navigator.clipboard.writeText('contact@veronicarato.com');if(out)out.textContent='Adresse copiée.'}
      catch(e){if(out)out.textContent='Copie impossible ici, sélectionnez l’adresse à la main.'}
    });
  }
}
