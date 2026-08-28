import{a as C,S as v,i}from"./assets/vendor-S2qh7U4E.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))n(t);new MutationObserver(t=>{for(const r of t)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function s(t){const r={};return t.integrity&&(r.integrity=t.integrity),t.referrerPolicy&&(r.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?r.credentials="include":t.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(t){if(t.ep)return;t.ep=!0;const r=s(t);fetch(t.href,r)}})();async function u(o,e=1){return(await C.get("https://pixabay.com/api/",{params:{key:"57224426-952db717284ab9bb4c1fa857b",q:o,image_type:"photo",orientation:"horizontal",safesearch:!0,page:e,per_page:15}})).data}const p=document.querySelector(".gallery"),L=new v(".gallery a",{captionsData:"alt",captionDelay:250});function h(o){p.insertAdjacentHTML("beforeend",o.map(e=>`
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
            `).join("")),L.refresh()}function k(){p.innerHTML=""}const g=document.querySelector(".loader");function m(){g.classList.add("is-visible")}function f(){g.classList.remove("is-visible")}const d=document.querySelector(".load-btn");function y(){d.classList.add("is-visible")}function c(){d.classList.remove("is-visible")}const w=document.querySelector(".form");w.addEventListener("submit",B);d.addEventListener("click",O);let b="",a=1;async function B(o){o.preventDefault();const e=o.target.elements.search.value.trim();if(a=1,b=e,!e){i.show({message:"Please enter a search query!",backgroundColor:"red",messageColor:"white",progressBarColor:"white",position:"topRight",timeout:8e3,closeOnClick:!0});return}k(),c(),m();try{const s=await u(e,a);if(s.hits.length===0){i.show({message:"Sorry, there are no images matching your search query. Please try again!",backgroundColor:"red",messageColor:"white",progressBarColor:"white",position:"topRight",timeout:8e3,closeOnClick:!0});return}h(s.hits);let n=Math.ceil(s.totalHits/15);a<n?y():i.show({message:"We're sorry, but you've reached the end of search results.",backgroundColor:"blue",messageColor:"white",progressBarColor:"white",position:"topRight",timeout:8e3,closeOnClick:!0}),console.log(s),w.reset()}catch(s){i.error({message:s.message,backgroundColor:"red",messageColor:"white",progressBarColor:"white",position:"topRight",timeout:8e3,closeOnClick:!0})}finally{f()}}async function O(){m();try{c(),a+=1;const o=await u(b,a);h(o.hits);let e=Math.ceil(o.totalHits/15);a<e?y():(c(),i.show({message:"We're sorry, but you've reached the end of search results.",backgroundColor:"blue",messageColor:"white",progressBarColor:"white",position:"topRight",timeout:8e3,closeOnClick:!0}))}catch(o){i.error({message:o.message,backgroundColor:"red",messageColor:"white",progressBarColor:"white",position:"topRight",timeout:8e3,closeOnClick:!0})}finally{f();const{height:o}=document.querySelector(".gallery-item").getBoundingClientRect();window.scrollBy({top:o*2,behavior:"smooth"})}}
//# sourceMappingURL=index.js.map
