import{a as v,S as w,i as n}from"./assets/vendor-S2qh7U4E.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))a(t);new MutationObserver(t=>{for(const o of t)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function s(t){const o={};return t.integrity&&(o.integrity=t.integrity),t.referrerPolicy&&(o.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?o.credentials="include":t.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(t){if(t.ep)return;t.ep=!0;const o=s(t);fetch(t.href,o)}})();async function d(r,e=1){return(await v.get("https://pixabay.com/api/",{params:{key:"57224426-952db717284ab9bb4c1fa857b",q:r,image_type:"photo",orientation:"horizontal",safesearch:!0,page:e,per_page:15}})).data}const p=document.querySelector(".gallery"),L=new w(".gallery a",{captionsData:"alt",captionDelay:250});function u(r){p.insertAdjacentHTML("beforeend",r.map(e=>`
        <li class="gallery-item">
            <a class="gallery-link" href="${e.largeImageURL}">
                <img class="gallery-image" src="${e.webformatURL}" alt="${e.tags}" 
                width="360" height="200" />
            </a>
            <div class="description">
            <div class="description-container">
            <p class="description-header">Likes</p>
            <p class="description-text">${e.likes}</p>
            </div>
            <div class="description-container">
            <p class="description-header">Views</p>
            <p class="description-text">${e.views}</p>
            </div>
            <div class="description-container">
            <p class="description-header">Comments</p>
            <p class="description-text">${e.comments}</p>
            </div>
            <div class="description-container">
            <p class="description-header">Downloads</p>
            <p class="description-text">${e.downloads}</p>
            </div>
            </div>
        </li>
            `).join("")),L.refresh()}function C(){p.innerHTML=""}const h=document.querySelector(".loader");function g(){h.classList.add("is-visible")}function m(){h.classList.remove("is-visible")}const l=document.querySelector(".load-btn");function O(){l.classList.add("is-visible")}function f(){l.classList.remove("is-visible")}const y=document.querySelector(".form");y.addEventListener("submit",q);l.addEventListener("click",x);let b="",i=1;async function q(r){r.preventDefault();const e=r.target.elements.search.value.trim();if(i=1,b=e,!e){n.show({message:"Please enter a search query!",backgroundColor:"red",messageColor:"white",progressBarColor:"white",position:"topRight",timeout:8e3,closeOnClick:!0});return}C(),f(),g();try{const s=await d(e,i);if(s.hits.length===0){n.show({message:"Sorry, there are no images matching your search query. Please try again!",backgroundColor:"red",messageColor:"white",progressBarColor:"white",position:"topRight",timeout:8e3,closeOnClick:!0});return}u(s.hits);let a=Math.ceil(s.totalHits/15);i<a&&O(),console.log(s),y.reset()}catch(s){n.error({message:s.message,backgroundColor:"red",messageColor:"white",progressBarColor:"white",position:"topRight",timeout:8e3,closeOnClick:!0})}finally{m()}}async function x(){g();try{i+=1;const r=await d(b,i);u(r.hits);let e=Math.ceil(r.totalHits/15);i>=e&&f()}catch(r){n.error({message:r.message,backgroundColor:"red",messageColor:"white",progressBarColor:"white",position:"topRight",timeout:8e3,closeOnClick:!0})}finally{m(),scrollBy({top:400,left:0,behavior:"smooth"})}}
//# sourceMappingURL=index.js.map
