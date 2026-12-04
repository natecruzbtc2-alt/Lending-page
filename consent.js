(() => {
  "use strict";
  const KEY = "vaultx_consent_v1";
  const GTM_ID = "GTM-W9X6S3RT";
  const lang = (document.documentElement.lang || "en").toLowerCase();
  const copy = lang.startsWith("fr") ? {
    title:"Vos choix en matière de confidentialité",
    body:"Nous utilisons des technologies facultatives d’analyse et de publicité pour comprendre l’utilisation du site et mesurer les campagnes. Elles ne sont activées qu’avec votre accord. Les fonctions essentielles restent actives.",
    accept:"Tout accepter", reject:"Tout refuser", settings:"Personnaliser",
    analytics:"Analyse du site", ads:"Mesure publicitaire",
    analyticsHelp:"Aide à comprendre l’utilisation du site.", adsHelp:"Permet de mesurer les publicités et les conversions.",
    save:"Enregistrer mes choix", back:"Retour", reopen:"Paramètres de confidentialité",
    note:"Vous pouvez modifier votre choix à tout moment via le lien Paramètres de confidentialité."
  } : lang.startsWith("nl") ? {
    title:"Uw privacykeuzes",
    body:"We gebruiken optionele analyse- en advertentietechnologieën om het websitegebruik te begrijpen en campagnes te meten. Deze worden alleen met uw toestemming geactiveerd. Essentiële functies blijven actief.",
    accept:"Alles accepteren", reject:"Alles weigeren", settings:"Voorkeuren",
    analytics:"Websiteanalyse", ads:"Advertentiemeting",
    analyticsHelp:"Helpt ons het gebruik van de website te begrijpen.", adsHelp:"Maakt het meten van advertenties en conversies mogelijk.",
    save:"Keuzes opslaan", back:"Terug", reopen:"Privacyinstellingen",
    note:"U kunt uw keuze op elk moment wijzigen via de link Privacyinstellingen."
  } : {
    title:"Your privacy choices",
    body:"We use optional analytics and advertising technologies to understand website use and measure campaigns. They are activated only with your permission. Essential site functions remain active.",
    accept:"Accept all", reject:"Reject optional", settings:"Settings",
    analytics:"Website analytics", ads:"Advertising measurement",
    analyticsHelp:"Helps us understand how the website is used.", adsHelp:"Allows measurement of advertising and conversions.",
    save:"Save my choices", back:"Back", reopen:"Privacy settings",
    note:"You can change your choice at any time using the Privacy settings link."
  };
  let panel, preferences;
  function consentState(p) {
    return {
      analytics_storage: p.analytics ? "granted" : "denied",
      ad_storage: p.ads ? "granted" : "denied",
      ad_user_data: p.ads ? "granted" : "denied",
      ad_personalization: p.ads ? "granted" : "denied"
    };
  }
  function loadTagManager(p) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
    if (!window.vaultxConsentDefaultsSet) {
      window.gtag("consent", "default", {
        analytics_storage:"denied", ad_storage:"denied",
        ad_user_data:"denied", ad_personalization:"denied",
        functionality_storage:"granted", security_storage:"granted",
        wait_for_update:500
      });
      window.vaultxConsentDefaultsSet = true;
    }
    window.gtag("consent", "update", consentState(p));
    if ((!p.analytics && !p.ads) || document.getElementById("vaultx-gtm")) return;
    window.dataLayer.push({"gtm.start": new Date().getTime(), event:"gtm.js"});
    window.gtag("js", new Date());
    const s=document.createElement("script");
    s.id="vaultx-gtm"; s.async=true;
    s.src="https://www.googletagmanager.com/gtm.js?id="+encodeURIComponent(GTM_ID);
    document.head.appendChild(s);
  }
  function store(p) {
    const value={analytics:!!p.analytics,ads:!!p.ads,updatedAt:new Date().toISOString()};
    try { localStorage.setItem(KEY,JSON.stringify(value)); } catch(e) {}
    preferences=value;
    loadTagManager(value);
    if(panel) panel.remove();
    panel=null;
    addReopenButton();
  }
  function addReopenButton() {
    if(document.getElementById("vx-privacy-reopen")) return;
    const b=document.createElement("button");
    b.type="button"; b.id="vx-privacy-reopen"; b.className="vx-privacy-reopen";
    b.textContent=copy.reopen; b.addEventListener("click",()=>showPanel(true));
    document.body.appendChild(b);
  }
  function showPanel(showSettings) {
    if(panel) panel.remove();
    panel=document.createElement("section");
    panel.className="vx-consent-panel";
    panel.setAttribute("role","dialog"); panel.setAttribute("aria-modal","true");
    panel.setAttribute("aria-labelledby","vx-consent-title");
    const a=preferences||{analytics:false,ads:false};
    panel.innerHTML =
      '<div class="vx-consent-card"><h2 id="vx-consent-title"></h2><p class="vx-consent-copy"></p>'+
      '<div class="vx-consent-options" hidden>'+
      '<label class="vx-consent-option"><input id="vx-analytics" type="checkbox"><span><strong></strong><small></small></span></label>'+
      '<label class="vx-consent-option"><input id="vx-ads" type="checkbox"><span><strong></strong><small></small></span></label>'+
      '<p class="vx-consent-note"></p></div>'+
      '<div class="vx-consent-actions"><button type="button" class="vx-consent-reject"></button>'+
      '<button type="button" class="vx-consent-settings"></button>'+
      '<button type="button" class="vx-consent-accept"></button>'+
      '<button type="button" class="vx-consent-save" hidden></button></div>'+
      '<a class="vx-consent-privacy" href="/privacy.html">Privacy Notice</a></div>';
    document.body.appendChild(panel);
    panel.querySelector("h2").textContent=copy.title;
    panel.querySelector(".vx-consent-copy").textContent=copy.body;
    panel.querySelector(".vx-consent-reject").textContent=copy.reject;
    panel.querySelector(".vx-consent-settings").textContent=copy.settings;
    panel.querySelector(".vx-consent-accept").textContent=copy.accept;
    panel.querySelector(".vx-consent-save").textContent=copy.save;
    panel.querySelector(".vx-consent-note").textContent=copy.note;
    const options=panel.querySelector(".vx-consent-options");
    const analytics=panel.querySelector("#vx-analytics"), ads=panel.querySelector("#vx-ads");
    analytics.checked=!!a.analytics; ads.checked=!!a.ads;
    const labels=panel.querySelectorAll(".vx-consent-option strong");
    const helps=panel.querySelectorAll(".vx-consent-option small");
    labels[0].textContent=copy.analytics; labels[1].textContent=copy.ads;
    helps[0].textContent=copy.analyticsHelp; helps[1].textContent=copy.adsHelp;
    const settings=panel.querySelector(".vx-consent-settings");
    const save=panel.querySelector(".vx-consent-save");
    if(showSettings){options.hidden=false;settings.hidden=true;panel.querySelector(".vx-consent-reject").hidden=true;panel.querySelector(".vx-consent-accept").hidden=true;save.hidden=false;}
    settings.addEventListener("click",()=>{options.hidden=false;settings.hidden=true;panel.querySelector(".vx-consent-reject").hidden=true;panel.querySelector(".vx-consent-accept").hidden=true;save.hidden=false;});
    panel.querySelector(".vx-consent-reject").addEventListener("click",()=>store({analytics:false,ads:false}));
    panel.querySelector(".vx-consent-accept").addEventListener("click",()=>store({analytics:true,ads:true}));
    save.addEventListener("click",()=>store({analytics:analytics.checked,ads:ads.checked}));
  }
  function init() {
    try { preferences=JSON.parse(localStorage.getItem(KEY)||"null"); } catch(e) { preferences=null; }
    if(preferences && typeof preferences.analytics==="boolean" && typeof preferences.ads==="boolean") {
      loadTagManager(preferences); addReopenButton();
    } else showPanel(false);
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init,{once:true}); else init();
})();