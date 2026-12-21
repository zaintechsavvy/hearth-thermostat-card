var e=globalThis,t=e.ShadowRoot&&(e.ShadyCSS===void 0||e.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,n=Symbol(),r=/* @__PURE__ */ new WeakMap,i=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,n=this.t;if(t&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=r.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(n,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,n),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,n),s=(n,r)=>{if(t)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let t of r){let r=document.createElement(`style`),i=e.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=t.cssText,n.appendChild(r)}},c=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:f,getOwnPropertySymbols:p,getPrototypeOf:m}=Object,h=globalThis,ee=h.trustedTypes,g=ee?ee.emptyScript:``,te=h.reactiveElementPolyfillSupport,_=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?g:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},ne=(e,t)=>!l(e,t),re={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:ne};Symbol.metadata??=Symbol(`metadata`),h.litPropertyMetadata??=/* @__PURE__ */ new WeakMap;var y=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=re){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??re}static _$Ei(){if(this.hasOwnProperty(_(`elementProperties`)))return;let e=m(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(_(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_(`properties`))){let e=this.properties,t=[...f(e),...p(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=/* @__PURE__ */ new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=/* @__PURE__ */ new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=/* @__PURE__ */ new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=/* @__PURE__ */ new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?v:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?v:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??ne)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=/* @__PURE__ */ new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=/* @__PURE__ */ new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=/* @__PURE__ */ new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};y.elementStyles=[],y.shadowRootOptions={mode:`open`},y[_(`elementProperties`)]=/* @__PURE__ */ new Map,y[_(`finalized`)]=/* @__PURE__ */ new Map,te?.({ReactiveElement:y}),(h.reactiveElementVersions??=[]).push(`2.1.2`);var b=globalThis,x=e=>e,S=b.trustedTypes,C=S?S.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,w=`$lit$`,T=`lit$${Math.random().toFixed(9).slice(2)}$`,ie=`?`+T,ae=`<${ie}>`,E=document,D=()=>E.createComment(``),O=e=>e===null||typeof e!=`object`&&typeof e!=`function`,k=Array.isArray,oe=e=>k(e)||typeof e?.[Symbol.iterator]==`function`,se=`[ 	
\f\r]`,A=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ce=/-->/g,le=/>/g,j=RegExp(`>|${se}(?:([^\\s"'>=/]+)(${se}*=${se}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),ue=/'/g,de=/"/g,fe=/^(?:script|style|textarea|title)$/i,pe=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),M=pe(1),N=pe(2),P=Symbol.for(`lit-noChange`),F=Symbol.for(`lit-nothing`),me=/* @__PURE__ */ new WeakMap,I=E.createTreeWalker(E,129);function he(e,t){if(!k(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return C===void 0?t:C.createHTML(t)}var ge=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=A;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===A?c[1]===`!--`?o=ce:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=j):(fe.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=j):o=le:o===j?c[0]===`>`?(o=i??A,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?j:c[3]===`"`?de:ue):o===de||o===ue?o=j:o===ce||o===le?o=A:(o=j,i=void 0);let d=o===j&&e[t+1].startsWith(`/>`)?` `:``;a+=o===A?n+ae:l>=0?(r.push(s),n.slice(0,l)+w+n.slice(l)+T+d):n+T+(l===-2?t:d)}return[he(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},_e=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=ge(t,n);if(this.el=e.createElement(l,r),I.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=I.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(w)){let t=u[o++],n=i.getAttribute(e).split(T),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?be:r[1]===`?`?xe:r[1]===`@`?Se:R}),i.removeAttribute(e)}else e.startsWith(T)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(fe.test(i.tagName)){let e=i.textContent.split(T),t=e.length-1;if(t>0){i.textContent=S?S.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],D()),I.nextNode(),c.push({type:2,index:++a});i.append(e[t],D())}}}else if(i.nodeType===8){if(i.data===ie)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(T,e+1))!==-1;)c.push({type:7,index:a}),e+=T.length-1}}a++}}static createElement(e,t){let n=E.createElement(`template`);return n.innerHTML=e,n}};function L(e,t,n=e,r){if(t===P)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=O(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=L(e,i._$AS(e,t.values),i,r)),t}var ve=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??E).importNode(t,!0);I.currentNode=r;let i=I.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new ye(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new Ce(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=I.nextNode(),a++)}return I.currentNode=E,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},ye=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=F,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=L(this,e,t),O(e)?e===F||e==null||e===``?(this._$AH!==F&&this._$AR(),this._$AH=F):e!==this._$AH&&e!==P&&this._(e):e._$litType$===void 0?e.nodeType===void 0?oe(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==F&&O(this._$AH)?this._$AA.nextSibling.data=e:this.T(E.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=_e.createElement(he(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ve(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=me.get(e.strings);return t===void 0&&me.set(e.strings,t=new _e(e)),t}k(t){k(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(D()),this.O(D()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=x(e).nextSibling;x(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},R=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=F,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(/* @__PURE__ */ new String),this.strings=n):this._$AH=F}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=L(this,e,t,0),a=!O(e)||e!==this._$AH&&e!==P,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=L(this,r[n+o],t,o),s===P&&(s=this._$AH[o]),a||=!O(s)||s!==this._$AH[o],s===F?e=F:e!==F&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===F?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},be=class extends R{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===F?void 0:e}},xe=class extends R{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==F)}},Se=class extends R{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=L(this,e,t,0)??F)===P)return;let n=this._$AH,r=e===F&&n!==F||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==F&&(n===F||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Ce=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){L(this,e)}},we={M:w,P:T,A:ie,C:1,L:ge,R:ve,D:oe,V:L,I:ye,H:R,N:xe,U:Se,B:be,F:Ce},Te=b.litHtmlPolyfillSupport;Te?.(_e,ye),(b.litHtmlVersions??=[]).push(`3.3.3`);var Ee=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new ye(t.insertBefore(D(),e),e,void 0,n??{})}return i._$AI(e),i},De=globalThis,z=class extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ee(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return P}};z._$litElement$=!0,z.finalized=!0,De.litElementHydrateSupport?.({LitElement:z});var Oe=De.litElementPolyfillSupport;Oe?.({LitElement:z}),(De.litElementVersions??=[]).push(`4.2.2`);var ke={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ae=e=>(...t)=>({_$litDirective$:e,values:t}),je=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:Me}=we,Ne=e=>e,Pe=()=>document.createComment(``),B=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new Me(r.insertBefore(Pe(),i),r.insertBefore(Pe(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=Ne(e).nextSibling;Ne(r).insertBefore(e,i),e=t}}}return n},V=(e,t,n=e)=>(e._$AI(t,n),e),Fe={},Ie=(e,t=Fe)=>e._$AH=t,Le=e=>e._$AH,Re=e=>{e._$AR(),e._$AA.remove()},ze=(e,t,n)=>{let r=/* @__PURE__ */ new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},Be=Ae(class extends je{constructor(e){if(super(e),e.type!==ke.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=Le(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=V(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=V(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=V(i[d],a[m]),B(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=V(i[f],a[p]),B(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=ze(o,p,m),u=ze(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=B(e,i[d]);V(t,a[p]),c[p]=t}else c[p]=V(n,a[p]),B(e,i[d],n),i[t]=null;p++}else Re(i[f]),f--}else Re(i[d]),d++;for(;p<=m;){let t=B(e,c[m+1]);V(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&Re(e)}return this.ut=o,Ie(e,c),P}}),H=-135;function U(e,{min:t,max:n,step:r}){let i=Math.round((Math.min(n,Math.max(t,e))-t)/r),a=(String(r).split(`.`)[1]??``).length;return Number(Math.min(n,t+i*r).toFixed(a))}function W(e,{min:t,max:n}){return H+(n>t?(Math.min(n,Math.max(t,e))-t)/(n-t):0)*270}var Ve=(e,t)=>Math.atan2(e,-t)*180/Math.PI;function He(e,t,n){return e<-135||e>135?Math.abs(n-t.min)<=Math.abs(n-t.max)?t.min:t.max:U(t.min+(e-H)/270*(t.max-t.min),t)}function G(e,t,n,r){let i=r*Math.PI/180;return{x:e+n*Math.sin(i),y:t-n*Math.cos(i)}}function Ue(e,t,n,r,i){let a=G(e,t,n,r),o=G(e,t,n,Math.max(r,i)),s=+(i-r>180);return`M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${n} ${n} 0 ${s} 1 ${o.x.toFixed(2)} ${o.y.toFixed(2)}`}function We({min:e,max:t}){let n=t-e,r=[1,2,5,10].find(e=>n/e<=12)??10,i=[];for(let n=Math.ceil(e/r)*r;n<=t;n+=r)i.push(n);return i}var K=e=>typeof e==`number`&&Number.isFinite(e)?e:null,Ge=e=>typeof e==`string`?e:null,Ke=e=>Array.isArray(e)?e.filter(e=>typeof e==`string`):[];function qe(e,t,n){let{attributes:r}=e,i=t.config.unit_system.temperature.includes(`F`)?`F`:`C`,a=K(r.target_temp_step)??(i===`F`?1:.5),o=K(r.temperature),s=K(r.target_temp_low),c=K(r.target_temp_high);return{entityId:e.entity_id,name:n||Ge(r.friendly_name)||e.entity_id,available:e.state!==`unavailable`&&e.state!==`unknown`,unit:i,current:K(r.current_temperature),humidity:K(r.current_humidity),targets:o===null?s!==null&&c!==null?[s,c]:[]:[o],min:K(r.min_temp)??(i===`F`?45:7),max:K(r.max_temp)??(i===`F`?95:35),step:a,mode:e.state,modes:Ke(r.hvac_modes),action:Ge(r.hvac_action),preset:Ge(r.preset_mode),presets:Ke(r.preset_modes),fanMode:Ge(r.fan_mode),fanModes:Ke(r.fan_modes)}}var q=e=>Number.isInteger(e)?String(e):e.toFixed(1),J=e=>{let t=e.replaceAll(`_`,` `).trim();return t.charAt(0).toUpperCase()+t.slice(1)},Je=[`heat`,`cool`,`heat_cool`,`auto`,`dry`,`fan_only`];function Ye(e,t){switch(e){case`heat`:return`Heat`;case`cool`:return`Cool`;case`heat_cool`:return t.includes(`auto`)?`Heat/Cool`:`Auto`;case`auto`:return`Auto`;case`dry`:return`Dry`;case`fan_only`:return`Fan`;default:return J(e)}}function Xe(e,t){let n=e.mode===`off`||!e.available,[r,i=r]=t,a=e.mode===`heat`||e.mode===`heat_cool`||e.mode===`auto`,o=e.mode===`cool`||e.mode===`heat_cool`||e.mode===`auto`,s=e.action===null&&e.current!==null&&r!==void 0,c=!n&&(e.action===`heating`||e.action===`preheating`||s&&a&&r-e.current>.3),l=!n&&(e.action===`cooling`||s&&o&&e.current-i>.3);return{heating:c,cooling:l,off:n,tone:n?`off`:c?`warm`:l?`cool`:e.mode===`heat`?`warm`:e.mode===`cool`?`cool`:`neutral`,action:e.available?e.mode===`off`?`Off`:c?`Heating`:l?`Cooling`:e.mode===`dry`?`Drying`:e.mode===`fan_only`?`Fan only`:`Holding`:`Unavailable`}}function Ze(e,t){return{domain:`climate`,service:`set_temperature`,data:t.length===2?{entity_id:e,target_temp_low:t[0],target_temp_high:t[1]}:{entity_id:e,temperature:t[0]}}}var Qe=(e,t)=>({domain:`climate`,service:`set_hvac_mode`,data:{entity_id:e,hvac_mode:t}}),$e=(e,t)=>({domain:`climate`,service:`set_preset_mode`,data:{entity_id:e,preset_mode:t}}),et=(e,t)=>({domain:`climate`,service:`set_fan_mode`,data:{entity_id:e,fan_mode:t}}),tt=(e,t)=>t&&t!==`off`&&e.includes(t)?t:e.find(e=>e!==`off`)??`heat`,nt=(e,t)=>Qe(e.entityId,e.mode===`off`?tt(e.modes,t):`off`);function rt(e,t,n){let r={min:n.min,max:n.max,step:n.step},i=e.map(e=>U(e+t*n.step,r));return e.length===2&&Math.abs(i[1]-i[0]-(U(e[1],r)-U(e[0],r)))>1e-6?e:i}var it=(e,t)=>e.length===t.length&&e.every((e,n)=>Math.abs(e-t[n])<1e-6),at=[`compact`,`wide`,`large`,`wide_large`],ot=/* @__PURE__ */ new Map([[`arrows`,`wide`],[`dial`,`large`]]),st={compact:{grid:{columns:6,rows:3,min_columns:4,min_rows:3},cardSize:3},wide:{grid:{columns:12,rows:4,min_columns:6,min_rows:3},cardSize:4},large:{grid:{columns:12,rows:8,min_columns:6,min_rows:6},cardSize:8},wide_large:{grid:{columns:12,rows:5,min_columns:9,min_rows:5},cardSize:5}},ct=e=>typeof e==`string`?ot.get(e)??at.find(t=>t===e):void 0,lt=[`frosted`,`solid`],ut=[`show_modes`,`show_presets`,`show_fan`,`show_humidity`];function dt(e){if(!e||typeof e!=`object`)throw Error(`Invalid configuration`);if(typeof e.entity!=`string`||!/^climate\.[a-z0-9_]+$/.test(e.entity))throw Error(`Specify an entity from within the climate domain`);if(e.name!==void 0&&typeof e.name!=`string`)throw Error(`name must be text`);let t=ct(e.layout);if(e.layout!==void 0&&!t)throw Error(`layout must be one of: ${at.join(`, `)}`);if(e.surface!==void 0&&!lt.includes(e.surface))throw Error(`surface must be one of: ${lt.join(`, `)}`);for(let t of ut)if(e[t]!==void 0&&typeof e[t]!=`boolean`)throw Error(`${t} must be true or false`);return{...e,type:e.type??`custom:hearth-thermostat-card`,entity:e.entity,layout:t??`wide`,surface:e.surface??`frosted`,show_modes:e.show_modes??!0,show_presets:e.show_presets??!0,show_fan:e.show_fan??!0,show_humidity:e.show_humidity??!0}}var ft={history:N`<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>`,options:N`<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>`,power:N`<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>`,heat:N`<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>`,cool:N`<path d="m10 20-1.25-2.5L6 18"/><path d="M10 4 8.75 6.5 6 6"/><path d="m14 20 1.25-2.5L18 18"/><path d="m14 4 1.25 2.5L18 6"/><path d="m17 21-3-6h-4"/><path d="m17 3-3 6 1.5 3"/><path d="M2 12h6.5L10 9"/><path d="m20 10-1.5 2 1.5 2"/><path d="M22 12h-6.5L14 15"/><path d="m4 10 1.5 2L4 14"/><path d="m7 21 3-6-1.5-3"/><path d="m7 3 3 6h4"/>`,auto:N`<path d="M10 21v-1"/><path d="M10 4V3"/><path d="M10 9a3 3 0 0 0 0 6"/><path d="m14 20 1.25-2.5L18 18"/><path d="m14 4 1.25 2.5L18 6"/><path d="m17 21-3-6 1.5-3H22"/><path d="m17 3-3 6 1.5 3"/><path d="M2 12h1"/><path d="m20 10-1.5 2 1.5 2"/><path d="m3.64 18.36.7-.7"/><path d="m4.34 6.34-.7-.7"/>`,dry:N`<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>`,fan:N`<path d="M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z"/><path d="M12 12v.01"/>`,up:N`<path d="m18 15-6-6-6 6"/>`,down:N`<path d="m6 9 6 6 6-6"/>`,minus:N`<path d="M5 12h14"/>`,plus:N`<path d="M5 12h14"/><path d="M12 5v14"/>`,check:N`<path d="M20 6 9 17l-5-5"/>`},pt={heat:`heat`,cool:`cool`,heat_cool:`auto`,auto:`auto`,dry:`dry`,fan_only:`fan`,off:`power`},Y=(e,t=15,n=1.75)=>M`<svg class="icon" viewBox="0 0 24 24" width=${t} height=${t} fill="none" stroke="currentColor" stroke-width=${n} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ft[e]}</svg>`,mt=240,X=mt/2,ht=104,gt=80,_t=88,vt=.42,yt=8.5,bt=22,xt=40,St=class{constructor(e,t,n){this.host=e,this.onChange=t,this.onNudge=n,this.drag=null,this.shown=[],this.velocity=[],this.goal=[],this.frame=0,this.last=0,this.pending=null,this.moveFrame=0,this.motion=window.matchMedia(`(prefers-reduced-motion: reduce)`),this.tick=e=>{let t=Math.min(.05,(e-this.last)/1e3);this.last=e;let n=!1;for(let e=0;e<4;e++){let e=t/4;this.shown=this.shown.map((t,n)=>{let r=-420*(t-this.goal[n])-xt*this.velocity[n];return this.velocity[n]+=r*e,t+this.velocity[n]*e})}this.shown=this.shown.map((e,t)=>Math.abs(e-this.goal[t])>.05||Math.abs(this.velocity[t])>.5?(n=!0,e):(this.velocity[t]=0,this.goal[t])),this.host.requestUpdate(),this.frame=n?requestAnimationFrame(this.tick):0},e.addController(this)}hostDisconnected(){cancelAnimationFrame(this.frame),cancelAnimationFrame(this.moveFrame),this.frame=0,this.moveFrame=0}aim(e){if(this.goal=e,this.motion.matches||this.shown.length!==e.length)this.shown=[...e],this.velocity=e.map(()=>0);else if(this.drag){let{index:t,angle:n}=this.drag;this.shown=e.map((e,r)=>r===t?n:e),this.velocity=e.map(()=>0)}else this.shown.every((t,n)=>t===e[n])||(this.frame||=(this.last=performance.now(),requestAnimationFrame(this.tick)))}constrain(e,t,n){let r=[...e];return r[t]=e.length===2?t===0?Math.min(n,e[1]):Math.max(n,e[0]):n,r}at(e,t,n){let r=e-n.left-n.width/2,i=t-n.top-n.height/2;return{angle:Ve(r,i),distance:Math.hypot(r,i),radius:n.width/2}}follow(e,t,n,r){let i=e>=-135&&e<=135?e:W(t[n],r);if(t.length!==2)return i;let a=W(t[1-n],r);return n===0?Math.min(i,a):Math.max(i,a)}down(e,t){if(t.disabled||this.drag||!t.values.length||e.target.closest(`button`))return;let n=e.currentTarget.getBoundingClientRect(),{angle:r,distance:i,radius:a}=this.at(e.clientX,e.clientY,n);if(i<a*vt)return;let o=t.values.length===2?Math.abs(r-W(t.values[0],t.range))<=Math.abs(r-W(t.values[1],t.range))?0:1:0;e.currentTarget.setPointerCapture(e.pointerId);let s=this.constrain(t.values,o,He(r,t.range,t.values[o]));this.drag={pointer:e.pointerId,index:o,values:s,angle:this.follow(r,s,o,t.range)},this.host.requestUpdate(),this.onChange(s,!1)}move(e,t){this.drag?.pointer===e.pointerId&&(this.pending={x:e.clientX,y:e.clientY,box:e.currentTarget.getBoundingClientRect(),state:t},this.moveFrame||=requestAnimationFrame(()=>{this.moveFrame=0,this.apply()}))}apply(){let e=this.drag,t=this.pending;if(this.pending=null,!e||!t)return;let{range:n}=t.state,{angle:r}=this.at(t.x,t.y,t.box),i=this.constrain(e.values,e.index,He(r,n,e.values[e.index]));e.angle=this.follow(r,i,e.index,n),this.host.requestUpdate(),i[e.index]!==e.values[e.index]&&(e.values=i,navigator.vibrate?.(3),this.onChange(i,!1))}up(e){if(this.drag?.pointer!==e.pointerId)return;cancelAnimationFrame(this.moveFrame),this.moveFrame=0,this.apply();let{values:t}=this.drag;this.drag=null,this.host.requestUpdate(),this.onChange(t,!0)}key(e,t,n){if(t.disabled)return;let{min:r,max:i,step:a}=t.range,o={ArrowUp:a,ArrowRight:a,ArrowDown:-a,ArrowLeft:-a,PageUp:a*5,PageDown:-a*5},s=t.values[n],c=e.key===`Home`?r:e.key===`End`?i:e.key in o?U(s+o[e.key],t.range):null;c!==null&&(e.preventDefault(),this.onChange(this.constrain(t.values,n,c),!0))}render(e,t){let{values:n,range:r,tone:i,current:a,disabled:o,format:s}=e;this.aim(n.map(e=>W(e,r)));let c=this.shown,l=i===`cool`?n[n.length-1]:n[0],u=a===null||!e.active||l===void 0?null:[Math.min(a,l),Math.max(a,l)],d=a===null||a<r.min||a>r.max?null:G(X,X,ht,W(a,r)),[f,p]=c.length===2?c:[H,c[0]],m=n.length===2?[`low`,`high`]:[null],h=t=>n.length===2?`${e.name} ${t?`cool to`:`heat to`}`:`${e.name} target temperature`;return M`
      <div class="dial" data-tone=${i} ?data-range=${n.length===2} ?data-dragging=${this.drag!==null} ?data-disabled=${o}
        @pointerdown=${t=>this.down(t,e)}
        @pointermove=${t=>this.move(t,e)}
        @pointerup=${e=>this.up(e)}
        @pointercancel=${e=>this.up(e)}>
        <svg class="face" viewBox="0 0 ${mt} ${mt}">
          <g class="ticks" aria-hidden="true">
            ${We(r).map(e=>{let t=W(e,r),n=G(X,X,gt,t),i=G(X,X,_t,t);return N`<line x1=${n.x} y1=${n.y} x2=${i.x} y2=${i.y} ?data-lit=${u!==null&&e>=u[0]&&e<=u[1]} />`})}
          </g>
          <path class="track" aria-hidden="true" d=${Ue(X,X,ht,H,H+270)} />
          ${i!==`off`&&c.length?N`<path class="fill" aria-hidden="true" d=${Ue(X,X,ht,f,Math.max(f+.01,p))} />`:F}
          ${d?N`<circle class="current" aria-hidden="true" cx=${d.x} cy=${d.y} r="4" />`:F}
          ${c.map((t,i)=>{let a=G(X,X,ht,t);return N`<g class="handle" data-end=${m[i]??F} transform="translate(${a.x.toFixed(2)} ${a.y.toFixed(2)})"
              role="slider" tabindex=${o?-1:0} aria-label=${h(i)}
              aria-valuemin=${r.min} aria-valuemax=${r.max} aria-valuenow=${n[i]}
              aria-valuetext=${`${s(n[i])}°${e.unit}`} aria-disabled=${o?`true`:F}
              @keydown=${t=>this.key(t,e,i)}>
              <circle class="hit" r=${bt} />
              <circle class="knob" r=${yt} />
            </g>`})}
        </svg>
        <div class="centre">${t}</div>
        <div class="buttons">
          <button type="button" tabindex="-1" class="chev" ?disabled=${o||!n.length||n[0]<=r.min}
            @click=${()=>this.onNudge(-1)} aria-label="Lower temperature">${Y(`down`,26)}</button>
          <button type="button" tabindex="-1" class="chev" ?disabled=${o||!n.length||n[n.length-1]>=r.max}
            @click=${()=>this.onNudge(1)} aria-label="Raise temperature">${Y(`up`,26)}</button>
        </div>
      </div>
    `}},Ct=[10,30,60,120,240,480,720],Z=[0,...Ct,null],wt=Z.length-1,Tt=Z.map((e,t)=>t),Et=e=>{let t=Z[e];return t===0?`Off`:t==null?`Until I turn it off`:jt(t)},Dt=e=>{let t=Z[e];return t===0?`Off`:t==null?`∞`:jt(t).replace(` min`,`m`).replace(` h`,`h`)},Ot=`hearth_fan_timer`,kt=`hearth-thermostat-card-fan-timers`,At=e=>`sensor.${e.split(`.`)[1]}_fan_timer_timeout`;function jt(e){let t=Math.floor(e/60),n=Math.round(e%60);return t?n?`${t} h ${n} min`:`${t} h`:`${n} min`}function Mt(e,t=Date.now()){let n=e?Date.parse(e)-t:NaN;return n>0?Math.max(1,Math.round(n/6e4)):null}var Nt=e=>e.find(e=>e===`auto`)??e.find(e=>e===`off`)??null,Pt=e=>e.includes(`on`)&&Nt(e)!==null,Ft=e=>1+Ct.reduce((t,n,r)=>Math.abs(n-e)<Math.abs(Ct[t]-e)?r:t,0),It=(e,t)=>e===`on`?t===null?wt:Ft(t):0;function Lt(e,t,n){let r={entity_id:e};return[{wait_for_trigger:[{trigger:`event`,event_type:Ot,event_data:r},{trigger:`state`,entity_id:e,attribute:`fan_mode`,from:`on`}],timeout:{minutes:t},continue_on_timeout:!0},{condition:`template`,value_template:`{{ wait.trigger is none }}`},{action:`climate.set_fan_mode`,target:r,data:{fan_mode:n}}]}var Rt={"24h":864e5,"7d":6048e5},zt=(e,t,n)=>({type:`history/history_during_period`,start_time:new Date(n-Rt[t]).toISOString(),end_time:new Date(n).toISOString(),entity_ids:[e],minimal_response:!1,no_attributes:!1,significant_changes_only:!1}),Bt=(e,t,n)=>`history/period/${new Date(n-Rt[t]).toISOString()}?${new URLSearchParams({filter_entity_id:e,end_time:new Date(n).toISOString(),significant_changes_only:`0`})}`,Vt=e=>typeof e==`number`&&Number.isFinite(e)?e:null;function Ht(e){return e.filter((t,n)=>n===0||n===e.length-1||t.v!==e[n-1].v||t.v!==e[n+1].v)}function Ut(e,t,n){let r=[],i=[],a=[],o=[],s={};for(let n of e??[]){let e=n.s??n.state;s=n.a??n.attributes??s;let c=n.lu??n.lc,l=Math.max(t,c===void 0?Date.parse(n.last_updated??n.last_changed??``):c*1e3);if(!Number.isFinite(l)||!e)continue;let u=e===`off`||e===`unavailable`||e===`unknown`,d=Vt(s.current_temperature);(d!==null||r.length)&&r.push({t:l,v:e===`unavailable`?null:d}),i.push({t:l,v:u?null:Vt(s.temperature)}),a.push({t:l,v:u?null:Vt(s.target_temp_low)}),o.push({t:l,v:u?null:Vt(s.target_temp_high)})}let c=e=>{let t=e[e.length-1];return t?Ht(t.t<n?[...e,{t:n,v:t.v}]:e):[]},l=e=>e.some(e=>e.v!==null),u=l(i)?[c(i)]:l(a)&&l(o)?[c(a),c(o)]:[];return{start:Math.min(r[0]?.t??t,n),end:n,current:c(r),targets:u}}function Wt(e){let t=e.filter(e=>e.v!==null);if(!t.length)return null;let n=0,r=0;for(let t=0;t<e.length-1;t++){let{t:i,v:a}=e[t],o=e[t+1].t-i;a===null||o<=0||(n+=a*o,r+=o)}let i=t.reduce((e,t)=>e+t.v,0)/t.length;return{low:Math.min(...t.map(e=>e.v)),high:Math.max(...t.map(e=>e.v)),average:r>0?n/r:i}}function Gt(e,t){let n=null;for(let r of e){if(r.t>t)break;n=r.v}return n}var Q={width:340,height:168,left:30,right:6,top:22,bottom:22},Kt=[.5,1,2,5,10,20];function qt(e){let t=Math.min(...e),n=Math.max(...e);if(n-t<2){let e=(t+n)/2;t=e-1,n=e+1}let r=Kt.find(e=>Math.ceil(n/e)-Math.floor(t/e)<=4)??50,i=Math.floor(t/r)*r,a=Math.ceil(n/r)*r,o=[];for(let e=i;e<=a+1e-9;e+=r)o.push(Number(e.toFixed(2)));return{low:i,high:a,ticks:o}}function Jt(e,t){let n=(t-e)/36e5,r=n<=4?1:n<=12?3:n<=36?6:0,i=[],a=new Date(e);for(a.setMinutes(0,0,0),r||a.setHours(0);a.getTime()<t;)a.getTime()>e&&(!r||a.getHours()%r===0)&&i.push(a.getTime()),r?a.setHours(a.getHours()+1):a.setDate(a.getDate()+1);return{ticks:i,daily:!r}}function Yt(e,t){return Q.left+(e-t.start)/Math.max(1,t.end-t.start)*(Q.width-Q.left-Q.right)}function Xt(e,t){let n=(e*Q.width-Q.left)/(Q.width-Q.left-Q.right);return t.start+Math.min(1,Math.max(0,n))*(t.end-t.start)}function Zt(e,t,n){let r=``,i=!1;for(let{t:a,v:o}of e)o===null?i=!1:(r+=`${i?`L`:`M`}${t(a).toFixed(1)} ${n(o).toFixed(1)}`,i=!0);return r}function Qt(e,t,n){let r=``,i=null;for(let{t:a,v:o}of e)i!==null&&(r+=`H${t(a).toFixed(1)}`),o!==null&&(r+=i===null?`M${t(a).toFixed(1)} ${n(o).toFixed(1)}`:`V${n(o).toFixed(1)}`),i=o;return r}function $t(e,{format:t,hover:n}){let{low:r,high:i,ticks:a}=qt([e.current,...e.targets].flat().map(e=>e.v).filter(e=>e!==null)),o=t=>Yt(t,e),s=e=>Q.top+(i-e)/Math.max(1e-6,i-r)*(Q.height-Q.top-Q.bottom),c=Zt(e.current,o,s),l=e.current.filter(e=>e.v!==null),u=c&&l.length>1?`${c}L${o(l[l.length-1].t).toFixed(1)} ${s(r).toFixed(1)}L${o(l[0].t).toFixed(1)} ${s(r).toFixed(1)}Z`:``,d=Jt(e.start,e.end),f=new Intl.DateTimeFormat(void 0,d.daily?{weekday:`short`}:{hour:`numeric`}),p=n===null?null:Gt(e.current,n);return N`
    <defs>
      <linearGradient id="hearth-area" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="currentColor" stop-opacity=".18" />
        <stop offset="1" stop-color="currentColor" stop-opacity="0" />
      </linearGradient>
    </defs>
    <g class="grid">
      ${a.map(e=>N`
        <line x1=${Q.left} x2=${Q.width-Q.right} y1=${s(e)} y2=${s(e)} />
        <text x=${Q.left-6} y=${s(e)} text-anchor="end" dominant-baseline="middle">${t(e)}°</text>`)}
      ${d.ticks.map(e=>N`
        <text x=${o(e)} y=${Q.height-6} text-anchor="middle">${f.format(e)}</text>`)}
    </g>
    ${e.targets.map(e=>N`<path class="target-line" d=${Qt(e,o,s)} />`)}
    ${u?N`<path class="area" d=${u} />`:F}
    <path class="room-line" d=${c} />
    ${n===null?F:N`
      <line class="crosshair" x1=${o(n)} x2=${o(n)} y1=${Q.top} y2=${Q.height-Q.bottom} />
      ${p===null?F:N`<circle class="hover-dot" cx=${o(n)} cy=${s(p)} r="3.5" />`}`}
  `}var en=(e,t)=>t>1?e/(t-1)*100:0,tn=class{constructor(e,t,n){this.host=e,this.onInput=t,this.onCommit=n,this.drag=null,e.addController(this)}hostDisconnected(){this.drag=null}indexAt(e,t){let n=e.currentTarget.querySelector(`.rail`).getBoundingClientRect(),r=n.width?(e.clientX-n.left)/n.width:0;return Math.round(Math.min(1,Math.max(0,r))*(t-1))}step(e){this.drag&&this.drag.index!==e&&(this.drag.index=e,navigator.vibrate?.(4),this.onInput(e))}down(e,t){t.disabled||this.drag||e.button>0||(e.currentTarget.setPointerCapture(e.pointerId),this.drag={pointer:e.pointerId,index:t.index},this.host.requestUpdate(),this.step(this.indexAt(e,t.count)))}move(e,t){this.drag?.pointer===e.pointerId&&this.step(this.indexAt(e,t.count))}up(e){if(this.drag?.pointer!==e.pointerId)return;let{index:t}=this.drag;this.drag=null,this.host.requestUpdate(),this.onCommit(t)}key(e,t){if(t.disabled)return;let n=t.count-1,r={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:3,PageDown:-3},i=e.key===`Home`?0:e.key===`End`?n:e.key in r?Math.min(n,Math.max(0,t.index+r[e.key])):null;i!==null&&(e.preventDefault(),i!==t.index&&(this.onInput(i),this.onCommit(i)))}render(e){let{count:t,index:n,disabled:r}=e;return M`
      <div class="stops" role="slider" tabindex=${r?-1:0} aria-label=${e.label} aria-valuemin="0" aria-valuemax=${t-1}
        aria-valuenow=${n} aria-valuetext=${e.valueText(n)} aria-disabled=${r?`true`:F}
        ?data-dragging=${this.drag!==null} style="--at: ${en(n,t)}%"
        @pointerdown=${t=>this.down(t,e)}
        @pointermove=${t=>this.move(t,e)}
        @pointerup=${e=>this.up(e)}
        @pointercancel=${e=>this.up(e)}
        @keydown=${t=>this.key(t,e)}>
        <span class="rail" aria-hidden="true">
          <span class="filled"></span>
          ${Array.from({length:t},(e,r)=>r===0||r===t-1?F:M`<span class="dot" style="left: ${en(r,t)}%" ?data-filled=${r<n}></span>`)}
          <span class="thumb"></span>
        </span>
      </div>
      <div class="stop-marks" aria-hidden="true">
        ${e.marks.map(r=>M`<span style="left: ${en(r,t)}%" ?data-on=${r===n}>${e.markText(r)}</span>`)}
      </div>
    `}},nn=o`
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
    --hearth-rim: oklch(100% 0 0 / .6);
    --hearth-ease: cubic-bezier(.2, 0, 0, 1);
    --hearth-fast: 160ms;
    --hearth-standard: 280ms;
    display: block;
    height: 100%;
  }

  :host([dark]) {
    --hearth-track: oklch(100% 0 0 / .1);
    --hearth-tick: oklch(100% 0 0 / .16);
    --hearth-rim: oklch(100% 0 0 / .1);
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
    --hearth-tone: var(--hearth-fg);
  }

  /* Frosted: the theme's own card colour, thinned so the dashboard shows through blurred, with a highlight along the top edge. */
  ha-card[data-surface="frosted"] {
    background: linear-gradient(180deg, color-mix(in srgb, var(--hearth-bg) 78%, transparent), color-mix(in srgb, var(--hearth-bg) 66%, transparent));
    -webkit-backdrop-filter: var(--ha-card-backdrop-filter, blur(24px) saturate(160%));
    backdrop-filter: var(--ha-card-backdrop-filter, blur(24px) saturate(160%));
  }

  ha-card[data-surface="frosted"]::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    box-shadow: inset 0 1px 0 var(--hearth-rim);
    pointer-events: none;
  }

  ha-card[data-tone="warm"] { --hearth-tone: var(--hearth-warm); }
  ha-card[data-tone="cool"] { --hearth-tone: var(--hearth-cool); }

  .warning {
    color: var(--hearth-fg-2);
    font-size: 14px;
  }

  /* Warm light from the top while heating, cool from the bottom while cooling, and a faint wash of either while a heat or cool mode holds; the flashes pulse once on a change. */
  .glow {
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    opacity: 0;
    transition: opacity 900ms var(--hearth-ease);
  }

  .glow.rest[data-on] { opacity: .42; }
  .glow.rest[data-hint] { opacity: .16; }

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
  :host([dark]) .glow.rest[data-hint] { opacity: .12; }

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
    letter-spacing: -.03em;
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
    transition: transform 450ms var(--hearth-ease);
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
    flex-wrap: wrap;
    justify-content: flex-start;
    gap: 4px;
    min-width: 0;
    flex: none;
  }

  ha-card[data-layout="large"] .modes { justify-content: center; }

  .mode {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    flex: none;
    min-width: 0;
    height: 34px;
    padding: 0 12px;
    border-radius: 999px;
    background: var(--hearth-quiet);
    color: var(--hearth-fg-2);
    font-size: 14px;
    font-weight: 500;
    white-space: nowrap;
    transition: background-color var(--hearth-fast) var(--hearth-ease), color var(--hearth-fast) var(--hearth-ease), transform var(--hearth-fast) var(--hearth-ease);
  }

  .modes[data-icons] .mode { padding: 0; width: 42px; }
  .modes[data-icons] .mode span { display: none; }

  .mode[aria-checked="true"] { background: var(--hearth-fg); color: var(--hearth-bg); }
  .mode[data-mode="heat"][aria-checked="true"] { background: var(--hearth-warm); color: var(--hearth-on-tone); }
  .mode[data-mode="cool"][aria-checked="true"] { background: var(--hearth-cool); color: var(--hearth-on-tone); }
  ha-card[data-off] .mode[aria-checked="true"] { background: var(--hearth-quiet); color: var(--hearth-fg-2); }

  @media (hover: hover) {
    .mode:hover:not([aria-checked="true"]) { background: var(--hearth-quiet-hover); color: var(--hearth-fg); }
  }

  .mode:active, .step:active:not(:disabled), .icon-button:active { transform: scale(.94); }
  .step:active:not(:disabled) { transform: scale(.9); }

  /* Arrows: the reading on the left, where its first digit always starts, and the arrows stacked to its right. */
  .arrows {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: "readout up" "readout down";
    align-items: center;
    align-content: center;
    gap: 0 12px;
    padding: 4px 0;
  }

  .arrows .readout { grid-area: readout; display: grid; justify-items: start; gap: 2px; min-width: 0; max-width: 100%; }
  .arrows .reading { justify-content: flex-start; font-size: clamp(40px, 15cqi, 64px); }
  .arrows .status { text-align: start; }
  .arrows .step[data-dir="up"] { grid-area: up; align-self: end; }
  .arrows .step[data-dir="down"] { grid-area: down; align-self: start; }

  .step {
    display: grid;
    place-items: center;
    width: 56px;
    height: 44px;
    margin-right: -8px;
    border-radius: 999px;
    color: var(--hearth-fg);
    transition: background-color var(--hearth-fast) var(--hearth-ease), opacity var(--hearth-fast) var(--hearth-ease), transform var(--hearth-fast) var(--hearth-ease);
  }

  @media (hover: hover) {
    .step:hover:not(:disabled) { background: var(--hearth-quiet-hover); }
  }

  .step:disabled, .chev:disabled { opacity: .3; cursor: default; }

  @container card (min-width: 380px) {
    .arrows .status { font-size: 15px; }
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

  /* Wide large: the dial as large as the height allows, and the modes stacked beside it, sharing the widest one's width. */
  ha-card[data-layout="wide_large"] { padding-bottom: clamp(8px, 3cqi, 14px); }

  ha-card[data-layout="wide_large"] .dial-body {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    justify-items: center;
    container-type: size;
    height: min(52cqi, 240px);
  }

  ha-card[data-layout="wide_large"] .dial-area { width: min(100cqh, 62cqw); height: min(100cqh, 62cqw); max-height: none; aspect-ratio: auto; }
  ha-card[data-layout="wide_large"] .dial-body > .error { grid-column: 1 / -1; }

  ha-card[data-layout="wide_large"] .modes {
    flex-direction: column;
    flex-wrap: nowrap;
    gap: clamp(4px, 2.5cqh, 8px);
  }

  ha-card[data-layout="wide_large"] .mode { justify-content: flex-start; height: clamp(30px, 13cqh, 40px); padding: 0 16px 0 14px; }

  .side {
    display: grid;
    justify-items: start;
    gap: 4px;
    min-width: 0;
  }

  .side .caption { color: var(--hearth-fg-2); font-size: 14px; }
  .side .indoor { display: flex; align-items: flex-start; font-size: clamp(36px, 14cqi, 72px); letter-spacing: -.03em; line-height: 1; font-variant-numeric: tabular-nums; }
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

  .track, .fill { fill: none; stroke-width: 10; stroke-linecap: round; }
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

  .handle { outline: none; cursor: grab; }
  .hit { fill: transparent; }

  .knob {
    fill: oklch(99% 0 0);
    stroke: var(--dial-tone);
    stroke-width: 2.5;
    filter: drop-shadow(0 1px 2px oklch(0% 0 0 / .3));
    transform-box: fill-box;
    transform-origin: center;
    transition: transform 220ms var(--hearth-ease), stroke var(--hearth-standard) var(--hearth-ease), fill var(--hearth-standard) var(--hearth-ease);
  }

  .dial:not([data-tone="off"]) .handle[data-end="low"] .knob { stroke: var(--hearth-warm); }
  .dial:not([data-tone="off"]) .handle[data-end="high"] .knob { stroke: var(--hearth-cool); }
  .dial[data-dragging] .knob { transform: scale(1.3); }
  .handle:focus-visible .knob { stroke: var(--hearth-fg); stroke-width: 3.5; }
  .dial[data-disabled] .knob { fill: oklch(92% 0 0); }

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

  /* The degree hangs off the digits, so the digits themselves sit on the dial's centre line. */
  .centre .reading { position: relative; font-size: 26cqi; }
  .centre .reading[data-range] { font-size: 13cqi; }
  .centre .reading .degree { position: absolute; left: 100%; top: 0; margin: .12em 0 0 .02em; }
  .centre .action { color: var(--hearth-fg-2); font-size: clamp(11px, 5.6cqi, 15px); font-weight: 500; white-space: nowrap; }
  .centre .indoor-line { color: var(--hearth-fg-2); font-size: clamp(11px, 5.4cqi, 15px); font-variant-numeric: tabular-nums; white-space: nowrap; }
  .centre .fan-note { font-size: clamp(10px, 5cqi, 13px); }

  /* Chevrons sit in the gap at the bottom of the arc, for a tap instead of a drag. */
  .buttons {
    position: absolute;
    left: 50%;
    bottom: 5%;
    display: flex;
    gap: 6cqi;
    transform: translateX(-50%);
  }

  .chev {
    display: grid;
    place-items: center;
    width: clamp(40px, 17cqi, 48px);
    aspect-ratio: 1;
    border-radius: 50%;
    color: var(--hearth-fg-2);
    transition: color var(--hearth-fast) var(--hearth-ease), background-color var(--hearth-fast) var(--hearth-ease), transform var(--hearth-fast) var(--hearth-ease), opacity var(--hearth-fast) var(--hearth-ease);
  }

  @media (hover: hover) {
    .chev:hover:not(:disabled) { color: var(--hearth-fg); background: var(--hearth-quiet); }
  }

  .chev:active:not(:disabled) { color: var(--hearth-fg); transform: scale(.88); }

  /* Presets and fan, in a sheet from the header; it sits in the top layer, so the card's rounded clip never cuts it. */
  .sheet, .history {
    position: fixed;
    inset: auto;
    margin: 0;
    box-sizing: border-box;
    width: min(340px, calc(100vw - 16px));
    max-height: calc(100dvh - 16px);
    overflow: auto;
    overscroll-behavior: contain;
    padding: 16px;
    border: 0;
    border-radius: min(var(--ha-card-border-radius, 24px), 24px);
    background: var(--hearth-bg);
    color: var(--hearth-fg);
    box-shadow: 0 12px 40px oklch(0% 0 0 / .18), 0 0 0 1px var(--divider-color, oklch(50% 0 0 / .12));
    font-family: var(--ha-font-family-body, inherit);
  }

  .sheet:popover-open { display: grid; gap: 16px; }
  .history { width: min(400px, calc(100vw - 16px)); }
  .history:popover-open { display: grid; gap: 12px; }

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

  .fan { display: grid; gap: 14px; }

  .spin {
    display: inline-block;
    flex: none;
    width: 12px;
    height: 12px;
    box-sizing: border-box;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: spin .7s linear infinite;
  }

  .mode .spin { width: 16px; height: 16px; }

  @keyframes spin { to { transform: rotate(1turn); } }

  .run { display: grid; gap: 2px; }
  .run-value { display: grid; gap: 2px; margin-bottom: 4px; }
  .run-value output { display: flex; align-items: center; gap: 8px; font-size: 24px; font-weight: 500; letter-spacing: -.01em; line-height: 1.2; font-variant-numeric: tabular-nums; }
  .run-value output .spin { width: 16px; height: 16px; }
  .run .label { margin-bottom: 2px; }
  .run-value span { color: var(--hearth-fg-2); font-size: 13px; font-variant-numeric: tabular-nums; }

  /* The timer slider: a 44px hit area round a 10px track that fills in the card's tone. */
  .stops {
    position: relative;
    height: 44px;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
    cursor: pointer;
    outline: none;
    --thumb: 26px;
  }

  .stops[aria-disabled] { cursor: default; opacity: .5; }

  .rail {
    position: absolute;
    top: 50%;
    left: calc(var(--thumb) / 2);
    right: calc(var(--thumb) / 2);
    height: 10px;
    margin-top: -5px;
  }

  .rail::before, .filled {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 5px;
  }

  .rail::before { left: calc(var(--thumb) / -2); right: calc(var(--thumb) / -2); background: var(--hearth-track); }

  .filled {
    left: calc(var(--thumb) / -2);
    width: calc(var(--at) + var(--thumb) / 2);
    background: var(--hearth-tone);
    transition: width 140ms var(--hearth-ease), background-color var(--hearth-standard) var(--hearth-ease);
  }

  .dot {
    position: absolute;
    top: 50%;
    width: 4px;
    height: 4px;
    margin: -2px 0 0 -2px;
    border-radius: 50%;
    background: var(--hearth-fg-2);
    opacity: .45;
    transition: background-color 140ms var(--hearth-ease), opacity 140ms var(--hearth-ease);
  }

  .dot[data-filled] { background: var(--hearth-bg); opacity: .7; }

  .thumb {
    position: absolute;
    top: 50%;
    left: var(--at);
    width: var(--thumb);
    height: var(--thumb);
    margin: calc(var(--thumb) / -2) 0 0 calc(var(--thumb) / -2);
    border-radius: 50%;
    background: oklch(99% 0 0);
    box-shadow: 0 1px 2px oklch(0% 0 0 / .2), 0 3px 10px oklch(0% 0 0 / .16), 0 0 0 .5px oklch(0% 0 0 / .08);
    transition: left 140ms var(--hearth-ease), transform 180ms var(--hearth-ease);
  }

  .stops[data-dragging] .thumb { transform: scale(1.12); }
  .stops:focus-visible .thumb { box-shadow: 0 0 0 3px var(--hearth-bg), 0 0 0 5px var(--hearth-fg); }

  .stop-marks { position: relative; height: 16px; margin: -4px 13px 0; color: var(--hearth-fg-2); font-size: 11px; font-variant-numeric: tabular-nums; }
  .stop-marks span { position: absolute; transform: translateX(-50%); transition: color var(--hearth-fast) var(--hearth-ease); }
  .stop-marks span:first-child { transform: none; margin-left: -6px; }
  .stop-marks span:last-child { transform: none; right: -6px; left: auto !important; }
  .stop-marks span[data-on] { color: var(--hearth-fg); }

  /* History */
  .history-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .history-head h3 { margin: 0; font-size: 16px; font-weight: 500; }

  .segmented { display: inline-flex; padding: 2px; border-radius: 999px; background: var(--hearth-quiet); }

  .segmented button {
    min-height: 28px;
    padding: 0 12px;
    border-radius: 999px;
    color: var(--hearth-fg-2);
    font-size: 13px;
    font-weight: 500;
    transition: background-color var(--hearth-fast) var(--hearth-ease), color var(--hearth-fast) var(--hearth-ease);
  }

  .segmented button[aria-checked="true"] { background: var(--hearth-bg); color: var(--hearth-fg); box-shadow: 0 1px 3px oklch(0% 0 0 / .14); }

  .stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin: 0; }
  .stats div { display: grid; gap: 2px; }
  .stats dt { color: var(--hearth-fg-2); font-size: 12px; }
  .stats dd { margin: 0; font-size: 18px; font-weight: 500; font-variant-numeric: tabular-nums; }

  .scrub { position: absolute; top: 0; left: 0; right: 0; margin: 0; color: var(--hearth-fg); font-size: 12px; font-weight: 500; text-align: center; font-variant-numeric: tabular-nums; pointer-events: none; }

  .chart { position: relative; aspect-ratio: 340 / 168; color: var(--hearth-tone); transition: opacity var(--hearth-standard) var(--hearth-ease); }
  .chart[data-loading] svg { opacity: .5; }
  .chart svg { display: block; width: 100%; height: 100%; overflow: visible; touch-action: pan-y; transition: opacity var(--hearth-standard) var(--hearth-ease); }
  .chart .grid line { stroke: var(--hearth-track); stroke-width: 1; }
  .chart .grid text { fill: var(--hearth-fg-2); font-size: 10px; font-variant-numeric: tabular-nums; }
  .chart .room-line { fill: none; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
  .chart .area { fill: url(#hearth-area); stroke: none; }
  .chart .target-line { fill: none; stroke: var(--hearth-fg-2); stroke-width: 1.5; stroke-dasharray: 4 3; opacity: .8; }
  .chart .crosshair { stroke: var(--hearth-fg-2); stroke-width: 1; opacity: .5; }
  .chart .hover-dot { fill: currentColor; stroke: var(--hearth-bg); stroke-width: 2; }

  .chart-note {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 0 24px;
    color: var(--hearth-fg-2);
    font-size: 13px;
    text-align: center;
  }

  .chart-note p { display: flex; align-items: center; gap: 8px; margin: 0; }
  .chart-note small { max-width: 100%; font-size: 11px; opacity: .8; overflow-wrap: anywhere; }

  .history-foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .legend { display: inline-flex; align-items: center; gap: 6px; color: var(--hearth-fg-2); font-size: 12px; }
  .key { display: inline-block; width: 14px; height: 0; border-top: 2px solid var(--hearth-tone); }
  .key.target { margin-left: 8px; border-top: 1.5px dashed var(--hearth-fg-2); }
  .link { color: var(--primary-color, var(--hearth-fg)); font-size: 13px; font-weight: 500; }

  @media (hover: hover) {
    .link:hover { text-decoration: underline; }
    .segmented button:hover:not([aria-checked="true"]) { color: var(--hearth-fg); }
  }

  .note { color: var(--hearth-fg-2); font-size: 12px; line-height: 1.45; }

  /* Compact: the target leads with power in its corner, the name and state under it, and minus and plus along the bottom. */
  ha-card[data-layout="compact"] { gap: 4px; padding: 10px; }

  .compact-top, .compact-text { min-width: 0; padding-inline: clamp(4px, 4cqi, 10px); }

  .compact-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 4px;
    padding-top: clamp(4px, 4cqi, 10px);
  }

  .compact-top .reading { justify-content: flex-start; font-size: clamp(36px, 24cqi, 60px); }
  .compact-top .reading[data-range] { font-size: clamp(24px, 14cqi, 40px); }
  .compact-top .power { margin: -4px -6px 0 0; }
  .compact-text { display: grid; margin-top: auto; }
  ha-card[data-layout="compact"] .status { min-height: 0; text-align: start; font-size: clamp(11px, 6.5cqi, 14px); }
  ha-card[data-layout="compact"] .error { white-space: nowrap; }

  .adjust-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; height: clamp(34px, 20cqi, 44px); flex: none; margin-top: 4px; }

  .adjust {
    display: grid;
    place-items: center;
    border: 1px solid oklch(0% 0 0 / .06);
    border-radius: max(8px, calc(var(--ha-card-border-radius, 28px) - 10px));
    background: oklch(100% 0 0 / .46);
    box-shadow: inset 0 1px 0 oklch(100% 0 0 / .5);
    color: var(--hearth-fg);
    transition: background-color var(--hearth-fast) var(--hearth-ease), opacity var(--hearth-fast) var(--hearth-ease), transform var(--hearth-fast) var(--hearth-ease);
  }

  :host([dark]) .adjust { border-color: oklch(100% 0 0 / .09); background: oklch(100% 0 0 / .1); box-shadow: inset 0 1px 0 oklch(100% 0 0 / .08); }
  .adjust:disabled { opacity: .4; cursor: default; }
  .adjust:active:not(:disabled) { transform: scale(.96); }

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
    *, .glow, .strip, .fill, .knob, .ticks line, .chip, .check, .thumb, .filled { transition: none !important; }
    .shimmer[data-active] { animation: none; }
    .spin { animation-duration: 2s; }
    .dial[data-dragging] .knob, .stops[data-dragging] .thumb, .mode:active, .step:active, .icon-button:active, .chev:active, .adjust:active { transform: none; }
  }
`,rn,an=[{name:`entity`,required:!0,selector:{entity:{filter:{domain:`climate`}}}},{name:`name`,selector:{text:{}}},{name:`layout`,selector:{select:{mode:`dropdown`,options:[{value:`compact`,label:`Compact: plus and minus`},{value:`wide`,label:`Wide: arrows beside the target`},{value:`large`,label:`Large: dial over the modes`},{value:`wide_large`,label:`Wide large: dial beside the modes`}]}}},{name:`surface`,selector:{select:{mode:`dropdown`,options:[{value:`frosted`,label:`Frosted`},{value:`solid`,label:`Solid`}]}}},{type:`grid`,name:``,schema:[{name:`show_modes`,selector:{boolean:{}}},{name:`show_presets`,selector:{boolean:{}}},{name:`show_fan`,selector:{boolean:{}}},{name:`show_humidity`,selector:{boolean:{}}}]}],on={entity:`Thermostat`,name:`Name`,layout:`Layout`,surface:`Surface`,show_modes:`Show modes`,show_presets:`Show comfort presets`,show_fan:`Show fan`,show_humidity:`Show humidity`},sn={layout:`wide`,surface:`frosted`,show_modes:!0,show_presets:!0,show_fan:!0,show_humidity:!0},cn=class extends z{setConfig(e){this._config=e}render(){return!this.hass||!this._config?F:M`<ha-form .hass=${this.hass} .data=${{...sn,...this._config,layout:ct(this._config.layout)??this._config.layout??sn.layout}} .schema=${an}
      .computeLabel=${e=>on[e.name]??e.name}
      @value-changed=${this.changed}></ha-form>`}changed(e){e.stopPropagation();let t=e.detail.value,n=Object.fromEntries(Object.entries({...this._config,...t}).filter(([e,t])=>t!==``&&t!==void 0&&sn[e]!==t));this._config=n,this.dispatchEvent(new CustomEvent(`config-changed`,{detail:{config:n},bubbles:!0,composed:!0}))}};rn=cn,rn.properties={hass:{attribute:!1},_config:{state:!0}},customElements.define(`hearth-thermostat-card-editor`,cn);var ln,un=700,dn=1e4,fn=1e3,pn=1500,mn=`https://github.com/zaintechsavvy/hearth-thermostat-card`,hn=new Intl.DateTimeFormat(void 0,{hour:`numeric`,minute:`2-digit`}),gn=(e,t)=>{if(e instanceof Error)return e.message||t;if(typeof e!=`object`||!e)return t;let{message:n,code:r,status_code:i,body:a}=e,o=typeof n==`string`&&n?n:typeof a==`object`&&a&&`message`in a?String(a.message):null;return[i?`HTTP ${i}`:r?String(r):null,o].filter(Boolean).join(`: `)||t},$=480,_n=class extends z{constructor(){super(),this.inPicker=!1,this.dial=new St(this,(e,t)=>this.change(e,t),e=>this.nudge(e)),this.fanSlider=new tn(this,e=>this._fanDraft=e,e=>this.commitFanStop(e)),this.fanShown=0,this.historyLoad=0,this.lastOn=null,this._draft=null,this._pending=!1,this._error=null,this._fanDraft=null,this._wants={},this._historyOpen=!1,this._history=null,this._hover=null,this._fanUntil=null,this._sheetOpen=!1,this._size={width:0,height:0}}static getConfigElement(){return document.createElement(`hearth-thermostat-card-editor`)}static getStubConfig(e){return{type:`custom:hearth-thermostat-card`,entity:Object.keys(e.states).find(e=>e.startsWith(`climate.`))??``}}setConfig(e){this._config=dt(e)}getCardSize(){return st[this._config?.layout??`wide`].cardSize}getGridOptions(){return st[this._config?.layout??`wide`].grid}connectedCallback(){super.connectedCallback();for(let e=this;e&&!this.inPicker;e=e.parentNode??e.host??null)e.localName===`hui-card-picker`&&(this.inPicker=!0);this.clock=setInterval(()=>this.fanRunning()&&this.requestUpdate(),1e4),this.resize=new ResizeObserver(([e])=>{let{inlineSize:t,blockSize:n}=e.borderBoxSize[0];(Math.abs(t-this._size.width)>1||Math.abs(n-this._size.height)>1)&&(this._size={width:t,height:n})}),this.resize.observe(this)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clock),clearTimeout(this.commitTimer),clearTimeout(this.settleTimer),this.resize?.disconnect(),this.resize=void 0}get entityId(){return this._config.entity}shouldUpdate(e){if(e.size!==1||!e.has(`hass`))return!0;let t=e.get(`hass`);if(!t||!this._config||!this.hass)return!0;let n=this.entityId;return[n,At(n)].some(e=>t.states[e]!==this.hass.states[e])||t.themes?.darkMode!==this.hass.themes?.darkMode}willUpdate(){this.toggleAttribute(`dark`,this.hass?.themes?.darkMode===!0);let e=this._config&&this.hass?.states[this.entityId];if(!e)return;this.timerReadFor!==this.entityId&&(this.timerReadFor=this.entityId,this.readFanUntil()),e.state!==`off`&&e.state!==`unavailable`&&e.state!==`unknown`&&(this.lastOn=e.state);let t=qe(e,this.hass).targets;this._draft&&!this._pending&&!this.commitTimer&&it(this._draft,t)&&(this._draft=null),this._fanUntil&&e.attributes.fan_mode!==`on`&&!this._wants.fan&&(this._fanUntil=null),this.reconcile(qe(e,this.hass))}reported(){let e=this.hass.states[this.entityId];return e?qe(e,this.hass,this._config.name):null}thermostat(){let e=this.reported();if(!e)return null;let{mode:t,preset:n,fan:r}=this._wants;return{...e,mode:t?.value??e.mode,preset:n?.value??e.preset,fanMode:r?.value.mode??e.fanMode}}reconcile(e){let{mode:t,preset:n,fan:r}=this._wants,i={mode:t?.sent&&t.value===e.mode,preset:n?.sent&&n.value===e.preset,fan:r?.sent&&r.value.mode===e.fanMode};(i.mode||i.preset||i.fan)&&(this._wants=Object.fromEntries(Object.entries(this._wants).filter(([e])=>!i[e])))}drop(e,t){if(this._wants[e]!==t)return;let{[e]:n,...r}=this._wants;this._wants=r}choose(e,t,n){let r={value:t,slow:!1,sent:!1};this._error=null,this._wants={...this._wants,[e]:r};let i=setTimeout(()=>{this._wants[e]===r&&(r.slow=!0,this._wants={...this._wants})},pn);n().then(()=>{if(this._wants[e]!==r)return;r.sent=!0,this._wants={...this._wants};let t=this.reported();t&&this.reconcile(t),setTimeout(()=>this.drop(e,r),dn)},t=>{this.drop(e,r),this.fail(t)}).finally(()=>clearTimeout(i))}slow(e){return this._wants[e]?.slow===!0}async call({domain:e,service:t,data:n}){await this.hass.callService(e,t,n)}fail(e,t=`Home Assistant did not accept the change.`){this._error=gn(e,t)}change(e,t){let n=this.thermostat();if(!n)return;let r=this._draft??n.targets;if(Xe(n,r).off||!r.length||(clearTimeout(this.commitTimer),clearTimeout(this.settleTimer),this.commitTimer=void 0,it(e,r)||(this._draft=e),!t))return;if(it(e,n.targets)){this._draft=null;return}let i=e=>e.reduce((e,t)=>e+t,0);this.pulse(i(e)>i(n.targets)?1:-1),this.commitTimer=setTimeout(()=>{this.commitTimer=void 0,this.commit(e)},un)}nudge(e){let t=this.thermostat();if(!t)return;let n=this._draft??t.targets;n.length&&this.change(rt(n,e,t),!0)}async commit(e){this._pending=!0,this._error=null;try{await this.call(Ze(this.entityId,e)),this.settleTimer=setTimeout(()=>this._draft=null,dn)}catch(e){this.fail(e,`The thermostat did not accept the change.`),this._draft=null}finally{this._pending=!1}}pulse(e){if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let[t,n]=(e>0?[`warm`,`cool`]:[`cool`,`warm`]).map(e=>this.renderRoot.querySelector(`.glow.flash.${e}`));if(!t||!n)return;let r=e=>{let t=Number(getComputedStyle(e).opacity);return e.getAnimations().forEach(e=>e.cancel()),t},i=r(n);i>0&&n.animate([{opacity:i},{opacity:0}],{duration:400,easing:`ease-out`}),t.animate([{opacity:r(t)},{opacity:1,offset:.1},{opacity:.6,offset:.45},{opacity:0}],{duration:1900,easing:`ease-out`})}nativeFanTimer(){let e=this.entityId;return!!this.hass.services.nest?.set_fan_timer&&(this.hass.entities?.[e]?.platform===`nest`||this.hass.states[At(e)]!==void 0)}fanUntil(e){if(e.fanMode!==`on`)return null;let t=Date.now(),n=this._wants.fan;return n?n.value.until&&Date.parse(n.value.until)>t?n.value.until:null:[this.hass.states[At(e.entityId)]?.state,this._fanUntil??void 0].find(e=>e&&Date.parse(e)>t)??null}fanRunning(){let e=this._config&&this.hass?this.thermostat():null;return e!==null&&this.fanUntil(e)!==null}async endFanTimer(){this._fanUntil=null,await Promise.all([this.hass.callWS({type:`fire_event`,event_type:Ot,event_data:{entity_id:this.entityId}}).catch(()=>{}),this.keepFanUntil(null)])}async keepFanUntil(e){let t=this.entityId;try{let{value:n}=await this.hass.callWS({type:`frontend/get_user_data`,key:kt}),r=Date.now(),i=Object.fromEntries(Object.entries(n??{}).filter(([e,n])=>e!==t&&Date.parse(n)>r));await this.hass.callWS({type:`frontend/set_user_data`,key:kt,value:e?{...i,[t]:e}:i})}catch{}}async readFanUntil(){try{let{value:e}=await this.hass.callWS({type:`frontend/get_user_data`,key:kt}),t=e?.[this.entityId];t&&Date.parse(t)>Date.now()&&this.hass.states[this.entityId]?.attributes.fan_mode===`on`&&(this._fanUntil=t)}catch{}}setFan(e){this.choose(`fan`,{mode:e,until:null},async()=>{await this.endFanTimer(),await this.call(et(this.entityId,e))})}timeFan(e,t){let n=Nt(e.fanModes);if(!n)return;let r=t?new Date(Date.now()+t*6e4).toISOString():null;this._fanDraft=null,this.choose(`fan`,{mode:t===0?n:`on`,until:r},()=>this.runFan(e,t))}commitFanStop(e){this._fanDraft=null;let t=this.thermostat();t&&e!==this.fanShown&&this.timeFan(t,Z[e])}async runFan(e,t){let n=Nt(e.fanModes);if(!n)return;let r=this.nativeFanTimer();if(t&&!r&&this.hass.user?.is_admin===!1)throw Error(`A fan timer needs a Home Assistant administrator account.`);if(await this.endFanTimer(),t===0)return this.call(et(e.entityId,n));if(t===null)return this.call(et(e.entityId,`on`));let i=new Date(Date.now()+t*6e4).toISOString();if(r){await this.hass.callService(`nest`,`set_fan_timer`,{entity_id:e.entityId,duration:{minutes:t}}),this._fanUntil=i;return}await this.call(et(e.entityId,`on`));let a=this.reported()?.fanMode,o=this.hass.callWS({type:`execute_script`,sequence:Lt(e.entityId,t,a&&a!==`on`?a:n)});o.catch(()=>{});let s=await Promise.race([o.then(()=>null,e=>e??/* @__PURE__ */ Error()),new Promise(e=>setTimeout(()=>e(null),fn))]);if(s){let e=typeof s==`object`&&s.code===`unauthorized`;throw Error(e?`The fan is on, but a timer needs a Home Assistant administrator to turn it off again.`:`The fan is on, but Home Assistant could not start the timer to turn it off again.`)}this._fanUntil=i,await this.keepFanUntil(i)}flipPopover(e,t,n){let r=this.renderRoot.querySelector(e);if(r){if(t)return r.hidePopover();r.showPopover(),this.place(r,n.currentTarget.getBoundingClientRect())}}place(e,t){let n=innerHeight-t.bottom-8-8,r=t.top-8-8;e.style.maxHeight=`none`;let i=e.offsetHeight,a=e.offsetWidth,o=i<=n||n>=r,s=o?n:r,c=s<Math.min(200,i)?{top:`8px`,bottom:`auto`,maxHeight:`${innerHeight-16}px`}:o?{top:`${t.bottom+8}px`,bottom:`auto`,maxHeight:`${s}px`}:{top:`auto`,bottom:`${innerHeight-t.top+8}px`,maxHeight:`${s}px`};Object.assign(e.style,c),e.style.left=`${Math.min(Math.max(8,t.right+4-a),innerWidth-a-8)}px`}async toggleHistory(e){let t=this.renderRoot.querySelector(`.history`);if(!t)return;if(this._historyOpen)return t.hidePopover();let n=e.currentTarget.getBoundingClientRect(),r=this.loadHistory(this._history?.range??`24h`);await this.updateComplete,t.showPopover(),this.place(t,n),await r}async loadHistory(e){let t=++this.historyLoad,n=Date.now(),r=this.entityId;this._hover=null,this._history={range:e,data:this._history?.range===e?this._history.data:null,loading:!0,error:null};let i=[],a;try{a=(await this.hass.callWS(zt(r,e,n)))[r]}catch(e){i.push(`WebSocket: ${gn(e,`no answer`)}`)}if(!a?.length)try{a=(await this.hass.callApi(`GET`,Bt(r,e,n)))[0]??a,i.length=0}catch(e){i.push(`REST: ${gn(e,`no answer`)}`)}if(t!==this.historyLoad)return;let o=i.length>0&&!a;this._history={range:e,data:o?null:Ut(a,n-Rt[e],n),loading:!1,error:o?i.join(` · `):null}}chips(e,t,n,r,i,a,o=!1){return M`
      <div class="group">
        <span class="label">${e}</span>
        <div role="radiogroup" aria-label=${e} class="chips">
          ${n.map(e=>M`
            <button type="button" role="radio" class="chip" aria-checked=${e===t?`true`:`false`} ?disabled=${r}
              aria-busy=${o&&e===t?`true`:F} @click=${()=>e!==t&&a(e)}>
              <span class="check" aria-hidden="true">${o&&e===t?M`<span class="spin"></span>`:Y(`check`,14,2.25)}</span>${i(e)}
            </button>`)}
        </div>
      </div>
    `}renderFan(e){let t=!e.available,n=this.slow(`fan`);if(!Pt(e.fanModes))return this.chips(`Fan`,e.fanMode,e.fanModes,t,J,e=>this.setFan(e),n);let r=Nt(e.fanModes),i=e.fanModes.filter(e=>e!==r&&e!==`on`),a=this.fanUntil(e),o=a?Mt(a):null,s=this.nativeFanTimer();this.fanShown=It(e.fanMode,o);let c=this._fanDraft,l=c??this.fanShown,u=Z[l],d=c===null&&o!==null?jt(o):Et(l),f=c===null?a&&Date.parse(a):u?Date.now()+u*6e4:null,p=f?`Off at ${hn.format(f)}`:u===null&&s?`Nest stops it after 12 hours`:`\xA0`;return M`
      <div class="fan">
        <div class="run">
          <span class="label">Fan</span>
          <div class="run-value" aria-live="polite">
            <output>${n?M`<span class="spin"></span>`:F}${d}</output>
            <span>${p}</span>
          </div>
          ${this.fanSlider.render({label:`Fan`,count:Z.length,index:l,disabled:t,valueText:Et,marks:Tt,markText:Dt})}
        </div>
        ${i.length?this.chips(`Fan speed`,e.fanMode,i,t,J,e=>this.setFan(e),n):F}
        ${o!==null&&!s?M`<p class="note">Home Assistant turns the fan back when time is up. If Home Assistant restarts before then, the fan stays on.</p>`:F}
      </div>
    `}renderHistory(e){let t=this._history,n=t?.data??null,r=e=>e==null?`—`:`${q(Math.round(e*10)/10)}°`,i=n?Wt(n.current):null,a=t?.range??`24h`,o=n!==null&&!n.current.some(e=>e.v!==null),s=this._hover,c=new Intl.DateTimeFormat(void 0,a===`24h`?{hour:`numeric`,minute:`2-digit`}:{weekday:`short`,hour:`numeric`,minute:`2-digit`}),l=e=>n?.targets.map(t=>Gt(t,e)).filter(e=>e!==null).map(e=>q(e)).join(`–`),u=e=>{if(!n)return;let t=e.currentTarget.getBoundingClientRect();this._hover=Xt((e.clientX-t.left)/t.width,n)};return M`
      <div class="history-head">
        <h3>Temperature</h3>
        <div class="segmented" role="radiogroup" aria-label="Range">
          ${[`24h`,`7d`].map(e=>M`
            <button type="button" role="radio" aria-checked=${e===a?`true`:`false`}
              @click=${()=>e!==a&&this.loadHistory(e)}>${e===`24h`?`Day`:`Week`}</button>`)}
        </div>
      </div>
      <dl class="stats">
        <div><dt>Now</dt><dd>${r(e.current)}</dd></div>
        <div><dt>Low</dt><dd>${r(i?.low)}</dd></div>
        <div><dt>Average</dt><dd>${r(i?.average)}</dd></div>
        <div><dt>High</dt><dd>${r(i?.high)}</dd></div>
      </dl>
      <div class="chart" ?data-loading=${t?.loading===!0}>
        <p class="scrub" aria-hidden="true">${s!==null&&n?`${c.format(s)} · ${r(Gt(n.current,s))}${l(s)?` · target ${l(s)}°`:``}`:``}</p>
        ${n&&!o?M`
          <svg viewBox="0 0 ${Q.width} ${Q.height}" role="img"
            aria-label=${`${e.name} temperature over the last ${a===`24h`?`day`:`week`}${i?`: low ${r(i.low)}, high ${r(i.high)}`:``}`}
            @pointermove=${u} @pointerdown=${u} @pointerleave=${()=>this._hover=null}>
            ${$t(n,{format:q,hover:s})}
          </svg>`:M`<div class="chart-note">${t?.error?M`
            <p>History is unavailable right now.</p>
            <small>${t.error}</small>
            <button type="button" class="link" @click=${()=>this.loadHistory(a)}>Try again</button>`:t?.loading||!t?M`<p><span class="spin"></span>Loading history</p>`:M`<p>No history for the ${a===`24h`?`last day`:`last week`} yet${e.current===null?F:M`. It is ${r(e.current)} now`}.</p>
            <small>Readings fill in as Home Assistant records the temperature.</small>`}</div>`}
      </div>
      <div class="history-foot">
        <span class="legend"><i class="key room"></i>Room${n?.targets.length?M`<i class="key target"></i>Target`:F}</span>
      </div>
    `}rolling(e){return M`<span class="number" aria-hidden="true">${Be([...e].reverse().map((e,t)=>({char:e,key:`${t}`})).reverse(),({key:e})=>e,({char:e})=>/\d/.test(e)?M`<span class="slot"><span class="strip" style="transform: translateY(-${Number(e)}em)">${[0,1,2,3,4,5,6,7,8,9].map(e=>M`<span>${e}</span>`)}</span></span>`:M`<span>${e}</span>`)}</span>`}reading(e,t){let n=e.length?e.map(q).join(`–`):`--`;return M`<p class="reading" ?data-range=${e.length===2} aria-label=${e.length?`Target ${n}°${t}`:`No target`}>
      ${this.rolling(n)}<span class="degree" aria-hidden="true">°</span></p>`}render(){if(!this._config||!this.hass)return F;let e=this._config,t=this.thermostat();if(!t)return M`<ha-card><p class="warning">Entity not available: ${e.entity}</p></ha-card>`;let n=this._draft??t.targets,r=Xe(t,n),i=e.layout,a=i===`large`||i===`wide_large`,o=i===`wide_large`,s=this.inPicker&&this._size.width>0&&this._size.width<$,c=s?$:this._size.width,l=i===`large`&&!s&&this._size.height>0&&this._size.width/this._size.height>1.45,u={min:t.min,max:t.max,step:t.step},d=e.show_fan?this.fanUntil(t):null,f=d?Mt(d):null,p=e.show_fan?f===null?Pt(t.fanModes)&&t.fanMode===`on`?`Fan on`:null:`Fan · ${jt(f)} left`:null,m=e.show_humidity&&t.humidity!==null?`${Math.round(t.humidity)}%`:null,h=t.current===null?null:`Indoor ${q(t.current)}°${m?` · ${m}`:``}`,ee=t.available?[r.action,h].filter(Boolean).join(` · `):r.action,g=Je.filter(e=>t.modes.includes(e)),te=t.modes.includes(`off`)&&g.length>0,_=e.show_presets&&t.presets.length>0,v=e.show_fan&&t.fanModes.length>0,ne=g.reduce((e,n)=>e+50+Ye(n,t.modes).length*7.5,0),re=c>0&&c-48<ne,y=e=>this.choose(`mode`,e,()=>this.call(Qe(t.entityId,e))),b=this.slow(`mode`),x=e=>M`<span class="shimmer" ?data-active=${this._pending}>${e}</span>`,S=n.map(q).join(`–`),C=p?M`<span class="fan-note">${Y(`fan`,13)}${p}</span>`:F,w=this._error?M`<p class="status error" role="alert">${this._error}</p>`:F,T=this._pending&&n.length?`Setting to ${S}°`:null,ie=this._error?w:M`<p class="status" aria-live="polite">${x(T??ee)}</p>`,ae=te?M`
      <button type="button" class="icon-button power" aria-pressed=${r.off?`false`:`true`} title=${t.mode===`off`?`Turn on`:`Turn off`}
        aria-label=${t.mode===`off`?`Turn ${t.name} on`:`Turn ${t.name} off`}
        @click=${()=>y(String(nt(t,this.lastOn).data.hvac_mode))}>${Y(`power`)}</button>`:F,E=M`
      <span class="glow rest warm" ?data-on=${r.heating} ?data-hint=${!r.heating&&r.tone===`warm`} aria-hidden="true"></span>
      <span class="glow rest cool" ?data-on=${r.cooling} ?data-hint=${!r.cooling&&r.tone===`cool`} aria-hidden="true"></span>
      <span class="glow flash warm" aria-hidden="true"></span>
      <span class="glow flash cool" aria-hidden="true"></span>`,D=s?`width: ${$}px; zoom: ${this._size.width/$}`:F,O=e=>e>0?r.off||!n.length||n[n.length-1]>=t.max:r.off||!n.length||n[0]<=t.min;if(i===`compact`){let i=T??(t.available&&t.current!==null?`${r.action} · Indoor ${q(t.current)}°`:r.action);return M`
        <ha-card ?data-off=${r.off} data-tone=${r.tone} data-layout="compact" data-surface=${e.surface} style=${D}>
          ${E}
          <div class="compact-top">${this.reading(n,t.unit)}${ae}</div>
          <div class="compact-text">
            <h2 class="name">${t.name}</h2>
            ${this._error?w:M`<p class="status" aria-live="polite">${x(i)}</p>`}
          </div>
          <div class="adjust-row">
            <button type="button" class="adjust" ?disabled=${O(-1)} @click=${()=>this.nudge(-1)} aria-label="Lower temperature">${Y(`minus`,18,2)}</button>
            <button type="button" class="adjust" ?disabled=${O(1)} @click=${()=>this.nudge(1)} aria-label="Raise temperature">${Y(`plus`,18,2)}</button>
          </div>
        </ha-card>
      `}let k=e.show_modes&&g.length>1?M`
      <div role="radiogroup" aria-label="Mode" class="modes" ?data-icons=${!o&&re}>
        ${g.map(e=>M`
          <button type="button" role="radio" class="mode" data-mode=${e} aria-checked=${t.mode===e?`true`:`false`}
            aria-busy=${b&&t.mode===e?`true`:F}
            aria-label=${Ye(e,t.modes)} title=${Ye(e,t.modes)} @click=${()=>t.mode!==e&&y(e)}>
            ${b&&t.mode===e?M`<span class="spin"></span>`:Y(pt[e]??`auto`,16)}<span>${Ye(e,t.modes)}</span>
          </button>`)}
      </div>`:F,oe=a?M`
      <div class="dial-body">
        <div class="dial-area">
          ${this.dial.render({name:t.name,unit:t.unit,values:n,current:t.current,range:u,tone:r.tone,active:r.heating||r.cooling,disabled:r.off||!n.length,format:q},M`
            <span class="action">${x(this._pending?`Setting`:r.action)}</span>
            ${this.reading(n,t.unit)}
            ${!l&&h?M`<span class="indoor-line">${h}</span>`:F}
            ${l?F:C}
          `)}
        </div>
        ${l?M`
          <div class="side">
            ${t.current===null?F:M`<span class="caption">Indoor</span><p class="indoor">${q(t.current)}<span class="degree">°</span></p>`}
            ${m?M`<p class="status">Humidity ${m}</p>`:F}
            ${C}${w}
          </div>`:F}
        ${o?k:F}
        ${l?F:w}
      </div>
    `:M`
      <div class="arrows">
        <button type="button" class="step" data-dir="down" ?disabled=${O(-1)}
          @click=${()=>this.nudge(-1)} aria-label="Lower temperature">${Y(`down`,28,1.5)}</button>
        <div class="readout">${this.reading(n,t.unit)}${ie}${C}</div>
        <button type="button" class="step" data-dir="up" ?disabled=${O(1)}
          @click=${()=>this.nudge(1)} aria-label="Raise temperature">${Y(`up`,28,1.5)}</button>
      </div>
    `;return M`
      <ha-card ?data-off=${r.off} ?data-wide=${l} data-tone=${r.tone} data-layout=${i} data-surface=${e.surface} style=${D}>
        ${E}

        <header>
          <h2 class="name">${t.name}</h2>
          <span class="end">
            <button type="button" class="icon-button" aria-haspopup="dialog" aria-expanded=${this._historyOpen?`true`:`false`}
              @click=${this.toggleHistory} aria-label=${`${t.name} temperature history`} title="History">${Y(`history`)}</button>
            ${_||v?M`
              <button type="button" class="icon-button" aria-haspopup="dialog" aria-expanded=${this._sheetOpen?`true`:`false`}
                @click=${e=>this.flipPopover(`.sheet`,this._sheetOpen,e)} aria-label=${`${t.name} comfort and fan`} title="Comfort and fan">${Y(`options`)}</button>`:F}
            <span class="unit">°${t.unit}</span>
            ${ae}
          </span>
        </header>

        ${oe}

        ${o?F:k}

        ${_||v?M`
          <div class="sheet" popover="auto" role="dialog" aria-label=${`${t.name} comfort and fan`}
            @toggle=${e=>this._sheetOpen=e.newState===`open`}>
            ${_?this.chips(`Comfort`,t.preset,t.presets,!t.available,J,e=>this.choose(`preset`,e,()=>this.call($e(t.entityId,e))),this.slow(`preset`)):F}
            ${v?this.renderFan(t):F}
            ${this._sheetOpen?w:F}
          </div>`:F}

        <div class="history" popover="auto" role="dialog" aria-label=${`${t.name} temperature history`}
          @toggle=${e=>this._historyOpen=e.newState===`open`}>
          ${this._history?this.renderHistory(t):F}
        </div>
      </ha-card>
    `}};ln=_n,ln.styles=nn,ln.properties={hass:{attribute:!1},_config:{state:!0},_draft:{state:!0},_pending:{state:!0},_error:{state:!0},_fanDraft:{state:!0},_fanUntil:{state:!0},_wants:{state:!0},_sheetOpen:{state:!0},_historyOpen:{state:!0},_history:{state:!0},_hover:{state:!0},_size:{state:!0}},customElements.define(`hearth-thermostat-card`,_n),window.customCards=window.customCards??[],window.customCards.push({type:`hearth-thermostat-card`,name:`Hearth Thermostat`,description:`A thermostat in four layouts, with arrows, plus and minus or a dial, labelled modes, comfort presets, a fan timer and temperature history.`,preview:!0,documentationURL:mn});export{_n as HearthThermostatCard};