
(function(){
'use strict';
var stage=document.getElementById('hero-art-stage'),mount=document.getElementById('hero-model-mount'),button=document.getElementById('hero-enable'),status=document.getElementById('hero-model-status'),hint=document.getElementById('hero-interaction-hint');
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function supports3D(){try{var c=document.createElement('canvas'),gl=c.getContext('webgl2');if(!gl)return false;var ext=gl.getExtension('WEBGL_lose_context');if(ext)ext.loseContext();return !!window.customElements;}catch(e){return false;}}
if(stage&&mount&&button&&status){
 var active=false,loading=false,timeout=null,model=null,poster=stage.querySelector('.hero-poster');
 var supported=supports3D();
 function still(message){clearTimeout(timeout);loading=false;active=false;mount.classList.remove('is-ready');while(mount.firstChild)mount.removeChild(mount.firstChild);model=null;poster.hidden=false;button.disabled=false;button.textContent='Explore in 3D';status.textContent=message||'Metallic sculpture · still view';if(hint)hint.textContent='STILL / INTERACTIVE EXPERIENCE';}
 function start(){
  if(loading)return;if(active){still();return;}
  loading=true;button.disabled=true;status.textContent='Loading 3D… still artwork remains visible';
  timeout=setTimeout(function(){still('3D unavailable or slow · still artwork shown');},15000);
  function create(){if(!loading||active)return;model=document.createElement('model-viewer');var m=model;m.setAttribute('src','https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/IridescenceAbalone/glTF-Binary/IridescenceAbalone.glb');m.setAttribute('alt','Interactive metallic shell sculpture');m.setAttribute('camera-controls','');m.setAttribute('touch-action','pan-y');m.setAttribute('disable-zoom','');m.setAttribute('interaction-prompt','none');m.setAttribute('camera-orbit','30deg 62deg 105%');m.setAttribute('field-of-view','34deg');m.setAttribute('environment-image','neutral');m.setAttribute('exposure','1.05');m.setAttribute('shadow-intensity','0');if(!reduced){m.setAttribute('auto-rotate','');m.setAttribute('auto-rotate-delay','1800');m.setAttribute('rotation-per-second','12deg');}
  m.addEventListener('load',function(){if(model!==m||!loading)return;clearTimeout(timeout);loading=false;active=true;try{var materials=m.model.materials;for(var i=0;i<materials.length;i++){var p=materials[i].pbrMetallicRoughness;if(p.baseColorTexture)p.baseColorTexture.setTexture(null);if(p.metallicRoughnessTexture)p.metallicRoughnessTexture.setTexture(null);p.setBaseColorFactor([.48,.55,.66,1]);p.setMetallicFactor(.98);p.setRoughnessFactor(.19);}}catch(e){}poster.hidden=true;mount.classList.add('is-ready');status.textContent='Drag or swipe to rotate';button.disabled=false;button.textContent='Switch to still view';if(hint)hint.textContent='DRAG / SWIPE TO EXPLORE';});
  m.addEventListener('error',function(){if(model===m)still('3D unavailable · still artwork shown');});mount.appendChild(m);
  }
  if(customElements.get('model-viewer'))create();else{var lib=document.querySelector('script[data-hero-library]');if(!lib){lib=document.createElement('script');lib.type='module';lib.src='https://cdn.jsdelivr.net/npm/@google/model-viewer@4.1.0/dist/model-viewer.min.js';lib.setAttribute('data-hero-library','');lib.onerror=function(){lib.remove();still('3D library unavailable · still artwork shown');};document.head.appendChild(lib);}customElements.whenDefined('model-viewer').then(create);}
 }
 if(supported){button.hidden=false;button.addEventListener('click',start);if(!reduced&&!(navigator.connection&&navigator.connection.saveData)&&(!navigator.deviceMemory||navigator.deviceMemory>=4)&&window.matchMedia&&window.matchMedia('(min-width: 901px) and (pointer: fine)').matches){start();}}else{status.textContent='Still artwork · no 3D required';}
}
var viewers=document.querySelectorAll('.viewer-optional');
for(var j=0;j<viewers.length;j++){(function(viewer){var b=viewer.querySelector('.viewer-launch'),s=viewer.querySelector('.viewer-status'),frame=null;if(!b)return;b.hidden=false;b.addEventListener('click',function(){if(frame){frame.parentNode.removeChild(frame);frame=null;viewer.classList.remove('is-active');b.textContent='Load interactive 3D';s.textContent='Interactive 3D is optional.';return;}frame=document.createElement('iframe');frame.title='Interactive 3D model';frame.src=viewer.getAttribute('data-viewer-src');frame.allow='autoplay; fullscreen; xr-spatial-tracking';frame.setAttribute('allowfullscreen','');viewer.appendChild(frame);viewer.classList.add('is-active');b.textContent='Close 3D';s.textContent='If the viewer does not load, open the original model.';});})(viewers[j]);}
})();
