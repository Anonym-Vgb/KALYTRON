const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');
if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}));}
document.getElementById('year').textContent=new Date().getFullYear();
document.querySelectorAll('[data-course]').forEach(link=>link.addEventListener('click',()=>{const select=document.querySelector('#enroll-form select[name="course"]');if(select){const match=[...select.options].find(o=>o.value===link.dataset.course);if(match)select.value=match.value;}}));
async function sendForm(form,statusId,kind){
 const status=document.getElementById(statusId);const button=form.querySelector('button[type="submit"]');
 if(!form.reportValidity())return;
 const data=Object.fromEntries(new FormData(form).entries());data.kind=kind;
 if(data.website){status.textContent='Demande rejetée.';return;}
 button.disabled=true;button.textContent='Envoi en cours…';status.textContent='Transmission de votre demande…';
 try{const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||'Le service de réception n’est pas encore configuré.');form.reset();status.textContent='Votre demande a été envoyée. Merci, nous reviendrons vers vous.';}
 catch(error){status.textContent=error.message+' Vous pouvez réessayer ultérieurement.';}
 finally{button.disabled=false;button.innerHTML=kind==='formation'?'Envoyer ma demande <span>↗</span>':'Envoyer la demande <span>↗</span>';}
}
document.getElementById('contact-form')?.addEventListener('submit',e=>{e.preventDefault();sendForm(e.currentTarget,'form-status','contact')});
document.getElementById('enroll-form')?.addEventListener('submit',e=>{e.preventDefault();sendForm(e.currentTarget,'enroll-status','formation')});
