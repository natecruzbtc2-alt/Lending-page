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
 let submitting=false;
 function checkEligibility(){
   const acceptedCountries=["Canada","United Kingdom","Belgium"];
   const excluded=!acceptedCountries.includes(country.value)||scam.value==="Ordinary trading loss";
   if(excluded){status.textContent="Thank you for your interest. VaultX currently accepts enquiries only from residents of Canada, the United Kingdom and Belgium involving suspected Forex fraud.";return false;}
   status.textContent="";return true;
 }
 country.addEventListener("change",checkEligibility);scam.addEventListener("change",checkEligibility);
 form.addEventListener("submit",async e=>{
   e.preventDefault();
   if(submitting||!form.reportValidity())return;
   if(!checkEligibility())return;
   const endpoint=window.VAULTX_CONFIG?.formEndpoint;
   if(!endpoint){status.textContent="Secure submission is temporarily unavailable. Please contact support@vaultx-crypto.com.";return;}
   const button=form.querySelector("button");
   submitting=true;button.disabled=true;button.textContent="Sending…";status.textContent="Sending your enquiry…";
   const payload=Object.fromEntries(new FormData(form).entries());
   try{
     await fetch(endpoint,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload)});
     status.textContent="Your browser sent the enquiry request, but it cannot verify that the server recorded it. Please check your inbox and spam folder for an acknowledgement email. Keep this form open until you receive that email. If no acknowledgement arrives, contact support@vaultx-crypto.com before submitting again.";
   }catch(err){
     status.textContent="We could not send the enquiry request. Your entries have been kept on this page. Please try again later or contact support@vaultx-crypto.com.";
   }finally{
     submitting=false;button.disabled=false;button.textContent="Send my enquiry for review →";
   }
 });
})();