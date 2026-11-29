import{c as pe,u as Z,b as J,j as e}from"./data-vendor-Kf9C-jgo.js";import{r as c}from"./react-vendor-JqGf0bHC.js";import{P as C,cv as E,K as I,di as W,H as ee,aH as ae,x as se,bs as ie,at as le,t as me,bu as $,J as ne,a3 as re,F as oe,ay as de,_ as ge,o as he,bM as fe,aI as ke,ax as ce,a8 as ye,az as je,aM as Ne}from"./index-yc1YzXgE.js";import{A as P,m as w}from"./ui-vendor-CF75_JfQ.js";import"./export-vendor-Dn1uR4XM.js";import"./date-vendor-Bs1j66ok.js";import"./form-vendor-MpcUs49r.js";const U={BRANCH:"Şube / Tesis",DEPARTMENT:"Departman",DIVISION:"Bölüm",UNIT:"Birim",TEAM:"Takım"},T="/pdks/organization-units",H={getTree:async()=>{const a=await C.get(T);return E(a)||[]},getById:async a=>{const t=await C.get(`${T}/${a}`);return E(t)},create:async a=>{const t=await C.post(T,a);return E(t)},update:async(a,t)=>{const l=await C.put(`${T}/${a}`,t);return E(l)},move:async(a,t)=>{const l=t?`?newParentId=${t}`:"",o=await C.patch(`${T}/${a}/move${l}`);return E(o)},delete:async a=>{await C.delete(`${T}/${a}`)},getTypes:async()=>{const a=await C.get(`${T}/enums/types`);return E(a)||[]}},Y={tree:["organization-units-admin","tree"]};function ve(){return pe({queryKey:Y.tree,queryFn:H.getTree,staleTime:30*1e3})}function we(){const a=Z();return J({mutationFn:t=>H.create(t),onSuccess:()=>{I.success("Departman oluşturuldu"),a.invalidateQueries({queryKey:Y.tree})},onError:t=>I.error(W(t,"Departman oluşturulamadı"))})}function ze(){const a=Z();return J({mutationFn:({id:t,data:l})=>H.update(t,l),onSuccess:()=>{I.success("Departman güncellendi"),a.invalidateQueries({queryKey:Y.tree})},onError:t=>I.error(W(t,"Güncelleme başarısız"))})}function Ce(){const a=Z();return J({mutationFn:t=>H.delete(t),onSuccess:()=>{I.success("Departman silindi"),a.invalidateQueries({queryKey:Y.tree})},onError:t=>I.error(W(t,"Silme başarısız"))})}const xe=["BRANCH","DEPARTMENT","DIVISION","UNIT","TEAM"];function Te(a){const t=[],l=new Set,o=(s,i=null)=>{var x;for(const u of s)l.has(u.id)||(l.add(u.id),t.push({...u,parentId:u.parentId??i}),(x=u.children)!=null&&x.length&&o(u.children,u.id))};o(a);const n=new Map;return t.forEach(s=>{s.path&&n.set(s.path,s.id)}),t.map(s=>{if(s.parentId!=null||!s.path)return s;const i=s.path.lastIndexOf("/");if(i<=0)return s;const x=s.path.slice(0,i),u=n.get(x);return u!=null?{...s,parentId:u}:s})}function Se(a){const t=new Map;a.forEach(n=>{t.set(n.id,{...n,children:[]})});const l=[];t.forEach(n=>{const s=n.parentId!=null?t.get(n.parentId):void 0;s&&s.id!==n.id?(s.children=s.children??[],s.children.push(n)):l.push(n)});const o=n=>{n.sort((s,i)=>(s.sortOrder??0)-(i.sortOrder??0)||s.name.localeCompare(i.name,"tr")),n.forEach(s=>{var i;(i=s.children)!=null&&i.length&&o(s.children)})};return o(l),l}function te(a){const t=[],l=o=>{o.forEach(n=>{var s;(s=n.children)!=null&&s.length&&(t.push(n.id),l(n.children))})};return l(a),t}function Ae(a){const t=[],l=o=>{var n;(n=o.children)==null||n.forEach(s=>{t.push(s.id),l(s)})};return l(a),t}function Ee(a){switch(a){case"BRANCH":return ie;case"DEPARTMENT":return le;case"DIVISION":return se;case"UNIT":return Ne;case"TEAM":return je;default:return $}}function Ie(a,t){if(!t.trim())return!0;const l=t.toLocaleLowerCase("tr");return[a.name,a.code,a.shortName,a.description,a.city,U[a.unitType]].filter(Boolean).some(o=>String(o).toLocaleLowerCase("tr").includes(l))}function Ke(){var R;const{data:a,isLoading:t,isFetching:l,refetch:o}=ve(),n=we(),s=ze(),i=Ce(),[x,u]=c.useState(""),[p,h]=c.useState(new Set),[d,k]=c.useState(null),[m,B]=c.useState(null),[N,v]=c.useState(null),z=c.useRef(!1),f=c.useMemo(()=>Te(a??[]),[a]),g=c.useMemo(()=>Se(f),[f]);c.useEffect(()=>{!g.length||z.current||(h(new Set(te(g))),z.current=!0)},[g]);const L=f.filter(r=>r.active).length,D=f.filter(r=>r.unitType==="BRANCH").length,K=f.filter(r=>r.unitType==="DEPARTMENT").length,S=c.useMemo(()=>{if(!x.trim())return g;const r=b=>{const y=(b.children??[]).map(r).filter(be=>be!==null);return Ie(b,x)||y.length>0?{...b,children:y}:null};return g.map(r).filter(b=>b!==null)},[g,x]),q=r=>{h(b=>{const y=new Set(b);return y.has(r)?y.delete(r):y.add(r),y})},O=()=>{h(new Set(te(g)))},_=()=>h(new Set),A=(r=null)=>{k({mode:"create",parentId:r})},M=r=>{k({mode:"edit",item:r,parentId:r.parentId??null})},G=r=>{if(d){if(d.mode==="create"){n.mutate(r,{onSuccess:()=>{k(null),v("Organizasyon birimi başarıyla oluşturuldu."),o()}});return}d.item&&s.mutate({id:d.item.id,data:r},{onSuccess:()=>{k(null),v("Organizasyon birimi başarıyla güncellendi."),o()}})}},V=()=>{m&&i.mutate(m.id,{onSuccess:()=>{B(null),v("Organizasyon birimi silindi."),o()}})},Q=n.isPending||s.isPending||i.isPending;return c.useEffect(()=>{if(!N)return;const r=window.setTimeout(()=>v(null),3500);return()=>window.clearTimeout(r)},[N]),e.jsxs("div",{className:"lux-page min-h-screen px-4 py-6 text-slate-800 dark:text-slate-200 sm:px-6 lg:px-8",children:[e.jsxs("div",{className:"relative mx-auto max-w-[1580px] space-y-7",children:[e.jsxs("header",{className:"lux-header flex flex-col justify-between gap-5 lg:flex-row lg:items-end",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.24em] text-[#a17c3c]",children:[e.jsx("span",{className:"h-2 w-2 rounded-full bg-[#c9a45c] shadow-[0_0_10px_#c9a45c]"}),"PDKS / ORGANİZASYON YÖNETİMİ"]}),e.jsx("h1",{className:"text-3xl font-extrabold tracking-tight text-[#172235] dark:text-white sm:text-[38px]",children:"Organizasyon Birimleri"}),e.jsx("p",{className:"mt-2 max-w-2xl text-sm leading-7 text-slate-500 dark:text-slate-400",children:"Kurumunuzun organizasyon yapısını, bağlı birimlerini ve hiyerarşik ilişkilerini tek merkezden yönetin."})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsxs("button",{type:"button",onClick:()=>o(),disabled:l,className:"lux-secondary-button",children:[e.jsx(ee,{className:l?"animate-spin":"",size:15}),"Yenile"]}),e.jsxs("button",{type:"button",onClick:()=>A(null),className:"lux-primary-button",children:[e.jsx(ae,{size:17}),"Yeni Şube / Tesis"]})]})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3 xl:grid-cols-4",children:[e.jsx(F,{label:"Toplam Birim",value:f.length,icon:e.jsx(se,{}),description:"Kayıtlı organizasyon birimi",index:1}),e.jsx(F,{label:"Şube / Tesis",value:D,icon:e.jsx(ie,{}),description:"Ana organizasyon noktası",index:2}),e.jsx(F,{label:"Departman",value:K,icon:e.jsx(le,{}),description:"Departman sayısı",index:3}),e.jsx(F,{label:"Aktif Birim",value:L,icon:e.jsx(me,{}),description:"Kullanımda olan birimler",accent:!0,index:4})]}),e.jsxs("section",{className:"lux-panel overflow-hidden",children:[e.jsx("div",{className:"lux-panel-header border-b px-5 py-5 sm:px-7",children:e.jsxs("div",{className:"flex flex-col justify-between gap-5 xl:flex-row xl:items-center",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"lux-heading-icon",children:e.jsx($,{size:20})}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-base font-extrabold text-[#19263b] dark:text-white",children:"Organizasyon Ağacı"}),e.jsx("p",{className:"mt-1 text-xs text-slate-500 dark:text-slate-400",children:"Kurumsal hiyerarşi ve birim yönetimi"})]})]}),e.jsxs("div",{className:"flex flex-col gap-2 sm:flex-row sm:items-center",children:[e.jsxs("div",{className:"lux-search relative min-w-0 sm:w-80",children:[e.jsx(ne,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 text-[#ad8b4c]",size:17}),e.jsx("input",{value:x,onChange:r=>u(r.target.value),placeholder:"Birim, kod veya tür ara...",className:"h-11 w-full rounded-xl border bg-white pl-10 pr-10 text-sm outline-none dark:bg-slate-900"}),x&&e.jsx("button",{type:"button",onClick:()=>u(""),className:"absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-amber-600",children:e.jsx(re,{size:16})})]}),e.jsxs("div",{className:"flex items-center gap-1 rounded-xl border border-[#d9c59d]/60 bg-[#f8f4eb] p-1 dark:border-slate-700 dark:bg-slate-800",children:[e.jsx("button",{type:"button",onClick:O,className:"rounded-lg px-3 py-2 text-xs font-bold text-[#806638] transition hover:bg-white dark:text-amber-200 dark:hover:bg-slate-700",children:"Tümünü aç"}),e.jsx("button",{type:"button",onClick:_,className:"rounded-lg px-3 py-2 text-xs font-bold text-[#806638] transition hover:bg-white dark:text-amber-200 dark:hover:bg-slate-700",children:"Tümünü kapat"})]})]})]})}),e.jsxs("div",{className:"lux-legend flex flex-wrap items-center gap-x-6 gap-y-3 border-b px-5 py-4 sm:px-7",children:[e.jsx("span",{className:"text-[10px] font-extrabold uppercase tracking-[.17em] text-[#947643]",children:"Birim türleri"}),xe.map(r=>e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:`h-2.5 w-2.5 rounded-full ${r==="BRANCH"?"bg-[#c9a45c]":r==="DEPARTMENT"?"bg-blue-500":r==="DIVISION"?"bg-violet-500":r==="UNIT"?"bg-emerald-500":"bg-slate-400"}`}),e.jsx("span",{className:"text-[11px] font-semibold text-slate-600 dark:text-slate-300",children:U[r]})]},r))]}),e.jsx("div",{className:"min-h-[400px] p-4 sm:p-7",children:t?e.jsx(De,{}):S.length===0?e.jsx(Be,{searching:!!x.trim(),onClear:()=>u(""),onCreate:()=>A(null)}):e.jsx("div",{className:"space-y-6",children:S.map(r=>e.jsx(ue,{node:r,level:0,expanded:p,search:x,onToggle:q,onCreate:A,onEdit:M,onDelete:B},r.id))})}),e.jsxs("div",{className:"lux-panel-footer flex flex-col justify-between gap-2 border-t px-5 py-4 text-xs sm:flex-row sm:items-center sm:px-7",children:[e.jsxs("span",{children:[e.jsx("strong",{className:"text-[#806638] dark:text-amber-200",children:f.length})," ","birim kayıtlı",x.trim()?" · Arama sonuçları gösteriliyor":""]}),e.jsxs("span",{className:"inline-flex items-center gap-2",children:[e.jsx(oe,{size:14}),"Güvenli organizasyon yönetimi"]})]})]})]}),e.jsx(P,{children:d&&e.jsx(Me,{form:d,units:f,loading:Q,onClose:()=>k(null),onSubmit:G},`${d.mode}-${((R=d.item)==null?void 0:R.id)??"new"}`)}),e.jsx(P,{children:m&&e.jsx(Re,{unit:m,loading:i.isPending,onClose:()=>B(null),onConfirm:V})}),e.jsx(P,{children:N&&e.jsxs(w.div,{initial:{opacity:0,y:18,scale:.96},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:12},className:"lux-toast fixed bottom-5 right-5 z-[100] flex items-center gap-3 px-5 py-4 text-sm font-semibold",children:[e.jsx("span",{className:"flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500",children:e.jsx(de,{size:17})}),N]})}),e.jsx("style",{children:Oe})]})}function ue({node:a,level:t,expanded:l,search:o,onToggle:n,onCreate:s,onEdit:i,onDelete:x}){const u=a.children??[],p=u.length>0,h=o.trim()?!0:l.has(a.id),d=t===0&&a.unitType==="BRANCH",k=Ee(a.unitType);return e.jsxs("div",{className:"relative",children:[e.jsxs(w.div,{layout:!0,initial:{opacity:0,y:9},animate:{opacity:1,y:0},className:`lux-tree-node group relative ${d?"lux-root-node":""}`,children:[d&&e.jsx("div",{className:"lux-root-accent"}),e.jsxs("div",{className:"flex min-w-0 items-center gap-3 px-3 py-4 sm:gap-4 sm:px-5",children:[e.jsx("button",{type:"button",onClick:()=>p&&n(a.id),disabled:!p,"aria-label":h?"Alt birimleri kapat":"Alt birimleri aç",className:`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition ${p?"lux-expand-button":"cursor-default text-transparent"}`,children:p?h?e.jsx(ge,{size:17}):e.jsx(he,{size:17}):e.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-current opacity-40"})}),e.jsx("div",{className:`lux-node-icon ${d?"lux-node-icon-root":a.unitType==="DEPARTMENT"?"lux-icon-blue":a.unitType==="DIVISION"?"lux-icon-violet":a.unitType==="UNIT"?"lux-icon-green":"lux-icon-neutral"}`,children:e.jsx(k,{size:20})}),e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[e.jsx("h3",{className:`truncate text-sm font-extrabold sm:text-[15px] ${d?"text-[#fff6df]":"text-[#243047] dark:text-slate-100"}`,children:a.name}),d&&e.jsx("span",{className:"lux-root-badge",children:"ANA TESİS"}),!a.active&&e.jsx("span",{className:"lux-inactive-badge",children:"Pasif"})]}),e.jsxs("div",{className:"mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5",children:[e.jsx("span",{className:`text-[11px] font-semibold ${d?"text-[#c6cbd3]":"text-slate-500 dark:text-slate-400"}`,children:U[a.unitType]}),e.jsx("span",{className:"h-1 w-1 rounded-full bg-[#c9a45c]"}),e.jsx("span",{className:`font-mono text-[10px] ${d?"text-[#c4b58f]":"text-slate-400 dark:text-slate-500"}`,children:a.code}),a.city&&e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"h-1 w-1 rounded-full bg-[#c9a45c]"}),e.jsxs("span",{className:`inline-flex items-center gap-1 text-[10px] ${d?"text-[#c4b58f]":"text-slate-400 dark:text-slate-500"}`,children:[e.jsx(fe,{size:11}),a.city]})]})]})]}),e.jsxs("div",{className:"lux-child-count hidden shrink-0 text-center sm:block",children:[e.jsx("div",{className:"text-base font-extrabold tabular-nums",children:u.length}),e.jsx("div",{className:"mt-0.5 text-[9px] font-bold uppercase tracking-wider",children:"Alt birim"})]}),e.jsxs("div",{className:"hidden shrink-0 items-center gap-2 sm:flex",children:[e.jsx("span",{className:`h-2 w-2 rounded-full ${a.active?"bg-emerald-400":"bg-rose-400"}`}),e.jsx("span",{className:`text-[10px] font-bold ${a.active?d?"text-emerald-300":"text-emerald-600 dark:text-emerald-400":"text-rose-500"}`,children:a.active?"Aktif":"Pasif"})]}),e.jsxs("div",{className:"flex shrink-0 items-center gap-1",children:[e.jsx(X,{title:"Alt birim ekle",onClick:()=>s(a.id),dark:d,children:e.jsx(ae,{size:16})}),e.jsx(X,{title:"Düzenle",onClick:()=>i(a),dark:d,children:e.jsx(ke,{size:15})}),e.jsx(X,{title:"Sil",onClick:()=>x(a),dark:d,danger:!0,children:e.jsx(ce,{size:15})})]})]})]}),e.jsx(P,{initial:!1,children:p&&h&&e.jsx(w.div,{initial:{height:0,opacity:0},animate:{height:"auto",opacity:1},exit:{height:0,opacity:0},transition:{duration:.24,ease:"easeInOut"},className:"overflow-hidden",children:e.jsx("div",{className:`lux-tree-children relative ml-6 mt-3 space-y-3 border-l border-dashed py-1 pl-4 sm:ml-10 sm:pl-6 ${d?"lux-tree-children-root":""}`,children:u.map(m=>e.jsxs("div",{className:"relative",children:[e.jsx("span",{className:"lux-tree-connector absolute -left-[21px] top-[30px] h-px w-4 sm:-left-[25px] sm:w-6"}),e.jsx(ue,{node:m,level:t+1,expanded:l,search:o,onToggle:n,onCreate:s,onEdit:i,onDelete:x})]},m.id))})})})]})}function F({label:a,value:t,icon:l,description:o,accent:n=!1,index:s}){return e.jsxs(w.div,{initial:{opacity:0,y:14},animate:{opacity:1,y:0},transition:{delay:s*.06},className:"lux-stat-card",children:[e.jsx("div",{className:"lux-stat-topline"}),e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"min-w-0",children:[e.jsx("p",{className:"text-[11px] font-bold uppercase tracking-[.12em] text-slate-500 dark:text-slate-400",children:a}),e.jsx("p",{className:"mt-3 text-[30px] font-extrabold tracking-tight text-[#1d2a40] dark:text-white",children:t}),e.jsx("p",{className:"mt-2 text-[10px] font-medium text-slate-400 dark:text-slate-500",children:o})]}),e.jsx("div",{className:`lux-stat-icon ${n?"lux-stat-icon-active":""}`,children:l})]})]})}function X({children:a,title:t,onClick:l,dark:o=!1,danger:n=!1}){return e.jsx("button",{type:"button",title:t,"aria-label":t,onClick:l,className:`lux-action-button ${o?"lux-action-dark":""} ${n?"lux-action-danger":""}`,children:a})}function Be({searching:a,onClear:t,onCreate:l}){return e.jsxs("div",{className:"flex min-h-[320px] flex-col items-center justify-center px-4 text-center",children:[e.jsx("div",{className:"lux-empty-icon",children:a?e.jsx(ne,{size:27}):e.jsx($,{size:27})}),e.jsx("h3",{className:"mt-5 text-lg font-extrabold text-[#26344a] dark:text-white",children:a?"Sonuç bulunamadı":"Henüz organizasyon birimi yok"}),e.jsx("p",{className:"mt-2 max-w-sm text-sm leading-7 text-slate-500 dark:text-slate-400",children:a?"Arama kriterlerinize uygun bir birim bulunamadı. Farklı bir kelime deneyebilirsiniz.":"Organizasyon ağacınızı oluşturmak için ilk şube veya tesis kaydınızı ekleyebilirsiniz."}),a?e.jsxs("button",{type:"button",onClick:t,className:"lux-secondary-button mt-5",children:[e.jsx(re,{size:14}),"Aramayı temizle"]}):e.jsxs("button",{type:"button",onClick:l,className:"lux-primary-button mt-5",children:[e.jsx(ae,{size:15}),"İlk birimi oluştur"]})]})}function De(){return e.jsx("div",{className:"space-y-4",children:[1,2,3].map(a=>e.jsxs("div",{className:"lux-skeleton flex items-center gap-4 rounded-2xl p-5",children:[e.jsx("div",{className:"h-9 w-9 rounded-xl bg-slate-200 dark:bg-slate-700"}),e.jsx("div",{className:"h-12 w-12 rounded-xl bg-slate-200 dark:bg-slate-700"}),e.jsxs("div",{className:"flex-1 space-y-3",children:[e.jsx("div",{className:"h-3 w-40 rounded bg-slate-200 dark:bg-slate-700"}),e.jsx("div",{className:"h-2.5 w-28 rounded bg-slate-200 dark:bg-slate-700"})]})]},a))})}function Me({form:a,units:t,loading:l,onClose:o,onSubmit:n}){const s=a.mode==="edit",i=a.item,[x,u]=c.useState((i==null?void 0:i.name)??""),[p,h]=c.useState((i==null?void 0:i.code)??""),[d,k]=c.useState((i==null?void 0:i.shortName)??""),[m,B]=c.useState((i==null?void 0:i.description)??""),[N,v]=c.useState((i==null?void 0:i.unitType)??(a.parentId==null?"BRANCH":"DEPARTMENT")),[z,f]=c.useState(a.parentId??null),[g,L]=c.useState((i==null?void 0:i.costCenterCode)??""),[D,K]=c.useState((i==null?void 0:i.address)??""),[S,q]=c.useState((i==null?void 0:i.city)??""),[O,_]=c.useState((i==null?void 0:i.active)??!0),[A,M]=c.useState(""),G=c.useMemo(()=>{if(s&&i)return t.filter(b=>b.id===i.parentId);const r=new Set;return i&&(r.add(i.id),Ae(i).forEach(b=>r.add(b))),t.filter(b=>!r.has(b.id)&&b.unitType!=="TEAM")},[t,s,i]),V=r=>{const b=r?Number(r):null;f(b),b==null?v("BRANCH"):N==="BRANCH"&&v("DEPARTMENT")},Q=r=>{if(r.preventDefault(),M(""),!x.trim()){M("Birim adı zorunludur.");return}if(!s&&!p.trim()){M("Birim kodu zorunludur.");return}if(!s){const y={code:p.trim(),name:x.trim(),shortName:d.trim()||void 0,description:m.trim()||void 0,unitType:N,parentId:z??void 0,costCenterCode:g.trim()||void 0,address:D.trim()||void 0,city:S.trim()||void 0};n(y);return}const b={name:x.trim(),shortName:d.trim()||void 0,description:m.trim()||void 0,costCenterCode:g.trim()||void 0,address:D.trim()||void 0,city:S.trim()||void 0,active:O};n(b)},R=t.find(r=>r.id===z);return e.jsx(w.div,{className:"lux-overlay fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto p-3 backdrop-blur-md sm:p-5",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onMouseDown:r=>{r.target===r.currentTarget&&o()},children:e.jsxs(w.div,{initial:{opacity:0,y:22,scale:.97},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:12,scale:.98},transition:{duration:.22},className:"lux-modal my-auto w-full max-w-2xl overflow-hidden",children:[e.jsxs("div",{className:"lux-modal-header relative overflow-hidden px-6 py-6 sm:px-7",children:[e.jsx("div",{className:"lux-modal-decoration absolute -right-12 -top-20 h-56 w-56 rounded-full border-[32px]"}),e.jsxs("div",{className:"relative flex items-start justify-between gap-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"mb-3 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.22em] text-[#e8ce92]",children:[e.jsx(oe,{size:13}),"LUXURY ORGANIZATION MANAGEMENT"]}),e.jsx("h2",{className:"text-xl font-extrabold text-white sm:text-2xl",children:s?"Birimi düzenle":"Yeni organizasyon birimi"}),e.jsx("p",{className:"mt-2 text-xs text-slate-300",children:s?"Birim bilgilerini güncelleyebilirsiniz.":"Yeni bir organizasyon noktası tanımlayın."})]}),e.jsx("button",{type:"button",onClick:o,className:"lux-modal-close","aria-label":"Kapat",children:e.jsx(re,{size:18})})]})]}),e.jsxs("form",{onSubmit:Q,children:[e.jsxs("div",{className:"lux-modal-body max-h-[65vh] space-y-5 overflow-y-auto p-5 sm:p-7",children:[!s&&e.jsx("div",{className:"lux-info-box",children:e.jsxs("div",{className:"flex gap-3",children:[e.jsx(ye,{className:"mt-0.5 shrink-0",size:17}),e.jsxs("div",{children:[e.jsx("p",{className:"text-xs font-extrabold",children:"Hiyerarşi bilgisi"}),e.jsx("p",{className:"mt-1 text-[11px] leading-6",children:"Üst birim seçmezseniz yeni kayıt ana şube / tesis olarak oluşturulur. Bir üst birim seçerseniz kayıt onun altında yer alır."})]})]})}),e.jsxs("div",{className:"grid gap-4 sm:grid-cols-2",children:[e.jsx(j,{label:"Birim adı",required:!0,children:e.jsx("input",{value:x,onChange:r=>u(r.target.value),placeholder:"Örn. Hemşirelik Hizmetleri",className:"form-input",autoFocus:!0})}),e.jsx(j,{label:"Birim kodu",required:!s,children:e.jsx("input",{value:p,onChange:r=>h(r.target.value),disabled:s,placeholder:"Örn. HEM",className:"form-input font-mono uppercase"})}),e.jsx(j,{label:"Kısa ad",children:e.jsx("input",{value:d,onChange:r=>k(r.target.value),placeholder:"Kısa ad",className:"form-input"})}),e.jsxs(j,{label:"Birim türü",children:[e.jsx("select",{value:N,disabled:s,onChange:r=>v(r.target.value),className:"form-input",children:xe.filter(r=>z==null?r==="BRANCH":r!=="BRANCH").map(r=>e.jsx("option",{value:r,children:U[r]},r))}),s&&e.jsx("p",{className:"lux-field-hint",children:"Birim türü bu güncelleme API'si üzerinden değiştirilemiyor."})]}),e.jsxs(j,{label:"Üst birim",className:"sm:col-span-2",children:[e.jsxs("select",{value:z??"",disabled:s,onChange:r=>V(r.target.value),className:"form-input",children:[e.jsx("option",{value:"",children:"Ana birim (üst birim yok)"}),G.map(r=>e.jsxs("option",{value:r.id,children:[r.name," — ",r.code]},r.id))]}),s?e.jsx("p",{className:"lux-field-hint",children:"Üst birim taşıma işlemi ayrı bir API işlemi gerektirir."}):R?e.jsxs("p",{className:"lux-success-hint",children:[e.jsx($,{size:12}),R.name," altında oluşturulacak."]}):e.jsx("p",{className:"lux-field-hint",children:"Üst birim seçilmezse kayıt ağacın kökünde yer alır."})]}),e.jsx(j,{label:"Maliyet merkezi kodu",children:e.jsx("input",{value:g,onChange:r=>L(r.target.value),placeholder:"Maliyet merkezi",className:"form-input"})}),e.jsx(j,{label:"Şehir",children:e.jsx("input",{value:S,onChange:r=>q(r.target.value),placeholder:"Şehir",className:"form-input"})}),e.jsx(j,{label:"Adres",className:"sm:col-span-2",children:e.jsx("input",{value:D,onChange:r=>K(r.target.value),placeholder:"Adres bilgisi",className:"form-input"})}),e.jsx(j,{label:"Açıklama",className:"sm:col-span-2",children:e.jsx("textarea",{value:m,onChange:r=>B(r.target.value),rows:3,placeholder:"Birim hakkında açıklama...",className:"form-input resize-none"})})]}),s&&e.jsxs("label",{className:"lux-status-field flex cursor-pointer items-center justify-between p-4",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-xs font-extrabold text-slate-700 dark:text-slate-200",children:"Birim durumu"}),e.jsx("p",{className:"mt-1 text-[10px] text-slate-500 dark:text-slate-400",children:"Birimin sistemde aktif olarak kullanılmasını belirler."})]}),e.jsx("input",{type:"checkbox",checked:O,onChange:r=>_(r.target.checked),className:"h-4 w-4 accent-emerald-600"})]}),A&&e.jsx("div",{className:"lux-error-box",children:A})]}),e.jsxs("div",{className:"lux-modal-footer flex items-center justify-end gap-2 px-5 py-4 sm:px-7",children:[e.jsx("button",{type:"button",onClick:o,disabled:l,className:"lux-secondary-button",children:"Vazgeç"}),e.jsxs("button",{type:"submit",disabled:l,className:"lux-primary-button",children:[l?e.jsx(ee,{className:"animate-spin",size:14}):e.jsx(de,{size:16}),s?"Değişiklikleri kaydet":"Birimi oluştur"]})]})]})]})})}function j({label:a,required:t=!1,className:l="",children:o}){return e.jsxs("label",{className:`block min-w-0 ${l}`,children:[e.jsxs("span",{className:"lux-field-label mb-2 block",children:[a,t&&e.jsx("span",{className:"ml-1 text-rose-500",children:"*"})]}),o]})}function Re({unit:a,loading:t,onClose:l,onConfirm:o}){var s;const n=!!((s=a.children)!=null&&s.length);return e.jsx(w.div,{className:"lux-overlay fixed inset-0 z-[90] flex items-center justify-center p-4 backdrop-blur-md",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onMouseDown:i=>{i.target===i.currentTarget&&l()},children:e.jsxs(w.div,{initial:{opacity:0,y:16,scale:.97},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:10,scale:.98},className:"lux-delete-modal w-full max-w-md p-6 sm:p-7",children:[e.jsx("div",{className:"lux-delete-icon",children:e.jsx(ce,{size:22})}),e.jsx("div",{className:"mt-5 text-[10px] font-extrabold uppercase tracking-[.2em] text-[#a17c3c]",children:"ORGANİZASYON YÖNETİMİ"}),e.jsx("h3",{className:"mt-2 text-xl font-extrabold text-[#1c2940] dark:text-white",children:"Birimi silmek istiyor musunuz?"}),e.jsxs("p",{className:"mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400",children:[e.jsx("strong",{className:"text-slate-800 dark:text-slate-200",children:a.name})," ","birimini silmek üzeresiniz. Bu işlem geri alınamaz."]}),n&&e.jsx("div",{className:"lux-info-box mt-4",children:"Bu birimin alt birimleri bulunuyor. Silme işlemi öncesinde alt birimlerin durumunu kontrol edin."}),e.jsxs("div",{className:"mt-7 flex justify-end gap-2",children:[e.jsx("button",{type:"button",onClick:l,disabled:t,className:"lux-secondary-button",children:"Vazgeç"}),e.jsxs("button",{type:"button",onClick:o,disabled:t,className:"lux-delete-button",children:[t&&e.jsx(ee,{className:"animate-spin",size:14}),"Evet, sil"]})]})]})})}const Oe=`
  :root {
    --lux-gold: #c9a45c;
    --lux-gold-light: #ead5a0;
    --lux-gold-dark: #94713c;
    --lux-gold-border: rgba(190,151,81,.36);
    --lux-navy: #172338;
    --lux-ivory: #faf8f2;
  }

  .lux-page {
    position: relative;
    isolation: isolate;
    background:
      radial-gradient(ellipse at 4% 0%,rgba(201,164,92,.12),transparent 34%),
      radial-gradient(ellipse at 100% 100%,rgba(201,164,92,.075),transparent 32%),
      #f5f3ed;
  }

  .dark .lux-page {
    background:
      radial-gradient(ellipse at 4% 0%,rgba(201,164,92,.09),transparent 35%),
      #0b1120;
  }

  .lux-header {
    padding-bottom: 4px;
  }

  .lux-primary-button {
    display: inline-flex;
    height: 43px;
    align-items: center;
    justify-content: center;
    gap: 9px;
    padding: 0 19px;
    border: 1px solid #b89451;
    border-radius: 12px;
    background: linear-gradient(135deg,#e9d49e 0%,#c6a15b 55%,#a98242 100%);
    color: #172338;
    font-size: 12px;
    font-weight: 800;
    box-shadow: 0 5px 16px rgba(155,117,48,.17),inset 0 1px rgba(255,255,255,.65);
    transition: all .22s ease;
  }

  .lux-primary-button:hover:not(:disabled) {
    transform: translateY(-2px);
    filter: brightness(1.055);
    box-shadow: 0 9px 23px rgba(155,117,48,.25);
  }

  .lux-primary-button:disabled {
    cursor: not-allowed;
    opacity: .55;
  }

  .lux-secondary-button {
    display: inline-flex;
    height: 41px;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0 15px;
    border: 1px solid rgba(185,150,88,.35);
    border-radius: 11px;
    background: rgba(255,255,255,.78);
    color: #75603b;
    font-size: 12px;
    font-weight: 750;
    transition: all .2s ease;
  }

  .lux-secondary-button:hover:not(:disabled) {
    border-color: #bd9a59;
    background: #fffaf0;
    color: #85652f;
    transform: translateY(-1px);
  }

  .dark .lux-secondary-button {
    border-color: rgba(201,164,92,.3);
    background: #172338;
    color: #e6d1a1;
  }

  .dark .lux-secondary-button:hover {
    background: #24324a;
  }

  .lux-stat-card {
    position: relative;
    overflow: hidden;
    min-width: 0;
    padding: 20px;
    border: 1px solid var(--lux-gold-border);
    border-radius: 19px;
    background: linear-gradient(145deg,#fffefa,#f8f4ea);
    box-shadow: 0 5px 20px rgba(39,35,27,.045),inset 0 1px #fff;
    transition: transform .25s ease,box-shadow .25s ease,border-color .25s ease;
  }

  .lux-stat-card:hover {
    transform: translateY(-4px);
    border-color: rgba(190,151,81,.7);
    box-shadow: 0 13px 30px rgba(91,69,31,.10);
  }

  .dark .lux-stat-card {
    border-color: rgba(201,164,92,.28);
    background: linear-gradient(145deg,#182438,#111b2d);
    box-shadow: 0 8px 25px rgba(0,0,0,.18);
  }

  .lux-stat-topline {
    position: absolute;
    top: 0;
    left: 18px;
    right: 18px;
    height: 2px;
    border-radius: 0 0 5px 5px;
    background: linear-gradient(90deg,transparent,#b18b49,#ead5a0,transparent);
  }

  .lux-stat-icon {
    display: flex;
    width: 46px;
    height: 46px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(190,151,81,.35);
    border-radius: 14px;
    background: linear-gradient(145deg,#fff9e9,#eee2c6);
    color: #92713c;
    font-size: 20px;
    box-shadow: inset 0 1px rgba(255,255,255,.9),0 3px 10px rgba(130,100,46,.08);
  }

  .lux-stat-icon-active {
    background: linear-gradient(145deg,#e3f4e9,#cce7d5);
    border-color: rgba(64,139,94,.25);
    color: #347c54;
  }

  .lux-panel {
    border: 1px solid rgba(190,151,81,.42);
    border-radius: 23px;
    background: #fffefa;
    box-shadow: 0 14px 45px rgba(35,35,35,.055),inset 0 1px rgba(255,255,255,.9);
  }

  .dark .lux-panel {
    border-color: rgba(201,164,92,.28);
    background: #111b2c;
    box-shadow: 0 18px 45px rgba(0,0,0,.24);
  }

  .lux-panel-header {
    border-color: rgba(190,151,81,.2);
    background: linear-gradient(115deg,#fffefa,#f8f3e8);
  }

  .dark .lux-panel-header {
    background: linear-gradient(115deg,#19263b,#111b2c);
    border-color: rgba(201,164,92,.2);
  }

  .lux-heading-icon {
    display: flex;
    width: 44px;
    height: 44px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(201,164,92,.5);
    border-radius: 14px;
    background: linear-gradient(145deg,#24334a,#121d30);
    color: #e6c981;
    box-shadow: 0 5px 14px rgba(21,31,48,.13),inset 0 1px rgba(255,255,255,.08);
  }

  .lux-search input {
    border-color: rgba(190,151,81,.38);
    background: #fffefa;
    color: #243047;
    transition: all .2s ease;
  }

  .lux-search input:focus {
    border-color: #c6a15b;
    box-shadow: 0 0 0 4px rgba(201,164,92,.13);
  }

  .dark .lux-search input {
    border-color: rgba(201,164,92,.3);
    background: #101a2b;
    color: #f1f5f9;
  }

  .lux-legend {
    border-color: rgba(190,151,81,.2);
    background: linear-gradient(90deg,#f8f2e6,#fdfbf6,#f8f2e6);
  }

  .dark .lux-legend {
    background: #172338;
    border-color: rgba(201,164,92,.2);
  }

  .lux-panel-footer {
    border-color: rgba(190,151,81,.23);
    background: #faf7f0;
    color: #877d6c;
  }

  .dark .lux-panel-footer {
    background: #172338;
    border-color: rgba(201,164,92,.2);
    color: #a8b0bf;
  }

  .lux-tree-node {
    border: 1px solid rgba(190,151,81,.36);
    border-radius: 17px;
    background: linear-gradient(125deg,#fffefa,#faf7f0);
    color: #243047;
    box-shadow: 0 3px 12px rgba(40,35,25,.035),inset 0 1px #fff;
    transition: border-color .22s ease,box-shadow .22s ease,transform .22s ease;
  }

  .lux-tree-node:hover {
    border-color: rgba(180,140,65,.78);
    box-shadow: 0 8px 23px rgba(110,83,36,.10);
  }

  .dark .lux-tree-node {
    border-color: rgba(201,164,92,.27);
    background: linear-gradient(125deg,#19263a,#131e30);
    box-shadow: 0 4px 14px rgba(0,0,0,.14);
  }

  .dark .lux-tree-node:hover {
    border-color: rgba(201,164,92,.65);
    background: linear-gradient(125deg,#202f46,#172338);
  }

  .lux-root-node {
    overflow: hidden;
    border: 1px solid #b28d4b;
    background:
      radial-gradient(ellipse at 95% 0%,rgba(234,213,160,.13),transparent 42%),
      linear-gradient(125deg,#1d2b42,#101a2b);
    box-shadow: 0 12px 30px rgba(17,26,43,.17),inset 0 1px rgba(255,255,255,.08);
  }

  .lux-root-node:hover {
    border-color: #e0c17d;
    background:
      radial-gradient(ellipse at 95% 0%,rgba(234,213,160,.17),transparent 42%),
      linear-gradient(125deg,#22334c,#111c2e);
    box-shadow: 0 15px 35px rgba(17,26,43,.22);
  }

  .dark .lux-root-node {
    background:
      radial-gradient(ellipse at 95% 0%,rgba(234,213,160,.13),transparent 42%),
      linear-gradient(125deg,#1b2940,#0b1322);
  }

  .lux-root-accent {
    position: absolute;
    inset-block: 0;
    left: 0;
    width: 3px;
    background: linear-gradient(180deg,#f3dda8,#c9a45c,#8e6c34);
    box-shadow: 0 0 12px rgba(201,164,92,.4);
  }

  .lux-node-icon {
    display: flex;
    width: 45px;
    height: 45px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(190,151,81,.25);
    border-radius: 13px;
    box-shadow: inset 0 1px rgba(255,255,255,.75),0 3px 10px rgba(40,35,25,.04);
  }

  .lux-node-icon-root {
    border-color: rgba(231,203,139,.38);
    background: linear-gradient(145deg,rgba(231,203,139,.19),rgba(201,164,92,.07));
    color: #e7cb8b;
  }

  .lux-icon-blue {
    background: linear-gradient(145deg,#eff5ff,#dce9fc);
    color: #4778bb;
  }

  .lux-icon-violet {
    background: linear-gradient(145deg,#f5efff,#e9ddfa);
    color: #8963bb;
  }

  .lux-icon-green {
    background: linear-gradient(145deg,#eff8ef,#dceede);
    color: #44845a;
  }

  .lux-icon-neutral {
    background: linear-gradient(145deg,#f4f1e9,#e9e1d0);
    color: #8d754c;
  }

  .dark .lux-icon-blue { background: rgba(59,130,246,.12); color: #8dbbff; }
  .dark .lux-icon-violet { background: rgba(139,92,246,.13); color: #c3a4ff; }
  .dark .lux-icon-green { background: rgba(34,197,94,.12); color: #83d7a0; }
  .dark .lux-icon-neutral { background: rgba(201,164,92,.12); color: #e0c17d; }

  .lux-root-badge {
    padding: 4px 8px;
    border: 1px solid rgba(231,203,139,.3);
    border-radius: 6px;
    background: rgba(231,203,139,.10);
    color: #e7cb8b;
    font-size: 8px;
    font-weight: 900;
    letter-spacing: .12em;
  }

  .lux-inactive-badge {
    padding: 3px 8px;
    border-radius: 6px;
    background: rgba(244,63,94,.1);
    color: #e05268;
    font-size: 9px;
    font-weight: 800;
  }

  .lux-child-count {
    min-width: 62px;
    padding: 7px 10px;
    border: 1px solid rgba(190,151,81,.28);
    border-radius: 11px;
    background: rgba(201,164,92,.08);
    color: #98783e;
  }

  .lux-root-node .lux-child-count {
    border-color: rgba(231,203,139,.2);
    background: rgba(231,203,139,.08);
    color: #e5cc96;
  }

  .lux-expand-button {
    border: 1px solid rgba(190,151,81,.24);
    background: rgba(201,164,92,.08);
    color: #a17c3c;
  }

  .lux-expand-button:hover {
    border-color: #c9a45c;
    background: rgba(201,164,92,.18);
  }

  .lux-root-node .lux-expand-button {
    border-color: rgba(231,203,139,.2);
    background: rgba(231,203,139,.07);
    color: #e5cc96;
  }

  .lux-action-button {
    display: flex;
    width: 33px;
    height: 33px;
    align-items: center;
    justify-content: center;
    border: 1px solid transparent;
    border-radius: 9px;
    color: #9a875f;
    transition: all .18s ease;
  }

  .lux-action-button:hover {
    border-color: rgba(190,151,81,.32);
    background: rgba(201,164,92,.12);
    color: #88652e;
    transform: translateY(-1px);
  }

  .lux-action-dark {
    color: #c6b58e;
  }

  .lux-action-dark:hover {
    border-color: rgba(231,203,139,.25);
    background: rgba(231,203,139,.13);
    color: #f0dba8;
  }

  .lux-action-danger:hover {
    border-color: rgba(225,75,91,.25);
    background: rgba(225,75,91,.1);
    color: #e05268;
  }

  .lux-tree-children {
    border-color: rgba(190,151,81,.48);
  }

  .lux-tree-children-root {
    border-color: rgba(190,151,81,.55);
  }

  .lux-tree-connector {
    background: linear-gradient(90deg,#c9a45c,#e2c78e);
  }

  .dark .lux-tree-children {
    border-color: rgba(201,164,92,.35);
  }

  .lux-empty-icon {
    display: flex;
    width: 70px;
    height: 70px;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(190,151,81,.4);
    border-radius: 21px;
    background: linear-gradient(145deg,#fff9e9,#eee3ca);
    color: #a17c3c;
    box-shadow: 0 8px 22px rgba(150,115,47,.1);
  }

  .lux-skeleton {
    border: 1px solid rgba(190,151,81,.2);
    background: rgba(255,255,255,.55);
    animation: lux-pulse 1.6s ease-in-out infinite;
  }

  @keyframes lux-pulse {
    50% { opacity: .55; }
  }

  .lux-overlay {
    background: rgba(8,15,28,.68);
  }

  .lux-modal,
  .lux-delete-modal {
    border: 1px solid rgba(201,164,92,.55);
    border-radius: 21px;
    background: #fffefa;
    box-shadow: 0 28px 85px rgba(0,0,0,.32),0 0 0 1px rgba(201,164,92,.1);
  }

  .dark .lux-modal,
  .dark .lux-delete-modal {
    background: #111b2c;
    border-color: rgba(201,164,92,.42);
  }

  .lux-modal-header {
    border-bottom: 1px solid rgba(231,203,139,.35);
    background:
      radial-gradient(circle at 100% 0%,rgba(234,213,160,.17),transparent 40%),
      linear-gradient(130deg,#1d2b42,#101827);
  }

  .lux-modal-decoration {
    border-color: rgba(231,203,139,.1);
    pointer-events: none;
  }

  .lux-modal-close {
    display: flex;
    width: 38px;
    height: 38px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(231,203,139,.25);
    border-radius: 11px;
    background: rgba(255,255,255,.08);
    color: #f1e2bd;
    transition: all .2s ease;
  }

  .lux-modal-close:hover {
    background: rgba(231,203,139,.17);
    border-color: rgba(231,203,139,.55);
  }

  .lux-modal-body {
    background: #fffefa;
  }

  .dark .lux-modal-body {
    background: #111b2c;
  }

  .lux-modal-footer {
    border-top: 1px solid rgba(190,151,81,.25);
    background: #faf7f0;
  }

  .dark .lux-modal-footer {
    background: #172338;
    border-color: rgba(201,164,92,.22);
  }

  .lux-info-box {
    padding: 13px 15px;
    border: 1px solid rgba(190,151,81,.34);
    border-radius: 12px;
    background: linear-gradient(110deg,#faf3e4,#fffaf0);
    color: #84652f;
    font-size: 11px;
    line-height: 1.8;
  }

  .dark .lux-info-box {
    background: rgba(201,164,92,.09);
    border-color: rgba(201,164,92,.25);
    color: #e3c987;
  }

  .lux-field-label {
    color: #685a42;
    font-size: 11px;
    font-weight: 800;
    letter-spacing: .01em;
  }

  .dark .lux-field-label {
    color: #d7c9a8;
  }

  .form-input {
    display: block;
    width: 100%;
    min-width: 0;
    height: 42px;
    padding: 0 12px;
    border: 1px solid rgba(177,146,88,.4);
    border-radius: 10px;
    outline: none;
    background: #fff;
    color: #263246;
    font-size: 12px;
    transition: border-color .18s ease,box-shadow .18s ease,background .18s ease;
  }

  textarea.form-input {
    height: auto;
    min-height: 90px;
    padding: 11px 12px;
  }

  .form-input::placeholder {
    color: #aaa294;
  }

  .form-input:focus {
    border-color: #c9a45c;
    box-shadow: 0 0 0 4px rgba(201,164,92,.13);
  }

  .form-input:disabled {
    cursor: not-allowed;
    background: #f1eee6;
    color: #a39a89;
  }

  .dark .form-input {
    border-color: rgba(201,164,92,.28);
    background: #0e1829;
    color: #e8edf4;
  }

  .dark .form-input::placeholder {
    color: #758093;
  }

  .dark .form-input:disabled {
    background: #202c40;
    color: #8994a6;
  }

  .lux-field-hint {
    margin-top: 6px;
    color: #928b7d;
    font-size: 10px;
    line-height: 1.6;
  }

  .lux-success-hint {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    margin-top: 7px;
    color: #36805a;
    font-size: 10px;
    font-weight: 700;
  }

  .lux-status-field {
    border: 1px solid rgba(190,151,81,.3);
    border-radius: 12px;
    background: #faf7f0;
  }

  .dark .lux-status-field {
    background: #172338;
    border-color: rgba(201,164,92,.25);
  }

  .lux-error-box {
    padding: 12px;
    border: 1px solid rgba(225,75,91,.2);
    border-radius: 10px;
    background: #fff1f2;
    color: #be344a;
    font-size: 12px;
    font-weight: 650;
  }

  .lux-delete-icon {
    display: flex;
    width: 53px;
    height: 53px;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(225,75,91,.2);
    border-radius: 16px;
    background: #fff0f1;
    color: #d64b5e;
  }

  .lux-delete-button {
    display: inline-flex;
    height: 41px;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0 17px;
    border: 1px solid #c63d51;
    border-radius: 11px;
    background: linear-gradient(135deg,#e65a6c,#bd3048);
    color: white;
    font-size: 12px;
    font-weight: 800;
    transition: all .2s ease;
  }

  .lux-delete-button:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 16px rgba(190,48,72,.2);
  }

  .lux-delete-button:disabled {
    opacity: .55;
    cursor: not-allowed;
  }

  .lux-toast {
    border: 1px solid rgba(201,164,92,.45);
    border-radius: 15px;
    background: linear-gradient(135deg,#1d2b42,#101827);
    color: #fff7e6;
    box-shadow: 0 15px 40px rgba(0,0,0,.2);
  }

  /* GOLD SCROLLBAR */

  .lux-page,
  .lux-modal-body {
    scrollbar-width: thin;
    scrollbar-color: #b99759 #eee8dc;
  }

  .lux-page::-webkit-scrollbar,
  .lux-modal-body::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  .lux-page::-webkit-scrollbar-track,
  .lux-modal-body::-webkit-scrollbar-track {
    background: #eee8dc;
    border-radius: 10px;
  }

  .lux-page::-webkit-scrollbar-thumb,
  .lux-modal-body::-webkit-scrollbar-thumb {
    border: 2px solid #eee8dc;
    border-radius: 10px;
    background: linear-gradient(180deg,#e3ca92,#a78343);
  }

  .lux-page::-webkit-scrollbar-thumb:hover,
  .lux-modal-body::-webkit-scrollbar-thumb:hover {
    background: #92713c;
  }

  /* RESPONSIVE */

  @media(max-width:640px) {
    .lux-stat-card {
      padding: 14px;
      border-radius: 15px;
    }

    .lux-stat-icon {
      width: 38px;
      height: 38px;
      border-radius: 11px;
    }

    .lux-tree-node {
      border-radius: 13px;
    }

    .lux-node-icon {
      width: 38px;
      height: 38px;
    }

    .lux-action-button {
      width: 29px;
      height: 31px;
    }

    .lux-panel {
      border-radius: 17px;
    }

    .lux-modal {
      border-radius: 17px;
    }
  }

  @media(prefers-reduced-motion:reduce) {
    .lux-page *,
    .lux-page *::before,
    .lux-page *::after {
      animation-duration: .01ms !important;
      transition-duration: .01ms !important;
    }
  }
`;export{Ke as default};
