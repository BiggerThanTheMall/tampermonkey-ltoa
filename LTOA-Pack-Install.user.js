// ==UserScript==
// @name         LTOA - Pack Outils Tampermonkey
// @namespace    https://github.com/BiggerThanTheMall/tampermonkey-ltoa
// @version      1.1.5
// @description  Point d'entrée unique pour installer ou remettre à jour les outils LTOA.
// @author       LTOA Assurances
// @match        https://courtage.modulr.fr/*
// @run-at       document-idle
// @grant        GM_openInTab
// @updateURL    https://raw.githubusercontent.com/BiggerThanTheMall/tampermonkey-ltoa/main/LTOA-Pack-Install.user.js
// @downloadURL  https://raw.githubusercontent.com/BiggerThanTheMall/tampermonkey-ltoa/main/LTOA-Pack-Install.user.js
// ==/UserScript==

(function () {
    'use strict';

    const SCRIPTS = [
        ['Rapport d’activité · v5.10.2', 'https://raw.githubusercontent.com/BiggerThanTheMall/G-n-re-un-rapport-d-activit-quotidien-complet-emails-t-ches-journalisation-vulgaris-e-/main/LTOA-Modulr-Rapport-Quotidien.user.js'],
        ['Tâche au changement d’état du devis · v11.3.7', 'https://raw.githubusercontent.com/BiggerThanTheMall/tache_automatique/main/creation_tache_automatique_changement_etat_devis.user.js'],
        ['Préparer une copie de tâche · v2.4', 'https://raw.githubusercontent.com/BiggerThanTheMall/terminer-et-dupliquer-tache/main/terminer-et-dupliquer-tache.user.js'],
        ['Dupliquer et associer client · v1.9.3', 'https://raw.githubusercontent.com/BiggerThanTheMall/Duplique-une-fiche-client-et-l-associe-automatiquement-au-client-d-origine/main/Modulr-Dupliquer-Associer-Client.user.js'],
        ['Association rapide fiches récentes · v1.1.5', 'https://raw.githubusercontent.com/BiggerThanTheMall/classer_mail_fiche_recentes/main/Modulr-Association-Rapide.user.js'],
        ['Aperçu email centré · v1.0.3', 'https://raw.githubusercontent.com/BiggerThanTheMall/Modulr-Apercu-Email-Centre.user.js/main/Modulr-Apercu-Email-Centre.user.js'],
        ['Boutons copie rapide · v2.1.0', 'https://raw.githubusercontent.com/BiggerThanTheMall/ModulR-Boutons-Copie/main/Modulr-Boutons-Copie-Rapide.user.js'],
        ['Affichage âge client · v1.1.3', 'https://raw.githubusercontent.com/BiggerThanTheMall/ModulR-Affichage-Age/main/Modulr-Affichage-Age.user.js'],
        ['Âge dirigeants entreprise · v2.3.1', 'https://raw.githubusercontent.com/BiggerThanTheMall/-l-ge-et-la-date-de-naissance-de-TOUS-les-dirigeants/main/Modulr-Age-Dirigeants-Entreprise.user.js'],
        ['Création devis en masse · v2.0.4', 'https://raw.githubusercontent.com/BiggerThanTheMall/cr-er-plusieurs-devis-simultan-ment/main/modulr-creation-devis-en-masse-iframes.user.js'],
        ['Export client vers AXA · v4.11.0', 'https://raw.githubusercontent.com/BiggerThanTheMall/Exporte-automatiquement-un-client-de-Modulr-vers-OGGO-Data-ou-AXA-Particulier-Entreprise-/main/Modulr-Export-Client-OGGO-AXA.user.js'],
        ['OGGO Projet chaud sur le site OGGO · v1.5.1', 'https://raw.githubusercontent.com/BiggerThanTheMall/OGGO-DATA-Projet-Chaud/main/OGGO-Projet-Chaud-Auto.user.js'],
        ['OCR documents vers ModulR · v10.2.5', 'https://raw.githubusercontent.com/BiggerThanTheMall/Auto-remplissage-CRM-Modulr---OCR-CNI-Permis-Passeport-KBIS-via-Gemini/main/Modulr-Remplissage-Auto-OCR-V9.user.js'],
        ['Correcteur email Gemini · v3.4.4', 'https://raw.githubusercontent.com/BiggerThanTheMall/modulr-gemini-email-corrector/main/Modulr_-_Correcteur_Email_Gemini.user.js'],
        ['Dictée email · v3.2.0', 'https://raw.githubusercontent.com/BiggerThanTheMall/ecriture_mail_reconnaissance_vocale/main/micro_mail_vocal.user.js'],
        ['Assistant vocal notes et tâches · v9.9.1', 'https://raw.githubusercontent.com/BiggerThanTheMall/ajout_notes_et_taches_par_prise__2_note_vocale/main/ajout_note_et_tache_vocale.user.js'],
        ['Liaison DER mail · v8.5', 'https://raw.githubusercontent.com/BiggerThanTheMall/ajouter-der-mail/main/bouton-DER-mail.user.js'],
        ['Import Aircall · v1.2.4', 'https://raw.githubusercontent.com/BiggerThanTheMall/modulr-aircall-import/main/modulr-aircall-import.user.js'],
        ['Déclaration AGIS · v1.1.8', 'https://raw.githubusercontent.com/BiggerThanTheMall/declaration-agis/main/declaration-agis-automatique.user.js'],
        ['Déclaration CIEL · v1.0.20', 'https://raw.githubusercontent.com/BiggerThanTheMall/declaration-ciel/main/declaration-ciel-automatique.user.js'],
        ['REPAM rappel adhésion · v3.3.1', 'https://raw.githubusercontent.com/BiggerThanTheMall/tampermonkey-ltoa/main/REPAM-Rappel-Adhesion.user.js'],
        ['Export ModulR vers KOALAH · v0.4.14', 'https://raw.githubusercontent.com/BiggerThanTheMall/export_modulr_koalah/main/export_modulr_koalah.user.js']
    ];

    if(window.top!==window.self||document.getElementById('ltoa-pack-launcher'))return;
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
    let sending=false;

    function showPack() {
        if(document.getElementById('ltoa-pack-overlay'))return;
        const overlay=document.createElement('div');
        overlay.id='ltoa-pack-overlay';
        overlay.style.cssText='position:fixed;inset:0;background:rgba(15,35,55,.38);backdrop-filter:blur(2px);z-index:2147483647;display:grid;place-items:center;padding:12px';
        const dialog=document.createElement('section');
        dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');
        dialog.setAttribute('aria-labelledby','ltoa-pack-title');
        dialog.style.cssText='font:inherit;width:min(670px,94vw);max-height:88vh;display:flex;flex-direction:column;gap:12px;background:white;color:#1b2b3a;border:1px solid #dfe7ed;border-radius:15px;box-shadow:0 12px 44px #122b4330;padding:20px;box-sizing:border-box';
        const text=(tag,content,style)=>{
            const e=document.createElement(tag);e.textContent=content;e.style.cssText=style;return e;
        };
        const action=(label,fn)=>{
            const b=text('button',label,'font:inherit;font-size:13px;font-weight:600;min-height:32px;padding:5px 11px;background:#fff;color:#245674;border:1px solid #bdd0dc;border-radius:7px;cursor:pointer');
            b.type='button';b.onclick=fn;return b;
        };
        const title=text('h2','Outils LTOA','font:inherit;font-weight:650;font-size:20px;margin:0');
        title.id='ltoa-pack-title';
        const close=action('Fermer',()=>{overlay.remove();launcher.focus?.()});
        const header=document.createElement('div');
        header.style.cssText='display:flex;align-items:center;justify-content:space-between';
        header.append(title,close);
        const info=text('p','Choisissez un outil ou ouvrez le pack complet. Tampermonkey vous demandera de confirmer chaque installation ou mise à jour.','font:inherit;font-size:13px;color:#526678;line-height:1.55;margin:0');
        info.setAttribute('role','status');
        const list=document.createElement('div');
        list.style.cssText='overflow-y:auto;overscroll-behavior:contain;min-height:0;border:1px solid #e1e9ee;border-radius:10px';
        const links=[];
        const open=(url,active)=>GM_openInTab(url,{active,insert:true,setParent:true});
        const all=action('Ouvrir les '+SCRIPTS.length+' installations',async()=>{
            if(sending||!overlay.isConnected)return;
            sending=true;
            const update=value=>{all.disabled=value;links.forEach(b=>b.disabled=value);};
            update(true);
            try{
                for(const [index,[,url]] of SCRIPTS.entries()){
                    if(!overlay.isConnected)return;
                    info.textContent='Ouverture de la fiche '+(index+1)+' sur '+SCRIPTS.length+' · Fermer interrompt les ouvertures restantes.';
                    open(url,false);
                    await sleep(350);
                }
                info.textContent='Vérifiez les onglets Tampermonkey et confirmez les mises à jour souhaitées.';
            }catch{info.textContent='Ouverture interrompue. Utilisez le bouton Installer de l’outil concerné.';}
            finally{sending=false;update(false);}
        });
        all.id='ltoa-pack-open-all';all.style.background='#245c7a';all.style.color='#fff';all.style.minHeight='37px';
        for(const [name,url] of SCRIPTS){
            const row=document.createElement('div');
            row.style.cssText='display:flex;align-items:center;gap:10px;justify-content:space-between;padding:9px 13px;border-bottom:1px solid #e7eef2';
            const btn=action('Installer',()=>{
                if(sending||!overlay.isConnected)return;
                try{open(url,true)}catch{info.textContent='Ouverture impossible. Utilisez la page d’installation LTOA.';}
            });
            btn.setAttribute('aria-label','Installer ou mettre à jour '+name);
            links.push(btn);
            row.append(text('span',name,'font:inherit;font-size:13px;overflow-wrap:anywhere'),btn);
            list.appendChild(row);
        }
        dialog.append(header,info,list,all);overlay.appendChild(dialog);
        overlay.addEventListener('click',e=>{if(e.target===overlay)close.click()});
        overlay.addEventListener('keydown',e=>{
            if(e.key==='Escape'){e.stopPropagation();close.click();}
            if(e.key==='Tab'){
                const last=all.disabled?close:all;
                if(e.shiftKey&&e.target===close){e.preventDefault();last.focus?.()}
                else if(!e.shiftKey&&e.target===last){e.preventDefault();close.focus?.()}
            }
        });
        document.body.appendChild(overlay);close.focus?.();
    }

    const launcher=document.createElement('button');
    launcher.id='ltoa-pack-launcher';launcher.type='button';launcher.onclick=showPack;
    launcher.title='Pack LTOA · 1.1.5';
    launcher.setAttribute('aria-label','Installer ou mettre à jour les outils LTOA');
    const bar=document.querySelector('#main-header-nav.app_header_shortcuts');
    if(bar){
        const host=document.createElement('span');host.className='app_header_shortcut';
        launcher.className='ui_icon_button';launcher.style.cssText='display:flex;align-items:center;justify-content:center;cursor:pointer;width:32px;height:32px;color:inherit;background:transparent;border:0;border-radius:7px';
        launcher.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><path d="M17.5 14v7M14 17.5h7"/></svg>';
        host.append(launcher);bar.append(host);
    }else{
        launcher.textContent='Pack LTOA';
        launcher.style.cssText='position:fixed;right:18px;bottom:18px;z-index:99991;padding:8px 12px;border:0;border-radius:7px;background:#245c7a;color:white;font:600 13px system-ui;cursor:pointer';
        document.body.appendChild(launcher);
    }
})();
