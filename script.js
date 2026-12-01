(() => {
 const menu=document.querySelector(".menu"),nav=document.querySelector(".header nav");
 if(menu&&nav)menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
 const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
 const form=document.getElementById("lead-form");if(!form)return;
 form.addEventListener("submit",async e=>{e.preventDefault();const endpoint=window.VAULTX_CONFIG?.formEndpoint;const status=document.getElementById("form-status");
 if(!endpoint){status.textContent="The form is currently in preview mode and has not sent your information. Please check back after the site owner enables secure form delivery.";return;}
 const button=form.querySelector("button");button.disabled=true;status.textContent="Sending your request…";
 try{const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(form)))});if(!response.ok)throw new Error("Submission failed");window.location.href="thank-you.html";}
 catch(err){status.textContent="We couldn't submit the form. Please try again later.";button.disabled=false;}
 });
})();