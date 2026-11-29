import{j as a}from"./data-vendor-Kf9C-jgo.js";import{r as c,b as w,L as U}from"./react-vendor-JqGf0bHC.js";import{u as z,a as M,m as P}from"./cart-iZzmc_NZ.js";import{a as x,s as C,p as m}from"./format-BUC-AMxD.js";/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=(...e)=>e.filter((t,s,n)=>!!t&&t.trim()!==""&&n.indexOf(t)===s).join(" ").trim();/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,s,n)=>n?n.toUpperCase():s.toLowerCase());/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=e=>{const t=D(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var f={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},I=c.createContext({}),O=()=>c.useContext(I),B=c.forwardRef(({color:e,size:t,strokeWidth:s,absoluteStrokeWidth:n,className:r="",children:i,iconNode:d,...y},j)=>{const{size:h=24,strokeWidth:p=2,absoluteStrokeWidth:u=!1,color:k="currentColor",className:l=""}=O()??{},b=n??u?Number(s??p)*24/Number(t??h):s??p;return c.createElement("svg",{ref:j,...f,width:t??h??f.width,height:t??h??f.height,stroke:e??k,strokeWidth:b,className:A("lucide",l,r),...!i&&!F(y)&&{"aria-hidden":"true"},...y},[...d.map(([T,R])=>c.createElement(T,R)),...Array.isArray(i)?i:[i]])});/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o=(e,t)=>{const s=c.forwardRef(({className:n,...r},i)=>c.createElement(B,{ref:i,iconNode:t,className:A(`lucide-${V(_(e))}`,`lucide-${e}`,n),...r}));return s.displayName=_(e),s};/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],g=o("arrow-right",K);/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W=[["circle",{cx:"18.5",cy:"17.5",r:"3.5",key:"15x4ox"}],["circle",{cx:"5.5",cy:"17.5",r:"3.5",key:"1noe27"}],["circle",{cx:"15",cy:"5",r:"1",key:"19l28e"}],["path",{d:"M12 17.5V14l-3-3 4-3 2 3h2",key:"1npguv"}]],ha=o("bike",W);/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q=[["path",{d:"M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",key:"1qvrer"}],["path",{d:"M6 17h12",key:"1jwigz"}]],Z=o("chef-hat",q);/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],ma=o("map-pin",H);/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G=[["path",{d:"M5 12h14",key:"1ays0h"}]],Q=o("minus",G);/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],ya=o("phone",X);/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],S=o("plus",J);/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y=[["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}],["path",{d:"M3.103 6.034h17.794",key:"awc11p"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",key:"o988cm"}]],v=o("shopping-bag",Y);/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aa=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5",key:"slp6dd"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",key:"o0xfot"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05",key:"wn3emo"}]],xa=o("store",aa);/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ea=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],ta=o("trash-2",ea);/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ia=[["path",{d:"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8",key:"n7qcjb"}],["path",{d:"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7",key:"d0u48b"}],["path",{d:"m2.1 21.8 6.4-6.3",key:"yn04lh"}],["path",{d:"m19 5-7 7",key:"194lzd"}]],sa=o("utensils-crossed",ia);/**
 * @license lucide-react v1.28.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const na=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],$=o("x",na);function ra(e){if(!(e!=null&&e.trim()))return null;try{const t=new URL(e,window.location.origin);return t.protocol==="http:"||t.protocol==="https:"?t.href:null}catch{return null}}function N({url:e,ad:t,className:s=""}){const[n,r]=c.useState(!1),i=ra(e);return c.useEffect(()=>r(!1),[i]),!i||n?a.jsx("div",{className:`yh-product-image yh-product-image--fallback ${s}`,role:"img","aria-label":t,children:a.jsx(sa,{"aria-hidden":"true"})}):a.jsx("img",{className:`yh-product-image ${s}`,src:i,alt:t,onError:()=>r(!0)})}function E({value:e,onChange:t,min:s=0,max:n=99,disabled:r=!1,label:i="Adet"}){return a.jsxs("div",{className:"yh-quantity","aria-label":i,children:[a.jsx("button",{type:"button","aria-label":"Adedi azalt",disabled:r||e<=s,onClick:()=>t(e-1),children:a.jsx(Q,{size:15})}),a.jsx("span",{"aria-live":"polite",children:e}),a.jsx("button",{type:"button","aria-label":"Adedi artır",disabled:r||e>=n,onClick:()=>t(e+1),children:a.jsx(S,{size:15})})]})}function pa({urun:e,mevcutAdet:t=0,bekliyor:s=!1,onAdd:n,onDetails:r}){const i=z(e),d=e.sinirsizStok?e.maxSepetAdedi:Math.min(e.maxSepetAdedi,Math.floor(x(e.kullanilabilirStok))),y=t>=d;return a.jsxs("article",{className:"yh-product-card",children:[a.jsxs("button",{className:"yh-product-card__image",type:"button",onClick:()=>r(e),"aria-label":`${e.ad} detaylarını aç`,children:[a.jsx(N,{url:e.resimUrl,ad:e.ad}),x(e.indirimOrani)>0&&a.jsxs("span",{className:"yh-discount",children:["%",C(e.indirimOrani)," indirim"]}),a.jsx("span",{className:`yh-stock ${i?"":"yh-stock--out"}`,children:M(e)})]}),a.jsxs("div",{className:"yh-product-card__body",children:[e.kategori&&a.jsx("span",{className:"yh-product-card__category",children:e.kategori}),a.jsx("button",{className:"yh-product-card__title",type:"button",onClick:()=>r(e),children:e.ad}),a.jsx("p",{className:"yh-product-card__description",children:e.aciklama||"Özenle hazırlanan güncel lezzet."}),a.jsxs("div",{className:"yh-product-card__footer",children:[a.jsxs("div",{className:"yh-price",children:[x(e.indirimOrani)>0&&a.jsx("del",{children:m(e.listeFiyati)}),a.jsx("strong",{children:m(e.birimFiyat)}),a.jsx("small",{children:"KDV dahil"})]}),a.jsx("button",{className:"yh-add-button",type:"button",disabled:!i||y||s,onClick:()=>n(e),"aria-label":`${e.ad} ürününü sepete ekle`,children:s?a.jsx("span",{className:"yh-spinner"}):a.jsx(S,{size:19})})]})]})]})}function L(e,t){const s=c.useRef(null),n=c.useRef(t);return c.useEffect(()=>{n.current=t},[t]),c.useEffect(()=>{var d;if(!e)return;const r=document.body.style.overflow;document.body.style.overflow="hidden";const i=y=>{y.key==="Escape"&&n.current()};return window.addEventListener("keydown",i),(d=s.current)==null||d.focus(),()=>{document.body.style.overflow=r,window.removeEventListener("keydown",i)}},[e]),s}function ja({urun:e,mevcutAdet:t,bekliyor:s,onClose:n,onAdd:r}){const[i,d]=c.useState(1),y=L(!!e,n);if(c.useEffect(()=>d(1),[e==null?void 0:e.id]),!e)return null;const j=e.sinirsizStok?e.maxSepetAdedi:Math.min(e.maxSepetAdedi,Math.floor(x(e.kullanilabilirStok))),h=Math.max(0,j-t);return w.createPortal(a.jsx("div",{className:"yh-overlay",onMouseDown:p=>{p.target===p.currentTarget&&n()},children:a.jsxs("div",{className:"yh-product-dialog",role:"dialog","aria-modal":"true","aria-labelledby":"yh-product-dialog-title",tabIndex:-1,ref:y,children:[a.jsx("button",{className:"yh-icon-button yh-dialog-close",type:"button",onClick:n,"aria-label":"Ürün detayını kapat",children:a.jsx($,{size:20})}),a.jsxs("div",{className:"yh-product-dialog__visual",children:[a.jsx(N,{url:e.resimUrl,ad:e.ad}),x(e.indirimOrani)>0&&a.jsxs("span",{className:"yh-discount",children:["%",C(e.indirimOrani)," indirim"]})]}),a.jsxs("div",{className:"yh-product-dialog__content",children:[e.kategori&&a.jsx("span",{className:"yh-eyebrow",children:e.kategori}),a.jsx("h2",{id:"yh-product-dialog-title",children:e.ad}),a.jsx("p",{className:"yh-product-dialog__description",children:e.aciklama||"Taze malzemelerle özenle hazırlanan bu lezzeti kaçırmayın."}),a.jsxs("div",{className:"yh-product-dialog__meta",children:[a.jsx("span",{className:`yh-stock ${z(e)?"":"yh-stock--out"}`,children:M(e)}),a.jsxs("span",{children:["KDV oranı %",e.kdvOrani]})]}),a.jsxs("div",{className:"yh-price yh-price--large",children:[x(e.indirimOrani)>0&&a.jsx("del",{children:m(e.listeFiyati)}),a.jsx("strong",{children:m(e.birimFiyat)}),a.jsx("small",{children:"KDV dahil"})]}),h>0?a.jsxs("div",{className:"yh-product-dialog__actions",children:[a.jsx(E,{value:Math.min(i,h),onChange:d,min:1,max:h}),a.jsxs("button",{className:"yh-button yh-button--gold",type:"button",disabled:s,onClick:()=>r(e,Math.min(i,h)),children:[s?a.jsx("span",{className:"yh-spinner"}):a.jsx(v,{size:18}),"Sepete ekle · ",m(x(e.birimFiyat)*Math.min(i,h))]})]}):a.jsx("div",{className:"yh-inline-note",children:"Bu üründen sepete eklenebilecek adet kalmadı."})]})]})}),document.body)}function ua({magaza:e,sepet:t,sepetHata:s,open:n,bekliyor:r,onClose:i,onUpdate:d,onRemove:y,onYenidenDene:j}){const h=L(n,i);if(!n)return null;const p=(t==null?void 0:t.kalemler)??[],u=P(e,t),k=Math.max(0,x(e.minimumSiparis)-x(t==null?void 0:t.araToplam));return w.createPortal(a.jsx("div",{className:"yh-overlay yh-overlay--drawer",onMouseDown:l=>{l.target===l.currentTarget&&i()},children:a.jsxs("div",{className:"yh-cart-drawer",role:"dialog","aria-modal":"true","aria-labelledby":"yh-cart-title",tabIndex:-1,ref:h,children:[a.jsxs("div",{className:"yh-cart-drawer__header",children:[a.jsxs("div",{children:[a.jsx("span",{className:"yh-eyebrow",children:"Siparişiniz"}),a.jsxs("h2",{id:"yh-cart-title",children:["Sepet ",a.jsxs("small",{children:[(t==null?void 0:t.toplamAdet)??0," ürün"]})]})]}),a.jsx("button",{className:"yh-icon-button",type:"button",onClick:i,"aria-label":"Sepeti kapat",children:a.jsx($,{size:21})})]}),s?a.jsxs("div",{className:"yh-empty-state",children:[a.jsx("span",{className:"yh-empty-state__icon",children:a.jsx(v,{size:30})}),a.jsx("h3",{children:"Sepetiniz yüklenemedi"}),a.jsx("p",{children:s}),a.jsx("button",{className:"yh-button yh-button--dark",type:"button",onClick:j,children:"Tekrar dene"})]}):p.length===0?a.jsxs("div",{className:"yh-empty-state",children:[a.jsx("span",{className:"yh-empty-state__icon",children:a.jsx(v,{size:30})}),a.jsx("h3",{children:"Sepetiniz henüz boş"}),a.jsx("p",{children:"Günün lezzetlerini keşfedin, seçtiklerinizi buraya ekleyin."}),a.jsxs("button",{className:"yh-button yh-button--dark",type:"button",onClick:i,children:["Menüye dön ",a.jsx(g,{size:17})]})]}):a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"yh-cart-items",children:p.map(l=>a.jsxs("article",{className:"yh-cart-item",children:[a.jsx(N,{url:l.resimUrl,ad:l.urunAd}),a.jsxs("div",{className:"yh-cart-item__content",children:[a.jsxs("div",{className:"yh-cart-item__top",children:[a.jsxs("div",{children:[a.jsx("h3",{children:l.urunAd}),a.jsx("span",{children:m(l.birimFiyat)})]}),a.jsx("button",{className:"yh-icon-button",type:"button",disabled:r,onClick:()=>y(l.urunId),"aria-label":`${l.urunAd} ürününü sepetten çıkar`,children:a.jsx(ta,{size:17})})]}),a.jsxs("div",{className:"yh-cart-item__bottom",children:[a.jsx(E,{value:l.adet,min:1,max:l.maxSepetAdedi,disabled:r,onChange:b=>d(l.urunId,b),label:`${l.urunAd} adedi`}),a.jsx("strong",{children:m(l.satirToplami)})]})]})]},l.urunId))}),a.jsxs("div",{className:"yh-cart-summary",children:[!u&&a.jsxs("div",{className:"yh-minimum-note",children:[a.jsx(Z,{size:18}),a.jsxs("span",{children:["Sipariş için ",m(k)," daha ürün ekleyin."]})]}),a.jsxs("dl",{children:[a.jsxs("div",{children:[a.jsx("dt",{children:"Ara toplam"}),a.jsx("dd",{children:m(t==null?void 0:t.araToplam)})]}),x(t==null?void 0:t.indirimTutari)>0&&a.jsxs("div",{className:"yh-saving",children:[a.jsx("dt",{children:"İndirim"}),a.jsxs("dd",{children:["−",m(t==null?void 0:t.indirimTutari)]})]}),a.jsxs("div",{children:[a.jsx("dt",{children:"KDV dahil toplam"}),a.jsx("dd",{children:m(t==null?void 0:t.toplamTutar)})]})]}),a.jsx("p",{className:"yh-cart-summary__note",children:"Teslimat ücreti ve ücretsiz teslimat koşulu sonraki adımda hesaplanır."}),u?a.jsxs(U,{className:"yh-button yh-button--gold yh-button--full",to:`/yemek-magaza/${encodeURIComponent(e.magazaKodu)}/sepet`,onClick:i,children:["Alışverişi tamamla ",a.jsx(g,{size:18})]}):a.jsx("button",{className:"yh-button yh-button--gold yh-button--full",type:"button",disabled:!0,children:"Alışverişi tamamla"})]})]})]})}),document.body)}export{g as A,ha as B,ua as C,ma as M,ya as P,xa as S,sa as U,$ as X,v as a,pa as b,o as c,ja as d,N as e,Z as f};
