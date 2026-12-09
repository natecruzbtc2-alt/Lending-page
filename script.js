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
   const frameName="vaultx-form-response-frame";
   let frame=document.getElementById(frameName);
   if(frame)frame.remove();
   frame=document.createElement("iframe");
   frame.name=frameName;frame.id=frameName;frame.hidden=true;
   document.body.appendChild(frame);
   const submission=document.createElement("form");
   submission.method="POST";
   submission.action=endpoint;
   submission.target=frameName;
   submission.enctype="application/x-www-form-urlencoded";
   submission.hidden=true;
   const field=document.createElement("input");
   field.type="hidden";field.name="payload";field.value=JSON.stringify(payload);
   submission.appendChild(field);document.body.appendChild(submission);
   let settled=false;
   const cleanup=()=>{
     window.removeEventListener("message",onMessage);
     submission.remove();frame.remove();
     submitting=false;button.disabled=false;button.textContent="Send my enquiry for review →";
   };
   const onMessage=event=>{
     if(event.source!==frame.contentWindow||event.data?.type!=="vaultx-form-response")return;
     settled=true;
     const result=event.data.data||{};
     cleanup();
     if(result.success===true){
       window.dataLayer=window.dataLayer||[];
       window.dataLayer.push({event:"vaultx_enquiry_received"});
       // Send the Google Ads conversion only after the form endpoint confirms receipt,
       // and only when the visitor has opted into advertising measurement.
       let adsConsent=false;
       try { adsConsent=JSON.parse(localStorage.getItem("vaultx_consent_v1")||"null")?.ads===true; } catch(e) {}
       if(adsConsent && typeof window.gtag==="function" && !window.__vaultxQualifiedEnquirySent){
         window.__vaultxQualifiedEnquirySent=true;
         window.gtag("event","conversion",{send_to:"AW-18611991271/NSdDCK-D1sQdEOfl8apF"});
       }
       status.textContent="Your enquiry has been received. Your reference number is "+String(result.lead_id||"confirmed")+". Please check your email for an acknowledgement.";
     }else{
       status.textContent=result.message||"We could not confirm receipt of your enquiry. Please review the information and try again.";
     }
   };
   window.addEventListener("message",onMessage);
   submission.submit();
   window.setTimeout(()=>{
     if(settled)return;
     cleanup();
     status.textContent="We could not confirm receipt automatically. Please check your email for an acknowledgement before submitting again, or contact support@vaultx-crypto.com.";
   },30000);
 });;
})();