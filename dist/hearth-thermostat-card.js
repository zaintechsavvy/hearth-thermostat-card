var e=globalThis,t=e.ShadowRoot&&(e.ShadyCSS===void 0||e.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,n=Symbol(),r=/* @__PURE__ */ new WeakMap,i=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,n=this.t;if(t&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=r.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(n,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,n),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,n),s=(n,r)=>{if(t)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let t of r){let r=document.createElement(`style`),i=e.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=t.cssText,n.appendChild(r)}},c=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:f,getOwnPropertySymbols:p,getPrototypeOf:m}=Object,h=globalThis,g=h.trustedTypes,ee=g?g.emptyScript:``,te=h.reactiveElementPolyfillSupport,_=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?ee:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ne=(e,t)=>!l(e,t),y={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:ne};Symbol.metadata??=Symbol(`metadata`),h.litPropertyMetadata??=/* @__PURE__ */ new WeakMap;var b=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=y){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??y}static _$Ei(){if(this.hasOwnProperty(_(`elementProperties`)))return;let e=m(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(_(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_(`properties`))){let e=this.properties,t=[...f(e),...p(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=/* @__PURE__ */ new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=/* @__PURE__ */ new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=/* @__PURE__ */ new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=/* @__PURE__ */ new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?v:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?v:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??ne)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=/* @__PURE__ */ new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=/* @__PURE__ */ new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=/* @__PURE__ */ new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};b.elementStyles=[],b.shadowRootOptions={mode:`open`},b[_(`elementProperties`)]=/* @__PURE__ */ new Map,b[_(`finalized`)]=/* @__PURE__ */ new Map,te?.({ReactiveElement:b}),(h.reactiveElementVersions??=[]).push(`2.1.2`);var x=globalThis,re=e=>e,S=x.trustedTypes,ie=S?S.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ae=`$lit$`,C=`lit$${Math.random().toFixed(9).slice(2)}$`,oe=`?`+C,se=`<${oe}>`,w=document,T=()=>w.createComment(``),E=e=>e===null||typeof e!=`object`&&typeof e!=`function`,ce=Array.isArray,le=e=>ce(e)||typeof e?.[Symbol.iterator]==`function`,ue=`[ 	
\f\r]`,D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,de=/-->/g,fe=/>/g,O=RegExp(`>|${ue}(?:([^\\s"'>=/]+)(${ue}*=${ue}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),pe=/'/g,me=/"/g,he=/^(?:script|style|textarea|title)$/i,ge=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),k=ge(1),A=ge(2),j=Symbol.for(`lit-noChange`),M=Symbol.for(`lit-nothing`),_e=/* @__PURE__ */ new WeakMap,N=w.createTreeWalker(w,129);function ve(e,t){if(!ce(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ie===void 0?t:ie.createHTML(t)}var ye=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=D;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===D?c[1]===`!--`?o=de:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=O):(he.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=O):o=fe:o===O?c[0]===`>`?(o=i??D,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?O:c[3]===`"`?me:pe):o===me||o===pe?o=O:o===de||o===fe?o=D:(o=O,i=void 0);let d=o===O&&e[t+1].startsWith(`/>`)?` `:``;a+=o===D?n+se:l>=0?(r.push(s),n.slice(0,l)+ae+n.slice(l)+C+d):n+C+(l===-2?t:d)}return[ve(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},be=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=ye(t,n);if(this.el=e.createElement(l,r),N.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=N.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ae)){let t=u[o++],n=i.getAttribute(e).split(C),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Se:r[1]===`?`?Ce:r[1]===`@`?we:I}),i.removeAttribute(e)}else e.startsWith(C)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(he.test(i.tagName)){let e=i.textContent.split(C),t=e.length-1;if(t>0){i.textContent=S?S.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],T()),N.nextNode(),c.push({type:2,index:++a});i.append(e[t],T())}}}else if(i.nodeType===8){if(i.data===oe)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(C,e+1))!==-1;)c.push({type:7,index:a}),e+=C.length-1}}a++}}static createElement(e,t){let n=w.createElement(`template`);return n.innerHTML=e,n}};function P(e,t,n=e,r){if(t===j)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=E(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=P(e,i._$AS(e,t.values),i,r)),t}var xe=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??w).importNode(t,!0);N.currentNode=r;let i=N.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new F(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new Te(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=N.nextNode(),a++)}return N.currentNode=w,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},F=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=M,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=P(this,e,t),E(e)?e===M||e==null||e===``?(this._$AH!==M&&this._$AR(),this._$AH=M):e!==this._$AH&&e!==j&&this._(e):e._$litType$===void 0?e.nodeType===void 0?le(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==M&&E(this._$AH)?this._$AA.nextSibling.data=e:this.T(w.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=be.createElement(ve(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new xe(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=_e.get(e.strings);return t===void 0&&_e.set(e.strings,t=new be(e)),t}k(t){ce(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(T()),this.O(T()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=re(e).nextSibling;re(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},I=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=M,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(/* @__PURE__ */ new String),this.strings=n):this._$AH=M}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=P(this,e,t,0),a=!E(e)||e!==this._$AH&&e!==j,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=P(this,r[n+o],t,o),s===j&&(s=this._$AH[o]),a||=!E(s)||s!==this._$AH[o],s===M?e=M:e!==M&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===M?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Se=class extends I{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===M?void 0:e}},Ce=class extends I{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==M)}},we=class extends I{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=P(this,e,t,0)??M)===j)return;let n=this._$AH,r=e===M&&n!==M||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==M&&(n===M||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Te=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){P(this,e)}},Ee={M:ae,P:C,A:oe,C:1,L:ye,R:xe,D:le,V:P,I:F,H:I,N:Ce,U:we,B:Se,F:Te},De=x.litHtmlPolyfillSupport;De?.(be,F),(x.litHtmlVersions??=[]).push(`3.3.3`);var Oe=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new F(t.insertBefore(T(),e),e,void 0,n??{})}return i._$AI(e),i},ke=globalThis,L=class extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Oe(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}};L._$litElement$=!0,L.finalized=!0,ke.litElementHydrateSupport?.({LitElement:L});var Ae=ke.litElementPolyfillSupport;Ae?.({LitElement:L}),(ke.litElementVersions??=[]).push(`4.2.2`);var je={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Me=e=>(...t)=>({_$litDirective$:e,values:t}),Ne=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:Pe}=Ee,Fe=e=>e,Ie=()=>document.createComment(``),R=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new Pe(r.insertBefore(Ie(),i),r.insertBefore(Ie(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=Fe(e).nextSibling;Fe(r).insertBefore(e,i),e=t}}}return n},z=(e,t,n=e)=>(e._$AI(t,n),e),Le={},Re=(e,t=Le)=>e._$AH=t,ze=e=>e._$AH,Be=e=>{e._$AR(),e._$AA.remove()},Ve=(e,t,n)=>{let r=/* @__PURE__ */ new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},He=Me(class extends Ne{constructor(e){if(super(e),e.type!==je.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=ze(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=z(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=z(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=z(i[d],a[m]),R(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=z(i[f],a[p]),R(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=Ve(o,p,m),u=Ve(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=R(e,i[d]);z(t,a[p]),c[p]=t}else c[p]=z(n,a[p]),R(e,i[d],n),i[t]=null;p++}else Be(i[f]),f--}else Be(i[d]),d++;for(;p<=m;){let t=R(e,c[m+1]);z(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&Be(e)}return this.ut=o,Re(e,c),j}}),B=-135;function V(e,{min:t,max:n,step:r}){let i=Math.round((Math.min(n,Math.max(t,e))-t)/r),a=(String(r).split(`.`)[1]??``).length;return Number(Math.min(n,t+i*r).toFixed(a))}function H(e,{min:t,max:n}){return B+(n>t?(Math.min(n,Math.max(t,e))-t)/(n-t):0)*270}var Ue=(e,t)=>Math.atan2(e,-t)*180/Math.PI;function We(e,t,n){return e<-135||e>135?Math.abs(n-t.min)<=Math.abs(n-t.max)?t.min:t.max:V(t.min+(e-B)/270*(t.max-t.min),t)}function U(e,t,n,r){let i=r*Math.PI/180;return{x:e+n*Math.sin(i),y:t-n*Math.cos(i)}}function Ge(e,t,n,r,i){let a=U(e,t,n,r),o=U(e,t,n,Math.max(r,i)),s=+(i-r>180);return`M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${n} ${n} 0 ${s} 1 ${o.x.toFixed(2)} ${o.y.toFixed(2)}`}function Ke({min:e,max:t}){let n=t-e,r=[1,2,5,10].find(e=>n/e<=12)??10,i=[];for(let n=Math.ceil(e/r)*r;n<=t;n+=r)i.push(n);return i}var W=e=>typeof e==`number`&&Number.isFinite(e)?e:null,G=e=>typeof e==`string`?e:null,qe=e=>Array.isArray(e)?e.filter(e=>typeof e==`string`):[];function Je(e,t,n){let{attributes:r}=e,i=t.config.unit_system.temperature.includes(`F`)?`F`:`C`,a=W(r.target_temp_step)??(i===`F`?1:.5),o=W(r.temperature),s=W(r.target_temp_low),c=W(r.target_temp_high);return{entityId:e.entity_id,name:n||G(r.friendly_name)||e.entity_id,available:e.state!==`unavailable`&&e.state!==`unknown`,unit:i,current:W(r.current_temperature),humidity:W(r.current_humidity),targets:o===null?s!==null&&c!==null?[s,c]:[]:[o],min:W(r.min_temp)??(i===`F`?45:7),max:W(r.max_temp)??(i===`F`?95:35),step:a,mode:e.state,modes:qe(r.hvac_modes),action:G(r.hvac_action),preset:G(r.preset_mode),presets:qe(r.preset_modes),fanMode:G(r.fan_mode),fanModes:qe(r.fan_modes)}}var K=e=>Number.isInteger(e)?String(e):e.toFixed(1),q=e=>{let t=e.replaceAll(`_`,` `).trim();return t.charAt(0).toUpperCase()+t.slice(1)},Ye=[`heat`,`cool`,`heat_cool`,`auto`,`dry`,`fan_only`];function J(e,t){switch(e){case`heat`:return`Heat`;case`cool`:return`Cool`;case`heat_cool`:return t.includes(`auto`)?`Heat/Cool`:`Auto`;case`auto`:return`Auto`;case`dry`:return`Dry`;case`fan_only`:return`Fan`;default:return q(e)}}function Xe(e,t){let n=e.mode===`off`||!e.available,[r,i=r]=t,a=e.mode===`heat`||e.mode===`heat_cool`||e.mode===`auto`,o=e.mode===`cool`||e.mode===`heat_cool`||e.mode===`auto`,s=e.action===null&&e.current!==null&&r!==void 0,c=!n&&(e.action===`heating`||e.action===`preheating`||s&&a&&r-e.current>.3),l=!n&&(e.action===`cooling`||s&&o&&e.current-i>.3);return{heating:c,cooling:l,off:n,tone:n?`off`:c?`warm`:l?`cool`:e.mode===`heat`?`warm`:e.mode===`cool`?`cool`:`neutral`,action:e.available?e.mode===`off`?`Off`:c?`Heating`:l?`Cooling`:e.mode===`dry`?`Drying`:e.mode===`fan_only`?`Fan only`:`Holding`:`Unavailable`}}function Ze(e,t){return{domain:`climate`,service:`set_temperature`,data:t.length===2?{entity_id:e,target_temp_low:t[0],target_temp_high:t[1]}:{entity_id:e,temperature:t[0]}}}var Qe=(e,t)=>({domain:`climate`,service:`set_hvac_mode`,data:{entity_id:e,hvac_mode:t}}),$e=(e,t)=>({domain:`climate`,service:`set_preset_mode`,data:{entity_id:e,preset_mode:t}}),Y=(e,t)=>({domain:`climate`,service:`set_fan_mode`,data:{entity_id:e,fan_mode:t}}),et=(e,t)=>t&&t!==`off`&&e.includes(t)?t:e.find(e=>e!==`off`)??`heat`,tt=(e,t)=>Qe(e.entityId,e.mode===`off`?et(e.modes,t):`off`);function nt(e,t,n){let r={min:n.min,max:n.max,step:n.step},i=e.map(e=>V(e+t*n.step,r));return e.length===2&&Math.abs(i[1]-i[0]-(V(e[1],r)-V(e[0],r)))>1e-6?e:i}var rt=(e,t)=>e.length===t.length&&e.every((e,n)=>Math.abs(e-t[n])<1e-6),it=[`dial`,`arrows`],at=[`show_modes`,`show_presets`,`show_fan`,`show_humidity`];function ot(e){if(!e||typeof e!=`object`)throw Error(`Invalid configuration`);if(typeof e.entity!=`string`||!/^climate\.[a-z0-9_]+$/.test(e.entity))throw Error(`Specify an entity from within the climate domain`);if(e.name!==void 0&&typeof e.name!=`string`)throw Error(`name must be text`);if(e.layout!==void 0&&!it.includes(e.layout))throw Error(`layout must be one of: ${it.join(`, `)}`);for(let t of at)if(e[t]!==void 0&&typeof e[t]!=`boolean`)throw Error(`${t} must be true or false`);return{...e,type:e.type??`custom:hearth-thermostat-card`,entity:e.entity,layout:e.layout??`dial`,show_modes:e.show_modes??!0,show_presets:e.show_presets??!0,show_fan:e.show_fan??!0,show_humidity:e.show_humidity??!0}}var st={history:A`<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>`,options:A`<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>`,power:A`<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>`,heat:A`<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>`,cool:A`<path d="m10 20-1.25-2.5L6 18"/><path d="M10 4 8.75 6.5 6 6"/><path d="m14 20 1.25-2.5L18 18"/><path d="m14 4 1.25 2.5L18 6"/><path d="m17 21-3-6h-4"/><path d="m17 3-3 6 1.5 3"/><path d="M2 12h6.5L10 9"/><path d="m20 10-1.5 2 1.5 2"/><path d="M22 12h-6.5L14 15"/><path d="m4 10 1.5 2L4 14"/><path d="m7 21 3-6-1.5-3"/><path d="m7 3 3 6h4"/>`,auto:A`<path d="M10 21v-1"/><path d="M10 4V3"/><path d="M10 9a3 3 0 0 0 0 6"/><path d="m14 20 1.25-2.5L18 18"/><path d="m14 4 1.25 2.5L18 6"/><path d="m17 21-3-6 1.5-3H22"/><path d="m17 3-3 6 1.5 3"/><path d="M2 12h1"/><path d="m20 10-1.5 2 1.5 2"/><path d="m3.64 18.36.7-.7"/><path d="m4.34 6.34-.7-.7"/>`,dry:A`<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>`,fan:A`<path d="M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"/><path d="M12 12v.01"/>`,minus:A`<path d="M5 12h14"/>`,plus:A`<path d="M5 12h14"/><path d="M12 5v14"/>`,up:A`<path d="m18 15-6-6-6 6"/>`,down:A`<path d="m6 9 6 6 6-6"/>`,check:A`<path d="M20 6 9 17l-5-5"/>`},ct={heat:`heat`,cool:`cool`,heat_cool:`auto`,auto:`auto`,dry:`dry`,fan_only:`fan`,off:`power`},X=(e,t=15,n=1.75)=>k`<svg class="icon" viewBox="0 0 24 24" width=${t} height=${t} fill="none" stroke="currentColor" stroke-width=${n} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${st[e]}</svg>`,lt=240,Z=lt/2,ut=104,dt=80,ft=88,pt=.42,mt=42,ht=class{constructor(e,t,n){this.host=e,this.onChange=t,this.onNudge=n,this.drag=null,this.shown=[],this.velocity=[],this.goal=[],this.frame=0,this.last=0,this.motion=window.matchMedia(`(prefers-reduced-motion: reduce)`),this.tick=e=>{let t=Math.min(.05,(e-this.last)/1e3);this.last=e;let n=!1;for(let e=0;e<4;e++){let e=t/4;this.shown=this.shown.map((t,n)=>{let r=-520*(t-this.goal[n])-mt*this.velocity[n];return this.velocity[n]+=r*e,t+this.velocity[n]*e})}this.shown=this.shown.map((e,t)=>Math.abs(e-this.goal[t])>.05||Math.abs(this.velocity[t])>.5?(n=!0,e):(this.velocity[t]=0,this.goal[t])),this.host.requestUpdate(),this.frame=n?requestAnimationFrame(this.tick):0},e.addController(this)}hostDisconnected(){cancelAnimationFrame(this.frame),this.frame=0}aim(e){let t=e.length!==this.goal.length||e.some((e,t)=>e!==this.goal[t]);this.goal=e,t&&(this.drag||this.motion.matches||this.shown.length!==e.length?(this.shown=[...e],this.velocity=e.map(()=>0)):this.frame||=(this.last=performance.now(),requestAnimationFrame(this.tick)))}constrain(e,t,n){let r=[...e];return r[t]=e.length===2?t===0?Math.min(n,e[1]):Math.max(n,e[0]):n,r}at(e){let t=e.currentTarget.getBoundingClientRect(),n=e.clientX-t.left-t.width/2,r=e.clientY-t.top-t.height/2;return{angle:Ue(n,r),distance:Math.hypot(n,r),radius:t.width/2}}down(e,t){if(t.disabled||this.drag||!t.values.length||e.target.closest(`button`))return;let{angle:n,distance:r,radius:i}=this.at(e);if(r<i*pt)return;let a=t.values.length===2?Math.abs(n-H(t.values[0],t.range))<=Math.abs(n-H(t.values[1],t.range))?0:1:0;e.currentTarget.setPointerCapture(e.pointerId);let o=this.constrain(t.values,a,We(n,t.range,t.values[a]));this.drag={pointer:e.pointerId,index:a,values:o},this.host.requestUpdate(),this.onChange(o,!1)}move(e,t){let n=this.drag;if(n?.pointer!==e.pointerId)return;let r=We(this.at(e).angle,t.range,n.values[n.index]),i=this.constrain(n.values,n.index,r);i[n.index]!==n.values[n.index]&&(n.values=i,this.onChange(i,!1))}up(e){if(this.drag?.pointer!==e.pointerId)return;let{values:t}=this.drag;this.drag=null,this.host.requestUpdate(),this.onChange(t,!0)}key(e,t,n){if(t.disabled)return;let{min:r,max:i,step:a}=t.range,o={ArrowUp:a,ArrowRight:a,ArrowDown:-a,ArrowLeft:-a,PageUp:a*5,PageDown:-a*5},s=t.values[n],c=e.key===`Home`?r:e.key===`End`?i:e.key in o?V(s+o[e.key],t.range):null;c!==null&&(e.preventDefault(),this.onChange(this.constrain(t.values,n,c),!0))}render(e,t){let{values:n,range:r,tone:i,current:a,disabled:o,format:s}=e;this.aim(n.map(e=>H(e,r)));let c=this.shown,l=i===`cool`?n[n.length-1]:n[0],u=a===null||!e.active||l===void 0?null:[Math.min(a,l),Math.max(a,l)],d=a===null||a<r.min||a>r.max?null:U(Z,Z,ut,H(a,r)),[f,p]=c.length===2?c:[B,c[0]],m=n.length===2?[`low`,`high`]:[null],h=t=>n.length===2?`${e.name} ${t?`cool to`:`heat to`}`:`${e.name} target temperature`;return k`
      <div class="dial" data-tone=${i} ?data-range=${n.length===2} ?data-dragging=${this.drag!==null} ?data-disabled=${o}
        @pointerdown=${t=>this.down(t,e)}
        @pointermove=${t=>this.move(t,e)}
        @pointerup=${e=>this.up(e)}
        @pointercancel=${e=>this.up(e)}>
        <svg class="face" viewBox="0 0 ${lt} ${lt}">
          <g class="ticks" aria-hidden="true">
            ${Ke(r).map(e=>{let t=H(e,r),n=U(Z,Z,dt,t),i=U(Z,Z,ft,t);return A`<line x1=${n.x} y1=${n.y} x2=${i.x} y2=${i.y} ?data-lit=${u!==null&&e>=u[0]&&e<=u[1]} />`})}
          </g>
          <path class="track" aria-hidden="true" d=${Ge(Z,Z,ut,B,B+270)} />
          ${i!==`off`&&c.length?A`<path class="fill" aria-hidden="true" d=${Ge(Z,Z,ut,f,Math.max(f+.01,p))} />`:M}
          ${d?A`<circle class="current" aria-hidden="true" cx=${d.x} cy=${d.y} r="4" />`:M}
          ${c.map((t,i)=>{let a=U(Z,Z,ut,t);return A`<circle class="handle" data-end=${m[i]??M} cx=${a.x} cy=${a.y} r="15"
              role="slider" tabindex=${o?-1:0} aria-label=${h(i)}
              aria-valuemin=${r.min} aria-valuemax=${r.max} aria-valuenow=${n[i]}
              aria-valuetext=${`${s(n[i])}°${e.unit}`} aria-disabled=${o?`true`:M}
              @keydown=${t=>this.key(t,e,i)} />`})}
        </svg>
        <div class="centre">${t}</div>
        <div class="buttons">
          <button type="button" tabindex="-1" class="round" ?disabled=${o||!n.length||n[0]<=r.min}
            @click=${()=>this.onNudge(-1)} aria-label="Lower temperature">${X(`minus`,18)}</button>
          <button type="button" tabindex="-1" class="round" ?disabled=${o||!n.length||n[n.length-1]>=r.max}
            @click=${()=>this.onNudge(1)} aria-label="Raise temperature">${X(`plus`,18)}</button>
        </div>
      </div>
    `}},Q=[10,20,30,40,50,60,120,240,480,720],gt=`hearth_fan_timer`,_t=e=>`sensor.hearth_fan_timer_${e.split(`.`)[1]}`,vt=e=>`sensor.${e.split(`.`)[1]}_fan_timer_timeout`;function $(e){let t=Math.floor(e/60),n=Math.round(e%60);return t?n?`${t} h ${n} min`:`${t} h`:`${n} min`}function yt(e,t=Date.now()){let n=e?Date.parse(e)-t:NaN;return n>0?Math.max(1,Math.round(n/6e4)):null}var bt=e=>e.find(e=>e===`auto`)??e.find(e=>e===`off`)??null,xt=e=>e.includes(`on`)&&bt(e)!==null,St=e=>Q.reduce((t,n,r)=>Math.abs(n-e)<Math.abs(Q[t]-e)?r:t,0);function Ct(e,t,n){let r={entity_id:e};return[{wait_for_trigger:[{trigger:`event`,event_type:gt,event_data:r},{trigger:`state`,entity_id:e,attribute:`fan_mode`,from:`on`}],timeout:{minutes:t},continue_on_timeout:!0},{condition:`template`,value_template:`{{ wait.trigger is none }}`},{action:`climate.set_fan_mode`,target:r,data:{fan_mode:n}}]}var wt=o`
  :host {
    --hearth-fg: var(--primary-text-color, oklch(20% 0 0));
    --hearth-fg-2: var(--secondary-text-color, oklch(45% 0 0));
    --hearth-bg: var(--ha-card-background, var(--card-background-color, oklch(99% 0 0)));
    --hearth-warm: var(--state-climate-heat-color, oklch(70% .16 50));
    --hearth-cool: var(--state-climate-cool-color, oklch(62% .15 245));
    --hearth-on-tone: oklch(99% 0 0);
    --hearth-quiet: oklch(50% 0 0 / .08);
    --hearth-quiet-hover: oklch(50% 0 0 / .16);
    --hearth-track: oklch(50% 0 0 / .14);
    --hearth-tick: oklch(50% 0 0 / .2);
    --hearth-ease: cubic-bezier(.2, 0, 0, 1);
    --hearth-fast: 160ms;
    --hearth-standard: 280ms;
    display: block;
    height: 100%;
  }

  :host([dark]) {
    --hearth-track: oklch(100% 0 0 / .1);
    --hearth-tick: oklch(100% 0 0 / .16);
  }

  button {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    margin: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  button:focus-visible {
    outline: 2px solid var(--hearth-fg);
    outline-offset: 2px;
  }

  p, h2 { margin: 0; }

  ha-card {
    position: relative;
    isolation: isolate;
    height: 100%;
    box-sizing: border-box;
    overflow: hidden;
    border-radius: var(--ha-card-border-radius, 28px);
    container: card / inline-size;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: clamp(12px, 6cqi, 24px);
    color: var(--hearth-fg);
  }

  .warning {
    color: var(--hearth-fg-2);
    font-size: 14px;
  }

  /* Warm light from the top while heating, cool from the bottom while cooling; the flashes pulse once on a change. */
  .glow {
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    opacity: 0;
    transition: opacity 900ms var(--hearth-ease);
  }

  .glow.rest[data-on] { opacity: .42; }

  .glow.warm {
    background:
      radial-gradient(110% 62% at 50% -6%, oklch(80% .15 58 / .95), oklch(80% .15 58 / 0) 70%),
      radial-gradient(60% 34% at 50% 0%, oklch(86% .12 70 / .8), transparent 80%);
  }

  .glow.cool {
    background:
      radial-gradient(110% 62% at 50% 106%, oklch(70% .15 248 / .9), oklch(70% .15 248 / 0) 70%),
      radial-gradient(60% 34% at 50% 100%, oklch(82% .1 230 / .75), transparent 80%);
  }

  .glow.flash { mix-blend-mode: plus-lighter; transition: none; }
  :host([dark]) .glow.flash { mix-blend-mode: screen; }
  :host([dark]) .glow.rest[data-on] { opacity: .3; }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 28px;
  }

  .name {
    font-size: 16px;
    font-weight: 500;
    line-height: 1.3;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .end {
    display: flex;
    align-items: center;
    gap: 2px;
    margin-right: -4px;
    flex: none;
  }

  .icon-button, .unit {
    display: grid;
    place-items: center;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    color: var(--hearth-fg-2);
    font-size: 14px;
    transition: background-color var(--hearth-fast) var(--hearth-ease), color var(--hearth-fast) var(--hearth-ease);
  }

  .icon-button[aria-pressed="true"], .icon-button[aria-expanded="true"] { color: var(--hearth-fg); }

  @media (hover: hover) {
    .icon-button:hover { background: var(--hearth-quiet-hover); color: var(--hearth-fg); }
  }

  .icon { display: block; flex: none; }

  /* The rolling target: each digit is a column of 0 to 9 that slides to its value. */
  .reading {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    font-size: clamp(40px, 22cqi, 72px);
    font-weight: 400;
    letter-spacing: -.035em;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    transition: opacity var(--hearth-standard) var(--hearth-ease);
  }

  ha-card[data-off] .reading { opacity: .45; }

  .number { display: inline-flex; white-space: nowrap; }

  .slot {
    display: inline-block;
    height: 1em;
    overflow: hidden;
  }

  .strip {
    display: flex;
    flex-direction: column;
    transition: transform 450ms cubic-bezier(.3, 1.3, .5, 1);
  }

  .strip > span { height: 1em; }

  .degree {
    font-size: .5em;
    margin-top: .12em;
    color: var(--hearth-fg-2);
  }

  .status {
    min-height: 20px;
    color: var(--hearth-fg-2);
    font-size: 14px;
    line-height: 20px;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .error { color: var(--error-color, oklch(58% .2 27)); white-space: normal; }

  .shimmer[data-active] {
    background: linear-gradient(90deg, var(--hearth-fg-2) 0%, var(--hearth-fg-2) 35%, var(--hearth-fg) 50%, var(--hearth-fg-2) 65%, var(--hearth-fg-2) 100%);
    background-size: 250% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: shimmer 1.4s linear infinite;
  }

  @keyframes shimmer { from { background-position: 100% 0; } to { background-position: -150% 0; } }

  .fan-note {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    color: var(--hearth-fg-2);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  /* Modes */
  .modes {
    display: flex;
    justify-content: center;
    gap: 4px;
    min-width: 0;
    flex: none;
  }

  .mode {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    flex: 1 1 auto;
    min-width: 0;
    max-width: 132px;
    height: 36px;
    padding: 0 12px;
    border-radius: 999px;
    background: var(--hearth-quiet);
    color: var(--hearth-fg-2);
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
    transition: background-color var(--hearth-fast) var(--hearth-ease), color var(--hearth-fast) var(--hearth-ease);
  }

  .modes[data-icons] .mode { padding: 0; max-width: 48px; }
  .modes[data-icons] .mode span { display: none; }

  .mode[aria-checked="true"] { background: var(--hearth-fg); color: var(--hearth-bg); }
  .mode[data-mode="heat"][aria-checked="true"] { background: var(--hearth-warm); color: var(--hearth-on-tone); }
  .mode[data-mode="cool"][aria-checked="true"] { background: var(--hearth-cool); color: var(--hearth-on-tone); }
  ha-card[data-off] .mode[aria-checked="true"] { background: var(--hearth-quiet); color: var(--hearth-fg-2); }

  @media (hover: hover) {
    .mode:hover:not([aria-checked="true"]) { background: var(--hearth-quiet-hover); color: var(--hearth-fg); }
  }

  .mode:active, .step:active:not(:disabled), .icon-button:active { transform: scale(.94); }

  /* Arrows: either side of the reading on a narrow card, stacked to its right on a wide one. */
  .arrows {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    grid-template-areas: "down readout up";
    align-items: center;
    justify-items: center;
    gap: clamp(2px, 3cqi, 14px);
    padding: 4px 0;
  }

  .arrows .readout { grid-area: readout; display: grid; justify-items: center; gap: 2px; min-width: 0; max-width: 100%; }
  .arrows .step[data-dir="up"] { grid-area: up; }
  .arrows .step[data-dir="down"] { grid-area: down; }

  .step {
    display: grid;
    place-items: center;
    width: clamp(40px, 14cqi, 56px);
    height: clamp(40px, 14cqi, 52px);
    border-radius: 999px;
    color: var(--hearth-fg);
    transition: background-color var(--hearth-fast) var(--hearth-ease), opacity var(--hearth-fast) var(--hearth-ease);
  }

  @media (hover: hover) {
    .step:hover:not(:disabled) { background: var(--hearth-quiet-hover); }
  }

  .step:disabled, .round:disabled { opacity: .3; cursor: default; }

  @container card (min-width: 380px) {
    .arrows {
      grid-template-columns: minmax(0, 1fr) auto;
      grid-template-areas: "readout up" "readout down";
      gap: 4px 16px;
    }
    .arrows .readout { justify-items: start; justify-self: start; }
    .arrows .step { justify-self: end; }
    .arrows .reading { font-size: clamp(44px, 13cqi, 64px); justify-content: flex-start; }
    .arrows .status { text-align: start; font-size: 15px; }
    .arrows .step { width: 64px; height: 48px; }
  }

  /* Dial */
  .dial-body {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .dial-area {
    width: 100%;
    max-height: 380px;
    aspect-ratio: 1;
    flex: 0 1 auto;
    min-height: 0;
    container-type: size;
    display: grid;
  }

  ha-card[data-wide] .dial-body {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    align-items: center;
    gap: 16px;
  }

  ha-card[data-wide] .dial-area { aspect-ratio: auto; height: 100%; max-height: none; }

  .side {
    display: grid;
    justify-items: start;
    gap: 4px;
    min-width: 0;
  }

  .side .caption { color: var(--hearth-fg-2); font-size: 14px; }
  .side .indoor { display: flex; align-items: flex-start; font-size: clamp(36px, 14cqi, 72px); letter-spacing: -.035em; line-height: 1; font-variant-numeric: tabular-nums; }
  .side .status { text-align: start; }

  .dial {
    position: relative;
    width: min(100cqw, 100cqh);
    aspect-ratio: 1;
    margin: auto;
    container: dial / inline-size;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
    cursor: grab;
    --dial-tone: color-mix(in oklch, var(--hearth-fg) 62%, transparent);
  }

  .dial[data-tone="warm"] { --dial-tone: var(--hearth-warm); }
  .dial[data-tone="cool"] { --dial-tone: var(--hearth-cool); }
  .dial[data-tone="off"] { --dial-tone: oklch(50% 0 0 / .3); }
  .dial[data-disabled] { cursor: default; }
  .dial[data-dragging] { cursor: grabbing; }

  .face {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  .track, .fill { fill: none; stroke-width: 14; stroke-linecap: round; }
  .track { stroke: var(--hearth-track); }
  .fill { stroke: var(--dial-tone); transition: stroke var(--hearth-standard) var(--hearth-ease); }

  .ticks line {
    stroke: var(--hearth-tick);
    stroke-width: 2;
    stroke-linecap: round;
    transition: stroke var(--hearth-fast) var(--hearth-ease);
  }

  .ticks line[data-lit] { stroke: var(--dial-tone); }

  .dial[data-range][data-tone="neutral"] { --dial-tone: color-mix(in oklch, var(--hearth-fg) 34%, transparent); }

  .current { fill: var(--hearth-fg); stroke: var(--hearth-bg); stroke-width: 2; }

  .handle {
    fill: oklch(99% 0 0);
    stroke: var(--dial-tone);
    stroke-width: 4;
    filter: drop-shadow(0 1px 3px oklch(0% 0 0 / .28));
    transform-box: fill-box;
    transform-origin: center;
    outline: none;
    transition: transform var(--hearth-fast) var(--hearth-ease), stroke var(--hearth-standard) var(--hearth-ease);
  }

  .dial:not([data-tone="off"]) .handle[data-end="low"] { stroke: var(--hearth-warm); }
  .dial:not([data-tone="off"]) .handle[data-end="high"] { stroke: var(--hearth-cool); }
  .dial[data-dragging] .handle { transform: scale(1.18); }
  .handle:focus-visible { stroke: var(--hearth-fg); stroke-width: 6; }
  .dial[data-disabled] .handle { fill: oklch(92% 0 0); }

  .centre {
    position: absolute;
    inset: 20% 18% 24%;
    display: grid;
    place-content: center;
    justify-items: center;
    gap: 2px;
    text-align: center;
    pointer-events: none;
  }

  .centre .reading { font-size: 26cqi; margin-left: .25em; }
  .centre .reading[data-range] { font-size: 13cqi; margin-left: .2em; }
  .centre .action { color: var(--hearth-fg-2); font-size: clamp(11px, 5.6cqi, 15px); font-weight: 500; white-space: nowrap; }
  .centre .indoor-line { color: var(--hearth-fg-2); font-size: clamp(11px, 5.4cqi, 15px); font-variant-numeric: tabular-nums; white-space: nowrap; }
  .centre .fan-note { font-size: clamp(10px, 5cqi, 13px); }

  /* Minus and plus sit in the gap at the bottom of the arc, for a tap instead of a drag. */
  .buttons {
    position: absolute;
    left: 50%;
    bottom: 4%;
    display: flex;
    gap: 8cqi;
    transform: translateX(-50%);
  }

  .round {
    display: grid;
    place-items: center;
    width: clamp(34px, 17cqi, 48px);
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--hearth-quiet);
    color: var(--hearth-fg);
    transition: background-color var(--hearth-fast) var(--hearth-ease), opacity var(--hearth-fast) var(--hearth-ease);
  }

  @media (hover: hover) {
    .round:hover:not(:disabled) { background: var(--hearth-quiet-hover); }
  }

  .round:active:not(:disabled) { background: oklch(50% 0 0 / .2); }

  /* Presets and fan, in a sheet from the header; it sits in the top layer, so the card's rounded clip never cuts it. */
  .sheet {
    position: fixed;
    inset: auto;
    margin: 0;
    box-sizing: border-box;
    width: min(340px, calc(100vw - 16px));
    max-height: calc(100vh - 16px);
    overflow: auto;
    padding: 16px;
    border: 0;
    border-radius: min(var(--ha-card-border-radius, 24px), 24px);
    background: var(--hearth-bg);
    color: var(--hearth-fg);
    box-shadow: 0 12px 40px oklch(0% 0 0 / .18), 0 0 0 1px var(--divider-color, oklch(50% 0 0 / .12));
    font-family: var(--ha-font-family-body, inherit);
  }

  .sheet:popover-open { display: grid; gap: 16px; }

  .group { display: grid; gap: 8px; }
  .label { color: var(--hearth-fg-2); font-size: 12px; font-weight: 500; }
  .chips { display: flex; flex-wrap: wrap; gap: 6px; }

  .chip {
    display: inline-flex;
    align-items: center;
    min-height: 36px;
    padding: 0 14px;
    border-radius: 999px;
    box-shadow: inset 0 0 0 1px oklch(50% 0 0 / .24);
    color: var(--hearth-fg-2);
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
    transition: background-color var(--hearth-fast) var(--hearth-ease), color var(--hearth-fast) var(--hearth-ease), box-shadow var(--hearth-fast) var(--hearth-ease);
  }

  @media (hover: hover) {
    .chip:hover:not(:disabled, [aria-checked="true"]) { background: oklch(50% 0 0 / .1); color: var(--hearth-fg); }
  }

  .chip[aria-checked="true"] { background: var(--hearth-fg); box-shadow: none; color: var(--hearth-bg); }
  .chip:disabled { opacity: .5; cursor: default; }

  .check {
    display: inline-grid;
    place-items: center;
    width: 0;
    margin-left: -2px;
    opacity: 0;
    overflow: hidden;
    transition: width var(--hearth-fast) var(--hearth-ease), margin var(--hearth-fast) var(--hearth-ease), opacity var(--hearth-fast) var(--hearth-ease);
  }

  .chip[aria-checked="true"] .check { width: 14px; margin: 0 6px 0 -4px; opacity: 1; }

  .fan { display: grid; gap: 12px; }

  .run { display: grid; gap: 6px; padding-top: 4px; }
  .run-head { display: flex; justify-content: space-between; font-size: 14px; }
  .run-head output { color: var(--hearth-fg-2); font-variant-numeric: tabular-nums; }

  .slider { position: relative; height: 30px; --fill: 0%; }

  .slider input {
    position: absolute;
    inset: 0;
    width: 100%;
    margin: 0;
    background: transparent;
    -webkit-appearance: none;
    appearance: none;
    cursor: pointer;
  }

  .slider input::-webkit-slider-runnable-track {
    height: 6px;
    border-radius: 3px;
    background: linear-gradient(90deg, var(--hearth-fg) var(--fill), var(--hearth-track) var(--fill));
  }

  .slider input::-moz-range-track { height: 6px; border-radius: 3px; background: var(--hearth-track); }
  .slider input::-moz-range-progress { height: 6px; border-radius: 3px; background: var(--hearth-fg); }

  .slider input::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 26px;
    height: 26px;
    margin-top: -10px;
    border-radius: 50%;
    background: oklch(99% 0 0);
    box-shadow: 0 1px 4px oklch(0% 0 0 / .3);
  }

  .slider input::-moz-range-thumb { width: 26px; height: 26px; border: 0; border-radius: 50%; background: oklch(99% 0 0); box-shadow: 0 1px 4px oklch(0% 0 0 / .3); }
  .slider input:focus-visible { outline: none; }
  .slider input:focus-visible::-webkit-slider-thumb { box-shadow: 0 0 0 3px var(--hearth-fg); }

  .dots { position: absolute; inset: 0 13px; pointer-events: none; }
  .dots span { position: absolute; top: 50%; width: 4px; height: 4px; margin: -2px 0 0 -2px; border-radius: 50%; background: var(--hearth-fg-2); opacity: .6; }
  .dots span[data-filled] { background: var(--hearth-bg); }

  .marks { position: relative; height: 16px; margin: 0 13px; color: var(--hearth-fg-2); font-size: 12px; }
  .marks span { position: absolute; transform: translateX(-50%); }

  .running { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 36px; }
  .left { font-size: 14px; font-variant-numeric: tabular-nums; }

  .stop {
    min-height: 36px;
    padding: 0 16px;
    border-radius: 999px;
    background: oklch(50% 0 0 / .1);
    font-size: 14px;
    font-weight: 500;
  }

  @media (hover: hover) {
    .stop:hover:not(:disabled) { background: oklch(50% 0 0 / .18); }
  }

  .note { color: var(--hearth-fg-2); font-size: 12px; line-height: 1.45; }

  @container card (max-width: 260px) {
    .status { font-size: 12px; }
    .name { font-size: 14px; }
  }

  @container card (max-width: 220px) {
    .unit { display: none; }
    .arrows { gap: 0; }
    .arrows .step { width: 30px; height: 36px; }
    .arrows .reading { font-size: 34px; }
  }

  @media (prefers-reduced-motion: reduce) {
    *, .glow, .strip, .fill, .handle, .ticks line, .chip, .check { transition: none !important; }
    .shimmer[data-active] { animation: none; }
    .dial[data-dragging] .handle, .mode:active, .step:active, .icon-button:active { transform: none; }
  }
`,Tt,Et=[{name:`entity`,required:!0,selector:{entity:{filter:{domain:`climate`}}}},{name:`name`,selector:{text:{}}},{name:`layout`,selector:{select:{mode:`dropdown`,options:[{value:`dial`,label:`Dial`},{value:`arrows`,label:`Arrows`}]}}},{type:`grid`,name:``,schema:[{name:`show_modes`,selector:{boolean:{}}},{name:`show_presets`,selector:{boolean:{}}},{name:`show_fan`,selector:{boolean:{}}},{name:`show_humidity`,selector:{boolean:{}}}]}],Dt={entity:`Thermostat`,name:`Name`,layout:`Layout`,show_modes:`Show modes`,show_presets:`Show presets`,show_fan:`Show fan`,show_humidity:`Show humidity`},Ot={layout:`dial`,show_modes:!0,show_presets:!0,show_fan:!0,show_humidity:!0},kt=class extends L{setConfig(e){this._config=e}render(){return!this.hass||!this._config?M:k`<ha-form .hass=${this.hass} .data=${{...Ot,...this._config}} .schema=${Et}
      .computeLabel=${e=>Dt[e.name]??e.name}
      @value-changed=${this.changed}></ha-form>`}changed(e){e.stopPropagation();let t=e.detail.value,n=Object.fromEntries(Object.entries({...this._config,...t}).filter(([e,t])=>t!==``&&t!==void 0&&Ot[e]!==t));this._config=n,this.dispatchEvent(new CustomEvent(`config-changed`,{detail:{config:n},bubbles:!0,composed:!0}))}};Tt=kt,Tt.properties={hass:{attribute:!1},_config:{state:!0}},customElements.define(`hearth-thermostat-card-editor`,kt);var At,jt=700,Mt=1e4,Nt=1500,Pt=Q.indexOf(30),Ft=`timer`,It=/* @__PURE__ */ new Set([10,60,240,720]),Lt=`https://github.com/zaintechsavvy/hearth-thermostat-card`,Rt=(e,t)=>e instanceof Error?e.message:typeof e==`object`&&e&&`message`in e?String(e.message):t,zt=class extends L{constructor(){super(),this.dial=new ht(this,(e,t)=>this.change(e,t),e=>this.nudge(e)),this.lastOn=null,this._draft=null,this._pending=!1,this._error=null,this._fanIndex=Pt,this._fanUntil=null,this._sheetOpen=!1,this._size={width:0,height:0}}static getConfigElement(){return document.createElement(`hearth-thermostat-card-editor`)}static getStubConfig(e){return{type:`custom:hearth-thermostat-card`,entity:Object.keys(e.states).find(e=>e.startsWith(`climate.`))??``}}setConfig(e){this._config=ot(e)}getCardSize(){return this._config?.layout===`arrows`?4:8}getGridOptions(){return this._config?.layout===`arrows`?{columns:12,rows:4,min_columns:6,min_rows:3}:{columns:12,rows:8,min_columns:6,min_rows:6}}connectedCallback(){super.connectedCallback(),this.clock=setInterval(()=>this.fanRunning()&&this.requestUpdate(),1e4),this.resize=new ResizeObserver(([e])=>{let{inlineSize:t,blockSize:n}=e.borderBoxSize[0];(Math.abs(t-this._size.width)>1||Math.abs(n-this._size.height)>1)&&(this._size={width:t,height:n})}),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clock),clearTimeout(this.commitTimer),clearTimeout(this.settleTimer),this.resize?.disconnect(),this.resize=void 0}get entityId(){return this._config.entity}shouldUpdate(e){if(e.size!==1||!e.has(`hass`))return!0;let t=e.get(`hass`);if(!t||!this._config||!this.hass)return!0;let n=this.entityId;return[n,_t(n),vt(n)].some(e=>t.states[e]!==this.hass.states[e])||t.themes?.darkMode!==this.hass.themes?.darkMode}willUpdate(){this.toggleAttribute(`dark`,this.hass?.themes?.darkMode===!0);let e=this._config&&this.hass?.states[this.entityId];if(!e)return;e.state!==`off`&&e.state!==`unavailable`&&e.state!==`unknown`&&(this.lastOn=e.state);let t=Je(e,this.hass).targets;this._draft&&!this._pending&&!this.commitTimer&&rt(this._draft,t)&&(this._draft=null),this._fanUntil&&e.attributes.fan_mode!==`on`&&(this._fanUntil=null)}thermostat(){let e=this.hass.states[this.entityId];return e?Je(e,this.hass,this._config.name):null}async call({domain:e,service:t,data:n}){await this.hass.callService(e,t,n)}fail(e,t=`Home Assistant did not accept the change.`){this._error=Rt(e,t)}run(e){this._error=null,e().catch(e=>this.fail(e))}change(e,t){let n=this.thermostat();if(!n)return;let r=this._draft??n.targets;if(Xe(n,r).off||!r.length||(clearTimeout(this.commitTimer),clearTimeout(this.settleTimer),this.commitTimer=void 0,rt(e,r)||(this._draft=e),!t))return;if(rt(e,n.targets)){this._draft=null;return}let i=e=>e.reduce((e,t)=>e+t,0);this.pulse(i(e)>i(n.targets)?1:-1),this.commitTimer=setTimeout(()=>{this.commitTimer=void 0,this.commit(e)},jt)}nudge(e){let t=this.thermostat();if(!t)return;let n=this._draft??t.targets;n.length&&this.change(nt(n,e,t),!0)}async commit(e){this._pending=!0,this._error=null;try{await this.call(Ze(this.entityId,e)),this.settleTimer=setTimeout(()=>this._draft=null,Mt)}catch(e){this.fail(e,`The thermostat did not accept the change.`),this._draft=null}finally{this._pending=!1}}pulse(e){if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let t=this.renderRoot.querySelector(`.glow.flash.${e>0?`warm`:`cool`}`);this.renderRoot.querySelector(`.glow.flash.${e>0?`cool`:`warm`}`)?.getAnimations().forEach(e=>e.cancel()),t?.getAnimations().forEach(e=>e.cancel()),t?.animate([{opacity:0},{opacity:1,offset:.1},{opacity:.6,offset:.45},{opacity:0}],{duration:1900,easing:`ease-out`})}moreInfo(){this.dispatchEvent(new CustomEvent(`hass-more-info`,{detail:{entityId:this.entityId},bubbles:!0,composed:!0}))}nativeFanTimer(){let e=this.entityId;return!!this.hass.services.nest?.set_fan_timer&&(this.hass.entities?.[e]?.platform===`nest`||this.hass.states[vt(e)]!==void 0)}fanUntil(e){if(e.fanMode!==`on`)return null;let t=Date.now();return[this.hass.states[vt(e.entityId)]?.state,this.hass.states[_t(e.entityId)]?.state,this._fanUntil??void 0].find(e=>e&&Date.parse(e)>t)??null}fanRunning(){let e=this._config&&this.hass?this.thermostat():null;return e!==null&&this.fanUntil(e)!==null}async endFanTimer(){let e=_t(this.entityId);this._fanUntil=null,this.hass.states[e]&&await Promise.all([this.hass.callWS({type:`fire_event`,event_type:gt,event_data:{entity_id:this.entityId}}).catch(()=>{}),this.hass.callApi(`DELETE`,`states/${e}`).catch(()=>{})])}async setFan(e){await this.endFanTimer(),await this.call(Y(this.entityId,e))}async runFan(e,t){let n=bt(e.fanModes);if(!n)return;let r=this.nativeFanTimer();if(t&&!r&&this.hass.user?.is_admin===!1)throw Error(`A fan timer needs a Home Assistant administrator account.`);if(await this.endFanTimer(),t===0)return this.call(Y(e.entityId,n));if(t===null)return this.call(Y(e.entityId,`on`));let i=new Date(Date.now()+t*6e4).toISOString();if(r){await this.hass.callService(`nest`,`set_fan_timer`,{entity_id:e.entityId,duration:{minutes:t}}),this._fanUntil=i;return}await this.call(Y(e.entityId,`on`));let a=this.hass.callWS({type:`execute_script`,sequence:Ct(e.entityId,t,e.fanMode&&e.fanMode!==`on`?e.fanMode:n)});a.catch(()=>{});let o=await Promise.race([a.then(()=>null,e=>e??/* @__PURE__ */ Error()),new Promise(e=>setTimeout(()=>e(null),Nt))]);if(o){let e=typeof o==`object`&&o.code===`unauthorized`;throw Error(e?`The fan is on, but a timer needs a Home Assistant administrator to turn it off again.`:`The fan is on, but Home Assistant could not start the timer to turn it off again.`)}this._fanUntil=i,await this.hass.callApi(`POST`,`states/${_t(e.entityId)}`,{state:i,attributes:{device_class:`timestamp`,friendly_name:`Hearth fan timer`}}).catch(()=>{})}toggleSheet(e){let t=this.renderRoot.querySelector(`.sheet`);if(!t)return;if(this._sheetOpen)return t.hidePopover();let n=this.thermostat(),r=n&&this.fanUntil(n),i=r?yt(r):null;this._fanIndex=i?St(i):Pt,t.showPopover();let a=e.currentTarget.getBoundingClientRect(),o=t.offsetWidth,s=t.offsetHeight,c=a.bottom+8;t.style.top=`${c+s>innerHeight-8?Math.max(8,a.top-8-s):c}px`,t.style.left=`${Math.min(Math.max(8,a.right+4-o),innerWidth-o-8)}px`}chips(e,t,n,r,i,a){return k`
      <div class="group">
        <span class="label">${e}</span>
        <div role="radiogroup" aria-label=${e} class="chips">
          ${n.map(e=>k`
            <button type="button" role="radio" class="chip" aria-checked=${e===t?`true`:`false`} ?disabled=${r}
              @click=${()=>e!==t&&a(e)}>
              <span class="check" aria-hidden="true">${X(`check`,14,2.25)}</span>${i(e)}
            </button>`)}
        </div>
      </div>
    `}renderFan(e){let t=!e.available,n=e=>this.run(()=>this.setFan(e));if(!xt(e.fanModes))return this.chips(`Fan`,e.fanMode,e.fanModes,t,q,n);let r=bt(e.fanModes),i=this.fanUntil(e),a=i?yt(i):null,o=t=>this.run(()=>this.runFan(e,t)),s=[r,Ft,`on`,...e.fanModes.filter(e=>e!==r&&e!==`on`)],c=e=>e===Ft?`Timer`:e===`on`?`Until I turn it off`:q(e),l=e=>e===Ft?o(Q[this._fanIndex]):e===`on`?o(null):e===r?o(0):n(e),u=Q.length-1,d=this.nativeFanTimer(),f=new Intl.DateTimeFormat(void 0,{hour:`numeric`,minute:`2-digit`});return k`
      <div class="fan">
        ${this.chips(`Fan`,a===null?e.fanMode:Ft,s,t,c,l)}
        ${a===null?M:k`
          <div class="run">
            <div class="run-head"><span id="run-label">Run for</span><output>${$(Q[this._fanIndex])}</output></div>
            <div class="slider" style="--fill: ${this._fanIndex/u*100}%">
              <input type="range" min="0" max=${u} step="1" .value=${String(this._fanIndex)} ?disabled=${t} aria-labelledby="run-label"
                aria-valuetext=${$(Q[this._fanIndex])}
                @input=${e=>this._fanIndex=Number(e.target.value)}
                @change=${e=>o(Q[Number(e.target.value)])} />
              <div class="dots" aria-hidden="true">
                ${Q.map((e,t)=>t===0||t===u||t===this._fanIndex?M:k`<span style="left: ${t/u*100}%" ?data-filled=${t<this._fanIndex}></span>`)}
              </div>
            </div>
            <div class="marks" aria-hidden="true">
              ${Q.map((e,t)=>It.has(e)?k`<span style="left: ${t/u*100}%">${$(e).replace(` min`,`m`).replace(` h`,`h`)}</span>`:M)}
            </div>
          </div>`}
        ${a!==null||e.fanMode===`on`?k`
          <div class="running">
            <p class="left" aria-live="polite">${a===null?d?`On, for up to 12 hours`:`On until you turn it off`:`Off at ${f.format(Date.parse(i))} · ${$(a)} left`}</p>
            <button type="button" class="stop" ?disabled=${t} @click=${()=>o(0)}>Stop</button>
          </div>`:M}
        ${a!==null&&!d?k`<p class="note">Home Assistant turns the fan back when time is up. If Home Assistant restarts before then, the fan stays on.</p>`:M}
      </div>
    `}rolling(e){return k`<span class="number" aria-hidden="true">${He([...e].reverse().map((e,t)=>({char:e,key:`${t}`})).reverse(),({key:e})=>e,({char:e})=>/\d/.test(e)?k`<span class="slot"><span class="strip" style="transform: translateY(-${Number(e)}em)">${[0,1,2,3,4,5,6,7,8,9].map(e=>k`<span>${e}</span>`)}</span></span>`:k`<span>${e}</span>`)}</span>`}reading(e,t){let n=e.length?e.map(K).join(`–`):`--`;return k`<p class="reading" ?data-range=${e.length===2} aria-label=${e.length?`Target ${n}°${t}`:`No target`}>
      ${this.rolling(n)}<span class="degree" aria-hidden="true">°</span></p>`}render(){if(!this._config||!this.hass)return M;let e=this._config,t=this.thermostat();if(!t)return k`<ha-card><p class="warning">Entity not available: ${e.entity}</p></ha-card>`;let n=this._draft??t.targets,r=Xe(t,n),i=e.layout===`dial`,a=i&&this._size.height>0&&this._size.width/this._size.height>1.45,o={min:t.min,max:t.max,step:t.step},s=e.show_fan?this.fanUntil(t):null,c=s?yt(s):null,l=e.show_fan?c===null?xt(t.fanModes)&&t.fanMode===`on`?`Fan on`:null:`Fan · ${$(c)} left`:null,u=e.show_humidity&&t.humidity!==null?`${Math.round(t.humidity)}%`:null,d=t.current===null?null:`Indoor ${K(t.current)}°${u?` · ${u}`:``}`,f=t.available?[r.action,d].filter(Boolean).join(` · `):r.action,p=Ye.filter(e=>t.modes.includes(e)),m=t.modes.includes(`off`)&&p.length>0,h=e.show_presets&&t.presets.length>0,g=e.show_fan&&t.fanModes.length>0,ee=p.reduce((e,n)=>e+52+J(n,t.modes).length*7.5,0),te=this._size.width>0&&this._size.width-48<ee,_=e=>this.run(()=>this.call(Qe(t.entityId,e))),v=e=>k`<span class="shimmer" ?data-active=${this._pending}>${e}</span>`,ne=n.map(K).join(`–`),y=l?k`<span class="fan-note">${X(`fan`,13)}${l}</span>`:M,b=this._error?k`<p class="status error" role="alert">${this._error}</p>`:M,x=this._error?b:k`<p class="status" aria-live="polite">${v(this._pending&&n.length?`Setting to ${ne}°`:f)}</p>`,re=i?k`
      <div class="dial-body">
        <div class="dial-area">
          ${this.dial.render({name:t.name,unit:t.unit,values:n,current:t.current,range:o,tone:r.tone,active:r.heating||r.cooling,disabled:r.off||!n.length,format:K},k`
            <span class="action">${v(this._pending?`Setting`:r.action)}</span>
            ${this.reading(n,t.unit)}
            ${!a&&d?k`<span class="indoor-line">${d}</span>`:M}
            ${a?M:y}
          `)}
        </div>
        ${a?k`
          <div class="side">
            ${t.current===null?M:k`<span class="caption">Indoor</span><p class="indoor">${K(t.current)}<span class="degree">°</span></p>`}
            ${u?k`<p class="status">Humidity ${u}</p>`:M}
            ${y}${b}
          </div>`:b}
      </div>
    `:k`
      <div class="arrows">
        <button type="button" class="step" data-dir="down" ?disabled=${r.off||!n.length||n[0]<=t.min}
          @click=${()=>this.nudge(-1)} aria-label="Lower temperature">${X(`down`,30)}</button>
        <div class="readout">${this.reading(n,t.unit)}${x}${y}</div>
        <button type="button" class="step" data-dir="up" ?disabled=${r.off||!n.length||n[n.length-1]>=t.max}
          @click=${()=>this.nudge(1)} aria-label="Raise temperature">${X(`up`,30)}</button>
      </div>
    `;return k`
      <ha-card ?data-off=${r.off} ?data-wide=${a}>
        <span class="glow rest warm" ?data-on=${r.heating} aria-hidden="true"></span>
        <span class="glow rest cool" ?data-on=${r.cooling} aria-hidden="true"></span>
        <span class="glow flash warm" aria-hidden="true"></span>
        <span class="glow flash cool" aria-hidden="true"></span>

        <header>
          <h2 class="name">${t.name}</h2>
          <span class="end">
            <button type="button" class="icon-button" @click=${this.moreInfo} aria-label=${`${t.name} history`} title="History">${X(`history`)}</button>
            ${h||g?k`
              <button type="button" class="icon-button" aria-haspopup="dialog" aria-expanded=${this._sheetOpen?`true`:`false`}
                @click=${this.toggleSheet} aria-label=${`${t.name} presets and fan`} title="Presets and fan">${X(`options`)}</button>`:M}
            <span class="unit">°${t.unit}</span>
            ${m?k`
              <button type="button" class="icon-button" aria-pressed=${r.off?`false`:`true`} title=${t.mode===`off`?`Turn on`:`Turn off`}
                aria-label=${t.mode===`off`?`Turn ${t.name} on`:`Turn ${t.name} off`}
                @click=${()=>this.run(()=>this.call(tt(t,this.lastOn)))}>${X(`power`)}</button>`:M}
          </span>
        </header>

        ${re}

        ${e.show_modes&&p.length>1?k`
          <div role="radiogroup" aria-label="Mode" class="modes" ?data-icons=${te}>
            ${p.map(e=>k`
              <button type="button" role="radio" class="mode" data-mode=${e} aria-checked=${t.mode===e?`true`:`false`}
                aria-label=${J(e,t.modes)} title=${J(e,t.modes)} @click=${()=>_(e)}>
                ${X(ct[e]??`auto`,18)}<span>${J(e,t.modes)}</span>
              </button>`)}
          </div>`:M}

        ${h||g?k`
          <div class="sheet" popover="auto" role="dialog" aria-label=${`${t.name} presets and fan`}
            @toggle=${e=>this._sheetOpen=e.newState===`open`}>
            ${h?this.chips(`Preset`,t.preset,t.presets,!t.available,q,e=>this.run(()=>this.call($e(t.entityId,e)))):M}
            ${g?this.renderFan(t):M}
            ${this._sheetOpen?b:M}
          </div>`:M}
      </ha-card>
    `}};At=zt,At.styles=wt,At.properties={hass:{attribute:!1},_config:{state:!0},_draft:{state:!0},_pending:{state:!0},_error:{state:!0},_fanIndex:{state:!0},_fanUntil:{state:!0},_sheetOpen:{state:!0},_size:{state:!0}},customElements.define(`hearth-thermostat-card`,zt),window.customCards=window.customCards??[],window.customCards.push({type:`hearth-thermostat-card`,name:`Hearth Thermostat`,description:`A thermostat with a draggable dial, modes, presets and a fan timer.`,preview:!0,documentationURL:Lt});export{zt as HearthThermostatCard};