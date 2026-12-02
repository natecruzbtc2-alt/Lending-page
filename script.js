(() => {
 const menu=document.querySelector(".menu"),nav=document.querySelector(".header nav");
 if(menu&&nav){
   const setMenu=(open)=>{
     nav.classList.toggle("open",open);
     menu.setAttribute("aria-expanded",String(open));
     menu.setAttribute("aria-label",open?"Close navigation":"Open navigation");
     menu.textContent=open?"×":"☰";
   };
   menu.addEventListener("click",()=>setMenu(menu.getAttribute("aria-expanded")!=="true"));
   nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>setMenu(false)));
   document.addEventListener("keydown",event=>{if(event.key==="Escape")setMenu(false);});
 }
 const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
 const form=document.getElementById("lead-form");if(!form)return;
 const status=document.getElementById("form-status");
 const country=form.elements.country, scam=form.elements.scam_type;
 function checkEligibility(){
   const acceptedCountries=["Canada","United Kingdom","Belgium"];
   const excluded=!acceptedCountries.includes(country.value)||scam.value==="Ordinary trading loss";
   if(excluded){status.textContent="Thank you for your interest. VaultX currently accepts enquiries only from residents of Canada, the United Kingdom and Belgium involving suspected Forex fraud.";return false;}
   status.textContent="";return true;
 }
 country.addEventListener("change",checkEligibility);scam.addEventListener("change",checkEligibility);
 form.addEventListener("submit",async e=>{
   e.preventDefault();
   if(!form.reportValidity())return;
   if(!checkEligibility())return;
   const endpoint=window.VAULTX_CONFIG?.formEndpoint;
   if(!endpoint){status.textContent="The form design is live, but secure submission has not yet been connected. Please contact support@vaultx-crypto.com for now.";return;}
   const button=form.querySelector("button");button.disabled=true;button.textContent="Sending…";status.textContent="Sending your enquiry…";
   const payload=Object.fromEntries(new FormData(form).entries());
   try{
     await fetch(endpoint,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload)});
     form.reset();button.disabled=false;button.textContent="Send my enquiry for review →";status.textContent="Your submission request has been sent. Please check your inbox (and spam folder) for an acknowledgement email from VaultX Consulting. If no acknowledgement arrives, contact support@vaultx-crypto.com. A submission does not guarantee a recovery outcome.";
   }catch(err){status.textContent="We could not send your submission request. Please try again later or email support@vaultx-crypto.com.";button.disabled=false;button.textContent="Send my enquiry for review →";}
 });
})();