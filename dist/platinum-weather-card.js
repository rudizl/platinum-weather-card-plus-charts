function t(t,e,i,o){var n,a=arguments.length,s=a<3?e:null===o?o=Object.getOwnPropertyDescriptor(e,i):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,o);else for(var r=t.length-1;r>=0;r--)(n=t[r])&&(s=(a<3?n(s):a>3?n(e,i,s):n(e,i))||s);return a>3&&s&&Object.defineProperty(e,i,s),s}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=window,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,o=Symbol(),n=new WeakMap;class a{constructor(t,e,i){if(this._$cssResult$=!0,i!==o)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=n.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&n.set(e,t))}return t}toString(){return this.cssText}}const s=t=>new a("string"==typeof t?t:t+"",void 0,o),r=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,o)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[o+1],t[0]);return new a(i,t,o)},l=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return s(e)})(t):t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var _;const c=window,d=c.trustedTypes,u=d?d.emptyScript:"",h=c.reactiveElementPolyfillSupport,p={toAttribute(t,e){switch(e){case Boolean:t=t?u:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},m=(t,e)=>e!==t&&(e==e||t==t),g={attribute:!0,type:String,converter:p,reflect:!1,hasChanged:m},v="finalized";class y extends HTMLElement{constructor(){super(),this._$Ei=new Map,this.isUpdatePending=!1,this.hasUpdated=!1,this._$El=null,this._$Eu()}static addInitializer(t){var e;this.finalize(),(null!==(e=this.h)&&void 0!==e?e:this.h=[]).push(t)}static get observedAttributes(){this.finalize();const t=[];return this.elementProperties.forEach((e,i)=>{const o=this._$Ep(i,e);void 0!==o&&(this._$Ev.set(o,i),t.push(o))}),t}static createProperty(t,e=g){if(e.state&&(e.attribute=!1),this.finalize(),this.elementProperties.set(t,e),!e.noAccessor&&!this.prototype.hasOwnProperty(t)){const i="symbol"==typeof t?Symbol():"__"+t,o=this.getPropertyDescriptor(t,i,e);void 0!==o&&Object.defineProperty(this.prototype,t,o)}}static getPropertyDescriptor(t,e,i){return{get(){return this[e]},set(o){const n=this[t];this[e]=o,this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)||g}static finalize(){if(this.hasOwnProperty(v))return!1;this[v]=!0;const t=Object.getPrototypeOf(this);if(t.finalize(),void 0!==t.h&&(this.h=[...t.h]),this.elementProperties=new Map(t.elementProperties),this._$Ev=new Map,this.hasOwnProperty("properties")){const t=this.properties,e=[...Object.getOwnPropertyNames(t),...Object.getOwnPropertySymbols(t)];for(const i of e)this.createProperty(i,t[i])}return this.elementStyles=this.finalizeStyles(this.styles),!0}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(l(t))}else void 0!==t&&e.push(l(t));return e}static _$Ep(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}_$Eu(){var t;this._$E_=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$Eg(),this.requestUpdate(),null===(t=this.constructor.h)||void 0===t||t.forEach(t=>t(this))}addController(t){var e,i;(null!==(e=this._$ES)&&void 0!==e?e:this._$ES=[]).push(t),void 0!==this.renderRoot&&this.isConnected&&(null===(i=t.hostConnected)||void 0===i||i.call(t))}removeController(t){var e;null===(e=this._$ES)||void 0===e||e.splice(this._$ES.indexOf(t)>>>0,1)}_$Eg(){this.constructor.elementProperties.forEach((t,e)=>{this.hasOwnProperty(e)&&(this._$Ei.set(e,this[e]),delete this[e])})}createRenderRoot(){var t;const o=null!==(t=this.shadowRoot)&&void 0!==t?t:this.attachShadow(this.constructor.shadowRootOptions);return((t,o)=>{i?t.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet):o.forEach(i=>{const o=document.createElement("style"),n=e.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=i.cssText,t.appendChild(o)})})(o,this.constructor.elementStyles),o}connectedCallback(){var t;void 0===this.renderRoot&&(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),null===(t=this._$ES)||void 0===t||t.forEach(t=>{var e;return null===(e=t.hostConnected)||void 0===e?void 0:e.call(t)})}enableUpdating(t){}disconnectedCallback(){var t;null===(t=this._$ES)||void 0===t||t.forEach(t=>{var e;return null===(e=t.hostDisconnected)||void 0===e?void 0:e.call(t)})}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$EO(t,e,i=g){var o;const n=this.constructor._$Ep(t,i);if(void 0!==n&&!0===i.reflect){const a=(void 0!==(null===(o=i.converter)||void 0===o?void 0:o.toAttribute)?i.converter:p).toAttribute(e,i.type);this._$El=t,null==a?this.removeAttribute(n):this.setAttribute(n,a),this._$El=null}}_$AK(t,e){var i;const o=this.constructor,n=o._$Ev.get(t);if(void 0!==n&&this._$El!==n){const t=o.getPropertyOptions(n),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==(null===(i=t.converter)||void 0===i?void 0:i.fromAttribute)?t.converter:p;this._$El=n,this[n]=a.fromAttribute(e,t.type),this._$El=null}}requestUpdate(t,e,i){let o=!0;void 0!==t&&(((i=i||this.constructor.getPropertyOptions(t)).hasChanged||m)(this[t],e)?(this._$AL.has(t)||this._$AL.set(t,e),!0===i.reflect&&this._$El!==t&&(void 0===this._$EC&&(this._$EC=new Map),this._$EC.set(t,i))):o=!1),!this.isUpdatePending&&o&&(this._$E_=this._$Ej())}async _$Ej(){this.isUpdatePending=!0;try{await this._$E_}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var t;if(!this.isUpdatePending)return;this.hasUpdated,this._$Ei&&(this._$Ei.forEach((t,e)=>this[e]=t),this._$Ei=void 0);let e=!1;const i=this._$AL;try{e=this.shouldUpdate(i),e?(this.willUpdate(i),null===(t=this._$ES)||void 0===t||t.forEach(t=>{var e;return null===(e=t.hostUpdate)||void 0===e?void 0:e.call(t)}),this.update(i)):this._$Ek()}catch(t){throw e=!1,this._$Ek(),t}e&&this._$AE(i)}willUpdate(t){}_$AE(t){var e;null===(e=this._$ES)||void 0===e||e.forEach(t=>{var e;return null===(e=t.hostUpdated)||void 0===e?void 0:e.call(t)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$Ek(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$E_}shouldUpdate(t){return!0}update(t){void 0!==this._$EC&&(this._$EC.forEach((t,e)=>this._$EO(e,this[e],t)),this._$EC=void 0),this._$Ek()}updated(t){}firstUpdated(t){}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var f;y[v]=!0,y.elementProperties=new Map,y.elementStyles=[],y.shadowRootOptions={mode:"open"},null==h||h({ReactiveElement:y}),(null!==(_=c.reactiveElementVersions)&&void 0!==_?_:c.reactiveElementVersions=[]).push("1.6.3");const w=window,b=w.trustedTypes,k=b?b.createPolicy("lit-html",{createHTML:t=>t}):void 0,x="$lit$",$=`lit$${(Math.random()+"").slice(9)}$`,z="?"+$,S=`<${z}>`,j=document,P=()=>j.createComment(""),E=t=>null===t||"object"!=typeof t&&"function"!=typeof t,M=Array.isArray,D="[ \t\n\f\r]",N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,V=/-->/g,C=/>/g,T=RegExp(`>|${D}(?:([^\\s"'>=/]+)(${D}*=${D}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),F=/'/g,A=/"/g,O=/^(?:script|style|textarea|title)$/i,U=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),L=U(1),W=U(2),R=Symbol.for("lit-noChange"),B=Symbol.for("lit-nothing"),H=new WeakMap,I=j.createTreeWalker(j,129,null,!1);function q(t,e){if(!Array.isArray(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==k?k.createHTML(e):e}const K=(t,e)=>{const i=t.length-1,o=[];let n,a=2===e?"<svg>":"",s=N;for(let e=0;e<i;e++){const i=t[e];let r,l,_=-1,c=0;for(;c<i.length&&(s.lastIndex=c,l=s.exec(i),null!==l);)c=s.lastIndex,s===N?"!--"===l[1]?s=V:void 0!==l[1]?s=C:void 0!==l[2]?(O.test(l[2])&&(n=RegExp("</"+l[2],"g")),s=T):void 0!==l[3]&&(s=T):s===T?">"===l[0]?(s=null!=n?n:N,_=-1):void 0===l[1]?_=-2:(_=s.lastIndex-l[2].length,r=l[1],s=void 0===l[3]?T:'"'===l[3]?A:F):s===A||s===F?s=T:s===V||s===C?s=N:(s=T,n=void 0);const d=s===T&&t[e+1].startsWith("/>")?" ":"";a+=s===N?i+S:_>=0?(o.push(r),i.slice(0,_)+x+i.slice(_)+$+d):i+$+(-2===_?(o.push(void 0),e):d)}return[q(t,a+(t[i]||"<?>")+(2===e?"</svg>":"")),o]};class Z{constructor({strings:t,_$litType$:e},i){let o;this.parts=[];let n=0,a=0;const s=t.length-1,r=this.parts,[l,_]=K(t,e);if(this.el=Z.createElement(l,i),I.currentNode=this.el.content,2===e){const t=this.el.content,e=t.firstChild;e.remove(),t.append(...e.childNodes)}for(;null!==(o=I.nextNode())&&r.length<s;){if(1===o.nodeType){if(o.hasAttributes()){const t=[];for(const e of o.getAttributeNames())if(e.endsWith(x)||e.startsWith($)){const i=_[a++];if(t.push(e),void 0!==i){const t=o.getAttribute(i.toLowerCase()+x).split($),e=/([.?@])?(.*)/.exec(i);r.push({type:1,index:n,name:e[2],strings:t,ctor:"."===e[1]?Q:"?"===e[1]?et:"@"===e[1]?it:X})}else r.push({type:6,index:n})}for(const e of t)o.removeAttribute(e)}if(O.test(o.tagName)){const t=o.textContent.split($),e=t.length-1;if(e>0){o.textContent=b?b.emptyScript:"";for(let i=0;i<e;i++)o.append(t[i],P()),I.nextNode(),r.push({type:2,index:++n});o.append(t[e],P())}}}else if(8===o.nodeType)if(o.data===z)r.push({type:2,index:n});else{let t=-1;for(;-1!==(t=o.data.indexOf($,t+1));)r.push({type:7,index:n}),t+=$.length-1}n++}}static createElement(t,e){const i=j.createElement("template");return i.innerHTML=t,i}}function G(t,e,i=t,o){var n,a,s,r;if(e===R)return e;let l=void 0!==o?null===(n=i._$Co)||void 0===n?void 0:n[o]:i._$Cl;const _=E(e)?void 0:e._$litDirective$;return(null==l?void 0:l.constructor)!==_&&(null===(a=null==l?void 0:l._$AO)||void 0===a||a.call(l,!1),void 0===_?l=void 0:(l=new _(t),l._$AT(t,i,o)),void 0!==o?(null!==(s=(r=i)._$Co)&&void 0!==s?s:r._$Co=[])[o]=l:i._$Cl=l),void 0!==l&&(e=G(t,l._$AS(t,e.values),l,o)),e}class J{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){var e;const{el:{content:i},parts:o}=this._$AD,n=(null!==(e=null==t?void 0:t.creationScope)&&void 0!==e?e:j).importNode(i,!0);I.currentNode=n;let a=I.nextNode(),s=0,r=0,l=o[0];for(;void 0!==l;){if(s===l.index){let e;2===l.type?e=new Y(a,a.nextSibling,this,t):1===l.type?e=new l.ctor(a,l.name,l.strings,this,t):6===l.type&&(e=new ot(a,this,t)),this._$AV.push(e),l=o[++r]}s!==(null==l?void 0:l.index)&&(a=I.nextNode(),s++)}return I.currentNode=j,n}v(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class Y{constructor(t,e,i,o){var n;this.type=2,this._$AH=B,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=o,this._$Cp=null===(n=null==o?void 0:o.isConnected)||void 0===n||n}get _$AU(){var t,e;return null!==(e=null===(t=this._$AM)||void 0===t?void 0:t._$AU)&&void 0!==e?e:this._$Cp}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===(null==t?void 0:t.nodeType)&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=G(this,t,e),E(t)?t===B||null==t||""===t?(this._$AH!==B&&this._$AR(),this._$AH=B):t!==this._$AH&&t!==R&&this._(t):void 0!==t._$litType$?this.g(t):void 0!==t.nodeType?this.$(t):(t=>M(t)||"function"==typeof(null==t?void 0:t[Symbol.iterator]))(t)?this.T(t):this._(t)}k(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}$(t){this._$AH!==t&&(this._$AR(),this._$AH=this.k(t))}_(t){this._$AH!==B&&E(this._$AH)?this._$AA.nextSibling.data=t:this.$(j.createTextNode(t)),this._$AH=t}g(t){var e;const{values:i,_$litType$:o}=t,n="number"==typeof o?this._$AC(t):(void 0===o.el&&(o.el=Z.createElement(q(o.h,o.h[0]),this.options)),o);if((null===(e=this._$AH)||void 0===e?void 0:e._$AD)===n)this._$AH.v(i);else{const t=new J(n,this),e=t.u(this.options);t.v(i),this.$(e),this._$AH=t}}_$AC(t){let e=H.get(t.strings);return void 0===e&&H.set(t.strings,e=new Z(t)),e}T(t){M(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,o=0;for(const n of t)o===e.length?e.push(i=new Y(this.k(P()),this.k(P()),this,this.options)):i=e[o],i._$AI(n),o++;o<e.length&&(this._$AR(i&&i._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){var i;for(null===(i=this._$AP)||void 0===i||i.call(this,!1,!0,e);t&&t!==this._$AB;){const e=t.nextSibling;t.remove(),t=e}}setConnected(t){var e;void 0===this._$AM&&(this._$Cp=t,null===(e=this._$AP)||void 0===e||e.call(this,t))}}class X{constructor(t,e,i,o,n){this.type=1,this._$AH=B,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=n,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=B}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(t,e=this,i,o){const n=this.strings;let a=!1;if(void 0===n)t=G(this,t,e,0),a=!E(t)||t!==this._$AH&&t!==R,a&&(this._$AH=t);else{const o=t;let s,r;for(t=n[0],s=0;s<n.length-1;s++)r=G(this,o[i+s],e,s),r===R&&(r=this._$AH[s]),a||(a=!E(r)||r!==this._$AH[s]),r===B?t=B:t!==B&&(t+=(null!=r?r:"")+n[s+1]),this._$AH[s]=r}a&&!o&&this.j(t)}j(t){t===B?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,null!=t?t:"")}}class Q extends X{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===B?void 0:t}}const tt=b?b.emptyScript:"";class et extends X{constructor(){super(...arguments),this.type=4}j(t){t&&t!==B?this.element.setAttribute(this.name,tt):this.element.removeAttribute(this.name)}}class it extends X{constructor(t,e,i,o,n){super(t,e,i,o,n),this.type=5}_$AI(t,e=this){var i;if((t=null!==(i=G(this,t,e,0))&&void 0!==i?i:B)===R)return;const o=this._$AH,n=t===B&&o!==B||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,a=t!==B&&(o===B||n);n&&this.element.removeEventListener(this.name,this,o),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var e,i;"function"==typeof this._$AH?this._$AH.call(null!==(i=null===(e=this.options)||void 0===e?void 0:e.host)&&void 0!==i?i:this.element,t):this._$AH.handleEvent(t)}}class ot{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){G(this,t)}}const nt=w.litHtmlPolyfillSupport;null==nt||nt(Z,Y),(null!==(f=w.litHtmlVersions)&&void 0!==f?f:w.litHtmlVersions=[]).push("2.8.0");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var at,st;class rt extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t,e;const i=super.createRenderRoot();return null!==(t=(e=this.renderOptions).renderBefore)&&void 0!==t||(e.renderBefore=i.firstChild),i}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{var o,n;const a=null!==(o=null==i?void 0:i.renderBefore)&&void 0!==o?o:e;let s=a._$litPart$;if(void 0===s){const t=null!==(n=null==i?void 0:i.renderBefore)&&void 0!==n?n:null;a._$litPart$=s=new Y(e.insertBefore(P(),t),t,void 0,null!=i?i:{})}return s._$AI(t),s})(e,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),null===(t=this._$Do)||void 0===t||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),null===(t=this._$Do)||void 0===t||t.setConnected(!1)}render(){return R}}rt.finalized=!0,rt._$litElement$=!0,null===(at=globalThis.litElementHydrateSupport)||void 0===at||at.call(globalThis,{LitElement:rt});const lt=globalThis.litElementPolyfillSupport;null==lt||lt({LitElement:rt}),(null!==(st=globalThis.litElementVersions)&&void 0!==st?st:globalThis.litElementVersions=[]).push("3.3.3");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _t=t=>e=>"function"==typeof e?((t,e)=>(customElements.define(t,e),e))(t,e):((t,e)=>{const{kind:i,elements:o}=e;return{kind:i,elements:o,finisher(e){customElements.define(t,e)}}})(t,e),ct=(t,e)=>"method"===e.kind&&e.descriptor&&!("value"in e.descriptor)?{...e,finisher(i){i.createProperty(e.key,t)}}:{kind:"field",key:Symbol(),placement:"own",descriptor:{},originalKey:e.key,initializer(){"function"==typeof e.initializer&&(this[e.key]=e.initializer.call(this))},finisher(i){i.createProperty(e.key,t)}};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function dt(t){return(e,i)=>void 0!==i?((t,e,i)=>{e.constructor.createProperty(i,t)})(t,e,i):ct(t,e)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ut(t){return dt({...t,state:!0})}
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ht,pt,mt;null===(ht=window.HTMLSlotElement)||void 0===ht||ht.prototype.assignedElements,function(t){t.language="language",t.system="system",t.comma_decimal="comma_decimal",t.decimal_comma="decimal_comma",t.space_comma="space_comma",t.none="none"}(pt||(pt={})),function(t){t.language="language",t.system="system",t.am_pm="12",t.twenty_four="24"}(mt||(mt={}));var gt=["closed","locked","off"],vt=function(t,e,i,o){o=o||{},i=null==i?{}:i;var n=new Event(e,{bubbles:void 0===o.bubbles||o.bubbles,cancelable:Boolean(o.cancelable),composed:void 0===o.composed||o.composed});return n.detail=i,t.dispatchEvent(n),n},yt=function(t){vt(window,"haptic",t)},ft=function(t,e,i,o){if(o||(o={action:"more-info"}),!o.confirmation||o.confirmation.exemptions&&o.confirmation.exemptions.some(function(t){return t.user===e.user.id})||(yt("warning"),confirm(o.confirmation.text||"Are you sure you want to "+o.action+"?")))switch(o.action){case"more-info":(i.entity||i.camera_image)&&vt(t,"hass-more-info",{entityId:i.entity?i.entity:i.camera_image});break;case"navigate":o.navigation_path&&function(t,e,i){void 0===i&&(i=!1),i?history.replaceState(null,"",e):history.pushState(null,"",e),vt(window,"location-changed",{replace:i})}(0,o.navigation_path);break;case"url":o.url_path&&window.open(o.url_path);break;case"toggle":i.entity&&(function(t,e){(function(t,e,i){void 0===i&&(i=!0);var o,n=function(t){return t.substr(0,t.indexOf("."))}(e),a="group"===n?"homeassistant":n;switch(n){case"lock":o=i?"unlock":"lock";break;case"cover":o=i?"open_cover":"close_cover";break;default:o=i?"turn_on":"turn_off"}t.callService(a,o,{entity_id:e})})(t,e,gt.includes(t.states[e].state))}(e,i.entity),yt("success"));break;case"call-service":if(!o.service)return void yt("failure");var n=o.service.split(".",2);e.callService(n[0],n[1],o.service_data,o.target),yt("success");break;case"fire-dom-event":vt(t,"ll-custom",o)}},wt=function(t,e,i,o){var n;"double_tap"===o&&i.double_tap_action?n=i.double_tap_action:"hold"===o&&i.hold_action?n=i.hold_action:"tap"===o&&i.tap_action&&(n=i.tap_action),ft(t,e,i,n)};function bt(t){return void 0!==t&&"none"!==t.action}const kt=(t,e)=>t(`component.weather.entity_component._.state.${e}`)||e,xt=2;
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class $t{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class zt extends $t{constructor(t){if(super(t),this.et=B,t.type!==xt)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===B||null==t)return this.ft=void 0,this.et=t;if(t===R)return t;if("string"!=typeof t)throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.et)return this.ft;this.et=t;const e=[t];return e.raw=e,this.ft={_$litType$:this.constructor.resultType,strings:e,values:[]}}}zt.directiveName="unsafeHTML",zt.resultType=1;const St=(t=>(...e)=>({_$litDirective$:t,values:e}))(zt),jt=(t,e,i)=>Math.min(i,Math.max(e,t)),Pt=(t,e=2)=>Math.round(t*10**e)/10**e;function Et(t){var e,i,o,n,a,s;if("off"===t.quality)return null;const r=function(t){var e;const i=t.toLowerCase(),o=(t,e,i={})=>Object.assign({sky:t,rain:null,snow:!1,storm:!1,fog:!1,fast:null,clouds:e,hail:!1,dust:!1},i);if(/^(clear|frost)(-|$)/.test(i))return o("clear",[0,0]);if(/^cloudy-1(-|$)/.test(i))return o("partly",[1,1]);if(/^cloudy-2(-|$)/.test(i))return o("partly",[1,2]);if(/^cloudy(-3)?(-|$)/.test(i))return o("overcast",[2,3]);if(/^dust(-|$)/.test(i))return o("fog",[0,1],{fog:!0,dust:!0});if(/^(fog|haze)(-|$)/.test(i))return o("fog",[0,1],{fog:!0});if(/^tropical-storm/.test(i))return o("storm",[2,3],{rain:.95,storm:!0,fast:40});if(/thunderstorm/.test(i))return o("storm",[2,3],{rain:.7,storm:!0});if(/^hail/.test(i))return o("overcast",[2,3],{rain:.5,hail:!0});if(/^rain-and-sleet/.test(i))return o("overcast",[2,3],{rain:.5,snow:!0});if(/^snow-and-sleet/.test(i))return o("overcast",[2,3],{rain:.25,snow:!0});const n=/^rainy-(\d)/.exec(i);return n?o("overcast",[2,3],{rain:null!==(e={1:.3,2:.6,3:.9}[n[1]])&&void 0!==e?e:.6}):/^snowy(-|$)/.test(i)?o("overcast",[2,3],{snow:!0}):/^wind(y)?(-|$)/.test(i)?o("cloudy",[2,3],{fast:50}):null}(t.iconName||"");if(!r)return null;const l="full"===t.quality,_=null!==(e=t.beaufort)&&void 0!==e?e:2,c=jt(150-11*_,36,150),d=r.snow&&null===r.rain&&null!==t.beaufort&&t.beaufort>=6,u=null!==r.fast?Math.min(c,r.fast):d?Math.min(c,45):c;let h=null;const p=!r.snow&&null!==t.rainRateMmH&&t.rainRateMmH<=0;if(null!==r.rain&&!p){const e=!r.snow&&null!==t.rainRateMmH&&t.rainRateMmH>0?jt(.15+t.rainRateMmH/12,.15,1):r.rain;h={layers:l&&e>=.45?2:1,intensity:Pt(e),opacity:Pt((.22+.55*e)*(l?1:.85)),fallSeconds:Pt(1.3-.7*e),slantDeg:Pt(Math.min(45,4+2.6*_),1)}}const m=r.snow&&null===r.rain&&null!==t.beaufort&&t.beaufort>=6,g=r.snow?m?{layers:l?2:1,opacity:.9,fallSeconds:3.2,swayPx:0,slantDeg:Pt(jt(50+4*(_-6),50,72),0)}:{layers:l?2:1,opacity:.8,fallSeconds:10,swayPx:Pt(Math.min(40,8+3*_),0),slantDeg:0}:null,v=r.hail?{opacity:.7,fallSeconds:1.4}:null,y=null!==(i=t.visibilityKm)&&void 0!==i?i:null,f=null!==y&&isFinite(y),w=Pt(r.fog||m?f?m?y<=.3?.85:y<=1?.72:y<=3?.55:.4:y<=.5?.85:y<=1?.7:y<=2?.55:y<=5?.4:.25:m?.55:.5:0),b=null!==(o=t.temperatureC)&&void 0!==o?o:null,k=null!==b&&isFinite(b),x=null!==h&&!r.snow&&k&&b<=0,$="clear"===r.sky&&k&&b<=0,z="clear"===r.sky||"partly"===r.sky,S=!t.night&&z&&k&&b>=33,j=null!==(n=t.sunElevation)&&void 0!==n?n:null,P={clear:1,partly:1,cloudy:.6,overcast:.35,storm:.25,fog:.3}[r.sky]*(null!==h?.8:1),E=null!==j&&isFinite(j)&&j>=-4&&j<=8?Pt(jt(1-Math.abs(j-2)/8,0,1)*P):0,M=null!==(a=t.minutesSinceRain)&&void 0!==a?a:null,D=!t.night&&null===h&&null!==M&&M>=0&&M<=40&&null!==j&&j>=3&&j<=42&&"overcast"!==r.sky&&"storm"!==r.sky&&"fog"!==r.sky?Pt(.6*(1-M/40)):0,N=null!==t.cloudFraction&&["clear","partly","cloudy","overcast"].includes(r.sky),V={clear:.66,partly:.66,cloudy:.7,overcast:.65,storm:.62,fog:.35}[r.sky],C=Pt(N?.32+.38*jt(t.cloudFraction,0,1):V),T=null!==(s=t.lightningKm)&&void 0!==s?s:null,F=null!==T&&isFinite(T)&&T>=0,A=r.storm&&l,O=A||F,U=F?jt(.85-T/55,.2,.65):0,L=F?jt(6+T/4,7,18):1/0,W="clear"===r.sky||"partly"===r.sky;return{night:t.night,sky:r.sky,clouds:r.clouds[l?1:0],cloudOpacity:C,driftSeconds:u,rain:h,snow:g,hail:v,blizzard:m,freezing:x,frost:$,heat:S,golden:E,goldenMorning:!0===t.sunMorning,rainbow:D,fog:r.fog||m,fogOpacity:w,tint:r.dust?"dust":"plain",stars:t.night&&W,flash:O,flashPeak:O?Pt(Math.max(A?.65:0,U)):0,flashSeconds:O?Pt(Math.min(A?9:1/0,L)):0,glow:!t.night&&"clear"===r.sky}}const Mt=[{y:6,w:64,speed:1,start:12},{y:78,w:52,speed:1.35,start:58},{y:36,w:58,speed:.8,start:34}];const Dt="#1c1c1c";function Nt(t,e,i,o){let n=o;const a=()=>(n=(1664525*n+1013904223)%4294967296,n/4294967296);return Array.from({length:t},()=>[a()*e,a()*i,a()])}const Vt=(t,e,i)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${e}" viewBox="0 0 ${t} ${e}">${i}</svg>`)}")`,Ct=Vt(160,200,Nt(30,160,200,7).map(([t,e,i])=>`<line x1="${t.toFixed(1)}" y1="${e.toFixed(1)}" x2="${t.toFixed(1)}" y2="${(e+9+20*i).toFixed(1)}" stroke="rgb(150,176,226)" stroke-opacity="${(.3+.55*i).toFixed(2)}" stroke-width="${(.8+.6*i).toFixed(1)}" stroke-linecap="round"/>`).join("")),Tt=Vt(96,130,Nt(22,96,130,21).map(([t,e,i])=>`<line x1="${t.toFixed(1)}" y1="${e.toFixed(1)}" x2="${t.toFixed(1)}" y2="${(e+6+11*i).toFixed(1)}" stroke="rgb(150,176,226)" stroke-opacity="${(.25+.45*i).toFixed(2)}" stroke-width="0.8" stroke-linecap="round"/>`).join("")),Ft=Vt(200,200,Nt(26,200,200,33).map(([t,e,i])=>`<circle cx="${t.toFixed(1)}" cy="${e.toFixed(1)}" r="${(.9+1.4*i).toFixed(1)}" fill="rgb(255,255,255)" fill-opacity="${(.7+.3*i).toFixed(2)}" stroke="rgb(120,140,172)" stroke-opacity="0.45" stroke-width="0.6"/>`).join("")),At=Vt(130,130,Nt(18,130,130,55).map(([t,e,i])=>`<circle cx="${t.toFixed(1)}" cy="${e.toFixed(1)}" r="${(.6+.9*i).toFixed(1)}" fill="rgb(255,255,255)" fill-opacity="${(.6+.3*i).toFixed(2)}" stroke="rgb(120,140,172)" stroke-opacity="0.4" stroke-width="0.5"/>`).join("")),Ot=Vt(160,200,Nt(30,160,200,7).map(([t,e,i],o)=>o%5==0?`<circle cx="${t.toFixed(1)}" cy="${e.toFixed(1)}" r="1.1" fill="rgb(235,248,255)" fill-opacity="0.95" stroke="rgb(110,160,205)" stroke-opacity="0.5" stroke-width="0.5"/>`:`<line x1="${t.toFixed(1)}" y1="${e.toFixed(1)}" x2="${t.toFixed(1)}" y2="${(e+8+14*i).toFixed(1)}" stroke="rgb(140,190,235)" stroke-opacity="${(.4+.5*i).toFixed(2)}" stroke-width="${(.8+.4*i).toFixed(1)}" stroke-linecap="round"/>`).join("")),Ut=Vt(96,130,Nt(22,96,130,21).map(([t,e,i])=>`<line x1="${t.toFixed(1)}" y1="${e.toFixed(1)}" x2="${t.toFixed(1)}" y2="${(e+5+8*i).toFixed(1)}" stroke="rgb(150,195,235)" stroke-opacity="${(.3+.4*i).toFixed(2)}" stroke-width="0.8" stroke-linecap="round"/>`).join("")),Lt=Vt(140,180,Nt(11,140,180,77).map(([t,e,i])=>`<circle cx="${t.toFixed(1)}" cy="${e.toFixed(1)}" r="${(1.4+1.4*i).toFixed(1)}" fill="rgb(245,250,255)" fill-opacity="0.9" stroke="rgb(110,135,170)" stroke-opacity="0.55" stroke-width="0.7"/>`).join("")),Wt=Vt(200,140,Nt(11,200,140,311).map(([t,e,i])=>{const o=(2.2+2.6*i).toFixed(1);return`<path d="M${t.toFixed(1)} ${(e-+o).toFixed(1)} L${(t+.5).toFixed(1)} ${(e-.5).toFixed(1)} L${(t+ +o).toFixed(1)} ${e.toFixed(1)} L${(t+.5).toFixed(1)} ${(e+.5).toFixed(1)} L${t.toFixed(1)} ${(e+ +o).toFixed(1)} L${(t-.5).toFixed(1)} ${(e+.5).toFixed(1)} L${(t-+o).toFixed(1)} ${e.toFixed(1)} L${(t-.5).toFixed(1)} ${(e-.5).toFixed(1)} Z" fill="rgb(225,243,255)" fill-opacity="${(.7+.3*i).toFixed(2)}" stroke="rgb(110,160,205)" stroke-opacity="0.35" stroke-width="0.4"/>`}).join("")),Rt=Vt(240,160,Nt(15,240,160,91).map(([t,e,i])=>`<circle cx="${t.toFixed(1)}" cy="${e.toFixed(1)}" r="${(.5+.9*i).toFixed(1)}" fill="rgba(255,255,255,0.95)"/>`).join("")),Bt=Vt(180,130,Nt(11,180,130,123).map(([t,e,i])=>`<circle cx="${t.toFixed(1)}" cy="${e.toFixed(1)}" r="${(.4+.7*i).toFixed(1)}" fill="rgba(210,225,255,0.9)"/>`).join("")),Ht=`\n.fx {\n  position: absolute; inset: 0; overflow: hidden; pointer-events: none; border-radius: inherit;\n  z-index: 0; contain: paint; isolation: isolate;\n  /* a cloud is a little of the text colour in the card's own background: lighter than the card in a\n     dark theme, darker in a light one, and never a white that the text has to be read against */\n  --fx-ink: var(--primary-text-color, #fff);\n  --fx-bg: var(--ha-card-background, var(--card-background-color, #1c1c1c));\n  --fx-cloud: color-mix(in srgb, var(--fx-ink) 38%, var(--fx-bg));\n  /* the card's own colour, darkened, for a tint of the sky; and a fog, which is cloud on the ground */\n  --fx-dim: color-mix(in srgb, #000 55%, var(--fx-bg));\n  --fx-fog: color-mix(in srgb, var(--fx-ink) 30%, var(--fx-bg));\n  --fx-rain-1: ${Ct}; --fx-rain-2: ${Tt};\n  --fx-snow-1: ${Ft}; --fx-snow-2: ${At};\n  --fx-stars-1: ${Rt}; --fx-stars-2: ${Bt};\n  --fx-hail: ${Lt}; --fx-frost: ${Wt};\n}\n.fx[data-freezing] { --fx-rain-1: ${Ot}; --fx-rain-2: ${Ut}; }\n.fx[data-blizzard] { --fx-fog: color-mix(in srgb, var(--fx-ink) 46%, var(--fx-bg)); }\n.fx[data-tint="dust"] { --fx-fog: color-mix(in srgb, #b8935a 42%, var(--fx-bg)); }\n.fx[data-night] { --fx-cloud: color-mix(in srgb, #000 22%, color-mix(in srgb, var(--fx-ink) 38%, var(--fx-bg))); }\n.fx[data-sky="overcast"] { --fx-cloud: color-mix(in srgb, var(--fx-ink) 36%, var(--fx-bg)); }\n.fx[data-sky="overcast"][data-night] { --fx-cloud: color-mix(in srgb, #000 30%, color-mix(in srgb, var(--fx-ink) 35%, var(--fx-bg))); }\n.fx[data-sky="storm"] { --fx-cloud: color-mix(in srgb, #000 12%, color-mix(in srgb, var(--fx-ink) 30%, var(--fx-bg))); }\n.fx[data-sky="storm"][data-night] { --fx-cloud: color-mix(in srgb, #000 24%, color-mix(in srgb, var(--fx-ink) 30%, var(--fx-bg))); }\n.fx > * { position: absolute; }\n/* Behind the top part the layer does not stop at the section, which would show as a box:\n   it reaches past it to the edges of the card, which clips it, and fades out downwards. */\n.fx-overview {\n  inset: -14px -28px 0 -28px;\n  -webkit-mask-image: linear-gradient(to bottom, #000 55%, transparent 100%);\n  mask-image: linear-gradient(to bottom, #000 55%, transparent 100%);\n}\n/* That reach is for a host that is the first section. When another section is above it (a warning, say), the layer must not go up over it: it\n   began in the middle of the warning's bar and cut it. It starts at the host then, and fades in at the top instead of starting at an edge. */\n.fx-host:not(:first-child) > .fx-overview {\n  inset-block-start: 0;\n  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 16px, #000 55%, transparent 100%);\n  mask-image: linear-gradient(to bottom, transparent 0, #000 16px, #000 55%, transparent 100%);\n}\n\n.fx-sky { inset: 0; }\n.fx[data-night] .fx-sky { background: linear-gradient(180deg, color-mix(in srgb, var(--fx-dim) 45%, transparent), transparent 88%); }\n.fx[data-sky="overcast"] .fx-sky { background: linear-gradient(180deg, color-mix(in srgb, var(--fx-dim) 22%, transparent), transparent 85%); }\n.fx[data-sky="overcast"][data-night] .fx-sky { background: linear-gradient(180deg, color-mix(in srgb, var(--fx-dim) 48%, transparent), transparent 90%); }\n.fx[data-sky="storm"] .fx-sky { background: linear-gradient(180deg, color-mix(in srgb, var(--fx-dim) 40%, transparent), transparent 90%); }\n.fx[data-sky="fog"] .fx-sky { background: color-mix(in srgb, var(--fx-fog) 22%, transparent); }\n\n.fx-glow {\n  inset: 0; opacity: 0.7;\n  background: radial-gradient(ellipse 60% 70% at 85% 6%, rgba(255, 214, 120, 0.5), rgba(255, 214, 120, 0) 70%);\n}\n.fx-stars {\n  inset: 0; background-image: var(--fx-stars-1); background-size: 240px 160px;\n  -webkit-mask-image: linear-gradient(#000, transparent 92%); mask-image: linear-gradient(#000, transparent 92%);\n}\n.fx-stars-2 { background-image: var(--fx-stars-2); background-size: 180px 130px; background-position: 60px 40px; }\n\n.fx-cloud {\n  top: var(--y); left: 0; width: var(--w); aspect-ratio: 2.6 / 1; opacity: var(--fx-cloud-op);\n  transform: translate3d(var(--x0), 0, 0);\n  background:\n    radial-gradient(closest-side, var(--fx-cloud), transparent) 0% 52% / 42% 62% no-repeat,\n    radial-gradient(closest-side, var(--fx-cloud), transparent) 20% 14% / 44% 80% no-repeat,\n    radial-gradient(closest-side, var(--fx-cloud), transparent) 46% 30% / 40% 72% no-repeat,\n    radial-gradient(closest-side, var(--fx-cloud), transparent) 64% 56% / 38% 60% no-repeat,\n    radial-gradient(closest-side, var(--fx-cloud) 25%, transparent) 8% 74% / 92% 38% no-repeat;\n}\n\n.fx-fog {\n  left: 0; width: 200%; background-repeat: repeat-x; background-size: 50% 100%;\n  background-image: linear-gradient(90deg, transparent, color-mix(in srgb, var(--fx-fog) 55%, transparent) 45%, transparent 100%);\n}\n.fx-fog {\n  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 32%, #000 68%, transparent);\n  mask-image: linear-gradient(to bottom, transparent, #000 32%, #000 68%, transparent);\n}\n.fx-fog { opacity: var(--fog-op, 1); }\n.fx-fog:not(.fx-fog-2) { top: 26%; height: 52%; }\n.fx-fog-2 { top: 50%; height: 56%; }\n\n.fx-rain-wrap { inset: -30%; transform: rotate(var(--fx-slant)); }\n.fx-rain, .fx-snow, .fx-hail {\n  left: 0; right: 0; opacity: var(--op);\n  background-repeat: repeat;\n}\n.fx-rain-1 { --tile-w: 160px; --tile-h: 200px; background-image: var(--fx-rain-1); }\n.fx-rain-2 { --tile-w: 96px; --tile-h: 130px; background-image: var(--fx-rain-2); }\n.fx-snow-rot { inset: -30%; transform: rotate(var(--fx-snow-slant, 0deg)); }\n.fx-snow-wrap { position: absolute; inset: 0; }\n.fx-snow-1 { --tile-w: 200px; --tile-h: 200px; background-image: var(--fx-snow-1); }\n.fx-snow-2 { --tile-w: 130px; --tile-h: 130px; background-image: var(--fx-snow-2); }\n.fx-hail { --tile-w: 140px; --tile-h: 180px; background-image: var(--fx-hail); }\n.fx-hail-wrap { inset: -10% -10% 0 -10%; }\n.fx-rain, .fx-snow, .fx-hail {\n  top: calc(var(--tile-h) * -1); height: calc(100% + var(--tile-h));\n  background-size: var(--tile-w) var(--tile-h);\n}\n\n.fx-frost {\n  inset: 0; background-image: var(--fx-frost); background-size: 200px 140px;\n  -webkit-mask-image: linear-gradient(#000, transparent 90%); mask-image: linear-gradient(#000, transparent 90%);\n}\n.fx-heat {\n  left: 0; right: 0; bottom: 0; height: 70%;\n  background: linear-gradient(to top, color-mix(in srgb, #ff9a3c 24%, transparent), transparent);\n}\n.fx-golden {\n  inset: 0; opacity: var(--g);\n  background: linear-gradient(to top, color-mix(in srgb, #ff8a3d 34%, transparent), color-mix(in srgb, #ff7a50 14%, transparent) 38%, transparent 72%);\n}\n.fx-golden[data-morning] {\n  background: linear-gradient(to top, color-mix(in srgb, #ff7aa8 30%, transparent), color-mix(in srgb, #ffb36b 13%, transparent) 38%, transparent 72%);\n}\n/* a rainbow is a ring of colours, half of which shows: an ellipse as wide as the box and twice as high as it is */\n.fx-rainbow {\n  left: 8%; width: 84%; top: 10px; aspect-ratio: 2 / 1; opacity: var(--rb);\n  background: radial-gradient(ellipse 50% 100% at 50% 100%, transparent 60%,\n    rgba(255, 70, 70, 0.55) 61%, rgba(255, 160, 50, 0.55) 64%, rgba(255, 235, 70, 0.5) 67%,\n    rgba(80, 200, 110, 0.5) 70%, rgba(60, 150, 255, 0.5) 73%, rgba(140, 90, 220, 0.5) 76%, transparent 78%);\n}\n.fx-flash {\n  inset: 0; opacity: 0;\n  background: radial-gradient(ellipse 70% 60% at 50% 14%, rgba(255, 255, 255, var(--flash-peak, 0.85)), rgba(210, 225, 255, 0) 75%);\n}\n\n@keyframes fx-drift {\n  from { transform: translate3d(-90%, 0, 0); }\n  to { transform: translate3d(160%, 0, 0); }\n}\n@keyframes fx-fall {\n  from { transform: translate3d(0, calc(var(--tile-h) * -1), 0); }\n  to { transform: translate3d(0, 0, 0); }\n}\n@keyframes fx-sway {\n  from { transform: translate3d(calc(var(--fx-sway) * -1), 0, 0); }\n  to { transform: translate3d(var(--fx-sway), 0, 0); }\n}\n@keyframes fx-twinkle {\n  from { opacity: 0.35; }\n  to { opacity: 1; }\n}\n@keyframes fx-breathe {\n  from { opacity: 0.5; }\n  to { opacity: 0.85; }\n}\n@keyframes fx-flash {\n  0%, 91% { opacity: 0; }\n  92% { opacity: 1; }\n  93.5% { opacity: 0.14; }\n  95% { opacity: 0.7; }\n  97.5% { opacity: 0; }\n  100% { opacity: 0; }\n}\n@keyframes fx-fogdrift {\n  from { transform: translate3d(0, 0, 0); }\n  to { transform: translate3d(-50%, 0, 0); }\n}\n\n@media (prefers-reduced-motion: no-preference) {\n  .fx-cloud { animation: fx-drift var(--dur) linear infinite; animation-delay: var(--delay); will-change: transform; transition: opacity 4s linear; }\n  .fx-rain, .fx-snow { animation: fx-fall var(--fall) linear infinite; will-change: transform; transition: opacity 2s linear; }\n  .fx-rain-wrap { transition: transform 3s ease-out; }\n  .fx-snow-wrap { animation: fx-sway 4.5s ease-in-out infinite alternate; will-change: transform; }\n  .fx-snow-rot { transition: transform 3s ease-out; }\n  .fx-hail { animation: fx-fall var(--fall) linear infinite; will-change: transform; }\n  .fx-frost { animation: fx-twinkle 3.5s ease-in-out infinite alternate; }\n  .fx-heat { animation: fx-breathe 6s ease-in-out infinite alternate; }\n  .fx-golden, .fx-rainbow { transition: opacity 20s linear; }\n  .fx-stars { animation: fx-twinkle 5s ease-in-out infinite alternate; }\n  .fx-stars-2 { animation-duration: 7s; animation-delay: -2s; }\n  .fx-glow { animation: fx-breathe 9s ease-in-out infinite alternate; }\n  .fx-flash { animation: fx-flash 10s linear infinite; }\n  .fx-fog { animation: fx-fogdrift 70s linear infinite; will-change: transform; }\n  .fx-fog-2 { animation-duration: 110s; animation-direction: reverse; }\n}\n\n/* what the effect sits behind must sit above it */\n.fx-host { position: relative; }\n.fx-host > :not(.fx) { position: relative; z-index: 1; }\n`,It=(t,e,i,o)=>t.connection.subscribeMessage(o,{type:"weather/subscribe_forecast",forecast_type:i,entity_id:e}),qt="2.7.1-beta.1",Kt=Object.freeze({l1:"forecast_max",l2:"forecast_min",l3:"wind",l4:"pressure",l5:"sun_next",l6:"remove",l7:"remove",l8:"remove",r1:"popforecast",r2:"humidity",r3:"uv_summary",r4:"moon",r5:"sun_following",r6:"remove",r7:"remove",r8:"remove"}),Zt=["warnings","overview","extended","slots","daily_forecast","charts"],Gt={en:{sager:{sky_clear:"The sky is clear",sky_partly:"Cloud is broken",sky_cloudy:"The sky is cloudy",sky_overcast:"The sky is overcast",temp_label:"Temperature:",wind_label:"Wind:",A:"Fair",B:"Fair and warmer",C:"Fair and cooler",D:"Unsettled",E:"Unsettled and warmer",F:"Unsettled and cooler",G:"Increasing cloud, then precipitation",H:"Increasing cloud, then precipitation; warmer",J:"Showers",K:"Showers and warmer",L:"Showers and cooler",M:"Precipitation",N:"Precipitation and warmer",P:"Precipitation, turning cooler; improving within 24 hours",R:"Precipitation, improving within 12 hours",S:"Precipitation, improving within 12 hours; cooler",T:"Precipitation, improving within 6 hours",U:"Precipitation, improving within 6 hours; cooler",W:"Precipitation, then fair within 6 hours; cooler",X:"Unsettled, then fair",Y:"Unsettled, then fair within 6 hours; cooler",wind_D:"Easing",wind_N:"Probably increasing",wind_S:"Strong, possibly gale force",wind_U:"Little change",temp_warmer:"Warmer",temp_cooler:"Cooler",temp_steady:"Little change"},warning:{type_1:"Wind",type_2:"Snow and ice",type_3:"Thunderstorms",type_4:"Fog",type_5:"High temperatures",type_6:"Low temperatures",type_7:"Coastal event",type_8:"Forest fire",type_9:"Avalanches",type_10:"Rain",type_11:"Flooding",type_12:"Flooding",type_13:"Rain and flooding",type_14:"Marine hazard",type_15:"Drought",level_2:"Yellow warning",level_3:"Orange warning",level_4:"Red warning",until:"until",join:" + ",lower_after_level:"no"},zambrettiLong:{a:"The weather will remain settled and fair.",b:"Fair weather is expected.",c:"The weather is expected to clear and become fair.",d:"Fair at first, but gradually becoming less settled.",e:"Mostly fair with a chance of passing showers.",f:"Mostly fair weather with a tendency to improve.",g:"Mostly fair, with possible showers early on.",h:"Mostly fair, with showers expected later.",i:"Showers at first, then the weather will improve.",j:"Changeable weather with a tendency to improve.",k:"Mostly fair, but showers are likely.",l:"Rather unsettled weather, clearing later on.",m:"Unsettled weather that will probably improve.",n:"Showers alternating with bright intervals.",o:"Showers, with the weather gradually worsening.",p:"Changeable weather with some rain in places.",q:"Unsettled weather with short fair intervals.",r:"Unsettled weather, with rain expected later.",s:"Unsettled weather with rain at times.",t:"Very unsettled weather.",u:"Occasional rain with worsening conditions.",v:"Rain at times, the weather remains very unsettled.",w:"Frequent spells of rain throughout.",x:"Rainy and very unsettled weather.",y:"Stormy weather with a chance of improvement.",z:"Stormy weather with heavy rain.",rising:"The pressure is rising.",steady:"The pressure is steady.",falling:"The pressure is falling."},zambretti:{a:"Settled fair",b:"Fair weather",c:"Becoming fair",d:"Fair, becoming less settled",e:"Fair, possible showers",f:"Mostly fair, improving",g:"Mostly fair, possible showers early",h:"Mostly fair, showers later",i:"Showery early, improving",j:"Changeable, improving",k:"Mostly fair, showers likely",l:"Rather unsettled, clearing later",m:"Unsettled, probably improving",n:"Showery, bright intervals",o:"Showery, becoming less settled",p:"Changeable, some rain",q:"Unsettled, short fair intervals",r:"Unsettled, rain later",s:"Unsettled, some rain",t:"Very unsettled",u:"Occasional rain, worsening",v:"Rain at times, very unsettled",w:"Rain at frequent intervals",x:"Rain, very unsettled",y:"Stormy, may improve",z:"Stormy, much rain"},editor:{overview_section:"Overview",extended_section:"Extended",extended_separator:"Each source on its own line",extended_separator_hint:"Otherwise several sources run together into one paragraph",warnings_section:"Warnings",entity_hourly:"Hourly weather entity",hourly_wind:"Show wind",hourly_wind_hint:"Speed under each hour",hourly_precipitation_hint:"Only under hours expecting some",hourly_precipitation:"Show rainfall",hourly_pop:"Show chance of rain",hourly_pop_hint:"A percentage under the hours where rain is possible",all_entities:"Offer every entity in the lists",all_entities_hint:"The lists offer what each field can read (a temperature sensor for a temperature). Turn on to see every sensor.",hourly_shade_night_hint:"Worked out from the sun's position, not read from a sensor",hourly_shade_night:"Shade the night hours",hourly_forecast_step_hint:"Take every nth hour — 3 turns 24 hours into eight columns",hourly_group:"Combine the hours in a step",hourly_group_hint:"Rainfall is added up, and the strongest wind and the worst weather win. Off: every nth hour is taken",hourly_forecast_step:"Step (hours)",hourly_heading:"Hourly forecast",entity_hourly_hint:"A weather entity that supports hourly forecasts — often a different provider from the one used for the days",hourly_switch_hint:"With the Daily Forecast switch also on, a pair of tabs lets you choose; with it off, only the hours show.",hourly_forecast_hours:"Hours to show",hourly_forecast_hours_hint:"1 to 48",entity_warning:"Warning entity",entity_lightning_distance:"Lightning distance entity",entity_lightning_azimuth:"Lightning bearing entity",lightning_max_distance:"Warn within ({unit})",lightning_max_distance_hint:"Storms further away than this are ignored. Default {default}.",entity_lightning_hint:"A strike detector adds a row of its own when a storm is close, coloured by distance: red within 15 km, amber to 30. Leave empty to ignore lightning.",entity_solar_radiation:"Solar radiation entity",cloud_min_elevation_am:"Min sun elevation, morning",cloud_min_elevation_pm:"Min sun elevation, evening",cloud_min_elevation_hint:"Below these the sky is not measured — raise the side where a building or tree shades the sensor. Default 10° each.",entity_solar_radiation_hint:"Pyranometer in W/m² — cloud cover is derived from it during daylight",entity_cloud_cover:"Cloud cover entity (night fallback)",entity_rain_rate:"Rain rate entity",entity_dew_point:"Dew point entity",show_comfort:"Show how the air feels",show_comfort_hint:"A word under the apparent temperature, from the dew point: dry, comfortable, muggy",entity_uv_index:"UV index entity",entity_pm25:"PM2.5 sensor (µg/m³)",entity_pm10:"PM10 sensor (µg/m³)",air_warning:"Warn when the air is poor",air_warning_hint:"A row when PM2.5 or PM10 is poor or worse by the European air quality index. Above 90% humidity it adds that it may be fog, which cheap sensors read as dust.",air_decimals:"Decimals for air quality",entity_rain_rate_hint:"In mm/h - a gauge reporting rain overrides a provider claiming clear sky",cloud_cover_oktas:"Show oktas instead of percent",cloud_overrides_icon:"Measurement corrects the icon",cloud_overrides_icon_hint:"Only when the two flatly disagree — clear sky claimed under heavy cloud, or overcast under full sun",entity_warning_hint:"A MeteoAlarm (or compatible) binary sensor — the row appears only while a warning is active",warning_show_expiry:"Show expiry time",slots_section:"Slots",daily_forecast_section:"Daily forecast",wind_bearing_icon:"Wind bearing arrow icon",slot_tap_more_info:"Tap on value opens history",moon_icon_only:"Moon phase: icon only",local_forecast:"Local forecast",sections_heading:"Sections of the card",topics_heading:"Settings by topic",topic_appearance:"Appearance",topic_warnings:"Warnings",topic_sky:"Sky and rain from sensors",topic_local_forecast:"Local forecast",topic_card:"Card and language",hint_warnings:"Severe weather and lightning nearby",hint_overview:"The weather now and today's forecast",hint_extended:"Today's forecast as text, with UV and fire danger",hint_slots:"Readings in two columns: wind, pressure, humidity…",hint_daily_forecast:"The coming days: weather, temperatures, rain, wind",hint_hourly_forecast:"The coming hours: weather, temperature, rain, wind",hint_charts:"Temperature and rain by day",hint_topic_appearance:"Icons, weather effects and how the numbers show",hint_topic_warnings:"Source, lightning, style and fire danger",hint_topic_sky:"The sun and rain sensors that correct the icon",hint_topic_local_forecast:"A forecast of its own from the barometer, wind and sky",hint_topic_card:"Title, language and time format",interactions:"Interactions",group_days:"The days",group_icons:"Icons",group_effects:"Weather effects",group_overview:"Overview",group_numbers:"Numbers",group_readings:"Readings",group_fire_danger:"Fire danger",group_barometer:"Barometer",colour_fire_danger_slots:"Colour the fire danger in the slots",colour_fire_danger_daily:"Colour the fire danger in the daily forecast",choose_fire_danger_first:"Choose a fire danger entity first",entity_uv_today:"UV forecast (today)",entity_fire_today:"Fire danger (today)",daily_forecast_date:"Show date next to day",local_forecast_verbose:"Verbose forecast text",forecast_altitude:"Station altitude (m)",forecast_algorithm:"Forecast algorithm",forecast_algorithm_hint:"Sager also reads the sky and how the wind has turned, so it can call an overcast morning cloudy where Zambretti calls it fine",entity_wind_bearing_6h:"Wind bearing six hours ago",entity_wind_bearing_6h_hint:"A statistics helper over your wind direction sensor — Sager needs the change, which a dashboard cannot remember",forecast_altitude_hint:"Leave empty if the sensor reports relative (sea-level) pressure",forecast_altitude_relative:"A relative barometer reads about 1013 hPa on an average day, whatever the height.",forecast_altitude_use_ha:"Use {n} m from Home Assistant",trend_window:"Pressure trend window (h)",trend_window_hint:"Must match the time window of your Derivative helper — default 3",compact_slots:"Compact slot labels",sun_overrides_icon:"Day/night icon from sun",show_static_icons:"Show static icons",time_format:"Time format",locale:"Locale",icon_pack:"Icon pack",effects:"Weather effects",effects_off:"Off",effects_subtle:"Subtle",effects_full:"Full",effects_area:"Where the effects show",effects_area_overview:"Top part of the card",effects_area_card:"Whole card",effects_hint:"Clouds, rain, snow, stars, fog and lightning behind the card, drawn from the icon the card has chosen. Nothing moves if the device is set to reduce motion",warning_style:"Warnings style",warning_style_soft:"Soft",warning_style_classic:"Classic",opt_default:"Default",opt_locale_auto:"Auto (browser)",tap_action:"Tap action",hold_action:"Hold action",double_tap_action:"Double-tap action",icon_path:"Icon path",icon_path_hint:"Use {condition} as placeholder — e.g. /local/icons/{condition}.svg",overview_layout:"Overview layout",condition_alignment:"Condition text alignment",align_left:"Left",align_center:"Centre",align_right:"Right",card_title_1:"Card title text line 1",card_title_2:"Card title text line 2",entity_temperature:"Current temperature",entity_apparent_temp:"Apparent temperature",entity_forecast_icon:"Forecast icon",entity_forecast_icon_1:"Forecast icon 1",entity_summary:"Forecast summary",entity_summary_1:"Forecast summary 1",entity_extended:"Extended forecast",entity_extended_1:"Extended forecast 1",use_attribute:"Use attribute",attribute:"Attribute",slot_l1:"Slot left 1",slot_l2:"Slot left 2",slot_l3:"Slot left 3",slot_l4:"Slot left 4",slot_l5:"Slot left 5",slot_l6:"Slot left 6",slot_l7:"Slot left 7",slot_l8:"Slot left 8",slot_r1:"Slot right 1",slot_r2:"Slot right 2",slot_r3:"Slot right 3",slot_r4:"Slot right 4",slot_r5:"Slot right 5",slot_r6:"Slot right 6",slot_r7:"Slot right 7",slot_r8:"Slot right 8",slot_opt_humidity:"Current humidity",slot_opt_rainfall:"Today's recorded rainfall",slot_opt_rain_rate:"How hard it is raining now",slot_opt_uv_index:"Measured UV index",slot_opt_pm25:"Particulates PM2.5",slot_opt_pm10:"Particulates PM10",slot_opt_pressure:"Current air pressure",slot_opt_wind:"Current wind",slot_opt_wind_gust:"Current wind gust",slot_opt_wind_kt:"Current wind in knots",slot_opt_visibility:"Current visibility",slot_opt_observed_max:"Today's observed max",slot_opt_observed_min:"Today's observed min",slot_opt_forecast_max:"Today's forecast max",slot_opt_forecast_min:"Today's forecast min",slot_opt_temp_next:"Next min/max temperature",slot_opt_temp_following:"Following min/max temperature",slot_opt_temp_maximums:"Observed/forecast max",slot_opt_temp_minimums:"Observed/forecast min",slot_opt_sun_next:"Next sunrise or sunset",slot_opt_sun_following:"Following sunrise or sunset",slot_opt_moon:"Moon phase",slot_opt_cloud_cover:"Cloud cover",slot_opt_pop:"Chance of rain",slot_opt_popforecast:"Rain forecast",slot_opt_possible_today:"Today's forecast rain",slot_opt_possible_tomorrow:"Tomorrow's forecast rain",slot_opt_uv_summary:"Today's UV forecast",slot_opt_fire_danger:"Today's fire danger",slot_opt_custom:"Custom entity {n}",slot_opt_empty:"Blank slot",slot_opt_remove:"Remove slot",whats_new_title:"New in 2.7",whats_new_body:"The weather can move behind the card, the icons can be photographs, and the air quality has slots of its own. Try the first two here: nothing is saved until you press {save}.",whats_new_tried:"This card now has the photoreal icons and the light weather effects. Press {save} to keep them, or Undo.",whats_new_save:"Save",whats_new_try:"Try it",whats_new_undo:"Undo",whats_new_hide:"Don't show again",badge_new:"New",badge_new_count:"{n} new",today_temp_decimals:"Today's temperature decimals",today_rain_decimals:"Today's rainfall decimals",forecast_temp_decimals:"Forecast temperature decimals",pressure_decimals:"Pressure decimals",wind_decimals:"Wind decimals",wind_decimals_hint:"Useful in m/s, where whole numbers are coarse",show_separator:"Show separator",show_temp_decimals:"Show temperature decimals",entity_humidity:"Humidity",entity_pressure:"Atmospheric pressure",entity_pressure_trend:"Pressure trend (optional: a Derivative or Trend sensor)",entity_pop:"Chance of rain",entity_pos:"Possible rain today",entity_2day_pos:"Possible rain tomorrow",entity_rainfall:"Today's rain",entity_fire_danger:"Fire danger",entity_uv_summary:"UV alert summary",entity_sun:"Sun",entity_moon:"Moon phase entity",entity_visibility:"Visibility",entity_wind_speed:"Wind speed",entity_wind_bearing:"Wind bearing",entity_wind_gust:"Wind gust",entity_wind_speed_kt:"Wind speed (kt)",entity_wind_gust_kt:"Wind gust (kt)",entity_update_time:"Update time",update_time_prefix:"Update time prefix",entity_observed_max:"Observed max",entity_observed_min:"Observed min",entity_forecast_max:"Forecast max",entity_forecast_max_1:"Forecast max 1",entity_forecast_min:"Forecast min",entity_forecast_min_1:"Forecast min 1",entity_temp_next:"Temp next",entity_temp_next_label:"Temp next label",entity_temp_following:"Temp following",entity_temp_fol_label:"Temp following label",entity_fire_danger_1:"Fire danger 1",entity_pop_1:"Forecast chance of rain 1",entity_pos_1:"Forecast possible rain 1",custom1_value:"Custom 1 value",custom2_value:"Custom 2 value",custom3_value:"Custom 3 value",custom4_value:"Custom 4 value",custom1_icon:"Custom 1 icon",custom2_icon:"Custom 2 icon",custom3_icon:"Custom 3 icon",custom4_icon:"Custom 4 icon",custom1_units:"Custom 1 units",custom2_units:"Custom 2 units",custom3_units:"Custom 3 units",custom4_units:"Custom 4 units",custom1_label:"Custom 1 label (optional)",custom2_label:"Custom 2 label (optional)",custom3_label:"Custom 3 label (optional)",custom4_label:"Custom 4 label (optional)",weather_entity:"Weather entity with forecasts",forecast_type:"Forecast type",daily_forecast_layout:"Daily forecast layout",daily_forecast_days:"Daily forecast days",daily_extended_days:"Daily extended days",show_forecast_pop:"Show precipitation probability in forecast",show_forecast_wind:"Show wind in forecast",show_gust_in_wind:"Show gust in wind slot",include_today:"Include today in forecast",show_temp_chart:"Show temperature chart",show_precip_chart:"Show precipitation chart",precip_chart_min:"Rain scale, at least",precip_chart_min_hint:"Bars are drawn against at least this much rain, so a little rain is a short bar. Empty: 10 mm (0.4 in). 0: against the wettest day.",chart_height:"Chart height",chart_height_hint:"The height of the chart in pixels; the labels grow with it. Empty: 75.",forecast_tooltips:"Enable forecast tooltips",charts_section:"Charts",opt_daily:"Daily",opt_twice_daily:"Twice daily",opt_horizontal:"Horizontal",opt_vertical:"Vertical",opt_complete:"Complete",opt_observations:"Observations",opt_forecast:"Forecast",opt_title_only:"Title only",opt_system:"System",opt_12hour:"12 hour",opt_24hour:"24 hour"},card:{tab_daily:"Daily",tab_hourly:"Hourly",forecast_chance_of_rain:"Chance of rain",forecast_possible_rain:"Possible rain",comfort_dry:"Dry",comfort_pleasant:"Pleasant",comfort_comfortable:"Comfortable",comfort_slightly_humid:"Slightly humid",comfort_humid:"Humid",comfort_muggy:"Muggy",comfort_heavy:"Heavy air",rain_rate:"Rain rate",rain_rate_compact:"Rate",uv_index:"UV index",icons_not_loaded:"The icons did not load ({file}). Reinstall the card, or reload the page.",air_good:"Good",air_fair:"Fair",air_moderate:"Moderate",air_poor:"Poor",air_very_poor:"Very poor",air_extremely_poor:"Extremely poor",air_quality:"Air quality",air_fog:"may be fog",uv_index_compact:"UV",cloud_cover:"Cloud",cloud_compact:"Cloud",uv_rating:"UV",feels_like:"Feels like",observed_max:"Observed Max",observed_min:"Observed Min",obs_max:"Obs Max",obs_min:"Obs Min",forecast_max:"Max",forecast_min:"Min",pos_today:"Forecast",pos_tomorrow:"Tom",temp_max_short:"Max",temp_min_short:"Min",temp_max_hint:"Measured high today, forecast high in brackets",temp_min_hint:"Measured low today, forecast low in brackets",fire_danger:"Fire",gust:"Gust",forecast_max_compact:"Max",forecast_min_compact:"Min",pos_tomorrow_compact:"Tom"},moonPhases:{new_moon:"New Moon",waxing_crescent:"Waxing Crescent",first_quarter:"First Quarter",waxing_gibbous:"Waxing Gibbous",full_moon:"Full Moon",waning_gibbous:"Waning Gibbous",last_quarter:"Last Quarter",waning_crescent:"Waning Crescent"},windDirections:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW","N"]},bg:{sager:{sky_clear:"Облачността е незначителна",sky_partly:"Облачността е разкъсана",sky_cloudy:"Облачността е значителна",sky_overcast:"Облачността е плътна",temp_label:"Температура:",wind_label:"Вятър:",A:"Сухо време",B:"Сухо, затопляне",C:"Сухо, захлаждане",D:"Неустойчиво време",E:"Неустойчиво, затопляне",F:"Неустойчиво, захлаждане",G:"Заоблачаване, по-късно валежи",H:"Заоблачаване, по-късно валежи; затопляне",J:"Превалявания",K:"Превалявания, затопляне",L:"Превалявания, захлаждане",M:"Валежи",N:"Валежи, затопляне",P:"Валежи, захлаждане; подобрение в следващите 24 часа",R:"Валежи, подобрение в следващите 12 часа",S:"Валежи, подобрение в следващите 12 часа; захлаждане",T:"Валежи, подобрение в следващите 6 часа",U:"Валежи, подобрение в следващите 6 часа; захлаждане",W:"Валежи, изясняване в следващите 6 часа; захлаждане",X:"Неустойчиво, по-късно сухо",Y:"Неустойчиво, изясняване в следващите 6 часа; захлаждане",wind_D:"Ще отслабне",wind_N:"Вероятно ще се усили",wind_S:"Силен, на моменти бурен",wind_U:"Без съществена промяна",temp_warmer:"Затопляне",temp_cooler:"Захлаждане",temp_steady:"Без съществена промяна"},warning:{type_1:"Силен вятър",type_2:"Сняг и поледица",type_3:"Гръмотевични бури",type_4:"Мъгла",type_5:"Високи температури",type_6:"Ниски температури",type_7:"Морски явления",type_8:"Горски пожари",type_9:"Лавини",type_10:"Значителни валежи",type_11:"Наводнения",type_12:"Наводнения",type_13:"Валежи и наводнения",type_14:"Опасност в морето",type_15:"Суша",level_2:"Жълт код",level_3:"Оранжев код",level_4:"Червен код",until:"до",join:" и ",lower_after_level:"yes"},zambrettiLong:{a:"Времето ще остане устойчиво и сухо.",b:"Очаква се сухо време.",c:"Очаква се времето да се изясни.",d:"Отначало сухо, но постепенно времето ще става по-неустойчиво.",e:"Предимно сухо, с възможни краткотрайни превалявания.",f:"Предимно сухо време с тенденция към подобрение.",g:"Предимно сухо, отначало са възможни превалявания.",h:"Предимно сухо, по-късно се очакват превалявания.",i:"Отначало превалявания, след това времето ще се подобри.",j:"Променливо време с тенденция към подобрение.",k:"Предимно сухо, но са вероятни превалявания.",l:"Предимно неустойчиво време, по-късно ще се изясни.",m:"Неустойчиво време, което вероятно ще се подобри.",n:"Превалявания с временни разкъсвания на облачността.",o:"Превалявания, времето постепенно ще се влошава.",p:"Променливо време, на места ще превали дъжд.",q:"Неустойчиво време с кратки разкъсвания на облачността.",r:"Неустойчиво време, по-късно се очаква дъжд.",s:"Неустойчиво време, временно ще вали дъжд.",t:"Времето ще бъде много неустойчиво.",u:"Временен дъжд, времето ще се влошава.",v:"Дъжд с прекъсвания, времето остава много неустойчиво.",w:"Чести валежи от дъжд през целия период.",x:"Дъждовно и много неустойчиво време.",y:"Бурно време, възможно е подобрение.",z:"Бурно време със значителни валежи.",rising:"Налягането се повишава.",steady:"Налягането остава без промяна.",falling:"Налягането се понижава."},zambretti:{a:"Устойчиво сухо време",b:"Сухо време",c:"Изясняване",d:"Сухо, постепенно по-неустойчиво",e:"Предимно сухо, възможни превалявания",f:"Предимно сухо, подобрение",g:"Предимно сухо, отначало възможни превалявания",h:"Предимно сухо, по-късно превалявания",i:"Отначало превалявания, по-късно подобрение",j:"Променливо, подобрение",k:"Предимно сухо, вероятни превалявания",l:"Предимно неустойчиво, по-късно изясняване",m:"Неустойчиво, вероятно подобрение",n:"Превалявания, временни прояснявания",o:"Превалявания, постепенно влошаване",p:"Променливо, на места дъжд",q:"Неустойчиво, кратки прояснявания",r:"Неустойчиво, по-късно дъжд",s:"Неустойчиво, временно дъжд",t:"Много неустойчиво време",u:"Временен дъжд, влошаване",v:"Дъжд с прекъсвания, много неустойчиво",w:"Чести валежи от дъжд",x:"Дъждовно, много неустойчиво",y:"Бурно, възможно подобрение",z:"Бурно, значителни валежи"},editor:{overview_section:"Преглед",extended_section:"Разширена",extended_separator:"Всеки източник на нов ред",extended_separator_hint:"Иначе няколко източника се сливат в един абзац",warnings_section:"Предупреждения",entity_hourly:"Обект за почасовата прогноза",hourly_wind:"Показвай вятър",hourly_wind_hint:"Скорост под всеки час",hourly_precipitation_hint:"Само под часовете, в които се очаква",hourly_precipitation:"Показвай валеж",hourly_pop:"Показвай шанс за дъжд",hourly_pop_hint:"Процент под часовете, в които дъждът е възможен",all_entities:"Показвай всички обекти в списъците",all_entities_hint:"Списъците предлагат само това, което полето може да чете (сензор за температура при температура). Включи, за да виждаш всичко.",hourly_shade_night_hint:"Изчислява се по положението на слънцето, не се чете от сензор",hourly_shade_night:"Затъмнявай нощните часове",hourly_forecast_step_hint:"Взима всеки n-ти час — 3 превръща 24 часа в осем колони",hourly_group:"Обединяване на часовете в стъпката",hourly_group_hint:"Валежът се събира, а най-силният вятър и най-лошото време печелят. Изключено: взима се всеки n-ти час",hourly_forecast_step:"Стъпка (часове)",hourly_heading:"Почасова прогноза",entity_hourly_hint:"Обект за времето с почасова прогноза — често друг доставчик от този за дните",hourly_switch_hint:"При включена и Дневна прогноза се появяват табове за избор; при изключена се показват само часовете.",hourly_forecast_hours:"Показвай часове",hourly_forecast_hours_hint:"От 1 до 48",entity_warning:"Сензор за предупреждения",entity_lightning_distance:"Сензор за разстояние до мълния",entity_lightning_azimuth:"Сензор за посока на мълнията",lightning_max_distance:"Предупреждавай до ({unit})",lightning_max_distance_hint:"Бури по-далечни от това се игнорират. По подразбиране {default}.",entity_lightning_hint:"Детекторът добавя свой ред, когато буря е наблизо, оцветен по разстояние: червено до 15 км, оранжево до 30. Остави празно, за да се игнорират мълниите.",entity_solar_radiation:"Сензор за слънчева радиация",cloud_min_elevation_am:"Мин. височина на слънцето, сутрин",cloud_min_elevation_pm:"Мин. височина на слънцето, вечер",cloud_min_elevation_hint:"Под тези стойности небето не се измерва — вдигни страната, от която сграда или дърво засенчва сензора. По подразбиране 10°.",entity_solar_radiation_hint:"Пиранометър в W/m² — облачността се изчислява от него през деня",entity_cloud_cover:"Сензор за облачност (нощем)",entity_rain_rate:"Сензор за интензитет на дъжда",entity_dew_point:"Сензор за точка на оросяване",show_comfort:"Показвай усещането",show_comfort_hint:"Дума под усещаната температура, изведена от точката на оросяване: сухо, комфортно, задушно",entity_uv_index:"Сензор за UV индекс",entity_pm25:"Сензор PM2.5 (µg/m³)",entity_pm10:"Сензор PM10 (µg/m³)",air_warning:"Предупреди при лош въздух",air_warning_hint:"Ред, когато PM2.5 или PM10 е „лошо“ или по-зле по европейския индекс. При влажност над 90% добавя, че може да е от мъглата, която евтините сензори броят за прах.",air_decimals:"Десетични за качеството на въздуха",entity_rain_rate_hint:"В mm/h - отчетен дъжд има предимство пред доставчик, твърдящ ясно небе",cloud_cover_oktas:"Октаси вместо проценти",cloud_overrides_icon:"Измереното коригира иконата",cloud_overrides_icon_hint:"Само при явно несъгласие — ясно при плътна облачност или обратно",entity_warning_hint:"Двоичен сензор от MeteoAlarm (или съвместим) — редът се показва само при активно предупреждение",warning_show_expiry:"Показвай докога важи",slots_section:"Слотове",daily_forecast_section:"Дневна прогноза",wind_bearing_icon:"Стрелка за посока на вятъра",slot_tap_more_info:"Клик върху стойност отваря историята",moon_icon_only:"Лунна фаза: само икона",local_forecast:"Локална прогноза",sections_heading:"Секции на картата",topics_heading:"Настройки по теми",topic_appearance:"Външен вид",topic_warnings:"Предупреждения",topic_sky:"Небе и дъжд от сензорите",topic_local_forecast:"Локална прогноза",topic_card:"Карта и език",hint_warnings:"Опасно време и мълнии наблизо",hint_overview:"Времето сега и прогнозата за днес",hint_extended:"Прогнозата за днес като текст, с UV и пожарна опасност",hint_slots:"Показания в две колони: вятър, налягане, влажност…",hint_daily_forecast:"Следващите дни: време, температури, валежи, вятър",hint_hourly_forecast:"Следващите часове: време, температура, валежи, вятър",hint_charts:"Температура и валежи по дни",hint_topic_appearance:"Икони, ефекти на времето и как се показват числата",hint_topic_warnings:"Източник, мълнии, стил и пожарна опасност",hint_topic_sky:"Сензорите за слънце и дъжд, които поправят иконата",hint_topic_local_forecast:"Собствена прогноза от барометъра, вятъра и небето",hint_topic_card:"Заглавие, език и формат на часа",interactions:"Взаимодействия",group_days:"Дните",group_icons:"Икони",group_effects:"Ефекти на времето",group_overview:"Преглед",group_numbers:"Числа",group_readings:"Показания",group_fire_danger:"Пожарна опасност",group_barometer:"Барометър",colour_fire_danger_slots:"Оцветявай пожарната опасност в слотовете",colour_fire_danger_daily:"Оцветявай пожарната опасност в дневната прогноза",choose_fire_danger_first:"Първо избери обект за пожарна опасност",daily_forecast_date:"Дата до деня",local_forecast_verbose:"Многословна прогноза",forecast_altitude:"Надморска височина (м)",forecast_algorithm:"Алгоритъм за прогноза",forecast_algorithm_hint:"Sager отчита и небето, и завъртането на вятъра, затова може да нарече облачна сутрин облачна, докато Zambretti я нарича хубава",entity_wind_bearing_6h:"Посока на вятъра преди 6 часа",entity_wind_bearing_6h_hint:"Помощник „Статистика“ (Statistics) върху сензора за посока — Sager се нуждае от промяната, а таблото не я помни",forecast_altitude_hint:"Остави празно, ако сензорът дава относително (на морското равнище) налягане",forecast_altitude_relative:"Относителният барометър показва около 1013 hPa в обикновен ден, на каквато и височина да е.",forecast_altitude_use_ha:"Вземи {n} m от Home Assistant",trend_window:"Прозорец на тенденцията (ч)",trend_window_hint:"Трябва да съвпада с времевия прозорец на помощника „Деривативен сензор“ (Derivative) — по подразбиране 3",compact_slots:"Компактни надписи",sun_overrides_icon:"Икона ден/нощ по слънцето",show_static_icons:"Статични икони",time_format:"Формат на часа",locale:"Език",icon_pack:"Пакет с икони",effects:"Ефекти на времето",effects_off:"Изключени",effects_subtle:"Леки",effects_full:"Пълни",effects_area:"Къде се виждат ефектите",effects_area_overview:"Горната част на картата",effects_area_card:"Цялата карта",effects_hint:"Облаци, дъжд, сняг, звезди, мъгла и светкавици зад картата, по иконата, която картата е избрала. Нищо не помръдва, ако устройството е настроено на намалено движение",warning_style:"Стил на предупрежденията",warning_style_soft:"Мек",warning_style_classic:"Класически",opt_default:"По подразбиране",opt_locale_auto:"Автоматично (браузър)",tap_action:"Действие при натискане",hold_action:"Действие при задържане",double_tap_action:"Двойно натискане",icon_path:"Път до икона",icon_path_hint:"Използвай {condition} на мястото на името на времето — напр. /local/icons/{condition}.svg",overview_layout:"Оформление на преглед",condition_alignment:"Подравняване на текста",align_left:"Ляво",align_center:"Център",align_right:"Дясно",card_title_1:"Заглавие ред 1",card_title_2:"Заглавие ред 2",entity_temperature:"Текуща температура",entity_apparent_temp:"Усещана температура",entity_forecast_icon:"Икона прогноза",entity_forecast_icon_1:"Икона прогноза 1",entity_summary:"Резюме прогноза",entity_summary_1:"Резюме прогноза 1",entity_extended:"Разширена прогноза",entity_extended_1:"Разширена прогноза 1",use_attribute:"Използвай атрибут",attribute:"Атрибут",slot_l1:"Слот Ляво 1",slot_l2:"Слот Ляво 2",slot_l3:"Слот Ляво 3",slot_l4:"Слот Ляво 4",slot_l5:"Слот Ляво 5",slot_l6:"Слот Ляво 6",slot_l7:"Слот Ляво 7",slot_l8:"Слот Ляво 8",slot_r1:"Слот Дясно 1",slot_r2:"Слот Дясно 2",slot_r3:"Слот Дясно 3",slot_r4:"Слот Дясно 4",slot_r5:"Слот Дясно 5",slot_r6:"Слот Дясно 6",slot_r7:"Слот Дясно 7",slot_r8:"Слот Дясно 8",slot_opt_humidity:"Влажност сега",slot_opt_rainfall:"Измерен валеж днес",slot_opt_rain_rate:"Интензивност на дъжда сега",slot_opt_uv_index:"Измерен UV индекс",slot_opt_pm25:"Фини прахови частици PM2.5",slot_opt_pm10:"Прахови частици PM10",slot_opt_pressure:"Атмосферно налягане сега",slot_opt_wind:"Вятър сега",slot_opt_wind_gust:"Порив на вятъра сега",slot_opt_wind_kt:"Вятър сега във възли",slot_opt_visibility:"Видимост сега",slot_opt_observed_max:"Измерена максимална температура днес",slot_opt_observed_min:"Измерена минимална температура днес",slot_opt_forecast_max:"Прогнозна максимална температура днес",slot_opt_forecast_min:"Прогнозна минимална температура днес",slot_opt_temp_next:"Следваща мин./макс. температура",slot_opt_temp_following:"По-следваща мин./макс. температура",slot_opt_temp_maximums:"Максимална температура: измерена/прогнозна",slot_opt_temp_minimums:"Минимална температура: измерена/прогнозна",slot_opt_sun_next:"Следващ изгрев или залез",slot_opt_sun_following:"По-следващ изгрев или залез",slot_opt_moon:"Фаза на Луната",slot_opt_cloud_cover:"Облачност",slot_opt_pop:"Вероятност за валеж",slot_opt_popforecast:"Прогноза за валеж",slot_opt_possible_today:"Прогнозен валеж днес",slot_opt_possible_tomorrow:"Прогнозен валеж утре",slot_opt_uv_summary:"UV прогноза за днес",slot_opt_fire_danger:"Пожарна опасност днес",slot_opt_custom:"Собствен обект {n}",slot_opt_empty:"Празен слот",slot_opt_remove:"Махни слота",whats_new_title:"Ново в 2.7",whats_new_body:"Времето може да се движи зад картата, иконите могат да са снимки, а качеството на въздуха има свои слотове. Опитай първите две тук: нищо не се записва, докато не натиснеш „{save}“.",whats_new_tried:"Картата вече е с иконите photoreal и леките ефекти. Натисни „{save}“, за да ги задържиш, или „Върни“.",whats_new_save:"Запазване",whats_new_try:"Опитай",whats_new_undo:"Върни",whats_new_hide:"Не показвай повече",badge_new:"Ново",badge_new_count:"{n} нови",today_temp_decimals:"Десетични за текуща темп.",today_rain_decimals:"Десетични за валежи",forecast_temp_decimals:"Десетични за прогнозна темп.",pressure_decimals:"Десетични за налягане",wind_decimals:"Десетични за вятъра",wind_decimals_hint:"Полезно при m/s, където целите числа са груби",show_separator:"Показвай разделител",show_temp_decimals:"Показвай десетични",entity_humidity:"Влажност",entity_pressure:"Атмосферно налягане",entity_pressure_trend:"Тенденция на налягането (по избор: помощник „Деривативен сензор“ (Derivative) или „Тенденция“ (Trend))",entity_pop:"Вероятност за дъжд",entity_pos:"Възможен дъжд днес",entity_2day_pos:"Възможен дъжд утре",entity_rainfall:"Дъжд днес",entity_fire_danger:"Опасност от пожар",entity_uv_summary:"UV сигнал",entity_sun:"Слънце",entity_moon:"Фаза на луната",entity_visibility:"Видимост",entity_wind_speed:"Скорост на вятъра",entity_wind_bearing:"Посока на вятъра",entity_wind_gust:"Пориви",entity_wind_speed_kt:"Скорост (kn)",entity_wind_gust_kt:"Пориви (kn)",entity_update_time:"Час на обновяване",update_time_prefix:"Префикс за час",entity_uv_today:"UV прогноза (днес)",entity_fire_today:"Опасност от пожар (днес)",entity_observed_max:"Макс. наблюдавана",entity_observed_min:"Мин. наблюдавана",entity_forecast_max:"Макс. прогноза",entity_forecast_max_1:"Макс. прогноза 1",entity_forecast_min:"Мин. прогноза",entity_forecast_min_1:"Мин. прогноза 1",entity_temp_next:"Следваща темп.",entity_temp_next_label:"Етикет следваща темп.",entity_temp_following:"Трета темп.",entity_temp_fol_label:"Етикет трета темп.",entity_fire_danger_1:"Опасност от пожар 1",entity_pop_1:"Вероятност за дъжд 1",entity_pos_1:"Възможни валежи 1",custom1_value:"Перс. 1 стойност",custom2_value:"Перс. 2 стойност",custom3_value:"Перс. 3 стойност",custom4_value:"Перс. 4 стойност",custom1_icon:"Перс. 1 икона",custom2_icon:"Перс. 2 икона",custom3_icon:"Перс. 3 икона",custom4_icon:"Перс. 4 икона",custom1_units:"Перс. 1 единица",custom2_units:"Перс. 2 единица",custom3_units:"Перс. 3 единица",custom4_units:"Перс. 4 единица",custom1_label:"Перс. 1 етикет",custom2_label:"Перс. 2 етикет",custom3_label:"Перс. 3 етикет",custom4_label:"Перс. 4 етикет",weather_entity:"Обект за прогноза",forecast_type:"Тип прогноза",daily_forecast_layout:"Оформление на прогнозата",daily_forecast_days:"Дни в прогнозата",daily_extended_days:"Дни разширена прогноза",show_forecast_pop:"Вероятност за валежи в прогнозата",show_forecast_wind:"Вятър в прогнозата",show_gust_in_wind:"Пориви в слота за вятър",include_today:"Включи днес в прогнозата",show_temp_chart:"Покажи графика на температурата",show_precip_chart:"Покажи графика на валежите",precip_chart_min:"Скала на валежите, поне",precip_chart_min_hint:"Стълбовете се мерят спрямо поне толкова валеж, така че малкият дъжд е нисък стълб. Празно: 10 mm (0,4 in). 0: спрямо най-дъждовния ден.",chart_height:"Височина на графиката",chart_height_hint:"Височината на графиката в пиксели; етикетите растат с нея. Празно: 75.",forecast_tooltips:"Подсказки в прогнозата",charts_section:"Графики",opt_daily:"Дневна",opt_twice_daily:"Два пъти дневно",opt_horizontal:"Хоризонтална",opt_vertical:"Вертикална",opt_complete:"Пълно",opt_observations:"Наблюдения",opt_forecast:"Прогноза",opt_title_only:"Само заглавие",opt_system:"Системен",opt_12hour:"12-часов",opt_24hour:"24-часов"},card:{tab_daily:"Дневна",tab_hourly:"Почасова",forecast_chance_of_rain:"Вероятност за валеж",forecast_possible_rain:"Възможни валежи",comfort_dry:"Сухо",comfort_pleasant:"Приятно",comfort_comfortable:"Комфортно",comfort_slightly_humid:"Леко влажно",comfort_humid:"Влажно",comfort_muggy:"Задушно",comfort_heavy:"Тежко",rain_rate:"Интензитет",rain_rate_compact:"Инт.",uv_index:"UV индекс",icons_not_loaded:"Иконите не се заредиха ({file}). Инсталирай картата наново или презареди страницата.",air_good:"Добро",air_fair:"Задоволително",air_moderate:"Умерено",air_poor:"Лошо",air_very_poor:"Много лошо",air_extremely_poor:"Изключително лошо",air_quality:"Качество на въздуха",air_fog:"може да е от мъглата",uv_index_compact:"UV",cloud_cover:"Облачност",cloud_compact:"Обл.",uv_rating:"UV",feels_like:"Усеща се като",observed_max:"Наблюдавано макс.",observed_min:"Наблюдавано мин.",obs_max:"Набл. макс.",obs_min:"Набл. мин.",forecast_max:"Макс днес",forecast_min:"Мин днес",pos_today:"Прогноза",pos_tomorrow:"Прогноза за утре",temp_max_short:"Макс.",temp_min_short:"Мин.",temp_max_hint:"Измерен максимум днес, в скобите е прогнозата",temp_min_hint:"Измерен минимум днес, в скобите е прогнозата",fire_danger:"Пожар",gust:"Пориви",forecast_max_compact:"Макс",forecast_min_compact:"Мин",pos_tomorrow_compact:"Утре"},moonPhases:{new_moon:"Новолуние",waxing_crescent:"Растяща луна",first_quarter:"Първа четвърт",waxing_gibbous:"Растяща луна",full_moon:"Пълнолуние",waning_gibbous:"Намаляваща луна",last_quarter:"Последна четвърт",waning_crescent:"Намаляваща луна"},windDirections:["С","ССИ","СИ","ИСИ","И","ИЮИ","ЮИ","ЮЮИ","Ю","ЮЮЗ","ЮЗ","ЗЮЗ","З","ЗСЗ","СЗ","ССЗ","С"],units:{"km/h":"км/ч",kph:"км/ч","m/s":"м/с",mm:"мм",in:"инч",cm:"см"}},da:{sager:{sky_clear:"Himlen er klar",sky_partly:"Skyerne er spredte",sky_cloudy:"Himlen er skyet",sky_overcast:"Himlen er overskyet",temp_label:"Temperatur:",wind_label:"Vind:",A:"Pænt vejr",B:"Pænt og varmere",C:"Pænt og køligere",D:"Ustadigt",E:"Ustadigt og varmere",F:"Ustadigt og køligere",G:"Tiltagende skydække, derefter nedbør",H:"Tiltagende skydække, derefter nedbør; varmere",J:"Byger",K:"Byger og varmere",L:"Byger og køligere",M:"Nedbør",N:"Nedbør og varmere",P:"Nedbør, køligere; bedring inden 24 timer",R:"Nedbør, bedring inden 12 timer",S:"Nedbør, bedring inden 12 timer; køligere",T:"Nedbør, bedring inden 6 timer",U:"Nedbør, bedring inden 6 timer; køligere",W:"Nedbør, derefter pænt inden 6 timer; køligere",X:"Ustadigt, derefter pænt",Y:"Ustadigt, derefter pænt inden 6 timer; køligere",wind_D:"Aftagende",wind_N:"Sandsynligvis tiltagende",wind_S:"Kraftig, muligvis kuling",wind_U:"Ringe ændring",temp_warmer:"Varmere",temp_cooler:"Køligere",temp_steady:"Ringe ændring"},warning:{type_1:"Vind",type_2:"Sne og is",type_3:"Tordenvejr",type_4:"Tåge",type_5:"Høje temperaturer",type_6:"Lave temperaturer",type_7:"Kysthændelse",type_8:"Skovbrand",type_9:"Laviner",type_10:"Regn",type_11:"Oversvømmelse",type_12:"Oversvømmelse",type_13:"Regn og oversvømmelse",type_14:"Fare til søs",type_15:"Tørke",level_2:"Gult varsel",level_3:"Orange varsel",level_4:"Rødt varsel",until:"indtil",join:" + ",lower_after_level:"no"},zambrettiLong:{a:"Vejret forbliver stabilt og godt.",b:"Der forventes godt vejr.",c:"Vejret ventes at klare op og blive godt.",d:"Godt i starten, men gradvist mere ustadigt.",e:"Overvejende godt med mulighed for enkelte byger.",f:"Ret godt vejr med tendens til bedring.",g:"Ret godt, med mulige byger i starten.",h:"Ret godt, med byger senere.",i:"Byger i starten, derefter bedres vejret.",j:"Skiftende vejr med tendens til bedring.",k:"Ret godt, men byger er sandsynlige.",l:"Ret ustadigt vejr, der klarer op senere.",m:"Ustadigt vejr, som formentlig bedres.",n:"Byger vekslende med solstrejf.",o:"Byger, vejret forværres gradvist.",p:"Skiftende vejr med lidt regn stedvis.",q:"Ustadigt vejr med korte gode perioder.",r:"Ustadigt vejr, med regn senere.",s:"Ustadigt vejr med regn til tider.",t:"Overvejende meget ustadigt vejr.",u:"Regn til tider under forværrede forhold.",v:"Regn til tider, vejret forbliver meget ustadigt.",w:"Hyppige perioder med regn.",x:"Regnfuldt og meget ustadigt vejr.",y:"Stormfuldt vejr med mulighed for bedring.",z:"Stormfuldt vejr med megen regn.",rising:"Trykket stiger.",steady:"Trykket er stabilt.",falling:"Trykket falder."},zambretti:{a:"Stabilt godt vejr",b:"Godt vejr",c:"Opklarende",d:"Godt, bliver ustadigt",e:"Godt, mulige byger",f:"Ret godt, i bedring",g:"Ret godt, mulige byger først",h:"Ret godt, byger senere",i:"Byger først, i bedring",j:"Skiftende, i bedring",k:"Ret godt, byger sandsynlige",l:"Ret ustadigt, opklarer senere",m:"Ustadigt, formentlig bedring",n:"Byger med solstrejf",o:"Byger, bliver ustadigt",p:"Skiftende, lidt regn",q:"Ustadigt, korte gode perioder",r:"Ustadigt, regn senere",s:"Ustadigt, lidt regn",t:"Overvejende meget ustadigt",u:"Regn til tider, forværring",v:"Regn til tider, meget ustadigt",w:"Regn med hyppige mellemrum",x:"Regn, meget ustadigt",y:"Stormfuldt, mulig bedring",z:"Stormfuldt, megen regn"},editor:{overview_section:"Oversigt",extended_section:"Udvidet",extended_separator:"Hver kilde på sin egen linje",extended_separator_hint:"Ellers løber flere kilder sammen i ét afsnit",warnings_section:"Varsler",entity_hourly:"Time-vejrentitet",hourly_wind:"Vis vind",hourly_wind_hint:"Hastighed under hver time",hourly_precipitation_hint:"Kun under timer hvor der ventes nedbør",hourly_precipitation:"Vis nedbør",hourly_pop:"Vis regnchance",hourly_pop_hint:"En procent under timer hvor regn er muligt",all_entities:"Vis alle entiteter i listerne",all_entities_hint:"Listerne viser kun det, feltet kan læse (en temperatursensor til en temperatur). Slå til for at se alt.",hourly_shade_night_hint:"Beregnet ud fra solens position, ikke læst fra en sensor",hourly_shade_night:"Skyg nattetimerne",hourly_forecast_step_hint:"Hver n-te time — 3 gør 24 timer til otte kolonner",hourly_group:"Slå timerne i et trin sammen",hourly_group_hint:"Nedbør lægges sammen, og den stærkeste vind og det værste vejr vinder. Fra: hver n-te time tages",hourly_forecast_step:"Trin (timer)",hourly_heading:"Timeprognose",entity_hourly_hint:"En vejrentitet med timeprognose — ofte en anden udbyder end den til dagene",hourly_switch_hint:"Er den daglige prognose også slået til, får du faner at vælge med; er den slået fra, vises kun timerne.",hourly_forecast_hours:"Timer der vises",hourly_forecast_hours_hint:"1 til 48",entity_warning:"Varslingsentitet",entity_lightning_distance:"Lynafstand",entity_lightning_azimuth:"Lynretning",lightning_max_distance:"Advar inden for ({unit})",lightning_max_distance_hint:"Tordenvejr længere væk ignoreres. Standard {default}.",entity_lightning_hint:"En lyndetektor tilføjer sin egen række, når et tordenvejr er nær, farvet efter afstand: rød inden 15 km, orange til 30. Lad stå tomt for at ignorere lyn.",entity_solar_radiation:"Solstråling",cloud_min_elevation_am:"Min. solhøjde, morgen",cloud_min_elevation_pm:"Min. solhøjde, aften",cloud_min_elevation_hint:"Under disse måles himlen ikke — hæv den side, hvor en bygning eller et træ skygger for sensoren. Standard 10°.",entity_solar_radiation_hint:"Pyranometer i W/m² — skydækket udledes heraf om dagen",entity_cloud_cover:"Skydække (om natten)",entity_rain_rate:"Regnintensitet",entity_dew_point:"Dugpunkt-entitet",show_comfort:"Vis fornemmelsen",show_comfort_hint:"Et ord under den følte temperatur, ud fra dugpunktet: tørt, behageligt, lummert",entity_uv_index:"UV-indeks-entitet",entity_pm25:"PM2.5-sensor (µg/m³)",entity_pm10:"PM10-sensor (µg/m³)",air_warning:"Advar ved dårlig luft",air_warning_hint:"En linje når PM2.5 eller PM10 er dårlig eller værre efter det europæiske luftkvalitetsindeks. Over 90 % luftfugtighed tilføjer den, at det kan være tåge, som billige sensorer måler som støv.",air_decimals:"Decimaler for luftkvalitet",entity_rain_rate_hint:"I mm/t - målt regn går forud for en udbyder, der melder klart vejr",cloud_cover_oktas:"Okta i stedet for procent",cloud_overrides_icon:"Måling retter ikonet",cloud_overrides_icon_hint:"Kun ved klar modstrid — klart vejr meldt under tæt skydække",entity_warning_hint:"En MeteoAlarm-kompatibel binær sensor — rækken vises kun ved aktivt varsel",warning_show_expiry:"Vis gyldighed",slots_section:"Slots",daily_forecast_section:"Vejrudsigt",wind_bearing_icon:"Pil for vindretning",slot_tap_more_info:"Tryk på værdi åbner historik",moon_icon_only:"Månefase: kun ikon",local_forecast:"Lokal vejrudsigt",sections_heading:"Kortets sektioner",topics_heading:"Indstillinger efter emne",topic_appearance:"Udseende",topic_warnings:"Advarsler",topic_sky:"Himmel og regn fra sensorer",topic_local_forecast:"Lokal vejrudsigt",topic_card:"Kort og sprog",hint_warnings:"Farligt vejr og lyn i nærheden",hint_overview:"Vejret nu og prognosen for i dag",hint_extended:"Dagens prognose som tekst, med UV og brandfare",hint_slots:"Målinger i to kolonner: vind, lufttryk, fugtighed…",hint_daily_forecast:"De kommende dage: vejr, temperaturer, regn, vind",hint_hourly_forecast:"De kommende timer: vejr, temperatur, regn, vind",hint_charts:"Temperatur og regn pr. dag",hint_topic_appearance:"Ikoner, vejreffekter og hvordan tal vises",hint_topic_warnings:"Kilde, lyn, stil og brandfare",hint_topic_sky:"Sol- og regnsensorerne, der retter ikonet",hint_topic_local_forecast:"En egen prognose ud fra barometer, vind og himmel",hint_topic_card:"Titel, sprog og tidsformat",interactions:"Interaktioner",group_days:"Dagene",group_icons:"Ikoner",group_effects:"Vejreffekter",group_overview:"Oversigt",group_numbers:"Tal",group_readings:"Målinger",group_fire_danger:"Brandfare",group_barometer:"Barometer",colour_fire_danger_slots:"Farv brandfaren i felterne",colour_fire_danger_daily:"Farv brandfaren i dagsudsigten",choose_fire_danger_first:"Vælg først en enhed for brandfare",entity_uv_today:"UV-prognose (i dag)",entity_fire_today:"Brandfare (i dag)",daily_forecast_date:"Dato ved siden af dagen",local_forecast_verbose:"Udførlig prognosetekst",forecast_altitude:"Stationens højde (m)",forecast_algorithm:"Prognosealgoritme",forecast_algorithm_hint:"Sager læser også himlen og vindens drejning og kalder en overskyet morgen skyet, hvor Zambretti kalder den pæn",entity_wind_bearing_6h:"Vindretning for seks timer siden",entity_wind_bearing_6h_hint:"En Statistics-hjælper på din vindretningssensor — Sager har brug for ændringen, som et dashboard ikke husker",forecast_altitude_hint:"Lad stå tomt, hvis sensoren rapporterer relativt tryk (havniveau)",forecast_altitude_relative:"Et relativt barometer viser omkring 1013 hPa på en almindelig dag, uanset højden.",forecast_altitude_use_ha:"Brug {n} m fra Home Assistant",trend_window:"Trendvindue (t)",trend_window_hint:"Skal matche tidsvinduet for din Derivative-hjælper — standard 3",compact_slots:"Kompakte etiketter",sun_overrides_icon:"Dag/nat-ikon efter solen",show_static_icons:"Statiske ikoner",time_format:"Tidsformat",locale:"Sprog",icon_pack:"Ikonpakke",effects:"Vejreffekter",effects_off:"Fra",effects_subtle:"Diskret",effects_full:"Fuld",effects_area:"Hvor effekterne vises",effects_area_overview:"Kortets øverste del",effects_area_card:"Hele kortet",effects_hint:"Skyer, regn, sne, stjerner, tåge og lyn bag kortet, ud fra det ikon, kortet har valgt. Intet bevæger sig, hvis enheden er sat til reduceret bevægelse",warning_style:"Advarselsstil",warning_style_soft:"Blød",warning_style_classic:"Klassisk",opt_default:"Standard",opt_locale_auto:"Automatisk (browser)",tap_action:"Tryk-handling",hold_action:"Hold-handling",double_tap_action:"Dobbelttryk-handling",icon_path:"Ikonsti",icon_path_hint:"Brug {condition} som pladsholder — f.eks. /local/icons/{condition}.svg",overview_layout:"Oversigtslayout",condition_alignment:"Tekstjustering",align_left:"Venstre",align_center:"Midt",align_right:"Højre",card_title_1:"Korttitel linje 1",card_title_2:"Korttitel linje 2",entity_temperature:"Entitet aktuel temperatur",entity_apparent_temp:"Entitet følt temperatur",entity_forecast_icon:"Entitet vejrudsigtsikon",entity_forecast_icon_1:"Entitet vejrudsigtsikon 1",entity_summary:"Entitet vejrudsigtsresumé",entity_summary_1:"Entitet vejrudsigtsresumé 1",entity_extended:"Entitet udvidet vejrudsigt",entity_extended_1:"Entitet udvidet vejrudsigt 1",use_attribute:"Brug attribut",attribute:"Attribut",slot_l1:"Slot venstre 1",slot_l2:"Slot venstre 2",slot_l3:"Slot venstre 3",slot_l4:"Slot venstre 4",slot_l5:"Slot venstre 5",slot_l6:"Slot venstre 6",slot_l7:"Slot venstre 7",slot_l8:"Slot venstre 8",slot_r1:"Slot højre 1",slot_r2:"Slot højre 2",slot_r3:"Slot højre 3",slot_r4:"Slot højre 4",slot_r5:"Slot højre 5",slot_r6:"Slot højre 6",slot_r7:"Slot højre 7",slot_r8:"Slot højre 8",slot_opt_humidity:"Aktuel luftfugtighed",slot_opt_rainfall:"Dagens målte nedbør",slot_opt_rain_rate:"Hvor kraftigt det regner nu",slot_opt_uv_index:"Målt UV-indeks",slot_opt_pm25:"Partikler PM2,5",slot_opt_pm10:"Partikler PM10",slot_opt_pressure:"Aktuelt lufttryk",slot_opt_wind:"Aktuel vind",slot_opt_wind_gust:"Aktuelle vindstød",slot_opt_wind_kt:"Aktuel vind i knob",slot_opt_visibility:"Aktuel sigtbarhed",slot_opt_observed_max:"Dagens målte maks.",slot_opt_observed_min:"Dagens målte min.",slot_opt_forecast_max:"Dagens forventede maks.",slot_opt_forecast_min:"Dagens forventede min.",slot_opt_temp_next:"Næste min./maks. temperatur",slot_opt_temp_following:"Følgende min./maks. temperatur",slot_opt_temp_maximums:"Målt/forventet maks.",slot_opt_temp_minimums:"Målt/forventet min.",slot_opt_sun_next:"Næste solopgang eller solnedgang",slot_opt_sun_following:"Følgende solopgang eller solnedgang",slot_opt_moon:"Månefase",slot_opt_cloud_cover:"Skydække",slot_opt_pop:"Sandsynlighed for regn",slot_opt_popforecast:"Nedbørsudsigt",slot_opt_possible_today:"Dagens forventede nedbør",slot_opt_possible_tomorrow:"Morgendagens forventede nedbør",slot_opt_uv_summary:"Dagens UV-udsigt",slot_opt_fire_danger:"Dagens brandfare",slot_opt_custom:"Egen entitet {n}",slot_opt_empty:"Tom plads",slot_opt_remove:"Fjern plads",whats_new_title:"Nyt i 2.7",whats_new_body:"Vejret kan bevæge sig bag kortet, ikonerne kan være fotografier, og luftkvaliteten har sine egne pladser. Prøv de to første her: intet gemmes, før du trykker på {save}.",whats_new_tried:"Kortet har nu photoreal-ikonerne og de lette vejreffekter. Tryk på {save} for at beholde dem, eller Fortryd.",whats_new_save:"Gem",whats_new_try:"Prøv",whats_new_undo:"Fortryd",whats_new_hide:"Vis ikke igen",badge_new:"Ny",badge_new_count:"{n} nye",today_temp_decimals:"Decimaler for dagens temperatur",today_rain_decimals:"Decimaler for dagens regn",forecast_temp_decimals:"Decimaler for prognosetemperatur",pressure_decimals:"Decimaler for tryk",wind_decimals:"Decimaler for vind",wind_decimals_hint:"Nyttigt ved m/s, hvor hele tal er grove",show_separator:"Vis separator",show_temp_decimals:"Vis temperaturdecimaler",entity_humidity:"Luftfugtighed",entity_pressure:"Lufttryk",entity_pressure_trend:"Entitet tryktendens (valgfri — derivative/trend-sensor)",entity_pop:"Regnsandsynlighed",entity_pos:"Mulig regn i dag",entity_2day_pos:"Mulig regn i morgen",entity_rainfall:"Dagens regn",entity_fire_danger:"Brandfare",entity_uv_summary:"UV-advarsel",entity_sun:"Entitet sol",entity_moon:"Entitet månefase",entity_visibility:"Entitet sigtbarhed",entity_wind_speed:"Entitet vindhastighed",entity_wind_bearing:"Entitet vindretning",entity_wind_gust:"Entitet vindstød",entity_wind_speed_kt:"Entitet vindhastighed (kt)",entity_wind_gust_kt:"Entitet vindstød (kt)",entity_update_time:"Entitet opdateringstid",update_time_prefix:"Præfiks opdateringstid",entity_observed_max:"Entitet observeret maks",entity_observed_min:"Entitet observeret min",entity_forecast_max:"Entitet prognose maks",entity_forecast_max_1:"Entitet prognose maks 1",entity_forecast_min:"Entitet prognose min",entity_forecast_min_1:"Entitet prognose min 1",entity_temp_next:"Entitet næste temperatur",entity_temp_next_label:"Etiket næste temperatur",entity_temp_following:"Entitet efterfølgende temperatur",entity_temp_fol_label:"Etiket efterfølgende temperatur",entity_fire_danger_1:"Entitet brandfare 1",entity_pop_1:"Entitet regnsandsynlighed 1",entity_pos_1:"Entitet mulig regn 1",custom1_value:"Brugerdefineret værdi 1",custom2_value:"Brugerdefineret værdi 2",custom3_value:"Brugerdefineret værdi 3",custom4_value:"Brugerdefineret værdi 4",custom1_icon:"Brugerdefineret ikon 1",custom2_icon:"Brugerdefineret ikon 2",custom3_icon:"Brugerdefineret ikon 3",custom4_icon:"Brugerdefineret ikon 4",custom1_units:"Brugerdefinerede enheder 1",custom2_units:"Brugerdefinerede enheder 2",custom3_units:"Brugerdefinerede enheder 3",custom4_units:"Brugerdefinerede enheder 4",custom1_label:"Brugerdefineret etiket (valgfri) 1",custom2_label:"Brugerdefineret etiket (valgfri) 2",custom3_label:"Brugerdefineret etiket (valgfri) 3",custom4_label:"Brugerdefineret etiket (valgfri) 4",weather_entity:"Vejrentitet med prognoser",forecast_type:"Prognosetype",daily_forecast_layout:"Layout for daglig vejrudsigt",daily_forecast_days:"Dage i daglig vejrudsigt",daily_extended_days:"Dage i udvidet vejrudsigt",show_forecast_pop:"Vis nedbørssandsynlighed i vejrudsigt",show_forecast_wind:"Vis vind i vejrudsigt",show_gust_in_wind:"Vis vindstød i vind-slot",include_today:"Inkluder i dag i vejrudsigt",show_temp_chart:"Vis temperaturdiagram",show_precip_chart:"Vis nedbørsdiagram",precip_chart_min:"Regnskala, mindst",precip_chart_min_hint:"Søjlerne måles mod mindst så meget regn, så lidt regn er en kort søjle. Tom: 10 mm (0,4 in). 0: mod den vådeste dag.",chart_height:"Diagrammets højde",chart_height_hint:"Diagrammets højde i pixels; etiketterne vokser med den. Tom: 75.",forecast_tooltips:"Aktivér vejrudsigts-tooltips",charts_section:"Diagrammer",opt_daily:"Dagligt",opt_twice_daily:"To gange dagligt",opt_horizontal:"Vandret",opt_vertical:"Lodret",opt_complete:"Komplet",opt_observations:"Observationer",opt_forecast:"Vejrudsigt",opt_title_only:"Kun titel",opt_system:"System",opt_12hour:"12 timer",opt_24hour:"24 timer"},card:{tab_daily:"Daglig",tab_hourly:"Time",forecast_chance_of_rain:"Sandsynlighed for regn",forecast_possible_rain:"Mulig regn",comfort_dry:"Tørt",comfort_pleasant:"Behageligt",comfort_comfortable:"Komfortabelt",comfort_slightly_humid:"Let fugtigt",comfort_humid:"Fugtigt",comfort_muggy:"Lummert",comfort_heavy:"Trykkende",rain_rate:"Regnintensitet",rain_rate_compact:"Int.",uv_index:"UV-indeks",icons_not_loaded:"Ikonerne blev ikke indlæst ({file}). Geninstallér kortet, eller genindlæs siden.",air_good:"God",air_fair:"Rimelig",air_moderate:"Moderat",air_poor:"Dårlig",air_very_poor:"Meget dårlig",air_extremely_poor:"Ekstremt dårlig",air_quality:"Luftkvalitet",air_fog:"kan være tåge",uv_index_compact:"UV",cloud_cover:"Skydække",cloud_compact:"Sky",uv_rating:"UV",feels_like:"Føles som",observed_max:"Observeret Max",observed_min:"Observeret Min",obs_max:"Obs Max",obs_min:"Obs Min",forecast_max:"Højeste i dag",forecast_max_compact:"Maks",forecast_min_compact:"Min",forecast_min:"Laveste i dag",pos_today:"Vejrudsigt",pos_tomorrow:"Prog i morgen",temp_max_short:"Maks",temp_min_short:"Min",temp_max_hint:"Målt maksimum i dag, prognosen i parentes",temp_min_hint:"Målt minimum i dag, prognosen i parentes",fire_danger:"Brand",gust:"Vindstød",pos_tomorrow_compact:"Morgen"},moonPhases:{new_moon:"Nymåne",waxing_crescent:"Voksende måne",first_quarter:"Første kvartal",waxing_gibbous:"Voksende måne",full_moon:"Fuldmåne",waning_gibbous:"Aftagende måne",last_quarter:"Sidste kvartal",waning_crescent:"Aftagende måne"},windDirections:["N","NNØ","NØ","ØNØ","Ø","ØSØ","SØ","SSØ","S","SSV","SV","VSV","V","VNV","NV","NNV","N"]},de:{sager:{sky_clear:"Der Himmel ist klar",sky_partly:"Die Bewölkung ist aufgelockert",sky_cloudy:"Der Himmel ist bewölkt",sky_overcast:"Der Himmel ist bedeckt",temp_label:"Temperatur:",wind_label:"Wind:",A:"Schön",B:"Schön und wärmer",C:"Schön und kühler",D:"Wechselhaft",E:"Wechselhaft und wärmer",F:"Wechselhaft und kühler",G:"Zunehmende Bewölkung, dann Niederschlag",H:"Zunehmende Bewölkung, dann Niederschlag; wärmer",J:"Schauer",K:"Schauer und wärmer",L:"Schauer und kühler",M:"Niederschlag",N:"Niederschlag und wärmer",P:"Niederschlag, kühler werdend; Besserung binnen 24 Stunden",R:"Niederschlag, Besserung binnen 12 Stunden",S:"Niederschlag, Besserung binnen 12 Stunden; kühler",T:"Niederschlag, Besserung binnen 6 Stunden",U:"Niederschlag, Besserung binnen 6 Stunden; kühler",W:"Niederschlag, dann schön binnen 6 Stunden; kühler",X:"Wechselhaft, dann schön",Y:"Wechselhaft, dann schön binnen 6 Stunden; kühler",wind_D:"Nachlassend",wind_N:"Wahrscheinlich zunehmend",wind_S:"Stark, möglicherweise stürmisch",wind_U:"Kaum Änderung",temp_warmer:"Wärmer",temp_cooler:"Kühler",temp_steady:"Kaum Änderung"},warning:{type_1:"Wind",type_2:"Schnee und Eis",type_3:"Gewitter",type_4:"Nebel",type_5:"Hohe Temperaturen",type_6:"Tiefe Temperaturen",type_7:"Küstenereignis",type_8:"Waldbrand",type_9:"Lawinen",type_10:"Regen",type_11:"Überschwemmung",type_12:"Überschwemmung",type_13:"Regen und Überschwemmung",type_14:"Seegefahr",type_15:"Dürre",level_2:"Warnstufe Gelb",level_3:"Warnstufe Orange",level_4:"Warnstufe Rot",until:"bis",join:" + ",lower_after_level:"no"},zambrettiLong:{a:"Das Wetter bleibt beständig und schön.",b:"Es wird schönes Wetter erwartet.",c:"Das Wetter klart auf und wird schön.",d:"Zunächst schön, aber allmählich unbeständiger.",e:"Überwiegend schön mit vereinzelten Schauern.",f:"Recht schönes Wetter mit Tendenz zur Besserung.",g:"Recht schön, anfangs sind Schauer möglich.",h:"Recht schön, später sind Schauer zu erwarten.",i:"Anfangs Schauer, danach bessert sich das Wetter.",j:"Wechselhaftes Wetter mit Tendenz zur Besserung.",k:"Recht schön, aber Schauer sind wahrscheinlich.",l:"Eher unbeständiges Wetter, später Aufklarung.",m:"Unbeständiges Wetter, das sich vermutlich bessert.",n:"Schauer im Wechsel mit sonnigen Abschnitten.",o:"Schauer, das Wetter verschlechtert sich allmählich.",p:"Wechselhaftes Wetter mit etwas Regen.",q:"Unbeständiges Wetter mit kurzen schönen Abschnitten.",r:"Unbeständiges Wetter, später ist Regen zu erwarten.",s:"Unbeständiges Wetter mit zeitweiligem Regen.",t:"Überwiegend sehr unbeständiges Wetter.",u:"Zeitweise Regen bei sich verschlechterndem Wetter.",v:"Zeitweise Regen, das Wetter bleibt sehr unbeständig.",w:"Häufige Regenfälle im gesamten Zeitraum.",x:"Regnerisches und sehr unbeständiges Wetter.",y:"Stürmisches Wetter mit Chance auf Besserung.",z:"Stürmisches Wetter mit ergiebigem Regen.",rising:"Der Luftdruck steigt.",steady:"Der Luftdruck ist stabil.",falling:"Der Luftdruck fällt."},zambretti:{a:"Beständig schön",b:"Schönes Wetter",c:"Aufheiternd",d:"Schön, zunehmend unbeständig",e:"Schön, Schauer möglich",f:"Recht schön, Besserung",g:"Recht schön, anfangs Schauer möglich",h:"Recht schön, später Schauer",i:"Anfangs Schauer, Besserung",j:"Wechselhaft, Besserung",k:"Recht schön, Schauer wahrscheinlich",l:"Eher unbeständig, später Aufklarung",m:"Unbeständig, vermutlich Besserung",n:"Schauer, sonnige Abschnitte",o:"Schauer, zunehmend unbeständig",p:"Wechselhaft, etwas Regen",q:"Unbeständig, kurze schöne Abschnitte",r:"Unbeständig, später Regen",s:"Unbeständig, etwas Regen",t:"Überwiegend sehr unbeständig",u:"Zeitweise Regen, Verschlechterung",v:"Zeitweise Regen, sehr unbeständig",w:"Häufiger Regen",x:"Regen, sehr unbeständig",y:"Stürmisch, evtl. Besserung",z:"Stürmisch, viel Regen"},editor:{overview_section:"Übersicht",extended_section:"Erweitert",extended_separator:"Jede Quelle in eigener Zeile",extended_separator_hint:"Sonst laufen mehrere Quellen zu einem Absatz zusammen",warnings_section:"Warnungen",entity_hourly:"Stündliche Wetter-Entität",hourly_wind:"Wind anzeigen",hourly_wind_hint:"Geschwindigkeit unter jeder Stunde",hourly_precipitation_hint:"Nur unter Stunden mit erwartetem Niederschlag",hourly_precipitation:"Niederschlag anzeigen",hourly_pop:"Regenwahrscheinlichkeit anzeigen",hourly_pop_hint:"Ein Prozentwert unter Stunden, in denen Regen möglich ist",all_entities:"Alle Entitäten in den Listen anzeigen",all_entities_hint:"Die Listen bieten nur an, was das Feld lesen kann (für eine Temperatur einen Temperatursensor). Einschalten, um alles zu sehen.",hourly_shade_night_hint:"Aus dem Sonnenstand berechnet, nicht von einem Sensor",hourly_shade_night:"Nachtstunden abdunkeln",hourly_forecast_step_hint:"Jede n-te Stunde — 3 macht aus 24 Stunden acht Spalten",hourly_group:"Stunden eines Schritts zusammenfassen",hourly_group_hint:"Der Niederschlag wird addiert, der stärkste Wind und das schlechteste Wetter gewinnen. Aus: jede n-te Stunde wird genommen",hourly_forecast_step:"Schritt (Stunden)",hourly_heading:"Stündliche Vorhersage",entity_hourly_hint:"Eine Wetter-Entität mit stündlicher Vorhersage — oft ein anderer Anbieter als der für die Tage",hourly_switch_hint:"Ist auch die tägliche Vorhersage an, erscheinen Tabs zur Auswahl; ist sie aus, werden nur die Stunden gezeigt.",hourly_forecast_hours:"Stunden anzeigen",hourly_forecast_hours_hint:"1 bis 48",entity_warning:"Warnungs-Entität",entity_lightning_distance:"Blitz-Entfernung",entity_lightning_azimuth:"Blitz-Richtung",lightning_max_distance:"Warnen bis ({unit})",lightning_max_distance_hint:"Weiter entfernte Gewitter werden ignoriert. Standard {default}.",entity_lightning_hint:"Ein Blitzdetektor fügt eine eigene Zeile hinzu, wenn ein Gewitter nah ist, nach Entfernung gefärbt: rot bis 15 km, orange bis 30. Leer lassen, um Blitze zu ignorieren.",entity_solar_radiation:"Sonnenstrahlung",cloud_min_elevation_am:"Min. Sonnenhöhe, morgens",cloud_min_elevation_pm:"Min. Sonnenhöhe, abends",cloud_min_elevation_hint:"Darunter wird der Himmel nicht gemessen — die Seite erhöhen, auf der ein Gebäude oder Baum den Sensor beschattet. Standard je 10°.",entity_solar_radiation_hint:"Pyranometer in W/m² — daraus wird tagsüber die Bewölkung berechnet",entity_cloud_cover:"Bewölkung (nachts)",entity_rain_rate:"Regenrate",entity_dew_point:"Taupunkt-Entität",show_comfort:"Empfinden anzeigen",show_comfort_hint:"Ein Wort unter der gefühlten Temperatur, aus dem Taupunkt: trocken, behaglich, schwül",entity_uv_index:"UV-Index-Entität",entity_pm25:"PM2.5-Sensor (µg/m³)",entity_pm10:"PM10-Sensor (µg/m³)",air_warning:"Bei schlechter Luft warnen",air_warning_hint:"Eine Zeile, wenn PM2.5 oder PM10 nach dem Europäischen Luftqualitätsindex schlecht oder schlechter ist. Über 90 % Luftfeuchte mit dem Hinweis, dass es Nebel sein kann, den günstige Sensoren als Staub messen.",air_decimals:"Nachkommastellen für die Luftqualität",entity_rain_rate_hint:"In mm/h - gemessener Regen hat Vorrang vor einem Anbieter, der heiter meldet",cloud_cover_oktas:"Okta statt Prozent",cloud_overrides_icon:"Messung korrigiert das Symbol",cloud_overrides_icon_hint:"Nur bei klarem Widerspruch — heiter gemeldet bei dichter Bewölkung oder umgekehrt",entity_warning_hint:"Ein MeteoAlarm-kompatibler Binärsensor — die Zeile erscheint nur bei aktiver Warnung",warning_show_expiry:"Gültigkeitsende anzeigen",slots_section:"Slots",daily_forecast_section:"Tagesvorhersage",wind_bearing_icon:"Windrichtungspfeil",slot_tap_more_info:"Tippen auf Wert öffnet Verlauf",moon_icon_only:"Mondphase: nur Symbol",local_forecast:"Lokale Vorhersage",sections_heading:"Bereiche der Karte",topics_heading:"Einstellungen nach Thema",topic_appearance:"Aussehen",topic_warnings:"Warnungen",topic_sky:"Himmel und Regen von Sensoren",topic_local_forecast:"Lokale Vorhersage",topic_card:"Karte und Sprache",hint_warnings:"Unwetter und Blitze in der Nähe",hint_overview:"Das Wetter jetzt und die Vorhersage für heute",hint_extended:"Die Vorhersage für heute als Text, mit UV und Waldbrandgefahr",hint_slots:"Messwerte in zwei Spalten: Wind, Luftdruck, Feuchte…",hint_daily_forecast:"Die nächsten Tage: Wetter, Temperaturen, Regen, Wind",hint_hourly_forecast:"Die nächsten Stunden: Wetter, Temperatur, Regen, Wind",hint_charts:"Temperatur und Regen nach Tagen",hint_topic_appearance:"Symbole, Wettereffekte und wie Zahlen erscheinen",hint_topic_warnings:"Quelle, Blitze, Stil und Waldbrandgefahr",hint_topic_sky:"Die Sonnen- und Regensensoren, die das Symbol korrigieren",hint_topic_local_forecast:"Eine eigene Vorhersage aus Barometer, Wind und Himmel",hint_topic_card:"Titel, Sprache und Zeitformat",interactions:"Interaktionen",group_days:"Die Tage",group_icons:"Symbole",group_effects:"Wettereffekte",group_overview:"Übersicht",group_numbers:"Zahlen",group_readings:"Messwerte",group_fire_danger:"Brandgefahr",group_barometer:"Barometer",colour_fire_danger_slots:"Brandgefahr in den Feldern einfärben",colour_fire_danger_daily:"Brandgefahr in der Tagesvorhersage einfärben",choose_fire_danger_first:"Zuerst eine Entität für die Brandgefahr wählen",entity_uv_today:"UV-Vorhersage (heute)",entity_fire_today:"Waldbrandgefahr (heute)",daily_forecast_date:"Datum neben dem Tag",local_forecast_verbose:"Ausführlicher Vorhersagetext",forecast_altitude:"Stationshöhe (m)",forecast_algorithm:"Prognosealgorithmus",forecast_algorithm_hint:"Sager berücksichtigt auch Bewölkung und Winddrehung und nennt einen trüben Morgen bewölkt, wo Zambretti ihn schön nennt",entity_wind_bearing_6h:"Windrichtung vor sechs Stunden",entity_wind_bearing_6h_hint:"Ein Statistics-Helfer über dem Windrichtungssensor — Sager braucht die Änderung, die ein Dashboard nicht speichert",forecast_altitude_hint:"Leer lassen, wenn der Sensor relativen Druck (Meereshöhe) liefert",forecast_altitude_relative:"Ein relatives Barometer zeigt an einem durchschnittlichen Tag etwa 1013 hPa, gleich in welcher Höhe.",forecast_altitude_use_ha:"{n} m aus Home Assistant übernehmen",trend_window:"Trendfenster (h)",trend_window_hint:"Muss dem Zeitfenster Ihres Derivative-Helfers entsprechen — Standard 3",compact_slots:"Kompakte Beschriftungen",sun_overrides_icon:"Tag/Nacht-Symbol per Sonnenstand",show_static_icons:"Statische Icons",time_format:"Zeitformat",locale:"Sprache",icon_pack:"Icon-Paket",effects:"Wettereffekte",effects_off:"Aus",effects_subtle:"Dezent",effects_full:"Voll",effects_area:"Wo die Effekte erscheinen",effects_area_overview:"Oberer Teil der Karte",effects_area_card:"Ganze Karte",effects_hint:"Wolken, Regen, Schnee, Sterne, Nebel und Blitze hinter der Karte, passend zum Symbol, das die Karte gewählt hat. Nichts bewegt sich, wenn das Gerät auf reduzierte Bewegung eingestellt ist",warning_style:"Stil der Warnungen",warning_style_soft:"Weich",warning_style_classic:"Klassisch",opt_default:"Standard",opt_locale_auto:"Automatisch (Browser)",tap_action:"Tipp-Aktion",hold_action:"Halte-Aktion",double_tap_action:"Doppeltipp-Aktion",icon_path:"Icon-Pfad",icon_path_hint:"{condition} als Platzhalter verwenden — z. B. /local/icons/{condition}.svg",overview_layout:"Übersichts-Layout",condition_alignment:"Textausrichtung",align_left:"Links",align_center:"Mitte",align_right:"Rechts",card_title_1:"Kartentitel Zeile 1",card_title_2:"Kartentitel Zeile 2",entity_temperature:"Entität aktuelle Temperatur",entity_apparent_temp:"Entität gefühlte Temperatur",entity_forecast_icon:"Entität Vorhersage-Icon",entity_forecast_icon_1:"Entität Vorhersage-Icon 1",entity_summary:"Entität Vorhersage-Zusammenfassung",entity_summary_1:"Entität Vorhersage-Zusammenfassung 1",entity_extended:"Entität erweiterte Vorhersage",entity_extended_1:"Entität erweiterte Vorhersage 1",use_attribute:"Attribut verwenden",attribute:"Attribut",slot_l1:"Slot links 1",slot_l2:"Slot links 2",slot_l3:"Slot links 3",slot_l4:"Slot links 4",slot_l5:"Slot links 5",slot_l6:"Slot links 6",slot_l7:"Slot links 7",slot_l8:"Slot links 8",slot_r1:"Slot rechts 1",slot_r2:"Slot rechts 2",slot_r3:"Slot rechts 3",slot_r4:"Slot rechts 4",slot_r5:"Slot rechts 5",slot_r6:"Slot rechts 6",slot_r7:"Slot rechts 7",slot_r8:"Slot rechts 8",slot_opt_humidity:"Aktuelle Luftfeuchtigkeit",slot_opt_rainfall:"Heutiger gemessener Niederschlag",slot_opt_rain_rate:"Wie stark es gerade regnet",slot_opt_uv_index:"Gemessener UV-Index",slot_opt_pm25:"Feinstaub PM2,5",slot_opt_pm10:"Feinstaub PM10",slot_opt_pressure:"Aktueller Luftdruck",slot_opt_wind:"Aktueller Wind",slot_opt_wind_gust:"Aktuelle Windböe",slot_opt_wind_kt:"Aktueller Wind in Knoten",slot_opt_visibility:"Aktuelle Sichtweite",slot_opt_observed_max:"Heutiges gemessenes Maximum",slot_opt_observed_min:"Heutiges gemessenes Minimum",slot_opt_forecast_max:"Heutiges vorhergesagtes Maximum",slot_opt_forecast_min:"Heutiges vorhergesagtes Minimum",slot_opt_temp_next:"Nächste Min./Max.-Temperatur",slot_opt_temp_following:"Übernächste Min./Max.-Temperatur",slot_opt_temp_maximums:"Gemessenes/vorhergesagtes Maximum",slot_opt_temp_minimums:"Gemessenes/vorhergesagtes Minimum",slot_opt_sun_next:"Nächster Sonnenaufgang oder -untergang",slot_opt_sun_following:"Übernächster Sonnenaufgang oder -untergang",slot_opt_moon:"Mondphase",slot_opt_cloud_cover:"Bewölkung",slot_opt_pop:"Regenwahrscheinlichkeit",slot_opt_popforecast:"Niederschlagsvorhersage",slot_opt_possible_today:"Heutiger vorhergesagter Niederschlag",slot_opt_possible_tomorrow:"Morgiger vorhergesagter Niederschlag",slot_opt_uv_summary:"Heutige UV-Vorhersage",slot_opt_fire_danger:"Heutige Brandgefahr",slot_opt_custom:"Eigene Entität {n}",slot_opt_empty:"Leerer Slot",slot_opt_remove:"Slot entfernen",whats_new_title:"Neu in 2.7",whats_new_body:"Das Wetter kann sich hinter der Karte bewegen, die Symbole können Fotos sein, und die Luftqualität hat eigene Slots. Probiere die ersten beiden hier aus: Nichts wird gespeichert, bis du auf {save} drückst.",whats_new_tried:"Die Karte hat jetzt die photoreal-Symbole und die leichten Wettereffekte. Drücke {save}, um sie zu behalten, oder Rückgängig.",whats_new_save:"Speichern",whats_new_try:"Ausprobieren",whats_new_undo:"Rückgängig",whats_new_hide:"Nicht mehr anzeigen",badge_new:"Neu",badge_new_count:"{n} neu",today_temp_decimals:"Dezimalstellen heutige Temperatur",today_rain_decimals:"Dezimalstellen heutiger Regen",forecast_temp_decimals:"Dezimalstellen Vorhersagetemperatur",pressure_decimals:"Dezimalstellen Luftdruck",wind_decimals:"Wind-Dezimalstellen",wind_decimals_hint:"Nützlich bei m/s, wo ganze Zahlen grob sind",show_separator:"Trennlinie anzeigen",show_temp_decimals:"Temperatur-Dezimalstellen anzeigen",entity_humidity:"Luftfeuchtigkeit",entity_pressure:"Luftdruck",entity_pressure_trend:"Entität Drucktrend (optional — Derivative/Trend-Sensor)",entity_pop:"Regenwahrscheinlichkeit",entity_pos:"Möglicher Regen heute",entity_2day_pos:"Möglicher Regen morgen",entity_rainfall:"Heutiger Regen",entity_fire_danger:"Brandgefahr",entity_uv_summary:"UV-Warnung",entity_sun:"Entität Sonne",entity_moon:"Entität Mondphase",entity_visibility:"Entität Sichtweite",entity_wind_speed:"Entität Windgeschwindigkeit",entity_wind_bearing:"Entität Windrichtung",entity_wind_gust:"Entität Windböen",entity_wind_speed_kt:"Entität Windgeschwindigkeit (kt)",entity_wind_gust_kt:"Entität Windböen (kt)",entity_update_time:"Entität Aktualisierungszeit",update_time_prefix:"Präfix Aktualisierungszeit",entity_observed_max:"Entität beobachtetes Max",entity_observed_min:"Entität beobachtetes Min",entity_forecast_max:"Entität Vorhersage-Max",entity_forecast_max_1:"Entität Vorhersage-Max 1",entity_forecast_min:"Entität Vorhersage-Min",entity_forecast_min_1:"Entität Vorhersage-Min 1",entity_temp_next:"Entität nächste Temperatur",entity_temp_next_label:"Beschriftung nächste Temperatur",entity_temp_following:"Entität folgende Temperatur",entity_temp_fol_label:"Beschriftung folgende Temperatur",entity_fire_danger_1:"Entität Brandgefahr 1",entity_pop_1:"Entität Regenwahrscheinlichkeit 1",entity_pos_1:"Entität möglicher Regen 1",custom1_value:"Benutzerdefiniert Wert 1",custom2_value:"Benutzerdefiniert Wert 2",custom3_value:"Benutzerdefiniert Wert 3",custom4_value:"Benutzerdefiniert Wert 4",custom1_icon:"Benutzerdefiniert Icon 1",custom2_icon:"Benutzerdefiniert Icon 2",custom3_icon:"Benutzerdefiniert Icon 3",custom4_icon:"Benutzerdefiniert Icon 4",custom1_units:"Benutzerdefiniert Einheiten 1",custom2_units:"Benutzerdefiniert Einheiten 2",custom3_units:"Benutzerdefiniert Einheiten 3",custom4_units:"Benutzerdefiniert Einheiten 4",custom1_label:"Benutzerdefiniert Beschriftung (optional) 1",custom2_label:"Benutzerdefiniert Beschriftung (optional) 2",custom3_label:"Benutzerdefiniert Beschriftung (optional) 3",custom4_label:"Benutzerdefiniert Beschriftung (optional) 4",weather_entity:"Wetter-Entität mit Vorhersagen",forecast_type:"Vorhersagetyp",daily_forecast_layout:"Layout der Tagesvorhersage",daily_forecast_days:"Tage der Tagesvorhersage",daily_extended_days:"Tage der erweiterten Vorhersage",show_forecast_pop:"Regenwahrscheinlichkeit in Vorhersage anzeigen",show_forecast_wind:"Wind in Vorhersage anzeigen",show_gust_in_wind:"Böen im Wind-Slot anzeigen",include_today:"Heute in Vorhersage einbeziehen",show_temp_chart:"Temperaturdiagramm anzeigen",show_precip_chart:"Niederschlagsdiagramm anzeigen",precip_chart_min:"Regenskala, mindestens",precip_chart_min_hint:"Die Balken werden an mindestens so viel Regen gemessen, damit wenig Regen ein kurzer Balken ist. Leer: 10 mm (0,4 in). 0: am nassesten Tag.",chart_height:"Höhe des Diagramms",chart_height_hint:"Die Höhe des Diagramms in Pixeln; die Beschriftungen wachsen mit. Leer: 75.",forecast_tooltips:"Vorhersage-Tooltips aktivieren",charts_section:"Diagramme",opt_daily:"Täglich",opt_twice_daily:"Zweimal täglich",opt_horizontal:"Horizontal",opt_vertical:"Vertikal",opt_complete:"Vollständig",opt_observations:"Beobachtungen",opt_forecast:"Vorhersage",opt_title_only:"Nur Titel",opt_system:"System",opt_12hour:"12 Stunden",opt_24hour:"24 Stunden"},card:{tab_daily:"Täglich",tab_hourly:"Stündlich",forecast_chance_of_rain:"Regenwahrscheinlichkeit",forecast_possible_rain:"Möglicher Regen",comfort_dry:"Trocken",comfort_pleasant:"Angenehm",comfort_comfortable:"Behaglich",comfort_slightly_humid:"Leicht feucht",comfort_humid:"Feucht",comfort_muggy:"Schwül",comfort_heavy:"Drückend",rain_rate:"Regenrate",rain_rate_compact:"Regen",uv_index:"UV-Index",icons_not_loaded:"Die Symbole wurden nicht geladen ({file}). Installiere die Karte neu oder lade die Seite neu.",air_good:"Gut",air_fair:"Mittelmäßig",air_moderate:"Mäßig",air_poor:"Schlecht",air_very_poor:"Sehr schlecht",air_extremely_poor:"Extrem schlecht",air_quality:"Luftqualität",air_fog:"vielleicht Nebel",uv_index_compact:"UV",cloud_cover:"Bewölkung",cloud_compact:"Bew.",uv_rating:"UV",feels_like:"Gefühlt",observed_max:"Beobachtet Max",observed_min:"Beobachtet Min",obs_max:"Beob Max",obs_min:"Beob Min",forecast_max:"Max heute",forecast_max_compact:"Max",forecast_min_compact:"Min",forecast_min:"Min heute",pos_today:"Vorhersage",pos_tomorrow:"Prog morgen",temp_max_short:"Max",temp_min_short:"Min",temp_max_hint:"Gemessenes Tagesmaximum, Vorhersage in Klammern",temp_min_hint:"Gemessenes Tagesminimum, Vorhersage in Klammern",fire_danger:"Feuer",gust:"Böe",pos_tomorrow_compact:"Morgen"},moonPhases:{new_moon:"Neumond",waxing_crescent:"Zunehmende Sichel",first_quarter:"Erstes Viertel",waxing_gibbous:"Zunehmender Mond",full_moon:"Vollmond",waning_gibbous:"Abnehmender Mond",last_quarter:"Letztes Viertel",waning_crescent:"Abnehmende Sichel"},windDirections:["N","NNO","NO","ONO","O","OSO","SO","SSO","S","SSW","SW","WSW","W","WNW","NW","NNW","N"]},es:{sager:{sky_clear:"El cielo está despejado",sky_partly:"Las nubes son dispersas",sky_cloudy:"El cielo está nuboso",sky_overcast:"El cielo está cubierto",temp_label:"Temperatura:",wind_label:"Viento:",A:"Buen tiempo",B:"Bueno y más cálido",C:"Bueno y más fresco",D:"Inestable",E:"Inestable y más cálido",F:"Inestable y más fresco",G:"Nubosidad creciente, luego precipitaciones",H:"Nubosidad creciente, luego precipitaciones; más cálido",J:"Chubascos",K:"Chubascos y más cálido",L:"Chubascos y más fresco",M:"Precipitaciones",N:"Precipitaciones y más cálido",P:"Precipitaciones, refrescando; mejora en 24 horas",R:"Precipitaciones, mejora en 12 horas",S:"Precipitaciones, mejora en 12 horas; más fresco",T:"Precipitaciones, mejora en 6 horas",U:"Precipitaciones, mejora en 6 horas; más fresco",W:"Precipitaciones, luego bueno en 6 horas; más fresco",X:"Inestable, luego bueno",Y:"Inestable, luego bueno en 6 horas; más fresco",wind_D:"Amainando",wind_N:"Probablemente en aumento",wind_S:"Fuerte, posible temporal",wind_U:"Poco cambio",temp_warmer:"Más cálido",temp_cooler:"Más fresco",temp_steady:"Poco cambio"},warning:{type_1:"Viento",type_2:"Nieve y hielo",type_3:"Tormentas",type_4:"Niebla",type_5:"Temperaturas altas",type_6:"Temperaturas bajas",type_7:"Fenómeno costero",type_8:"Incendio forestal",type_9:"Aludes",type_10:"Lluvia",type_11:"Inundación",type_12:"Inundación",type_13:"Lluvia e inundación",type_14:"Peligro marítimo",type_15:"Sequía",level_2:"Aviso amarillo",level_3:"Aviso naranja",level_4:"Aviso rojo",until:"hasta",join:" + ",lower_after_level:"no"},zambrettiLong:{a:"El tiempo se mantendrá estable y despejado.",b:"Se espera buen tiempo.",c:"Se espera que el tiempo mejore y se despeje.",d:"Bueno al principio, pero volviéndose gradualmente inestable.",e:"Mayormente bueno con posibilidad de chubascos pasajeros.",f:"Tiempo bastante bueno con tendencia a mejorar.",g:"Bastante bueno, con posibles chubascos al principio.",h:"Bastante bueno, con chubascos esperados más tarde.",i:"Chubascos al principio, luego el tiempo mejorará.",j:"Tiempo variable con tendencia a mejorar.",k:"Bastante bueno, pero los chubascos son probables.",l:"Tiempo algo inestable, despejándose más tarde.",m:"Tiempo inestable que probablemente mejorará.",n:"Chubascos alternando con intervalos despejados.",o:"Chubascos, con el tiempo empeorando gradualmente.",p:"Tiempo variable con algo de lluvia en algunas zonas.",q:"Tiempo inestable con breves intervalos buenos.",r:"Tiempo inestable, con lluvia esperada más tarde.",s:"Tiempo inestable con lluvia a ratos.",t:"Tiempo muy inestable en general.",u:"Lluvia ocasional con condiciones empeorando.",v:"Lluvia a ratos, el tiempo sigue muy inestable.",w:"Períodos frecuentes de lluvia.",x:"Tiempo lluvioso y muy inestable.",y:"Tiempo tormentoso con posibilidad de mejora.",z:"Tiempo tormentoso con lluvia abundante.",rising:"La presión está subiendo.",steady:"La presión se mantiene estable.",falling:"La presión está bajando."},zambretti:{a:"Estable y despejado",b:"Buen tiempo",c:"Mejorando, despejándose",d:"Bueno, tendiendo a inestable",e:"Bueno, posibles chubascos",f:"Bastante bueno, mejorando",g:"Bastante bueno, posibles chubascos al principio",h:"Bastante bueno, chubascos más tarde",i:"Chubascos al principio, mejorando",j:"Variable, mejorando",k:"Bastante bueno, chubascos probables",l:"Algo inestable, despejando más tarde",m:"Inestable, probable mejora",n:"Chubascos con claros",o:"Chubascos, tendiendo a inestable",p:"Variable, algo de lluvia",q:"Inestable, breves intervalos buenos",r:"Inestable, lluvia más tarde",s:"Inestable, algo de lluvia",t:"Muy inestable en general",u:"Lluvia ocasional, empeorando",v:"Lluvia a ratos, muy inestable",w:"Lluvia a intervalos frecuentes",x:"Lluvia, muy inestable",y:"Tormentoso, posible mejora",z:"Tormentoso, mucha lluvia"},editor:{overview_section:"Resumen",extended_section:"Extendida",extended_separator:"Cada fuente en su línea",extended_separator_hint:"De lo contrario, varias fuentes se juntan en un párrafo",warnings_section:"Avisos",entity_hourly:"Entidad meteorológica horaria",hourly_wind:"Mostrar viento",hourly_wind_hint:"Velocidad bajo cada hora",hourly_precipitation_hint:"Solo bajo las horas que la esperan",hourly_precipitation:"Mostrar precipitación",hourly_pop:"Mostrar probabilidad de lluvia",hourly_pop_hint:"Un porcentaje bajo las horas en que puede llover",all_entities:"Mostrar todas las entidades en las listas",all_entities_hint:"Las listas ofrecen solo lo que cada campo puede leer (un sensor de temperatura para una temperatura). Actívalo para verlo todo.",hourly_shade_night_hint:"Calculado por la posición del sol, no leído de un sensor",hourly_shade_night:"Oscurecer las horas nocturnas",hourly_forecast_step_hint:"Una hora de cada n — 3 convierte 24 horas en ocho columnas",hourly_group:"Combinar las horas de un paso",hourly_group_hint:"La lluvia se suma y gana el viento más fuerte y el peor tiempo. Desactivado: se toma una hora de cada n",hourly_forecast_step:"Paso (horas)",hourly_heading:"Pronóstico horario",entity_hourly_hint:"Una entidad que admita pronóstico horario — a menudo un proveedor distinto del usado para los días",hourly_switch_hint:"Con el pronóstico diario también activo, unas pestañas permiten elegir; desactivado, solo se muestran las horas.",hourly_forecast_hours:"Horas a mostrar",hourly_forecast_hours_hint:"1 a 48",entity_warning:"Entidad de avisos",entity_lightning_distance:"Distancia del rayo",entity_lightning_azimuth:"Dirección del rayo",lightning_max_distance:"Avisar hasta ({unit})",lightning_max_distance_hint:"Las tormentas más lejanas se ignoran. Por defecto {default}.",entity_lightning_hint:"Un detector añade su propia fila cuando hay tormenta cerca, coloreada por distancia: rojo bajo 15 km, ámbar hasta 30. Dejar vacío para ignorar los rayos.",entity_solar_radiation:"Radiación solar",cloud_min_elevation_am:"Elevación solar mín., mañana",cloud_min_elevation_pm:"Elevación solar mín., tarde",cloud_min_elevation_hint:"Por debajo no se mide el cielo — suba el lado donde un edificio o árbol da sombra al sensor. 10° por defecto.",entity_solar_radiation_hint:"Piranómetro en W/m² — de ahí se deriva la nubosidad de día",entity_cloud_cover:"Nubosidad (de noche)",entity_rain_rate:"Intensidad de lluvia",entity_dew_point:"Entidad de punto de rocío",show_comfort:"Mostrar la sensación",show_comfort_hint:"Una palabra bajo la sensación térmica, según el punto de rocío: seco, cómodo, bochornoso",entity_uv_index:"Entidad del índice UV",entity_pm25:"Sensor PM2.5 (µg/m³)",entity_pm10:"Sensor PM10 (µg/m³)",air_warning:"Avisar cuando el aire es desfavorable",air_warning_hint:"Una fila cuando PM2.5 o PM10 es desfavorable o peor según el índice europeo de calidad del aire. Con humedad por encima del 90 % añade que puede ser niebla, que los sensores baratos cuentan como polvo.",air_decimals:"Decimales para la calidad del aire",entity_rain_rate_hint:"En mm/h - la lluvia medida prevalece sobre un proveedor que anuncia cielo despejado",cloud_cover_oktas:"Octas en vez de porcentaje",cloud_overrides_icon:"La medición corrige el icono",cloud_overrides_icon_hint:"Solo ante contradicción evidente — despejado con nubes densas o al revés",entity_warning_hint:"Un sensor binario de MeteoAlarm (o compatible) — la fila solo aparece con un aviso activo",warning_show_expiry:"Mostrar hasta cuándo",slots_section:"Ranuras",daily_forecast_section:"Pronóstico diario",wind_bearing_icon:"Flecha de dirección del viento",slot_tap_more_info:"Tocar un valor abre el historial",moon_icon_only:"Fase lunar: solo icono",local_forecast:"Pronóstico local",sections_heading:"Secciones de la tarjeta",topics_heading:"Ajustes por tema",topic_appearance:"Apariencia",topic_warnings:"Avisos",topic_sky:"Cielo y lluvia de los sensores",topic_local_forecast:"Pronóstico local",topic_card:"Tarjeta e idioma",hint_warnings:"Tiempo peligroso y rayos cerca",hint_overview:"El tiempo ahora y la previsión de hoy",hint_extended:"La previsión de hoy en texto, con UV y riesgo de incendio",hint_slots:"Lecturas en dos columnas: viento, presión, humedad…",hint_daily_forecast:"Los próximos días: tiempo, temperaturas, lluvia, viento",hint_hourly_forecast:"Las próximas horas: tiempo, temperatura, lluvia, viento",hint_charts:"Temperatura y lluvia por día",hint_topic_appearance:"Iconos, efectos del tiempo y cómo se ven los números",hint_topic_warnings:"Fuente, rayos, estilo y riesgo de incendio",hint_topic_sky:"Los sensores de sol y lluvia que corrigen el icono",hint_topic_local_forecast:"Una previsión propia a partir del barómetro, el viento y el cielo",hint_topic_card:"Título, idioma y formato de hora",interactions:"Interacciones",group_days:"Los días",group_icons:"Iconos",group_effects:"Efectos del tiempo",group_overview:"Resumen",group_numbers:"Números",group_readings:"Lecturas",group_fire_danger:"Peligro de incendio",group_barometer:"Barómetro",colour_fire_danger_slots:"Colorear el peligro de incendio en las casillas",colour_fire_danger_daily:"Colorear el peligro de incendio en el pronóstico diario",choose_fire_danger_first:"Elige primero una entidad de peligro de incendio",entity_uv_today:"Pronóstico UV (hoy)",entity_fire_today:"Peligro de incendio (hoy)",daily_forecast_date:"Fecha junto al día",local_forecast_verbose:"Texto de pronóstico detallado",forecast_altitude:"Altitud de la estación (m)",forecast_algorithm:"Algoritmo de pronóstico",forecast_algorithm_hint:"Sager también lee el cielo y el giro del viento, por lo que llama nublada una mañana cubierta que Zambretti llama buena",entity_wind_bearing_6h:"Dirección del viento hace seis horas",entity_wind_bearing_6h_hint:"Un ayudante Statistics sobre el sensor de dirección — Sager necesita el cambio, que un panel no recuerda",forecast_altitude_hint:"Dejar vacío si el sensor informa presión relativa (nivel del mar)",forecast_altitude_relative:"Un barómetro relativo marca unos 1013 hPa en un día normal, sea cual sea la altura.",forecast_altitude_use_ha:"Usar {n} m de Home Assistant",trend_window:"Ventana de tendencia (h)",trend_window_hint:"Debe coincidir con la ventana temporal de tu ayudante Derivative — por defecto 3",compact_slots:"Etiquetas compactas",sun_overrides_icon:"Icono día/noche según el sol",show_static_icons:"Iconos estáticos",time_format:"Formato de hora",locale:"Idioma",icon_pack:"Paquete de iconos",effects:"Efectos del tiempo",effects_off:"Desactivados",effects_subtle:"Sutiles",effects_full:"Completos",effects_area:"Dónde se muestran los efectos",effects_area_overview:"Parte superior de la tarjeta",effects_area_card:"Toda la tarjeta",effects_hint:"Nubes, lluvia, nieve, estrellas, niebla y rayos detrás de la tarjeta, según el icono que ha elegido. Nada se mueve si el dispositivo está configurado para reducir el movimiento",warning_style:"Estilo de los avisos",warning_style_soft:"Suave",warning_style_classic:"Clásico",opt_default:"Predeterminado",opt_locale_auto:"Automático (navegador)",tap_action:"Acción al tocar",hold_action:"Acción al mantener",double_tap_action:"Doble toque",icon_path:"Ruta del icono",icon_path_hint:"Use {condition} como marcador — ej. /local/icons/{condition}.svg",overview_layout:"Diseño del resumen",condition_alignment:"Alineación del texto",align_left:"Izquierda",align_center:"Centro",align_right:"Derecha",card_title_1:"Título de tarjeta línea 1",card_title_2:"Título de tarjeta línea 2",entity_temperature:"Entidad temperatura actual",entity_apparent_temp:"Entidad sensación térmica",entity_forecast_icon:"Entidad icono de pronóstico",entity_forecast_icon_1:"Entidad icono de pronóstico 1",entity_summary:"Entidad resumen de pronóstico",entity_summary_1:"Entidad resumen de pronóstico 1",entity_extended:"Entidad pronóstico extendido",entity_extended_1:"Entidad pronóstico extendido 1",use_attribute:"Usar atributo",attribute:"Atributo",slot_l1:"Ranura izquierda 1",slot_l2:"Ranura izquierda 2",slot_l3:"Ranura izquierda 3",slot_l4:"Ranura izquierda 4",slot_l5:"Ranura izquierda 5",slot_l6:"Ranura izquierda 6",slot_l7:"Ranura izquierda 7",slot_l8:"Ranura izquierda 8",slot_r1:"Ranura derecha 1",slot_r2:"Ranura derecha 2",slot_r3:"Ranura derecha 3",slot_r4:"Ranura derecha 4",slot_r5:"Ranura derecha 5",slot_r6:"Ranura derecha 6",slot_r7:"Ranura derecha 7",slot_r8:"Ranura derecha 8",slot_opt_humidity:"Humedad actual",slot_opt_rainfall:"Precipitación registrada hoy",slot_opt_rain_rate:"Intensidad de la lluvia ahora",slot_opt_uv_index:"Índice UV medido",slot_opt_pm25:"Partículas PM2.5",slot_opt_pm10:"Partículas PM10",slot_opt_pressure:"Presión atmosférica actual",slot_opt_wind:"Viento actual",slot_opt_wind_gust:"Ráfaga de viento actual",slot_opt_wind_kt:"Viento actual en nudos",slot_opt_visibility:"Visibilidad actual",slot_opt_observed_max:"Máxima observada hoy",slot_opt_observed_min:"Mínima observada hoy",slot_opt_forecast_max:"Máxima prevista hoy",slot_opt_forecast_min:"Mínima prevista hoy",slot_opt_temp_next:"Próxima temperatura mín./máx.",slot_opt_temp_following:"Siguiente temperatura mín./máx.",slot_opt_temp_maximums:"Máxima observada/prevista",slot_opt_temp_minimums:"Mínima observada/prevista",slot_opt_sun_next:"Próxima salida o puesta del sol",slot_opt_sun_following:"Siguiente salida o puesta del sol",slot_opt_moon:"Fase lunar",slot_opt_cloud_cover:"Cobertura de nubes",slot_opt_pop:"Probabilidad de lluvia",slot_opt_popforecast:"Previsión de precipitación",slot_opt_possible_today:"Precipitación prevista hoy",slot_opt_possible_tomorrow:"Precipitación prevista mañana",slot_opt_uv_summary:"Previsión UV de hoy",slot_opt_fire_danger:"Peligro de incendio hoy",slot_opt_custom:"Entidad propia {n}",slot_opt_empty:"Ranura vacía",slot_opt_remove:"Quitar ranura",whats_new_title:"Novedades en 2.7",whats_new_body:"El tiempo puede moverse detrás de la tarjeta, los iconos pueden ser fotografías y la calidad del aire tiene sus propias ranuras. Prueba las dos primeras aquí: no se guarda nada hasta que pulses {save}.",whats_new_tried:"La tarjeta ya tiene los iconos photoreal y los efectos meteorológicos suaves. Pulsa {save} para conservarlos, o Deshacer.",whats_new_save:"Guardar",whats_new_try:"Probar",whats_new_undo:"Deshacer",whats_new_hide:"No volver a mostrar",badge_new:"Nuevo",badge_new_count:"{n} nuevos",today_temp_decimals:"Decimales de temperatura de hoy",today_rain_decimals:"Decimales de lluvia de hoy",forecast_temp_decimals:"Decimales de temperatura prevista",pressure_decimals:"Decimales de presión",wind_decimals:"Decimales del viento",wind_decimals_hint:"Útil en m/s, donde los enteros son imprecisos",show_separator:"Mostrar separador",show_temp_decimals:"Mostrar decimales de temperatura",entity_humidity:"Humedad",entity_pressure:"Presión atmosférica",entity_pressure_trend:"Entidad tendencia de presión (opcional — sensor derivative/trend)",entity_pop:"Probabilidad de lluvia",entity_pos:"Lluvia posible hoy",entity_2day_pos:"Lluvia posible mañana",entity_rainfall:"Lluvia de hoy",entity_fire_danger:"Peligro de incendio",entity_uv_summary:"Alerta UV",entity_sun:"Entidad sol",entity_moon:"Entidad fase lunar",entity_visibility:"Entidad visibilidad",entity_wind_speed:"Entidad velocidad del viento",entity_wind_bearing:"Entidad dirección del viento",entity_wind_gust:"Entidad rachas",entity_wind_speed_kt:"Entidad velocidad del viento (kt)",entity_wind_gust_kt:"Entidad rachas (kt)",entity_update_time:"Entidad hora de actualización",update_time_prefix:"Prefijo hora de actualización",entity_observed_max:"Entidad máx. observado",entity_observed_min:"Entidad mín. observado",entity_forecast_max:"Entidad máx. previsto",entity_forecast_max_1:"Entidad máx. previsto 1",entity_forecast_min:"Entidad mín. previsto",entity_forecast_min_1:"Entidad mín. previsto 1",entity_temp_next:"Entidad próxima temperatura",entity_temp_next_label:"Etiqueta próxima temperatura",entity_temp_following:"Entidad temperatura siguiente",entity_temp_fol_label:"Etiqueta temperatura siguiente",entity_fire_danger_1:"Entidad peligro de incendio 1",entity_pop_1:"Entidad probabilidad de lluvia 1",entity_pos_1:"Entidad lluvia posible 1",custom1_value:"Personalizado valor 1",custom2_value:"Personalizado valor 2",custom3_value:"Personalizado valor 3",custom4_value:"Personalizado valor 4",custom1_icon:"Personalizado icono 1",custom2_icon:"Personalizado icono 2",custom3_icon:"Personalizado icono 3",custom4_icon:"Personalizado icono 4",custom1_units:"Personalizado unidades 1",custom2_units:"Personalizado unidades 2",custom3_units:"Personalizado unidades 3",custom4_units:"Personalizado unidades 4",custom1_label:"Personalizado etiqueta (opcional) 1",custom2_label:"Personalizado etiqueta (opcional) 2",custom3_label:"Personalizado etiqueta (opcional) 3",custom4_label:"Personalizado etiqueta (opcional) 4",weather_entity:"Entidad meteorológica con pronósticos",forecast_type:"Tipo de pronóstico",daily_forecast_layout:"Diseño del pronóstico diario",daily_forecast_days:"Días del pronóstico diario",daily_extended_days:"Días del pronóstico extendido",show_forecast_pop:"Probabilidad de precipitación en el pronóstico",show_forecast_wind:"Viento en el pronóstico",show_gust_in_wind:"Rachas en la ranura de viento",include_today:"Incluir hoy en el pronóstico",show_temp_chart:"Mostrar gráfico de temperatura",show_precip_chart:"Mostrar gráfico de precipitación",precip_chart_min:"Escala de lluvia, al menos",precip_chart_min_hint:"Las barras se miden con al menos esta cantidad, para que poca lluvia sea una barra corta. Vacío: 10 mm (0,4 in). 0: según el día más lluvioso.",chart_height:"Altura del gráfico",chart_height_hint:"La altura del gráfico en píxeles; las etiquetas crecen con ella. Vacío: 75.",forecast_tooltips:"Activar información emergente",charts_section:"Gráficos",opt_daily:"Diario",opt_twice_daily:"Dos veces al día",opt_horizontal:"Horizontal",opt_vertical:"Vertical",opt_complete:"Completo",opt_observations:"Observaciones",opt_forecast:"Pronóstico",opt_title_only:"Solo título",opt_system:"Sistema",opt_12hour:"12 horas",opt_24hour:"24 horas"},card:{tab_daily:"Diaria",tab_hourly:"Horaria",forecast_chance_of_rain:"Probabilidad de lluvia",forecast_possible_rain:"Lluvia posible",comfort_dry:"Seco",comfort_pleasant:"Agradable",comfort_comfortable:"Cómodo",comfort_slightly_humid:"Algo húmedo",comfort_humid:"Húmedo",comfort_muggy:"Bochornoso",comfort_heavy:"Sofocante",rain_rate:"Intensidad",rain_rate_compact:"Int.",uv_index:"Índice UV",icons_not_loaded:"Los iconos no se cargaron ({file}). Reinstala la tarjeta o recarga la página.",air_good:"Buena",air_fair:"Razonablemente buena",air_moderate:"Regular",air_poor:"Desfavorable",air_very_poor:"Muy desfavorable",air_extremely_poor:"Extremadamente desfavorable",air_quality:"Calidad del aire",air_fog:"puede ser niebla",uv_index_compact:"UV",cloud_cover:"Nubosidad",cloud_compact:"Nub.",uv_rating:"UV",feels_like:"Sensación",observed_max:"Observado Max",observed_min:"Observado Min",obs_max:"Obs Max",obs_min:"Obs Min",forecast_max:"Máx hoy",forecast_max_compact:"Máx",forecast_min_compact:"Mín",forecast_min:"Mín hoy",pos_today:"Previsión",pos_tomorrow:"Prev mañana",temp_max_short:"Máx",temp_min_short:"Mín",temp_max_hint:"Máxima medida hoy, previsión entre paréntesis",temp_min_hint:"Mínima medida hoy, previsión entre paréntesis",fire_danger:"Fuego",gust:"Ráfaga",pos_tomorrow_compact:"Mañ"},moonPhases:{new_moon:"Luna nueva",waxing_crescent:"Creciente",first_quarter:"Cuarto creciente",waxing_gibbous:"Luna creciente",full_moon:"Luna llena",waning_gibbous:"Luna menguante",last_quarter:"Cuarto menguante",waning_crescent:"Menguante"},windDirections:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO","N"]},fr:{sager:{sky_clear:"Le ciel est dégagé",sky_partly:"Les nuages sont épars",sky_cloudy:"Le ciel est nuageux",sky_overcast:"Le ciel est couvert",temp_label:"Température :",wind_label:"Vent :",A:"Beau temps",B:"Beau et plus doux",C:"Beau et plus frais",D:"Instable",E:"Instable et plus doux",F:"Instable et plus frais",G:"Nébulosité croissante, puis précipitations",H:"Nébulosité croissante, puis précipitations ; plus doux",J:"Averses",K:"Averses et plus doux",L:"Averses et plus frais",M:"Précipitations",N:"Précipitations et plus doux",P:"Précipitations, rafraîchissement ; amélioration sous 24 heures",R:"Précipitations, amélioration sous 12 heures",S:"Précipitations, amélioration sous 12 heures ; plus frais",T:"Précipitations, amélioration sous 6 heures",U:"Précipitations, amélioration sous 6 heures ; plus frais",W:"Précipitations, puis beau sous 6 heures ; plus frais",X:"Instable, puis beau",Y:"Instable, puis beau sous 6 heures ; plus frais",wind_D:"Faiblissant",wind_N:"Probablement en hausse",wind_S:"Fort, coups de vent possibles",wind_U:"Peu de changement",temp_warmer:"Plus doux",temp_cooler:"Plus frais",temp_steady:"Peu de changement"},warning:{type_1:"Vent",type_2:"Neige et verglas",type_3:"Orages",type_4:"Brouillard",type_5:"Fortes chaleurs",type_6:"Grand froid",type_7:"Phénomène côtier",type_8:"Feu de forêt",type_9:"Avalanches",type_10:"Pluie",type_11:"Inondation",type_12:"Inondation",type_13:"Pluie et inondation",type_14:"Danger maritime",type_15:"Sécheresse",level_2:"Vigilance jaune",level_3:"Vigilance orange",level_4:"Vigilance rouge",until:"jusqu'à",join:" + ",lower_after_level:"no"},zambrettiLong:{a:"Le temps restera stable et beau.",b:"Du beau temps est attendu.",c:"Le temps devrait s'éclaircir et devenir beau.",d:"Beau au début, mais devenant progressivement instable.",e:"Généralement beau avec un risque d'averses passagères.",f:"Assez beau temps avec une tendance à l'amélioration.",g:"Assez beau, avec des averses possibles au début.",h:"Assez beau, avec des averses attendues plus tard.",i:"Averses au début, puis le temps s'améliorera.",j:"Temps variable avec une tendance à l'amélioration.",k:"Assez beau, mais des averses sont probables.",l:"Temps plutôt instable, s'éclaircissant plus tard.",m:"Temps instable qui devrait s'améliorer.",n:"Averses alternant avec de belles éclaircies.",o:"Averses, le temps se dégradant progressivement.",p:"Temps variable avec un peu de pluie par endroits.",q:"Temps instable avec de brèves éclaircies.",r:"Temps instable, avec de la pluie attendue plus tard.",s:"Temps instable avec de la pluie par moments.",t:"Temps très instable dans l'ensemble.",u:"Pluie occasionnelle avec des conditions se dégradant.",v:"Pluie par moments, le temps reste très instable.",w:"Épisodes de pluie fréquents.",x:"Temps pluvieux et très instable.",y:"Temps orageux avec une possibilité d'amélioration.",z:"Temps orageux avec de fortes pluies.",rising:"La pression est en hausse.",steady:"La pression est stable.",falling:"La pression est en baisse."},zambretti:{a:"Beau temps établi",b:"Beau temps",c:"Amélioration, éclaircies",d:"Beau, devenant instable",e:"Beau, averses possibles",f:"Assez beau, en amélioration",g:"Assez beau, averses possibles au début",h:"Assez beau, averses plus tard",i:"Averses au début, amélioration",j:"Variable, en amélioration",k:"Assez beau, averses probables",l:"Plutôt instable, éclaircies plus tard",m:"Instable, amélioration probable",n:"Averses, belles éclaircies",o:"Averses, devenant instable",p:"Variable, un peu de pluie",q:"Instable, brèves éclaircies",r:"Instable, pluie plus tard",s:"Instable, un peu de pluie",t:"Très instable dans l'ensemble",u:"Pluie occasionnelle, dégradation",v:"Pluie par moments, très instable",w:"Pluie à intervalles fréquents",x:"Pluie, très instable",y:"Orageux, amélioration possible",z:"Orageux, pluie abondante"},editor:{overview_section:"Vue d'ensemble",extended_section:"Étendue",extended_separator:"Chaque source à la ligne",extended_separator_hint:"Sinon plusieurs sources se confondent en un paragraphe",warnings_section:"Vigilance",entity_hourly:"Entité météo horaire",hourly_wind:"Afficher le vent",hourly_wind_hint:"Vitesse sous chaque heure",hourly_precipitation_hint:"Seulement sous les heures concernées",hourly_precipitation:"Afficher les précipitations",hourly_pop:"Afficher la probabilité de pluie",hourly_pop_hint:"Un pourcentage sous les heures où la pluie est possible",all_entities:"Afficher toutes les entités dans les listes",all_entities_hint:"Les listes ne proposent que ce que chaque champ sait lire (un capteur de température pour une température). Activez pour tout voir.",hourly_shade_night_hint:"Calculé d'après la position du soleil, pas lu d'un capteur",hourly_shade_night:"Assombrir les heures de nuit",hourly_forecast_step_hint:"Une heure sur n — 3 transforme 24 heures en huit colonnes",hourly_group:"Regrouper les heures d'un pas",hourly_group_hint:"La pluie est additionnée, le vent le plus fort et le pire temps l'emportent. Désactivé : une heure sur n est retenue",hourly_forecast_step:"Pas (heures)",hourly_heading:"Prévision horaire",entity_hourly_hint:"Une entité météo prenant en charge les prévisions horaires — souvent un fournisseur différent de celui des jours",hourly_switch_hint:"Avec la prévision quotidienne également activée, des onglets permettent de choisir ; désactivée, seules les heures s'affichent.",hourly_forecast_hours:"Heures affichées",hourly_forecast_hours_hint:"1 à 48",entity_warning:"Entité de vigilance",entity_lightning_distance:"Distance de la foudre",entity_lightning_azimuth:"Direction de la foudre",lightning_max_distance:"Alerter jusqu'à ({unit})",lightning_max_distance_hint:"Les orages plus lointains sont ignorés. {default} par défaut.",entity_lightning_hint:"Un détecteur ajoute sa propre ligne quand un orage approche, colorée selon la distance : rouge sous 15 km, orange jusqu'à 30. Laisser vide pour ignorer la foudre.",entity_solar_radiation:"Rayonnement solaire",cloud_min_elevation_am:"Hauteur min. du soleil, matin",cloud_min_elevation_pm:"Hauteur min. du soleil, soir",cloud_min_elevation_hint:"En dessous, le ciel n'est pas mesuré — augmentez le côté où un bâtiment ou un arbre ombrage le capteur. 10° par défaut.",entity_solar_radiation_hint:"Pyranomètre en W/m² — la nébulosité en est déduite de jour",entity_cloud_cover:"Nébulosité (la nuit)",entity_rain_rate:"Intensité de pluie",entity_dew_point:"Entité point de rosée",show_comfort:"Afficher le ressenti",show_comfort_hint:"Un mot sous la température ressentie, d'après le point de rosée : sec, confortable, lourd",entity_uv_index:"Entité indice UV",entity_pm25:"Capteur PM2.5 (µg/m³)",entity_pm10:"Capteur PM10 (µg/m³)",air_warning:"Avertir quand l’air est mauvais",air_warning_hint:"Une ligne quand PM2.5 ou PM10 est mauvais ou pire selon l’indice européen de la qualité de l’air. Au-delà de 90 % d’humidité, elle précise que ce peut être du brouillard, que les capteurs bon marché comptent comme de la poussière.",air_decimals:"Décimales pour la qualité de l’air",entity_rain_rate_hint:"En mm/h - la pluie mesurée prime sur un fournisseur annonçant un ciel clair",cloud_cover_oktas:"Octas au lieu de pourcentage",cloud_overrides_icon:"La mesure corrige l'icône",cloud_overrides_icon_hint:"Uniquement en cas de contradiction flagrante — ciel clair annoncé sous couverture dense",entity_warning_hint:"Un capteur binaire MeteoAlarm (ou compatible) — la ligne n'apparaît qu'en cas de vigilance active",warning_show_expiry:"Afficher la fin de validité",slots_section:"Emplacements",daily_forecast_section:"Prévisions",wind_bearing_icon:"Flèche de direction du vent",slot_tap_more_info:"Toucher une valeur ouvre l'historique",moon_icon_only:"Phase de lune : icône seule",local_forecast:"Prévision locale",sections_heading:"Sections de la carte",topics_heading:"Réglages par thème",topic_appearance:"Apparence",topic_warnings:"Alertes",topic_sky:"Ciel et pluie des capteurs",topic_local_forecast:"Prévision locale",topic_card:"Carte et langue",hint_warnings:"Temps dangereux et foudre à proximité",hint_overview:"Le temps actuel et la prévision du jour",hint_extended:"La prévision du jour en texte, avec UV et risque d’incendie",hint_slots:"Mesures sur deux colonnes : vent, pression, humidité…",hint_daily_forecast:"Les jours à venir : temps, températures, pluie, vent",hint_hourly_forecast:"Les heures à venir : temps, température, pluie, vent",hint_charts:"Température et pluie par jour",hint_topic_appearance:"Icônes, effets météo et affichage des nombres",hint_topic_warnings:"Source, foudre, style et risque d’incendie",hint_topic_sky:"Les capteurs de soleil et de pluie qui corrigent l’icône",hint_topic_local_forecast:"Une prévision propre à partir du baromètre, du vent et du ciel",hint_topic_card:"Titre, langue et format de l’heure",interactions:"Interactions",group_days:"Les jours",group_icons:"Icônes",group_effects:"Effets météo",group_overview:"Aperçu",group_numbers:"Nombres",group_readings:"Mesures",group_fire_danger:"Risque d’incendie",group_barometer:"Baromètre",colour_fire_danger_slots:"Colorer le risque d’incendie dans les emplacements",colour_fire_danger_daily:"Colorer le risque d’incendie dans la prévision quotidienne",choose_fire_danger_first:"Choisissez d’abord une entité de risque d’incendie",entity_uv_today:"Prévision UV (aujourd'hui)",entity_fire_today:"Danger d'incendie (aujourd'hui)",daily_forecast_date:"Date à côté du jour",local_forecast_verbose:"Texte de prévision détaillé",forecast_altitude:"Altitude de la station (m)",forecast_algorithm:"Algorithme de prévision",forecast_algorithm_hint:"Sager tient compte du ciel et de la rotation du vent : il qualifie de couvert un matin gris que Zambretti dit beau",entity_wind_bearing_6h:"Direction du vent il y a six heures",entity_wind_bearing_6h_hint:"Un assistant Statistics sur votre capteur de direction — Sager a besoin de l'évolution, qu'un tableau de bord ne mémorise pas",forecast_altitude_hint:"Laisser vide si le capteur fournit une pression relative (niveau de la mer)",forecast_altitude_relative:"Un baromètre relatif indique environ 1013 hPa un jour ordinaire, quelle que soit l’altitude.",forecast_altitude_use_ha:"Prendre {n} m de Home Assistant",trend_window:"Fenêtre de tendance (h)",trend_window_hint:"Doit correspondre à la fenêtre temporelle de votre assistant Derivative — 3 par défaut",compact_slots:"Libellés compacts",sun_overrides_icon:"Icône jour/nuit selon le soleil",show_static_icons:"Icônes statiques",time_format:"Format horaire",locale:"Langue",icon_pack:"Pack d'icônes",effects:"Effets météo",effects_off:"Désactivés",effects_subtle:"Discrets",effects_full:"Complets",effects_area:"Où les effets s'affichent",effects_area_overview:"Partie haute de la carte",effects_area_card:"Toute la carte",effects_hint:"Nuages, pluie, neige, étoiles, brouillard et éclairs derrière la carte, d'après l'icône qu'elle a choisie. Rien ne bouge si l'appareil est réglé pour réduire les animations",warning_style:"Style des alertes",warning_style_soft:"Doux",warning_style_classic:"Classique",opt_default:"Par défaut",opt_locale_auto:"Automatique (navigateur)",tap_action:"Action au toucher",hold_action:"Action maintenue",double_tap_action:"Double toucher",icon_path:"Chemin d'icône",icon_path_hint:"Utilisez {condition} comme espace réservé — ex. /local/icons/{condition}.svg",overview_layout:"Disposition de la vue d'ensemble",condition_alignment:"Alignement du texte",align_left:"Gauche",align_center:"Centre",align_right:"Droite",card_title_1:"Titre de la carte ligne 1",card_title_2:"Titre de la carte ligne 2",entity_temperature:"Entité température actuelle",entity_apparent_temp:"Entité température ressentie",entity_forecast_icon:"Entité icône de prévision",entity_forecast_icon_1:"Entité icône de prévision 1",entity_summary:"Entité résumé de prévision",entity_summary_1:"Entité résumé de prévision 1",entity_extended:"Entité prévision étendue",entity_extended_1:"Entité prévision étendue 1",use_attribute:"Utiliser l'attribut",attribute:"Attribut",slot_l1:"Emplacement gauche 1",slot_l2:"Emplacement gauche 2",slot_l3:"Emplacement gauche 3",slot_l4:"Emplacement gauche 4",slot_l5:"Emplacement gauche 5",slot_l6:"Emplacement gauche 6",slot_l7:"Emplacement gauche 7",slot_l8:"Emplacement gauche 8",slot_r1:"Emplacement droit 1",slot_r2:"Emplacement droit 2",slot_r3:"Emplacement droit 3",slot_r4:"Emplacement droit 4",slot_r5:"Emplacement droit 5",slot_r6:"Emplacement droit 6",slot_r7:"Emplacement droit 7",slot_r8:"Emplacement droit 8",slot_opt_humidity:"Humidité actuelle",slot_opt_rainfall:"Précipitations relevées aujourd'hui",slot_opt_rain_rate:"Intensité de la pluie maintenant",slot_opt_uv_index:"Indice UV mesuré",slot_opt_pm25:"Particules PM2.5",slot_opt_pm10:"Particules PM10",slot_opt_pressure:"Pression atmosphérique actuelle",slot_opt_wind:"Vent actuel",slot_opt_wind_gust:"Rafale actuelle",slot_opt_wind_kt:"Vent actuel en nœuds",slot_opt_visibility:"Visibilité actuelle",slot_opt_observed_max:"Max. observé aujourd'hui",slot_opt_observed_min:"Min. observé aujourd'hui",slot_opt_forecast_max:"Max. prévu aujourd'hui",slot_opt_forecast_min:"Min. prévu aujourd'hui",slot_opt_temp_next:"Prochaine température min./max.",slot_opt_temp_following:"Température min./max. suivante",slot_opt_temp_maximums:"Max. observé/prévu",slot_opt_temp_minimums:"Min. observé/prévu",slot_opt_sun_next:"Prochain lever ou coucher du soleil",slot_opt_sun_following:"Lever ou coucher du soleil suivant",slot_opt_moon:"Phase de la lune",slot_opt_cloud_cover:"Couverture nuageuse",slot_opt_pop:"Probabilité de pluie",slot_opt_popforecast:"Prévision des précipitations",slot_opt_possible_today:"Précipitations prévues aujourd'hui",slot_opt_possible_tomorrow:"Précipitations prévues demain",slot_opt_uv_summary:"Prévision UV du jour",slot_opt_fire_danger:"Risque d'incendie du jour",slot_opt_custom:"Entité personnalisée {n}",slot_opt_empty:"Emplacement vide",slot_opt_remove:"Retirer l'emplacement",whats_new_title:"Nouveautés de la 2.7",whats_new_body:"La météo peut s'animer derrière la carte, les icônes peuvent être des photos et la qualité de l'air a ses propres emplacements. Essayez les deux premières ici : rien n'est enregistré tant que vous n'appuyez pas sur {save}.",whats_new_tried:"La carte a maintenant les icônes photoreal et les effets météo légers. Appuyez sur {save} pour les garder, ou Annuler.",whats_new_save:"Enregistrer",whats_new_try:"Essayer",whats_new_undo:"Annuler",whats_new_hide:"Ne plus afficher",badge_new:"Nouveau",badge_new_count:"{n} nouveaux",today_temp_decimals:"Décimales température du jour",today_rain_decimals:"Décimales pluie du jour",forecast_temp_decimals:"Décimales température prévue",pressure_decimals:"Décimales pression",wind_decimals:"Décimales du vent",wind_decimals_hint:"Utile en m/s, où les entiers sont imprécis",show_separator:"Afficher le séparateur",show_temp_decimals:"Afficher les décimales de température",entity_humidity:"Humidité",entity_pressure:"Pression atmosphérique",entity_pressure_trend:"Entité tendance de pression (optionnel — capteur derivative/trend)",entity_pop:"Risque de pluie",entity_pos:"Pluie possible aujourd'hui",entity_2day_pos:"Pluie possible demain",entity_rainfall:"Pluie du jour",entity_fire_danger:"Risque d'incendie",entity_uv_summary:"Alerte UV",entity_sun:"Entité soleil",entity_moon:"Entité phase de lune",entity_visibility:"Entité visibilité",entity_wind_speed:"Entité vitesse du vent",entity_wind_bearing:"Entité direction du vent",entity_wind_gust:"Entité rafales",entity_wind_speed_kt:"Entité vitesse du vent (kt)",entity_wind_gust_kt:"Entité rafales (kt)",entity_update_time:"Entité heure de mise à jour",update_time_prefix:"Préfixe heure de mise à jour",entity_observed_max:"Entité max observé",entity_observed_min:"Entité min observé",entity_forecast_max:"Entité max prévu",entity_forecast_max_1:"Entité max prévu 1",entity_forecast_min:"Entité min prévu",entity_forecast_min_1:"Entité min prévu 1",entity_temp_next:"Entité température suivante",entity_temp_next_label:"Libellé température suivante",entity_temp_following:"Entité température d'après",entity_temp_fol_label:"Libellé température d'après",entity_fire_danger_1:"Entité risque d'incendie 1",entity_pop_1:"Entité risque de pluie 1",entity_pos_1:"Entité pluie possible 1",custom1_value:"Personnalisé valeur 1",custom2_value:"Personnalisé valeur 2",custom3_value:"Personnalisé valeur 3",custom4_value:"Personnalisé valeur 4",custom1_icon:"Personnalisé icône 1",custom2_icon:"Personnalisé icône 2",custom3_icon:"Personnalisé icône 3",custom4_icon:"Personnalisé icône 4",custom1_units:"Personnalisé unités 1",custom2_units:"Personnalisé unités 2",custom3_units:"Personnalisé unités 3",custom4_units:"Personnalisé unités 4",custom1_label:"Personnalisé libellé (optionnel) 1",custom2_label:"Personnalisé libellé (optionnel) 2",custom3_label:"Personnalisé libellé (optionnel) 3",custom4_label:"Personnalisé libellé (optionnel) 4",weather_entity:"Entité météo avec prévisions",forecast_type:"Type de prévision",daily_forecast_layout:"Disposition des prévisions quotidiennes",daily_forecast_days:"Jours de prévision quotidienne",daily_extended_days:"Jours de prévision étendue",show_forecast_pop:"Probabilité de précipitations dans les prévisions",show_forecast_wind:"Vent dans les prévisions",show_gust_in_wind:"Rafales dans l'emplacement vent",include_today:"Inclure aujourd'hui dans les prévisions",show_temp_chart:"Afficher le graphique de température",show_precip_chart:"Afficher le graphique de précipitations",precip_chart_min:"Échelle de pluie, au moins",precip_chart_min_hint:"Les barres sont rapportées à au moins cette quantité, pour qu’une petite pluie reste une barre courte. Vide : 10 mm (0,4 in). 0 : au jour le plus pluvieux.",chart_height:"Hauteur du graphique",chart_height_hint:"La hauteur du graphique en pixels ; les étiquettes grandissent avec elle. Vide : 75.",forecast_tooltips:"Activer les infobulles de prévision",charts_section:"Graphiques",opt_daily:"Quotidien",opt_twice_daily:"Deux fois par jour",opt_horizontal:"Horizontal",opt_vertical:"Vertical",opt_complete:"Complet",opt_observations:"Observations",opt_forecast:"Prévisions",opt_title_only:"Titre seul",opt_system:"Système",opt_12hour:"12 heures",opt_24hour:"24 heures"},card:{tab_daily:"Quotidien",tab_hourly:"Horaire",forecast_chance_of_rain:"Probabilité de pluie",forecast_possible_rain:"Pluie possible",comfort_dry:"Sec",comfort_pleasant:"Agréable",comfort_comfortable:"Confortable",comfort_slightly_humid:"Un peu humide",comfort_humid:"Humide",comfort_muggy:"Lourd",comfort_heavy:"Étouffant",rain_rate:"Intensité",rain_rate_compact:"Int.",uv_index:"Indice UV",icons_not_loaded:"Les icônes ne se sont pas chargées ({file}). Réinstallez la carte ou rechargez la page.",air_good:"Bon",air_fair:"Moyen",air_moderate:"Dégradé",air_poor:"Mauvais",air_very_poor:"Très mauvais",air_extremely_poor:"Extrêmement mauvais",air_quality:"Qualité de l’air",air_fog:"peut-être du brouillard",uv_index_compact:"UV",cloud_cover:"Nébulosité",cloud_compact:"Néb.",uv_rating:"UV",feels_like:"Ressenti",observed_max:"Observé Max",observed_min:"Observé Min",obs_max:"Obs Max",obs_min:"Obs Min",forecast_max:"Max aujourd'hui",forecast_max_compact:"Max",forecast_min_compact:"Min",forecast_min:"Min aujourd'hui",pos_today:"Prévoir",pos_tomorrow:"Prév demain",temp_max_short:"Max",temp_min_short:"Min",temp_max_hint:"Maximum mesuré aujourd'hui, prévision entre parenthèses",temp_min_hint:"Minimum mesuré aujourd'hui, prévision entre parenthèses",fire_danger:"Feu",gust:"Rafale",pos_tomorrow_compact:"Dem"},moonPhases:{new_moon:"Nouvelle lune",waxing_crescent:"Croissant",first_quarter:"Premier quartier",waxing_gibbous:"Lune croissante",full_moon:"Pleine lune",waning_gibbous:"Lune décroissante",last_quarter:"Dernier quartier",waning_crescent:"Dernier croissant"},windDirections:["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO","N"]},he:{sager:{sky_clear:"השמים בהירים",sky_partly:"העננות מקוטעת",sky_cloudy:"השמים מעוננים",sky_overcast:"השמים מעוננים לחלוטין",temp_label:"טמפרטורה:",wind_label:"רוח:",A:"מזג אוויר נאה",B:"נאה וחם יותר",C:"נאה וקריר יותר",D:"הפכפך",E:"הפכפך וחם יותר",F:"הפכפך וקריר יותר",G:"עננות מתגברת, לאחר מכן משקעים",H:"עננות מתגברת, לאחר מכן משקעים; חם יותר",J:"ממטרים",K:"ממטרים וחם יותר",L:"ממטרים וקריר יותר",M:"משקעים",N:"משקעים וחם יותר",P:"משקעים, התקררות; שיפור תוך 24 שעות",R:"משקעים, שיפור תוך 12 שעות",S:"משקעים, שיפור תוך 12 שעות; קריר יותר",T:"משקעים, שיפור תוך 6 שעות",U:"משקעים, שיפור תוך 6 שעות; קריר יותר",W:"משקעים, לאחר מכן נאה תוך 6 שעות; קריר יותר",X:"הפכפך, לאחר מכן נאה",Y:"הפכפך, לאחר מכן נאה תוך 6 שעות; קריר יותר",wind_D:"נחלשת",wind_N:"ככל הנראה מתחזקת",wind_S:"חזקה, ייתכנו סערות",wind_U:"שינוי מועט",temp_warmer:"חם יותר",temp_cooler:"קריר יותר",temp_steady:"שינוי מועט"},warning:{type_1:"רוחות עזות",type_2:"שלג וקרח",type_3:"סופות רעמים",type_4:"ערפל",type_5:"טמפרטורות גבוהות",type_6:"טמפרטורות נמוכות",type_7:"תופעה חופית",type_8:"שריפת יער",type_9:"מפולות שלגים",type_10:"גשם",type_11:"הצפה",type_12:"הצפה",type_13:"גשם והצפות",type_14:"סכנה ימית",type_15:"בצורת",level_2:"התרעה צהובה",level_3:"התרעה כתומה",level_4:"התרעה אדומה",until:"עד",join:" + ",lower_after_level:"no"},zambrettiLong:{a:"מזג האוויר יישאר יציב ונאה.",b:"צפוי מזג אוויר נאה.",c:"מזג האוויר צפוי להתבהר ולהשתפר.",d:"נאה בתחילה, אך בהדרגה פחות יציב.",e:"נאה ברובו עם סיכוי לממטרים חולפים.",f:"מזג אוויר נאה למדי עם נטייה לשיפור.",g:"נאה למדי, עם ממטרים אפשריים בתחילה.",h:"נאה למדי, עם ממטרים צפויים מאוחר יותר.",i:"ממטרים בתחילה, לאחר מכן מזג האוויר ישתפר.",j:"מזג אוויר הפכפך עם נטייה לשיפור.",k:"נאה למדי, אך ממטרים צפויים.",l:"מזג אוויר לא יציב, מתבהר מאוחר יותר.",m:"מזג אוויר לא יציב שכנראה ישתפר.",n:"ממטרים לסירוגין עם הבהרות.",o:"ממטרים, מזג האוויר מחמיר בהדרגה.",p:"מזג אוויר הפכפך עם מעט גשם מקומי.",q:"מזג אוויר לא יציב עם הבהרות קצרות.",r:"מזג אוויר לא יציב, עם גשם צפוי מאוחר יותר.",s:"מזג אוויר לא יציב עם גשם לעיתים.",t:"מזג אוויר מאוד לא יציב ברובו.",u:"גשם מדי פעם בתנאים מחמירים.",v:"גשם לעיתים, מזג האוויר נותר מאוד לא יציב.",w:"פרקי גשם תכופים.",x:"מזג אוויר גשום ומאוד לא יציב.",y:"מזג אוויר סוער עם סיכוי לשיפור.",z:"מזג אוויר סוער עם גשם כבד.",rising:"הלחץ עולה.",steady:"הלחץ יציב.",falling:"הלחץ יורד."},zambretti:{a:"מזג אוויר נאה ויציב",b:"מזג אוויר נאה",c:"מתבהר",d:"נאה, נעשה פחות יציב",e:"נאה, ייתכנו ממטרים",f:"נאה למדי, שיפור",g:"נאה למדי, ייתכנו ממטרים בתחילה",h:"נאה למדי, ממטרים מאוחר יותר",i:"ממטרים בתחילה, שיפור",j:"הפכפך, שיפור",k:"נאה למדי, ממטרים צפויים",l:"לא יציב, התבהרות מאוחר יותר",m:"לא יציב, כנראה שיפור",n:"ממטרים עם הבהרות",o:"ממטרים, נעשה פחות יציב",p:"הפכפך, מעט גשם",q:"לא יציב, הבהרות קצרות",r:"לא יציב, גשם מאוחר יותר",s:"לא יציב, מעט גשם",t:"ברובו מאוד לא יציב",u:"גשם מדי פעם, החמרה",v:"גשם לעיתים, מאוד לא יציב",w:"גשם לעיתים קרובות",x:"גשם, מאוד לא יציב",y:"סוער, ייתכן שיפור",z:"סוער, גשם רב"},editor:{overview_section:"סקירה",extended_section:"מורחב",extended_separator:"כל מקור בשורה נפרדת",extended_separator_hint:"אחרת מספר מקורות נדבקים לפסקה אחת",warnings_section:"התרעות",entity_hourly:"ישות מזג אוויר שעתית",hourly_wind:"הצג רוח",hourly_wind_hint:"מהירות מתחת לכל שעה",hourly_precipitation_hint:"רק מתחת לשעות שבהן צפויים",hourly_precipitation:"הצג משקעים",hourly_pop:"הצג סיכוי לגשם",hourly_pop_hint:"אחוז מתחת לשעות שבהן גשם אפשרי",all_entities:"הצג את כל הישויות ברשימות",all_entities_hint:"הרשימות מציעות רק את מה שכל שדה יכול לקרוא (חיישן טמפרטורה לטמפרטורה). הפעל כדי לראות הכול.",hourly_shade_night_hint:"מחושב לפי מיקום השמש, לא נקרא מחיישן",hourly_shade_night:"הצללת שעות הלילה",hourly_forecast_step_hint:"כל שעה n — 3 הופך 24 שעות לשמונה עמודות",hourly_group:"שלב את השעות בכל צעד",hourly_group_hint:"הגשם מסוכם, והרוח החזקה ביותר ומזג האוויר הגרוע ביותר גוברים. כבוי: נלקחת כל שעה n",hourly_forecast_step:"צעד (שעות)",hourly_heading:"תחזית שעתית",entity_hourly_hint:"ישות מזג אוויר התומכת בתחזית שעתית — לרוב ספק אחר מזה של הימים",hourly_switch_hint:"אם גם התחזית היומית פעילה, לשוניות מאפשרות לבחור; אם היא כבויה, מוצגות רק השעות.",hourly_forecast_hours:"שעות להצגה",hourly_forecast_hours_hint:"1 עד 48",entity_warning:"ישות התרעות",entity_lightning_distance:"ישות מרחק ברק",entity_lightning_azimuth:"ישות כיוון ברק",lightning_max_distance:"התרע עד ({unit})",lightning_max_distance_hint:"סופות רחוקות יותר מתעלמים מהן. ברירת מחדל {default}.",entity_lightning_hint:'גלאי ברקים מוסיף שורה משלו כשסופה קרובה, בצבע לפי מרחק: אדום עד 15 ק"מ, כתום עד 30. השאר ריק כדי להתעלם מברקים.',entity_solar_radiation:"קרינת שמש",cloud_min_elevation_am:"גובה שמש מזערי, בוקר",cloud_min_elevation_pm:"גובה שמש מזערי, ערב",cloud_min_elevation_hint:"מתחת לערכים אלה השמים אינם נמדדים — העלה את הצד שבו מבנה או עץ מצל על החיישן. ברירת מחדל 10°.",entity_solar_radiation_hint:"פירנומטר ב-W/m² — כיסוי העננים מחושב ממנו בשעות היום",entity_cloud_cover:"כיסוי עננים (בלילה)",entity_rain_rate:"עוצמת גשם",entity_dew_point:"ישות נקודת טל",show_comfort:"הצג את התחושה",show_comfort_hint:"מילה מתחת לטמפרטורה המורגשת, לפי נקודת הטל: יבש, נוח, מחניק",entity_uv_index:"ישות מדד UV",entity_pm25:"חיישן PM2.5 (µg/m³)",entity_pm10:"חיישן PM10 (µg/m³)",air_warning:"התרע כשהאוויר גרוע",air_warning_hint:"שורה כאשר PM2.5 או PM10 גרוע או גרוע יותר לפי מדד איכות האוויר האירופי. בלחות מעל 90% היא מוסיפה שייתכן שזה ערפל, שחיישנים זולים סופרים כאבק.",air_decimals:"ספרות עשרוניות לאיכות האוויר",entity_rain_rate_hint:"במילימטר לשעה - גשם שנמדד גובר על ספק המדווח על שמים בהירים",cloud_cover_oktas:"אוקטות במקום אחוזים",cloud_overrides_icon:"המדידה מתקנת את הסמל",cloud_overrides_icon_hint:"רק בסתירה בולטת — שמים בהירים מדווחים תחת עננות כבדה",entity_warning_hint:"חיישן בינארי של MeteoAlarm (או תואם) — השורה מופיעה רק כשיש התרעה פעילה",warning_show_expiry:"הצג עד מתי",slots_section:"משבצות",daily_forecast_section:"תחזית",wind_bearing_icon:"חץ כיוון הרוח",slot_tap_more_info:"הקשה על ערך פותחת היסטוריה",moon_icon_only:"מופע הירח: סמל בלבד",local_forecast:"תחזית מקומית",sections_heading:"מקטעי הכרטיס",topics_heading:"הגדרות לפי נושא",topic_appearance:"מראה",topic_warnings:"אזהרות",topic_sky:"שמיים וגשם מחיישנים",topic_local_forecast:"תחזית מקומית",topic_card:"כרטיס ושפה",hint_warnings:"מזג אוויר מסוכן וברקים בקרבת מקום",hint_overview:"מזג האוויר עכשיו והתחזית להיום",hint_extended:"תחזית היום כטקסט, עם UV וסכנת שריפה",hint_slots:"קריאות בשתי עמודות: רוח, לחץ, לחות…",hint_daily_forecast:"הימים הקרובים: מזג אוויר, טמפרטורות, גשם, רוח",hint_hourly_forecast:"השעות הקרובות: מזג אוויר, טמפרטורה, גשם, רוח",hint_charts:"טמפרטורה וגשם לפי ימים",hint_topic_appearance:"סמלים, אפקטי מזג אוויר ואופן הצגת המספרים",hint_topic_warnings:"מקור, ברקים, סגנון וסכנת שריפה",hint_topic_sky:"חיישני השמש והגשם שמתקנים את הסמל",hint_topic_local_forecast:"תחזית משלה מהברומטר, הרוח והשמיים",hint_topic_card:"כותרת, שפה ותבנית שעה",interactions:"אינטראקציות",group_days:"הימים",group_icons:"סמלים",group_effects:"אפקטי מזג אוויר",group_overview:"סקירה",group_numbers:"מספרים",group_readings:"קריאות",group_fire_danger:"סכנת שריפה",group_barometer:"ברומטר",colour_fire_danger_slots:"צבע את סכנת השריפה בתאים",colour_fire_danger_daily:"צבע את סכנת השריפה בתחזית היומית",choose_fire_danger_first:"בחר תחילה ישות של סכנת שריפה",entity_uv_today:"תחזית UV (היום)",entity_fire_today:"סכנת שריפה (היום)",daily_forecast_date:"תאריך ליד היום",local_forecast_verbose:"טקסט תחזית מפורט",forecast_altitude:"גובה התחנה (מ')",forecast_algorithm:"אלגוריתם התחזית",forecast_algorithm_hint:"Sager מביא בחשבון גם את השמים ואת סיבוב הרוח, ולכן יקרא לבוקר מעונן מעונן היכן ש-Zambretti קורא לו נאה",entity_wind_bearing_6h:"כיוון הרוח לפני שש שעות",entity_wind_bearing_6h_hint:"עוזר Statistics על חיישן הכיוון — Sager זקוק לשינוי, שלוח מחוונים אינו זוכר",forecast_altitude_hint:"השאר ריק אם החיישן מדווח לחץ יחסי (גובה פני הים)",forecast_altitude_relative:"ברומטר יחסי מראה כ-1013 hPa ביום רגיל, בכל גובה.",forecast_altitude_use_ha:"השתמש ב-{n} מ' מ-Home Assistant",trend_window:"חלון מגמה (שעות)",trend_window_hint:"חייב להתאים לחלון הזמן של עוזר ה-Derivative — ברירת מחדל 3",compact_slots:"תוויות קומפקטיות",sun_overrides_icon:"סמל יום/לילה לפי השמש",show_static_icons:"סמלים סטטיים",time_format:"תבנית שעה",locale:"שפה",icon_pack:"חבילת סמלים",effects:"אפקטים של מזג האוויר",effects_off:"כבוי",effects_subtle:"עדין",effects_full:"מלא",effects_area:"היכן מוצגים האפקטים",effects_area_overview:"החלק העליון של הכרטיס",effects_area_card:"כל הכרטיס",effects_hint:"עננים, גשם, שלג, כוכבים, ערפל וברקים מאחורי הכרטיס, לפי האייקון שהכרטיס בחר. שום דבר לא זז אם המכשיר מוגדר להפחתת תנועה",warning_style:"סגנון ההתראות",warning_style_soft:"רך",warning_style_classic:"קלאסי",opt_default:"ברירת מחדל",opt_locale_auto:"אוטומטי (דפדפן)",tap_action:"פעולה בלחיצה",hold_action:"פעולה בלחיצה ממושכת",double_tap_action:"פעולה בלחיצה כפולה",icon_path:"נתיב סמל",icon_path_hint:"השתמשו ב-{condition} כממלא מקום — למשל /local/icons/{condition}.svg",overview_layout:"פריסת סקירה",condition_alignment:"יישור הטקסט",align_left:"שמאל",align_center:"מרכז",align_right:"ימין",card_title_1:"כותרת כרטיס שורה 1",card_title_2:"כותרת כרטיס שורה 2",entity_temperature:"ישות טמפרטורה נוכחית",entity_apparent_temp:"ישות טמפרטורה מורגשת",entity_forecast_icon:"ישות סמל תחזית",entity_forecast_icon_1:"ישות סמל תחזית 1",entity_summary:"ישות תקציר תחזית",entity_summary_1:"ישות תקציר תחזית 1",entity_extended:"ישות תחזית מורחבת",entity_extended_1:"ישות תחזית מורחבת 1",use_attribute:"שימוש בתכונה",attribute:"תכונה",slot_l1:"משבצת שמאל 1",slot_l2:"משבצת שמאל 2",slot_l3:"משבצת שמאל 3",slot_l4:"משבצת שמאל 4",slot_l5:"משבצת שמאל 5",slot_l6:"משבצת שמאל 6",slot_l7:"משבצת שמאל 7",slot_l8:"משבצת שמאל 8",slot_r1:"משבצת ימין 1",slot_r2:"משבצת ימין 2",slot_r3:"משבצת ימין 3",slot_r4:"משבצת ימין 4",slot_r5:"משבצת ימין 5",slot_r6:"משבצת ימין 6",slot_r7:"משבצת ימין 7",slot_r8:"משבצת ימין 8",slot_opt_humidity:"לחות נוכחית",slot_opt_rainfall:"גשם שנמדד היום",slot_opt_rain_rate:"עוצמת הגשם עכשיו",slot_opt_uv_index:"מדד UV שנמדד",slot_opt_pm25:"חלקיקים PM2.5",slot_opt_pm10:"חלקיקים PM10",slot_opt_pressure:"לחץ אוויר נוכחי",slot_opt_wind:"רוח נוכחית",slot_opt_wind_gust:"משב רוח נוכחי",slot_opt_wind_kt:"רוח נוכחית בקשרים",slot_opt_visibility:"ראות נוכחית",slot_opt_observed_max:"מקסימום שנמדד היום",slot_opt_observed_min:"מינימום שנמדד היום",slot_opt_forecast_max:"מקסימום חזוי להיום",slot_opt_forecast_min:"מינימום חזוי להיום",slot_opt_temp_next:"טמפרטורת מינ׳/מקס׳ הבאה",slot_opt_temp_following:"טמפרטורת מינ׳/מקס׳ שאחריה",slot_opt_temp_maximums:"מקסימום נמדד/חזוי",slot_opt_temp_minimums:"מינימום נמדד/חזוי",slot_opt_sun_next:"הזריחה או השקיעה הבאה",slot_opt_sun_following:"הזריחה או השקיעה שאחריה",slot_opt_moon:"מופע הירח",slot_opt_cloud_cover:"כיסוי עננים",slot_opt_pop:"סיכוי לגשם",slot_opt_popforecast:"תחזית גשם",slot_opt_possible_today:"גשם חזוי להיום",slot_opt_possible_tomorrow:"גשם חזוי למחר",slot_opt_uv_summary:"תחזית UV להיום",slot_opt_fire_danger:"סכנת שריפה היום",slot_opt_custom:"ישות מותאמת {n}",slot_opt_empty:"משבצת ריקה",slot_opt_remove:"הסר משבצת",whats_new_title:"חדש ב־2.7",whats_new_body:"מזג האוויר יכול לנוע מאחורי הכרטיס, הסמלים יכולים להיות תמונות, ולאיכות האוויר יש משבצות משלה. נסו את השניים הראשונים כאן: שום דבר לא נשמר עד שתלחצו על {save}.",whats_new_tried:"לכרטיס יש עכשיו את סמלי photoreal ואת אפקטי מזג האוויר הקלים. לחצו על {save} כדי להשאיר אותם, או על בטל.",whats_new_save:"שמור",whats_new_try:"נסו",whats_new_undo:"בטל",whats_new_hide:"אל תציג שוב",badge_new:"חדש",badge_new_count:"{n} חדשים",today_temp_decimals:"ספרות עשרוניות טמפרטורת היום",today_rain_decimals:"ספרות עשרוניות גשם היום",forecast_temp_decimals:"ספרות עשרוניות טמפרטורת תחזית",pressure_decimals:"ספרות עשרוניות לחץ",wind_decimals:"ספרות עשרוניות לרוח",wind_decimals_hint:"שימושי ב-מ/ש, שבו מספרים שלמים גסים מדי",show_separator:"הצג מפריד",show_temp_decimals:"הצג ספרות עשרוניות של טמפרטורה",entity_humidity:"לחות",entity_pressure:"לחץ אטמוספרי",entity_pressure_trend:"ישות מגמת לחץ (אופציונלי — חיישן derivative/trend)",entity_pop:"סיכוי לגשם",entity_pos:"גשם אפשרי היום",entity_2day_pos:"גשם אפשרי מחר",entity_rainfall:"גשם היום",entity_fire_danger:"סכנת שריפה",entity_uv_summary:"התראת UV",entity_sun:"ישות שמש",entity_moon:"ישות שלב ירח",entity_visibility:"ישות ראות",entity_wind_speed:"ישות מהירות רוח",entity_wind_bearing:"ישות כיוון רוח",entity_wind_gust:"ישות משבי רוח",entity_wind_speed_kt:"ישות מהירות רוח (kt)",entity_wind_gust_kt:"ישות משבי רוח (kt)",entity_update_time:"ישות זמן עדכון",update_time_prefix:"קידומת זמן עדכון",entity_observed_max:"ישות מקסימום שנצפה",entity_observed_min:"ישות מינימום שנצפה",entity_forecast_max:"ישות מקסימום תחזית",entity_forecast_max_1:"ישות מקסימום תחזית 1",entity_forecast_min:"ישות מינימום תחזית",entity_forecast_min_1:"ישות מינימום תחזית 1",entity_temp_next:"ישות טמפרטורה הבאה",entity_temp_next_label:"תווית טמפרטורה הבאה",entity_temp_following:"ישות טמפרטורה שלאחריה",entity_temp_fol_label:"תווית טמפרטורה שלאחריה",entity_fire_danger_1:"ישות סכנת שריפה 1",entity_pop_1:"ישות סיכוי לגשם 1",entity_pos_1:"ישות גשם אפשרי 1",custom1_value:"ערך מותאם 1",custom2_value:"ערך מותאם 2",custom3_value:"ערך מותאם 3",custom4_value:"ערך מותאם 4",custom1_icon:"סמל מותאם 1",custom2_icon:"סמל מותאם 2",custom3_icon:"סמל מותאם 3",custom4_icon:"סמל מותאם 4",custom1_units:"יחידות מותאמות 1",custom2_units:"יחידות מותאמות 2",custom3_units:"יחידות מותאמות 3",custom4_units:"יחידות מותאמות 4",custom1_label:"תווית מותאמת (אופציונלי) 1",custom2_label:"תווית מותאמת (אופציונלי) 2",custom3_label:"תווית מותאמת (אופציונלי) 3",custom4_label:"תווית מותאמת (אופציונלי) 4",weather_entity:"ישות מזג אוויר עם תחזיות",forecast_type:"סוג תחזית",daily_forecast_layout:"פריסת תחזית יומית",daily_forecast_days:"ימי תחזית יומית",daily_extended_days:"ימי תחזית מורחבת",show_forecast_pop:"הצג הסתברות משקעים בתחזית",show_forecast_wind:"הצג רוח בתחזית",show_gust_in_wind:"הצג משבים במשבצת הרוח",include_today:"כלול את היום בתחזית",show_temp_chart:"הצג תרשים טמפרטורה",show_precip_chart:"הצג תרשים משקעים",precip_chart_min:"סולם המשקעים, לפחות",precip_chart_min_hint:'העמודות נמדדות מול לפחות כמות זו, כך שמעט גשם הוא עמודה נמוכה. ריק: 10 מ"מ (0.4 in). 0: מול היום הגשום ביותר.',chart_height:"גובה הגרף",chart_height_hint:"גובה הגרף בפיקסלים; התוויות גדלות איתו. ריק: 75.",forecast_tooltips:"הפעל חלוניות תחזית",charts_section:"תרשימים",opt_daily:"יומי",opt_twice_daily:"פעמיים ביום",opt_horizontal:"אופקי",opt_vertical:"אנכי",opt_complete:"מלא",opt_observations:"תצפיות",opt_forecast:"תחזית",opt_title_only:"כותרת בלבד",opt_system:"מערכת",opt_12hour:"12 שעות",opt_24hour:"24 שעות"},card:{tab_daily:"יומית",tab_hourly:"שעתית",forecast_chance_of_rain:"סיכוי לגשם",forecast_possible_rain:"גשם אפשרי",comfort_dry:"יבש",comfort_pleasant:"נעים",comfort_comfortable:"נוח",comfort_slightly_humid:"לח מעט",comfort_humid:"לח",comfort_muggy:"מחניק",comfort_heavy:"כבד",rain_rate:"עוצמת גשם",rain_rate_compact:"עוצמה",uv_index:"מדד UV",icons_not_loaded:"הסמלים לא נטענו ({file}). התקן מחדש את הכרטיס או טען מחדש את הדף.",air_good:"טובה",air_fair:"סבירה",air_moderate:"בינונית",air_poor:"גרועה",air_very_poor:"גרועה מאוד",air_extremely_poor:"גרועה ביותר",air_quality:"איכות האוויר",air_fog:"אולי ערפל",uv_index_compact:"UV",cloud_cover:"כיסוי עננים",cloud_compact:"עננים",uv_rating:"UV",feels_like:"מרגיש כמו",observed_max:"נצפה מקסימום",observed_min:"נצפה מינימום",obs_max:"נצפה מקס",obs_min:"נצפה מינ",forecast_max:"מקסימלי היום",forecast_min:"דקות היום",pos_today:"תַחֲזִית",pos_tomorrow:"תחזית מחר",temp_max_short:"מקס",temp_min_short:"מינ",temp_max_hint:"המקסימום שנמדד היום, התחזית בסוגריים",temp_min_hint:"המינימום שנמדד היום, התחזית בסוגריים",fire_danger:"אֵשׁ",gust:"נשיבה",forecast_max_compact:"מקס",forecast_min_compact:"מינ",pos_tomorrow_compact:"מחר"},moonPhases:{new_moon:"ירח חדש",waxing_crescent:"סהר בגדילה",first_quarter:"רבע ראשון",waxing_gibbous:"ירח גדל",full_moon:"ירח מלא",waning_gibbous:"ירח קטן",last_quarter:"רבע אחרון",waning_crescent:"סהר בקטנה"},windDirections:["צפון","צ-צ-מז","צפון מזרח","מז-צ-מז","מזרח","מז-ד-מז","דרום מזרח","ד-ד-מז","דרום","ד-ד-מע","דרום מערב","מע-ד-מע","מערב","מע-צ-מע","צפון מערב","צ-צ-מע","צפון"],units:{"km/h":'קמ"ש',mm:'מ"מ'}},it:{sager:{sky_clear:"Il cielo è sereno",sky_partly:"Le nubi sono sparse",sky_cloudy:"Il cielo è nuvoloso",sky_overcast:"Il cielo è coperto",temp_label:"Temperatura:",wind_label:"Vento:",A:"Bel tempo",B:"Bello e più mite",C:"Bello e più fresco",D:"Instabile",E:"Instabile e più mite",F:"Instabile e più fresco",G:"Nuvolosità in aumento, poi precipitazioni",H:"Nuvolosità in aumento, poi precipitazioni; più mite",J:"Rovesci",K:"Rovesci e più mite",L:"Rovesci e più fresco",M:"Precipitazioni",N:"Precipitazioni e più mite",P:"Precipitazioni, rinfrescando; miglioramento entro 24 ore",R:"Precipitazioni, miglioramento entro 12 ore",S:"Precipitazioni, miglioramento entro 12 ore; più fresco",T:"Precipitazioni, miglioramento entro 6 ore",U:"Precipitazioni, miglioramento entro 6 ore; più fresco",W:"Precipitazioni, poi bello entro 6 ore; più fresco",X:"Instabile, poi bello",Y:"Instabile, poi bello entro 6 ore; più fresco",wind_D:"In attenuazione",wind_N:"Probabilmente in aumento",wind_S:"Forte, possibili burrasche",wind_U:"Poche variazioni",temp_warmer:"Più mite",temp_cooler:"Più fresco",temp_steady:"Poche variazioni"},warning:{type_1:"Vento",type_2:"Neve e ghiaccio",type_3:"Temporali",type_4:"Nebbia",type_5:"Temperature elevate",type_6:"Temperature rigide",type_7:"Fenomeno costiero",type_8:"Incendio boschivo",type_9:"Valanghe",type_10:"Pioggia",type_11:"Alluvione",type_12:"Alluvione",type_13:"Pioggia e alluvione",type_14:"Pericolo marittimo",type_15:"Siccità",level_2:"Allerta gialla",level_3:"Allerta arancione",level_4:"Allerta rossa",until:"fino alle",join:" + ",lower_after_level:"no"},zambrettiLong:{a:"Il tempo rimarrà stabile e bello.",b:"È previsto bel tempo.",c:"Il tempo dovrebbe schiarirsi e migliorare.",d:"Bello all'inizio, ma gradualmente più instabile.",e:"Prevalentemente bello con possibilità di rovesci passeggeri.",f:"Tempo abbastanza bello con tendenza al miglioramento.",g:"Abbastanza bello, con possibili rovesci all'inizio.",h:"Abbastanza bello, con rovesci attesi più tardi.",i:"Rovesci all'inizio, poi il tempo migliorerà.",j:"Tempo variabile con tendenza al miglioramento.",k:"Abbastanza bello, ma i rovesci sono probabili.",l:"Tempo piuttosto instabile, con schiarite più tardi.",m:"Tempo instabile che probabilmente migliorerà.",n:"Rovesci alternati a schiarite.",o:"Rovesci, con il tempo in graduale peggioramento.",p:"Tempo variabile con qualche pioggia a tratti.",q:"Tempo instabile con brevi schiarite.",r:"Tempo instabile, con pioggia attesa più tardi.",s:"Tempo instabile con pioggia a tratti.",t:"Tempo molto instabile nel complesso.",u:"Pioggia occasionale con condizioni in peggioramento.",v:"Pioggia a tratti, il tempo resta molto instabile.",w:"Frequenti episodi di pioggia.",x:"Tempo piovoso e molto instabile.",y:"Tempo tempestoso con possibilità di miglioramento.",z:"Tempo tempestoso con piogge abbondanti.",rising:"La pressione è in aumento.",steady:"La pressione è stabile.",falling:"La pressione è in calo."},zambretti:{a:"Bello stabile",b:"Bel tempo",c:"In miglioramento, schiarite",d:"Bello, tendente a instabile",e:"Bello, possibili rovesci",f:"Abbastanza bello, in miglioramento",g:"Abbastanza bello, possibili rovesci iniziali",h:"Abbastanza bello, rovesci più tardi",i:"Rovesci iniziali, in miglioramento",j:"Variabile, in miglioramento",k:"Abbastanza bello, rovesci probabili",l:"Piuttosto instabile, schiarite più tardi",m:"Instabile, probabile miglioramento",n:"Rovesci con schiarite",o:"Rovesci, tendente a instabile",p:"Variabile, qualche pioggia",q:"Instabile, brevi schiarite",r:"Instabile, pioggia più tardi",s:"Instabile, qualche pioggia",t:"Prevalentemente molto instabile",u:"Pioggia occasionale, in peggioramento",v:"Pioggia a tratti, molto instabile",w:"Pioggia a intervalli frequenti",x:"Pioggia, molto instabile",y:"Tempestoso, possibile miglioramento",z:"Tempestoso, molta pioggia"},editor:{overview_section:"Panoramica",extended_section:"Estesa",extended_separator:"Ogni fonte su una riga",extended_separator_hint:"Altrimenti più fonti si uniscono in un unico paragrafo",warnings_section:"Allerte",entity_hourly:"Entità meteo oraria",hourly_wind:"Mostra vento",hourly_wind_hint:"Velocità sotto ogni ora",hourly_precipitation_hint:"Solo sotto le ore che le prevedono",hourly_precipitation:"Mostra precipitazioni",hourly_pop:"Mostra la probabilità di pioggia",hourly_pop_hint:"Una percentuale sotto le ore in cui può piovere",all_entities:"Mostra tutte le entità negli elenchi",all_entities_hint:"Gli elenchi propongono solo ciò che ogni campo può leggere (un sensore di temperatura per una temperatura). Attiva per vedere tutto.",hourly_shade_night_hint:"Calcolato dalla posizione del sole, non letto da un sensore",hourly_shade_night:"Ombreggia le ore notturne",hourly_forecast_step_hint:"Un'ora ogni n — 3 trasforma 24 ore in otto colonne",hourly_group:"Combina le ore di un passo",hourly_group_hint:"La pioggia viene sommata e prevalgono il vento più forte e il tempo peggiore. Disattivato: si prende un'ora ogni n",hourly_forecast_step:"Passo (ore)",hourly_heading:"Previsione oraria",entity_hourly_hint:"Un'entità meteo che supporti previsioni orarie — spesso un provider diverso da quello usato per i giorni",hourly_switch_hint:"Con anche la previsione giornaliera attiva, delle schede permettono di scegliere; disattivata, si vedono solo le ore.",hourly_forecast_hours:"Ore da mostrare",hourly_forecast_hours_hint:"Da 1 a 48",entity_warning:"Entità di allerta",entity_lightning_distance:"Distanza del fulmine",entity_lightning_azimuth:"Direzione del fulmine",lightning_max_distance:"Avvisa entro ({unit})",lightning_max_distance_hint:"I temporali più lontani vengono ignorati. Predefinito {default}.",entity_lightning_hint:"Un rilevatore aggiunge una riga quando un temporale è vicino, colorata per distanza: rosso entro 15 km, ambra fino a 30. Lasciare vuoto per ignorare i fulmini.",entity_solar_radiation:"Radiazione solare",cloud_min_elevation_am:"Elevazione solare min., mattino",cloud_min_elevation_pm:"Elevazione solare min., sera",cloud_min_elevation_hint:"Sotto questi valori il cielo non viene misurato — alzare il lato dove un edificio o un albero ombreggia il sensore. 10° di default.",entity_solar_radiation_hint:"Piranometro in W/m² — di giorno la nuvolosità si ricava da questo",entity_cloud_cover:"Nuvolosità (di notte)",entity_rain_rate:"Intensità di pioggia",entity_dew_point:"Entità punto di rugiada",show_comfort:"Mostra la sensazione",show_comfort_hint:"Una parola sotto la temperatura percepita, dal punto di rugiada: secco, confortevole, afoso",entity_uv_index:"Entità indice UV",entity_pm25:"Sensore PM2.5 (µg/m³)",entity_pm10:"Sensore PM10 (µg/m³)",air_warning:"Avvisa quando l’aria è scadente",air_warning_hint:"Una riga quando PM2.5 o PM10 è scadente o peggio secondo l’indice europeo della qualità dell’aria. Con umidità oltre il 90 % aggiunge che può essere nebbia, che i sensori economici contano come polvere.",air_decimals:"Decimali per la qualità dell’aria",entity_rain_rate_hint:"In mm/h - la pioggia misurata prevale su un provider che dichiara sereno",cloud_cover_oktas:"Okta invece di percentuale",cloud_overrides_icon:"La misura corregge l'icona",cloud_overrides_icon_hint:"Solo in caso di palese contraddizione — sereno dichiarato con cielo coperto",entity_warning_hint:"Un sensore binario MeteoAlarm (o compatibile) — la riga appare solo con un'allerta attiva",warning_show_expiry:"Mostra fino a quando",slots_section:"Slot",daily_forecast_section:"Previsioni",wind_bearing_icon:"Freccia direzione vento",slot_tap_more_info:"Tocca un valore per aprire la cronologia",moon_icon_only:"Fase lunare: solo icona",local_forecast:"Previsione locale",sections_heading:"Sezioni della scheda",topics_heading:"Impostazioni per tema",topic_appearance:"Aspetto",topic_warnings:"Avvisi",topic_sky:"Cielo e pioggia dai sensori",topic_local_forecast:"Previsione locale",topic_card:"Scheda e lingua",hint_warnings:"Maltempo e fulmini nelle vicinanze",hint_overview:"Il tempo ora e la previsione di oggi",hint_extended:"La previsione di oggi in testo, con UV e rischio incendi",hint_slots:"Letture su due colonne: vento, pressione, umidità…",hint_daily_forecast:"I prossimi giorni: tempo, temperature, pioggia, vento",hint_hourly_forecast:"Le prossime ore: tempo, temperatura, pioggia, vento",hint_charts:"Temperatura e pioggia per giorno",hint_topic_appearance:"Icone, effetti meteo e come appaiono i numeri",hint_topic_warnings:"Fonte, fulmini, stile e rischio incendi",hint_topic_sky:"I sensori di sole e pioggia che correggono l’icona",hint_topic_local_forecast:"Una previsione propria da barometro, vento e cielo",hint_topic_card:"Titolo, lingua e formato dell’ora",interactions:"Interazioni",group_days:"I giorni",group_icons:"Icone",group_effects:"Effetti meteo",group_overview:"Panoramica",group_numbers:"Numeri",group_readings:"Letture",group_fire_danger:"Pericolo d’incendio",group_barometer:"Barometro",colour_fire_danger_slots:"Colora il pericolo d’incendio negli slot",colour_fire_danger_daily:"Colora il pericolo d’incendio nella previsione giornaliera",choose_fire_danger_first:"Scegli prima un’entità del pericolo d’incendio",entity_uv_today:"Previsione UV (oggi)",entity_fire_today:"Pericolo di incendio (oggi)",daily_forecast_date:"Data accanto al giorno",local_forecast_verbose:"Testo di previsione esteso",forecast_altitude:"Altitudine della stazione (m)",forecast_algorithm:"Algoritmo di previsione",forecast_algorithm_hint:"Sager considera anche il cielo e la rotazione del vento, così definisce nuvolosa una mattina coperta che Zambretti dice bella",entity_wind_bearing_6h:"Direzione del vento sei ore fa",entity_wind_bearing_6h_hint:"Un helper Statistics sul sensore di direzione — Sager richiede la variazione, che una dashboard non memorizza",forecast_altitude_hint:"Lasciare vuoto se il sensore riporta la pressione relativa (livello del mare)",forecast_altitude_relative:"Un barometro relativo segna circa 1013 hPa in un giorno normale, a qualunque altezza.",forecast_altitude_use_ha:"Usa {n} m da Home Assistant",trend_window:"Finestra di tendenza (h)",trend_window_hint:"Deve corrispondere alla finestra temporale del tuo helper Derivative — predefinito 3",compact_slots:"Etichette compatte",sun_overrides_icon:"Icona giorno/notte dal sole",show_static_icons:"Icone statiche",time_format:"Formato ora",locale:"Lingua",icon_pack:"Pacchetto icone",effects:"Effetti meteo",effects_off:"Disattivati",effects_subtle:"Discreti",effects_full:"Completi",effects_area:"Dove si vedono gli effetti",effects_area_overview:"Parte alta della scheda",effects_area_card:"Tutta la scheda",effects_hint:"Nuvole, pioggia, neve, stelle, nebbia e fulmini dietro la scheda, secondo l'icona che ha scelto. Niente si muove se il dispositivo è impostato per ridurre i movimenti",warning_style:"Stile degli avvisi",warning_style_soft:"Morbido",warning_style_classic:"Classico",opt_default:"Predefinito",opt_locale_auto:"Automatico (browser)",tap_action:"Azione al tocco",hold_action:"Azione prolungata",double_tap_action:"Doppio tocco",icon_path:"Percorso icona",icon_path_hint:"Usa {condition} come segnaposto — es. /local/icons/{condition}.svg",overview_layout:"Layout panoramica",condition_alignment:"Allineamento del testo",align_left:"Sinistra",align_center:"Centro",align_right:"Destra",card_title_1:"Titolo scheda riga 1",card_title_2:"Titolo scheda riga 2",entity_temperature:"Entità temperatura attuale",entity_apparent_temp:"Entità temperatura percepita",entity_forecast_icon:"Entità icona previsione",entity_forecast_icon_1:"Entità icona previsione 1",entity_summary:"Entità riepilogo previsione",entity_summary_1:"Entità riepilogo previsione 1",entity_extended:"Entità previsione estesa",entity_extended_1:"Entità previsione estesa 1",use_attribute:"Usa attributo",attribute:"Attributo",slot_l1:"Slot sinistro 1",slot_l2:"Slot sinistro 2",slot_l3:"Slot sinistro 3",slot_l4:"Slot sinistro 4",slot_l5:"Slot sinistro 5",slot_l6:"Slot sinistro 6",slot_l7:"Slot sinistro 7",slot_l8:"Slot sinistro 8",slot_r1:"Slot destro 1",slot_r2:"Slot destro 2",slot_r3:"Slot destro 3",slot_r4:"Slot destro 4",slot_r5:"Slot destro 5",slot_r6:"Slot destro 6",slot_r7:"Slot destro 7",slot_r8:"Slot destro 8",slot_opt_humidity:"Umidità attuale",slot_opt_rainfall:"Precipitazione registrata oggi",slot_opt_rain_rate:"Intensità della pioggia ora",slot_opt_uv_index:"Indice UV misurato",slot_opt_pm25:"Particolato PM2.5",slot_opt_pm10:"Particolato PM10",slot_opt_pressure:"Pressione atmosferica attuale",slot_opt_wind:"Vento attuale",slot_opt_wind_gust:"Raffica attuale",slot_opt_wind_kt:"Vento attuale in nodi",slot_opt_visibility:"Visibilità attuale",slot_opt_observed_max:"Massima osservata oggi",slot_opt_observed_min:"Minima osservata oggi",slot_opt_forecast_max:"Massima prevista oggi",slot_opt_forecast_min:"Minima prevista oggi",slot_opt_temp_next:"Prossima temperatura min./max.",slot_opt_temp_following:"Temperatura min./max. successiva",slot_opt_temp_maximums:"Massima osservata/prevista",slot_opt_temp_minimums:"Minima osservata/prevista",slot_opt_sun_next:"Prossima alba o tramonto",slot_opt_sun_following:"Alba o tramonto successivo",slot_opt_moon:"Fase lunare",slot_opt_cloud_cover:"Copertura nuvolosa",slot_opt_pop:"Probabilità di pioggia",slot_opt_popforecast:"Previsione delle precipitazioni",slot_opt_possible_today:"Precipitazione prevista oggi",slot_opt_possible_tomorrow:"Precipitazione prevista domani",slot_opt_uv_summary:"Previsione UV di oggi",slot_opt_fire_danger:"Pericolo d'incendio oggi",slot_opt_custom:"Entità personalizzata {n}",slot_opt_empty:"Slot vuoto",slot_opt_remove:"Rimuovi slot",whats_new_title:"Novità della 2.7",whats_new_body:"Il meteo può muoversi dietro la scheda, le icone possono essere fotografie e la qualità dell'aria ha i suoi slot. Prova le prime due qui: non viene salvato nulla finché non premi {save}.",whats_new_tried:"La scheda ora ha le icone photoreal e gli effetti meteo leggeri. Premi {save} per tenerli, oppure Annulla.",whats_new_save:"Salva",whats_new_try:"Prova",whats_new_undo:"Annulla",whats_new_hide:"Non mostrare più",badge_new:"Nuovo",badge_new_count:"{n} nuovi",today_temp_decimals:"Decimali temperatura odierna",today_rain_decimals:"Decimali pioggia odierna",forecast_temp_decimals:"Decimali temperatura prevista",pressure_decimals:"Decimali pressione",wind_decimals:"Decimali del vento",wind_decimals_hint:"Utile in m/s, dove i numeri interi sono grossolani",show_separator:"Mostra separatore",show_temp_decimals:"Mostra decimali temperatura",entity_humidity:"Umidità",entity_pressure:"Pressione atmosferica",entity_pressure_trend:"Entità tendenza pressione (opzionale — sensore derivative/trend)",entity_pop:"Probabilità di pioggia",entity_pos:"Pioggia possibile oggi",entity_2day_pos:"Pioggia possibile domani",entity_rainfall:"Pioggia di oggi",entity_fire_danger:"Pericolo incendi",entity_uv_summary:"Allerta UV",entity_sun:"Entità sole",entity_moon:"Entità fase lunare",entity_visibility:"Entità visibilità",entity_wind_speed:"Entità velocità vento",entity_wind_bearing:"Entità direzione vento",entity_wind_gust:"Entità raffiche",entity_wind_speed_kt:"Entità velocità vento (kt)",entity_wind_gust_kt:"Entità raffiche (kt)",entity_update_time:"Entità ora aggiornamento",update_time_prefix:"Prefisso ora aggiornamento",entity_observed_max:"Entità max osservato",entity_observed_min:"Entità min osservato",entity_forecast_max:"Entità max previsto",entity_forecast_max_1:"Entità max previsto 1",entity_forecast_min:"Entità min previsto",entity_forecast_min_1:"Entità min previsto 1",entity_temp_next:"Entità prossima temperatura",entity_temp_next_label:"Etichetta prossima temperatura",entity_temp_following:"Entità temperatura successiva",entity_temp_fol_label:"Etichetta temperatura successiva",entity_fire_danger_1:"Entità pericolo incendi 1",entity_pop_1:"Entità probabilità di pioggia 1",entity_pos_1:"Entità pioggia possibile 1",custom1_value:"Personalizzato valore 1",custom2_value:"Personalizzato valore 2",custom3_value:"Personalizzato valore 3",custom4_value:"Personalizzato valore 4",custom1_icon:"Personalizzato icona 1",custom2_icon:"Personalizzato icona 2",custom3_icon:"Personalizzato icona 3",custom4_icon:"Personalizzato icona 4",custom1_units:"Personalizzato unità 1",custom2_units:"Personalizzato unità 2",custom3_units:"Personalizzato unità 3",custom4_units:"Personalizzato unità 4",custom1_label:"Personalizzato etichetta (opzionale) 1",custom2_label:"Personalizzato etichetta (opzionale) 2",custom3_label:"Personalizzato etichetta (opzionale) 3",custom4_label:"Personalizzato etichetta (opzionale) 4",weather_entity:"Entità meteo con previsioni",forecast_type:"Tipo di previsione",daily_forecast_layout:"Layout previsioni giornaliere",daily_forecast_days:"Giorni previsioni giornaliere",daily_extended_days:"Giorni previsioni estese",show_forecast_pop:"Probabilità di precipitazioni nelle previsioni",show_forecast_wind:"Vento nelle previsioni",show_gust_in_wind:"Raffiche nello slot vento",include_today:"Includi oggi nelle previsioni",show_temp_chart:"Mostra grafico temperatura",show_precip_chart:"Mostra grafico precipitazioni",precip_chart_min:"Scala della pioggia, almeno",precip_chart_min_hint:"Le barre si misurano su almeno questa quantità, così poca pioggia è una barra corta. Vuoto: 10 mm (0,4 in). 0: sul giorno più piovoso.",chart_height:"Altezza del grafico",chart_height_hint:"L’altezza del grafico in pixel; le etichette crescono con essa. Vuoto: 75.",forecast_tooltips:"Attiva tooltip previsioni",charts_section:"Grafici",opt_daily:"Giornaliero",opt_twice_daily:"Due volte al giorno",opt_horizontal:"Orizzontale",opt_vertical:"Verticale",opt_complete:"Completo",opt_observations:"Osservazioni",opt_forecast:"Previsioni",opt_title_only:"Solo titolo",opt_system:"Sistema",opt_12hour:"12 ore",opt_24hour:"24 ore"},card:{tab_daily:"Giornaliera",tab_hourly:"Oraria",forecast_chance_of_rain:"Probabilità di pioggia",forecast_possible_rain:"Pioggia possibile",comfort_dry:"Secco",comfort_pleasant:"Gradevole",comfort_comfortable:"Confortevole",comfort_slightly_humid:"Un po' umido",comfort_humid:"Umido",comfort_muggy:"Afoso",comfort_heavy:"Opprimente",rain_rate:"Intensità",rain_rate_compact:"Int.",uv_index:"Indice UV",icons_not_loaded:"Le icone non sono state caricate ({file}). Reinstalla la scheda o ricarica la pagina.",air_good:"Buona",air_fair:"Discreta",air_moderate:"Moderata",air_poor:"Scadente",air_very_poor:"Molto scadente",air_extremely_poor:"Estremamente scadente",air_quality:"Qualità dell’aria",air_fog:"forse è nebbia",uv_index_compact:"UV",cloud_cover:"Nuvolosità",cloud_compact:"Nuv.",uv_rating:"UV",feels_like:"Percepito",observed_max:"Osservata Max",observed_min:"Osservata Min",obs_max:"Oss Max",obs_min:"Oss Min",forecast_max:"Max oggi",forecast_max_compact:"Max",forecast_min_compact:"Min",forecast_min:"Min oggi",pos_today:"Previsione",pos_tomorrow:"Prev per domani",temp_max_short:"Max",temp_min_short:"Min",temp_max_hint:"Massima misurata oggi, previsione tra parentesi",temp_min_hint:"Minima misurata oggi, previsione tra parentesi",fire_danger:"Fuoco",gust:"Raffica",pos_tomorrow_compact:"Dom"},moonPhases:{new_moon:"Luna nuova",waxing_crescent:"Luna crescente",first_quarter:"Primo quarto",waxing_gibbous:"Luna quasi piena",full_moon:"Luna piena",waning_gibbous:"Luna calante",last_quarter:"Ultimo quarto",waning_crescent:"Falce calante"},windDirections:[]},nl:{sager:{sky_clear:"De hemel is helder",sky_partly:"De bewolking is wisselend",sky_cloudy:"De hemel is bewolkt",sky_overcast:"De hemel is zwaarbewolkt",temp_label:"Temperatuur:",wind_label:"Wind:",A:"Mooi weer",B:"Mooi en warmer",C:"Mooi en koeler",D:"Wisselvallig",E:"Wisselvallig en warmer",F:"Wisselvallig en koeler",G:"Toenemende bewolking, dan neerslag",H:"Toenemende bewolking, dan neerslag; warmer",J:"Buien",K:"Buien en warmer",L:"Buien en koeler",M:"Neerslag",N:"Neerslag en warmer",P:"Neerslag, koeler wordend; verbetering binnen 24 uur",R:"Neerslag, verbetering binnen 12 uur",S:"Neerslag, verbetering binnen 12 uur; koeler",T:"Neerslag, verbetering binnen 6 uur",U:"Neerslag, verbetering binnen 6 uur; koeler",W:"Neerslag, dan mooi binnen 6 uur; koeler",X:"Wisselvallig, dan mooi",Y:"Wisselvallig, dan mooi binnen 6 uur; koeler",wind_D:"Afnemend",wind_N:"Waarschijnlijk toenemend",wind_S:"Sterk, mogelijk stormachtig",wind_U:"Weinig verandering",temp_warmer:"Warmer",temp_cooler:"Koeler",temp_steady:"Weinig verandering"},warning:{type_1:"Wind",type_2:"Sneeuw en ijzel",type_3:"Onweer",type_4:"Mist",type_5:"Hoge temperaturen",type_6:"Lage temperaturen",type_7:"Kustverschijnsel",type_8:"Bosbrand",type_9:"Lawines",type_10:"Regen",type_11:"Overstroming",type_12:"Overstroming",type_13:"Regen en overstroming",type_14:"Gevaar op zee",type_15:"Droogte",level_2:"Code geel",level_3:"Code oranje",level_4:"Code rood",until:"tot",join:" + ",lower_after_level:"no"},zambrettiLong:{a:"Het weer blijft bestendig en mooi.",b:"Er wordt mooi weer verwacht.",c:"Het weer klaart naar verwachting op.",d:"Eerst mooi, maar geleidelijk onbestendiger.",e:"Overwegend mooi met kans op een enkele bui.",f:"Vrij mooi weer met een neiging tot verbetering.",g:"Vrij mooi, met eerst kans op buien.",h:"Vrij mooi, later worden buien verwacht.",i:"Eerst buien, daarna verbetert het weer.",j:"Wisselvallig weer met een neiging tot verbetering.",k:"Vrij mooi, maar buien zijn waarschijnlijk.",l:"Vrij onbestendig weer, later opklarend.",m:"Onbestendig weer dat waarschijnlijk verbetert.",n:"Buien afgewisseld met opklaringen.",o:"Buien, het weer verslechtert geleidelijk.",p:"Wisselvallig weer met plaatselijk wat regen.",q:"Onbestendig weer met korte mooie perioden.",r:"Onbestendig weer, later wordt regen verwacht.",s:"Onbestendig weer met af en toe regen.",t:"Overwegend zeer onbestendig weer.",u:"Af en toe regen bij verslechterend weer.",v:"Soms regen, het weer blijft zeer onbestendig.",w:"Veelvuldig perioden met regen.",x:"Regenachtig en zeer onbestendig weer.",y:"Stormachtig weer met kans op verbetering.",z:"Stormachtig weer met veel regen.",rising:"De luchtdruk stijgt.",steady:"De luchtdruk is stabiel.",falling:"De luchtdruk daalt."},zambretti:{a:"Bestendig mooi",b:"Mooi weer",c:"Opklarend",d:"Mooi, wordt onbestendig",e:"Mooi, kans op buien",f:"Vrij mooi, verbeterend",g:"Vrij mooi, eerst kans op buien",h:"Vrij mooi, later buien",i:"Eerst buien, verbeterend",j:"Wisselvallig, verbeterend",k:"Vrij mooi, buien waarschijnlijk",l:"Vrij onbestendig, later opklarend",m:"Onbestendig, waarschijnlijk verbetering",n:"Buien met opklaringen",o:"Buien, wordt onbestendig",p:"Wisselvallig, wat regen",q:"Onbestendig, korte mooie perioden",r:"Onbestendig, later regen",s:"Onbestendig, wat regen",t:"Overwegend zeer onbestendig",u:"Af en toe regen, verslechterend",v:"Soms regen, zeer onbestendig",w:"Regen met korte tussenpozen",x:"Regen, zeer onbestendig",y:"Stormachtig, mogelijk verbetering",z:"Stormachtig, veel regen"},editor:{overview_section:"Overzicht",extended_section:"Uitgebreid",extended_separator:"Elke bron op een eigen regel",extended_separator_hint:"Anders lopen meerdere bronnen samen in één alinea",warnings_section:"Waarschuwingen",entity_hourly:"Uurlijkse weer-entiteit",hourly_wind:"Wind tonen",hourly_wind_hint:"Snelheid onder elk uur",hourly_precipitation_hint:"Alleen onder uren die neerslag verwachten",hourly_precipitation:"Neerslag tonen",hourly_pop:"Kans op regen tonen",hourly_pop_hint:"Een percentage onder uren waarin regen mogelijk is",all_entities:"Alle entiteiten in de lijsten tonen",all_entities_hint:"De lijsten bieden alleen aan wat elk veld kan lezen (een temperatuursensor voor een temperatuur). Zet aan om alles te zien.",hourly_shade_night_hint:"Berekend uit de zonnestand, niet uit een sensor",hourly_shade_night:"Nachturen arceren",hourly_forecast_step_hint:"Elk n-de uur — 3 maakt van 24 uur acht kolommen",hourly_group:"Uren in een stap samenvoegen",hourly_group_hint:"Neerslag wordt opgeteld, de sterkste wind en het slechtste weer winnen. Uit: elk n-de uur wordt genomen",hourly_forecast_step:"Stap (uren)",hourly_heading:"Uurlijkse verwachting",entity_hourly_hint:"Een weer-entiteit met uurverwachting — vaak een andere aanbieder dan die voor de dagen",hourly_switch_hint:"Staat de dagelijkse verwachting ook aan, dan verschijnen tabs; staat die uit, dan zie je alleen de uren.",hourly_forecast_hours:"Uren tonen",hourly_forecast_hours_hint:"1 tot 48",entity_warning:"Waarschuwingsentiteit",entity_lightning_distance:"Bliksemafstand",entity_lightning_azimuth:"Bliksemrichting",lightning_max_distance:"Waarschuwen binnen ({unit})",lightning_max_distance_hint:"Verder gelegen onweer wordt genegeerd. Standaard {default}.",entity_lightning_hint:"Een blikseradar voegt een eigen regel toe bij onweer dichtbij, gekleurd naar afstand: rood binnen 15 km, oranje tot 30. Leeg laten om bliksem te negeren.",entity_solar_radiation:"Zonnestraling",cloud_min_elevation_am:"Min. zonshoogte, ochtend",cloud_min_elevation_pm:"Min. zonshoogte, avond",cloud_min_elevation_hint:"Daaronder wordt de lucht niet gemeten — verhoog de kant waar een gebouw of boom de sensor beschaduwt. Standaard 10°.",entity_solar_radiation_hint:"Pyranometer in W/m² — overdag wordt de bewolking hieruit afgeleid",entity_cloud_cover:"Bewolking (’s nachts)",entity_rain_rate:"Regenintensiteit",entity_dew_point:"Dauwpunt-entiteit",show_comfort:"Toon het aanvoelen",show_comfort_hint:"Een woord onder de gevoelstemperatuur, uit het dauwpunt: droog, comfortabel, benauwd",entity_uv_index:"UV-index-entiteit",entity_pm25:"PM2.5-sensor (µg/m³)",entity_pm10:"PM10-sensor (µg/m³)",air_warning:"Waarschuwen bij slechte lucht",air_warning_hint:"Een regel wanneer PM2.5 of PM10 volgens de Europese luchtkwaliteitsindex slecht of erger is. Boven 90 % luchtvochtigheid met de opmerking dat het mist kan zijn, die goedkope sensoren als stof meten.",air_decimals:"Decimalen voor luchtkwaliteit",entity_rain_rate_hint:"In mm/u - gemeten regen gaat voor op een aanbieder die helder meldt",cloud_cover_oktas:"Okta in plaats van procent",cloud_overrides_icon:"Meting corrigeert het pictogram",cloud_overrides_icon_hint:"Alleen bij duidelijke tegenspraak — helder gemeld bij dichte bewolking",entity_warning_hint:"Een MeteoAlarm-compatibele binaire sensor — de regel verschijnt alleen bij een actieve waarschuwing",warning_show_expiry:"Geldigheid tonen",slots_section:"Slots",daily_forecast_section:"Verwachting",wind_bearing_icon:"Windrichtingspijl",slot_tap_more_info:"Tik op waarde opent geschiedenis",moon_icon_only:"Maanfase: alleen pictogram",local_forecast:"Lokale voorspelling",sections_heading:"Onderdelen van de kaart",topics_heading:"Instellingen per onderwerp",topic_appearance:"Uiterlijk",topic_warnings:"Waarschuwingen",topic_sky:"Lucht en regen van sensoren",topic_local_forecast:"Lokale voorspelling",topic_card:"Kaart en taal",hint_warnings:"Gevaarlijk weer en bliksem in de buurt",hint_overview:"Het weer nu en de verwachting voor vandaag",hint_extended:"De verwachting voor vandaag als tekst, met uv en brandgevaar",hint_slots:"Metingen in twee kolommen: wind, luchtdruk, vochtigheid…",hint_daily_forecast:"De komende dagen: weer, temperaturen, regen, wind",hint_hourly_forecast:"De komende uren: weer, temperatuur, regen, wind",hint_charts:"Temperatuur en regen per dag",hint_topic_appearance:"Pictogrammen, weereffecten en hoe getallen verschijnen",hint_topic_warnings:"Bron, bliksem, stijl en brandgevaar",hint_topic_sky:"De zon- en regensensoren die het pictogram corrigeren",hint_topic_local_forecast:"Een eigen verwachting uit barometer, wind en lucht",hint_topic_card:"Titel, taal en tijdnotatie",interactions:"Interacties",group_days:"De dagen",group_icons:"Pictogrammen",group_effects:"Weereffecten",group_overview:"Overzicht",group_numbers:"Getallen",group_readings:"Metingen",group_fire_danger:"Brandgevaar",group_barometer:"Barometer",colour_fire_danger_slots:"Brandgevaar kleuren in de vakken",colour_fire_danger_daily:"Brandgevaar kleuren in de dagvoorspelling",choose_fire_danger_first:"Kies eerst een entiteit voor brandgevaar",entity_uv_today:"UV-verwachting (vandaag)",entity_fire_today:"Brandgevaar (vandaag)",daily_forecast_date:"Datum naast de dag",local_forecast_verbose:"Uitgebreide voorspellingstekst",forecast_altitude:"Hoogte van het station (m)",forecast_algorithm:"Voorspellingsalgoritme",forecast_algorithm_hint:"Sager kijkt ook naar de lucht en de winddraaiing, en noemt een bewolkte ochtend bewolkt waar Zambretti hem mooi noemt",entity_wind_bearing_6h:"Windrichting zes uur geleden",entity_wind_bearing_6h_hint:"Een Statistics-helper op je windrichtingssensor — Sager heeft de verandering nodig, die een dashboard niet onthoudt",forecast_altitude_hint:"Leeg laten als de sensor relatieve druk (zeeniveau) rapporteert",forecast_altitude_relative:"Een relatieve barometer geeft op een gewone dag ongeveer 1013 hPa aan, op welke hoogte ook.",forecast_altitude_use_ha:"{n} m uit Home Assistant gebruiken",trend_window:"Trendvenster (u)",trend_window_hint:"Moet overeenkomen met het tijdvenster van je Derivative-helper — standaard 3",compact_slots:"Compacte labels",sun_overrides_icon:"Dag/nacht-pictogram via zon",show_static_icons:"Statische pictogrammen",time_format:"Tijdformaat",locale:"Taal",icon_pack:"Pictogrampakket",effects:"Weereffecten",effects_off:"Uit",effects_subtle:"Subtiel",effects_full:"Volledig",effects_area:"Waar de effecten te zien zijn",effects_area_overview:"Bovenste deel van de kaart",effects_area_card:"Hele kaart",effects_hint:"Wolken, regen, sneeuw, sterren, mist en bliksem achter de kaart, naar het pictogram dat de kaart heeft gekozen. Er beweegt niets als het apparaat is ingesteld op minder beweging",warning_style:"Stijl van de waarschuwingen",warning_style_soft:"Zacht",warning_style_classic:"Klassiek",opt_default:"Standaard",opt_locale_auto:"Automatisch (browser)",tap_action:"Tik-actie",hold_action:"Vasthoudactie",double_tap_action:"Dubbele tik-actie",icon_path:"Pictogrampad",icon_path_hint:"Gebruik {condition} als tijdelijke aanduiding — bijv. /local/icons/{condition}.svg",overview_layout:"Overzichtsindeling",condition_alignment:"Tekstuitlijning",align_left:"Links",align_center:"Midden",align_right:"Rechts",card_title_1:"Kaarttitel regel 1",card_title_2:"Kaarttitel regel 2",entity_temperature:"Entiteit huidige temperatuur",entity_apparent_temp:"Entiteit gevoelstemperatuur",entity_forecast_icon:"Entiteit voorspellingspictogram",entity_forecast_icon_1:"Entiteit voorspellingspictogram 1",entity_summary:"Entiteit voorspellingssamenvatting",entity_summary_1:"Entiteit voorspellingssamenvatting 1",entity_extended:"Entiteit uitgebreide voorspelling",entity_extended_1:"Entiteit uitgebreide voorspelling 1",use_attribute:"Attribuut gebruiken",attribute:"Attribuut",slot_l1:"Slot links 1",slot_l2:"Slot links 2",slot_l3:"Slot links 3",slot_l4:"Slot links 4",slot_l5:"Slot links 5",slot_l6:"Slot links 6",slot_l7:"Slot links 7",slot_l8:"Slot links 8",slot_r1:"Slot rechts 1",slot_r2:"Slot rechts 2",slot_r3:"Slot rechts 3",slot_r4:"Slot rechts 4",slot_r5:"Slot rechts 5",slot_r6:"Slot rechts 6",slot_r7:"Slot rechts 7",slot_r8:"Slot rechts 8",slot_opt_humidity:"Huidige luchtvochtigheid",slot_opt_rainfall:"Gemeten neerslag vandaag",slot_opt_rain_rate:"Hoe hard het nu regent",slot_opt_uv_index:"Gemeten UV-index",slot_opt_pm25:"Fijnstof PM2.5",slot_opt_pm10:"Fijnstof PM10",slot_opt_pressure:"Huidige luchtdruk",slot_opt_wind:"Huidige wind",slot_opt_wind_gust:"Huidige windvlaag",slot_opt_wind_kt:"Huidige wind in knopen",slot_opt_visibility:"Huidige zichtbaarheid",slot_opt_observed_max:"Gemeten maximum vandaag",slot_opt_observed_min:"Gemeten minimum vandaag",slot_opt_forecast_max:"Verwacht maximum vandaag",slot_opt_forecast_min:"Verwacht minimum vandaag",slot_opt_temp_next:"Volgende min./max. temperatuur",slot_opt_temp_following:"Daaropvolgende min./max. temperatuur",slot_opt_temp_maximums:"Gemeten/verwacht maximum",slot_opt_temp_minimums:"Gemeten/verwacht minimum",slot_opt_sun_next:"Volgende zonsopkomst of zonsondergang",slot_opt_sun_following:"Daaropvolgende zonsopkomst of zonsondergang",slot_opt_moon:"Maanfase",slot_opt_cloud_cover:"Bewolking",slot_opt_pop:"Kans op regen",slot_opt_popforecast:"Neerslagverwachting",slot_opt_possible_today:"Verwachte neerslag vandaag",slot_opt_possible_tomorrow:"Verwachte neerslag morgen",slot_opt_uv_summary:"UV-verwachting vandaag",slot_opt_fire_danger:"Brandgevaar vandaag",slot_opt_custom:"Eigen entiteit {n}",slot_opt_empty:"Leeg slot",slot_opt_remove:"Slot verwijderen",whats_new_title:"Nieuw in 2.7",whats_new_body:"Het weer kan achter de kaart bewegen, de pictogrammen kunnen foto's zijn en de luchtkwaliteit heeft eigen slots. Probeer de eerste twee hier: er wordt niets opgeslagen totdat je op {save} drukt.",whats_new_tried:"De kaart heeft nu de photoreal-pictogrammen en de lichte weereffecten. Druk op {save} om ze te houden, of Ongedaan maken.",whats_new_save:"Opslaan",whats_new_try:"Proberen",whats_new_undo:"Ongedaan maken",whats_new_hide:"Niet meer tonen",badge_new:"Nieuw",badge_new_count:"{n} nieuwe",today_temp_decimals:"Decimalen temperatuur vandaag",today_rain_decimals:"Decimalen regen vandaag",forecast_temp_decimals:"Decimalen voorspelde temperatuur",pressure_decimals:"Decimalen luchtdruk",wind_decimals:"Decimalen voor wind",wind_decimals_hint:"Handig bij m/s, waar hele getallen grof zijn",show_separator:"Scheidingslijn tonen",show_temp_decimals:"Temperatuurdecimalen tonen",entity_humidity:"Luchtvochtigheid",entity_pressure:"Luchtdruk",entity_pressure_trend:"Entiteit druktrend (optioneel — derivative/trend-sensor)",entity_pop:"Regenkans",entity_pos:"Mogelijke regen vandaag",entity_2day_pos:"Mogelijke regen morgen",entity_rainfall:"Regen vandaag",entity_fire_danger:"Brandgevaar",entity_uv_summary:"UV-waarschuwing",entity_sun:"Entiteit zon",entity_moon:"Entiteit maanfase",entity_visibility:"Entiteit zicht",entity_wind_speed:"Entiteit windsnelheid",entity_wind_bearing:"Entiteit windrichting",entity_wind_gust:"Entiteit windstoten",entity_wind_speed_kt:"Entiteit windsnelheid (kt)",entity_wind_gust_kt:"Entiteit windstoten (kt)",entity_update_time:"Entiteit: update tijd",update_time_prefix:"Voorvoegsel: update tijd",entity_observed_max:"Entiteit waargenomen max",entity_observed_min:"Entiteit waargenomen min",entity_forecast_max:"Entiteit voorspeld max",entity_forecast_max_1:"Entiteit voorspeld max 1",entity_forecast_min:"Entiteit voorspeld min",entity_forecast_min_1:"Entiteit voorspeld min 1",entity_temp_next:"Entiteit volgende temperatuur",entity_temp_next_label:"Label volgende temperatuur",entity_temp_following:"Entiteit daaropvolgende temperatuur",entity_temp_fol_label:"Label daaropvolgende temperatuur",entity_fire_danger_1:"Entiteit brandgevaar 1",entity_pop_1:"Entiteit regenkans 1",entity_pos_1:"Entiteit mogelijke regen 1",custom1_value:"Aangepast waarde 1",custom2_value:"Aangepast waarde 2",custom3_value:"Aangepast waarde 3",custom4_value:"Aangepast waarde 4",custom1_icon:"Aangepast pictogram 1",custom2_icon:"Aangepast pictogram 2",custom3_icon:"Aangepast pictogram 3",custom4_icon:"Aangepast pictogram 4",custom1_units:"Aangepast eenheden 1",custom2_units:"Aangepast eenheden 2",custom3_units:"Aangepast eenheden 3",custom4_units:"Aangepast eenheden 4",custom1_label:"Aangepast label (optioneel) 1",custom2_label:"Aangepast label (optioneel) 2",custom3_label:"Aangepast label (optioneel) 3",custom4_label:"Aangepast label (optioneel) 4",weather_entity:"Weerentiteit met voorspellingen",forecast_type:"Voorspellingstype",daily_forecast_layout:"Indeling dagelijkse voorspelling",daily_forecast_days:"Dagen dagelijkse voorspelling",daily_extended_days:"Dagen uitgebreide voorspelling",show_forecast_pop:"Neerslagkans in voorspelling tonen",show_forecast_wind:"Wind in voorspelling tonen",show_gust_in_wind:"Windstoten in wind-slot tonen",include_today:"Vandaag opnemen in voorspelling",show_temp_chart:"Temperatuurgrafiek tonen",show_precip_chart:"Neerslaggrafiek tonen",precip_chart_min:"Regenschaal, minstens",precip_chart_min_hint:"De balken worden afgezet tegen minstens zoveel regen, zodat weinig regen een korte balk is. Leeg: 10 mm (0,4 in). 0: tegen de natste dag.",chart_height:"Hoogte van de grafiek",chart_height_hint:"De hoogte van de grafiek in pixels; de labels groeien mee. Leeg: 75.",forecast_tooltips:"Voorspellings-tooltips inschakelen",charts_section:"Grafieken",opt_daily:"Dagelijks",opt_twice_daily:"Tweemaal daags",opt_horizontal:"Horizontaal",opt_vertical:"Verticaal",opt_complete:"Volledig",opt_observations:"Waarnemingen",opt_forecast:"Voorspelling",opt_title_only:"Alleen titel",opt_system:"Systeem",opt_12hour:"12 uur",opt_24hour:"24 uur"},card:{tab_daily:"Dagelijks",tab_hourly:"Per uur",forecast_chance_of_rain:"Kans op regen",forecast_possible_rain:"Mogelijke regen",comfort_dry:"Droog",comfort_pleasant:"Aangenaam",comfort_comfortable:"Comfortabel",comfort_slightly_humid:"Iets vochtig",comfort_humid:"Vochtig",comfort_muggy:"Benauwd",comfort_heavy:"Drukkend",rain_rate:"Regenintensiteit",rain_rate_compact:"Int.",uv_index:"UV-index",icons_not_loaded:"De pictogrammen zijn niet geladen ({file}). Installeer de kaart opnieuw of laad de pagina opnieuw.",air_good:"Goed",air_fair:"Redelijk",air_moderate:"Matig",air_poor:"Slecht",air_very_poor:"Zeer slecht",air_extremely_poor:"Extreem slecht",air_quality:"Luchtkwaliteit",air_fog:"kan mist zijn",uv_index_compact:"UV",cloud_cover:"Bewolking",cloud_compact:"Bew.",uv_rating:"UV",feels_like:"Voelt als",observed_max:"Opgemerkt Max",observed_min:"Opgemerkt Min",obs_max:"Opgem Max",obs_min:"Opgem Min",forecast_max:"Max vandaag",forecast_max_compact:"Max",forecast_min_compact:"Min",forecast_min:"Min vandaag",pos_today:"Prognose",pos_tomorrow:"Prog morgen",temp_max_short:"Max",temp_min_short:"Min",temp_max_hint:"Gemeten maximum vandaag, verwachting tussen haakjes",temp_min_hint:"Gemeten minimum vandaag, verwachting tussen haakjes",fire_danger:"Brand",gust:"Windstoot",pos_tomorrow_compact:"Morgen"},moonPhases:{new_moon:"Nieuwe maan",waxing_crescent:"Wassende sikkel",first_quarter:"Eerste kwartier",waxing_gibbous:"Wassende maan",full_moon:"Volle maan",waning_gibbous:"Afnemende maan",last_quarter:"Laatste kwartier",waning_crescent:"Afnemende sikkel"},windDirections:["N","NNO","NO","ONO","O","OZO","ZO","ZZO","Z","ZZW","ZW","WZW","W","WNW","NW","NNW","N"]},pl:{sager:{sky_clear:"Niebo jest bezchmurne",sky_partly:"Zachmurzenie jest umiarkowane",sky_cloudy:"Niebo jest pochmurne",sky_overcast:"Niebo jest całkowicie zachmurzone",temp_label:"Temperatura:",wind_label:"Wiatr:",A:"Pogodnie",B:"Pogodnie i cieplej",C:"Pogodnie i chłodniej",D:"Zmienne",E:"Zmienne i cieplej",F:"Zmienne i chłodniej",G:"Wzrost zachmurzenia, potem opady",H:"Wzrost zachmurzenia, potem opady; cieplej",J:"Przelotne opady",K:"Przelotne opady i cieplej",L:"Przelotne opady i chłodniej",M:"Opady",N:"Opady i cieplej",P:"Opady, ochłodzenie; poprawa w ciągu 24 godzin",R:"Opady, poprawa w ciągu 12 godzin",S:"Opady, poprawa w ciągu 12 godzin; chłodniej",T:"Opady, poprawa w ciągu 6 godzin",U:"Opady, poprawa w ciągu 6 godzin; chłodniej",W:"Opady, potem pogodnie w ciągu 6 godzin; chłodniej",X:"Zmienne, potem pogodnie",Y:"Zmienne, potem pogodnie w ciągu 6 godzin; chłodniej",wind_D:"Słabnący",wind_N:"Prawdopodobnie wzmagający się",wind_S:"Silny, możliwe wichury",wind_U:"Niewielka zmiana",temp_warmer:"Cieplej",temp_cooler:"Chłodniej",temp_steady:"Niewielka zmiana"},warning:{type_1:"Silny wiatr",type_2:"Śnieg i gołoledź",type_3:"Burze",type_4:"Mgła",type_5:"Wysokie temperatury",type_6:"Niskie temperatury",type_7:"Zjawisko przybrzeżne",type_8:"Pożar lasu",type_9:"Lawiny",type_10:"Deszcz",type_11:"Powódź",type_12:"Powódź",type_13:"Deszcz i powódź",type_14:"Zagrożenie morskie",type_15:"Susza",level_2:"Alert żółty",level_3:"Alert pomarańczowy",level_4:"Alert czerwony",until:"do",join:" + ",lower_after_level:"no"},zambrettiLong:{a:"Pogoda pozostanie stabilna i ładna.",b:"Oczekiwana jest ładna pogoda.",c:"Oczekuje się przejaśnień i poprawy pogody.",d:"Początkowo ładnie, ale stopniowo coraz mniej stabilnie.",e:"Przeważnie ładnie z możliwością przelotnych opadów.",f:"Dość ładna pogoda z tendencją do poprawy.",g:"Dość ładnie, początkowo możliwe przelotne opady.",h:"Dość ładnie, później spodziewane przelotne opady.",i:"Początkowo opady, potem pogoda się poprawi.",j:"Zmienna pogoda z tendencją do poprawy.",k:"Dość ładnie, ale opady są prawdopodobne.",l:"Raczej niestabilna pogoda, później przejaśnienia.",m:"Niestabilna pogoda, która prawdopodobnie się poprawi.",n:"Przelotne opady na przemian z przejaśnieniami.",o:"Przelotne opady, pogoda stopniowo się pogarsza.",p:"Zmienna pogoda, miejscami deszcz.",q:"Niestabilna pogoda z krótkimi przejaśnieniami.",r:"Niestabilna pogoda, później spodziewany deszcz.",s:"Niestabilna pogoda z okresowym deszczem.",t:"Przeważnie bardzo niestabilna pogoda.",u:"Okresami deszcz, warunki się pogarszają.",v:"Chwilami deszcz, pogoda pozostaje bardzo niestabilna.",w:"Częste opady deszczu.",x:"Deszczowa i bardzo niestabilna pogoda.",y:"Burzowa pogoda z możliwością poprawy.",z:"Burzowa pogoda z obfitymi opadami.",rising:"Ciśnienie rośnie.",steady:"Ciśnienie jest stabilne.",falling:"Ciśnienie spada."},zambretti:{a:"Trwała ładna pogoda",b:"Ładna pogoda",c:"Przejaśnienia, poprawa",d:"Ładnie, coraz mniej stabilnie",e:"Ładnie, możliwe przelotne opady",f:"Dość ładnie, poprawa",g:"Dość ładnie, początkowo możliwe opady",h:"Dość ładnie, później przelotne opady",i:"Początkowo opady, poprawa",j:"Zmiennie, poprawa",k:"Dość ładnie, prawdopodobne opady",l:"Raczej niestabilnie, później przejaśnienia",m:"Niestabilnie, prawdopodobna poprawa",n:"Przelotne opady z przejaśnieniami",o:"Przelotne opady, pogorszenie",p:"Zmiennie, miejscami deszcz",q:"Niestabilnie, krótkie przejaśnienia",r:"Niestabilnie, później deszcz",s:"Niestabilnie, okresami deszcz",t:"Przeważnie bardzo niestabilnie",u:"Okresami deszcz, pogorszenie",v:"Chwilami deszcz, bardzo niestabilnie",w:"Częste opady deszczu",x:"Deszczowo, bardzo niestabilnie",y:"Burzowo, możliwa poprawa",z:"Burzowo, obfite opady"},editor:{overview_section:"Przegląd",extended_section:"Rozszerzona",extended_separator:"Każde źródło w osobnej linii",extended_separator_hint:"Inaczej kilka źródeł zlewa się w jeden akapit",warnings_section:"Ostrzeżenia",entity_hourly:"Encja pogodowa godzinowa",hourly_wind:"Pokaż wiatr",hourly_wind_hint:"Prędkość pod każdą godziną",hourly_precipitation_hint:"Tylko pod godzinami, w których są spodziewane",hourly_precipitation:"Pokaż opady",hourly_pop:"Pokaż szansę na deszcz",hourly_pop_hint:"Wartość procentowa pod godzinami, w których możliwy jest deszcz",all_entities:"Pokaż wszystkie encje na listach",all_entities_hint:"Listy oferują tylko to, co dane pole potrafi odczytać (czujnik temperatury dla temperatury). Włącz, aby zobaczyć wszystko.",hourly_shade_night_hint:"Obliczone z położenia słońca, nie z czujnika",hourly_shade_night:"Przyciemnij godziny nocne",hourly_forecast_step_hint:"Co n-ta godzina — 3 zamienia 24 godziny w osiem kolumn",hourly_group:"Połącz godziny w kroku",hourly_group_hint:"Opady są sumowane, a najsilniejszy wiatr i najgorsza pogoda wygrywają. Wyłączone: brana jest co n-ta godzina",hourly_forecast_step:"Krok (godziny)",hourly_heading:"Prognoza godzinowa",entity_hourly_hint:"Encja pogodowa obsługująca prognozę godzinową — często inny dostawca niż dla dni",hourly_switch_hint:"Gdy prognoza dzienna też jest włączona, pojawiają się zakładki; wyłączona — widać tylko godziny.",hourly_forecast_hours:"Godziny do pokazania",hourly_forecast_hours_hint:"Od 1 do 48",entity_warning:"Encja ostrzeżeń",entity_lightning_distance:"Odległość wyładowania",entity_lightning_azimuth:"Kierunek wyładowania",lightning_max_distance:"Ostrzegaj do ({unit})",lightning_max_distance_hint:"Dalsze burze są ignorowane. Domyślnie {default}.",entity_lightning_hint:"Detektor dodaje własny wiersz, gdy burza jest blisko, barwiony według odległości: czerwony do 15 km, pomarańczowy do 30. Zostaw puste, aby ignorować wyładowania.",entity_solar_radiation:"Promieniowanie słoneczne",cloud_min_elevation_am:"Min. wysokość słońca, rano",cloud_min_elevation_pm:"Min. wysokość słońca, wieczorem",cloud_min_elevation_hint:"Poniżej niebo nie jest mierzone — podnieś stronę, z której budynek lub drzewo zacienia czujnik. Domyślnie 10°.",entity_solar_radiation_hint:"Piranometr w W/m² — w dzień na jego podstawie liczone jest zachmurzenie",entity_cloud_cover:"Zachmurzenie (w nocy)",entity_rain_rate:"Natężenie deszczu",entity_dew_point:"Encja punktu rosy",show_comfort:"Pokaż odczucie",show_comfort_hint:"Słowo pod temperaturą odczuwalną, z punktu rosy: sucho, komfortowo, parno",entity_uv_index:"Encja indeksu UV",entity_pm25:"Czujnik PM2.5 (µg/m³)",entity_pm10:"Czujnik PM10 (µg/m³)",air_warning:"Ostrzegaj przy złym powietrzu",air_warning_hint:"Wiersz, gdy PM2.5 lub PM10 jest według europejskiego indeksu jakości powietrza zły lub gorszy. Przy wilgotności powyżej 90% dodaje, że może to być mgła, którą tanie czujniki liczą jako pył.",air_decimals:"Miejsca dziesiętne dla jakości powietrza",entity_rain_rate_hint:"W mm/h - zmierzony deszcz ma pierwszeństwo przed dostawcą zgłaszającym bezchmurnie",cloud_cover_oktas:"Oktanty zamiast procentów",cloud_overrides_icon:"Pomiar koryguje ikonę",cloud_overrides_icon_hint:"Tylko przy jawnej sprzeczności — bezchmurnie przy gęstym zachmurzeniu",entity_warning_hint:"Czujnik binarny MeteoAlarm (lub zgodny) — wiersz pojawia się tylko przy aktywnym ostrzeżeniu",warning_show_expiry:"Pokaż do kiedy",slots_section:"Sloty",daily_forecast_section:"Prognoza",wind_bearing_icon:"Strzałka kierunku wiatru",slot_tap_more_info:"Dotknięcie wartości otwiera historię",moon_icon_only:"Faza księżyca: tylko ikona",local_forecast:"Prognoza lokalna",sections_heading:"Sekcje karty",topics_heading:"Ustawienia według tematu",topic_appearance:"Wygląd",topic_warnings:"Ostrzeżenia",topic_sky:"Niebo i deszcz z czujników",topic_local_forecast:"Prognoza lokalna",topic_card:"Karta i język",hint_warnings:"Groźna pogoda i wyładowania w pobliżu",hint_overview:"Pogoda teraz i prognoza na dziś",hint_extended:"Prognoza na dziś jako tekst, z UV i zagrożeniem pożarowym",hint_slots:"Odczyty w dwóch kolumnach: wiatr, ciśnienie, wilgotność…",hint_daily_forecast:"Najbliższe dni: pogoda, temperatury, opady, wiatr",hint_hourly_forecast:"Najbliższe godziny: pogoda, temperatura, opady, wiatr",hint_charts:"Temperatura i opady według dni",hint_topic_appearance:"Ikony, efekty pogody i wygląd liczb",hint_topic_warnings:"Źródło, wyładowania, styl i zagrożenie pożarowe",hint_topic_sky:"Czujniki słońca i deszczu, które poprawiają ikonę",hint_topic_local_forecast:"Własna prognoza z barometru, wiatru i nieba",hint_topic_card:"Tytuł, język i format czasu",interactions:"Interakcje",group_days:"Dni",group_icons:"Ikony",group_effects:"Efekty pogodowe",group_overview:"Przegląd",group_numbers:"Liczby",group_readings:"Odczyty",group_fire_danger:"Zagrożenie pożarowe",group_barometer:"Barometr",colour_fire_danger_slots:"Koloruj zagrożenie pożarowe w polach",colour_fire_danger_daily:"Koloruj zagrożenie pożarowe w prognozie dziennej",choose_fire_danger_first:"Najpierw wybierz encję zagrożenia pożarowego",entity_uv_today:"Prognoza UV (dziś)",entity_fire_today:"Zagrożenie pożarowe (dziś)",daily_forecast_date:"Data obok dnia",local_forecast_verbose:"Rozbudowany tekst prognozy",forecast_altitude:"Wysokość stacji (m)",forecast_algorithm:"Algorytm prognozy",forecast_algorithm_hint:"Sager uwzględnia też niebo i skręt wiatru, więc pochmurny poranek nazwie pochmurnym tam, gdzie Zambretti mówi pogodnie",entity_wind_bearing_6h:"Kierunek wiatru sprzed sześciu godzin",entity_wind_bearing_6h_hint:"Pomocnik Statistics na czujniku kierunku — Sager potrzebuje zmiany, której pulpit nie pamięta",forecast_altitude_hint:"Pozostaw puste, jeśli czujnik podaje ciśnienie względne (poziom morza)",forecast_altitude_relative:"Barometr względny pokazuje w zwykły dzień około 1013 hPa, na każdej wysokości.",forecast_altitude_use_ha:"Użyj {n} m z Home Assistant",trend_window:"Okno trendu (godz.)",trend_window_hint:"Musi odpowiadać oknu czasowemu pomocnika Derivative — domyślnie 3",compact_slots:"Kompaktowe etykiety",sun_overrides_icon:"Ikona dzień/noc wg słońca",show_static_icons:"Ikony statyczne",time_format:"Format czasu",locale:"Język",icon_pack:"Pakiet ikon",effects:"Efekty pogodowe",effects_off:"Wyłączone",effects_subtle:"Subtelne",effects_full:"Pełne",effects_area:"Gdzie widać efekty",effects_area_overview:"Górna część karty",effects_area_card:"Cała karta",effects_hint:"Chmury, deszcz, śnieg, gwiazdy, mgła i błyskawice za kartą, według ikony wybranej przez kartę. Nic się nie rusza, jeśli urządzenie ma ograniczony ruch",warning_style:"Styl ostrzeżeń",warning_style_soft:"Łagodny",warning_style_classic:"Klasyczny",opt_default:"Domyślne",opt_locale_auto:"Automatycznie (przeglądarka)",tap_action:"Akcja dotknięcia",hold_action:"Akcja przytrzymania",double_tap_action:"Podwójne dotknięcie",icon_path:"Ścieżka ikony",icon_path_hint:"Użyj {condition} jako symbolu — np. /local/icons/{condition}.svg",overview_layout:"Układ przeglądu",condition_alignment:"Wyrównanie tekstu",align_left:"Do lewej",align_center:"Do środka",align_right:"Do prawej",card_title_1:"Tytuł karty, wiersz 1",card_title_2:"Tytuł karty, wiersz 2",entity_temperature:"Encja bieżącej temperatury",entity_apparent_temp:"Encja temperatury odczuwalnej",entity_forecast_icon:"Encja ikony prognozy",entity_forecast_icon_1:"Encja ikony prognozy 1",entity_summary:"Encja podsumowania prognozy",entity_summary_1:"Encja podsumowania prognozy 1",entity_extended:"Encja prognozy rozszerzonej",entity_extended_1:"Encja prognozy rozszerzonej 1",use_attribute:"Użyj atrybutu",attribute:"Atrybut",slot_l1:"Slot lewy 1",slot_l2:"Slot lewy 2",slot_l3:"Slot lewy 3",slot_l4:"Slot lewy 4",slot_l5:"Slot lewy 5",slot_l6:"Slot lewy 6",slot_l7:"Slot lewy 7",slot_l8:"Slot lewy 8",slot_r1:"Slot prawy 1",slot_r2:"Slot prawy 2",slot_r3:"Slot prawy 3",slot_r4:"Slot prawy 4",slot_r5:"Slot prawy 5",slot_r6:"Slot prawy 6",slot_r7:"Slot prawy 7",slot_r8:"Slot prawy 8",slot_opt_humidity:"Aktualna wilgotność",slot_opt_rainfall:"Zmierzony opad dzisiaj",slot_opt_rain_rate:"Jak mocno teraz pada",slot_opt_uv_index:"Zmierzony indeks UV",slot_opt_pm25:"Pyły PM2.5",slot_opt_pm10:"Pyły PM10",slot_opt_pressure:"Aktualne ciśnienie",slot_opt_wind:"Aktualny wiatr",slot_opt_wind_gust:"Aktualny poryw wiatru",slot_opt_wind_kt:"Aktualny wiatr w węzłach",slot_opt_visibility:"Aktualna widzialność",slot_opt_observed_max:"Zmierzone maksimum dzisiaj",slot_opt_observed_min:"Zmierzone minimum dzisiaj",slot_opt_forecast_max:"Prognozowane maksimum dzisiaj",slot_opt_forecast_min:"Prognozowane minimum dzisiaj",slot_opt_temp_next:"Następna temperatura min./maks.",slot_opt_temp_following:"Kolejna temperatura min./maks.",slot_opt_temp_maximums:"Maksimum zmierzone/prognozowane",slot_opt_temp_minimums:"Minimum zmierzone/prognozowane",slot_opt_sun_next:"Następny wschód lub zachód słońca",slot_opt_sun_following:"Kolejny wschód lub zachód słońca",slot_opt_moon:"Faza Księżyca",slot_opt_cloud_cover:"Pokrywa chmur",slot_opt_pop:"Szansa na deszcz",slot_opt_popforecast:"Prognoza opadów",slot_opt_possible_today:"Prognozowany opad dzisiaj",slot_opt_possible_tomorrow:"Prognozowany opad jutro",slot_opt_uv_summary:"Prognoza UV na dziś",slot_opt_fire_danger:"Zagrożenie pożarowe dzisiaj",slot_opt_custom:"Własna encja {n}",slot_opt_empty:"Puste miejsce",slot_opt_remove:"Usuń miejsce",whats_new_title:"Nowości w 2.7",whats_new_body:"Pogoda może poruszać się za kartą, ikony mogą być zdjęciami, a jakość powietrza ma własne miejsca. Wypróbuj dwie pierwsze tutaj: nic nie zostanie zapisane, dopóki nie naciśniesz {save}.",whats_new_tried:"Karta ma teraz ikony photoreal i lekkie efekty pogodowe. Naciśnij {save}, aby je zachować, lub Cofnij.",whats_new_save:"Zapisz",whats_new_try:"Wypróbuj",whats_new_undo:"Cofnij",whats_new_hide:"Nie pokazuj ponownie",badge_new:"Nowe",badge_new_count:"{n} nowe",today_temp_decimals:"Miejsca dziesiętne temperatury dziś",today_rain_decimals:"Miejsca dziesiętne opadów dziś",forecast_temp_decimals:"Miejsca dziesiętne temperatury prognozy",pressure_decimals:"Miejsca dziesiętne ciśnienia",wind_decimals:"Miejsca dziesiętne wiatru",wind_decimals_hint:"Przydatne przy m/s, gdzie liczby całkowite są zbyt zgrubne",show_separator:"Pokaż separator",show_temp_decimals:"Pokaż miejsca dziesiętne temperatury",entity_humidity:"Wilgotność",entity_pressure:"Ciśnienie atmosferyczne",entity_pressure_trend:"Encja trendu ciśnienia (opcjonalnie — czujnik derivative/trend)",entity_pop:"Prawdopodobieństwo deszczu",entity_pos:"Możliwy deszcz dziś",entity_2day_pos:"Możliwy deszcz jutro",entity_rainfall:"Dzisiejszy deszcz",entity_fire_danger:"Zagrożenie pożarowe",entity_uv_summary:"Ostrzeżenie UV",entity_sun:"Encja słońca",entity_moon:"Encja fazy księżyca",entity_visibility:"Encja widoczności",entity_wind_speed:"Encja prędkości wiatru",entity_wind_bearing:"Encja kierunku wiatru",entity_wind_gust:"Encja porywów wiatru",entity_wind_speed_kt:"Encja prędkości wiatru (kt)",entity_wind_gust_kt:"Encja porywów wiatru (kt)",entity_update_time:"Encja czasu aktualizacji",update_time_prefix:"Prefiks czasu aktualizacji",entity_observed_max:"Encja obserwowanego maks.",entity_observed_min:"Encja obserwowanego min.",entity_forecast_max:"Encja prognozowanego maks.",entity_forecast_max_1:"Encja prognozowanego maks. 1",entity_forecast_min:"Encja prognozowanego min.",entity_forecast_min_1:"Encja prognozowanego min. 1",entity_temp_next:"Encja następnej temperatury",entity_temp_next_label:"Etykieta następnej temperatury",entity_temp_following:"Encja kolejnej temperatury",entity_temp_fol_label:"Etykieta kolejnej temperatury",entity_fire_danger_1:"Encja zagrożenia pożarowego 1",entity_pop_1:"Encja prawdopodobieństwa deszczu 1",entity_pos_1:"Encja możliwego deszczu 1",custom1_value:"Własna wartość 1",custom2_value:"Własna wartość 2",custom3_value:"Własna wartość 3",custom4_value:"Własna wartość 4",custom1_icon:"Własna ikona 1",custom2_icon:"Własna ikona 2",custom3_icon:"Własna ikona 3",custom4_icon:"Własna ikona 4",custom1_units:"Własne jednostki 1",custom2_units:"Własne jednostki 2",custom3_units:"Własne jednostki 3",custom4_units:"Własne jednostki 4",custom1_label:"Własna etykieta (opcjonalnie) 1",custom2_label:"Własna etykieta (opcjonalnie) 2",custom3_label:"Własna etykieta (opcjonalnie) 3",custom4_label:"Własna etykieta (opcjonalnie) 4",weather_entity:"Encja pogodowa z prognozami",forecast_type:"Typ prognozy",daily_forecast_layout:"Układ prognozy dziennej",daily_forecast_days:"Dni prognozy dziennej",daily_extended_days:"Dni prognozy rozszerzonej",show_forecast_pop:"Prawdopodobieństwo opadów w prognozie",show_forecast_wind:"Wiatr w prognozie",show_gust_in_wind:"Porywy w slocie wiatru",include_today:"Uwzględnij dziś w prognozie",show_temp_chart:"Pokaż wykres temperatury",show_precip_chart:"Pokaż wykres opadów",precip_chart_min:"Skala opadów, co najmniej",precip_chart_min_hint:"Słupki są mierzone względem co najmniej tylu opadów, więc mały deszcz to krótki słupek. Puste: 10 mm (0,4 in). 0: względem najbardziej deszczowego dnia.",chart_height:"Wysokość wykresu",chart_height_hint:"Wysokość wykresu w pikselach; etykiety rosną razem z nią. Puste: 75.",forecast_tooltips:"Włącz podpowiedzi prognozy",charts_section:"Wykresy",opt_daily:"Codziennie",opt_twice_daily:"Dwa razy dziennie",opt_horizontal:"Poziomo",opt_vertical:"Pionowo",opt_complete:"Pełny",opt_observations:"Obserwacje",opt_forecast:"Prognoza",opt_title_only:"Tylko tytuł",opt_system:"Systemowy",opt_12hour:"12 godzin",opt_24hour:"24 godziny"},card:{tab_daily:"Dzienna",tab_hourly:"Godzinowa",forecast_chance_of_rain:"Szansa na deszcz",forecast_possible_rain:"Możliwy deszcz",comfort_dry:"Sucho",comfort_pleasant:"Przyjemnie",comfort_comfortable:"Komfortowo",comfort_slightly_humid:"Lekko wilgotno",comfort_humid:"Wilgotno",comfort_muggy:"Parno",comfort_heavy:"Duszno",rain_rate:"Natężenie",rain_rate_compact:"Nat.",uv_index:"Indeks UV",icons_not_loaded:"Ikony się nie wczytały ({file}). Zainstaluj kartę ponownie albo przeładuj stronę.",air_good:"Dobra",air_fair:"Zadowalająca",air_moderate:"Umiarkowana",air_poor:"Zła",air_very_poor:"Bardzo zła",air_extremely_poor:"Skrajnie zła",air_quality:"Jakość powietrza",air_fog:"może to być mgła",uv_index_compact:"UV",cloud_cover:"Zachmurzenie",cloud_compact:"Zachm.",uv_rating:"UV",feels_like:"Odczuwalne",observed_max:"Zaobserwowany Max",observed_min:"Zaobserwowany Min",obs_max:"Obs Max",obs_min:"Obs Min",forecast_max:"Maks Temperatura",forecast_max_compact:"Maks",forecast_min_compact:"Min",forecast_min:"Min Temperatura",pos_today:"Prognoza",pos_tomorrow:"Prog jutro",temp_max_short:"Maks",temp_min_short:"Min",temp_max_hint:"Zmierzone maksimum dziś, prognoza w nawiasie",temp_min_hint:"Zmierzone minimum dziś, prognoza w nawiasie",fire_danger:"Ogień",gust:"Poryw",pos_tomorrow_compact:"Jutro"},moonPhases:{new_moon:"Nów",waxing_crescent:"Sierp rosnący",first_quarter:"Pierwsza kwadra",waxing_gibbous:"Rosnący księżyc",full_moon:"Pełnia",waning_gibbous:"Malejący księżyc",last_quarter:"Ostatnia kwadra",waning_crescent:"Sierp ubywający"},windDirections:[]},ru:{sager:{sky_clear:"Небо ясное",sky_partly:"Облачность переменная",sky_cloudy:"Небо облачное",sky_overcast:"Небо сплошь затянуто",temp_label:"Температура:",wind_label:"Ветер:",A:"Ясно",B:"Ясно и теплее",C:"Ясно и прохладнее",D:"Неустойчиво",E:"Неустойчиво и теплее",F:"Неустойчиво и прохладнее",G:"Рост облачности, затем осадки",H:"Рост облачности, затем осадки; теплее",J:"Ливни",K:"Ливни и теплее",L:"Ливни и прохладнее",M:"Осадки",N:"Осадки и теплее",P:"Осадки, похолодание; улучшение в течение 24 часов",R:"Осадки, улучшение в течение 12 часов",S:"Осадки, улучшение в течение 12 часов; прохладнее",T:"Осадки, улучшение в течение 6 часов",U:"Осадки, улучшение в течение 6 часов; прохладнее",W:"Осадки, затем ясно в течение 6 часов; прохладнее",X:"Неустойчиво, затем ясно",Y:"Неустойчиво, затем ясно в течение 6 часов; прохладнее",wind_D:"Ослабевающий",wind_N:"Вероятно усиливающийся",wind_S:"Сильный, возможен шторм",wind_U:"Без существенных изменений",temp_warmer:"Теплее",temp_cooler:"Прохладнее",temp_steady:"Без изменений"},warning:{type_1:"Сильный ветер",type_2:"Снег и гололёд",type_3:"Грозы",type_4:"Туман",type_5:"Высокие температуры",type_6:"Низкие температуры",type_7:"Прибрежное явление",type_8:"Лесной пожар",type_9:"Лавины",type_10:"Дождь",type_11:"Наводнение",type_12:"Наводнение",type_13:"Дождь и наводнение",type_14:"Опасность на море",type_15:"Засуха",level_2:"Жёлтый уровень",level_3:"Оранжевый уровень",level_4:"Красный уровень",until:"до",join:" + ",lower_after_level:"no"},zambrettiLong:{a:"Погода останется устойчивой и ясной.",b:"Ожидается хорошая погода.",c:"Ожидается прояснение и улучшение погоды.",d:"Сначала ясно, но постепенно всё более неустойчиво.",e:"Преимущественно ясно с вероятностью кратковременных ливней.",f:"Довольно ясная погода с тенденцией к улучшению.",g:"Довольно ясно, вначале возможны ливни.",h:"Довольно ясно, позже ожидаются ливни.",i:"Вначале ливни, затем погода улучшится.",j:"Переменная погода с тенденцией к улучшению.",k:"Довольно ясно, но ливни вероятны.",l:"Неустойчивая погода, позже прояснение.",m:"Неустойчивая погода, которая, вероятно, улучшится.",n:"Ливни, чередующиеся с прояснениями.",o:"Ливни, погода постепенно ухудшается.",p:"Переменная погода, местами дождь.",q:"Неустойчивая погода с короткими прояснениями.",r:"Неустойчивая погода, позже ожидается дождь.",s:"Неустойчивая погода с временами дождём.",t:"Преимущественно очень неустойчивая погода.",u:"Временами дождь, условия ухудшаются.",v:"Периодами дождь, погода остаётся очень неустойчивой.",w:"Частые дожди в течение всего периода.",x:"Дождливая и очень неустойчивая погода.",y:"Штормовая погода с возможностью улучшения.",z:"Штормовая погода с сильными дождями.",rising:"Давление растёт.",steady:"Давление стабильно.",falling:"Давление падает."},zambretti:{a:"Устойчивая ясная погода",b:"Хорошая погода",c:"Прояснение",d:"Ясно, с тенденцией к ухудшению",e:"Ясно, возможны ливни",f:"Довольно ясно, улучшение",g:"Довольно ясно, вначале возможны ливни",h:"Довольно ясно, позже ливни",i:"Вначале ливни, улучшение",j:"Переменно, улучшение",k:"Довольно ясно, вероятны ливни",l:"Неустойчиво, позже прояснение",m:"Неустойчиво, вероятно улучшение",n:"Ливни с прояснениями",o:"Ливни, ухудшение",p:"Переменно, местами дождь",q:"Неустойчиво, короткие прояснения",r:"Неустойчиво, позже дождь",s:"Неустойчиво, временами дождь",t:"Преимущественно очень неустойчиво",u:"Временами дождь, ухудшение",v:"Периодами дождь, очень неустойчиво",w:"Частые дожди",x:"Дождь, очень неустойчиво",y:"Штормовая погода, возможно улучшение",z:"Штормовая погода, сильный дождь"},editor:{overview_section:"Обзор",extended_section:"Расширенный",extended_separator:"Каждый источник с новой строки",extended_separator_hint:"Иначе несколько источников сливаются в один абзац",warnings_section:"Предупреждения",entity_hourly:"Почасовая сущность погоды",hourly_wind:"Показывать ветер",hourly_wind_hint:"Скорость под каждым часом",hourly_precipitation_hint:"Только под часами, где они ожидаются",hourly_precipitation:"Показывать осадки",hourly_pop:"Показывать вероятность дождя",hourly_pop_hint:"Процент под часами, когда возможен дождь",all_entities:"Показывать все сущности в списках",all_entities_hint:"Списки предлагают только то, что поле умеет читать (датчик температуры для температуры). Включите, чтобы видеть всё.",hourly_shade_night_hint:"Вычисляется по положению солнца, не читается с датчика",hourly_shade_night:"Затемнять ночные часы",hourly_forecast_step_hint:"Каждый n-й час — 3 превращает 24 часа в восемь столбцов",hourly_group:"Объединять часы в шаге",hourly_group_hint:"Осадки суммируются, побеждают самый сильный ветер и самая плохая погода. Выключено: берётся каждый n-й час",hourly_forecast_step:"Шаг (часы)",hourly_heading:"Почасовой прогноз",entity_hourly_hint:"Сущность погоды с поддержкой почасового прогноза — часто другой поставщик, чем для дней",hourly_switch_hint:"Если дневной прогноз тоже включён, появляются вкладки для выбора; если выключен — показываются только часы.",hourly_forecast_hours:"Показывать часов",hourly_forecast_hours_hint:"От 1 до 48",entity_warning:"Сущность предупреждений",entity_lightning_distance:"Расстояние до молнии",entity_lightning_azimuth:"Направление на молнию",lightning_max_distance:"Предупреждать до ({unit})",lightning_max_distance_hint:"Более далёкие грозы игнорируются. По умолчанию {default}.",entity_lightning_hint:"Детектор добавляет свою строку, когда гроза рядом, с цветом по расстоянию: красный до 15 км, оранжевый до 30. Оставьте пустым, чтобы игнорировать молнии.",entity_solar_radiation:"Солнечная радиация",cloud_min_elevation_am:"Мин. высота солнца, утром",cloud_min_elevation_pm:"Мин. высота солнца, вечером",cloud_min_elevation_hint:"Ниже этих значений небо не измеряется — поднимите сторону, с которой здание или дерево затеняет датчик. По умолчанию 10°.",entity_solar_radiation_hint:"Пиранометр в Вт/м² — днём облачность вычисляется из него",entity_cloud_cover:"Облачность (ночью)",entity_rain_rate:"Интенсивность дождя",entity_dew_point:"Сущность точки росы",show_comfort:"Показывать ощущение",show_comfort_hint:"Слово под ощущаемой температурой, по точке росы: сухо, комфортно, душно",entity_uv_index:"Сущность УФ-индекса",entity_pm25:"Датчик PM2.5 (µg/m³)",entity_pm10:"Датчик PM10 (µg/m³)",air_warning:"Предупреждать о плохом воздухе",air_warning_hint:"Строка, когда PM2.5 или PM10 по европейскому индексу качества воздуха плохое или хуже. При влажности выше 90% добавляет, что это может быть туман, который дешёвые датчики считают пылью.",air_decimals:"Десятичные для качества воздуха",entity_rain_rate_hint:"В мм/ч - измеренный дождь важнее поставщика, сообщающего ясно",cloud_cover_oktas:"Октанты вместо процентов",cloud_overrides_icon:"Измерение исправляет значок",cloud_overrides_icon_hint:"Только при явном противоречии — ясно при плотной облачности или наоборот",entity_warning_hint:"Бинарный сенсор MeteoAlarm (или совместимый) — строка появляется только при активном предупреждении",warning_show_expiry:"Показывать срок действия",slots_section:"Слоты",daily_forecast_section:"Прогноз",wind_bearing_icon:"Стрелка направления ветра",slot_tap_more_info:"Нажатие на значение открывает историю",moon_icon_only:"Фаза луны: только значок",local_forecast:"Локальный прогноз",sections_heading:"Разделы карточки",topics_heading:"Настройки по темам",topic_appearance:"Внешний вид",topic_warnings:"Предупреждения",topic_sky:"Небо и дождь по датчикам",topic_local_forecast:"Локальный прогноз",topic_card:"Карточка и язык",hint_warnings:"Опасная погода и молнии поблизости",hint_overview:"Погода сейчас и прогноз на сегодня",hint_extended:"Прогноз на сегодня текстом, с УФ и пожарной опасностью",hint_slots:"Показания в две колонки: ветер, давление, влажность…",hint_daily_forecast:"Ближайшие дни: погода, температура, осадки, ветер",hint_hourly_forecast:"Ближайшие часы: погода, температура, осадки, ветер",hint_charts:"Температура и осадки по дням",hint_topic_appearance:"Значки, эффекты погоды и вид чисел",hint_topic_warnings:"Источник, молнии, стиль и пожарная опасность",hint_topic_sky:"Датчики солнца и дождя, которые поправляют значок",hint_topic_local_forecast:"Собственный прогноз по барометру, ветру и небу",hint_topic_card:"Заголовок, язык и формат времени",interactions:"Взаимодействие",group_days:"Дни",group_icons:"Значки",group_effects:"Погодные эффекты",group_overview:"Обзор",group_numbers:"Числа",group_readings:"Показания",group_fire_danger:"Пожарная опасность",group_barometer:"Барометр",colour_fire_danger_slots:"Окрашивать пожарную опасность в слотах",colour_fire_danger_daily:"Окрашивать пожарную опасность в дневном прогнозе",choose_fire_danger_first:"Сначала выберите объект пожарной опасности",entity_uv_today:"УФ-прогноз (сегодня)",entity_fire_today:"Пожарная опасность (сегодня)",daily_forecast_date:"Дата рядом с днём",local_forecast_verbose:"Развёрнутый текст прогноза",forecast_altitude:"Высота станции (м)",forecast_algorithm:"Алгоритм прогноза",forecast_algorithm_hint:"Sager учитывает и небо, и поворот ветра, поэтому назовёт пасмурное утро пасмурным там, где Zambretti говорит «ясно»",entity_wind_bearing_6h:"Направление ветра шесть часов назад",entity_wind_bearing_6h_hint:"Помощник Statistics по датчику направления — Sager нужно изменение, которое панель не запоминает",forecast_altitude_hint:"Оставьте пустым, если датчик сообщает относительное давление (уровень моря)",forecast_altitude_relative:"Относительный барометр в обычный день показывает около 1013 гПа на любой высоте.",forecast_altitude_use_ha:"Взять {n} м из Home Assistant",trend_window:"Окно тренда (ч)",trend_window_hint:"Должно совпадать с временным окном помощника Derivative — по умолчанию 3",compact_slots:"Компактные подписи",sun_overrides_icon:"Значок день/ночь по солнцу",show_static_icons:"Статичные значки",time_format:"Формат времени",locale:"Язык",icon_pack:"Набор значков",effects:"Погодные эффекты",effects_off:"Выключены",effects_subtle:"Лёгкие",effects_full:"Полные",effects_area:"Где показывать эффекты",effects_area_overview:"Верхняя часть карточки",effects_area_card:"Вся карточка",effects_hint:"Облака, дождь, снег, звёзды, туман и молнии за карточкой, по значку, который выбрала карточка. Ничего не движется, если на устройстве включено уменьшение движения",warning_style:"Стиль предупреждений",warning_style_soft:"Мягкий",warning_style_classic:"Классический",opt_default:"По умолчанию",opt_locale_auto:"Автоматически (браузер)",tap_action:"Действие при нажатии",hold_action:"Действие при удержании",double_tap_action:"Двойное нажатие",icon_path:"Путь к значку",icon_path_hint:"Используйте {condition} как заполнитель — напр. /local/icons/{condition}.svg",overview_layout:"Компоновка обзора",condition_alignment:"Выравнивание текста",align_left:"Слева",align_center:"По центру",align_right:"Справа",card_title_1:"Заголовок карточки, строка 1",card_title_2:"Заголовок карточки, строка 2",entity_temperature:"Сущность текущей температуры",entity_apparent_temp:"Сущность ощущаемой температуры",entity_forecast_icon:"Сущность значка прогноза",entity_forecast_icon_1:"Сущность значка прогноза 1",entity_summary:"Сущность сводки прогноза",entity_summary_1:"Сущность сводки прогноза 1",entity_extended:"Сущность расширенного прогноза",entity_extended_1:"Сущность расширенного прогноза 1",use_attribute:"Использовать атрибут",attribute:"Атрибут",slot_l1:"Слот слева 1",slot_l2:"Слот слева 2",slot_l3:"Слот слева 3",slot_l4:"Слот слева 4",slot_l5:"Слот слева 5",slot_l6:"Слот слева 6",slot_l7:"Слот слева 7",slot_l8:"Слот слева 8",slot_r1:"Слот справа 1",slot_r2:"Слот справа 2",slot_r3:"Слот справа 3",slot_r4:"Слот справа 4",slot_r5:"Слот справа 5",slot_r6:"Слот справа 6",slot_r7:"Слот справа 7",slot_r8:"Слот справа 8",slot_opt_humidity:"Влажность сейчас",slot_opt_rainfall:"Измеренные осадки сегодня",slot_opt_rain_rate:"Интенсивность дождя сейчас",slot_opt_uv_index:"Измеренный УФ-индекс",slot_opt_pm25:"Мелкодисперсные частицы PM2.5",slot_opt_pm10:"Взвешенные частицы PM10",slot_opt_pressure:"Атмосферное давление сейчас",slot_opt_wind:"Ветер сейчас",slot_opt_wind_gust:"Порыв ветра сейчас",slot_opt_wind_kt:"Ветер сейчас в узлах",slot_opt_visibility:"Видимость сейчас",slot_opt_observed_max:"Измеренный максимум сегодня",slot_opt_observed_min:"Измеренный минимум сегодня",slot_opt_forecast_max:"Прогноз максимума на сегодня",slot_opt_forecast_min:"Прогноз минимума на сегодня",slot_opt_temp_next:"Следующая мин./макс. температура",slot_opt_temp_following:"Последующая мин./макс. температура",slot_opt_temp_maximums:"Максимум: измеренный/прогноз",slot_opt_temp_minimums:"Минимум: измеренный/прогноз",slot_opt_sun_next:"Следующий восход или закат",slot_opt_sun_following:"Последующий восход или закат",slot_opt_moon:"Фаза Луны",slot_opt_cloud_cover:"Облачность",slot_opt_pop:"Вероятность дождя",slot_opt_popforecast:"Прогноз осадков",slot_opt_possible_today:"Прогноз осадков на сегодня",slot_opt_possible_tomorrow:"Прогноз осадков на завтра",slot_opt_uv_summary:"Прогноз УФ на сегодня",slot_opt_fire_danger:"Пожарная опасность сегодня",slot_opt_custom:"Свой объект {n}",slot_opt_empty:"Пустой слот",slot_opt_remove:"Убрать слот",whats_new_title:"Новое в 2.7",whats_new_body:"Погода может двигаться за карточкой, значки могут быть фотографиями, а у качества воздуха есть свои слоты. Попробуйте первые две вещи здесь: ничего не сохранится, пока вы не нажмёте «{save}».",whats_new_tried:"У карточки теперь значки photoreal и лёгкие эффекты погоды. Нажмите «{save}», чтобы оставить их, или «Вернуть».",whats_new_save:"Сохранить",whats_new_try:"Попробовать",whats_new_undo:"Вернуть",whats_new_hide:"Больше не показывать",badge_new:"Новое",badge_new_count:"{n} новых",today_temp_decimals:"Десятичные знаки температуры сегодня",today_rain_decimals:"Десятичные знаки осадков сегодня",forecast_temp_decimals:"Десятичные знаки прогнозной температуры",pressure_decimals:"Десятичные знаки давления",wind_decimals:"Знаки после запятой (ветер)",wind_decimals_hint:"Полезно для м/с, где целые числа слишком грубы",show_separator:"Показать разделитель",show_temp_decimals:"Показать десятичные знаки температуры",entity_humidity:"Влажность",entity_pressure:"Атмосферное давление",entity_pressure_trend:"Сущность тренда давления (необязательно — derivative/trend сенсор)",entity_pop:"Вероятность дождя",entity_pos:"Возможный дождь сегодня",entity_2day_pos:"Возможный дождь завтра",entity_rainfall:"Дождь сегодня",entity_fire_danger:"Пожарная опасность",entity_uv_summary:"УФ-предупреждение",entity_sun:"Сущность солнца",entity_moon:"Сущность фазы луны",entity_visibility:"Сущность видимости",entity_wind_speed:"Сущность скорости ветра",entity_wind_bearing:"Сущность направления ветра",entity_wind_gust:"Сущность порывов ветра",entity_wind_speed_kt:"Сущность скорости ветра (уз)",entity_wind_gust_kt:"Сущность порывов ветра (уз)",entity_update_time:"Сущность времени обновления",update_time_prefix:"Префикс времени обновления",entity_observed_max:"Сущность наблюдаемого макс.",entity_observed_min:"Сущность наблюдаемого мин.",entity_forecast_max:"Сущность прогнозного макс.",entity_forecast_max_1:"Сущность прогнозного макс. 1",entity_forecast_min:"Сущность прогнозного мин.",entity_forecast_min_1:"Сущность прогнозного мин. 1",entity_temp_next:"Сущность следующей температуры",entity_temp_next_label:"Подпись следующей температуры",entity_temp_following:"Сущность последующей температуры",entity_temp_fol_label:"Подпись последующей температуры",entity_fire_danger_1:"Сущность пожарной опасности 1",entity_pop_1:"Сущность вероятности дождя 1",entity_pos_1:"Сущность возможного дождя 1",custom1_value:"Пользовательское значение 1",custom2_value:"Пользовательское значение 2",custom3_value:"Пользовательское значение 3",custom4_value:"Пользовательское значение 4",custom1_icon:"Пользовательский значок 1",custom2_icon:"Пользовательский значок 2",custom3_icon:"Пользовательский значок 3",custom4_icon:"Пользовательский значок 4",custom1_units:"Пользовательские единицы 1",custom2_units:"Пользовательские единицы 2",custom3_units:"Пользовательские единицы 3",custom4_units:"Пользовательские единицы 4",custom1_label:"Пользовательская подпись (необязательно) 1",custom2_label:"Пользовательская подпись (необязательно) 2",custom3_label:"Пользовательская подпись (необязательно) 3",custom4_label:"Пользовательская подпись (необязательно) 4",weather_entity:"Погодная сущность с прогнозами",forecast_type:"Тип прогноза",daily_forecast_layout:"Компоновка ежедневного прогноза",daily_forecast_days:"Дни ежедневного прогноза",daily_extended_days:"Дни расширенного прогноза",show_forecast_pop:"Вероятность осадков в прогнозе",show_forecast_wind:"Ветер в прогнозе",show_gust_in_wind:"Порывы в слоте ветра",include_today:"Включить сегодня в прогноз",show_temp_chart:"Показать график температуры",show_precip_chart:"Показать график осадков",precip_chart_min:"Шкала осадков, не меньше",precip_chart_min_hint:"Столбики считаются от не меньше чем этого количества, поэтому небольшой дождь — короткий столбик. Пусто: 10 мм (0,4 in). 0: от самого дождливого дня.",chart_height:"Высота графика",chart_height_hint:"Высота графика в пикселях; подписи растут вместе с ней. Пусто: 75.",forecast_tooltips:"Включить подсказки прогноза",charts_section:"Графики",opt_daily:"Ежедневно",opt_twice_daily:"Дважды в день",opt_horizontal:"Горизонтально",opt_vertical:"Вертикально",opt_complete:"Полный",opt_observations:"Наблюдения",opt_forecast:"Прогноз",opt_title_only:"Только заголовок",opt_system:"Системный",opt_12hour:"12 часов",opt_24hour:"24 часа"},card:{tab_daily:"Дневной",tab_hourly:"Почасовой",forecast_chance_of_rain:"Вероятность дождя",forecast_possible_rain:"Возможный дождь",comfort_dry:"Сухо",comfort_pleasant:"Приятно",comfort_comfortable:"Комфортно",comfort_slightly_humid:"Слегка влажно",comfort_humid:"Влажно",comfort_muggy:"Душно",comfort_heavy:"Тяжело",rain_rate:"Интенсивность",rain_rate_compact:"Инт.",uv_index:"УФ-индекс",icons_not_loaded:"Значки не загрузились ({file}). Переустановите карточку или перезагрузите страницу.",air_good:"Хорошее",air_fair:"Удовлетворительное",air_moderate:"Умеренное",air_poor:"Плохое",air_very_poor:"Очень плохое",air_extremely_poor:"Крайне плохое",air_quality:"Качество воздуха",air_fog:"возможно, туман",uv_index_compact:"УФ",cloud_cover:"Облачность",cloud_compact:"Обл.",uv_rating:"УФ",feels_like:"Ощущается как",observed_max:"Наблюдаемый макс.",observed_min:"Наблюдаемый мин.",obs_max:"Набл макс.",obs_min:"Набл мин.",forecast_max:"Макс сегодня",forecast_min:"Мин сегодня",pos_today:"Прогноз",pos_tomorrow:"Прогноз на завтра",temp_max_short:"Макс.",temp_min_short:"Мин.",temp_max_hint:"Измеренный максимум за сегодня, прогноз в скобках",temp_min_hint:"Измеренный минимум за сегодня, прогноз в скобках",fire_danger:"Огонь",gust:"Порыв",forecast_max_compact:"Макс",forecast_min_compact:"Мин",pos_tomorrow_compact:"Завтра"},moonPhases:{new_moon:"Новолуние",waxing_crescent:"Растущий серп",first_quarter:"Первая четверть",waxing_gibbous:"Растущая луна",full_moon:"Полнолуние",waning_gibbous:"Убывающая луна",last_quarter:"Последняя четверть",waning_crescent:"Убывающий серп"},windDirections:["С","ССВ","СВ","ВСВ","В","ВЮВ","ЮВ","ЮЮВ","Ю","ЮЮЗ","ЮЗ","ЗЮЗ","З","ЗСЗ","СЗ","ССЗ","С"],units:{"km/h":"км/ч",kph:"км/ч","m/s":"м/с",mm:"мм",in:"дюйм",cm:"см"}},ua:{sager:{sky_clear:"Небо ясне",sky_partly:"Хмарність мінлива",sky_cloudy:"Небо хмарне",sky_overcast:"Небо суцільно затягнуте",temp_label:"Температура:",wind_label:"Вітер:",A:"Ясно",B:"Ясно і тепліше",C:"Ясно і прохолодніше",D:"Нестійко",E:"Нестійко і тепліше",F:"Нестійко і прохолодніше",G:"Зростання хмарності, потім опади",H:"Зростання хмарності, потім опади; тепліше",J:"Зливи",K:"Зливи і тепліше",L:"Зливи і прохолодніше",M:"Опади",N:"Опади і тепліше",P:"Опади, похолодання; покращення протягом 24 годин",R:"Опади, покращення протягом 12 годин",S:"Опади, покращення протягом 12 годин; прохолодніше",T:"Опади, покращення протягом 6 годин",U:"Опади, покращення протягом 6 годин; прохолодніше",W:"Опади, потім ясно протягом 6 годин; прохолодніше",X:"Нестійко, потім ясно",Y:"Нестійко, потім ясно протягом 6 годин; прохолодніше",wind_D:"Слабшає",wind_N:"Ймовірно посилюється",wind_S:"Сильний, можливий шторм",wind_U:"Без істотних змін",temp_warmer:"Тепліше",temp_cooler:"Прохолодніше",temp_steady:"Без змін"},warning:{type_1:"Сильний вітер",type_2:"Сніг та ожеледь",type_3:"Грози",type_4:"Туман",type_5:"Високі температури",type_6:"Низькі температури",type_7:"Прибережне явище",type_8:"Лісова пожежа",type_9:"Лавини",type_10:"Дощ",type_11:"Повінь",type_12:"Повінь",type_13:"Дощ і повінь",type_14:"Небезпека на морі",type_15:"Посуха",level_2:"Жовтий рівень",level_3:"Помаранчевий рівень",level_4:"Червоний рівень",until:"до",join:" + ",lower_after_level:"no"},zambrettiLong:{a:"Погода залишиться стійкою та ясною.",b:"Очікується гарна погода.",c:"Очікується прояснення та покращення погоди.",d:"Спочатку ясно, але поступово дедалі нестійкіше.",e:"Переважно ясно з імовірністю короткочасних злив.",f:"Досить ясна погода з тенденцією до покращення.",g:"Досить ясно, спочатку можливі зливи.",h:"Досить ясно, згодом очікуються зливи.",i:"Спочатку зливи, потім погода покращиться.",j:"Мінлива погода з тенденцією до покращення.",k:"Досить ясно, але зливи ймовірні.",l:"Нестійка погода, згодом прояснення.",m:"Нестійка погода, яка, ймовірно, покращиться.",n:"Зливи, що чергуються з проясненнями.",o:"Зливи, погода поступово погіршується.",p:"Мінлива погода, місцями дощ.",q:"Нестійка погода з короткими проясненнями.",r:"Нестійка погода, згодом очікується дощ.",s:"Нестійка погода з часом дощем.",t:"Переважно дуже нестійка погода.",u:"Часом дощ, умови погіршуються.",v:"Періодами дощ, погода залишається дуже нестійкою.",w:"Часті дощі протягом усього періоду.",x:"Дощова та дуже нестійка погода.",y:"Штормова погода з можливістю покращення.",z:"Штормова погода з сильними дощами.",rising:"Тиск зростає.",steady:"Тиск стабільний.",falling:"Тиск падає."},zambretti:{a:"Стійка ясна погода",b:"Гарна погода",c:"Прояснення",d:"Ясно, з тенденцією до погіршення",e:"Ясно, можливі зливи",f:"Досить ясно, покращення",g:"Досить ясно, спочатку можливі зливи",h:"Досить ясно, згодом зливи",i:"Спочатку зливи, покращення",j:"Мінливо, покращення",k:"Досить ясно, ймовірні зливи",l:"Нестійко, згодом прояснення",m:"Нестійко, ймовірне покращення",n:"Зливи з проясненнями",o:"Зливи, погіршення",p:"Мінливо, місцями дощ",q:"Нестійко, короткі прояснення",r:"Нестійко, згодом дощ",s:"Нестійко, часом дощ",t:"Переважно дуже нестійко",u:"Часом дощ, погіршення",v:"Періодами дощ, дуже нестійко",w:"Часті дощі",x:"Дощ, дуже нестійко",y:"Штормова погода, можливе покращення",z:"Штормова погода, сильний дощ"},editor:{overview_section:"Огляд",extended_section:"Розширений",extended_separator:"Кожне джерело з нового рядка",extended_separator_hint:"Інакше кілька джерел зливаються в один абзац",warnings_section:"Попередження",entity_hourly:"Погодинна сутність погоди",hourly_wind:"Показувати вітер",hourly_wind_hint:"Швидкість під кожною годиною",hourly_precipitation_hint:"Лише під годинами, де вони очікуються",hourly_precipitation:"Показувати опади",hourly_pop:"Показувати ймовірність дощу",hourly_pop_hint:"Відсоток під годинами, коли можливий дощ",all_entities:"Показувати всі сутності в списках",all_entities_hint:"Списки пропонують лише те, що поле вміє читати (датчик температури для температури). Увімкніть, щоб бачити все.",hourly_shade_night_hint:"Обчислюється за положенням сонця, не читається з сенсора",hourly_shade_night:"Затемнювати нічні години",hourly_forecast_step_hint:"Кожна n-та година — 3 перетворює 24 години на вісім стовпців",hourly_group:"Об'єднувати години в кроці",hourly_group_hint:"Опади підсумовуються, перемагають найсильніший вітер і найгірша погода. Вимкнено: береться кожна n-та година",hourly_forecast_step:"Крок (години)",hourly_heading:"Погодинний прогноз",entity_hourly_hint:"Сутність погоди з підтримкою погодинного прогнозу — часто інший постачальник, ніж для днів",hourly_switch_hint:"Якщо денний прогноз теж увімкнено, з'являються вкладки для вибору; якщо вимкнено — показуються лише години.",hourly_forecast_hours:"Показувати годин",hourly_forecast_hours_hint:"Від 1 до 48",entity_warning:"Сутність попереджень",entity_lightning_distance:"Відстань до блискавки",entity_lightning_azimuth:"Напрямок на блискавку",lightning_max_distance:"Попереджати до ({unit})",lightning_max_distance_hint:"Дальші грози ігноруються. За замовчуванням {default}.",entity_lightning_hint:"Детектор додає власний рядок, коли гроза поруч, з кольором за відстанню: червоний до 15 км, помаранчевий до 30. Залиште порожнім, щоб ігнорувати блискавки.",entity_solar_radiation:"Сонячна радіація",cloud_min_elevation_am:"Мін. висота сонця, вранці",cloud_min_elevation_pm:"Мін. висота сонця, ввечері",cloud_min_elevation_hint:"Нижче цих значень небо не вимірюється — підніміть бік, з якого будівля чи дерево затінює датчик. За замовчуванням 10°.",entity_solar_radiation_hint:"Піранометр у Вт/м² — удень хмарність обчислюється з нього",entity_cloud_cover:"Хмарність (вночі)",entity_rain_rate:"Інтенсивність дощу",entity_dew_point:"Сутність точки роси",show_comfort:"Показувати відчуття",show_comfort_hint:"Слово під відчутною температурою, за точкою роси: сухо, комфортно, задушливо",entity_uv_index:"Сутність УФ-індексу",entity_pm25:"Датчик PM2.5 (µg/m³)",entity_pm10:"Датчик PM10 (µg/m³)",air_warning:"Попереджати про погане повітря",air_warning_hint:"Рядок, коли PM2.5 або PM10 за європейським індексом якості повітря погане або гірше. При вологості понад 90% додає, що це може бути туман, який дешеві датчики рахують пилом.",air_decimals:"Десяткові для якості повітря",entity_rain_rate_hint:"У мм/год - виміряний дощ важливіший за постачальника, що повідомляє ясно",cloud_cover_oktas:"Октанти замість відсотків",cloud_overrides_icon:"Вимірювання виправляє значок",cloud_overrides_icon_hint:"Лише за явної суперечності — ясно за щільної хмарності чи навпаки",entity_warning_hint:"Бінарний сенсор MeteoAlarm (або сумісний) — рядок з'являється лише за активного попередження",warning_show_expiry:"Показувати термін дії",slots_section:"Слоти",daily_forecast_section:"Прогноз",wind_bearing_icon:"Стрілка напряму вітру",slot_tap_more_info:"Натискання на значення відкриває історію",moon_icon_only:"Фаза місяця: лише значок",local_forecast:"Локальний прогноз",sections_heading:"Розділи картки",topics_heading:"Налаштування за темами",topic_appearance:"Зовнішній вигляд",topic_warnings:"Попередження",topic_sky:"Небо й дощ із датчиків",topic_local_forecast:"Локальний прогноз",topic_card:"Картка і мова",hint_warnings:"Небезпечна погода і блискавки поблизу",hint_overview:"Погода зараз і прогноз на сьогодні",hint_extended:"Прогноз на сьогодні текстом, з УФ і пожежною небезпекою",hint_slots:"Показники у дві колонки: вітер, тиск, вологість…",hint_daily_forecast:"Найближчі дні: погода, температура, опади, вітер",hint_hourly_forecast:"Найближчі години: погода, температура, опади, вітер",hint_charts:"Температура і опади за днями",hint_topic_appearance:"Значки, ефекти погоди і вигляд чисел",hint_topic_warnings:"Джерело, блискавки, стиль і пожежна небезпека",hint_topic_sky:"Датчики сонця і дощу, що виправляють значок",hint_topic_local_forecast:"Власний прогноз за барометром, вітром і небом",hint_topic_card:"Заголовок, мова і формат часу",interactions:"Взаємодія",group_days:"Дні",group_icons:"Значки",group_effects:"Погодні ефекти",group_overview:"Огляд",group_numbers:"Числа",group_readings:"Показники",group_fire_danger:"Пожежна небезпека",group_barometer:"Барометр",colour_fire_danger_slots:"Розфарбовувати пожежну небезпеку в слотах",colour_fire_danger_daily:"Розфарбовувати пожежну небезпеку в денному прогнозі",choose_fire_danger_first:"Спершу виберіть об’єкт пожежної небезпеки",entity_uv_today:"УФ-прогноз (сьогодні)",entity_fire_today:"Пожежна небезпека (сьогодні)",daily_forecast_date:"Дата поруч із днем",local_forecast_verbose:"Розгорнутий текст прогнозу",forecast_altitude:"Висота станції (м)",forecast_algorithm:"Алгоритм прогнозу",forecast_algorithm_hint:"Sager враховує і небо, і поворот вітру, тож назве похмурий ранок похмурим там, де Zambretti каже «ясно»",entity_wind_bearing_6h:"Напрямок вітру шість годин тому",entity_wind_bearing_6h_hint:"Помічник Statistics над сенсором напрямку — Sager потрібна зміна, якої панель не пам'ятає",forecast_altitude_hint:"Залиште порожнім, якщо датчик повідомляє відносний тиск (рівень моря)",forecast_altitude_relative:"Відносний барометр у звичайний день показує близько 1013 гПа на будь-якій висоті.",forecast_altitude_use_ha:"Взяти {n} м з Home Assistant",trend_window:"Вікно тренду (год)",trend_window_hint:"Має збігатися з часовим вікном помічника Derivative — типово 3",compact_slots:"Компактні підписи",sun_overrides_icon:"Значок день/ніч за сонцем",show_static_icons:"Статичні значки",time_format:"Формат часу",locale:"Мова",icon_pack:"Набір значків",effects:"Погодні ефекти",effects_off:"Вимкнено",effects_subtle:"Легкі",effects_full:"Повні",effects_area:"Де показувати ефекти",effects_area_overview:"Верхня частина картки",effects_area_card:"Уся картка",effects_hint:"Хмари, дощ, сніг, зорі, туман і блискавки за карткою, за значком, який вибрала картка. Нічого не рухається, якщо на пристрої ввімкнено зменшення руху",warning_style:"Стиль попереджень",warning_style_soft:"М'який",warning_style_classic:"Класичний",opt_default:"За замовчуванням",opt_locale_auto:"Автоматично (браузер)",tap_action:"Дія при дотику",hold_action:"Дія при утриманні",double_tap_action:"Подвійний дотик",icon_path:"Шлях до значка",icon_path_hint:"Використовуйте {condition} як заповнювач — напр. /local/icons/{condition}.svg",overview_layout:"Компонування огляду",condition_alignment:"Вирівнювання тексту",align_left:"Ліворуч",align_center:"По центру",align_right:"Праворуч",card_title_1:"Заголовок картки, рядок 1",card_title_2:"Заголовок картки, рядок 2",entity_temperature:"Сутність поточної температури",entity_apparent_temp:"Сутність відчутної температури",entity_forecast_icon:"Сутність значка прогнозу",entity_forecast_icon_1:"Сутність значка прогнозу 1",entity_summary:"Сутність зведення прогнозу",entity_summary_1:"Сутність зведення прогнозу 1",entity_extended:"Сутність розширеного прогнозу",entity_extended_1:"Сутність розширеного прогнозу 1",use_attribute:"Використовувати атрибут",attribute:"Атрибут",slot_l1:"Слот ліворуч 1",slot_l2:"Слот ліворуч 2",slot_l3:"Слот ліворуч 3",slot_l4:"Слот ліворуч 4",slot_l5:"Слот ліворуч 5",slot_l6:"Слот ліворуч 6",slot_l7:"Слот ліворуч 7",slot_l8:"Слот ліворуч 8",slot_r1:"Слот праворуч 1",slot_r2:"Слот праворуч 2",slot_r3:"Слот праворуч 3",slot_r4:"Слот праворуч 4",slot_r5:"Слот праворуч 5",slot_r6:"Слот праворуч 6",slot_r7:"Слот праворуч 7",slot_r8:"Слот праворуч 8",slot_opt_humidity:"Вологість зараз",slot_opt_rainfall:"Виміряні опади сьогодні",slot_opt_rain_rate:"Інтенсивність дощу зараз",slot_opt_uv_index:"Виміряний УФ-індекс",slot_opt_pm25:"Дрібнодисперсні частинки PM2.5",slot_opt_pm10:"Частинки PM10",slot_opt_pressure:"Атмосферний тиск зараз",slot_opt_wind:"Вітер зараз",slot_opt_wind_gust:"Порив вітру зараз",slot_opt_wind_kt:"Вітер зараз у вузлах",slot_opt_visibility:"Видимість зараз",slot_opt_observed_max:"Виміряний максимум сьогодні",slot_opt_observed_min:"Виміряний мінімум сьогодні",slot_opt_forecast_max:"Прогноз максимуму на сьогодні",slot_opt_forecast_min:"Прогноз мінімуму на сьогодні",slot_opt_temp_next:"Наступна мін./макс. температура",slot_opt_temp_following:"Подальша мін./макс. температура",slot_opt_temp_maximums:"Максимум: виміряний/прогноз",slot_opt_temp_minimums:"Мінімум: виміряний/прогноз",slot_opt_sun_next:"Наступний схід або захід сонця",slot_opt_sun_following:"Подальший схід або захід сонця",slot_opt_moon:"Фаза Місяця",slot_opt_cloud_cover:"Хмарність",slot_opt_pop:"Ймовірність дощу",slot_opt_popforecast:"Прогноз опадів",slot_opt_possible_today:"Прогноз опадів на сьогодні",slot_opt_possible_tomorrow:"Прогноз опадів на завтра",slot_opt_uv_summary:"Прогноз УФ на сьогодні",slot_opt_fire_danger:"Пожежна небезпека сьогодні",slot_opt_custom:"Власний об'єкт {n}",slot_opt_empty:"Порожній слот",slot_opt_remove:"Прибрати слот",whats_new_title:"Нове в 2.7",whats_new_body:"Погода може рухатися за карткою, значки можуть бути фотографіями, а якість повітря має власні слоти. Спробуйте перші дві речі тут: нічого не збережеться, доки ви не натиснете «{save}».",whats_new_tried:"Картка тепер має значки photoreal і легкі ефекти погоди. Натисніть «{save}», щоб залишити їх, або «Повернути».",whats_new_save:"Зберегти",whats_new_try:"Спробувати",whats_new_undo:"Повернути",whats_new_hide:"Більше не показувати",badge_new:"Нове",badge_new_count:"{n} нових",today_temp_decimals:"Десяткові знаки температури сьогодні",today_rain_decimals:"Десяткові знаки опадів сьогодні",forecast_temp_decimals:"Десяткові знаки прогнозної температури",pressure_decimals:"Десяткові знаки тиску",wind_decimals:"Знаки після коми (вітер)",wind_decimals_hint:"Корисно для м/с, де цілі числа надто грубі",show_separator:"Показати роздільник",show_temp_decimals:"Показати десяткові знаки температури",entity_humidity:"Вологість",entity_pressure:"Атмосферний тиск",entity_pressure_trend:"Сутність тренду тиску (необов’язково — derivative/trend сенсор)",entity_pop:"Ймовірність дощу",entity_pos:"Можливий дощ сьогодні",entity_2day_pos:"Можливий дощ завтра",entity_rainfall:"Дощ сьогодні",entity_fire_danger:"Пожежна небезпека",entity_uv_summary:"УФ-попередження",entity_sun:"Сутність сонця",entity_moon:"Сутність фази місяця",entity_visibility:"Сутність видимості",entity_wind_speed:"Сутність швидкості вітру",entity_wind_bearing:"Сутність напряму вітру",entity_wind_gust:"Сутність поривів вітру",entity_wind_speed_kt:"Сутність швидкості вітру (вуз)",entity_wind_gust_kt:"Сутність поривів вітру (вуз)",entity_update_time:"Сутність часу оновлення",update_time_prefix:"Префікс часу оновлення",entity_observed_max:"Сутність спостережуваного макс.",entity_observed_min:"Сутність спостережуваного мін.",entity_forecast_max:"Сутність прогнозного макс.",entity_forecast_max_1:"Сутність прогнозного макс. 1",entity_forecast_min:"Сутність прогнозного мін.",entity_forecast_min_1:"Сутність прогнозного мін. 1",entity_temp_next:"Сутність наступної температури",entity_temp_next_label:"Підпис наступної температури",entity_temp_following:"Сутність подальшої температури",entity_temp_fol_label:"Підпис подальшої температури",entity_fire_danger_1:"Сутність пожежної небезпеки 1",entity_pop_1:"Сутність ймовірності дощу 1",entity_pos_1:"Сутність можливого дощу 1",custom1_value:"Власне значення 1",custom2_value:"Власне значення 2",custom3_value:"Власне значення 3",custom4_value:"Власне значення 4",custom1_icon:"Власний значок 1",custom2_icon:"Власний значок 2",custom3_icon:"Власний значок 3",custom4_icon:"Власний значок 4",custom1_units:"Власні одиниці 1",custom2_units:"Власні одиниці 2",custom3_units:"Власні одиниці 3",custom4_units:"Власні одиниці 4",custom1_label:"Власний підпис (необов’язково) 1",custom2_label:"Власний підпис (необов’язково) 2",custom3_label:"Власний підпис (необов’язково) 3",custom4_label:"Власний підпис (необов’язково) 4",weather_entity:"Погодна сутність з прогнозами",forecast_type:"Тип прогнозу",daily_forecast_layout:"Компонування щоденного прогнозу",daily_forecast_days:"Дні щоденного прогнозу",daily_extended_days:"Дні розширеного прогнозу",show_forecast_pop:"Ймовірність опадів у прогнозі",show_forecast_wind:"Вітер у прогнозі",show_gust_in_wind:"Пориви у слоті вітру",include_today:"Включити сьогодні у прогноз",show_temp_chart:"Показати графік температури",show_precip_chart:"Показати графік опадів",precip_chart_min:"Шкала опадів, щонайменше",precip_chart_min_hint:"Стовпчики рахуються від щонайменше такої кількості, тож невеликий дощ — короткий стовпчик. Порожньо: 10 мм (0,4 in). 0: від найдощовитішого дня.",chart_height:"Висота графіка",chart_height_hint:"Висота графіка в пікселях; підписи ростуть разом із нею. Порожньо: 75.",forecast_tooltips:"Увімкнути підказки прогнозу",charts_section:"Графіки",opt_daily:"Щодня",opt_twice_daily:"Двічі на день",opt_horizontal:"Горизонтально",opt_vertical:"Вертикально",opt_complete:"Повний",opt_observations:"Спостереження",opt_forecast:"Прогноз",opt_title_only:"Лише заголовок",opt_system:"Системний",opt_12hour:"12 годин",opt_24hour:"24 години"},card:{tab_daily:"Денний",tab_hourly:"Погодинний",forecast_chance_of_rain:"Ймовірність дощу",forecast_possible_rain:"Можливий дощ",comfort_dry:"Сухо",comfort_pleasant:"Приємно",comfort_comfortable:"Комфортно",comfort_slightly_humid:"Злегка волого",comfort_humid:"Волого",comfort_muggy:"Задушливо",comfort_heavy:"Важко",rain_rate:"Інтенсивність",rain_rate_compact:"Інт.",uv_index:"УФ-індекс",icons_not_loaded:"Значки не завантажилися ({file}). Перевстановіть картку або перезавантажте сторінку.",air_good:"Добра",air_fair:"Задовільна",air_moderate:"Помірна",air_poor:"Погана",air_very_poor:"Дуже погана",air_extremely_poor:"Надзвичайно погана",air_quality:"Якість повітря",air_fog:"можливо, туман",uv_index_compact:"УФ",cloud_cover:"Хмарність",cloud_compact:"Хмар.",uv_rating:"УФ",feels_like:"Відчувається як",observed_max:"Спостережуваний макс.",observed_min:"Спостережуваний мін.",obs_max:"Спост макс.",obs_min:"Спост мін.",forecast_max:"Макс сьогодні",forecast_min:"Мін сьогодні",pos_today:"Прогноз",pos_tomorrow:"Прогноз на завтра",temp_max_short:"Макс.",temp_min_short:"Мін.",temp_max_hint:"Виміряний максимум за сьогодні, прогноз у дужках",temp_min_hint:"Виміряний мінімум за сьогодні, прогноз у дужках",fire_danger:"Вогонь",gust:"Порив",forecast_max_compact:"Макс",forecast_min_compact:"Мін",pos_tomorrow_compact:"Завтра"},moonPhases:{new_moon:"Новий місяць",waxing_crescent:"Молодий місяць",first_quarter:"Перша чверть",waxing_gibbous:"Зростаючий місяць",full_moon:"Повний місяць",waning_gibbous:"Спадаючий місяць",last_quarter:"Остання чверть",waning_crescent:"Старий місяць"},windDirections:[],units:{"km/h":"км/год",kph:"км/год","m/s":"м/с",mm:"мм",in:"дюйм",cm:"см"}},cs:{sager:{sky_clear:"Obloha je jasná",sky_partly:"Oblačnost je proměnlivá",sky_cloudy:"Obloha je oblačná",sky_overcast:"Obloha je zatažená",temp_label:"Teplota:",wind_label:"Vítr:",A:"Pěkně",B:"Pěkně a tepleji",C:"Pěkně a chladněji",D:"Proměnlivo",E:"Proměnlivo a tepleji",F:"Proměnlivo a chladněji",G:"Přibývání oblačnosti, poté srážky",H:"Přibývání oblačnosti, poté srážky; tepleji",J:"Přeháňky",K:"Přeháňky a tepleji",L:"Přeháňky a chladněji",M:"Srážky",N:"Srážky a tepleji",P:"Srážky, ochlazení; zlepšení do 24 hodin",R:"Srážky, zlepšení do 12 hodin",S:"Srážky, zlepšení do 12 hodin; chladněji",T:"Srážky, zlepšení do 6 hodin",U:"Srážky, zlepšení do 6 hodin; chladněji",W:"Srážky, poté pěkně do 6 hodin; chladněji",X:"Proměnlivo, poté pěkně",Y:"Proměnlivo, poté pěkně do 6 hodin; chladněji",wind_D:"Slábnoucí",wind_N:"Pravděpodobně sílící",wind_S:"Silný, možné vichřice",wind_U:"Malá změna",temp_warmer:"Tepleji",temp_cooler:"Chladněji",temp_steady:"Malá změna"},warning:{type_1:"Silný vítr",type_2:"Sníh a led",type_3:"Bouřky",type_4:"Mlha",type_5:"Vysoké teploty",type_6:"Nízké teploty",type_7:"Pobřežní jev",type_8:"Lesní požár",type_9:"Laviny",type_10:"Déšť",type_11:"Povodeň",type_12:"Povodeň",type_13:"Déšť a povodně",type_14:"Nebezpečí na moři",type_15:"Sucho",level_2:"Žlutá výstraha",level_3:"Oranžová výstraha",level_4:"Červená výstraha",until:"do",join:" + ",lower_after_level:"no"},zambrettiLong:{a:"Počasí zůstane ustálené a pěkné.",b:"Očekává se pěkné počasí.",c:"Počasí se vyjasní a bude pěkné.",d:"Zpočátku pěkné, postupně méně ustálené.",e:"Většinou pěkné, s možností přeháněk.",f:"Poměrně pěkné počasí se sklonem ke zlepšení.",g:"Poměrně pěkné, možné přeháňky zpočátku.",h:"Poměrně pěkné, později se očekávají přeháňky.",i:"Zpočátku přeháňky, poté se počasí zlepší.",j:"Proměnlivé počasí se sklonem ke zlepšení.",k:"Poměrně pěkné, přeháňky pravděpodobné.",l:"Dosti nestálé počasí, později se vyjasní.",m:"Nestálé počasí, které se pravděpodobně zlepší.",n:"Přeháňky střídající se s jasnými intervaly.",o:"Přeháňky, počasí se postupně zhorší.",p:"Proměnlivé počasí, místy déšť.",q:"Nestálé počasí s krátkými pěknými intervaly.",r:"Nestálé počasí, později déšť.",s:"Nestálé počasí, občasný déšť.",t:"Většinou velmi nestálé počasí.",u:"Občasný déšť se zhoršujícími se podmínkami.",v:"Občasný déšť, počasí zůstává velmi nestálé.",w:"Časté dešťové přeháňky po celý den.",x:"Deštivé a velmi nestálé počasí.",y:"Bouřlivé počasí s možností zlepšení.",z:"Bouřlivé počasí s vydatným deštěm.",rising:"Tlak stoupá.",steady:"Tlak je stálý.",falling:"Tlak klesá."},zambretti:{a:"Ustálené pěkné",b:"Pěkné počasí",c:"Zlepšující se počasí",d:"Pěkné, postupně méně ustálené",e:"Pěkné, možné přeháňky",f:"Poměrně pěkné, zlepšující se",g:"Poměrně pěkné, možné přeháňky zpočátku",h:"Poměrně pěkné, později přeháňky",i:"Přeháňky zpočátku, zlepšení",j:"Proměnlivé, zlepšující se",k:"Poměrně pěkné, přeháňky pravděpodobné",l:"Dosti nestálé, později vyjasnění",m:"Nestálé, pravděpodobně zlepšení",n:"Přeháňky, jasné intervaly",o:"Přeháňky, méně ustálené",p:"Proměnlivé, místy déšť",q:"Nestálé, krátké pěkné intervaly",r:"Nestálé, později déšť",s:"Nestálé, občasný déšť",t:"Většinou velmi nestálé",u:"Občasný déšť, zhoršení",v:"Občasný déšť, velmi nestálé",w:"Časté dešťové intervaly",x:"Déšť, velmi nestálé",y:"Bouřlivé, může se zlepšit",z:"Bouřlivé, hodně deště"},editor:{overview_section:"Přehled",extended_section:"Rozšířená",extended_separator:"Každý zdroj na vlastním řádku",extended_separator_hint:"Jinak se více zdrojů slije do jednoho odstavce",warnings_section:"Výstrahy",entity_hourly:"Hodinová entita počasí",hourly_wind:"Zobrazit vítr",hourly_wind_hint:"Rychlost pod každou hodinou",hourly_precipitation_hint:"Jen pod hodinami, kde se očekávají",hourly_precipitation:"Zobrazit srážky",hourly_pop:"Zobrazit pravděpodobnost deště",hourly_pop_hint:"Procento pod hodinami, kdy je déšť možný",all_entities:"Nabízet všechny entity v seznamech",all_entities_hint:"Seznamy nabízejí jen to, co pole umí číst (u teploty čidlo teploty). Zapněte pro zobrazení všeho.",hourly_shade_night_hint:"Vypočteno z polohy slunce, nečte se ze senzoru",hourly_shade_night:"Ztmavit noční hodiny",hourly_forecast_step_hint:"Každá n-tá hodina — 3 promění 24 hodin v osm sloupců",hourly_group:"Sloučit hodiny v kroku",hourly_group_hint:"Srážky se sečtou, vyhrává nejsilnější vítr a nejhorší počasí. Vypnuto: bere se každá n-tá hodina",hourly_forecast_step:"Krok (hodiny)",hourly_heading:"Hodinová předpověď",entity_hourly_hint:"Entita počasí s podporou hodinové předpovědi — často jiný poskytovatel než pro dny",hourly_switch_hint:"Je-li zapnutá i denní předpověď, objeví se záložky pro volbu; je-li vypnutá, zobrazí se jen hodiny.",hourly_forecast_hours:"Zobrazit hodin",hourly_forecast_hours_hint:"1 až 48",entity_warning:"Entita výstrah",entity_lightning_distance:"Vzdálenost blesku",entity_lightning_azimuth:"Směr blesku",lightning_max_distance:"Varovat do ({unit})",lightning_max_distance_hint:"Vzdálenější bouřky se ignorují. Výchozí {default}.",entity_lightning_hint:"Detektor přidá vlastní řádek, když je bouřka blízko, obarvený podle vzdálenosti: červená do 15 km, oranžová do 30. Ponechte prázdné pro ignorování blesků.",entity_solar_radiation:"Sluneční záření",cloud_min_elevation_am:"Min. výška slunce, ráno",cloud_min_elevation_pm:"Min. výška slunce, večer",cloud_min_elevation_hint:"Pod těmito hodnotami se obloha neměří — zvyšte stranu, kde budova nebo strom stíní senzor. Výchozí 10°.",entity_solar_radiation_hint:"Pyranometr ve W/m² — přes den se z něj počítá oblačnost",entity_cloud_cover:"Oblačnost (v noci)",entity_rain_rate:"Intenzita deště",entity_dew_point:"Entita rosného bodu",show_comfort:"Zobrazit pocit",show_comfort_hint:"Slovo pod pocitovou teplotou, z rosného bodu: sucho, pohodlně, dusno",entity_uv_index:"Entita UV indexu",entity_pm25:"Čidlo PM2.5 (µg/m³)",entity_pm10:"Čidlo PM10 (µg/m³)",air_warning:"Upozornit při špatném ovzduší",air_warning_hint:"Řádek, když je PM2.5 nebo PM10 podle evropského indexu kvality ovzduší špatné nebo horší. Při vlhkosti nad 90 % dodá, že to může být mlha, kterou levná čidla počítají jako prach.",air_decimals:"Desetinná místa pro kvalitu ovzduší",entity_rain_rate_hint:"V mm/h - naměřený déšť má přednost před poskytovatelem hlásícím jasno",cloud_cover_oktas:"Okty místo procent",cloud_overrides_icon:"Měření opravuje ikonu",cloud_overrides_icon_hint:"Jen při zjevném rozporu — jasno hlášeno při husté oblačnosti",entity_warning_hint:"Binární senzor MeteoAlarm (nebo kompatibilní) — řádek se zobrazí jen při aktivní výstraze",warning_show_expiry:"Zobrazit platnost",slots_section:"Sloty",daily_forecast_section:"Předpověď",wind_bearing_icon:"Ikona směru větru",slot_tap_more_info:"Klepnutí na hodnotu otevře historii",moon_icon_only:"Fáze měsíce: pouze ikona",local_forecast:"Místní předpověď",sections_heading:"Části karty",topics_heading:"Nastavení podle témat",topic_appearance:"Vzhled",topic_warnings:"Varování",topic_sky:"Obloha a déšť ze senzorů",topic_local_forecast:"Místní předpověď",topic_card:"Karta a jazyk",hint_warnings:"Nebezpečné počasí a blesky poblíž",hint_overview:"Počasí teď a předpověď na dnešek",hint_extended:"Předpověď na dnešek jako text, s UV a nebezpečím požárů",hint_slots:"Hodnoty ve dvou sloupcích: vítr, tlak, vlhkost…",hint_daily_forecast:"Příští dny: počasí, teploty, srážky, vítr",hint_hourly_forecast:"Příští hodiny: počasí, teplota, srážky, vítr",hint_charts:"Teplota a srážky po dnech",hint_topic_appearance:"Ikony, efekty počasí a zobrazení čísel",hint_topic_warnings:"Zdroj, blesky, styl a nebezpečí požárů",hint_topic_sky:"Čidla slunce a deště, která opravují ikonu",hint_topic_local_forecast:"Vlastní předpověď z barometru, větru a oblohy",hint_topic_card:"Název, jazyk a formát času",interactions:"Interakce",group_days:"Dny",group_icons:"Ikony",group_effects:"Efekty počasí",group_overview:"Přehled",group_numbers:"Čísla",group_readings:"Údaje",group_fire_danger:"Nebezpečí požáru",group_barometer:"Barometr",colour_fire_danger_slots:"Obarvit nebezpečí požáru ve slotech",colour_fire_danger_daily:"Obarvit nebezpečí požáru v denní předpovědi",choose_fire_danger_first:"Nejprve vyberte entitu nebezpečí požáru",entity_uv_today:"UV předpověď (dnes)",entity_fire_today:"Nebezpečí požáru (dnes)",daily_forecast_date:"Zobrazit datum vedle dne",local_forecast_verbose:"Podrobný text předpovědi",forecast_altitude:"Nadmořská výška stanice (m)",forecast_algorithm:"Algoritmus předpovědi",forecast_algorithm_hint:"Sager zohledňuje i oblohu a stáčení větru, takže zataženém ráno označí za oblačné tam, kde Zambretti říká pěkně",entity_wind_bearing_6h:"Směr větru před šesti hodinami",entity_wind_bearing_6h_hint:"Pomocník Statistics nad senzorem směru — Sager potřebuje změnu, kterou nástěnka nepamatuje",forecast_altitude_hint:"Nechte prázdné, pokud senzor hlásí relativní tlak (k hladině moře)",forecast_altitude_relative:"Relativní barometr ukazuje v běžný den asi 1013 hPa, v jakékoli výšce.",forecast_altitude_use_ha:"Použít {n} m z Home Assistant",trend_window:"Okno trendu (h)",trend_window_hint:"Musí odpovídat časovému oknu pomocníka Derivative — výchozí 3",compact_slots:"Kompaktní popisky slotů",sun_overrides_icon:"Ikona den/noc podle slunce",show_static_icons:"Zobrazit statické ikony",time_format:"Formát času",locale:"Jazyk",icon_pack:"Balíček ikon",effects:"Efekty počasí",effects_off:"Vypnuto",effects_subtle:"Jemné",effects_full:"Plné",effects_area:"Kde se efekty zobrazují",effects_area_overview:"Horní část karty",effects_area_card:"Celá karta",effects_hint:"Mraky, déšť, sníh, hvězdy, mlha a blesky za kartou, podle ikony, kterou karta zvolila. Pokud je zařízení nastaveno na omezený pohyb, nic se nehýbe",warning_style:"Styl varování",warning_style_soft:"Jemný",warning_style_classic:"Klasický",opt_default:"Výchozí",opt_locale_auto:"Auto (prohlížeč)",tap_action:"Akce při kliknutí",hold_action:"Akce při podržení",double_tap_action:"Akce při dvojitém kliknutí",icon_path:"Cesta k ikonám",icon_path_hint:"Použijte {condition} jako zástupný symbol — např. /local/icons/{condition}.svg",overview_layout:"Rozvržení přehledu",condition_alignment:"Zarovnání textu",align_left:"Vlevo",align_center:"Na střed",align_right:"Vpravo",card_title_1:"Název karty — řádek 1",card_title_2:"Název karty — řádek 2",entity_temperature:"Aktuální teplota",entity_apparent_temp:"Zdánlivá teplota",entity_forecast_icon:"Ikona předpovědi",entity_forecast_icon_1:"Ikona předpovědi 1",entity_summary:"Souhrn předpovědi",entity_summary_1:"Souhrn předpovědi 1",entity_extended:"Rozšířená předpověď",entity_extended_1:"Rozšířená předpověď 1",use_attribute:"Použít atribut",attribute:"Atribut",slot_l1:"Slot vlevo 1",slot_l2:"Slot vlevo 2",slot_l3:"Slot vlevo 3",slot_l4:"Slot vlevo 4",slot_l5:"Slot vlevo 5",slot_l6:"Slot vlevo 6",slot_l7:"Slot vlevo 7",slot_l8:"Slot vlevo 8",slot_r1:"Slot vpravo 1",slot_r2:"Slot vpravo 2",slot_r3:"Slot vpravo 3",slot_r4:"Slot vpravo 4",slot_r5:"Slot vpravo 5",slot_r6:"Slot vpravo 6",slot_r7:"Slot vpravo 7",slot_r8:"Slot vpravo 8",slot_opt_humidity:"Aktuální vlhkost vzduchu",slot_opt_rainfall:"Dnešní naměřené srážky",slot_opt_rain_rate:"Jak silně teď prší",slot_opt_uv_index:"Naměřený UV index",slot_opt_pm25:"Prachové částice PM2.5",slot_opt_pm10:"Prachové částice PM10",slot_opt_pressure:"Aktuální tlak vzduchu",slot_opt_wind:"Aktuální vítr",slot_opt_wind_gust:"Aktuální nárazy větru",slot_opt_wind_kt:"Aktuální vítr v uzlech",slot_opt_visibility:"Aktuální viditelnost",slot_opt_observed_max:"Dnešní naměřené maximum",slot_opt_observed_min:"Dnešní naměřené minimum",slot_opt_forecast_max:"Dnešní předpověď maxima",slot_opt_forecast_min:"Dnešní předpověď minima",slot_opt_temp_next:"Příští min./max. teplota",slot_opt_temp_following:"Další min./max. teplota",slot_opt_temp_maximums:"Naměřené/předpovězené maximum",slot_opt_temp_minimums:"Naměřené/předpovězené minimum",slot_opt_sun_next:"Příští východ nebo západ slunce",slot_opt_sun_following:"Další východ nebo západ slunce",slot_opt_moon:"Fáze Měsíce",slot_opt_cloud_cover:"Oblačnost",slot_opt_pop:"Pravděpodobnost deště",slot_opt_popforecast:"Předpověď srážek",slot_opt_possible_today:"Dnešní předpověď srážek",slot_opt_possible_tomorrow:"Zítřejší předpověď srážek",slot_opt_uv_summary:"Dnešní předpověď UV",slot_opt_fire_danger:"Dnešní nebezpečí požáru",slot_opt_custom:"Vlastní entita {n}",slot_opt_empty:"Prázdný slot",slot_opt_remove:"Odebrat slot",whats_new_title:"Novinky ve 2.7",whats_new_body:"Počasí se může pohybovat za kartou, ikony mohou být fotografie a kvalita vzduchu má vlastní sloty. Vyzkoušejte první dvě věci tady: nic se neuloží, dokud nestisknete {save}.",whats_new_tried:"Karta teď má ikony photoreal a jemné efekty počasí. Stiskněte {save}, abyste je ponechali, nebo Vrátit.",whats_new_save:"Uložit",whats_new_try:"Vyzkoušet",whats_new_undo:"Vrátit",whats_new_hide:"Už nezobrazovat",badge_new:"Nové",badge_new_count:"{n} nové",today_temp_decimals:"Dnešní teplota — desetinná místa",today_rain_decimals:"Dnešní srážky — desetinná místa",forecast_temp_decimals:"Teplota v předpovědi — desetinná místa",pressure_decimals:"Tlak — desetinná místa",wind_decimals:"Desetinná místa větru",wind_decimals_hint:"Užitečné u m/s, kde jsou celá čísla hrubá",show_separator:"Zobrazit oddělovač",show_temp_decimals:"Zobrazit desetinná místa teploty",entity_humidity:"Vlhkost",entity_pressure:"Atmosférický tlak",entity_pressure_trend:"Trend tlaku (volitelné — senzor derivace/trendu)",entity_pop:"Pravděpodobnost srážek",entity_pos:"Možné srážky dnes",entity_2day_pos:"Možné srážky zítra",entity_rainfall:"Dnešní srážky",entity_fire_danger:"Nebezpečí požáru",entity_uv_summary:"Souhrn UV výstrahy",entity_sun:"Slunce",entity_moon:"Fáze měsíce",entity_visibility:"Viditelnost",entity_wind_speed:"Rychlost větru",entity_wind_bearing:"Směr větru",entity_wind_gust:"Nárazy větru",entity_wind_speed_kt:"Rychlost větru (kt)",entity_wind_gust_kt:"Nárazy větru (kt)",entity_update_time:"Čas aktualizace",update_time_prefix:"Předpona času aktualizace",entity_observed_max:"Pozorované maximum",entity_observed_min:"Pozorované minimum",entity_forecast_max:"Předpověď — maximum",entity_forecast_max_1:"Předpověď — maximum 1",entity_forecast_min:"Předpověď — minimum",entity_forecast_min_1:"Předpověď — minimum 1",entity_temp_next:"Teplota — další",entity_temp_next_label:"Popisek — další teplota",entity_temp_following:"Teplota — následující",entity_temp_fol_label:"Popisek — následující teplota",entity_fire_danger_1:"Nebezpečí požáru 1",entity_pop_1:"Pravděpodobnost srážek 1",entity_pos_1:"Možné srážky 1",custom1_value:"Vlastní hodnota 1",custom2_value:"Vlastní hodnota 2",custom3_value:"Vlastní hodnota 3",custom4_value:"Vlastní hodnota 4",custom1_icon:"Vlastní ikona 1",custom2_icon:"Vlastní ikona 2",custom3_icon:"Vlastní ikona 3",custom4_icon:"Vlastní ikona 4",custom1_units:"Vlastní jednotky 1",custom2_units:"Vlastní jednotky 2",custom3_units:"Vlastní jednotky 3",custom4_units:"Vlastní jednotky 4",custom1_label:"Vlastní popisek 1 (volitelné)",custom2_label:"Vlastní popisek 2 (volitelné)",custom3_label:"Vlastní popisek 3 (volitelné)",custom4_label:"Vlastní popisek 4 (volitelné)",weather_entity:"Entita počasí s předpovědí",forecast_type:"Typ předpovědi",daily_forecast_layout:"Rozvržení denní předpovědi",daily_forecast_days:"Počet dnů denní předpovědi",daily_extended_days:"Počet dnů rozšířené předpovědi",show_forecast_pop:"Zobrazit pravděpodobnost srážek v předpovědi",show_forecast_wind:"Zobrazit vítr v předpovědi",show_gust_in_wind:"Zobrazit nárazy ve slotu větru",include_today:"Zahrnout dnešek do předpovědi",show_temp_chart:"Zobrazit graf teploty",show_precip_chart:"Zobrazit graf srážek",precip_chart_min:"Stupnice srážek, alespoň",precip_chart_min_hint:"Sloupce se měří vůči alespoň tolika srážkám, takže malý déšť je krátký sloupec. Prázdné: 10 mm (0,4 in). 0: vůči nejdeštivějšímu dni.",chart_height:"Výška grafu",chart_height_hint:"Výška grafu v pixelech; popisky se zvětšují s ní. Prázdné: 75.",forecast_tooltips:"Povolit tooltipy předpovědi",charts_section:"Grafy",opt_daily:"Denní",opt_twice_daily:"Dvakrát denně",opt_horizontal:"Vodorovný",opt_vertical:"Svislý",opt_complete:"Kompletní",opt_observations:"Pozorování",opt_forecast:"Předpověď",opt_title_only:"Pouze titul",opt_system:"Systém",opt_12hour:"12 hodin",opt_24hour:"24 hodin"},card:{tab_daily:"Denní",tab_hourly:"Hodinová",forecast_chance_of_rain:"Pravděpodobnost deště",forecast_possible_rain:"Možné srážky",comfort_dry:"Sucho",comfort_pleasant:"Příjemně",comfort_comfortable:"Pohodlně",comfort_slightly_humid:"Mírně vlhko",comfort_humid:"Vlhko",comfort_muggy:"Dusno",comfort_heavy:"Těžký vzduch",rain_rate:"Intenzita deště",rain_rate_compact:"Int.",uv_index:"UV index",icons_not_loaded:"Ikony se nenačetly ({file}). Přeinstalujte kartu nebo znovu načtěte stránku.",air_good:"Dobrá",air_fair:"Přijatelná",air_moderate:"Mírně znečištěná",air_poor:"Špatná",air_very_poor:"Velmi špatná",air_extremely_poor:"Extrémně špatná",air_quality:"Kvalita ovzduší",air_fog:"může to být mlha",uv_index_compact:"UV",cloud_cover:"Oblačnost",cloud_compact:"Obl.",uv_rating:"UV",feels_like:"Pocitově",observed_max:"Pozorované maximum",observed_min:"Pozorované minimum",obs_max:"Poz. max",obs_min:"Poz. min",forecast_max:"Max",forecast_min:"Min",pos_today:"Předp.",pos_tomorrow:"Zítř.",temp_max_short:"Max",temp_min_short:"Min",temp_max_hint:"Naměřené dnešní maximum, předpověď v závorce",temp_min_hint:"Naměřené dnešní minimum, předpověď v závorce",fire_danger:"Nebezpečí požáru",gust:"Nárazy",forecast_max_compact:"Max",forecast_min_compact:"Min",pos_tomorrow_compact:"Zítř."},moonPhases:{new_moon:"Nov",waxing_crescent:"Dorůstající srpek",first_quarter:"První čtvrť",waxing_gibbous:"Dorůstající měsíc",full_moon:"Úplněk",waning_gibbous:"Couvající měsíc",last_quarter:"Poslední čtvrť",waning_crescent:"Ubývající srpek"},windDirections:["S","SSV","SV","VSV","V","VJV","JV","JJV","J","JJZ","JZ","ZJZ","Z","ZSZ","SZ","SSZ","S"]},sr:{sager:{sky_clear:"Небо је ведро",sky_partly:"Облаци су разбијени",sky_cloudy:"Небо је облачно",sky_overcast:"Небо је потпуно облачно",temp_label:"Температура:",wind_label:"Ветар:",A:"Ведро",B:"Ведро и топлије",C:"Ведро и хладније",D:"Нестабилно",E:"Нестабилно и топлије",F:"Нестабилно и хладније",G:"Повећана облачност, затим падавине",H:"Повећана облачност, затим падавине; топлије",J:"Пљускови",K:"Пљускови и топлије",L:"Пљускови и хладније",M:"Падавине",N:"Падавине и топлије",P:"Падавине, затим хладније; побољшање у року од 24h",R:"Падавине, побољшање у року од 12h",S:"Падавине, побољшање у року од 12h; хладније",T:"Падавине, побољшање у року од 6h",U:"Падавине, побољшање у року од 6h; хладније",W:"Падавине, затим ведро у року од 6h; хладније",X:"Нестабилно, затим ведро",Y:"Нестабилно, затим ведро у року од 6h; хладније",wind_D:"Слаби",wind_N:"Вероватно јача",wind_S:"Јак, могуће олујни",wind_U:"Без значајне промене",temp_warmer:"Топлије",temp_cooler:"Хладније",temp_steady:"Без значајне промене"},warning:{type_1:"Ветар",type_2:"Снег и лед",type_3:"Грмљавинске олује",type_4:"Магла",type_5:"Високе температуре",type_6:"Ниске температуре",type_7:"Обални догађај",type_8:"Шумски пожар",type_9:"Лавине",type_10:"Киша",type_11:"Поплаве",type_12:"Поплаве",type_13:"Киша и поплаве",type_14:"Морска опасност",type_15:"Суша",level_2:"Жуто упозорење",level_3:"Наранџасто упозорење",level_4:"Црвено упозорење",until:"до",join:" + ",lower_after_level:"no"},zambrettiLong:{a:"Време ће остати стабилно и ведро.",b:"Очекије се ведро време.",c:"Очекује се разведравање и ведро време.",d:"Испрва ведро, али постепено нестабилније.",e:"Углавном ведро уз могућност пролазних пљускова.",f:"Углавном ведро време са тенденцијом побољшања.",g:"Углавном ведро, могући пљускови рано.",h:"Углавном ведро, пљускови касније.",i:"Пљускови испрва, затим побољшање.",j:"Променљиво време са тенденцијом побољшања.",k:"Углавном ведро, али пљускови вероватни.",l:"Прилично нестабилно време, разведравање касније.",m:"Нестабилно време које ће вероватно да се побољша.",n:"Пљускови наизменично са сунчаним интервалима.",o:"Пљускови, време постепено лошије.",p:"Променљиво време са кишом на местима.",q:"Нестабилно време са кратким ведрим интервалима.",r:"Нестабилно време, киша касније.",s:"Нестабилно време са повременом кишом.",t:"Веома нестабилно време.",u:"Повремена киша уз погоршање.",v:"Киша повремено, време остаје веома нестабилно.",w:"Чести пљускови током дана.",x:"Кишовито и веома нестабилно време.",y:"Олујно време уз могућност побољшања.",z:"Олујно време са јаком кишом.",rising:"Притисак расте.",steady:"Притисак стабилан.",falling:"Притисак опада."},zambretti:{a:"Стабилно ведро",b:"Ведро време",c:"Постаје ведро",d:"Ведро, постаје нестабилно",e:"Ведро, могући пљускови",f:"Углавном ведро, побољшање",g:"Углавном ведро, могући пљускови рано",h:"Углавном ведро, пљускови касније",i:"Пљускови рано, побољшање",j:"Променљиво, побољшање",k:"Углавном ведро, пљускови вероватни",l:"Прилично нестабилно, разведравање касније",m:"Нестабилно, вероватно побољшање",n:"Пљускови, сунчани интервали",o:"Пљускови, постаје нестабилно",p:"Променљиво, понегде киша",q:"Нестабилно, кратки ведри интервали",r:"Нестабилно, киша касније",s:"Нестабилно, повремена киша",t:"Веома нестабилно",u:"Повремена киша, погоршање",v:"Киша повремено, веома нестабилно",w:"Киша у честим интервалима",x:"Кишовито, веома нестабилно",y:"Олујно, може да се побољша",z:"Олујно, јака киша"},editor:{overview_section:"Преглед",extended_section:"Проширено",extended_separator:"Сваки извор у свом реду",extended_separator_hint:"Иначе се више извора спаја у један пасус",warnings_section:"Упозорења",entity_hourly:"Ентитет времена за по сату",hourly_wind:"Прикажи ветар",hourly_wind_hint:"Брзина испод сваког сата",hourly_precipitation_hint:"Само испод сати у којима се очекују",hourly_precipitation:"Прикажи падавине",hourly_pop:"Прикажи вероватноћу кише",hourly_pop_hint:"Проценат испод сати у којима је киша могућа",all_entities:"Прикажи све ентитете на листама",all_entities_hint:"Листе нуде само оно што поље може да чита (сензор температуре за температуру). Укључите да видите све.",hourly_shade_night_hint:"Израчунава се по положају сунца, не чита се са сензора",hourly_shade_night:"Затамни ноћне сате",hourly_forecast_step_hint:"Узима сваки n-ти сат — 3 претвара 24 сата у осам колона",hourly_group:"Обједини сате у кораку",hourly_group_hint:"Падавине се сабирају, а најјачи ветар и најгоре време односе превагу. Искључено: узима се сваки n-ти сат",hourly_forecast_step:"Корак (сати)",hourly_heading:"Прогноза по сату",entity_hourly_hint:"Ентитет времена који подржава прогнозу по сату — често други добављач од оног за дане",hourly_switch_hint:"Када је укључена и Дневна прогноза, појављују се картице за избор; када је искључена, приказују се само сати.",hourly_forecast_hours:"Прикажи сати",hourly_forecast_hours_hint:"Од 1 до 48",entity_warning:"Ентитет упозорења",entity_lightning_distance:"Ентитет удаљености грома",entity_lightning_azimuth:"Ентитет правца грома",lightning_max_distance:"Упозори унутар ({unit})",lightning_max_distance_hint:"Олује даље од овога се занемарују. Подразумевано {default}.",entity_lightning_hint:"Детектор удара додаје свој ред када је олуја близу, обојен по удаљености: црвено унутар 15 km, наранџасто до 30. Оставите празно да игноришете громове.",entity_solar_radiation:"Ентитет сунчевог зрачења",cloud_min_elevation_am:"Минимална висина сунца, јутро",cloud_min_elevation_pm:"Минимална висина сунца, вече",cloud_min_elevation_hint:"Испод ових вредности небо се не мери — подигните страну где зграда или дрво заклања сензор. Подразумевано 10°.",entity_solar_radiation_hint:"Пиранометар у W/m² — облачност се изводи из њега током дана",entity_cloud_cover:"Ентитет облачности (резерва ноћу)",entity_rain_rate:"Ентитет интензитета кише",entity_dew_point:"Ентитет тачке росе",show_comfort:"Прикажи како се ваздух осећа",show_comfort_hint:"Реч испод привидне температуре, из тачке росе: суво, удобно, спарно",entity_uv_index:"Ентитет UV индекса",entity_pm25:"Сензор PM2.5 (µg/m³)",entity_pm10:"Сензор PM10 (µg/m³)",air_warning:"Упозори када је ваздух лош",air_warning_hint:"Ред када је PM2.5 или PM10 по европском индексу квалитета ваздуха лош или гори. При влажности изнад 90% додаје да може бити магла, коју јефтини сензори рачунају као прашину.",air_decimals:"Децимале за квалитет ваздуха",entity_rain_rate_hint:"У mm/h — мерач кише има предност над провајдером који тврди да је ведро",cloud_cover_oktas:"Прикажи октасе уместо процената",cloud_overrides_icon:"Мерење коригује икону",cloud_overrides_icon_hint:"Само када се потпуно не слажу — ведро пријављено под јаком облачношћу, или облачно под пуним сунцем",entity_warning_hint:"MeteoAlarm (или компатибилан) бинарни сензор — ред се појављује само док је упозорење активно",warning_show_expiry:"Прикажи време истека",slots_section:"Слотови",daily_forecast_section:"Дневна прогноза",wind_bearing_icon:"Икона правца ветра",slot_tap_more_info:"Додир на вредност отвара историју",moon_icon_only:"Фаза Месеца: само икона",local_forecast:"Локална прогноза",sections_heading:"Одељци картице",topics_heading:"Подешавања по темама",topic_appearance:"Изглед",topic_warnings:"Упозорења",topic_sky:"Небо и киша са сензора",topic_local_forecast:"Локална прогноза",topic_card:"Картица и језик",hint_warnings:"Опасно време и муње у близини",hint_overview:"Време сада и прогноза за данас",hint_extended:"Прогноза за данас као текст, са УВ и опасношћу од пожара",hint_slots:"Очитавања у две колоне: ветар, притисак, влажност…",hint_daily_forecast:"Наредни дани: време, температуре, падавине, ветар",hint_hourly_forecast:"Наредни сати: време, температура, падавине, ветар",hint_charts:"Температура и падавине по данима",hint_topic_appearance:"Иконе, ефекти времена и приказ бројева",hint_topic_warnings:"Извор, муње, стил и опасност од пожара",hint_topic_sky:"Сензори сунца и кише који исправљају икону",hint_topic_local_forecast:"Сопствена прогноза из барометра, ветра и неба",hint_topic_card:"Наслов, језик и формат времена",interactions:"Интеракције",group_days:"Дани",group_icons:"Иконе",group_effects:"Временски ефекти",group_overview:"Преглед",group_numbers:"Бројеви",group_readings:"Очитавања",group_fire_danger:"Опасност од пожара",group_barometer:"Барометар",colour_fire_danger_slots:"Обој опасност од пожара у слотовима",colour_fire_danger_daily:"Обој опасност од пожара у дневној прогнози",choose_fire_danger_first:"Прво изабери ентитет опасности од пожара",entity_uv_today:"UV прогноза (данас)",entity_fire_today:"Опасност од пожара (данас)",daily_forecast_date:"Прикажи датум поред дана",local_forecast_verbose:"Детаљан текст прогнозе",forecast_altitude:"Надморска висина станице (m)",forecast_algorithm:"Алгоритам прогнозе",forecast_algorithm_hint:"Sager такође посматра небо и како се ветар окренуо, па може облачно јутро назвати облачним где Zambretti каже да је ведро",entity_wind_bearing_6h:"Правац ветра пре шест сати",entity_wind_bearing_6h_hint:"Статистички помоћник над сензором правца ветра — Sager-у треба промена, коју контролна табла не памти",forecast_altitude_hint:"Оставите празно ако сензор пријављује релативан (на нивоу мора) притисак",forecast_altitude_relative:"Релативни барометар у обичан дан показује око 1013 hPa, на било којој висини.",forecast_altitude_use_ha:"Узми {n} m из Home Assistant-а",trend_window:"Прозор тренда притиска (h)",trend_window_hint:"Мора да се поклапа са временским оквиром вашег Derivative помоћника — подразумевано 3",compact_slots:"Компактне ознаке слотова",sun_overrides_icon:"Икона дан/ноћ из Сунца",show_static_icons:"Прикажи статичне иконе",time_format:"Формат времена",locale:"Локализација",icon_pack:"Пакет икона",effects:"Временски ефекти",effects_off:"Искључено",effects_subtle:"Благо",effects_full:"Пуно",effects_area:"Где се виде ефекти",effects_area_overview:"Горњи део картице",effects_area_card:"Цела картица",effects_hint:"Облаци, киша, снег, звезде, магла и муње иза картице, према икони коју је картица изабрала. Ништа се не помера ако је уређај подешен на смањено кретање",warning_style:"Стил упозорења",warning_style_soft:"Мек",warning_style_classic:"Класичан",opt_default:"Подразумевано",opt_locale_auto:"Ауто (прегледач)",tap_action:"Акција на додир",hold_action:"Акција на задржавање",double_tap_action:"Акција на двоструки додир",icon_path:"Путања иконе",icon_path_hint:"Користите {condition} као замену — нпр. /local/icons/{condition}.svg",overview_layout:"Распоред прегледа",condition_alignment:"Поравнање текста услова",align_left:"Лево",align_center:"Центар",align_right:"Десно",card_title_1:"Наслов картице — линија 1",card_title_2:"Наслов картице — линија 2",entity_temperature:"Ентитет тренутне температуре",entity_apparent_temp:"Ентитет привидне температуре",entity_forecast_icon:"Ентитет иконе прогнозе",entity_forecast_icon_1:"Ентитет иконе прогнозе 1",entity_summary:"Ентитет сажетка прогнозе",entity_summary_1:"Ентитет сажетка прогнозе 1",entity_extended:"Ентитет проширене прогнозе",entity_extended_1:"Ентитет проширене прогнозе 1",use_attribute:"Користи атрибут",attribute:"Atribut",slot_l1:"Слот лево 1",slot_l2:"Слот лево 2",slot_l3:"Слот лево 3",slot_l4:"Слот лево 4",slot_l5:"Слот лево 5",slot_l6:"Слот лево 6",slot_l7:"Слот лево 7",slot_l8:"Слот лево 8",slot_r1:"Слот десно 1",slot_r2:"Слот десно 2",slot_r3:"Слот десно 3",slot_r4:"Слот десно 4",slot_r5:"Слот десно 5",slot_r6:"Слот десно 6",slot_r7:"Слот десно 7",slot_r8:"Слот десно 8",slot_opt_humidity:"Тренутна влажност",slot_opt_rainfall:"Измерене падавине данас",slot_opt_rain_rate:"Колико јако сада пада киша",slot_opt_uv_index:"Измерени УВ индекс",slot_opt_pm25:"Честице PM2.5",slot_opt_pm10:"Честице PM10",slot_opt_pressure:"Тренутни ваздушни притисак",slot_opt_wind:"Тренутни ветар",slot_opt_wind_gust:"Тренутни удар ветра",slot_opt_wind_kt:"Тренутни ветар у чворовима",slot_opt_visibility:"Тренутна видљивост",slot_opt_observed_max:"Измерени максимум данас",slot_opt_observed_min:"Измерени минимум данас",slot_opt_forecast_max:"Прогнозирани максимум данас",slot_opt_forecast_min:"Прогнозирани минимум данас",slot_opt_temp_next:"Следећа мин./макс. температура",slot_opt_temp_following:"Наредна мин./макс. температура",slot_opt_temp_maximums:"Максимум: измерени/прогнозирани",slot_opt_temp_minimums:"Минимум: измерени/прогнозирани",slot_opt_sun_next:"Следећи излазак или залазак сунца",slot_opt_sun_following:"Наредни излазак или залазак сунца",slot_opt_moon:"Фаза Месеца",slot_opt_cloud_cover:"Облачност",slot_opt_pop:"Вероватноћа кише",slot_opt_popforecast:"Прогноза падавина",slot_opt_possible_today:"Прогнозиране падавине данас",slot_opt_possible_tomorrow:"Прогнозиране падавине сутра",slot_opt_uv_summary:"УВ прогноза за данас",slot_opt_fire_danger:"Опасност од пожара данас",slot_opt_custom:"Сопствени ентитет {n}",slot_opt_empty:"Празан слот",slot_opt_remove:"Уклони слот",whats_new_title:"Ново у 2.7",whats_new_body:"Време може да се креће иза картице, иконе могу да буду фотографије, а квалитет ваздуха има своје слотове. Испробајте прве две ствари овде: ништа се не чува док не притиснете {save}.",whats_new_tried:"Картица сада има photoreal иконе и благе ефекте времена. Притисните {save} да их задржите, или Врати.",whats_new_save:"Сачувај",whats_new_try:"Испробај",whats_new_undo:"Врати",whats_new_hide:"Не приказуј поново",badge_new:"Ново",badge_new_count:"{n} нова",today_temp_decimals:"Децимале данашње температуре",today_rain_decimals:"Децимале данашње кише",forecast_temp_decimals:"Децимале прогнозе температуре",pressure_decimals:"Децимале притиска",wind_decimals:"Децимале ветра",wind_decimals_hint:"Корисно у m/s, где су цели бројеви груби",show_separator:"Прикажи сепаратор",show_temp_decimals:"Прикажи децимале температуре",entity_humidity:"Влажност",entity_pressure:"Атмосферски притисак",entity_pressure_trend:"Ентитет тренда притиска (опционо — сензор деривације/тренда)",entity_pop:"Вероватноћа кише",entity_pos:"Могућа киша данас",entity_2day_pos:"Могућа киша сутра",entity_rainfall:"Данашња киша",entity_fire_danger:"Опасност од пожара",entity_uv_summary:"Сажетак UV упозорења",entity_sun:"Ентитет Сунце",entity_moon:"Ентитет фазе Месеца",entity_visibility:"Видљивост",entity_wind_speed:"Брзина ветра",entity_wind_bearing:"Правац ветра",entity_wind_gust:"Удар ветра",entity_wind_speed_kt:"Брзина ветра (чворови)",entity_wind_gust_kt:"Удар ветра (чворови)",entity_update_time:"Време ажурирања ентитета",update_time_prefix:"Префикс времена ажурирања",entity_observed_max:"Ентитет посматране максималне вредности",entity_observed_min:"Ентитет посматране минималне вредности",entity_forecast_max:"Ентитет прогнозиране максималне вредности",entity_forecast_max_1:"Ентитет прогнозиране максималне вредности 1",entity_forecast_min:"Ентитет прогнозиране минималне вредности",entity_forecast_min_1:"Ентитет прогнозиране минималне вредности 1",entity_temp_next:"Ентитет следеће температуре",entity_temp_next_label:"Ознака следеће температуре",entity_temp_following:"Ентитет наредне температуре",entity_temp_fol_label:"Ознака наредне температуре",entity_fire_danger_1:"Ентитет опасности од пожара 1",entity_pop_1:"Ентитет прогнозе вероватноће кише 1",entity_pos_1:"Ентитет прогнозе могуће кише 1",custom1_value:"Прилагођена вредност 1",custom2_value:"Прилагођена вредност 2",custom3_value:"Прилагођена вредност 3",custom4_value:"Прилагођена вредност 4",custom1_icon:"Прилагођена икона 1",custom2_icon:"Прилагођена икона 2",custom3_icon:"Прилагођена икона 3",custom4_icon:"Прилагођена икона 4",custom1_units:"Прилагођене јединице 1",custom2_units:"Прилагођене јединице 2",custom3_units:"Прилагођене јединице 3",custom4_units:"Прилагођене јединице 4",custom1_label:"Прилагођена ознака 1 (опционо)",custom2_label:"Прилагођена ознака 2 (опционо)",custom3_label:"Прилагођена ознака 3 (опционо)",custom4_label:"Прилагођена ознака 4 (опционо)",weather_entity:"Ентитет времена са прогнозом",forecast_type:"Тип прогнозе",daily_forecast_layout:"Распоред дневне прогнозе",daily_forecast_days:"Дани дневне прогнозе",daily_extended_days:"Проширени дани прогнозе",show_forecast_pop:"Прикажи вероватноћу падавина у прогнози",show_forecast_wind:"Прикажи ветар у прогнози",show_gust_in_wind:"Прикажи удар ветра у слоту ветра",include_today:"Укључи данашњи дан у прогнозу",show_temp_chart:"Прикажи графикон температуре",show_precip_chart:"Прикажи графикон падавина",precip_chart_min:"Скала падавина, најмање",precip_chart_min_hint:"Стубићи се мере према најмање оволико падавина, па је мала киша низак стубић. Празно: 10 mm (0,4 in). 0: према најкишовитијем дану.",chart_height:"Висина графикона",chart_height_hint:"Висина графикона у пикселима; ознаке расту с њом. Празно: 75.",forecast_tooltips:"Омогући објашњења прогнозе",charts_section:"Графикони",opt_daily:"Дневно",opt_twice_daily:"Два пута дневно",opt_horizontal:"Хоризонтално",opt_vertical:"Вертикално",opt_complete:"Комплетно",opt_observations:"Посматрања",opt_forecast:"Прогноза",opt_title_only:"Само наслов",opt_system:"Систем",opt_12hour:"12 сати",opt_24hour:"24 сата"},card:{tab_daily:"Дневно",tab_hourly:"По сату",forecast_chance_of_rain:"Вероватноћа кише",forecast_possible_rain:"Могућа киша",comfort_dry:"Суво",comfort_pleasant:"Пријатно",comfort_comfortable:"Удобно",comfort_slightly_humid:"Благо влажно",comfort_humid:"Влажно",comfort_muggy:"Спарно",comfort_heavy:"Тежак ваздух",rain_rate:"Интензитет кише",rain_rate_compact:"Интензитет",uv_index:"UV индекс",icons_not_loaded:"Иконе се нису учитале ({file}). Поново инсталирај картицу или освежи страницу.",air_good:"Добар",air_fair:"Прихватљив",air_moderate:"Умерен",air_poor:"Лош",air_very_poor:"Веома лош",air_extremely_poor:"Изузетно лош",air_quality:"Квалитет ваздуха",air_fog:"можда је магла",uv_index_compact:"UV",cloud_cover:"Облачност",cloud_compact:"Облак",uv_rating:"UV",feels_like:"Осећа се као",observed_max:"Посматрана макс.",observed_min:"Посматрана мин.",obs_max:"Obs макс.",obs_min:"Obs мин.",forecast_max:"Макс.",forecast_min:"Мин.",pos_today:"Прогноза",pos_tomorrow:"Сутра",temp_max_short:"Макс.",temp_min_short:"Мин.",temp_max_hint:"Измерени максимум данас, прогноза у загради",temp_min_hint:"Измерени минимум данас, прогноза у загради",fire_danger:"Опасност од пожара",gust:"Удар ветра",forecast_max_compact:"Макс.",forecast_min_compact:"Мин.",pos_tomorrow_compact:"Сутра"},moonPhases:{new_moon:"Млад месец",waxing_crescent:"Прва четврт раста",first_quarter:"Прва четврт",waxing_gibbous:"Растућа избочена",full_moon:"Пун месец",waning_gibbous:"Опадајућа избочена",last_quarter:"Последња четврт",waning_crescent:"Опадајући срп"},units:{"km/h":"км/ч",kph:"км/ч","m/s":"м/с",mm:"мм",cm:"цм",in:"ин"},windDirections:["С","ССИ","СИ","ИСИ","И","ИЈИ","ЈИ","ЈЈИ","Ј","ЈЈЗ","ЈЗ","ЗЈЗ","З","ЗСЗ","СЗ","ССЗ","С"]},"sr-Latn":{sager:{sky_clear:"Nebo je vedro",sky_partly:"Oblaci su razbijeni",sky_cloudy:"Nebo je oblačno",sky_overcast:"Nebo je potpuno oblačno",temp_label:"Temperatura:",wind_label:"Vetar:",A:"Vedro",B:"Vedro i toplije",C:"Vedro i hladnije",D:"Nestabilno",E:"Nestabilno i toplije",F:"Nestabilno i hladnije",G:"Povećana oblačnost, zatim padavine",H:"Povećana oblačnost, zatim padavine; toplije",J:"Pljuskovi",K:"Pljuskovi i toplije",L:"Pljuskovi i hladnije",M:"Padavine",N:"Padavine i toplije",P:"Padavine, zatim hladnije; poboljšanje u roku od 24h",R:"Padavine, poboljšanje u roku od 12h",S:"Padavine, poboljšanje u roku od 12h; hladnije",T:"Padavine, poboljšanje u roku od 6h",U:"Padavine, poboljšanje u roku od 6h; hladnije",W:"Padavine, zatim vedro u roku od 6h; hladnije",X:"Nestabilno, zatim vedro",Y:"Nestabilno, zatim vedro u roku od 6h; hladnije",wind_D:"Slabi",wind_N:"Verovatno jača",wind_S:"Jak, moguće olujni",wind_U:"Bez značajne promene",temp_warmer:"Toplije",temp_cooler:"Hladnije",temp_steady:"Bez značajne promene"},warning:{type_1:"Vetar",type_2:"Sneg i led",type_3:"Grmljavinske oluje",type_4:"Magla",type_5:"Visoke temperature",type_6:"Niske temperature",type_7:"Obalni događaj",type_8:"Šumski požar",type_9:"Lavine",type_10:"Kiša",type_11:"Poplave",type_12:"Poplave",type_13:"Kiša i poplave",type_14:"Morska opasnost",type_15:"Suša",level_2:"Žuto upozorenje",level_3:"Narandžasto upozorenje",level_4:"Crveno upozorenje",until:"do",join:" + ",lower_after_level:"no"},zambrettiLong:{a:"Vreme će ostati stabilno i vedro.",b:"Očekuje se vedro vreme.",c:"Očekuje se razvedravanje i vedro vreme.",d:"Isprva vedro, ali postepeno nestabilnije.",e:"Uglavnom vedro uz mogućnost prolaznih pljuskova.",f:"Uglavnom vedro vreme sa tendencijom poboljšanja.",g:"Uglavnom vedro, mogući pljuskovi rano.",h:"Uglavnom vedro, pljuskovi kasnije.",i:"Pljuskovi isprva, zatim poboljšanje.",j:"Promenljivo vreme sa tendencijom poboljšanja.",k:"Uglavnom vedro, ali pljuskovi verovatni.",l:"Prilično nestabilno vreme, razvedravanje kasnije.",m:"Nestabilno vreme koje će verovatno da se poboljša.",n:"Pljuskovi naizmenično sa sunčanim intervalima.",o:"Pljuskovi, vreme postepeno lošije.",p:"Promenljivo vreme sa kišom na mestima.",q:"Nestabilno vreme sa kratkim vedrim intervalima.",r:"Nestabilno vreme, kiša kasnije.",s:"Nestabilno vreme sa povremenom kišom.",t:"Veoma nestabilno vreme.",u:"Povremena kiša uz pogoršanje.",v:"Kiša povremeno, vreme ostaje veoma nestabilno.",w:"Česti pljuskovi tokom dana.",x:"Kišovito i veoma nestabilno vreme.",y:"Olujno vreme uz mogućnost poboljšanja.",z:"Olujno vreme sa jakom kišom.",rising:"Pritisak raste.",steady:"Pritisak stabilan.",falling:"Pritisak opada."},zambretti:{a:"Stabilno vedro",b:"Vedro vreme",c:"Postaje vedro",d:"Vedro, postaje nestabilno",e:"Vedro, mogući pljuskovi",f:"Uglavnom vedro, poboljšanje",g:"Uglavnom vedro, mogući pljuskovi rano",h:"Uglavnom vedro, pljuskovi kasnije",i:"Pljuskovi rano, poboljšanje",j:"Promenljivo, poboljšanje",k:"Uglavnom vedro, pljuskovi verovatni",l:"Prilično nestabilno, razvedravanje kasnije",m:"Nestabilno, verovatno poboljšanje",n:"Pljuskovi, sunčani intervali",o:"Pljuskovi, postaje nestabilno",p:"Promenljivo, ponegde kiša",q:"Nestabilno, kratki vedri intervali",r:"Nestabilno, kiša kasnije",s:"Nestabilno, povremena kiša",t:"Veoma nestabilno",u:"Povremena kiša, pogoršanje",v:"Kiša povremeno, veoma nestabilno",w:"Kiša u čestim intervalima",x:"Kišovito, veoma nestabilno",y:"Olujno, može da se poboljša",z:"Olujno, jaka kiša"},editor:{overview_section:"Pregled",extended_section:"Prošireno",extended_separator:"Svaki izvor u svom redu",extended_separator_hint:"Inače se više izvora spaja u jedan pasus",warnings_section:"Upozorenja",entity_hourly:"Entitet vremena za po satu",hourly_wind:"Prikaži vetar",hourly_wind_hint:"Brzina ispod svakog sata",hourly_precipitation_hint:"Samo ispod sati u kojima se očekuju",hourly_precipitation:"Prikaži padavine",hourly_pop:"Prikaži verovatnoću kiše",hourly_pop_hint:"Procenat ispod sati u kojima je kiša moguća",all_entities:"Prikaži sve entitete na listama",all_entities_hint:"Liste nude samo ono što polje može da čita (senzor temperature za temperaturu). Uključite da vidite sve.",hourly_shade_night_hint:"Izračunava se po položaju sunca, ne čita se sa senzora",hourly_shade_night:"Zatamni noćne sate",hourly_forecast_step_hint:"Uzima svaki n-ti sat — 3 pretvara 24 sata u osam kolona",hourly_group:"Objedini sate u koraku",hourly_group_hint:"Padavine se sabiraju, a najjači vetar i najgore vreme odnose prevagu. Isključeno: uzima se svaki n-ti sat",hourly_forecast_step:"Korak (sati)",hourly_heading:"Prognoza po satu",entity_hourly_hint:"Entitet vremena koji podržava prognozu po satu — često drugi dobavljač od onog za dane",hourly_switch_hint:"Kada je uključena i Dnevna prognoza, pojavljuju se kartice za izbor; kada je isključena, prikazuju se samo sati.",hourly_forecast_hours:"Prikaži sati",hourly_forecast_hours_hint:"Od 1 do 48",entity_warning:"Entitet upozorenja",entity_lightning_distance:"Entitet udaljenosti groma",entity_lightning_azimuth:"Entitet pravca groma",lightning_max_distance:"Upozori unutar ({unit})",lightning_max_distance_hint:"Oluje dalje od ovoga se zanemaruju. Podrazumevano {default}.",entity_lightning_hint:"Detektor udara dodaje svoj red kada je oluja blizu, obojen po udaljenosti: crveno unutar 15 km, narandžasto do 30. Ostavite prazno da ignorišete gromove.",entity_solar_radiation:"Entitet sunčevog zračenja",cloud_min_elevation_am:"Minimalna visina sunca, jutro",cloud_min_elevation_pm:"Minimalna visina sunca, veče",cloud_min_elevation_hint:"Ispod ovih vrednosti nebo se ne meri — podignite stranu gde zgrada ili drvo zaklanja senzor. Podrazumevano 10°.",entity_solar_radiation_hint:"Piranometar u W/m² — oblačnost se izvodi iz njega tokom dana",entity_cloud_cover:"Entitet oblačnosti (rezerva noću)",entity_rain_rate:"Entitet intenziteta kiše",entity_dew_point:"Entitet tačke rose",show_comfort:"Prikaži kako se vazduh oseća",show_comfort_hint:"Reč ispod prividne temperature, iz tačke rose: suvo, udobno, sparno",entity_uv_index:"Entitet UV indeksa",entity_pm25:"Senzor PM2.5 (µg/m³)",entity_pm10:"Senzor PM10 (µg/m³)",air_warning:"Upozori kada je vazduh loš",air_warning_hint:"Red kada je PM2.5 ili PM10 po evropskom indeksu kvaliteta vazduha loš ili gori. Pri vlažnosti iznad 90% dodaje da može biti magla, koju jeftini senzori računaju kao prašinu.",air_decimals:"Decimale za kvalitet vazduha",entity_rain_rate_hint:"U mm/h — merač kiše ima prednost nad provajderom koji tvrdi da je vedro",cloud_cover_oktas:"Prikaži oktase umesto procenata",cloud_overrides_icon:"Merenje koriguje ikonu",cloud_overrides_icon_hint:"Samo kada se potpuno ne slažu — vedro prijavljeno pod jakom oblačnošću, ili oblačno pod punim suncem",entity_warning_hint:"MeteoAlarm (ili kompatibilan) binarni senzor — red se pojavljuje samo dok je upozorenje aktivno",warning_show_expiry:"Prikaži vreme isteka",slots_section:"Slotovi",daily_forecast_section:"Dnevna prognoza",wind_bearing_icon:"Ikona pravca vetra",slot_tap_more_info:"Dodir na vrednost otvara istoriju",moon_icon_only:"Faza meseca: samo ikona",local_forecast:"Lokalna prognoza",sections_heading:"Odeljci kartice",topics_heading:"Podešavanja po temama",topic_appearance:"Izgled",topic_warnings:"Upozorenja",topic_sky:"Nebo i kiša sa senzora",topic_local_forecast:"Lokalna prognoza",topic_card:"Kartica i jezik",hint_warnings:"Opasno vreme i munje u blizini",hint_overview:"Vreme sada i prognoza za danas",hint_extended:"Prognoza za danas kao tekst, sa UV i opasnošću od požara",hint_slots:"Očitavanja u dve kolone: vetar, pritisak, vlažnost…",hint_daily_forecast:"Naredni dani: vreme, temperature, padavine, vetar",hint_hourly_forecast:"Naredni sati: vreme, temperatura, padavine, vetar",hint_charts:"Temperatura i padavine po danima",hint_topic_appearance:"Ikone, efekti vremena i prikaz brojeva",hint_topic_warnings:"Izvor, munje, stil i opasnost od požara",hint_topic_sky:"Senzori sunca i kiše koji ispravljaju ikonu",hint_topic_local_forecast:"Sopstvena prognoza iz barometra, vetra i neba",hint_topic_card:"Naslov, jezik i format vremena",interactions:"Interakcije",group_days:"Dani",group_icons:"Ikone",group_effects:"Vremenski efekti",group_overview:"Pregled",group_numbers:"Brojevi",group_readings:"Očitavanja",group_fire_danger:"Opasnost od požara",group_barometer:"Barometar",colour_fire_danger_slots:"Oboj opasnost od požara u slotovima",colour_fire_danger_daily:"Oboj opasnost od požara u dnevnoj prognozi",choose_fire_danger_first:"Prvo izaberi entitet opasnosti od požara",entity_uv_today:"UV prognoza (danas)",entity_fire_today:"Opasnost od požara (danas)",daily_forecast_date:"Prikaži datum pored dana",local_forecast_verbose:"Detaljan tekst prognoze",forecast_altitude:"Nadmorska visina stanice (m)",forecast_algorithm:"Algoritam prognoze",forecast_algorithm_hint:"Sager takođe posmatra nebo i kako se vetar okrenuo, pa može oblačno jutro nazvati oblačnim gde Zambretti kaže da je vedro",entity_wind_bearing_6h:"Pravac vetra pre šest sati",entity_wind_bearing_6h_hint:"Statistički pomoćnik nad senzorom pravca vetra — Sageru treba promena, koju kontrolna tabla ne pamti",forecast_altitude_hint:"Ostavite prazno ako senzor prijavljuje relativan (na nivou mora) pritisak",forecast_altitude_relative:"Relativni barometar u običan dan pokazuje oko 1013 hPa, na bilo kojoj visini.",forecast_altitude_use_ha:"Uzmi {n} m iz Home Assistant-a",trend_window:"Prozor trenda pritiska (h)",trend_window_hint:"Mora da se poklapa sa vremenskim okvirom vašeg Derivative pomoćnika — podrazumevano 3",compact_slots:"Kompaktne oznake slotova",sun_overrides_icon:"Ikona dan/noć iz sunca",show_static_icons:"Prikaži statične ikone",time_format:"Format vremena",locale:"Lokalizacija",icon_pack:"Paket ikona",effects:"Vremenski efekti",effects_off:"Isključeno",effects_subtle:"Blago",effects_full:"Puno",effects_area:"Gde se vide efekti",effects_area_overview:"Gornji deo kartice",effects_area_card:"Cela kartica",effects_hint:"Oblaci, kiša, sneg, zvezde, magla i munje iza kartice, prema ikoni koju je kartica izabrala. Ništa se ne pomera ako je uređaj podešen na smanjeno kretanje",warning_style:"Stil upozorenja",warning_style_soft:"Mek",warning_style_classic:"Klasičan",opt_default:"Podrazumevano",opt_locale_auto:"Auto (pregledač)",tap_action:"Akcija na dodir",hold_action:"Akcija na zadržavanje",double_tap_action:"Akcija na dvostruki dodir",icon_path:"Putanja ikone",icon_path_hint:"Koristite {condition} kao zamenu — npr. /local/icons/{condition}.svg",overview_layout:"Raspored pregleda",condition_alignment:"Poravnanje teksta uslova",align_left:"Levo",align_center:"Centar",align_right:"Desno",card_title_1:"Naslov kartice — linija 1",card_title_2:"Naslov kartice — linija 2",entity_temperature:"Entitet trenutne temperature",entity_apparent_temp:"Entitet prividne temperature",entity_forecast_icon:"Entitet ikone prognoze",entity_forecast_icon_1:"Entitet ikone prognoze 1",entity_summary:"Entitet sažetka prognoze",entity_summary_1:"Entitet sažetka prognoze 1",entity_extended:"Entitet proširene prognoze",entity_extended_1:"Entitet proširene prognoze 1",use_attribute:"Koristi atribut",attribute:"Atribut",slot_l1:"Slot levo 1",slot_l2:"Slot levo 2",slot_l3:"Slot levo 3",slot_l4:"Slot levo 4",slot_l5:"Slot levo 5",slot_l6:"Slot levo 6",slot_l7:"Slot levo 7",slot_l8:"Slot levo 8",slot_r1:"Slot desno 1",slot_r2:"Slot desno 2",slot_r3:"Slot desno 3",slot_r4:"Slot desno 4",slot_r5:"Slot desno 5",slot_r6:"Slot desno 6",slot_r7:"Slot desno 7",slot_r8:"Slot desno 8",slot_opt_humidity:"Trenutna vlažnost",slot_opt_rainfall:"Izmerene padavine danas",slot_opt_rain_rate:"Koliko jako sada pada kiša",slot_opt_uv_index:"Izmereni UV indeks",slot_opt_pm25:"Čestice PM2.5",slot_opt_pm10:"Čestice PM10",slot_opt_pressure:"Trenutni vazdušni pritisak",slot_opt_wind:"Trenutni vetar",slot_opt_wind_gust:"Trenutni udar vetra",slot_opt_wind_kt:"Trenutni vetar u čvorovima",slot_opt_visibility:"Trenutna vidljivost",slot_opt_observed_max:"Izmereni maksimum danas",slot_opt_observed_min:"Izmereni minimum danas",slot_opt_forecast_max:"Prognozirani maksimum danas",slot_opt_forecast_min:"Prognozirani minimum danas",slot_opt_temp_next:"Sledeća min./maks. temperatura",slot_opt_temp_following:"Naredna min./maks. temperatura",slot_opt_temp_maximums:"Maksimum: izmereni/prognozirani",slot_opt_temp_minimums:"Minimum: izmereni/prognozirani",slot_opt_sun_next:"Sledeći izlazak ili zalazak sunca",slot_opt_sun_following:"Naredni izlazak ili zalazak sunca",slot_opt_moon:"Faza Meseca",slot_opt_cloud_cover:"Oblačnost",slot_opt_pop:"Verovatnoća kiše",slot_opt_popforecast:"Prognoza padavina",slot_opt_possible_today:"Prognozirane padavine danas",slot_opt_possible_tomorrow:"Prognozirane padavine sutra",slot_opt_uv_summary:"UV prognoza za danas",slot_opt_fire_danger:"Opasnost od požara danas",slot_opt_custom:"Sopstveni entitet {n}",slot_opt_empty:"Prazan slot",slot_opt_remove:"Ukloni slot",whats_new_title:"Novo u 2.7",whats_new_body:"Vreme može da se kreće iza kartice, ikone mogu da budu fotografije, a kvalitet vazduha ima svoje slotove. Isprobajte prve dve stvari ovde: ništa se ne čuva dok ne pritisnete {save}.",whats_new_tried:"Kartica sada ima photoreal ikone i blage efekte vremena. Pritisnite {save} da ih zadržite, ili Vrati.",whats_new_save:"Sačuvaj",whats_new_try:"Isprobaj",whats_new_undo:"Vrati",whats_new_hide:"Ne prikazuj ponovo",badge_new:"Novo",badge_new_count:"{n} nova",today_temp_decimals:"Decimale današnje temperature",today_rain_decimals:"Decimale današnje kiše",forecast_temp_decimals:"Decimale prognoze temperature",pressure_decimals:"Decimale pritiska",wind_decimals:"Decimale vetra",wind_decimals_hint:"Korisno u m/s, gde su celi brojevi grubi",show_separator:"Prikaži separator",show_temp_decimals:"Prikaži decimale temperature",entity_humidity:"Vlažnost",entity_pressure:"Atmosferski pritisak",entity_pressure_trend:"Entitet trenda pritiska (opciono — senzor derivacije/trenda)",entity_pop:"Verovatnoća kiše",entity_pos:"Moguća kiša danas",entity_2day_pos:"Moguća kiša sutra",entity_rainfall:"Današnja kiša",entity_fire_danger:"Opasnost od požara",entity_uv_summary:"Sažetak UV upozorenja",entity_sun:"Entitet Sunce",entity_moon:"Entitet faze Meseca",entity_visibility:"Vidljivost",entity_wind_speed:"Brzina vetra",entity_wind_bearing:"Pravac vetra",entity_wind_gust:"Udar vetra",entity_wind_speed_kt:"Brzina vetra (čvorovi)",entity_wind_gust_kt:"Udar vetra (čvorovi)",entity_update_time:"Vreme ažuriranja entiteta",update_time_prefix:"Prefiks vremena ažuriranja",entity_observed_max:"Entitet posmatrane maksimalne vrednosti",entity_observed_min:"Entitet posmatrane minimalne vrednosti",entity_forecast_max:"Entitet prognozirane maksimalne vrednosti",entity_forecast_max_1:"Entitet prognozirane maksimalne vrednosti 1",entity_forecast_min:"Entitet prognozirane minimalne vrednosti",entity_forecast_min_1:"Entitet prognozirane minimalne vrednosti 1",entity_temp_next:"Entitet sledeće temperature",entity_temp_next_label:"Oznaka sledeće temperature",entity_temp_following:"Entitet naredne temperature",entity_temp_fol_label:"Oznaka naredne temperature",entity_fire_danger_1:"Entitet opasnosti od požara 1",entity_pop_1:"Entitet prognoze verovatnoće kiše 1",entity_pos_1:"Entitet prognoze moguće kiše 1",custom1_value:"Prilagođena vrednost 1",custom2_value:"Prilagođena vrednost 2",custom3_value:"Prilagođena vrednost 3",custom4_value:"Prilagođena vrednost 4",custom1_icon:"Prilagođena ikona 1",custom2_icon:"Prilagođena ikona 2",custom3_icon:"Prilagođena ikona 3",custom4_icon:"Prilagođena ikona 4",custom1_units:"Prilagođene jedinice 1",custom2_units:"Prilagođene jedinice 2",custom3_units:"Prilagođene jedinice 3",custom4_units:"Prilagođene jedinice 4",custom1_label:"Prilagođena oznaka 1 (opciono)",custom2_label:"Prilagođena oznaka 2 (opciono)",custom3_label:"Prilagođena oznaka 3 (opciono)",custom4_label:"Prilagođena oznaka 4 (opciono)",weather_entity:"Entitet vremena sa prognozom",forecast_type:"Tip prognoze",daily_forecast_layout:"Raspored dnevne prognoze",daily_forecast_days:"Dani dnevne prognoze",daily_extended_days:"Prošireni dani prognoze",show_forecast_pop:"Prikaži verovatnoću padavina u prognozi",show_forecast_wind:"Prikaži vetar u prognozi",show_gust_in_wind:"Prikaži udar vetra u slotu vetra",include_today:"Uključi današnji dan u prognozu",show_temp_chart:"Prikaži grafikon temperature",show_precip_chart:"Prikaži grafikon padavina",precip_chart_min:"Skala padavina, najmanje",precip_chart_min_hint:"Stubići se mere prema najmanje ovoliko padavina, pa je mala kiša nizak stubić. Prazno: 10 mm (0,4 in). 0: prema najkišovitijem danu.",chart_height:"Visina grafikona",chart_height_hint:"Visina grafikona u pikselima; oznake rastu s njom. Prazno: 75.",forecast_tooltips:"Omogući objašnjenja prognoze",charts_section:"Grafikoni",opt_daily:"Dnevno",opt_twice_daily:"Dva puta dnevno",opt_horizontal:"Horizontalno",opt_vertical:"Vertikalno",opt_complete:"Kompletno",opt_observations:"Posmatranja",opt_forecast:"Prognoza",opt_title_only:"Samo naslov",opt_system:"Sistem",opt_12hour:"12 sati",opt_24hour:"24 sata"},card:{tab_daily:"Dnevno",tab_hourly:"Po satu",forecast_chance_of_rain:"Verovatnoća kiše",forecast_possible_rain:"Moguća kiša",comfort_dry:"Suvo",comfort_pleasant:"Prijatno",comfort_comfortable:"Udobno",comfort_slightly_humid:"Blago vlažno",comfort_humid:"Vlažno",comfort_muggy:"Sparno",comfort_heavy:"Težak vazduh",rain_rate:"Intenzitet kiše",rain_rate_compact:"Intenzitet",uv_index:"UV indeks",icons_not_loaded:"Ikone se nisu učitale ({file}). Ponovo instaliraj karticu ili osveži stranicu.",air_good:"Dobar",air_fair:"Prihvatljiv",air_moderate:"Umeren",air_poor:"Loš",air_very_poor:"Veoma loš",air_extremely_poor:"Izuzetno loš",air_quality:"Kvalitet vazduha",air_fog:"možda je magla",uv_index_compact:"UV",cloud_cover:"Oblačnost",cloud_compact:"Oblak",uv_rating:"UV",feels_like:"Oseća se kao",observed_max:"Posmatrana maks.",observed_min:"Posmatrana min.",obs_max:"Obs maks.",obs_min:"Obs min.",forecast_max:"Maks.",forecast_min:"Min.",pos_today:"Prognoza",pos_tomorrow:"Sutra",temp_max_short:"Maks.",temp_min_short:"Min.",temp_max_hint:"Izmereni maksimum danas, prognoza u zagradi",temp_min_hint:"Izmereni minimum danas, prognoza u zagradi",fire_danger:"Opasnost od požara",gust:"Udar vetra",forecast_max_compact:"Maks.",forecast_min_compact:"Min.",pos_tomorrow_compact:"Sutra"},moonPhases:{new_moon:"Mlad mesec",waxing_crescent:"Prva četvrtina rasta",first_quarter:"Prva četvrt",waxing_gibbous:"Rastuća izbočena",full_moon:"Pun mesec",waning_gibbous:"Opadajuća izbočena",last_quarter:"Poslednja četvrt",waning_crescent:"Opadajući srp"},units:{"km/h":"km/h",kph:"km/h","m/s":"m/s",mm:"mm",cm:"cm",in:"in"},windDirections:["S","SSI","SI","ISI","I","IJI","JI","JJI","J","JJZ","JZ","ZJZ","Z","ZSZ","SZ","SSZ","S"]}};function Jt(t){const e=(t||"en").toLowerCase();if(e.startsWith("sr"))return e.includes("latn")?"sr-Latn":"sr";const i=e.split("-")[0];return"uk"===i?"ua":i}function Yt(t,e){var i,o,n;const a=Jt(t);return null!==(n=null!==(o=null===(i=Gt[a])||void 0===i?void 0:i.card[e])&&void 0!==o?o:Gt.en.card[e])&&void 0!==n?n:e}function Xt(t,e,i=!1){var o,n,a,s;const r=Jt(t),l=i?"zambrettiLong":"zambretti";return null!==(s=null!==(a=null===(n=null===(o=Gt[r])||void 0===o?void 0:o[l])||void 0===n?void 0:n[e])&&void 0!==a?a:Gt.en[l][e])&&void 0!==s?s:""}function Qt(t,e){var i,o,n,a;const s=Jt(t);return null!==(a=null!==(n=null===(o=null===(i=Gt[s])||void 0===i?void 0:i.warning)||void 0===o?void 0:o[e])&&void 0!==n?n:Gt.en.warning[e])&&void 0!==a?a:""}function te(t,e){var i,o,n,a;const s=Jt(t);return null!==(a=null!==(n=null===(o=null===(i=Gt[s])||void 0===i?void 0:i.sager)||void 0===o?void 0:o[e])&&void 0!==n?n:Gt.en.sager[e])&&void 0!==a?a:""}function ee(t){var e;const i=Jt(t),o=null===(e=Gt[i])||void 0===e?void 0:e.windDirections;return o&&o.length?o:Gt.en.windDirections}const ie=[5.2,4.2,3.2,1.05,-1.1,-3.15,-5.2,-8.35,-11.5,-9.4,-7.3,-5.25,-3.2,-1.15,.9,3.05];function oe(t,e){const i=(e||"").toLowerCase().replace(/\s/g,"");return"inhg"===i||'"hg'===i?33.8639*t:"mmhg"===i||"torr"===i?1.33322*t:"kpa"===i?10*t:"psi"===i?68.9476*t:"pa"===i?t/100:t}function ne(t,e){const i=(e||"").toLowerCase().replace(/\s/g,"");return"m/s"===i||"ms"===i?3.6*t:"mph"===i||"mi/h"===i?1.60934*t:"kn"===i||"kt"===i||"knots"===i?1.852*t:"ft/s"===i||"fps"===i?1.09728*t:t}function ae(t,e,i,o=3){const n=1.16*Math.pow(Math.cos(e*Math.PI/180),2),a=-t.getTimezoneOffset()/60,s=t=>n*Math.cos(2*Math.PI*(t-10)/12),r=(t=>t.getHours()+t.getMinutes()/60+t.getSeconds()/3600-a+i/15)(t);return(s(r)-s(r-o))/o}function se(t,e,i=0,o=10){if(!isFinite(t)||t<0)return null;if(e<o)return null;const n=function(t,e=0){if(t<=0)return 0;const i=(90-t)*Math.PI/180,o=1/(Math.cos(i)+.50572*Math.pow(96.07995-(90-t),-1.6364));return 1367*Math.pow(.7,Math.pow(o,.678))*Math.cos(i)*(1+8e-5*e)}(e,i);if(n<=0)return null;const a=t/n;return Math.min(Math.max(1-a,0),1)}function re(t,e,i){const o=Math.PI/180,n=Date.UTC(t.getUTCFullYear(),0,0),a=(t.getTime()-n)/864e5,s=t.getUTCHours()+t.getUTCMinutes()/60+t.getUTCSeconds()/3600,r=2*Math.PI/365*(a-1+(s-12)/24),l=229.18*(75e-6+.001868*Math.cos(r)-.032077*Math.sin(r)-.014615*Math.cos(2*r)-.040849*Math.sin(2*r)),_=.006918-.399912*Math.cos(r)+.070257*Math.sin(r)-.006758*Math.cos(2*r)+907e-6*Math.sin(2*r)-.002697*Math.cos(3*r)+.00148*Math.sin(3*r),c=15*(s+i/15+l/60-12)*o,d=e*o,u=Math.sin(d)*Math.sin(_)+Math.cos(d)*Math.cos(_)*Math.cos(c);return Math.asin(Math.max(-1,Math.min(1,u)))/o}const le="(?![\\p{L}])",_e=t=>new RegExp(`(?<![\\p{L}])(?:${t})`,"iu"),ce=[[1,_e(`wind(?:s|y)?${le}|gusts?${le}|gale|вятър\\p{L}*|ветр\\p{L}*|порив\\p{L}*`)],[2,_e(`snow\\p{L}*|sleet|blizzard|ice${le}|icy${le}|glaze|сняг\\p{L}*|снеж\\p{L}*|лед${le}|ледов\\p{L}*|поледиц\\p{L}*|виелиц\\p{L}*`)],[3,_e(`thunder\\p{L}*|lightning|гръмотев\\p{L}*|мълни\\p{L}*|гръм${le}`)],[4,_e("fog\\p{L}*|мъгл\\p{L}*")],[5,_e(`heat\\p{L}*|hot${le}|high temp\\p{L}*|жега|горещ\\p{L}*|висок\\p{L}*\\s+температур\\p{L}*`)],[6,_e(`cold${le}|frost\\p{L}*|freez\\p{L}*|low temp\\p{L}*|студ\\p{L}*|мраз\\p{L}*|ниск\\p{L}*\\s+температур\\p{L}*`)],[7,_e(`coastal|waves?${le}|tide|вълнен\\p{L}*|крайбрежн\\p{L}*`)],[8,_e("forest[ -]?fires?|wildfires?|горски\\s+пожар\\p{L}*|пожар\\p{L}*")],[9,_e("avalanche\\p{L}*|лавин\\p{L}*")],[10,_e(`rain\\p{L}*|showers?${le}|downpours?|дъжд\\p{L}*|превалявани\\p{L}*|пороен\\p{L}*`)],[12,_e("flood\\p{L}*|наводнен\\p{L}*")]],de=_e("precipitation|валеж\\p{L}*");const ue={1:"mdi:weather-windy",2:"mdi:snowflake",3:"mdi:weather-lightning",4:"mdi:weather-fog",5:"mdi:thermometer-high",6:"mdi:thermometer-low",7:"mdi:waves",8:"mdi:fire",9:"mdi:image-filter-hdr",10:"mdi:weather-pouring",11:"mdi:home-flood",12:"mdi:home-flood",13:"mdi:home-flood",14:"mdi:sail-boat",15:"mdi:water-off"},he=["N","NE","E","SE","S","SW","W","NW"];function pe(t){const{pressureHpa:e,trendHpaPerHour:i,windBearingDeg:o,windBearingSixHoursAgoDeg:n,cloudCover:a,rainRateMmH:s,northernHemisphere:r}=t;if(!isFinite(e)||e<=0)return null;const l=null!==o&&isFinite(o)?function(t){const e=(t%360+360)%360,i=Math.floor((e+22.5)/45)%8;return he[i]}(o):null,_=null!==o&&null!==n&&isFinite(o)&&isFinite(n)?function(t,e,i=!0){let o=((e-t)%360+360)%360;if(o>180&&(o-=360),Math.abs(o)<22.5)return"steady";const n=o>0;return(i?n:!n)?"veering":"backing"}(n,o,r):"steady",c=(d=i)>1.4?"1":d>.7?"2":d>=-.7?"3":d>=-1.4?"4":"5";var d;const u=function(t,e){return null!==e&&e>0?"4":null===t?"2":t<.25?"1":t<.5?"2":"3"}(a,s),h=((p=e)>1029.46?"A":p>1019.3?"B":p>1012.53?"C":p>1005.76?"D":p>999?"E":p>992.23?"F":p>985.46?"G":"H")+function(t){return null===t?"O":String(he.indexOf(t)+1)}(l)+c+u+function(t){return"backing"===t?"1":"steady"===t?"2":"3"}(_);var p;const m="4"===u,g="3"===u||m,v="1"===u,y="5"===c,f="4"===c||y,w="1"===c,b="2"===c||w,k=e<1005.76,x=null!==l&&(r?["E","SE","S","SW"].includes(l):["E","NE","N","NW"].includes(l)),$=null!==l&&(r?["N","NE","NW"].includes(l):["S","SE","SW"].includes(l));let z;if(m)z=w?$?"W":x?"U":"T":b?$?"S":"R":y?$?"P":"N":f?x?"N":"M":$?"L":x?"K":"J";else if(y)z=g?"M":x?"H":"G";else if(f){const t="backing"===_;z=g?x||t?"G":"D":x||t?"H":"E"}else z=b&&g?$?"Y":"X":b?$?"C":"B":g?k?"D":$?"F":"D":v?$?"C":"A":k?"D":$?"C":"A";return{weather:z,windChange:y?k?"S":"N":f?"N":w?"D":"U",temperature:$&&b?"cooler":x&&f?"warmer":"steady",code:h}}const me="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",ge={},ve={},ye={},fe={},we=new Set;function be(t,e,i,o){var n,a;const s=function(t){return t.startsWith("a-")?"animated":t.startsWith("s-")?"static":t.startsWith("p-")?"photoreal":null}(e);if(!s)return null;const r=ge[s];if(r)return null!==(n=r[e])&&void 0!==n?n:me;let l=ve[s];const _=ye[s];if(!l&&void 0!==_&&Date.now()-_<3e4)return me;if(!l){const e=null!==(a=fe[s])&&void 0!==a?a:0;fe[s]=e+1,l=(c=function(t,e,i,o=0){return`${t}icons-${e}.js?v=${encodeURIComponent(i)}${o>0?`&try=${o}`:""}`}(t,s,i,e),import(c)).then(t=>{if(!t||"object"!=typeof t.default||null===t.default)throw new Error(`icons-${s}.js has no pictures`);ge[s]=t.default,delete ye[s]}).catch(t=>{throw delete ve[s],ye[s]=Date.now(),we.has(s)||(we.add(s),console.warn(`platinum-weather-card: icons-${s}.js did not load; trying again in 30 s`,t)),t}),ve[s]=l}var c;return l.then(o,()=>o()),me}function ke(t){switch((null!=t?t:"").trim().toLowerCase()){case"mi":case"mile":case"miles":return 1.609344;case"nmi":return 1.852;case"yd":return 9144e-7;case"ft":return 3048e-7;case"m":return.001;case"cm":return 1e-5;case"mm":return 1e-6;case"in":return 254e-7;default:return 1}}const xe=["good","fair","moderate","poor","very_poor","extremely_poor"],$e={pm25:[5,15,50,90,140],pm10:[15,45,120,195,270]},ze=["#4caf50","#8bc34a","#ffc107","#ff9800","#f44336","#9c27b0"];function Se(t,e){const i=Math.round(e),o=$e[t].findIndex(t=>i<=t);return-1===o?5:o}var je;const Pe=["entity_forecast_icon","entity_temperature","entity_apparent_temp","entity_humidity","entity_pressure","entity_visibility","entity_wind_bearing","entity_wind_speed","entity_wind_gust","entity_uv_index","entity_dew_point","entity_forecast_min","entity_forecast_max","entity_pop","entity_pos"],Ee=["entity_cloud_cover"],Me=["clear-night","sunny","partlycloudy","cloudy","fog","windy-variant","windy","hail","snowy","snowy-rainy","rainy","pouring","lightning","lightning-rainy","exceptional"],De=["entity_forecast_icon_1","entity_summary_1","entity_forecast_min_1","entity_forecast_max_1","entity_pop_1","entity_pos_1"],Ne=new Set(["temperature","templow","apparent_temperature","dew_point","humidity","pressure","precipitation","precipitation_probability","wind_speed","wind_gust_speed","uv_index","cloud_coverage"]);function Ve(t){if(null==t)return;if("number"==typeof t)return Number.isFinite(t)?t:void 0;if("string"!=typeof t||""===t.trim())return;const e=Number(t);return Number.isFinite(e)?e:void 0}function Ce(t){const e=Ve(t);return void 0===e?"---":Math.round(e)}function Te(t,e){const i=null==t?void 0:t[e];if(null!=i&&(!Ne.has(e)||void 0!==Ve(i)))return i}function Fe(t,e,i=!0){var o,n;const a=i&&!(2&~(null!==(o=Ae(t,e))&&void 0!==o?o:0));return Object.assign(Object.assign(Object.assign({weather_entity:e},(null===(n=null==t?void 0:t.states)||void 0===n?void 0:n["sun.sun"])?{entity_sun:"sun.sun"}:{}),{section_order:["warnings","overview","slots","daily_forecast","charts"],show_section_charts:!0,option_show_temperature_chart:!0,option_show_precipitation_chart:!0,icon_pack:"photoreal",option_effects:"subtle"}),a?{entity_hourly:e,show_section_hourly_forecast:!0}:{})}function Ae(t,e){var i,o,n;const a=null===(n=null===(o=null===(i=null==t?void 0:t.states)||void 0===i?void 0:i[e])||void 0===o?void 0:o.attributes)||void 0===n?void 0:n.supported_features;return"number"==typeof a?a:void 0}console.info(`%c  PLATINUM-WEATHER-CARD-TL  \n%c  Version ${qt}          `,"color: orange; font-weight: bold; background: black","color: white; font-weight: bold; background: dimgray"),window.customCards=window.customCards||[],window.customCards.push({type:"platinum-weather-card-plus-charts",name:"Platinum Weather Card Plus Charts",description:"An fully customisable weather card with a GUI configuration",preview:!0,getEntitySuggestion:(t,e)=>{if("string"!=typeof e||"weather"!==e.split(".")[0])return null;const i=Ae(t,e);if(void 0!==i&&!(1&i))return null;const o=Object.assign({type:"custom:platinum-weather-card-plus-charts"},Fe(t,e,!1));return void 0===i||2&~i?{config:o}:[{label:"Daily forecast and charts",config:o},{label:"Daily and hourly forecast",config:Object.assign(Object.assign({},o),{entity_hourly:e,show_section_hourly_forecast:!0})}]}});let Oe=je=class extends rt{constructor(){super(...arguments),this._showHourly=!1,this._cardWidth=492,this._zamTrendCat="steady",this._zamShownKey=null,this._zamCandidateKey=null,this._zamCandidateTs=0,this._windSamples=[],this._impliedKeys=new Set,this._forecastSplit=null,this._error=[],this._boundPointerDown=this._onPointerDown.bind(this),this._boundPointerCancel=this._onPointerCancel.bind(this),this._boundCardClick=this._onCardClick.bind(this),this._pHoldFired=!1,this._clickCount=0,this._fxPlan=null,this._fxBgRead=!1,this._skyMeasured=!1}static get properties(){return{_config:{},_forecastEvent:{},hass:{}}}static async getConfigElement(){return await Promise.resolve().then(function(){return He}),document.createElement("platinum-weather-card-plus-charts-editor")}static getStubConfig(t,e,i){var o,n,a,s;const r=null!==(o=null==t?void 0:t.states)&&void 0!==o?o:{},l=(Object.keys(r).length>0?Object.keys(r):[...null!=e?e:[],...null!=i?i:[]]).filter(t=>t.startsWith("weather.")),_=new Set(null!=e?e:[]),c=e=>{var i;return!(1&~(null!==(i=Ae(t,e))&&void 0!==i?i:0))},d=null!==(s=null!==(a=null!==(n=l.find(t=>c(t)&&_.has(t)))&&void 0!==n?n:l.find(c))&&void 0!==a?a:l.find(t=>_.has(t)))&&void 0!==s?s:l[0];return d?Fe(t,d):{}}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}getCardSize(){const t=16+this._getCardSizeOverviewSection()+this._getCardSizeExtendedSection()+this._getCardSizeSlotsSection()+this._getCardSizeDailyForecastSection();return Math.ceil(t/50)}setConfig(t){var e;if(!t)throw new Error("Invalid configuration");const i=/^[a-z0-9_]+\.[a-z0-9_]+$/,o=["weather_entity","entity_temperature","entity_apparent_temp","entity_forecast_icon","entity_summary","entity_extended","entity_humidity","entity_pressure","entity_visibility","entity_wind_bearing","entity_wind_speed","entity_wind_gust","entity_wind_speed_kt","entity_wind_gust_kt","entity_temp_next","entity_temp_following","entity_forecast_max","entity_forecast_min","entity_observed_max","entity_observed_min","entity_fire_danger","entity_pop","entity_pos","entity_sun","entity_moon","entity_uv_alert_summary","entity_rainfall","entity_update_time"];for(const e of o){const o=t[e];if(o&&"string"==typeof o&&!i.test(o))throw new Error(`platinum-weather-card-plus-charts: "${e}" has invalid entity ID format: "${o}". Expected format: domain.object_id (e.g. sensor.temperature).`)}const n=["warnings","overview","extended","slots","daily_forecast","charts"];if(t.section_order){if(!Array.isArray(t.section_order))throw new Error("platinum-weather-card: section_order must be an array.");for(const e of t.section_order)if(!n.includes(e))throw new Error(`platinum-weather-card-plus-charts: invalid section "${e}" in section_order. Valid values: ${n.join(", ")}.`)}if(void 0!==t.daily_forecast_days){const e=Number(t.daily_forecast_days);if(!Number.isInteger(e)||e<1||e>7)throw new Error(`platinum-weather-card-plus-charts: daily_forecast_days must be an integer between 1 and 7, got "${t.daily_forecast_days}".`)}t.test_gui&&function(){var t=document.querySelector("home-assistant");if(t=(t=(t=(t=(t=(t=(t=(t=t&&t.shadowRoot)&&t.querySelector("home-assistant-main"))&&t.shadowRoot)&&t.querySelector("app-drawer-layout partial-panel-resolver"))&&t.shadowRoot||t)&&t.querySelector("ha-panel-lovelace"))&&t.shadowRoot)&&t.querySelector("hui-root")){var e=t.lovelace;return e.current_view=t.___curView,e}return null}().setEditMode(!0),this._config=Object.assign(Object.assign({name:"Weather",forecast_type:"daily"},t),{section_order:null!==(e=t.section_order)&&void 0!==e?e:[...Zt]}),this._impliedKeys=new Set;const a=this._config,s=t=>{a[t]||(a[t]=a.weather_entity,this._impliedKeys.add(t))};a.weather_entity&&(De.some(t=>a[t])&&a.entity_forecast_icon_1||De.forEach(s),Pe.forEach(s),Pe.some(t=>a[t]&&a[t]!==a.weather_entity)||Ee.forEach(s)),a.entity_sun||(a.entity_sun="sun.sun",this._impliedKeys.add("entity_sun"))}get _stripForecastType(){var t;const e=null===(t=this._config)||void 0===t?void 0:t.forecast_type;return"hourly"===e?"daily":e}_needForecastSubscription(){return this._config&&this._config.weather_entity&&this._config.forecast_type&&"legacy"!==this._config.forecast_type}_unsubscribeForecastEvents(){this._subscribed&&(this._subscribed.then(t=>t(),()=>{}),this._subscribed=void 0)}async _subscribeForecastEvents(){if(this._unsubscribeForecastEvents(),!(this.isConnected&&this.hass&&this._config&&this._needForecastSubscription()))return;if(!this.hass||!this._config)return;const t=this._config.weather_entity,e=this.hass.states[t];if(!e||e===this._refusedFor)return;const i=this._stripForecastType,o=It(this.hass,t,i,t=>{this._forecastEvent=t});this._subscribed=o,o.catch(()=>{this._refusedFor=e,this._subscribed===o&&(this._subscribed=void 0)})}_unsubscribeHourly(){this._hourlySubscribed&&(this._hourlySubscribed.then(t=>t(),()=>{}),this._hourlySubscribed=void 0)}async _subscribeHourly(){var t;this._unsubscribeHourly();const e=null===(t=this._config)||void 0===t?void 0:t.entity_hourly;if(!(this.isConnected&&this.hass&&this._config&&e))return;const i=this.hass.states[e];if(!i||i===this._hourlyRefusedFor)return;const o=It(this.hass,e,"hourly",t=>{this._hourlyEvent=t});this._hourlySubscribed=o,o.catch(()=>{this._hourlyRefusedFor=i,this._hourlySubscribed===o&&(this._hourlySubscribed=void 0)})}get hourlyForecast(){var t,e,i,o;const n=null===(t=this._hourlyEvent)||void 0===t?void 0:t.forecast;if(!(null==n?void 0:n.length))return;const a=Number(null===(e=this._config)||void 0===e?void 0:e.hourly_forecast_hours),s=isFinite(a)&&a>0?Math.min(a,48):12,r=Date.now()-36e5,l=n.filter(t=>new Date(t.datetime).getTime()>=r),_=(l.length?l:n).slice(0,s),c=Number(null===(i=this._config)||void 0===i?void 0:i.hourly_forecast_step);if(!isFinite(c)||c<=1)return _;const d=Math.round(c);if(!0!==(null===(o=this._config)||void 0===o?void 0:o.option_hourly_group))return _.filter((t,e)=>e%d===0);const u=[];for(let t=0;t<_.length;t+=d)u.push(je._mergeHours(_.slice(t,t+d)));return u}static _firstDates(t,e){const i=new Set,o=[];for(const n of t){const t=new Date(n.datetime).toDateString();if(!i.has(t)){if(i.size>=e)break;i.add(t)}o.push(n)}return o}static _mergeHours(t){if(1===t.length)return t[0];const e=e=>t.map(t=>{const i=e(t);return null==i||""===i?NaN:Number(i)}).filter(t=>isFinite(t)),i=e(t=>t.precipitation),o=e(t=>t.precipitation_probability),n=e(t=>t.wind_speed),a=t=>Math.max(Me.indexOf(t),0),s=t.reduce((t,e)=>a(e.condition)>a(t.condition)?e:t);return Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},t[0]),void 0!==s.condition?{condition:s.condition}:{}),i.length?{precipitation:i.reduce((t,e)=>t+e,0)}:{}),o.length?{precipitation_probability:Math.max(...o)}:{}),n.length?{wind_speed:String(Math.max(...n))}:{})}connectedCallback(){super.connectedCallback(),this._fxBgRead=!1,this.hasUpdated&&this._config&&this.hass&&(this._subscribeForecastEvents(),this._subscribeHourly()),this.addEventListener("pointerdown",this._boundPointerDown),this.addEventListener("pointercancel",this._boundPointerCancel),this.addEventListener("click",this._boundCardClick)}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribeForecastEvents(),this._unsubscribeHourly(),this.removeEventListener("pointerdown",this._boundPointerDown),this.removeEventListener("pointercancel",this._boundPointerCancel),this.removeEventListener("click",this._boundCardClick),clearTimeout(this._pHoldTimer),clearTimeout(this._clickTimer)}shouldUpdate(t){if(!this._config)return!1;if(t.has("_config")||t.has("_forecastEvent"))return!0;if(t.has("hass"))return!0;const e=t.get("hass")||void 0;if(!e||e.themes!==this.hass.themes||e.locale!==this.hass.locale)return!0;if(!1===Object.keys(this._config).every(t=>null===t.match(/^entity_/)||e.states[this._config[t]]===this.hass.states[this._config[t]]))return!0;if(this._config.show_section_daily_forecast){const t=this._config.daily_forecast_days||5;for(const o of["entity_forecast_icon_1","entity_summary_1","entity_forecast_min_1","entity_forecast_max_1","entity_pop_1","entity_pos_1"])if(void 0!==this._config[o]&&null===this._config[o].match("^weather.")){const n=this._config[o].match(/(\d+)(?!.*\d)/g);if(n)for(var i=1;i<t;i++){const t=this._config[o].replace(/(\d+)(?!.*\d)/g,Number(n)+i);if(e.states[t]!==this.hass.states[t])return!0}}}return t.has("config")}updated(t){var e;if(super.updated(t),this.hass&&this._config){if(this._fxPlan){const t=this._fxPlan;null===(e=this.shadowRoot)||void 0===e||e.querySelectorAll(".fx").forEach(e=>function(t,e){if(!t)return;const i=(e,i)=>{t.querySelectorAll(e).forEach(t=>{const e=t.getAnimations;if("function"==typeof e)for(const o of e.call(t))void 0!==o.animationName&&o.playbackRate!==i&&(o.playbackRate=i)})};i(".fx-cloud",100/e.driftSeconds),e.rain&&i(".fx-rain",1/e.rain.fallSeconds),e.flash&&i(".fx-flash",10/e.flashSeconds),e.snow&&i(".fx-snow",10/e.snow.fallSeconds),e.hail&&i(".fx-hail",1.4/e.hail.fallSeconds)}(e,t))}this._fxPlan&&this._readFxBackground(),!t.has("_config")&&this._subscribed||this._subscribeForecastEvents(),!t.has("_config")&&this._hourlySubscribed||this._subscribeHourly(),this.renderRoot.querySelectorAll("li[data-slot]").forEach(t=>{const e=t;e.classList.toggle("slot-tappable",null!==this._slotTapEntity(e.dataset.slot||""))})}}firstUpdated(){this._resize(),this._attachObserver()}_attachObserver(){var t;this._resizeObserver||(this._resizeObserver=new ResizeObserver(function(t,e,i){var o;return void 0===i&&(i=!1),function(){var n=[].slice.call(arguments),a=this,s=i&&!o;clearTimeout(o),o=setTimeout(function(){o=null,i||t.apply(a,n)},e),s&&t.apply(a,n)}}(()=>this._resize(),250,!1)));(null===(t=this.shadowRoot)||void 0===t?void 0:t.querySelector("ha-card"))&&this._resizeObserver.observe(this)}_resize(){var t;if(!this.isConnected)return;const e=null===(t=this.shadowRoot)||void 0===t?void 0:t.querySelector("ha-card");e&&(this._cardWidth=e.getBoundingClientRect().width)}_checkForErrors(){this._error=[],Object.keys(this._config).forEach(t=>{if(null!==t.match(/^entity_/)){if(this._impliedKeys.has(t))return;void 0===this.hass.states[this._config[t]]&&this._error.push(`'${t}=${this._config[t]}' not found`)}});for(const t of["entity_forecast_icon_1","entity_summary_1","entity_forecast_min_1","entity_forecast_max_1","entity_pop_1","entity_pos_1","entity_extended_1"])if(!this._impliedKeys.has(t)&&void 0!==this._config[t])if(this._config[t].match("^weather.")){if(void 0===this.hass.states[this._config.weather_entity]){this._error.push("'weather_entity needs to be defined (not found).");break}if(this._config[t]!==this._config.weather_entity){this._error.push(`'${t} needs to be the same as weather_entity.`);break}const e=this.forecast1;if(void 0!==e){const i=new Date;switch(i.setDate(i.getDate()+1),t){case"entity_forecast_icon_1":this._forecastHasProp(e,i,"condition")||this._error.push(`'${t} attribute forecast[1].condition not found`);break;case"entity_forecast_min_1":this._forecastHasProp(e,i,"templow")||this._error.push(`'${t} attribute forecast[1].templow not found`);break;case"entity_forecast_max_1":this._forecastHasProp(e,i,"temperature")||this._error.push(`'${t} attribute forecast[1].temperature not found`);break;case"entity_pop_1":this._forecastHasProp(e,i,"precipitation_probability")||this._error.push(`'${t} attribute forecast[1].precipitation_probability not found`);break;case"entity_pos_1":this._forecastHasProp(e,i,"precipitation")||this._error.push(`'${t} attribute forecast[1].precipitation not found`)}}}else{this._config[t].match(/(\d+)(?!.*\d)/g)||this._error.push(`'${t}=${this._config[t]}' value needs to have a number`)}return void 0!==this._config.weather_entity&&(void 0!==this._config.forecast_type?["daily","hourly","twice_daily"].includes(this._config.forecast_type)||this._error.push("'forecast_type must be daily or twice_daily"):this._error.push("'forecast_type needs to be configured.")),0!==this._error.length}static _parseUpdateTime(t){if("string"!=typeof t)return null;const e=t.trim(),i=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];let o,n,a,s,r=0,l=0,_=0,c=0,d=null;const u="(\\d{2}):(\\d{2})(?::(\\d{2})(?:[.,](\\d+))?)?";if(s=e.match(new RegExp(`^(\\d{4})-(\\d{2})-(\\d{2})(?:[T ]${u}\\s?(Z|[+-]\\d{2}(?::?\\d{2})?)?)?$`,"i"))){if([o,n,a]=[+s[1],+s[2],+s[3]],void 0===s[4])d=0;else if([r,l,_]=[+s[4],+s[5],void 0===s[6]?0:+s[6]],c=void 0===s[7]?0:Math.floor(1e3*Number(`0.${s[7]}`)),void 0!==s[8])if(/^z$/i.test(s[8]))d=0;else{const t=s[8].match(/^([+-])(\d{2}):?(\d{2})?$/);if(!t)return null;const e=+t[2],i=void 0===t[3]?0:+t[3];if(e>14||i>59)return null;d=("-"===t[1]?-1:1)*(60*e+i)}}else if(s=e.match(new RegExp(`^(\\d{1,2})\\.(\\d{1,2})\\.(\\d{4}),?\\s+${u}$`)))[a,n,o,r,l]=[+s[1],+s[2],+s[3],+s[4],+s[5]],_=void 0===s[6]?0:+s[6];else if(s=e.match(new RegExp(`^(\\d{4})/(\\d{1,2})/(\\d{1,2})\\s+${u}$`)))[o,n,a,r,l]=[+s[1],+s[2],+s[3],+s[4],+s[5]],_=void 0===s[6]?0:+s[6];else{if(!(s=e.match(/^(?:mon|tue|wed|thu|fri|sat|sun) ([a-z]{3}) (\d{1,2}) (\d{4}) (\d{2}):(\d{2}):(\d{2}) GMT([+-])(\d{2})(\d{2})(?: \(.*\))?$/i)))return null;if(n=i.indexOf(s[1].toLowerCase())+1,0===n)return null;[a,o,r,l,_]=[+s[2],+s[3],+s[4],+s[5],+s[6]],d=("-"===s[7]?-1:1)*(60*+s[8]+ +s[9])}const h=n>=1&&n<=12?new Date(Date.UTC(o,n,0)).getUTCDate():0;if(a<1||a>h||r>23||l>59||_>59)return null;const p=null===d?new Date(o,n-1,a,r,l,_,c).getTime():Date.UTC(o,n-1,a,r,l,_,c)-6e4*d;return isNaN(p)?null:new Date(p)}_renderUpdateTime(){const t=this._config.entity_update_time?this.hass.states[this._config.entity_update_time]:void 0;if(t&&void 0!==t.state){let e=t.state;!0===this._config.update_time_use_attr&&(e=void 0!==this._config.update_time_name_attr?this._config.update_time_name_attr.toLowerCase().split(".").reduce((t,e)=>void 0!==t?t[e]:void 0,t.attributes):void 0);const i=je._parseUpdateTime(e);if(i)switch(this.timeFormat){case"12hour":return L`${i.toLocaleString(this.locale||navigator.language,{hour:"numeric",minute:"2-digit",hour12:!0}).replace(" ","")+", "+this._formatDate(i)}`;case"24hour":return L`${i.toLocaleString(this.locale||navigator.language,{hour:"2-digit",minute:"2-digit",hour12:!1})+", "+this._formatDate(i)}`;case"system":return L`${i.toLocaleTimeString(this.locale||navigator.language,{timeStyle:"short"}).replace(" ","")+", "+this._formatDate(i)}`}}return L`---`}get _bigIconClass(){var t,e;const i=null!==(e=null===(t=this._config)||void 0===t?void 0:t.icon_pack)&&void 0!==e?e:"";return"meteocons-fill"===i?"big-icon meteocons meteocons-fill":"meteocons-line"===i?"big-icon meteocons meteocons-line":i.startsWith("meteocons")?"big-icon meteocons":"big-icon"}_renderCompleteOverviewSection(){var t,e,i;if(!1===(null===(t=this._config)||void 0===t?void 0:t.show_section_overview))return L``;const o=this._weatherIcon(this.forecastIcon),n={href:this._getIconUrl(o)},a="unknown"!==o?"":`Unknown condition\n${this.forecastIcon}`,s="unknown"!==o?L``:L`<div class="unknown-forecast">${this.forecastIcon}</div>`,r=L`<div class="${this._bigIconClass}"><img src="${this._iconSrc(n.href)}" data-icon="${n.href}" width="100%" height="100%" title="${a}"></div>`,l=L`
      <div class="current-temp${this._overviewTapEntity("temperature")?" overview-tappable":""}"
           @click=${this._overviewClick} data-overview="temperature">
        <div class="temp" id="current-temp-text">${this.currentTemperature}</div>
        <div class="unit-temp-big">${this.getUOM("temperature")}</div>
      </div>
    `,_=this.currentApparentTemperature,c=""!=_?L`
      <div class="apparent-temp${this._overviewTapEntity("apparent")?" overview-tappable":""}"
           @click=${this._overviewClick} data-overview="apparent">
        <div class="apparent">${this.localeTextFeelsLike}&nbsp;${_}</div>
        <div class="unit-temp-small"> ${this.getUOM("temperature")}</div>
      </div>
      ${this.comfortFromDewPoint?L`<div class="comfort-row"><div class="comfort">${this.comfortFromDewPoint}</div></div>`:L``}
    `:L``,d=!0===this._config.option_show_overview_separator?L`<hr class=line>`:"";this._forecastSplit=null;const u=null!==(e=this.sagerForecastText)&&void 0!==e?e:this.localForecastText,h=null!==u?this._forecastSplit:null,p=null!==u?L`<div class="forecast-text">${h?h.main:u}${(null==h?void 0:h.details)?L`<div class="forecast-details">${h.details}</div>`:""}</div>`:this._config.entity_summary&&this.hass.states[this._config.entity_summary]?null!==(i=L`<div class="forecast-text">${this.hassExtended.formatEntityState(this.hass.states[this._config.entity_summary])}</div>`)&&void 0!==i?i:L`<div class="forecast-text">---</div>`:L``;return L`
      <div class="overview-section section${this._fxHost("overview")}">${this._fxLayer("overview")}
        ${this._config.text_card_title?L`<div class="card-header">${this._config.text_card_title}</div>`:L``}
        ${this._config.text_card_title_2?L`<div class="card-header">${this._config.text_card_title_2}</div>`:L``}
        ${this._config.entity_update_time?L`<div class="updated">${this._config.text_update_time_prefix?this._config.text_update_time_prefix+" ":""}${this._renderUpdateTime()}</div>`:L``}
        <div class="overview-top">
          <div class="top-left">${r}${s}</div>
          <div class="currentTemps">${l}${c}</div>
        </div>
        ${p}
        ${d}
      </div>
    `}_renderObservationsOverviewSection(){var t;if(!1===(null===(t=this._config)||void 0===t?void 0:t.show_section_overview))return L``;const e=this._cardWidth>=344?" stacked":"",i=L`
      <div class="current-temp${this._overviewTapEntity("temperature")?" overview-tappable":""}"
           @click=${this._overviewClick} data-overview="temperature">
        <div class="temp" id="current-temp-text">${this.currentTemperature}</div>
        <div class="unit-temp-big">${this.getUOM("temperature")}</div>
      </div>
    `,o=this.currentApparentTemperature,n=""!=o?L`
      <div class="apparent-temp${this._overviewTapEntity("apparent")?" overview-tappable":""}"
           @click=${this._overviewClick} data-overview="apparent">
        <div class="apparent">${this.localeTextFeelsLike}&nbsp;${o}</div>
        <div class="unit-temp-small"> ${this.getUOM("temperature")}</div>
      </div>
      ${this.comfortFromDewPoint?L`<div class="comfort-row"><div class="comfort">${this.comfortFromDewPoint}</div></div>`:L``}
    `:L``,a=!0===this._config.option_show_overview_separator?L`<hr class=line>`:"";return L`
      <!-- one layer of effects, behind the temperatures: on the title too, it was a second layer, and the host's position:relative undid stacked -->
      <div class="overview-section section${e}">
        ${this._config.text_card_title?L`<div class="card-header">${this._config.text_card_title}</div>`:L``}
        ${this._config.text_card_title_2?L`<div class="card-header">${this._config.text_card_title_2}</div>`:L``}
        ${this._config.entity_update_time?L`<div class="updated">${this._config.text_update_time_prefix?this._config.text_update_time_prefix+" ":""}${this._renderUpdateTime()}</div>`:L``}
      </div>
      <div class="overview-section section${this._fxHost("overview")}">${this._fxLayer("overview")}
        <div class="overview-top">
          <div class="top-left-obs"></div>
          <div class="currentTemps">${i}${n}</div>
        </div>
        ${a}
      </div>
    `}_renderTitleOnlyOverviewSection(){var t;if(!1===(null===(t=this._config)||void 0===t?void 0:t.show_section_overview))return L``;const e=!0===this._config.option_show_overview_separator?L`<hr class=line>`:"";return L`
      <div class="overview-section section">
        ${this._config.text_card_title?L`<div class="card-header">${this._config.text_card_title}</div>`:L``}
        ${this._config.text_card_title_2?L`<div class="card-header">${this._config.text_card_title_2}</div>`:L``}
        ${this._config.entity_update_time?L`<div class="updated">${this._config.text_update_time_prefix?this._config.text_update_time_prefix+" ":""}${this._renderUpdateTime()}</div>`:L``}
        ${e}
      </div>
    `}_renderForecastOverviewSection(){var t,e,i;if(!1===(null===(t=this._config)||void 0===t?void 0:t.show_section_overview))return L``;const o=this._weatherIcon(this.forecastIcon),n={href:this._getIconUrl(o)},a="unknown"!==o?"":`Unknown condition\n${this.forecastIcon}`,s="unknown"!==o?L``:L`<div class="unknown-forecast">${this.forecastIcon}</div>`,r=L`<div class="${this._bigIconClass}"><img src="${this._iconSrc(n.href)}" data-icon="${n.href}" width="100%" height="100%" title="${a}"></div>`,l=!0===this._config.option_show_overview_separator?L`<hr class=line>`:"";this._forecastSplit=null;const _=null!==(e=this.sagerForecastText)&&void 0!==e?e:this.localForecastText,c=null!==_?this._forecastSplit:null,d=null!==_?L`<div class="forecast-text-right">${c?c.main:_}${(null==c?void 0:c.details)?L`<div class="forecast-details">${c.details}</div>`:""}</div>`:this._config.entity_summary&&this.hass.states[this._config.entity_summary]?null!==(i=L`<div class="forecast-text-right">${this.hassExtended.formatEntityState(this.hass.states[this._config.entity_summary])}</div>`)&&void 0!==i?i:L`<div class="forecast-text-right">---</div>`:L``;return L`
      <div class="overview-section section${this._fxHost("overview")}">${this._fxLayer("overview")}
        ${this._config.text_card_title?L`<div class="card-header">${this._config.text_card_title}</div>`:L``}
        ${this._config.text_card_title_2?L`<div class="card-header">${this._config.text_card_title_2}</div>`:L``}
        ${this._config.entity_update_time?L`<div class="updated">${this._config.text_update_time_prefix?this._config.text_update_time_prefix+" ":""}${this._renderUpdateTime()}</div>`:L``}
        <div class="overview-top">
          <div class="top-left">${r}${s}</div>
          ${d}
        </div>
        ${l}
      </div>
    `}_getCardSizeOverviewSection(){var t=0;if(!1!==this._config.show_section_overview){if("observations"===this._config.overview_layout)return 76;t=16,t+=void 0!==this._config.text_card_title?20:0,t+=void 0!==this._config.text_card_title_2?20:0,t+=void 0!==this._config.entity_update_time?20:0,"title only"!==this._config.overview_layout&&(t+="forecast"===this._config.overview_layout||void 0===this._config.entity_summary&&!0!==this._config.option_local_forecast?120:145)}return t}_renderOverviewSection(){var t;if(!1===(null===(t=this._config)||void 0===t?void 0:t.show_section_overview))return L``;switch(this._config.overview_layout||"complete"){case"observations":return this._renderObservationsOverviewSection();case"forecast":return this._renderForecastOverviewSection();case"title only":return this._renderTitleOnlyOverviewSection();default:return this._renderCompleteOverviewSection()}}_getCardSizeExtendedSection(){var t=0;return!1!==this._config.show_section_extended&&(t+=16,t+=this._config.entity_extended?40:0,t+=void 0!==this._config.entity_todays_uv_forecast||void 0!==this._config.entity_todays_fire_danger?20:0),t}_lightningDistance(){var t,e,i,o,n;const a=null===(t=this._config)||void 0===t?void 0:t.entity_lightning_distance;if(!a)return null;const s=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[a];if(!s||"unknown"===s.state||"unavailable"===s.state)return null;const r=Number(s.state);if(!isFinite(r))return null;const l=null!==(n=null===(o=s.attributes)||void 0===o?void 0:o.unit_of_measurement)&&void 0!==n?n:"km",_=ke(l),c=Number(this._config.option_lightning_max_distance);return r>(isFinite(c)&&c>0?c:50/_)?null:{distance:r,km:r*_,unit:l}}get _warningStyle(){var t;return"classic"===(null===(t=this._config)||void 0===t?void 0:t.option_warning_style)?"classic":"soft"}_renderLightningWarning(){const t=this._lightningDistance();if(null===t)return L``;const{distance:e,km:i,unit:o}=t,n=i<=15?"4":i<=30?"3":"2",a={2:"#ffc107",3:"#ff9800",4:"#f44336"}[n],s={2:"255, 193, 7",3:"255, 152, 0",4:"244, 67, 54"}[n],r={2:"0.16",3:"0.24",4:"0.34"}[n],l="4"===n?"warning-row level-red":"3"===n?"warning-row level-orange":"warning-row";let _="";const c=this._config.entity_lightning_azimuth,d=c?this.hass.states[c]:void 0,u=d?Number(d.state):NaN;if(isFinite(u)){_=` ${ee(this.locale)[Math.round((u%360+360)%360/22.5)%16]}`}const h=`${Qt(this.locale,"type_3")} ${Math.round(e)} ${o}${_}`;return"classic"===this._warningStyle?L`
        <div class="${l}" style="border-left-color: ${a}; background: rgba(${s}, ${r});">
          <ha-icon class="warning-icon" style="color: ${a};" icon="mdi:flash"></ha-icon>
          <div class="warning-text">${h}</div>
        </div>
      `:"2"===n?L`
        <div class="warning-pill" style="--sev: ${a};" role="status" aria-label="${h}" title="${h}">
          <ha-icon class="warning-icon" icon="mdi:flash"></ha-icon>
          <span>${Math.round(e)} ${o}${_}</span>
        </div>
      `:L`
      <div class="${l} soft" style="--sev: ${a};">
        <ha-icon class="warning-icon" icon="mdi:flash"></ha-icon>
        <div class="warning-text">${h}</div>
      </div>
    `}_renderWarningsSection(){var t;if(!1===(null===(t=this._config)||void 0===t?void 0:t.show_section_warnings))return L``;const e=this._renderLightningWarning(),i=this._renderAirWarning(),o=this._renderProviderWarning();return L`${e}${i}${o}`}_renderProviderWarning(){var t,e,i,o,n,a,s,r,l,_,c,d,u,h;const p=this._config.entity_warning;if(!p)return L``;const m=this.hass.states[p];if(!m||"on"!==m.state)return L``;const g=m.attributes,v=String(null!==(t=g.awareness_type)&&void 0!==t?t:"").split(";")[0].trim(),y=String(null!==(e=g.awareness_level)&&void 0!==e?e:"").split(";").map(t=>t.trim()),f=y[0],w=null!==(i={2:"#ffc107",3:"#ff9800",4:"#f44336"}[f])&&void 0!==i?i:"var(--warning-color, #ffc107)",b=null!==(o={2:"255, 193, 7",3:"255, 152, 0",4:"244, 67, 54"}[f])&&void 0!==o?o:"255, 193, 7",k=null!==(n={2:"0.16",3:"0.24",4:"0.34"}[f])&&void 0!==n?n:"0.16",x="4"===f?"warning-row level-red":"3"===f?"warning-row level-orange":"warning-row",$=null!==(a=ue[v])&&void 0!==a?a:"mdi:alert",z=Qt(this.locale,`type_${v}`),S=z||String(null!==(r=null!==(s=g.event)&&void 0!==s?s:g.headline)&&void 0!==r?r:m.state),j=Qt(this.locale,`level_${f}`)||y[1]||"",P=z?function(t){if(!t)return[];const e=new Set;for(const[i,o]of ce)o.test(t)&&e.add(i);return e.has(10)||e.has(2)||!de.test(t)||e.add(10),[...e].sort((t,e)=>t-e)}(`${null!==(l=g.event)&&void 0!==l?l:""} ${null!==(_=g.headline)&&void 0!==_?_:""}`).filter(t=>{return!((e=Number(v))===(i=t)||(13===e?10===i||12===i:!(11!==e&&12!==e||11!==i&&12!==i)));var e,i}).slice(0,2):[],E=Qt(this.locale,"join")||" + ",M=!!j&&"yes"===Qt(this.locale,"lower_after_level"),D=[{text:S,ours:!!z},...P.map(t=>({text:Qt(this.locale,`type_${t}`),ours:!0}))].map(t=>M&&t.ours?t.text.charAt(0).toLocaleLowerCase(this.locale)+t.text.slice(1):t.text),N="+"===E.trim()||D.length<2?D.join(E):`${D.slice(0,-1).join(", ")}${E}${D[D.length-1]}`,V=j?`${j}: ${N}`:N,C=P.length>0?" multi":"";let T="";if(!1!==this._config.option_warning_show_expiry&&g.expires){const t=new Date(g.expires);isNaN(t.getTime())||(T=`${Qt(this.locale,"until")} ${t.toLocaleString(this.locale,{weekday:"short",hour:"2-digit",minute:"2-digit"})}`)}return"soft"===this._warningStyle?L`
        <div class="${x}${C} soft" style="--sev: ${w};" title="${String(null!==(d=null!==(c=g.description)&&void 0!==c?c:g.instruction)&&void 0!==d?d:"")}">
          <ha-icon class="warning-icon" icon="${$}"></ha-icon>
          ${P.map(t=>{var e;return L`<ha-icon class="warning-icon" icon="${null!==(e=ue[String(t)])&&void 0!==e?e:"mdi:alert"}"></ha-icon>`})}
          <div class="warning-text">${V}</div>
          ${T?L`<div class="warning-expiry">${T}</div>`:L``}
        </div>
      `:L`
      <div class="${x}${C}" style="border-left-color: ${w}; background: rgba(${b}, ${k});"
           title="${String(null!==(h=null!==(u=g.description)&&void 0!==u?u:g.instruction)&&void 0!==h?h:"")}">
        <ha-icon class="warning-icon" style="color: ${w};" icon="${$}"></ha-icon>
        ${P.map(t=>{var e;return L`<ha-icon class="warning-icon" style="color: ${w};" icon="${null!==(e=ue[String(t)])&&void 0!==e?e:"mdi:alert"}"></ha-icon>`})}
        <div class="warning-text">${V}</div>
        ${T?L`<div class="warning-expiry">${T}</div>`:L``}
      </div>
    `}_renderExtendedSection(){var t,e;if(!1===(null===(t=this._config)||void 0===t?void 0:t.show_section_extended)||void 0===this._config.entity_extended&&void 0===this._config.entity_todays_uv_forecast&&void 0===this._config.entity_todays_fire_danger)return L``;const i=this._config.entity_extended||"";var o=[];if(void 0!==this.hass.states[i])if(null===(e=this._config.entity_extended)||void 0===e?void 0:e.match("^weather.")){const t=this.forecast1;var n;if(void 0!==t)n=void 0,!0===this._config.extended_use_attr?void 0!==this._config.extended_name_attr&&(n=t[0][this._config.extended_name_attr]):n="extended_use_attr: - must be set to true when entity_extended is set to a weather entity",void 0!==n&&o.push(L`${n}`)}else if(!0===this._config.extended_use_attr){if(void 0!==this._config.extended_name_attr){const t=this._config.extended_name_attr.toLowerCase().split(".").reduce((t,e)=>void 0!==t?t[e]:void 0,this.hass.states[i].attributes);void 0!==t&&o.push(L`${t}`)}}else if(void 0!==this.hass.states[i]){const t=this.hass.states[i].state;"unknown"!==t&&"unavailable"!==t&&o.push(L`${t}`)}const a=this._config.entity_todays_uv_forecast,s=a&&this.hass.states[a]?this.hass.states[a].state:void 0;void 0!==s&&"unknown"!==s&&"unavailable"!==s&&o.push(L`${s}`);const r=this._config.entity_todays_fire_danger,l=r&&this.hass.states[r]?this.hass.states[r].state:void 0;void 0!==l&&"unknown"!==l&&"unavailable"!==l&&o.push(L`${l}`);const _=!1!==this._config.option_extended_separator?o.flatMap((t,e)=>0===e?[t]:[L`<br>`,t]):o.flatMap((t,e)=>0===e?[t]:[L` `,t]);return L`
      <div class="extended-section section">
        <div class="f-extended">
          ${_}
        </div>
      </div>
    `}_getCardSizeSlotsSection(){var t=0;if(!1!==this._config.show_section_slots){var e=["l1","l2","l3","l4","l5","l6","l7","l8"].filter(t=>this._slotCounted(t)).length,i=["r1","r2","r3","r4","r5","r6","r7","r8"].filter(t=>this._slotCounted(t)).length;t+=16+24*Math.max(e,i)}return t}_renderSlotsSection(){var t;if(!1===(null===(t=this._config)||void 0===t?void 0:t.show_section_slots))return L``;var e=!0===this._config.use_old_column_format?L`
      <div>
        <ul class="variations-ugly">
          <li>
            <ul class="slot-list" @click=${this._slotClick}>${this.slotL1}${this.slotL2}${this.slotL3}${this.slotL4}${this.slotL5}${this.slotL6}${this.slotL7}${this.slotL8}</ul>
          </li>
          <li>
            <ul class="slot-list" @click=${this._slotClick}>${this.slotR1}${this.slotR2}${this.slotR3}${this.slotR4}${this.slotR5}${this.slotR6}${this.slotR7}${this.slotR8}</ul>
          </li>
        </ul>
      </div>
    `:L`
      <div>
        <ul class="variations">
          <li class="slot-list-item-1">
            <ul class="slot-list" @click=${this._slotClick}>
              ${this.slotL1}${this.slotL2}${this.slotL3}${this.slotL4}${this.slotL5}${this.slotL6}${this.slotL7}${this.slotL8}
            </ul>
          </li>
          <li>
            <ul class="slot-list" @click=${this._slotClick}>
              ${this.slotR1}${this.slotR2}${this.slotR3}${this.slotR4}${this.slotR5}${this.slotR6}${this.slotR7}${this.slotR8}
            </ul>
          </li>
        </ul>
      </div>
    `;return L`
      <div class="slot-section section">${e}</div>
    `}_renderHorizontalDailyForecastSection(){var t,e,i,o,n,a,s,r,l,_,c,d,u,h,p,m,g,v;const y=[],f=this._config.daily_forecast_days||5;for(var w=0;w<f;w++){const N=new Date;var b,k,x;if(N.setDate(N.getDate()+w+(this._config.option_show_current_day?0:1)),null===(t=this._config.entity_forecast_icon_1)||void 0===t?void 0:t.match("^weather.")){const t=this._config.entity_forecast_icon_1;var $;if(void 0!==this.forecast1&&($=this._getForecastPropFromWeather(this.forecast1,N,"condition")),void 0===$)break;const e={href:this._getIconUrl(t&&$?this._weatherIcon($):"unknown",!0)};b=L`<li class="f-slot-horiz-icon"><i class="icon" data-icon="${e.href}" style="background: none, url(&quot;${this._iconSrc(e.href)}&quot;) no-repeat; background-size: contain;"></i></li>`}else{var z=!!this._config.entity_forecast_icon_1&&this._config.entity_forecast_icon_1.match(/(\d+)(?!.*\d)/g);const t=this._config.entity_forecast_icon_1?this._config.entity_forecast_icon_1.replace(/(\d+)(?!.*\d)/g,String(Number(z)+w)):void 0;if(void 0===t||void 0===this.hass.states[t])break;const e={href:this._getIconUrl(t&&this.hass.states[t]?this._weatherIcon(this.hass.states[t].state):"unknown",!0)};b=L`<i class="icon" data-icon="${e.href}" style="background: none, url(&quot;${this._iconSrc(e.href)}&quot;) no-repeat; background-size: contain;"></i>`}(null===(e=this._config.entity_forecast_max_1)||void 0===e?void 0:e.match("^weather."))?void 0!==this.forecast1&&(k=this._getForecastPropFromWeather(this.forecast1,N,"temperature")):k=(z=!!this._config.entity_forecast_max_1&&this._config.entity_forecast_max_1.match(/(\d+)(?!.*\d)/g))&&this._config.entity_forecast_max_1?this.hass.states[this._config.entity_forecast_max_1.replace(/(\d+)(?!.*\d)/g,String(Number(z)+w))].state:void 0,(null===(i=this._config.entity_forecast_min_1)||void 0===i?void 0:i.match("^weather."))?void 0!==this.forecast1&&(x=this._getForecastPropFromWeather(this.forecast1,N,"templow")):x=(z=!!this._config.entity_forecast_min_1&&this._config.entity_forecast_min_1.match(/(\d+)(?!.*\d)/g))&&this._config.entity_forecast_min_1?this.hass.states[this._config.entity_forecast_min_1.replace(/(\d+)(?!.*\d)/g,String(Number(z)+w))].state:void 0;const V=L`<div class="unit-temp-small">${this.getUOM("temperature")}</div>`,C=!0===this._config.old_daily_format?L`
          <li class="f-slot-horiz-text">
            <span>
              <div class="slot-text highTemp">${k?Number(k).toLocaleString(this.locale,{minimumFractionDigits:this._config.option_forecast_decimals?1:0,maximumFractionDigits:this._config.option_forecast_decimals?1:0}):"---"}</div>
              ${V}
            </span>
          </li>
          <li class="f-slot-horiz-text">
            <span>
              <div class="slot-text lowTemp">${x?Number(x).toLocaleString(this.locale,{minimumFractionDigits:this._config.option_forecast_decimals?1:0,maximumFractionDigits:this._config.option_forecast_decimals?1:0}):"---"}</div>
              ${V}
            </span>
          </li>`:"highlow"===this._config.tempformat?L`
            <li class="f-slot-horiz-text">
              <span>
                <div class="slot-text highTemp">${k?Number(k).toLocaleString(this.locale,{minimumFractionDigits:this._config.option_forecast_decimals?1:0,maximumFractionDigits:this._config.option_forecast_decimals?1:0}):"---"}</div>
                <div class="slot-text slash">/</div>
                <div class="slot-text lowTemp">${x?Number(x).toLocaleString(this.locale,{minimumFractionDigits:this._config.option_forecast_decimals?1:0,maximumFractionDigits:this._config.option_forecast_decimals?1:0}):"---"}</div>
                ${V}
              </span>
            </li>`:L`
            <li class="f-slot-horiz-text">
              <span>
                <div class="slot-text lowTemp">${x?Number(x).toLocaleString(this.locale,{minimumFractionDigits:this._config.option_forecast_decimals?1:0,maximumFractionDigits:this._config.option_forecast_decimals?1:0}):"---"}</div>
                <div class="slot-text slash">/</div>
                <div class="slot-text highTemp">${k?Number(k).toLocaleString(this.locale,{minimumFractionDigits:this._config.option_forecast_decimals?1:0,maximumFractionDigits:this._config.option_forecast_decimals?1:0}):"---"}</div>
                ${V}
              </span>
            </li>
          `;var S,j,P;if(null===(o=this._config.entity_pop_1)||void 0===o?void 0:o.match("^weather.")){const t=this._config.entity_pop_1;var E;void 0!==this.forecast1&&(E=this._getForecastPropFromWeather(this.forecast1,N,"precipitation_probability")),S=t&&!1!==this._config.option_show_forecast_pop?L`<li class="f-slot-horiz-text"><span><div class="slot-text pop">${this.hass.states[t]?Ce(E):"---"}</div><div class="unit">%</div></span></li>`:L``}else{const t=(z=!!this._config.entity_pop_1&&this._config.entity_pop_1.match(/(\d+)(?!.*\d)/g))&&this._config.entity_pop_1?this._config.entity_pop_1.replace(/(\d+)(?!.*\d)/g,String(Number(z)+w)):void 0;S=z&&!1!==this._config.option_show_forecast_pop?L`<li class="f-slot-horiz-text"><span><div class="slot-text pop">${t&&this.hass.states[t]?Ce(this.hass.states[t].state):"---"}</div><div class="unit">%</div></span></li>`:L``}if(null===(n=this._config.entity_pos_1)||void 0===n?void 0:n.match("^weather.")){const t=this._config.entity_pos_1;var M;void 0!==this.forecast1&&(M=this._getForecastPropFromWeather(this.forecast1,N,"precipitation")),j=t?L`<li class="f-slot-horiz-text"><span><div class="pos">${this.hass.states[t]&&void 0!==M?this._localNumber(M):"---"}</div><div class="unit">${this._precipUnit(t)}</div></span></li>`:L``}else{const t=(z=!!this._config.entity_pos_1&&this._config.entity_pos_1.match(/(\d+)(?!.*\d)/g))&&this._config.entity_pos_1?this._config.entity_pos_1.replace(/(\d+)(?!.*\d)/g,String(Number(z)+w)):void 0;j=z?L`<li class="f-slot-horiz-text"><span><div class="pos">${t&&this.hass.states[t]?this._localNumber(this.hass.states[t].state):"---"}</div><div class="unit">${this._precipUnit(t)}</div></span></li>`:L``}if(null===(a=this._config.entity_summary_1)||void 0===a?void 0:a.match("^weather.")){const t=this._config.entity_summary_1;var D;void 0!==this.forecast1&&(D=null!==(s=this._getForecastPropFromWeather(this.forecast1,N,"detailed_description"))&&void 0!==s?s:this._getForecastPropFromWeather(this.forecast1,N,"condition"));const e=(this._config.option_show_current_day?0:1)+w,i=this.forecast1&&this.forecast1[e],o=this.constructor.COMPASS_DEG,n=null==i?void 0:i.wind_bearing;let a=null;if(null!=n){const t=Number(n);a=isNaN(t)?null!==(r=o[String(n).toUpperCase().trim()])&&void 0!==r?r:null:t}const u=N?N.toLocaleDateString(this.locale,{weekday:"long",month:"short",day:"numeric"}):"",h=this.hass.states[t]&&void 0!==D?kt(this.hass.localize,D):"",p=this._config.entity?this.hass.states[this._config.entity]:null,m=this._buildTooltipRows({date:u,condition:h,maxT:null!==(l=Ve(null==i?void 0:i.temperature))&&void 0!==l?l:null,minT:null!==(_=Ve(null==i?void 0:i.templow))&&void 0!==_?_:null,precip:null!==(c=Ve(null==i?void 0:i.precipitation))&&void 0!==c?c:null,windSpeed:void 0!==Ve(null==i?void 0:i.wind_speed)?Math.round(Ve(null==i?void 0:i.wind_speed)):null,windBearDeg:a,uomPrecip:(null===(d=null==p?void 0:p.attributes)||void 0===d?void 0:d.precipitation_unit)||this.getUOM("precipitation"),uomWind:this._getWindUnit()});P=L`<div class="fcasttooltipblock" id="fcast-summary-${w}" style="width:${100*f}%;left:-${100*w}%;">${St(m)}<span style="content:'';position:absolute;top:100%;left:${100/f/2+w*(100/f)}%;margin-left:-7.5px;border-width:7.5px;border-style:solid;border-color:#FFA100 transparent transparent transparent;"></span></div>`}else{const t=(z=!!this._config.entity_summary_1&&this._config.entity_summary_1.match(/(\d+)(?!.*\d)/g))&&this._config.entity_summary_1?this._config.entity_summary_1.replace(/(\d+)(?!.*\d)/g,String(Number(z)+w)):void 0,e=(this._config.option_show_current_day?0:1)+w,i=this.forecast1&&this.forecast1[e],o=this.constructor.COMPASS_DEG,n=null==i?void 0:i.wind_bearing;let a=null;if(null!=n){const t=Number(n);a=isNaN(t)?null!==(u=o[String(n).toUpperCase().trim()])&&void 0!==u?u:null:t}const s=N?N.toLocaleDateString(this.locale,{weekday:"long",month:"short",day:"numeric"}):"",r=this._config.option_tooltips&&t&&this.hass.states[t]?this._config.summary_1_use_attr&&this._config.summary_1_name_attr?null!==(h=this.hass.states[t].attributes[this._config.summary_1_name_attr])&&void 0!==h?h:"":this.hass.states[t].state:"",l=this._config.entity?this.hass.states[this._config.entity]:null,_=this._buildTooltipRows({date:s,condition:r,maxT:null!==(p=Ve(null==i?void 0:i.temperature))&&void 0!==p?p:null,minT:null!==(m=Ve(null==i?void 0:i.templow))&&void 0!==m?m:null,precip:null!==(g=Ve(null==i?void 0:i.precipitation))&&void 0!==g?g:null,windSpeed:void 0!==Ve(null==i?void 0:i.wind_speed)?Math.round(Ve(null==i?void 0:i.wind_speed)):null,windBearDeg:a,uomPrecip:(null===(v=null==l?void 0:l.attributes)||void 0===v?void 0:v.precipitation_unit)||this.getUOM("precipitation"),uomWind:this._getWindUnit()});P=L`<div class="fcasttooltipblock" id="fcast-summary-${w}" style="width:${100*f}%;left:-${100*w}%;">${St(_)}<span style="content:'';position:absolute;top:100%;left:${100/f/2+w*(100/f)}%;margin-left:-7.5px;border-width:7.5px;border-style:solid;border-color:#FFA100 transparent transparent transparent;"></span></div>`}y.push(L`
        <div class="day-horiz fcasttooltip">
          <ul class="f-slot-horiz">
            <li class="f-slot-horiz-text"><span class="${!0===this._config.option_daily_forecast_date?"dayname dayname-with-date":"dayname"}">${N?N.toLocaleDateString(this.locale,{weekday:"short"}):"---"}${!0===this._config.option_daily_forecast_date&&N?L` ${N.toLocaleDateString(this.locale,{day:"numeric",month:"numeric"})}`:""}</span></li>
            ${b}
            ${this._config.option_show_temperature_chart?L``:C}
            ${S}
            ${this._config.option_show_precipitation_chart?L``:j}
            ${!0===this._config.option_show_forecast_wind?(()=>{var t;const e=(this._config.option_show_current_day?0:1)+w,i=this.forecast1&&this.forecast1[e];if(!i||void 0===Ve(i.wind_speed))return L``;const o=Math.round(Ve(i.wind_speed)),n=this.constructor.COMPASS_DEG;let a=null;if(void 0!==i.wind_bearing&&null!==i.wind_bearing){const e=Number(i.wind_bearing);if(isNaN(e)){a=null!==(t=n[String(i.wind_bearing).toUpperCase().trim()])&&void 0!==t?t:null}else a=e}const s=null!==a&&isFinite(Number(a))?`<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 10 10" style="transform:rotate(${(Number(a)+180)%360}deg);display:inline-block;vertical-align:middle;margin-right:1px;"><polygon points="5,0 8.5,9 5,6.5 1.5,9" fill="currentColor"/></svg>`:"";return L`<li class="f-slot-horiz-text"><span>${St(s)}${o}</span></li>`})():L``}

          </ul>
          ${P}
        </div>
      `)}return L`
      <div class="daily-forecast-horiz-section section">
        ${y}
      </div>
    `}_renderVerticalDailyForecastSection(){var t,e,i,o,n,a,s;const r=[],l=this._config.daily_forecast_days||5;for(var _=0;_<l;_++){const l=new Date;var c,d,u,h,p,m,g;if(l.setDate(l.getDate()+_+(this._config.option_show_current_day?0:1)),null===(t=this._config.entity_forecast_icon_1)||void 0===t?void 0:t.match("^weather.")){const t=this._config.entity_forecast_icon_1;if(void 0!==this.forecast1&&(g=this._getForecastPropFromWeather(this.forecast1,l,"condition")),void 0===g)break;const e={href:this._getIconUrl(t&&g?this._weatherIcon(g):"unknown",!0)};c=L`<i class="icon" data-icon="${e.href}" style="background: none, url(&quot;${this._iconSrc(e.href)}&quot;) no-repeat; background-size: contain;"></i><br>`}else{var v=!!this._config.entity_forecast_icon_1&&this._config.entity_forecast_icon_1.match(/(\d+)(?!.*\d)/g);const t=v&&this._config.entity_forecast_icon_1?this._config.entity_forecast_icon_1.replace(/(\d+)(?!.*\d)/g,String(Number(v)+_)):void 0;if(!t||void 0===this.hass.states[t]||"unknown"===this.hass.states[t].state)break;const e={href:this._getIconUrl(void 0!==this.hass.states[t]?this._weatherIcon(this.hass.states[t].state):"unknown",!0)};c=L`<i class="icon" data-icon="${e.href}" style="background: none, url(&quot;${this._iconSrc(e.href)}&quot;) no-repeat; background-size: contain;"></i><br>`}if(null===(e=this._config.entity_summary_1)||void 0===e?void 0:e.match("^weather.")){void 0!==this.forecast1&&(g=this._getForecastPropFromWeather(this.forecast1,l,"condition"));var y=(v=!0)?L`
          <div class="f-summary-vert">${this.hass.states[this._config.entity_summary_1]?this.hassExtended.formatEntityState(this.hass.states[this._config.entity_summary_1],g):"---"}</div>`:""}else{const t=(v=!!this._config.entity_summary_1&&this._config.entity_summary_1.match(/(\d+)(?!.*\d)/g))&&this._config.entity_summary_1?this._config.entity_summary_1.replace(/(\d+)(?!.*\d)/g,String(Number(v)+_)):void 0,e=t&&this.hass.states[t]?this._config.summary_1_use_attr&&this._config.summary_1_name_attr?this.hass.states[t].attributes[this._config.summary_1_name_attr]:this.hass.states[t].state:"---";y=v?L`
          <div class="f-summary-vert">${null!=e?e:"---"}</div>`:""}(null===(i=this._config.entity_forecast_max_1)||void 0===i?void 0:i.match("^weather."))?void 0!==this.forecast1&&(d=this._getForecastPropFromWeather(this.forecast1,l,"temperature")):d=(v=!!this._config.entity_forecast_max_1&&this._config.entity_forecast_max_1.match(/(\d+)(?!.*\d)/g))&&this._config.entity_forecast_max_1?this.hass.states[this._config.entity_forecast_max_1.replace(/(\d+)(?!.*\d)/g,String(Number(v)+_))].state:void 0,(null===(o=this._config.entity_forecast_min_1)||void 0===o?void 0:o.match("^weather."))?void 0!==this.forecast1&&(u=this._getForecastPropFromWeather(this.forecast1,l,"templow")):u=(v=!!this._config.entity_forecast_min_1&&this._config.entity_forecast_min_1.match(/(\d+)(?!.*\d)/g))&&this._config.entity_forecast_min_1?this.hass.states[this._config.entity_forecast_min_1.replace(/(\d+)(?!.*\d)/g,String(Number(v)+_))].state:void 0;const $=L`<div class="unit-temp-small">${this.getUOM("temperature")}</div>`,z=u?L`
        <div class="f-slot-vert">
          <div class="temp-label">Min: </div>
          <div class="low-temp">${Number(u).toLocaleString(this.locale,{minimumFractionDigits:this._config.option_forecast_decimals?1:0,maximumFractionDigits:this._config.option_forecast_decimals?1:0})}</div>${$}
        </div>`:L`---`,S=d?L`
        <div class="f-slot-vert">
          <div class="temp-label">Max: </div>
          <div class="high-temp">${Number(d).toLocaleString(this.locale,{minimumFractionDigits:this._config.option_forecast_decimals?1:0,maximumFractionDigits:this._config.option_forecast_decimals?1:0})}</div>${$}
        </div>`:L`---`;if(null===(n=this._config.entity_pop_1)||void 0===n?void 0:n.match("^weather.")){const t=this._config.entity_pop_1;var f;void 0!==this.forecast1&&(f=this._getForecastPropFromWeather(this.forecast1,l,"precipitation_probability")),h=t?L`<div class="f-slot-vert"><div class="f-label">${Yt(this.locale,"forecast_chance_of_rain")} </div>
        <div class="pop">${this.hass.states[t]?Ce(f):"---"}</div><div class="unit">%</div></div>`:L``}else{const t=(v=!!this._config.entity_pop_1&&this._config.entity_pop_1.match(/(\d+)(?!.*\d)/g))&&this._config.entity_pop_1?this._config.entity_pop_1.replace(/(\d+)(?!.*\d)/g,String(Number(v)+_)):void 0;h=v?L`
          <div class="f-slot-vert"><div class="f-label">${Yt(this.locale,"forecast_chance_of_rain")} </div>
          <div class="pop">${t&&this.hass.states[t]?Ce(this.hass.states[t].state):"---"}</div><div class="unit">%</div></div>`:L``}if(null===(a=this._config.entity_pos_1)||void 0===a?void 0:a.match("^weather.")){const t=this._config.entity_pos_1;var w;void 0!==this.forecast1&&(w=this._getForecastPropFromWeather(this.forecast1,l,"precipitation")),p=t?L`<div class="f-slot-vert"><div class="f-label">${Yt(this.locale,"forecast_possible_rain")} </div>
        <div class="pos">${this.hass.states[t]&&void 0!==w?this._localNumber(w):"---"}</div><div class="unit">${this._precipUnit(t)}</div></div>`:L``}else{const t=(v=!!this._config.entity_pos_1&&this._config.entity_pos_1.match(/(\d+)(?!.*\d)/g))&&this._config.entity_pos_1?this._config.entity_pos_1.replace(/(\d+)(?!.*\d)/g,String(Number(v)+_)):void 0;p=v?L`
          <div class="f-slot-vert"><div class="f-label">${Yt(this.locale,"forecast_possible_rain")} </div>
          <div class="pos">${t&&this.hass.states[t]?this._localNumber(this.hass.states[t].state):"---"}</div>
          <div class="unit">${this.getUOM("precipitation")}</div></div>`:L``}var b,k=L``;if(null===(s=this._config.entity_extended_1)||void 0===s?void 0:s.match("^weather.")){if(void 0!==this.forecast1)b=void 0,!0===this._config.daily_extended_use_attr?void 0!==this._config.daily_extended_name_attr&&(b=this._getForecastPropFromWeather(this.forecast1,l,this._config.daily_extended_name_attr)):b="daily_extended_use_attr: - must be set to true when entity_extended_1 is set to a weather entity",void 0!==b&&(k=b?L`<div class="f-extended">${b}</div>`:L``)}else if(v=!!(this._config.entity_extended_1&&_<(0!==this._config.daily_extended_forecast_days?this._config.daily_extended_forecast_days||7:0))&&this._config.entity_extended_1.match(/(\d+)(?!.*\d)/g),_<(this._config.daily_extended_forecast_days?this._config.daily_extended_forecast_days:7))if(!0===this._config.daily_extended_use_attr){const t=(v=!!this._config.entity_extended_1&&this._config.entity_extended_1.match(/(\d+)(?!.*\d)/g))&&this._config.entity_extended_1?this._config.entity_extended_1.replace(/(\d+)(?!.*\d)/g,String(Number(v)+_)):this._config.entity_extended_1;if(t&&void 0!==this.hass.states[t]){const e=null==(v=!!(this._config.daily_extended_name_attr&&_<(0!==this._config.daily_extended_forecast_days?this._config.daily_extended_forecast_days||7:0))&&this._config.daily_extended_name_attr.match(/(\d+)(?!.*\d)/g))&&t&&this._config.daily_extended_name_attr?this.hass.states[t].attributes[this._config.daily_extended_name_attr]:v&&this._config.daily_extended_name_attr&&t?this._config.daily_extended_name_attr.replace(/(\d+)(?!.*\d)/g,String(Number(v)+_)).toLowerCase().split(".").reduce((t,e)=>void 0!==t?t[e]:void 0,this.hass.states[t].attributes):void 0;k=e?L`<div class="f-extended">${e}</div>`:L``}}else{const t=v&&this._config.entity_extended_1?this._config.entity_extended_1.replace(/(\d+)(?!.*\d)/g,String(Number(v)+_)):void 0;k=v?L`<div class="f-extended">${t&&this.hass.states[t]?this.hass.states[t].state:"---"}</div>`:L``}v=!!this._config.entity_fire_danger_1&&this._config.entity_fire_danger_1.match(/(\d+)(?!.*\d)/g),m=L``;const j=v&&this._config.entity_fire_danger_1?this._config.entity_fire_danger_1.replace(/(\d+)(?!.*\d)/g,String(Number(v)+_)):void 0;if(v&&j){var x=!1!==this._config.option_daily_color_fire_danger&&this.hass.states[j].attributes.color_fill?`background-color:${this.hass.states[j].attributes.color_fill}; color:${this.hass.states[j].attributes.color_text};`:"";!1===this._config.option_daily_color_fire_danger?m=v&&"unknown"!==this.hass.states[j].state?L`
          <div class="f-firedanger-vert">${j&&this.hass.states[j]?this.hass.states[j].state:"---"}</div>`:L``:(""===x&&(x="font-weight:300;"),m=v&&"unknown"!==this.hass.states[j].state?L`
          <div class="f-firedanger-vert">
            <p class="fire-danger-text-color" style="${x}">${j&&this.hass.states[j]?this.hass.states[j].state.toUpperCase():"---"}</p>
          </div>`:L``)}r.push(L`
        <div class="day-vert fcasttooltip">
          <div class="day-vert-top">
            <div class="dayname-vert">${l?l.toLocaleDateString(this.locale,{weekday:"short"}):"---"}${!0===this._config.option_daily_forecast_date&&l?L` ${l.toLocaleDateString(this.locale,{day:"numeric",month:"numeric"})}`:""}</div>
            ${y}
          </div>
          <div>
            ${m}
          </div>
          <div class="day-vert-middle">
            <div class="day-vert-dayicon">
              ${c}
            </div>
            <div class="day-vert-temps">
              ${z}
              ${S}
            </div>
            <div class="day-vert-rain">
              ${h}
              ${p}
            </div>
          </div>
          <div class="day-vert-bottom">
            ${k}
          </div>
        </div>
      `)}return L`
      <div class="daily-forecast-vert-section section">
        ${r}
      </div>
    `}_forecastSource(t,e,i){if(!t)return;const o=e.toDateString(),n=t.filter(t=>new Date(t.datetime).toDateString()===o),a=t=>"boolean"==typeof t.is_daytime?t.is_daytime:t.daytime;if(1===n.length){const t=n[0];if(!1===a(t)){if("temperature"===i)return;if("templow"===i)return{entry:t,key:"temperature"}}return{entry:t,key:i}}if(n.length>=2){const t=n.find(t=>!0===a(t)),e=n.find(t=>!1===a(t));return"templow"===i?e?{entry:e,key:"temperature"}:void 0:t?{entry:t,key:i}:void 0}}_getForecastPropFromWeather(t,e,i){const o=this._forecastSource(t,e,i),n=o?Te(o.entry,o.key):void 0;return void 0!==n?String(n):void 0}_forecastHasProp(t,e,i){const o=this._forecastSource(t,e,i);return void 0!==o&&Object.prototype.hasOwnProperty.call(o.entry,o.key)}_getCardSizeDailyForecastSection(){var t=0;return!1!==this._config.show_section_daily_forecast&&("vertical"!==this._config.daily_forecast_layout?t+=146:(t+=18+87*(this._config.daily_forecast_days||5),0!==this._config.daily_extended_forecast_days&&(t+=48*Math.min(this._config.daily_forecast_days||5,this._config.daily_extended_forecast_days||7)))),t}_getWindUnit(){var t,e,i,o;const n=this._entityUnit(this._config.weather_entity,"wind_speed_unit");if(n)return n;const a=null===(e=null===(t=this.hass.config)||void 0===t?void 0:t.unit_system)||void 0===e?void 0:e.wind_speed;return a&&"m/s"!==a?a:"km"===(null===(o=null===(i=this.hass.config)||void 0===i?void 0:i.unit_system)||void 0===o?void 0:o.length)?"km/h":"mph"}_localizeUnit(t){var e;return function(t,e){var i,o,n;const a=Jt(t);return null!==(n=null===(o=null===(i=Gt[a])||void 0===i?void 0:i.units)||void 0===o?void 0:o[e])&&void 0!==n?n:e}(this.locale||(null===(e=this.hass)||void 0===e?void 0:e.language),t)}static _escapeHtml(t){return String(null!=t?t:"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}_buildTooltipRows(t){const{date:e,condition:i,maxT:o,minT:n,precip:a,windSpeed:s,windBearDeg:r,uomPrecip:l="",uomWind:_=""}=t;let c="";const d=t=>this.constructor._escapeHtml(t);e&&(c+=`<div class="fcasttooltiptext" style="color:#fff;font-weight:600;border-bottom:1px solid rgba(255,255,255,0.25);padding-bottom:3px;margin-bottom:4px;">${d(e)}</div>`),i&&(c+=`<div class="fcasttooltiptext" style="color:#fff;margin-bottom:2px;">${d(i)}</div>`);const u=t=>"number"==typeof t&&isFinite(t);if(u(o)&&(c+=`<div class="fcasttooltiptext" style="color:#fff;margin-top:2px;"><b style="color:#ef5350;">↑ ${Math.round(o)}°</b>&nbsp;&nbsp;<b style="color:#90caf9;">↓ ${u(n)?Math.round(n)+"°":"---"}</b></div>`),u(a)&&a>0&&(c+=`<div class="fcasttooltiptext" style="color:#fff;">💧 ${this._localNumber(a,1)} ${d(this._localizeUnit(l))}</div>`),null!=s){c+=`<div class="fcasttooltiptext" style="color:#fff;">${null!=r&&isFinite(Number(r))?`<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10" style="transform:rotate(${(Number(r)+180)%360}deg);display:inline-block;vertical-align:middle;margin-right:2px;"><polygon points="5,0 8.5,9 5,6.5 1.5,9" fill="currentColor"/></svg>`:""}${s} ${d(this._localizeUnit(_))}</div>`}return c}_renderHourlyForecastSection(){var t,e,i,o,n,a,s,r,l;const _=this.hourlyForecast;if(!_||0===_.length)return L``;const c=!0===(null===(t=this._config)||void 0===t?void 0:t.option_today_temperature_decimals)?1:0,d=!1!==(null===(e=this._config)||void 0===e?void 0:e.option_hourly_precipitation)&&_.some(t=>{var e;return(null!==(e=Ve(t.precipitation))&&void 0!==e?e:0)>0}),u=!1!==(null===(i=this._config)||void 0===i?void 0:i.option_hourly_pop)&&_.some(t=>{var e;return Math.round(null!==(e=Ve(t.precipitation_probability))&&void 0!==e?e:0)>0}),h=!0===(null===(o=this._config)||void 0===o?void 0:o.option_hourly_wind),p=!1!==(null===(n=this._config)||void 0===n?void 0:n.option_hourly_shade_night),m=null===(s=null===(a=this.hass)||void 0===a?void 0:a.config)||void 0===s?void 0:s.latitude,g=null===(l=null===(r=this.hass)||void 0===r?void 0:r.config)||void 0===l?void 0:l.longitude,v=p&&"number"==typeof m&&"number"==typeof g,y=_.map(t=>{var e,i,o,n,a;const s=new Date(t.datetime),r=isNaN(s.getTime())?"":s.toLocaleTimeString(this.locale,{hour:"2-digit",minute:"2-digit"}),l=String(null!==(e=t.condition)&&void 0!==e?e:""),_="boolean"==typeof t.is_daytime?!t.is_daytime:"number"==typeof m&&"number"==typeof g&&!isNaN(s.getTime())&&re(s,m,g)<-.833,p=this._getIconUrl(l?this._weatherIcon(l):"unknown",!0,_),y=Ve(t.temperature),f=void 0!==y?`${y.toLocaleString(this.locale,{minimumFractionDigits:c,maximumFractionDigits:c})}°`:"---",w=v&&re(s,m,g)<-.833,b=[];if(h){const e=Ve(t.wind_speed);if(void 0!==e){const t=null!==(o=this._entityUnit(null===(i=this._config)||void 0===i?void 0:i.entity_hourly,"wind_speed_unit"))&&void 0!==o?o:this.getUOM("wind_speed");b.push(`${Math.round(e)}${t}`)}}const k=Math.round(null!==(n=Ve(t.precipitation_probability))&&void 0!==n?n:0),x=u?L`<div class="hourly-pop">${k>0?`${k}%`:""}</div>`:L``,$=null!==(a=Ve(t.precipitation))&&void 0!==a?a:0,z=d?L`<div class="hourly-rain">${$>0?`${$.toLocaleString(this.locale,{minimumFractionDigits:1,maximumFractionDigits:1})}${this._precipUnit(void 0)}`:""}</div>`:L``;return L`
        <div class="hourly-col${w?" hourly-night":""}">
          <div class="hourly-time">${r}</div>
          <i class="icon hourly-icon" data-icon="${p}" style="background: none, url(&quot;${this._iconSrc(p)}&quot;) no-repeat; background-size: contain;"></i>
          <div class="hourly-temp">${f}</div>
          ${x}
          ${z}
          ${h?L`<div class="hourly-wind">${b.join("")}</div>`:L``}
        </div>
      `});return L`
      <div class="hourly-section">
        <div class="hourly-scroll">
          <div class="hourly-row">${y}</div>
        </div>
      </div>
    `}_perDayEntity(t,e){const i=this._config[t];if("string"!=typeof i||i.match("^weather."))return;const o=i.match(/(\d+)(?!.*\d)/g);return o?i.replace(/(\d+)(?!.*\d)/g,String(Number(o)+e)):void 0}_perDaySensorChartData(t){const e=[],i=(t,e)=>{var i;const o=this._perDayEntity(t,e),n=o?null===(i=this.hass.states[o])||void 0===i?void 0:i.state:void 0;return void 0===n||""===n?NaN:Number(n)};for(let o=0;o<t;o++){const t=this._perDayEntity("entity_forecast_icon_1",o);if(!t||void 0===this.hass.states[t])break;const n=new Date;n.setDate(n.getDate()+o+(this._config.option_show_current_day?0:1));const a=i("entity_pos_1",o);e.push({maxT:i("entity_forecast_max_1",o),minT:i("entity_forecast_min_1",o),precip:isFinite(a)?a:0,windSpeed:null,windBear:null,datetime:n.toISOString()})}return e}_renderChartSection(){var t,e,i,o,n,a,s,r;const l=!1===(null===(e=null===(t=this.hass)||void 0===t?void 0:t.themes)||void 0===e?void 0:e.darkMode),_=l?"rgba(255,255,255,0.9)":"rgba(10,14,24,0.85)",c=l?"rgba(255,255,255,0.9)":"rgba(10,14,24,0.9)",d=l?"var(--primary-text-color, #212121)":"#fff";if(!1===this._config.show_section_charts)return L``;const u=!this.forecast1||0===this.forecast1.length,h=!0===this._config.option_show_temperature_chart&&(!u||void 0!==this._perDayEntity("entity_forecast_max_1",0)),p=!0===this._config.option_show_precipitation_chart&&(!u||void 0!==this._perDayEntity("entity_pos_1",0));if(!h&&!p)return L``;const m=this._config.daily_forecast_days||5,g=this.constructor.COMPASS_DEG,v=u?this._perDaySensorChartData(m):[];for(let t=0;!u&&t<m;t++){const e=new Date;e.setDate(e.getDate()+t+(this._config.option_show_current_day?0:1));const s=t=>this._getForecastPropFromWeather(this.forecast1,e,t);if(void 0===s("condition"))break;const r=s("temperature"),l=s("templow"),_=s("wind_speed"),c=s("wind_bearing");let d=null;if(void 0!==c){const t=Number(c);d=isNaN(t)?null!==(i=g[String(c).toUpperCase().trim()])&&void 0!==i?i:null:t}v.push({maxT:Number(null!=r?r:0),minT:Number(null!==(o=null!=l?l:r)&&void 0!==o?o:0),precip:Number(null!==(n=s("precipitation"))&&void 0!==n?n:0),windSpeed:void 0!==_?Math.round(Number(_)):null,windBear:d,datetime:String(null!==(a=s("datetime"))&&void 0!==a?a:"")})}if(0===v.length)return L``;const y=Number(this._config.option_chart_height),f=isFinite(y)&&y>0?Math.min(1e3,Math.max(40,y)):75,w=f/75,b=h?f:52*w,k=Math.min(13,Math.max(8,Math.round(8+5*(f-75)/175))),x=k+5,$=b+(p?x+3:0),z=x+5,S=h?v.flatMap(t=>[t.maxT,t.minT]).filter(t=>isFinite(t)):[],j=h&&S.length?Math.max(...S):0,P=h&&S.length?Math.min(...S):0,E=j-P||1,M=16*w,D=b-16*w,N=t=>M+(j-t)/E*(D-M),V=v.map(t=>{let e=N(t.maxT),i=N(t.minT);const o=i-e;if(o<z){const t=(z-o)/2;e-=t,i+=t}return{maxY:e,minY:i}}),C=100/v.length,T=t=>(t+.5)*C,F=h?(()=>{const t=V.map((t,e)=>isFinite(t.maxY)?`${T(e)},${t.maxY}`:"").filter(Boolean).join(" "),e=V.map((t,e)=>isFinite(t.minY)?`${T(e)},${t.minY}`:"").filter(Boolean).join(" ");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 ${$}" preserveAspectRatio="none" style="position:absolute;top:0;left:0;width:100%;height:${$}px;overflow:visible;pointer-events:none;"><polyline points="${t}" fill="none" stroke="rgba(255,152,0,0.9)" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${e}" fill="none" stroke="rgba(90,150,210,0.9)" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>`+(p?`<line x1="0" y1="${b}" x2="100" y2="${b}" stroke="rgba(115,198,239,0.2)" stroke-width="0.5" vector-effect="non-scaling-stroke"/>`:"")+"</svg>"})():"",A=u?this._precipUnit(this._perDayEntity("entity_pos_1",0)):(this._config.entity?null===(r=null===(s=this.hass.states[this._config.entity])||void 0===s?void 0:s.attributes)||void 0===r?void 0:r.precipitation_unit:void 0)||this.getUOM("precipitation"),O=this._localizeUnit(A),U=Number(this._config.option_precip_chart_min),W=isFinite(U)&&void 0!==this._config.option_precip_chart_min&&null!==this._config.option_precip_chart_min&&""!==String(this._config.option_precip_chart_min)?Math.max(0,U):/^\s*in(ch(es)?)?\s*$/i.test(String(null!=A?A:""))?.4:/^\s*cm\s*$/i.test(String(null!=A?A:""))?1:10,R=v.map((t,e)=>{var i,o,n,a,s,r,l;let m="";if(h&&isFinite(V[e].maxY)&&isFinite(V[e].minY)){const i=V[e].maxY-x/2,o=V[e].minY-x/2;m+=`<div style="position:absolute;top:${i}px;left:50%;transform:translateX(-50%);border:0.8px solid rgba(255,152,0,0.9);border-radius:2.5px;background:var(--pwcc-chart-label-background, ${_});padding:1px 4px;font-size:${k}px;line-height:${k+1.4}px;color:var(--pwcc-chart-label-color, ${d});white-space:nowrap;">${Math.round(t.maxT)}°</div>`,m+=`<div style="position:absolute;top:${o}px;left:50%;transform:translateX(-50%);border:0.8px solid rgba(90,150,210,0.9);border-radius:2.5px;background:var(--pwcc-chart-label-background, ${_});padding:1px 4px;font-size:${k}px;line-height:${k+1.4}px;color:var(--pwcc-chart-label-color, ${d});white-space:nowrap;">${Math.round(t.minT)}°</div>`}if(p){const e=Math.max(...v.map(t=>t.precip),W,.1),i=.85*b;if(t.precip>0){const o=Math.max(t.precip/e*i,2),n=b-o,a=this.constructor._escapeHtml(this._localNumber(t.precip,t.precip%1==0?0:1)+" "+O);m=`<div style="position:absolute;top:${n}px;left:0;right:0;height:${o}px;background:rgba(151,230,255,0.50);border-radius:2px 2px 0 0;z-index:0;"></div>`+m,m+=`<div style="position:absolute;top:${b-Math.floor(x/2)}px;left:50%;transform:translateX(-50%);border:0.8px solid rgba(115,198,239,0.85);border-radius:2.5px;background:var(--pwcc-chart-label-background, ${c});padding:1px 4px;font-size:${k}px;line-height:${k+1.4}px;color:var(--pwcc-chart-label-color, ${d});white-space:nowrap;">${a}</div>`}else m+=`<div style="position:absolute;top:${b-1}px;left:0;right:0;height:2px;background:rgba(151,230,255,0.15);border-radius:1px;"></div>`}const g=$,y=this.locale,f=t.datetime?new Date(t.datetime).toLocaleDateString(y,{weekday:"long",month:"short",day:"numeric"}):"",w=!!this._config.entity_summary_1&&this._config.entity_summary_1.match(/(\d+)(?!.*\d)/g);let z="";if(null===(i=this._config.entity_summary_1)||void 0===i?void 0:i.match("^weather.")){const e=t.datetime?new Date(t.datetime):null,i=t=>e?this._getForecastPropFromWeather(this.forecast1,e,t):void 0;z=String(null!==(n=null!==(o=i("detailed_description"))&&void 0!==o?o:i("condition"))&&void 0!==n?n:"")}else if(w&&this._config.entity_summary_1){const t=this._config.entity_summary_1.replace(/(\d+)(?!.*\d)/g,String(Number(w)+e)),i=this.hass.states[t];z=i?this._config.summary_1_use_attr&&this._config.summary_1_name_attr?String(null!==(s=null===(a=i.attributes)||void 0===a?void 0:a[this._config.summary_1_name_attr])&&void 0!==s?s:""):i.state:""}const S=this._getWindUnit(),j=u?this._precipUnit(this._perDayEntity("entity_pos_1",0)):(this._config.entity?null===(l=null===(r=this.hass.states[this._config.entity])||void 0===r?void 0:r.attributes)||void 0===l?void 0:l.precipitation_unit:void 0)||this.getUOM("precipitation"),P=this._buildTooltipRows({date:f,condition:z,maxT:h?t.maxT:null,minT:h?t.minT:null,precip:t.precip,windSpeed:t.windSpeed,windBearDeg:t.windBear,uomPrecip:j,uomWind:S});return`<div class="day-horiz fcasttooltip" style="position:relative;height:${g}px;overflow:visible;">${`<div class="fcasttooltipblock" style="width:${100*v.length}%;left:-${100*e}%;">`+P+`<span style="position:absolute;top:100%;left:${100/v.length/2+e*(100/v.length)}%;margin-left:-7.5px;border-width:7.5px;border-style:solid;border-color:#FFA100 transparent transparent transparent;"></span></div>`}${m}</div>`}).join("");return L`<div class="daily-forecast-horiz-section section"
        style="position:relative;margin-top:4px;margin-bottom:4px;padding-top:0;padding-bottom:0;">
      ${St(F+R)}
    </div>`}get _forecastMode(){var t,e,i;const o=!1!==(null===(t=this._config)||void 0===t?void 0:t.show_section_daily_forecast),n=!0===(null===(e=this._config)||void 0===e?void 0:e.show_section_hourly_forecast)&&!!(null===(i=this._config)||void 0===i?void 0:i.entity_hourly);return o&&n?"both":n?"hourly":o?"daily":"none"}_renderForecastTabs(){if("both"!==this._forecastMode)return L``;if(!this.hourlyForecast)return L``;const t=t=>e=>{e.stopPropagation(),this._showHourly=t},e=t=>t.stopPropagation();return L`
      <div class="forecast-tabs" @pointerdown=${e} @pointercancel=${e}>
        <button class="forecast-tab ${this._showHourly?"":"active"}"
                @click=${t(!1)}>${Yt(this.locale,"tab_daily")}</button>
        <button class="forecast-tab ${this._showHourly?"active":""}"
                @click=${t(!0)}>${Yt(this.locale,"tab_hourly")}</button>
      </div>
    `}_renderDailyForecastSection(){const t=this._forecastMode;if("none"===t)return L``;const e=this._renderForecastTabs();if("hourly"===t&&this.hourlyForecast)return this._renderHourlyForecastSection();if("both"===t&&this._showHourly&&this.hourlyForecast)return L`${e}${this._renderHourlyForecastSection()}`;const i="vertical"!==this._config.daily_forecast_layout?this._renderHorizontalDailyForecastSection():this._renderVerticalDailyForecastSection();return L`${e}${i}`}render(){var t;const e=[];this.hassExtended=this.hass,this._fxPlan=this._effectsPlan();const i=((t,e)=>{var i,o;if(void 0===e){if(void 0!==(null==t?void 0:t.type)&&(null==t?void 0:t.forecast)&&(null===(i=null==t?void 0:t.forecast)||void 0===i?void 0:i.length)>2)return{forecast:t.forecast,type:null==t?void 0:t.type};e="daily"}if(e===(null==t?void 0:t.type)&&(null==t?void 0:t.forecast)&&(null===(o=null==t?void 0:t.forecast)||void 0===o?void 0:o.length)>2)return{forecast:t.forecast,type:e}})(this._forecastEvent,this._stripForecastType),o=this._config.daily_forecast_days?this._config.daily_forecast_days:5,n=this._config.option_show_current_day?0:1;this.forecast1=this._config.weather_entity&&(null===(t=null==i?void 0:i.forecast)||void 0===t?void 0:t.length)?"twice_daily"===this._stripForecastType?je._firstDates(i.forecast,n+o):i.forecast.slice(0,n+o):void 0;const a=this._checkForErrors()?[...this._error]:[];for(const t of Object.keys(ye).filter(t=>!ge[t]))a.push(Yt(this.locale,"icons_not_loaded").replace("{file}",`icons-${t}.js`));const s=a.length?this._showConfigWarning(a):L``,r=[];return void 0!==this._config.section_order&&this._config.section_order.forEach(t=>{switch(t){case"overview":r.push(this._renderOverviewSection());break;case"warnings":r.push(this._renderWarningsSection());break;case"extended":r.push(this._renderExtendedSection());break;case"slots":r.push(this._renderSlotsSection());break;case"daily_forecast":r.push(this._renderDailyForecastSection());"hourly"===this._forecastMode||"both"===this._forecastMode&&this._showHourly||r.push(this._renderChartSection())}}),e.push(L`
      <style>
        ${this.styles}${this._fxPlan?Ht:""}
      </style>
      <ha-card class="card${this._fxHost("card")}"
        tabindex=${(t=>null!=t?t:B)(bt(this._config.tap_action)?"0":void 0)}
        >${this._fxLayer("card")}<div class="content">
          ${s}${r}
        </div>
      </ha-card>
    `),L`${e}`}_onPointerDown(t){var e,i,o,n;if(!t.isPrimary)return;const a=null!==(i=null===(e=t.composedPath)||void 0===e?void 0:e.call(t)[0])&&void 0!==i?i:t.target;(null===(o=null==a?void 0:a.closest)||void 0===o?void 0:o.call(a,"li.slot-tappable, .overview-tappable"))||(this._pHoldFired=!1,clearTimeout(this._pHoldTimer),this.hass&&this._config&&bt(null===(n=this._config)||void 0===n?void 0:n.hold_action)&&(this._pHoldTimer=window.setTimeout(()=>{this._pHoldFired=!0,this.hass&&this._config&&wt(this,this.hass,this._config,"hold")},500)))}_onPointerCancel(){clearTimeout(this._pHoldTimer),this._pHoldFired=!1}_onCardClick(){var t,e;this._pHoldFired?this._pHoldFired=!1:this.hass&&this._config&&(bt(null===(t=this._config)||void 0===t?void 0:t.double_tap_action)?(this._clickCount++,1===this._clickCount?this._clickTimer=window.setTimeout(()=>{var t;this._clickCount=0,this.hass&&this._config&&bt(null===(t=this._config)||void 0===t?void 0:t.tap_action)&&wt(this,this.hass,this._config,"tap")},250):(clearTimeout(this._clickTimer),this._clickCount=0,wt(this,this.hass,this._config,"double_tap"))):bt(null===(e=this._config)||void 0===e?void 0:e.tap_action)&&wt(this,this.hass,this._config,"tap"))}get slotL1(){return this.slotValue("l1",this._config.slot_l1)}get slotL2(){return this.slotValue("l2",this._config.slot_l2)}get slotL3(){return this.slotValue("l3",this._config.slot_l3)}get slotL4(){return this.slotValue("l4",this._config.slot_l4)}get slotL5(){return this.slotValue("l5",this._config.slot_l5)}get slotL6(){return this.slotValue("l6",this._config.slot_l6)}get slotL7(){return this.slotValue("l7",this._config.slot_l7)}get slotL8(){return this.slotValue("l8",this._config.slot_l8)}get slotR1(){return this.slotValue("r1",this._config.slot_r1)}get slotR2(){return this.slotValue("r2",this._config.slot_r2)}get slotR3(){return this.slotValue("r3",this._config.slot_r3)}get slotR4(){return this.slotValue("r4",this._config.slot_r4)}get slotR5(){return this.slotValue("r5",this._config.slot_r5)}get slotR6(){return this.slotValue("r6",this._config.slot_r6)}get slotR7(){return this.slotValue("r7",this._config.slot_r7)}get slotR8(){return this.slotValue("r8",this._config.slot_r8)}_hasEntitySource(t,e){var i,o,n,a;const s=this._config[t];if(!s)return!1;if(!this._impliedKeys.has(t)&&!s.startsWith("weather."))return!0;const r=null===(a=null===(n=null===(o=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===o?void 0:o[s])||void 0===n?void 0:n.attributes)||void 0===a?void 0:a[e];return null!=r&&""!==r}_defaultSlotHasSource(t){switch(t){case"forecast_max":return!(!this._config.entity_forecast_max&&!this._config.weather_entity);case"forecast_min":return!(!this._config.entity_forecast_min&&!this._config.weather_entity);case"wind":return this._hasEntitySource("entity_wind_speed","wind_speed")||this._hasEntitySource("entity_wind_bearing","wind_bearing");case"pressure":return this._hasEntitySource("entity_pressure","pressure");case"humidity":return this._hasEntitySource("entity_humidity","humidity");case"uv_summary":return!!this._config.entity_uv_alert_summary;case"popforecast":{const t=t=>!!t&&!t.startsWith("weather.");return!(!t(this._config.entity_pop)&&!t(this._config.entity_pos))||!!(this._config.entity_pop||this._config.entity_pos||this._config.weather_entity)&&(void 0===this.forecast1||0===this.forecast1.length||(null!=this._firstDayProp("precipitation_probability")||null!=this._firstDayProp("precipitation")))}default:return!0}}_slotCounted(t){const e=this._config[`slot_${t}`];if("remove"===e)return!1;if(void 0!==e)return!0;const i=Kt[t];return void 0!==i&&"remove"!==i&&this._defaultSlotHasSource(i)}slotValue(t,e){switch(e){case"pop":return this.slotPop;case"popforecast":return this.slotPopForecast;case"possible_today":return this.slotPos;case"possible_tomorrow":return this.slotPossibleTomorrow;case"rainfall":return this.slotRainfall;case"rain_rate":return this.slotRainRate;case"uv_index":return this.slotUvIndex;case"pm25":return this._slotAir("pm25");case"pm10":return this._slotAir("pm10");case"humidity":return this.slotHumidity;case"pressure":return this.slotPressure;case"observed_max":return this.slotObservedMax;case"observed_min":return this.slotObservedMin;case"forecast_max":return this.slotForecastMax;case"forecast_min":return this.slotForecastMin;case"temp_next":return this.slotTempNext;case"temp_following":return this.slotTempFollowing;case"temp_maximums":return this.slotTempMaximums;case"temp_minimums":return this.slotTempMinimums;case"uv_summary":return this.slotUvSummary;case"fire_danger":return this.slotFireDanger;case"wind":return this.slotWind;case"wind_gust":return this.slotWindGust;case"wind_kt":return this.slotWindKt;case"visibility":return this.slotVisibility;case"sun_next":return this.slotSunNext;case"sun_following":return this.slotSunFollowing;case"moon":return this.slotMoon;case"cloud_cover":return this.slotCloudCover;case"custom1":return this.slotCustom1;case"custom2":return this.slotCustom2;case"custom3":return this.slotCustom3;case"custom4":return this.slotCustom4;case"empty":return this.slotEmpty;case"remove":return this.slotRemove}const i=Kt[t];return void 0!==i?"remove"===i||this._defaultSlotHasSource(i)?this.slotValue(t,i):this.slotRemove:this.slotEmpty}get slotEmpty(){return L`<li>&nbsp;</li>`}get slotRemove(){return L``}_firstDayProp(t){const e=this.forecast1;if(void 0!==e&&0!==e.length)return"twice_daily"!==this._stripForecastType?Te(e[0],t):this._getForecastPropFromWeather(e,new Date(e[0].datetime),t)}_localNumber(t,e){var i;const o=String(null!=t?t:"").trim(),n=Number(o);if(""===o||!isFinite(n))return o;const a=null!=e?e:Math.min((null!==(i=o.split(".")[1])&&void 0!==i?i:"").replace(/\D.*$/,"").length,6);return n.toLocaleString(this.locale||navigator.language,{minimumFractionDigits:a,maximumFractionDigits:a})}get slotPopForecast(){const t=this._firstDayProp("precipitation_probability"),e=this._config.entity_pop&&void 0!==this.hass.states[this._config.entity_pop]?null===this._config.entity_pop.match("^weather.")?Ce(this.hass.states[this._config.entity_pop].state):Ce(t):"---",i="---"!==e?L`<div class="slot-text unit">%</div>`:L``,o=this._firstDayProp("precipitation"),n=this._config.entity_pos&&void 0!==this.hass.states[this._config.entity_pos]?null===this._config.entity_pos.match("^weather.")?"unknown"===this.hass.states[this._config.entity_pos].state||"unavailable"===this.hass.states[this._config.entity_pos].state?"---":this.hass.states[this._config.entity_pos].state:void 0!==o?o:"---":"---",a="---"!==n?L`<div class="slot-text unit">${this._precipUnit(this._config.entity_pos)}</div>`:L``;return L`
      <li data-slot="popforecast">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-rainy"></ha-icon>
          </div>
          <div class="slot-text pop-text">${e}</div>${i}<div class="slot-text">&nbsp;</div>
          <div class="slot-text pop-text-today">${this._localNumber(n)}</div>${a}
        </div>
      </li>
    `}get slotPop(){const t=this._firstDayProp("precipitation_probability"),e=this._config.entity_pop&&void 0!==this.hass.states[this._config.entity_pop]?null===this._config.entity_pop.match("^weather.")?Ce(this.hass.states[this._config.entity_pop].state):Ce(t):"---",i="---"!==e?L`<div class="slot-text unit">%</div>`:L``;return L`
      <li data-slot="pop">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-rainy"></ha-icon>
          </div>
          <div class="slot-text pop-text">${e}</div>${i}<div class="slot-text"></div>
        </div>
      </li>
    `}get slotPos(){const t=this._firstDayProp("precipitation"),e=this._config.entity_pos&&void 0!==this.hass.states[this._config.entity_pos]?null===this._config.entity_pos.match("^weather.")?"unknown"===this.hass.states[this._config.entity_pos].state||"unavailable"===this.hass.states[this._config.entity_pos].state?"---":this.hass.states[this._config.entity_pos].state:void 0!==t?t:"---":"---",i="---"!==e?L`<div class="slot-text unit">${this._precipUnit(this._config.entity_pos)}</div>`:L``;return L`
      <li data-slot="possible_today">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-rainy"></ha-icon>
          </div>${this.localeTextPosToday}&nbsp;<div class="slot-text possible_today-text">${this._localNumber(e)}</div>${i}
        </div>
      </li>
    `}get slotPossibleTomorrow(){const t=void 0!==this.forecast1&&this.forecast1.length>1?this.forecast1[1].precipitation:void 0,e=this._config.entity_possible_tomorrow&&void 0!==this.hass.states[this._config.entity_possible_tomorrow]?null===this._config.entity_possible_tomorrow.match("^weather.")?this.hass.states[this._config.entity_possible_tomorrow].state:void 0!==t?t:"---":"---",i="---"!==e?L`<div class="slot-text unit">${this._precipUnit(this._config.entity_possible_tomorrow)}</div>`:L``;return L`
      <li data-slot="possible_tomorrow">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-rainy"></ha-icon>
          </div>${this.localeTextPosTomorrow}&nbsp;<div class="slot-text possible_tomorrow-text">${this._localNumber(e)}</div>${i}
        </div>
      </li>
    `}_airReading(t){var e;const i="pm25"===t?this._config.entity_pm25:this._config.entity_pm10,o=i?this.hass.states[i]:void 0,n=o?Number(o.state):NaN;if(!o||!isFinite(n)||""===o.state)return null;const a=null===(e=o.attributes)||void 0===e?void 0:e.unit_of_measurement,s=function(t){return function(t){return"string"==typeof t&&/^\s*[μµu]g\s*\/\s*m(³|3|\^3)\s*$/i.test(t)}(t)?1:"string"==typeof t&&/^\s*mg\s*\/\s*m(³|3|\^3)\s*$/i.test(t)?1e3:null}(a);return null!==s?{value:n*s,band:Se(t,n*s),unit:"µg/m³"}:{value:n,band:null,unit:"string"==typeof a?a:""}}_airHour(t){var e;const i="pm25"===t?this._config.entity_pm25:this._config.entity_pm10,o=this._airReading(t);if(!i||!o||null===o.band)return null;const n=this.constructor,a=Date.now();let s=null!==(e=n._airSamples.get(i))&&void 0!==e?e:[];const r=s[s.length-1];(!r||a-r.t>=3e4)&&s.push({t:a,v:o.value}),s=s.filter(t=>a-t.t<=36e5),n._airSamples.set(i,s);const l=s.reduce((t,e)=>t+e.v,0)/s.length;return{value:l,band:Se(t,l)}}_slotAir(t){const e=this._airReading(t),i=null===e?"---":e.value.toLocaleString(this.locale,!0===this._config.option_air_decimals?{minimumFractionDigits:1,maximumFractionDigits:1}:{maximumFractionDigits:0}),o=null!=(null==e?void 0:e.band)?`color:${ze[e.band]};`:"",n=null!=(null==e?void 0:e.band)?Yt(this.locale,`air_${xe[e.band]}`):"";return L`
      <li data-slot="${t}">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="${"pm25"===t?"mdi:blur":"mdi:blur-radial"}"></ha-icon>
          </div>
          <div class="slot-text">${"pm25"===t?"PM2.5":"PM10"}&nbsp;</div>
          <div class="slot-text air-text" style="${o}" title="${n}">${i}</div>
          ${null!==e&&e.unit?L`<div class="slot-text unit">${e.unit}</div>`:L``}
        </div>
      </li>
    `}get _humidityPercent(){var t;const e=this._config.entity_humidity,i=e?this.hass.states[e]:void 0;if(!e||!i)return null;const o=Number(e.startsWith("weather.")?null===(t=i.attributes)||void 0===t?void 0:t.humidity:i.state);return isFinite(o)?o:null}_renderAirWarning(){var t;if(!1===this._config.option_air_warning)return L``;const e=["pm25","pm10"].map(t=>({p:t,r:this._airHour(t)})).filter(t=>null!==t.r&&t.r.band>=3);if(!e.length)return L``;const i=e.reduce((t,e)=>e.r.band>t.r.band?e:t),o=3===i.r.band?"3":"4",n="4"===o?"#f44336":"#ff9800",a="4"===o?"244, 67, 54":"255, 152, 0",s="4"===o?"0.34":"0.24",r="4"===o?"warning-row level-red":"warning-row level-orange",l=(null!==(t=this._humidityPercent)&&void 0!==t?t:0)>90?` · ${Yt(this.locale,"air_fog")}`:"",_="pm25"===i.p?"PM2.5":"PM10",c=`${Yt(this.locale,"air_quality")}: ${Yt(this.locale,`air_${xe[i.r.band]}`)} · ${_} ${Math.round(i.r.value)} µg/m³${l}`;return"classic"===this._warningStyle?L`
        <div class="${r} air-warning" style="border-left-color: ${n}; background: rgba(${a}, ${s});">
          <ha-icon class="warning-icon" style="color: ${n};" icon="mdi:blur"></ha-icon>
          <div class="warning-text">${c}</div>
        </div>
      `:L`
      <div class="${r} soft air-warning" style="--sev: ${n};">
        <ha-icon class="warning-icon" icon="mdi:blur"></ha-icon>
        <div class="warning-text">${c}</div>
      </div>
    `}get slotRainRate(){const t=this.measuredRainRate,e=null===t?"---":t.toLocaleString(this.locale,{minimumFractionDigits:1,maximumFractionDigits:1}),i=null===t||0===t?"":t<2.5?"#4fc3f7":t<10?"#29b6f6":t<50?"#0288d1":"#01579b",o=i?`color:${i};`:"";return L`
      <li data-slot="rain_rate">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="${null===t||0===t?"mdi:water-outline":t<2.5?"mdi:weather-rainy":t<10?"mdi:weather-pouring":"mdi:weather-hail"}" style="${o}"></ha-icon>
          </div>
          <div class="slot-text">${Yt(this.locale,this.compact?"rain_rate_compact":"rain_rate")}&nbsp;</div>
          <div class="slot-text rain-rate-text" style="${o}">${e}</div>
          ${null===t?L``:L`<div class="slot-text unit">mm/h</div>`}
        </div>
      </li>
    `}get slotUvIndex(){var t;const e=this._config.entity_uv_index,i=e?this.hass.states[e]:void 0,o=!!e&&null!==e.match("^weather."),n=i?Number(o?null===(t=i.attributes)||void 0===t?void 0:t.uv_index:i.state):NaN,a=void 0!==i&&(o||"unknown"!==i.state&&"unavailable"!==i.state)&&isFinite(n),s=a?String(Math.round(n)):"---",r=a?n<3?"#4caf50":n<6?"#ffc107":n<8?"#ff9800":n<11?"#f44336":"#9c27b0":"",l=r?`color:${r};`:"";return L`
      <li data-slot="uv_index">
        <div class="slot">
          <div class="slot-icon">
            <!-- the number carries the colour of the band; the icon is the colour of the other icons -->
            <ha-icon icon="mdi:weather-sunny-alert"></ha-icon>
          </div>
          <div class="slot-text">${Yt(this.locale,this.compact?"uv_index_compact":"uv_index")}&nbsp;</div>
          <div class="slot-text uv-index-text" style="${l}">${s}</div>
        </div>
      </li>
    `}get slotRainfall(){const t=this.currentRainfall,e="---"!==t?L`<div class="slot-text unit"></span>${this._precipUnit(this._config.entity_rainfall)}</div>`:L``;return L`
      <li data-slot="rainfall">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-rainy"></ha-icon>
          </div>
          <div class="slot-text rainfall-text">${t}</div>${e}
        </div>
      </li>
    `}get slotHumidity(){const t=this.currentHumidity,e="---"!==t?L`<div class="slot-text unit">%</div>`:L``;return L`
      <li data-slot="humidity">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:water-percent"></ha-icon>
          </div>
          <div class="slot-text humidity-text">${t}</div>${e}
        </div>
      </li>`}get _trendHpaPerHourRaw(){var t,e;const i=this._config.entity_pressure_trend;if(!i||!this.hass.states[i])return null;const o=je._number(this.hass.states[i].state);if(null===o)return null;const n=String(null!==(e=null===(t=this.hass.states[i].attributes)||void 0===t?void 0:t.unit_of_measurement)&&void 0!==e?e:"").replace(/\s/g,"").match(/^(.*)\/(\d*(?:\.\d+)?)(h|hr|hour|min|s)$/i);if(!n)return o;const a=""===n[2]?1:Number(n[2]),s=/^min$/i.test(n[3])?a/60:/^s$/i.test(n[3])?a/3600:a;return s>0?oe(o,n[1])/s:o}get _trendWordHpaPerHour(){const t=this._config.entity_pressure_trend;if(!t||!this.hass.states[t])return null;const e=String(this.hass.states[t].state).toLowerCase().trim().replace(/[\s-]+/g,"_");return["rising_quickly","rising_rapidly","rising_fast"].includes(e)?1:["falling_quickly","falling_rapidly","falling_fast"].includes(e)?-1:["rising","up","increasing"].includes(e)?.4:["falling","down","decreasing"].includes(e)?-.4:["steady","stable"].includes(e)?0:null}get _trendHpaPerHour(){var t;return null!==(t=this._trendHpaPerHourRaw)&&void 0!==t?t:this._trendWordHpaPerHour}get pressureTrend(){var t;const e=this._config.entity_pressure_trend;if(!e||!this.hass.states[e])return null;const i=null!==(t=this._trendHpaPerHourRaw)&&void 0!==t?t:NaN;if(!isNaN(i))return i>.05?"rising":i<-.05?"falling":"steady";const o=this._trendWordHpaPerHour;return null===o?null:o>0?"rising":o<0?"falling":"steady"}static _number(t){if(null==t||"string"==typeof t&&""===t.trim())return null;const e=Number(t);return isFinite(e)?e:null}get _stationPressureHpa(){const t=this._config.entity_pressure;if(!t||!this.hass.states[t])return null;const e=this.hass.states[t],i=null!==t.match("^weather."),o=je._number(i?e.attributes.pressure:e.state);if(null===o)return null;return oe(o,this._config.pressure_units?this._config.pressure_units:i?e.attributes.pressure_unit:e.attributes.unit_of_measurement)}get _zambrettiPressureHpa(){return this._forecastPressureHpa}get _forecastPressureHpa(){var t;let e=this._stationPressureHpa;if(null===e)return null;const i=Number(this._config.option_forecast_altitude);return isFinite(i)&&i>0&&(e=function(t,e,i=15){if(!e)return t;const o=i+273.15;return t*Math.pow(1-.0065*e/(o+.0065*e),-5.257)}(e,i,null!==(t=this._temperatureC)&&void 0!==t?t:15)),e}get pressureTrendHpaPerHour(){var t,e;const i=this._trendHpaPerHour;if(null===i)return null;const o=null===(t=this.hass.config)||void 0===t?void 0:t.latitude,n=null===(e=this.hass.config)||void 0===e?void 0:e.longitude;if(void 0===o||void 0===n)return i;const a=Number(this._config.option_trend_window_hours);return i-ae(new Date,o,n,isNaN(a)||a<=0?3:a)}get sagerForecastText(){var t,e,i;if("sager"!==this._config.option_forecast_algorithm)return null;const o=this._forecastPressureHpa;if(null===o)return null;const n=this._config.entity_wind_bearing_6h,a=n?this.hass.states[n]:void 0,s=a&&"unknown"!==a.state&&"unavailable"!==a.state?Number(a.state):NaN,r=this._config.entity_wind_bearing,l=r?this.hass.states[r]:void 0,_=l&&"unknown"!==l.state&&"unavailable"!==l.state?Number(l.state):NaN,c=pe({pressureHpa:o,trendHpaPerHour:null!==(t=this.pressureTrendHpaPerHour)&&void 0!==t?t:0,windBearingDeg:isFinite(_)?_:null,windBearingSixHoursAgoDeg:isFinite(s)?s:null,cloudCover:this.forecastCloudFraction,rainRateMmH:this.forecastRainRate,northernHemisphere:(null!==(i=null===(e=this.hass.config)||void 0===e?void 0:e.latitude)&&void 0!==i?i:0)>=0});if(null===c)return null;let d=te(this.locale,c.weather);d&&!/[.!?]$/.test(d)&&(d+=".");const u=d,h=this.forecastCloudFraction;if(null!==h){const t=te(this.locale,h<.25?"sky_clear":h<.5?"sky_partly":h<.85?"sky_cloudy":"sky_overcast");t&&(d+=` ${t}.`)}if(!0===this._config.option_local_forecast_verbose){if("U"!==c.windChange){const t=te(this.locale,`wind_${c.windChange}`);t&&(d+=` ${te(this.locale,"wind_label")} ${t.toLowerCase()}.`)}const t=/[A-Z]?(warmer|cooler)/i.test(te("en",c.weather));if("steady"!==c.temperature&&!t){const t=te(this.locale,`temp_${c.temperature}`);t&&(d+=` ${te(this.locale,"temp_label")} ${t.toLowerCase()}.`)}}return this._forecastSplit={main:u,details:d.slice(u.length).trim()},d}get localForecastText(){var t,e,i,o,n;const a=this._config.entity_pressure;if(!0!==this._config.option_local_forecast||!a||!this.hass.states[a])return null;const s=this._zambrettiPressureHpa;if(null===s)return null;const r=null!==(t=this._trendHpaPerHour)&&void 0!==t?t:0,l=(null!==(i=null===(e=this.hass.config)||void 0===e?void 0:e.latitude)&&void 0!==i?i:42)>=0,_=(new Date).getMonth()+1,c=this.forecastWindBearing,d=null===(o=this.hass.config)||void 0===o?void 0:o.latitude,u=null===(n=this.hass.config)||void 0===n?void 0:n.longitude,h=Number(this._config.option_trend_window_hours),p=void 0!==d&&void 0!==u?r-ae(new Date,d,u,isNaN(h)||h<=0?3:h):r;let m=this._zamTrendCat;p>=.3?m="rising":p<=-.3?m="falling":("rising"===m&&p<.2||"falling"===m&&p>-.2)&&(m="steady"),this._zamTrendCat=m;const g=function(t,e,i,o,n,a=1050,s=950){if(!isFinite(t)||t<=0)return null;let r=950+100*(t-s)/(a-s);if(null!==i&&isFinite(i)){let t=Math.round((i%360+360)%360/22.5)%16;n||(t=(t+8)%16),r+=ie[t]}const l=e>=4&&e<=9;let _,c;o>=.1?(n===l&&(r+=3.2),_=.174*(1031.4-r),c="abbcfgijlmmqty"):o<=-.1?(n===l&&(r-=3.2),_=.1553*(1029.95-r),c="bdhoruvxxz"):(_=.2314*(1030.81-r),c="abbbeknnppswwxxxz");const d=Math.min(Math.max(Math.round(_),0),c.length-1);return c.charAt(d)}(s,_,c,"rising"===m?.2:"falling"===m?-.2:0,l);if(null===g)return null;const v=Date.now();if(null===this._zamShownKey||g===this._zamShownKey?(this._zamShownKey=g,this._zamCandidateKey=null):g!==this._zamCandidateKey?(this._zamCandidateKey=g,this._zamCandidateTs=v):v-this._zamCandidateTs>=3e5&&(this._zamShownKey=g,this._zamCandidateKey=null),!0===this._config.option_local_forecast_verbose){const t=Xt(this.locale,this._zamShownKey,!0),e=this.pressureTrend,i=e?Xt(this.locale,e,!0):"";return this._forecastSplit={main:t,details:i},i?`${t} ${i}`:t}const y=Xt(this.locale,this._zamShownKey);return this._forecastSplit={main:y,details:""},y}get forecastWindBearing(){const t=this.windBearingDegrees;if(null===t)return null;const e=this._config.entity_wind_speed;if(e&&this.hass.states[e]){const t=ne(Number(this.hass.states[e].state),this.hass.states[e].attributes.unit_of_measurement);if(!isNaN(t)&&t<8)return null}const i=Date.now();if(this._windSamples.push({t:i,deg:t}),this._windSamples=this._windSamples.filter(t=>i-t.t<=9e5),this._windSamples.length>=6){let t=0,e=0;for(const i of this._windSamples)t+=Math.sin(i.deg*Math.PI/180),e+=Math.cos(i.deg*Math.PI/180);if(Math.hypot(t,e)/this._windSamples.length<.7)return null}return t}_slotTapEntity(t){if(!1===this._config.option_slot_tap_more_info)return null;const e=this._config,i={pop:e.entity_pop,popforecast:e.entity_pop,possible_today:e.entity_pos,possible_tomorrow:e.entity_possible_tomorrow,rainfall:e.entity_rainfall,humidity:e.entity_humidity,pressure:e.entity_pressure,observed_max:e.entity_observed_max,observed_min:e.entity_observed_min,forecast_max:e.entity_forecast_max,forecast_min:e.entity_forecast_min,temp_next:e.entity_temp_next,temp_following:e.entity_temp_following,temp_maximums:e.entity_forecast_max,temp_minimums:e.entity_forecast_min,uv_summary:e.entity_uv_alert_summary,fire_danger:e.entity_fire_danger,wind:e.entity_wind_speed,wind_gust:e.entity_wind_gust,wind_kt:e.entity_wind_speed_kt,visibility:e.entity_visibility,moon:e.entity_moon,pm25:e.entity_pm25,pm10:e.entity_pm10,custom1:e.custom1_value,custom2:e.custom2_value,custom3:e.custom3_value,custom4:e.custom4_value}[t];return i&&this.hass.states[i]&&!i.startsWith("weather.")?i:null}_overviewTapEntity(t){if(!1===this._config.option_slot_tap_more_info)return null;const e="temperature"===t?this._config.entity_temperature:this._config.entity_apparent_temp;return e&&this.hass.states[e]&&!e.startsWith("weather.")?e:null}_overviewClick(t){const e=t.currentTarget.dataset.overview;if(!e)return;const i=this._overviewTapEntity(e);null!==i&&(t.stopPropagation(),vt(this,"hass-more-info",{entityId:i}))}_slotClick(t){const e=t.target.closest("li[data-slot]");if(!e||!e.dataset.slot)return;const i=this._slotTapEntity(e.dataset.slot);null!==i&&(t.stopPropagation(),vt(this,"hass-more-info",{entityId:i}))}get slotPressure(){const t="---"!==this.currentPressure?L`<div class="slot-text unit">${this._config.pressure_units?this._config.pressure_units:this.getUOM("air_pressure")}</div>`:L``,e=this.pressureTrend,i=null===e?L``:L`<div class="slot-text pressure-trend"><ha-icon
      icon="${"rising"===e?"mdi:arrow-top-right-thin":"falling"===e?"mdi:arrow-bottom-right-thin":"mdi:arrow-right-thin"}"
      style="--mdc-icon-size: 16px; color: ${"rising"===e?"var(--label-badge-green, #4caf50)":"falling"===e?"var(--label-badge-red, #f44336)":"var(--secondary-text-color)"};"></ha-icon></div>`;return L`
      <li data-slot="pressure">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:gauge"></ha-icon>
          </div>
          <div class="slot-text pressure-text">${this.currentPressure}</div>${t}${i}
        </div>
      </li>
    `}get slotObservedMax(){const t=!0===this._config.option_today_temperature_decimals?1:0,e=this._config.entity_observed_max&&void 0!==this.hass.states[this._config.entity_observed_max]&&"unknown"!==this.hass.states[this._config.entity_observed_max].state&&"unavailable"!==this.hass.states[this._config.entity_observed_max].state?Number(this.hass.states[this._config.entity_observed_max].state).toLocaleString(this.locale,{minimumFractionDigits:t,maximumFractionDigits:t}):"---",i="---"!==e?L`<div class="unit-temp-small">${this.getUOM("temperature")}</div>`:L``;return L`
      <li data-slot="observed_max">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:thermometer-high"></ha-icon>
          </div>
          <div class="slot-text">${this.localeTextObservedMax}&nbsp;</div>
          <div class="slot-text observed-max-text">${e}</div>${i}
        </div>
      </li>
    `}get slotObservedMin(){const t=!0===this._config.option_today_temperature_decimals?1:0,e=this._config.entity_observed_min&&void 0!==this.hass.states[this._config.entity_observed_min]&&"unknown"!==this.hass.states[this._config.entity_observed_min].state&&"unavailable"!==this.hass.states[this._config.entity_observed_min].state?Number(this.hass.states[this._config.entity_observed_min].state).toLocaleString(this.locale,{minimumFractionDigits:t,maximumFractionDigits:t}):"---",i="---"!==e?L`<div class="unit-temp-small">${this.getUOM("temperature")}</div>`:L``;return L`
      <li data-slot="observed_min">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:thermometer-low"></ha-icon>
          </div>
          <div class="slot-text">${this.localeTextObservedMin}&nbsp;</div>
          <div class="slot-text observed-min-text">${e}</div>${i}
        </div>
      </li>
    `}_todayForecastTemp(t,e=!1){const i=this._config[t],o=i?this.hass.states[i]:void 0;if(!i||void 0===o)return"---";const n=null===i.match("^weather.")?o.state:this._firstDayProp("entity_forecast_max"===t?"temperature":"templow");if(null==n||""===n||!Number.isFinite(Number(n)))return"---";const a=e||!0!==this._config.option_today_temperature_decimals?0:1;return Number(n).toLocaleString(this.locale,{minimumFractionDigits:a,maximumFractionDigits:a})}get slotForecastMax(){const t=this._todayForecastTemp("entity_forecast_max"),e="---"!==t?L`<div class="unit-temp-small">${this.getUOM("temperature")}</div>`:L``;return L`
      <li data-slot="forecast_max">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:thermometer-high"></ha-icon>
          </div>
          <div class="slot-text">${this.localeTextForecastMax}&nbsp;</div>
          <div class="slot-text forecast-max-text">${t}</div>${e}
        </div>
      </li>
    `}get slotForecastMin(){const t=this._todayForecastTemp("entity_forecast_min"),e="---"!==t?L`<div class="unit-temp-small">${this.getUOM("temperature")}</div>`:L``;return L`
      <li data-slot="forecast_min">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:thermometer-low"></ha-icon>
          </div>
          <div class="slot-text">${this.localeTextForecastMin}&nbsp;</div>
          <div class="slot-text forecast-min-text">${t}</div>${e}
        </div>
      </li>
    `}get slotTempNext(){const t=!0===this._config.option_today_temperature_decimals?1:0,e=this._config.entity_temp_next_label&&void 0!==this.hass.states[this._config.entity_temp_next_label]?this.hass.states[this._config.entity_temp_next_label].state.toLowerCase().includes("min")||this.hass.states[this._config.entity_temp_next_label].state.toLowerCase().includes("low")?"mdi:thermometer-low":"mdi:thermometer-high":"mdi:help-box",i=this._config.entity_temp_next&&void 0!==this.hass.states[this._config.entity_temp_next]?Number(this.hass.states[this._config.entity_temp_next].state).toLocaleString(this.locale,{minimumFractionDigits:t,maximumFractionDigits:t}):"---",o=this._config.entity_temp_next_label&&void 0!==this.hass.states[this._config.entity_temp_next_label]?this.hass.states[this._config.entity_temp_next_label].state:"",n="---"!==i?L`<div class="slot-text unit-temp-small">${this.getUOM("temperature")}</div>`:L``;return L`
      <li data-slot="temp_next">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="${e}"></ha-icon>
          </div>
          <div class="slot-text temp-next-text">${o} ${i}</div>
          ${n}
        </div>
      </li>
    `}get slotTempFollowing(){const t=!0===this._config.option_today_temperature_decimals?1:0,e=this._config.entity_temp_following_label&&void 0!==this.hass.states[this._config.entity_temp_following_label]?this.hass.states[this._config.entity_temp_following_label].state.toLowerCase().includes("min")||this.hass.states[this._config.entity_temp_following_label].state.toLowerCase().includes("low")?"mdi:thermometer-low":"mdi:thermometer-high":"mdi:help-box",i=this._config.entity_temp_following&&void 0!==this.hass.states[this._config.entity_temp_following]?Number(this.hass.states[this._config.entity_temp_following].state).toLocaleString(this.locale,{minimumFractionDigits:t,maximumFractionDigits:t}):"---",o=this._config.entity_temp_following_label&&void 0!==this.hass.states[this._config.entity_temp_following_label]?this.hass.states[this._config.entity_temp_following_label].state:"",n="---"!==i?L`<div class="slot-text unit-temp-small">${this.getUOM("temperature")}</div>`:L``;return L`
      <li data-slot="temp_following">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="${e}"></ha-icon>
          </div>
          <div class="slot-text temp-following-text">${o} ${i}</div>
          ${n}
        </div>
      </li>
    `}_slotTempExtreme(t){const e=!0===this._config.option_today_temperature_decimals?1:0,i="max"===t?this._config.entity_observed_max:this._config.entity_observed_min,o=i?this.hass.states[i]:void 0,n=void 0===o||""===o.state?NaN:Number(o.state),a=Number.isFinite(n)?n.toLocaleString(this.locale,{minimumFractionDigits:e,maximumFractionDigits:e}):"---",s=this._todayForecastTemp("max"===t?"entity_forecast_max":"entity_forecast_min",!0),r="---"!==a?L`<div class="unit-temp-small">${this.getUOM("temperature")}</div>`:L``,l="---"!==s?"°":"";return L`
      <li data-slot="temp_${t}imums" title=${Yt(this.locale,`temp_${t}_hint`)}>
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon=${"max"===t?"mdi:thermometer-high":"mdi:thermometer-low"}></ha-icon>
          </div>
          <div class="slot-text">${Yt(this.locale,`temp_${t}_short`)}&nbsp;</div>
          <div class="slot-text observed-${t}-text">${a}</div>${r}
          <div class="slot-text trim slot-forecast">&nbsp;(<span class="forecast-${t}-text">${s}</span>${l})</div>
        </div>
      </li>
    `}get slotTempMaximums(){return this._slotTempExtreme("max")}get slotTempMinimums(){return this._slotTempExtreme("min")}get slotUvSummary(){const t=this._config.entity_uv_alert_summary&&void 0!==this.hass.states[this._config.entity_uv_alert_summary]&&"unknown"!==this.hass.states[this._config.entity_uv_alert_summary].state&&"unavailable"!==this.hass.states[this._config.entity_uv_alert_summary].state?"unknown"!==this.hass.states[this._config.entity_uv_alert_summary].state?this.hass.states[this._config.entity_uv_alert_summary].state:"Not Applicable":"---";return L`
      <li data-slot="uv_summary">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-sunny"></ha-icon>
          </div>
          <div class="slot-text trim daytime-uv-text" title="${this.localeTextUVRating} ${t}">${this.localeTextUVRating} ${t}</div>
        </div>
      </li>
    `}get slotFireDanger(){const t=this._config.entity_fire_danger,e=t&&void 0!==this.hass.states[t]?"unknown"!==this.hass.states[t].state&&"unavailable"!==this.hass.states[t].state?!1===this._config.option_color_fire_danger?this.hass.states[t].state:this.hass.states[t].state.toLocaleUpperCase():"Not Applicable":"---";var i=t&&!1!==this._config.option_color_fire_danger&&this.hass.states[t].attributes.color_fill?`background-color:${this.hass.states[t].attributes.color_fill}; color:${this.hass.states[t].attributes.color_text};`:"";return!1===this._config.option_color_fire_danger?L`
      <li data-slot="fire_danger">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:fire"></ha-icon>
          </div>
          <div class="slot-text trim fire-danger-text" style="${i}">${e} </div>
        </div>
      </li>`:(""===i&&(i="font-weight:300; padding-left:0px;"),L`
      <li>
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:fire"></ha-icon>
          </div>
          <div class="slot-text trim fire-danger-text">
            <p class="fire-danger-text-color" style="${i}">${e}</p>
          </div>
        </div>
      </li>`)}_gustPiece(t,e){return L`<span class="slot-gust"><div class="slot-text">(${this.localeTextGust}</div><span class="slot-piece"><div class="slot-text">${t}</div>${e})</span></span>`}get slotWind(){const t=this._config.entity_wind_speed&&this._config.option_show_beaufort?L`<div class="slot-text">BFT: ${this.currentBeaufort} -</div>`:"",e=this._config.entity_wind_bearing?L`<div class="slot-text">${this.currentWindBearing}</div>`:"",i=L`<div class="slot-text unit">${this.currentWindSpeedUnit}</div>`,o=this._config.entity_wind_speed?L`<span class="slot-piece"><div class="slot-text">${this.currentWindSpeed}</div>${i}</span>`:"",n=this._impliedKeys.has("entity_wind_gust")&&"---"===this.currentWindGust,a=this._config.entity_wind_gust&&!1!==this._config.option_show_gust_in_wind&&!n?this._gustPiece(this.currentWindGust,i):"";return L`
      <li data-slot="wind">
        <div class="slot">
          <div class="slot-icon">
            ${this._windIcon("mdi:weather-windy",this._config.option_wind_bearing_icon)}
          </div>
          <span class="slot-wrap">${t}${e}${o}${a}</span>
        </div>
      </li>
    `}get slotWindGust(){if(!this._config.entity_wind_gust)return L``;const t=L`<div class="slot-text unit">${this.currentWindSpeedUnit}</div>`;return L`
      <li data-slot="wind_gust">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-windy-variant"></ha-icon>
          </div>
          <div class="slot-text">${this.localeTextGust}&nbsp;</div>
          <div class="slot-text">${this.currentWindGust}</div>${t}
        </div>
      </li>
    `}get slotWindKt(){const t=this._config.entity_wind_speed_kt&&this._config.option_show_beaufort?L`<div class="slot-text">BFT: ${this.currentBeaufortKt} -</div>`:"",e=this._config.entity_wind_bearing?L`<div class="slot-text">${this.currentWindBearing}</div>`:"",i=L`<div class="slot-text unit">Kt</div>`,o=this._config.entity_wind_speed_kt?L`<span class="slot-piece"><div class="slot-text">${this.currentWindSpeedKt}</div>${i}</span>`:"",n=this._config.entity_wind_gust_kt?this._gustPiece(this.currentWindGustKt,i):"";return L`
      <li data-slot="wind_kt">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-windy"></ha-icon>
          </div>
          <span class="slot-wrap">${t}${e}${o}${n}</span>
        </div>
      </li>
    `}get slotVisibility(){var t,e;const i=this.currentVisibility,o=this._config.entity_visibility,n=o&&null!==o.match("^weather.")?null===(e=null===(t=this.hass.states[o])||void 0===t?void 0:t.attributes)||void 0===e?void 0:e.visibility_unit:void 0,a="---"!==i?null!=n?n:this.getUOM("length"):"";return L`
      <li data-slot="visibility">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="mdi:weather-fog"></ha-icon>
          </div>
          <div class="slot-text visibility-text">${i}</div>
          <div class="slot-text unit">${a}</div>
        </div>
      </li>
    `}get slotSunNext(){return this._config.entity_sun?this.sunSet.next:L``}get slotSunFollowing(){return this._config.entity_sun?this.sunSet.following:L``}get comfortFromDewPoint(){var t,e,i;if(!0!==this._config.option_show_comfort)return null;const o=this._config.entity_dew_point;if(!o)return null;const n=this.hass.states[o],a=null!==o.match("^weather.");if(!n||!a&&("unknown"===n.state||"unavailable"===n.state))return null;let s=Number(a?null===(t=n.attributes)||void 0===t?void 0:t.dew_point:n.state);if(!isFinite(s))return null;const r=a?null===(e=n.attributes)||void 0===e?void 0:e.temperature_unit:null===(i=n.attributes)||void 0===i?void 0:i.unit_of_measurement;String(null!=r?r:"").includes("F")&&(s=5*(s-32)/9);const l=s<10?"comfort_dry":s<13?"comfort_pleasant":s<16?"comfort_comfortable":s<18?"comfort_slightly_humid":s<21?"comfort_humid":s<24?"comfort_muggy":"comfort_heavy";return Yt(this.locale,l)}_gaugeRateForIcon(){var t;const e=null===(t=this._config)||void 0===t?void 0:t.entity_rain_rate,i=this.measuredRainRateMmH,o=this.constructor,n=Date.now();if(null!==i&&e){if(o._gaugeSeen.set(e,{t:n,rate:i}),i>0)return o._gaugeRain.set(e,{t:n,rate:i}),i;const t=o._gaugeRain.get(e);return t&&n-t.t<=9e5?t.rate:i}const a=e?o._gaugeSeen.get(e):void 0;return a&&n-a.t<=6e4?a.rate:null}get measuredRainRate(){const t=this._config.entity_rain_rate;if(!t)return null;const e=this.hass.states[t];if(!e||"unknown"===e.state||"unavailable"===e.state)return null;const i=Number(e.state);return isFinite(i)?i:null}get measuredRainRateMmH(){var t,e,i,o;const n=this.measuredRainRate;if(null===n)return null;const a=String(null!==(o=null===(i=null===(e=this.hass.states[null!==(t=this._config.entity_rain_rate)&&void 0!==t?t:""])||void 0===e?void 0:e.attributes)||void 0===i?void 0:i.unit_of_measurement)&&void 0!==o?o:"").trim().toLowerCase();return n*je.rainRatePerMmH(a)}static rainRatePerMmH(t){switch(t.replace(/\s+/g,"")){case"in/h":return 25.4;case"in/d":return 25.4/24;case"mm/min":return 60;case"mm/s":return 3600;case"mm/d":return 1/24;case"cm/h":return 10;default:return 1}}get forecastRainRate(){var t;const e=this.constructor,i=this.measuredRainRateMmH,o=this._config.entity_rain_rate;if(!o)return i;if(null!==i&&i>0)return e._lastRain.set(o,{t:Date.now(),rate:i}),i;const n=null!==(t=e._lastRain.get(o))&&void 0!==t?t:null;return null===n||Date.now()-n.t>54e5?i:Math.min(n.rate,1)}get forecastCloudFraction(){var t;const e=this.constructor,i=this.measuredCloudFraction,o=this._config.entity_solar_radiation;if(null!==i&&o)return e._lastDaylightCloud.set(o,{t:Date.now(),f:i}),i;const n=null!==(t=o?e._lastDaylightCloud.get(o):void 0)&&void 0!==t?t:null;return null!==n&&Date.now()-n.t<=216e5?n.f:this.providerCloudFraction}get providerCloudFraction(){var t,e;const i=this.namedCloudFraction;if(null!==i)return i;for(const i of[this._config.entity_hourly,this._config.weather_entity]){const o=je._percentToFraction(i?null===(e=null===(t=this.hass.states[i])||void 0===t?void 0:t.attributes)||void 0===e?void 0:e.cloud_coverage:void 0);if(null!==o)return o}return null}get namedCloudFraction(){var t,e,i,o;const n=null===(t=this._config)||void 0===t?void 0:t.entity_cloud_cover,a=n?null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[n]:void 0;return n&&a?je._percentToFraction(n.startsWith("weather.")?null===(o=a.attributes)||void 0===o?void 0:o.cloud_coverage:a.state):null}static _percentToFraction(t){if("number"!=typeof t&&"string"!=typeof t)return null;if("string"==typeof t&&""===t.trim())return null;const e=Number(t);return isFinite(e)&&e>=0&&e<=100?e/100:null}get measuredCloudFraction(){var t;const e=this.constructor,i=this._instantCloudFraction,o=this._config.entity_solar_radiation;if(!o)return i;const n=Date.now();let a=null!==(t=e._cloudSamples.get(o))&&void 0!==t?t:[];if(null!==i){const t=a[a.length-1];(!t||n-t.t>5e3)&&a.push({t:n,f:i})}if(a=a.filter(t=>n-t.t<=3e5),e._cloudSamples.set(o,a),0===a.length)return i;const s=a.map(t=>t.f).sort((t,e)=>t-e),r=Math.floor(s.length/2);return s.length%2?s[r]:(s[r-1]+s[r])/2}get _sunTooLowForPyranometer(){var t,e;const i=this._config.entity_sun?this.hass.states[this._config.entity_sun]:void 0,o=Number(null===(t=null==i?void 0:i.attributes)||void 0===t?void 0:t.elevation);if(!i||!isFinite(o))return"night"===this.dayOrNight;const n=Number(null===(e=i.attributes)||void 0===e?void 0:e.azimuth),a=!!isFinite(n)&&n>180,s=Number(a?this._config.option_cloud_min_elevation_pm:this._config.option_cloud_min_elevation_am);return o<(isFinite(s)&&s>0?s:10)}get _instantCloudFraction(){var t,e;const i=this._config.entity_solar_radiation,o=this._config.entity_sun;if(!i||!o)return null;const n=this.hass.states[i],a=this.hass.states[o];if(!n||!a)return null;if("unknown"===n.state||"unavailable"===n.state)return null;const s=Number(n.state),r=Number(null===(t=a.attributes)||void 0===t?void 0:t.elevation);if(isNaN(s)||isNaN(r))return null;const l=Number(null===(e=a.attributes)||void 0===e?void 0:e.azimuth),_=!!isFinite(l)&&l>180,c=Number(_?this._config.option_cloud_min_elevation_pm:this._config.option_cloud_min_elevation_am),d=isFinite(c)&&c>0?c:10;return se(s,r,Number(this._config.option_forecast_altitude)||0,d)}get slotCloudCover(){var t;let e="---",i="mdi:weather-cloudy";const o=this.measuredCloudFraction;if(null!==o){const t=function(t){return Math.round(8*Math.min(Math.max(t,0),1))}(o);e=!0===this._config.option_cloud_cover_oktas?`${t}/8`:`${Math.round(100*o)}%`,i=t<=1?"mdi:weather-sunny":t<=3?"mdi:weather-partly-cloudy":"mdi:weather-cloudy"}else{const i=this._config.entity_cloud_cover;if(i&&this.hass.states[i]){const o=null!==i.match("^weather.")?null===(t=this.hass.states[i].attributes)||void 0===t?void 0:t.cloud_coverage:this.hass.states[i].state;void 0!==o&&"unknown"!==o&&"unavailable"!==o&&isFinite(Number(o))&&(e=`${Math.round(Number(o))}%`)}}return L`
      <li data-slot="cloud_cover">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="${i}"></ha-icon>
          </div>
          <div class="slot-text">${this.localeTextCloudCover}&nbsp;</div>
          <div class="slot-text cloud-cover-text">${e}</div>
        </div>
      </li>
    `}get slotMoon(){if(!this._config.entity_moon)return L``;const t=this.hass.states[this._config.entity_moon];if(!t)return L``;const e=t.state;return L`
      <li data-slot="moon">
        <div class="slot">
          <div class="slot-icon">
            <ha-icon icon="${this.moonPhaseIcon(e)}"></ha-icon>
          </div>
          ${!0===this._config.option_moon_icon_only?L``:L`<div class="slot-text trim" title="${this.localeTextMoonPhase(e)}">${this.localeTextMoonPhase(e)}</div>`}
        </div>
      </li>
    `}moonPhaseIcon(t){switch(t){case"new_moon":return"mdi:moon-new";case"waxing_crescent":return"mdi:moon-waxing-crescent";case"first_quarter":return"mdi:moon-first-quarter";case"waxing_gibbous":return"mdi:moon-waxing-gibbous";case"full_moon":default:return"mdi:moon-full";case"waning_gibbous":return"mdi:moon-waning-gibbous";case"last_quarter":return"mdi:moon-last-quarter";case"waning_crescent":return"mdi:moon-waning-crescent"}}localeTextMoonPhase(t){return function(t,e){var i,o,n;const a=Jt(t);return null!==(n=null!==(o=null===(i=Gt[a])||void 0===i?void 0:i.moonPhases[e])&&void 0!==o?o:Gt.en.moonPhases[e])&&void 0!==n?n:e.split("_").map(t=>t.charAt(0).toUpperCase()+t.slice(1)).join(" ")}(this.locale,t)}get slotCustom1(){var t=this._config.custom1_icon?this._config.custom1_icon:"mdi:help-box",e=this._config.custom1_value&&void 0!==this.hass.states[this._config.custom1_value]?this.hass.states[this._config.custom1_value].state:"unknown",i=this._config.custom1_units?this._config.custom1_units:"",o=this._config.custom1_label?this._config.custom1_label:"";return L`
      <li data-slot="custom1">
        <div class="slot-icon">
          <ha-icon icon=${t}></ha-icon>
        </div>
        ${o?L`<div class="slot-text label-text">${o}</div>`:L``}
        <div class="slot-text trim custom-1-text" title="${e}">${e}</div><div class="slot-text unit">${i}</div>
      </li>
    `}get slotCustom2(){var t=this._config.custom2_icon?this._config.custom2_icon:"mdi:help-box",e=this._config.custom2_value&&void 0!==this.hass.states[this._config.custom2_value]?this.hass.states[this._config.custom2_value].state:"unknown",i=this._config.custom2_units?this._config.custom2_units:"",o=this._config.custom2_label?this._config.custom2_label:"";return L`
      <li data-slot="custom2">
        <div class="slot-icon">
          <ha-icon icon=${t}></ha-icon>
        </div>
        ${o?L`<div class="slot-text label-text">${o}</div>`:L``}
        <div class="slot-text trim custom-2-text" title="${e}">${e}</div><div class="slot-text unit">${i}</div>
      </li>
    `}get slotCustom3(){var t=this._config.custom3_icon?this._config.custom3_icon:"mdi:help-box",e=this._config.custom3_value&&void 0!==this.hass.states[this._config.custom3_value]?this.hass.states[this._config.custom3_value].state:"unknown",i=this._config.custom3_units?this._config.custom3_units:"",o=this._config.custom3_label?this._config.custom3_label:"";return L`
      <li data-slot="custom3">
        <div class="slot-icon">
          <ha-icon icon=${t}></ha-icon>
        </div>
        ${o?L`<div class="slot-text label-text">${o}</div>`:L``}
        <div class="slot-text trim custom-3-text" title="${e}">${e}</div><div class="slot-text unit">${i}</div>
      </li>
    `}get slotCustom4(){var t=this._config.custom4_icon?this._config.custom4_icon:"mdi:help-box",e=this._config.custom4_value&&void 0!==this.hass.states[this._config.custom4_value]?this.hass.states[this._config.custom4_value].state:"unknown",i=this._config.custom4_units?this._config.custom4_units:"",o=this._config.custom4_label?this._config.custom4_label:"";return L`
      <li data-slot="custom4">
        <div class="slot-icon">
          <ha-icon icon=${t}></ha-icon>
        </div>
        ${o?L`<div class="slot-text label-text">${o}</div>`:L``}
        <div class="slot-text trim custom-4-text" title="${e}">${e}</div><div class="slot-text unit">${i}</div>
      </li>
    `}get forecastIcon(){const t=this._config.entity_forecast_icon;if(!t||!this.hass.states[t])return"---";const e=this.hass.states[t].state,i=this.constructor,o=Date.now();if("unavailable"===e||"unknown"===e){const n=i._lastCondition.get(t);return n&&o-n.t<=1e4?n.state:e}return i._lastCondition.set(t,{t:o,state:e}),e}get currentTemperature(){const t=this._config.entity_temperature,e=!0===this._config.option_show_overview_decimals?1:0;return t&&this.hass.states[t]?null===t.match("^weather.")?Number(this.hass.states[t].state).toLocaleString(this.locale,{minimumFractionDigits:e,maximumFractionDigits:e}):void 0!==this.hass.states[t].attributes.temperature?Number(this.hass.states[t].attributes.temperature).toLocaleString(this.locale,{minimumFractionDigits:e,maximumFractionDigits:e}):"---":"---"}get currentApparentTemperature(){const t=this._config.entity_apparent_temp,e=!0===this._config.option_show_overview_decimals?1:0;return t&&this.hass.states[t]?this._impliedKeys.has("entity_apparent_temp")&&void 0===this.hass.states[t].attributes.apparent_temperature?"":t&&this.hass.states[t]?null===t.match("^weather.")?Number(this.hass.states[t].state).toLocaleString(this.locale,{minimumFractionDigits:e,maximumFractionDigits:e}):void 0!==this.hass.states[t].attributes.apparent_temperature?Number(this.hass.states[t].attributes.apparent_temperature).toLocaleString(this.locale,{minimumFractionDigits:e,maximumFractionDigits:e}):"---":"---":""}get currentHumidity(){const t=this._config.entity_humidity;return t&&this.hass.states[t]?null===t.match("^weather.")?"unknown"===this.hass.states[t].state||"unavailable"===this.hass.states[t].state?"---":Number(this.hass.states[t].state).toLocaleString(this.locale):void 0!==this.hass.states[t].attributes.humidity?Number(this.hass.states[t].attributes.humidity).toLocaleString(this.locale):"---":"---"}get currentRainfall(){const t=this._config.entity_rainfall,e=!0===this._config.option_today_rainfall_decimals?1:0;return t&&this.hass.states[t]?"unknown"===this.hass.states[t].state||"unavailable"===this.hass.states[t].state?"---":Number(this.hass.states[t].state).toLocaleString(this.locale,{minimumFractionDigits:e,maximumFractionDigits:e}):"---"}get currentPressure(){const t=this._config.entity_pressure;var e=this._config.option_pressure_decimals?Math.max(Math.min(this._config.option_pressure_decimals,3),0):0;if(!t||!this.hass.states[t])return"---";const i=null!==t.match("^weather."),o=je._number(i?this.hass.states[t].attributes.pressure:this.hass.states[t].state);return null===o?"---":i?o.toLocaleString(this.locale):o.toLocaleString(this.locale,{minimumFractionDigits:e,maximumFractionDigits:e})}get currentVisibility(){const t=this._config.entity_visibility;return t&&this.hass.states[t]?null===t.match("^weather.")?"unknown"===this.hass.states[t].state||"unavailable"===this.hass.states[t].state?"---":Number(this.hass.states[t].state).toLocaleString(this.locale):void 0!==this.hass.states[t].attributes.visibility?Number(this.hass.states[t].attributes.visibility).toLocaleString(this.locale):"---":"---"}get windBearingDegrees(){const t=this._config.entity_wind_bearing;if(!t||!this.hass.states[t])return null;const e=null===t.match("^weather.")?this.hass.states[t].state:this.hass.states[t].attributes.wind_bearing;if(null==e||""===e)return null;const i=Number(e);if(!isNaN(i))return i;const o=this.constructor.COMPASS_DEG[String(e).toUpperCase().trim()];return void 0!==o?o:null}_windIcon(t,e){const i=this.windBearingDegrees;return!0===e&&null!==i?L`<ha-icon icon="mdi:arrow-up" style="display:inline-block; transform: rotate(${(i+180)%360}deg);"></ha-icon>`:L`<ha-icon icon="${t}"></ha-icon>`}get currentWindBearing(){const t=this._config.entity_wind_bearing;return t&&this.hass.states[t]?null===t.match("^weather.")?"unknown"===this.hass.states[t].state||"unavailable"===this.hass.states[t].state?"---":isNaN(Number(this.hass.states[t].state))?this.hass.states[t].state:this.windDirections[Math.round(Number(this.hass.states[t].state)/360*16)]:void 0!==this.hass.states[t].attributes.wind_bearing?isNaN(Number(this.hass.states[t].attributes.wind_bearing))?this.hass.states[t].attributes.wind_bearing:this.windDirections[Math.round(Number(this.hass.states[t].attributes.wind_bearing)/360*16)]:"---":"---"}get currentWindSpeed(){var t;const e=Math.max(Math.min(Number(null!==(t=this._config.option_wind_decimals)&&void 0!==t?t:0),2),0),i=this._config.entity_wind_speed;return i&&this.hass.states[i]?null===i.match("^weather.")?"unknown"===this.hass.states[i].state||"unavailable"===this.hass.states[i].state?"---":Number(this.hass.states[i].state).toLocaleString(this.locale,{minimumFractionDigits:e,maximumFractionDigits:e}):void 0!==this.hass.states[i].attributes.wind_speed?Number(this.hass.states[i].attributes.wind_speed).toLocaleString(this.locale,{minimumFractionDigits:e,maximumFractionDigits:e}):"---":"---"}get currentWindSpeedUnit(){const t=this._config.entity_wind_speed;if(!t||!this.hass.states[t])return this.getUOM("length")+"/h";if(null!==t.match("^weather.")){const e=this.hass.states[t].attributes.wind_speed_unit;return void 0!==e?e:this.getUOM("length")+"/h"}const e=this.hass.states[t].attributes.unit_of_measurement;return"string"==typeof e&&e.length>0?e:this.getUOM("length")+"/h"}get currentWindGust(){var t;const e=Math.max(Math.min(Number(null!==(t=this._config.option_wind_decimals)&&void 0!==t?t:0),2),0),i=this._config.entity_wind_gust;return i&&this.hass.states[i]?null===i.match("^weather.")?"unknown"===this.hass.states[i].state||"unavailable"===this.hass.states[i].state?"---":Number(this.hass.states[i].state).toLocaleString(this.locale,{minimumFractionDigits:e,maximumFractionDigits:e}):void 0!==this.hass.states[i].attributes.wind_gust_speed?Number(this.hass.states[i].attributes.wind_gust_speed).toLocaleString(this.locale,{minimumFractionDigits:e,maximumFractionDigits:e}):"---":"---"}get currentWindSpeedKt(){var t;const e=Math.max(Math.min(Number(null!==(t=this._config.option_wind_decimals)&&void 0!==t?t:0),2),0),i=this._config.entity_wind_speed_kt;return i&&this.hass.states[i]?null===i.match("^weather.")?Number(this.hass.states[i].state).toLocaleString(this.locale,{minimumFractionDigits:e,maximumFractionDigits:e}):void 0!==this.hass.states[i].attributes.wind_speed?Number(this.hass.states[i].attributes.wind_speed).toLocaleString(this.locale,{minimumFractionDigits:e,maximumFractionDigits:e}):"---":"---"}get currentWindGustKt(){var t;const e=Math.max(Math.min(Number(null!==(t=this._config.option_wind_decimals)&&void 0!==t?t:0),2),0),i=this._config.entity_wind_gust_kt;return i&&this.hass.states[i]?Number(this.hass.states[i].state).toLocaleString(this.locale,{minimumFractionDigits:e,maximumFractionDigits:e}):"---"}get windDirections(){return ee(this.locale)}get currentBeaufort(){const t=this._config.entity_wind_speed;if(t&&this.hass.states[t]&&!isNaN(Number(this.hass.states[t].state))){const e=Number(this.hass.states[t].state);switch(this.hass.states[t].attributes.unit_of_measurement){case"mph":return e>=73?"12":e>=64?"11":e>=55?"10":e>=47?"9":e>=39?"8":e>=32?"7":e>=25?"6":e>=19?"5":e>=13?"4":e>=8?"3":e>=4?"2":e>=1?"1":"0";case"m/s":return e>=32.7?"12":e>=28.5?"11":e>=24.5?"10":e>=20.8?"9":e>=17.2?"8":e>=13.9?"7":e>=10.8?"6":e>=8?"5":e>=5.5?"4":e>=3.4?"3":e>=1.6?"2":e>=.5?"1":"0";default:return e>=118?"12":e>=103?"11":e>=89?"10":e>=75?"9":e>=62?"8":e>=50?"7":e>=39?"6":e>=29?"5":e>=20?"4":e>=12?"3":e>=6?"2":e>=2?"1":"0"}}return"---"}get currentBeaufortKt(){const t=this._config.entity_wind_speed_kt;if(t&&this.hass.states[t]&&!isNaN(Number(this.hass.states[t].state))){const e=Number(this.hass.states[t].state);return e>=64?"12":e>=56?"11":e>=48?"10":e>=41?"9":e>=34?"8":e>=28?"7":e>=22?"6":e>=17?"5":e>=11?"4":e>=7?"3":e>=4?"2":e>=1?"1":"0"}return"---"}get sunSet(){var t,e,i;switch(this.timeFormat){case"12hour":e=this._config.entity_sun&&void 0!==this.hass.states[this._config.entity_sun]?new Date(this.hass.states[this._config.entity_sun].attributes.next_setting).toLocaleTimeString(this.locale,{hour:"numeric",minute:"2-digit",hour12:!0}).replace(" am","am").replace(" pm","pm"):"",i=this._config.entity_sun&&void 0!==this.hass.states[this._config.entity_sun]?new Date(this.hass.states[this._config.entity_sun].attributes.next_rising).toLocaleTimeString(this.locale,{hour:"numeric",minute:"2-digit",hour12:!0}).replace(" am","am").replace(" pm","pm"):"";break;case"24hour":e=this._config.entity_sun&&void 0!==this.hass.states[this._config.entity_sun]?new Date(this.hass.states[this._config.entity_sun].attributes.next_setting).toLocaleTimeString(this.locale,{hour:"2-digit",minute:"2-digit",hour12:!1}):"",i=this._config.entity_sun&&void 0!==this.hass.states[this._config.entity_sun]?new Date(this.hass.states[this._config.entity_sun].attributes.next_rising).toLocaleTimeString(this.locale,{hour:"2-digit",minute:"2-digit",hour12:!1}):"";break;case"system":e=this._config.entity_sun&&void 0!==this.hass.states[this._config.entity_sun]?new Date(this.hass.states[this._config.entity_sun].attributes.next_setting).toLocaleTimeString(this.locale||navigator.language,{timeStyle:"short"}).replace(" am","am").replace(" pm","pm"):"",i=this._config.entity_sun&&void 0!==this.hass.states[this._config.entity_sun]?new Date(this.hass.states[this._config.entity_sun].attributes.next_rising).toLocaleTimeString(this.locale||navigator.language,{timeStyle:"short"}).replace(" am","am").replace(" pm","pm"):""}if(this._config.entity_sun&&void 0!==this.hass.states[this._config.entity_sun]){const o=null!==(t=this.hass.states[this._config.entity_sun].attributes)&&void 0!==t?t:{},n=new Date(o.next_rising),a=new Date(o.next_setting),s=(new Date).toDateString(),r=(t,e)=>isNaN(t.getTime())||t.toDateString()===s?e:`${t.toLocaleDateString(this.locale,{weekday:"short"})} ${e}`;i=r(n,i),e=r(a,e);const l=o.elevation;return(isNaN(n.getTime())||isNaN(a.getTime())?void 0!==l?l>0:"above_horizon"===this.hass.states[this._config.entity_sun].state:a.getTime()<n.getTime())?{next:L`
            <li>
              <div class="slot-icon">
                <ha-icon id="sun-next-icon" icon="mdi:weather-sunset-down"></ha-icon>
              </div>
              <div class="slot-text sun-next-text">${e}</div>
            </li>`,following:L`
            <li>
              <div class="slot-icon">
                <ha-icon id="sun-following-icon" icon="mdi:weather-sunset-up"></ha-icon>
              </div>
              <div class="slot-text sun-following-text">${i}</div>
            </li>`,nextText:e,followingText:i,nextIcon:"mdi:weather-sunset-down",followingIcon:"mdi:weather-sunset-up"}:{next:L`
            <li>
              <div class="slot-icon">
                <ha-icon id="sun-next-icon" icon="mdi:weather-sunset-up"></ha-icon>
              </div>
              <div class="slot-text sun-next-text">${i}</div>
            </li>`,following:L`
            <li>
              <div class="slot-icon">
                <ha-icon id="sun-following-icon" icon="mdi:weather-sunset-down"></ha-icon>
              </div>
              <div class="slot-text sun-following-text">${e}</div>
            </li>`,nextText:i,followingText:e,nextIcon:"mdi:weather-sunset-up",followingIcon:"mdi:weather-sunset-down"}}return{next:L``,following:L``,nextText:"",followingText:"",nextIcon:"",followingIcon:""}}get timeFormat(){var t,e;const i=this._config.option_time_format;if("12hour"===i||"24hour"===i)return i;const o=null===(e=null===(t=this.hass)||void 0===t?void 0:t.locale)||void 0===e?void 0:e.time_format;return"12"===o?"12hour":"24"===o?"24hour":"system"}_formatDate(t){var e,i;const o=null===(i=null===(e=this.hass)||void 0===e?void 0:e.locale)||void 0===i?void 0:i.date_format,n=this.locale||navigator.language;switch(o){case"DMY":default:return t.toLocaleDateString(n,{weekday:"short",day:"numeric",month:"short",year:"numeric"}).replace(",","");case"MDY":return t.toLocaleDateString(n,{weekday:"short",month:"short",day:"numeric",year:"numeric"}).replace(",","");case"YMD":return t.toLocaleDateString(n,{weekday:"short",year:"numeric",month:"short",day:"numeric"}).replace(",","")}}_effectsPlan(){var t,e,i;const o=null===(t=this._config)||void 0===t?void 0:t.option_effects;if("subtle"!==o&&"full"!==o)return null;const n=this._effectsBeaufort();return Et({iconName:this._effectiveIconName(this._weatherIcon(this.forecastIcon)),night:"night"===this.dayOrNight,rainRateMmH:this._gaugeRateForIcon(),cloudFraction:this.measuredCloudFraction,beaufort:n,lightningKm:this._lightningFresh()&&null!==(i=null===(e=this._lightningDistance())||void 0===e?void 0:e.km)&&void 0!==i?i:null,temperatureC:this._temperatureC,visibilityKm:this._visibilityKm,sunElevation:this._sunAttribute("elevation"),sunMorning:(()=>{const t=this._sunAttribute("azimuth");return null===t?null:t<180})(),minutesSinceRain:this._minutesSinceRain(),quality:o})}_effectsBeaufort(){const t=this._reading(this._config.entity_wind_speed,"wind_speed","wind_speed_unit");if(!t)return null;if(/^\s*(b(eau)?f(or)?t?|beaufort)\s*$/i.test(t.unit))return Math.max(0,Math.min(12,Math.round(t.value)));const e=ne(t.value,t.unit||("mi"===this.getUOM("length")?"mph":"km/h")),i=[.99,5,11,19,28,38,49,61,74,88,102,117].findIndex(t=>e<=t);return-1===i?12:i}_lightningFresh(){var t,e,i,o;const n=null===(t=this._config)||void 0===t?void 0:t.entity_lightning_distance,a=n?null===(o=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[n])||void 0===o?void 0:o.last_changed:void 0;if(!a)return!0;const s=Date.parse(a);return!isFinite(s)||Date.now()-s<=18e5}_reading(t,e,i){var o,n,a,s,r;if(!t)return null;const l=null===(n=null===(o=this.hass)||void 0===o?void 0:o.states)||void 0===n?void 0:n[t];if(!l)return null;const _=null!==t.match("^weather."),c=_?null===(a=l.attributes)||void 0===a?void 0:a[e]:"unknown"===l.state||"unavailable"===l.state?void 0:l.state,d=null==c||""===c?NaN:Number(c);return isFinite(d)?{value:d,unit:String(null!==(r=null===(s=l.attributes)||void 0===s?void 0:s[_?i:"unit_of_measurement"])&&void 0!==r?r:"")}:null}get _temperatureC(){var t;const e=this._reading(null===(t=this._config)||void 0===t?void 0:t.entity_temperature,"temperature","temperature_unit");if(!e)return null;const i=(e.unit||this.getUOM("temperature")).replace(/[\s°º]/g,"").toUpperCase();return"F"===i?5*(e.value-32)/9:"K"===i?e.value-273.15:e.value}get _visibilityKm(){var t;const e=this._reading(null===(t=this._config)||void 0===t?void 0:t.entity_visibility,"visibility","visibility_unit");if(!e)return null;const i=(e.unit||this.getUOM("length")).trim().toLowerCase();return i.startsWith("mi")?1.609344*e.value:"m"===i?e.value/1e3:"ft"===i?3048e-7*e.value:e.value}_minutesSinceRain(){const t=this.measuredRainRate;if(null===t||t>0)return null;const e=this._config.entity_rain_rate,i=e?this.constructor._gaugeRain.get(e):void 0;return i?(Date.now()-i.t)/6e4:null}_sunAttribute(t){var e,i,o,n,a;const s=null===(e=this._config)||void 0===e?void 0:e.entity_sun,r=s?Number(null===(a=null===(n=null===(o=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===o?void 0:o[s])||void 0===n?void 0:n.attributes)||void 0===a?void 0:a[t]):NaN;return isFinite(r)?r:null}get _fxArea(){var t;return"card"===(null===(t=this._config)||void 0===t?void 0:t.option_effects_area)?"card":"overview"}_fxHost(t){return this._fxPlan&&this._fxArea===t?" fx-host":""}_fxLayer(t){return this._fxPlan&&this._fxArea===t?function(t,e,i){const o=Pt(t.cloudOpacity*("card"===e?.85:1)),n=t.rain,a=t.snow,s=i?`;--fx-bg:${i}`:"";return L`<div class="fx fx-${e}" aria-hidden="true" data-sky=${t.sky} data-tint=${t.tint}
      ?data-night=${t.night} ?data-freezing=${t.freezing} ?data-blizzard=${t.blizzard} style="--fx-cloud-op:${o}${s}">
    <div class="fx-sky"></div>
    ${t.glow?L`<div class="fx-glow"></div>`:B}
    ${t.heat?L`<div class="fx-heat"></div>`:B}
    ${t.golden>0?L`<div class="fx-golden" ?data-morning=${t.goldenMorning} style="--g:${t.golden}"></div>`:B}
    ${t.frost?L`<div class="fx-frost"></div>`:B}
    ${t.stars?L`<div class="fx-stars"></div><div class="fx-stars fx-stars-2"></div>`:B}
    ${t.rainbow>0?L`<div class="fx-rainbow" style="--rb:${t.rainbow}"></div>`:B}
    ${Mt.slice(0,t.clouds).map(t=>{const e=Pt(100*t.speed,0);return L`<div class="fx-cloud" style="--y:${t.y}px;--w:${t.w}%;--dur:${e}s;--delay:-${Pt(e*t.start/100,0)}s;--x0:${t.start}%"></div>`})}
    ${t.fog?L`<div class="fx-fog" style="--fog-op:${t.fogOpacity}"></div><div class="fx-fog fx-fog-2" style="--fog-op:${Pt(.8*t.fogOpacity)}"></div>`:B}
    ${n?L`<div class="fx-rain-wrap" style="--fx-slant:${n.slantDeg}deg">
      <div class="fx-rain fx-rain-1" style="--op:${Pt(n.opacity)};--fall:${1}s"></div>
      ${n.layers>1?L`<div class="fx-rain fx-rain-2" style="--op:${Pt(.65*n.opacity)};--fall:${Pt(1.3)}s"></div>`:B}
    </div>`:B}
    ${t.hail?L`<div class="fx-hail-wrap"><div class="fx-hail" style="--op:${t.hail.opacity};--fall:${1.4}s"></div></div>`:B}
    ${a?L`<div class="fx-snow-rot" style="--fx-snow-slant:${a.slantDeg}deg"><div class="fx-snow-wrap" style="--fx-sway:${a.swayPx}px">
      <div class="fx-snow fx-snow-1" style="--op:${Pt(a.opacity)};--fall:${10}s"></div>
      ${a.layers>1?L`<div class="fx-snow fx-snow-2" style="--op:${Pt(.6*a.opacity)};--fall:${Pt(14)}s"></div>`:B}
    </div></div>`:B}
    ${t.flash?L`<div class="fx-flash" style="--flash-peak:${t.flashPeak}"></div>`:B}
  </div>`}(this._fxPlan,t,this._fxBg):L``}_readFxBackground(){var t;const e=null===(t=this.hass)||void 0===t?void 0:t.themes;if(this._fxBgRead&&e===this._fxBgThemes)return;this._fxBgRead=!0,this._fxBgThemes=e;const i=()=>{const t=function(t){let e;try{e=getComputedStyle(t)}catch(t){return Dt}const i="undefined"!=typeof CSS&&"function"==typeof CSS.supports?t=>CSS.supports("color",t):()=>!1;for(const t of["--ha-card-background","--card-background-color"]){const o=e.getPropertyValue(t).trim();if(o&&i(o))return o}return Dt}(this);t!==this._fxBg&&(this._fxBg=t,this.requestUpdate())};i(),"function"==typeof requestAnimationFrame&&requestAnimationFrame(()=>{this.isConnected&&i()})}_effectiveIconName(t,e=!1,i=!1){var o,n,a,s,r,l,_,c;this._skyMeasured=!1;let d=e?t.replace("-night","-day"):t;if(e&&i&&(d=d.replace("-day","-night")),!e&&!1!==(null===(o=this._config)||void 0===o?void 0:o.option_sun_overrides_icon)&&(null===(n=this._config)||void 0===n?void 0:n.entity_sun)&&(null===(a=this.hass)||void 0===a?void 0:a.states[this._config.entity_sun])&&(d="day"===this.dayOrNight?d.replace("-night","-day"):d.replace("-day","-night")),!e&&!0===(null===(s=this._config)||void 0===s?void 0:s.option_cloud_overrides_icon)){let t=/^(clear|cloudy(-[123])?)(-(day|night))?$/.test(d);const e=this._gaugeRateForIcon(),i=this.measuredCloudFraction,o=null!==i&&i<.15&&(null===e||0===e),n=/^(rainy|pouring|drizzle)/.test(d),a=void 0!==(null===(r=this._config)||void 0===r?void 0:r.entity_rain_rate)&&null!==e&&0===e,s=n&&a;if(!o&&!s||t||(t=!0),t&&null!==e&&e>0){d=`${e<2.5?"rainy-1":e<10?"rainy-2":"rainy-3"}-${this.dayOrNight}`}else if(t){const t=this.measuredCloudFraction,e=null!=t?t:this._sunTooLowForPyranometer?this.namedCloudFraction:null;if(null===e&&s)d="cloudy";else if(null!==e){const i=[.25,.5,.75],o=.05,n=this.constructor,a=null!==t?null!==(l=this._config.entity_solar_radiation)&&void 0!==l?l:"":`night:${null!==(_=this._config.entity_cloud_cover)&&void 0!==_?_:""}`,s=null!==(c=n._cloudBand.get(a))&&void 0!==c?c:null;let r=i.filter(t=>e>=t).length;if(null!==s&&r!==s){const t=i[Math.min(s,r)];Math.abs(e-t)<o&&(r=s)}n._cloudBand.set(a,r),d=`${["clear","cloudy-1","cloudy-2","cloudy-3"][r]}-${this.dayOrNight}`,this._skyMeasured=null!==t}}}return d}_getIconUrl(t,e=!1,i=!1){var o,n,a,s,r;const l=null!==(n=null===(o=this._config)||void 0===o?void 0:o.icon_pack)&&void 0!==n?n:"default",_=this._effectiveIconName(t,e,i),c=this._skyMeasured;if("default"===l){const t=(null===(a=this._config)||void 0===a?void 0:a.option_static_icons)?"s-":"a-";return this._iconBaseUrl()+t+_+".svg"}const d=this._iconToWcc(_);if("ha-official"===l)return`https://cdn.jsdelivr.net/gh/scinos/lovelace-weather-icons@main/svg/${this._iconToHa(_)}.svg`;const u=this._iconToMeteocons(_);if("meteocons-fill"===l)return`https://cdn.jsdelivr.net/gh/basmilius/weather-icons/production/fill/all/${u}.svg`;if("meteocons-line"===l)return`https://cdn.jsdelivr.net/gh/basmilius/weather-icons/production/line/all/${u}.svg`;if("photoreal"===l)return this._iconBaseUrl()+"p-"+this._iconToPhotoreal(_,c)+".webp";if("custom"===l&&(null===(s=this._config)||void 0===s?void 0:s.icon_pack_path))return this._config.icon_pack_path.replace("{condition}",d);const h=(null===(r=this._config)||void 0===r?void 0:r.option_static_icons)?"s-":"a-";return this._iconBaseUrl()+h+_+".svg"}_iconSrc(t){var e,i,o;const n=this._iconBaseUrl(),a=null!==(i=null===(e=this._config)||void 0===e?void 0:e.icon_pack)&&void 0!==i?i:"default";if("custom"===a||"ha-official"===a||a.startsWith("meteocons"))return t;if(!t.startsWith(n))return t;return null!==(o=be(n,t.slice(n.length).split("?")[0],qt,()=>this.requestUpdate()))&&void 0!==o?o:t}_iconBaseUrl(){const t=import.meta.url.split("?")[0];return t.substring(0,t.lastIndexOf("/")+1)}_iconToWcc(t){var e;return null!==(e=this._wccOrNull(t))&&void 0!==e?e:"cloudy"}_wccOrNull(t){var e;return null!==(e={"clear-day":"clear-day","clear-night":"clear-night","cloudy-1-day":"partlycloudy-day","cloudy-1-night":"partlycloudy-night","cloudy-2-day":"partlycloudy-day","cloudy-2-night":"partlycloudy-night",cloudy:"cloudy","cloudy-3-day":"cloudy","cloudy-3-night":"cloudy","haze-day":"fog","haze-night":"fog","frost-day":"snow","frost-night":"snow","rainy-2":"rain","rainy-2-day":"rain","rainy-2-night":"rain",wind:"wind","fog-day":"fog","fog-night":"fog","rainy-1-day":"rain","rainy-1-night":"rain","rainy-3-day":"rain","rainy-3-night":"rain",dust:"exceptional","snowy-3":"snow","snow-and-sleet-mix":"sleet","scattered-thunderstorms-day":"lightning-rain","scattered-thunderstorms-night":"lightning-rain","rainy-3":"pouring","tropical-storm":"exceptional","rain-and-sleet-mix":"sleet",hail:"hail","isolated-thunderstorms-day":"lightning","isolated-thunderstorms-night":"lightning",unknown:"cloudy"}[t])&&void 0!==e?e:this._guessWcc(t)}_guessWcc(t){const e=/-night$/.test(t);return/^clear/.test(t)?e?"clear-night":"clear-day":/^(cloudy|overcast)/.test(t)?"cloudy":/^(rainy|drizzle|showers?)/.test(t)?"rain":/^(snowy|frost)/.test(t)?"snow":/^(sleet|rain-and)/.test(t)?"sleet":/^(fog|haze|mist)/.test(t)?"fog":/^hail/.test(t)?"hail":/^wind/.test(t)?"wind":/thunder/.test(t)?"lightning-rain":/^(exceptional|tornado|hurricane)/.test(t)?"exceptional":null}_iconToPhotoreal(t,e=!1){var i;if("tropical-storm"===t||"dust"===t||"unknown"===t)return t;const o=/^cloudy-([123])-(day|night)$/.exec(t);return o?`${["mostlysunny",e?"brokenclouds":"partlycloudy","mostlycloudy"][Number(o[1])-1]}-${o[2]}`:/^rainy-1(-|$)/.test(t)?"lightrain":null!==(i=this._wccOrNull(t))&&void 0!==i?i:"unknown"}_iconToHa(t){var e;return null!==(e={"clear-day":"sunny","clear-night":"clear-night","cloudy-1-day":"partlycloudy","cloudy-1-night":"partlycloudy-night","cloudy-2-day":"partlycloudy","cloudy-2-night":"partlycloudy-night","cloudy-3-day":"cloudy","cloudy-3-night":"cloudy",cloudy:"cloudy",drizzle:"rainy","fog-day":"fog","fog-night":"fog",fog:"fog",hail:"hail","rainy-1-day":"rainy","rainy-1-night":"rainy","rainy-2-day":"rainy","rainy-2-night":"rainy","rainy-3-day":"pouring","rainy-3-night":"pouring","rainy-3":"pouring","rain-and-sleet-mix":"snowy-rainy","rain-and-snow-mix":"snowy-rainy","snowy-1-day":"snowy","snowy-1-night":"snowy","snowy-2-day":"snowy","snowy-2-night":"snowy","snowy-3-day":"snowy","snowy-3-night":"snowy","snow-and-sleet-mix":"snowy-rainy","isolated-thunderstorms-day":"lightning","isolated-thunderstorms-night":"lightning","scattered-thunderstorms-day":"lightning-rainy","scattered-thunderstorms-night":"lightning-rainy",thunderstorms:"lightning-rainy",wind:"windy","windy-variant":"windy-variant",dust:"fog","dust-wind":"windy","haze-day":"fog","haze-night":"fog",unknown:"cloudy"}[t])&&void 0!==e?e:"cloudy"}_iconToMeteocons(t){var e;return null!==(e={"clear-day":"clear-day","clear-night":"clear-night","cloudy-1-day":"partly-cloudy-day","cloudy-1-night":"partly-cloudy-night","cloudy-2-day":"partly-cloudy-day","cloudy-2-night":"partly-cloudy-night","cloudy-3-day":"overcast-day","cloudy-3-night":"overcast-night",cloudy:"cloudy","haze-day":"haze","haze-night":"haze","frost-day":"snow","frost-night":"snow","rainy-2":"drizzle",wind:"wind","fog-day":"fog","fog-night":"fog","rainy-1-day":"rain","rainy-1-night":"rain","rainy-3-day":"rain","rainy-3-night":"rain",dust:"dust-wind","snowy-3":"snow","snow-and-sleet-mix":"sleet","scattered-thunderstorms-day":"thunderstorms-rain","scattered-thunderstorms-night":"thunderstorms-rain","rainy-3":"rain","tropical-storm":"tornado","rain-and-sleet-mix":"sleet",hail:"hail","isolated-thunderstorms-day":"thunderstorms","isolated-thunderstorms-night":"thunderstorms",unknown:"not-available"}[t])&&void 0!==e?e:"not-available"}_weatherIcon(t){switch(t){case"sunny":case"clear":return this.iconClear;case"mostly-sunny":case"mostly_sunny":return this.iconMostlySunny;case"partly-cloudy":case"partly_cloudy":case"partlycloudy":return this.iconPartlyCloudy;case"cloudy":return this.iconCloudy;case"hazy":case"hazey":case"haze":return this.iconHazy;case"frost":return this.iconFrost;case"light-rain":case"light_rain":return this.iconLightRain;case"wind":case"windy":return this.iconWindy;case"fog":case"foggy":return this.iconFog;case"showers":case"shower":return this.iconShowers;case"rain":case"rainy":return this.iconRain;case"dust":case"dusty":return this.iconDust;case"snow":case"snowy":return this.iconSnow;case"snowy-rainy":case"snowy_rainy":case"snowyrainy":return this.iconSnowRain;case"storm":case"storms":case"stormy":return this.iconStorm;case"light-showers":case"light-shower":case"light_showers":case"light_shower":return this.iconLightShowers;case"heavy-showers":case"heavy-shower":case"heavy_showers":case"heavy_shower":case"pouring":return this.iconHeavyShowers;case"cyclone":case"tropical-cyclone":case"tropical_cyclone":case"tropicalcyclone":return this.iconCyclone;case"clear-day":case"clear_day":return this.iconClearDay;case"clear-night":case"clear_night":return this.iconClearNight;case"sleet":return this.iconSleet;case"partly-cloudy-day":case"partly_cloudy_day":return this.iconPartlyCloudyDay;case"partly-cloudy-night":case"partly_cloudy_night":return this.iconPartlyCloudyNight;case"hail":return this.iconHail;case"lightning":case"lightning-rainy":case"lightning_rainy":case"thunderstorm":case"thunderstorms":return this.iconLightning;case"windy-variant":case"windy_variant":return this.iconWindyVariant}return"unknown"}get dayOrNight(){var t,e;if(this._config.entity_sun&&void 0!==this.hass.states[this._config.entity_sun]){const i=this.hass.states[this._config.entity_sun];if("above_horizon"===i.state)return"day";if("below_horizon"===i.state)return"night";const o=Number(null===(t=i.attributes)||void 0===t?void 0:t.elevation);return void 0!==(null===(e=i.attributes)||void 0===e?void 0:e.elevation)&&isFinite(o)&&o>-.833?"day":"night"}return"day"}get iconClear(){return`clear-${this.dayOrNight}`}get iconMostlySunny(){return`cloudy-1-${this.dayOrNight}`}get iconPartlyCloudy(){return`cloudy-2-${this.dayOrNight}`}get iconCloudy(){return"cloudy"}get iconHazy(){return`haze-${this.dayOrNight}`}get iconFrost(){return`frost-${this.dayOrNight}`}get iconLightRain(){return"rainy-2"}get iconWindy(){return"wind"}get iconFog(){return`fog-${this.dayOrNight}`}get iconShowers(){return`rainy-1-${this.dayOrNight}`}get iconRain(){return`rainy-3-${this.dayOrNight}`}get iconDust(){return"dust"}get iconSnow(){return"snowy-3"}get iconSnowRain(){return"snow-and-sleet-mix"}get iconStorm(){return`scattered-thunderstorms-${this.dayOrNight}`}get iconLightShowers(){return`rainy-1-${this.dayOrNight}`}get iconHeavyShowers(){return"rainy-3"}get iconCyclone(){return"tropical-storm"}get iconClearDay(){return"clear-day"}get iconClearNight(){return"clear-night"}get iconSleet(){return"rain-and-sleet-mix"}get iconPartlyCloudyDay(){return"cloudy-1-day"}get iconPartlyCloudyNight(){return"cloudy-1-night"}get iconHail(){return"hail"}get iconLightning(){return`isolated-thunderstorms-${this.dayOrNight}`}get iconWindyVariant(){return"wind"}get compact(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.option_compact_slots)}get locale(){var t,e,i,o,n;try{return Intl.NumberFormat(this._config.option_locale),je._intlLanguage(null!==(t=this._config.option_locale)&&void 0!==t?t:null===(i=null===(e=this.hass)||void 0===e?void 0:e.locale)||void 0===i?void 0:i.language)}catch(t){return je._intlLanguage(null===(n=null===(o=this.hass)||void 0===o?void 0:o.locale)||void 0===n?void 0:n.language)}}static _intlLanguage(t){if(void 0!==t)return/^ua(-|$)/i.test(t)?"uk":t}get localeTextFeelsLike(){return Yt(this.locale,"feels_like")}get localeTextCloudCover(){return Yt(this.locale,this.compact?"cloud_compact":"cloud_cover")}get localeTextObservedMax(){return Yt(this.locale,this.compact?"obs_max":"observed_max")}get localeTextObservedMin(){return Yt(this.locale,this.compact?"obs_min":"observed_min")}get localeTextForecastMax(){return Yt(this.locale,this.compact?"forecast_max_compact":"forecast_max")}get localeTextForecastMin(){return Yt(this.locale,this.compact?"forecast_min_compact":"forecast_min")}get localeTextPosToday(){return this.compact?"":Yt(this.locale,"pos_today")}get localeTextPosTomorrow(){return Yt(this.locale,this.compact?"pos_tomorrow_compact":"pos_tomorrow")}get localeTextUVRating(){return Yt(this.locale,"uv_rating")}get localeTextFireDanger(){return Yt(this.locale,"fire_danger")}get localeTextGust(){return Yt(this.locale,"gust")}_entityUnit(t,e){var i;if(!t)return null;const o=null===(i=this.hass.states[t])||void 0===i?void 0:i.attributes;if(!o)return null;const n=null===t.match("^weather.")?o.unit_of_measurement:o[e];return"string"==typeof n&&n.length>0?n:null}_precipUnit(t){var e,i;return null!==(i=null!==(e=this._entityUnit(t,"precipitation_unit"))&&void 0!==e?e:this._entityUnit(this._config.weather_entity,"precipitation_unit"))&&void 0!==i?i:this.getUOM("precipitation")}getUOM(t){var e,i,o,n;const a=this.hass.config.unit_system.length;switch(t){case"air_pressure":const s=this._config.entity_pressure;return s&&this.hass.states[s]?null===s.match("^weather.")?void 0!==this.hass.states[s].attributes.unit_of_measurement?this.hass.states[s].attributes.unit_of_measurement:"km"===a?"hPa":"mbar":void 0!==this.hass.states[s].attributes.pressure_unit?this.hass.states[s].attributes.pressure_unit:"--":"--";case"length":return a;case"precipitation":return null!==(e=this._entityUnit(this._config.weather_entity,"precipitation_unit"))&&void 0!==e?e:"km"===a?"mm":"in";case"intensity":{const t=this._entityUnit(this._config.weather_entity,"precipitation_unit");return t?`${t}/h`:"km"===a?"mm/h":"in/h"}case"temperature":return null!==(n=null!==(o=null!==(i=this._entityUnit(this._config.entity_temperature,"temperature_unit"))&&void 0!==i?i:this._entityUnit(this._config.weather_entity,"temperature_unit"))&&void 0!==o?o:this.hass.config.unit_system.temperature)&&void 0!==n?n:"";default:return this.hass.config.unit_system[t]||""}}_showConfigWarning(t){return L`
      <div class="config-warning" role="status">
        <ha-icon class="config-warning-icon" icon="mdi:alert-outline"></ha-icon>
        <div class="config-warning-lines">${t.map(t=>L`<div class="config-warning-text">${t}</div>`)}</div>
      </div>
    `}_showWarning(t){return L`<hui-warning>${t}</hui-warning>`}_showError(t){const e=document.createElement("hui-error-card");return e.setConfig({type:"error",error:t,origConfig:this._config}),L`${e}`}get styles(){const t=this._config.option_tooltips?"visible":"hidden",e=this._config.temp_font_weight||"300",i=this._config.temp_font_size||"4em",o=this._config.forecast_text_font_size||"21px",n=this._config.forecast_text_alignment||"center";return r`
      ha-card {
        cursor: pointer;
        overflow: hidden;
      }

      .card {
        padding: 8px 16px 8px 16px;
      }
      .content {
        align-items: center;
      }
      .card-header {
        font-size: 1.5em;
        color: var(--primary-text-color);
      }
      .section {
        margin: -1px;
        border: 1px solid transparent;
        padding-top: 8px;
        padding-bottom: 8px;
      }
      .updated {
        font-size: 0.9em;
        font-weight: 300;
        color: var(--primary-text-color);
      }
      .overview-top {
        display: flex;
        justify-content: space-between;
        flex-wrap: nowrap;
      }
      .stacked {
        position: absolute;
      }
      .top-left {
        display: flex;
        flex-direction: column;
        height: 120px;
      }
      .top-left-obs {
        display: flex;
        flex-direction: column;
      }
      .big-icon {
        height: 120px;
        width: 140px;
        position: relative;
      }
      /* The box is wider than it is high, and the picture is told to be all of it. An SVG fits itself in and keeps its
         proportions; a PNG, the photoreal pack or a custom one, was stretched to the box: the sun was an oval. */
      .big-icon img {
        object-fit: contain;
        object-position: center;
      }
      /* Meteocons (#37): the drawing fills about the half of its frame, and starts at a different height in each icon: a cloud, rain, snow or wind at about 17 of the 64 (a little lower
         in the fill style), a sun higher. The icon is enlarged by 1.3 and moved so that the top of its drawing is level with the top of the digits of the temperature: with the frame
         of 120 px the shift is 24.4 px less 2.4375 px (1.875 px a unit, times 1.3) for each unit of the top. --pwcc-meteocons-top is that top, by the pack and the name of the file.
         The sun, the moon and the partly cloudy icons are animated (rays that turn, a sun that moves), so their tops are those seen in a browser, the mean of frames over eight seconds,
         and not those of the still drawing (8, 11.5 and 12.5). */
      .big-icon.meteocons-line img, .big-icon.meteocons-fill img {
        transform: scale(1.3) translateY(calc(24.4px - 2.4375px * var(--pwcc-meteocons-top)));
      }
      .big-icon.meteocons-line img { --pwcc-meteocons-top: 17; }
      .big-icon.meteocons-line img[src*="/clear-day"] { --pwcc-meteocons-top: 10.1; }
      .big-icon.meteocons-line img[src*="/partly-cloudy-day"], .big-icon.meteocons-line img[src*="/overcast-day"] { --pwcc-meteocons-top: 12.8; }
      .big-icon.meteocons-line img[src*="/partly-cloudy-night"], .big-icon.meteocons-line img[src*="/overcast-night"] { --pwcc-meteocons-top: 13.4; }
      .big-icon.meteocons-line img[src*="/clear-night"] { --pwcc-meteocons-top: 14.5; }
      .big-icon.meteocons-fill img { --pwcc-meteocons-top: 18.1; }
      .big-icon.meteocons-fill img[src*="/clear-day"] { --pwcc-meteocons-top: 10.1; }
      .big-icon.meteocons-fill img[src*="/partly-cloudy-day"], .big-icon.meteocons-fill img[src*="/overcast-day"] { --pwcc-meteocons-top: 12.8; }
      .big-icon.meteocons-fill img[src*="/partly-cloudy-night"], .big-icon.meteocons-fill img[src*="/overcast-night"] { --pwcc-meteocons-top: 14; }
      .big-icon.meteocons-fill img[src*="/clear-night"] { --pwcc-meteocons-top: 15.5; }
      .unknown-forecast {
        position: relative;
        top: -30px;
        text-align: center;
      }
      .currentTemps {
        display: flex;
        align-self: flex-start;
        flex-direction: column;
        height: 60px;
      }
      .current-temp {
        display: table-row;
        margin-left: auto;
        padding: 2px 0px;
      }
      .temp {
        display:table-cell;
        font-weight: ${s(e)};
        font-size: ${s(i)};
        color: var(--primary-text-color);
        position: relative;
        line-height: 74%;
      }
      .unit-temp-big {
        display: table-cell;
        vertical-align: top;
        font-weight: ${s(e)};
        font-size: 1.5em;
        color: var(--primary-text-color);
        position: relative;
        line-height: 74%;
      }
      .forecast-tabs {
        display: flex;
        gap: 4px;
        padding: 0 12px 6px;
      }
      .forecast-tab {
        flex: 1;
        padding: 4px 0;
        font: inherit;
        font-size: 0.8em;
        color: var(--primary-text-color);
        background: none;
        border: none;
        border-bottom: 2px solid transparent;
        opacity: 0.55;
        cursor: pointer;
      }
      .forecast-tab.active {
        opacity: 1;
        border-bottom-color: var(--primary-color);
      }
      .hourly-section {
        padding: 0 4px 6px;
      }
      .hourly-scroll {
        overflow-x: auto;
        overflow-y: hidden;
        /* A trackpad flick should not drag the dashboard sideways with it */
        overscroll-behavior-x: contain;
        scrollbar-width: thin;
      }
      .hourly-row {
        display: flex;
      }
      .hourly-col {
        flex: 0 0 auto;
        /* Wide enough for 'HH:MM' at this size, so the times never collide */
        min-width: 62px;
        text-align: center;
        padding: 2px 0;
      }
      .hourly-time {
        font-size: 0.78em;
        opacity: 0.75;
      }
      .hourly-icon {
        display: block;
        width: 30px;
        height: 30px;
        margin: 2px auto;
      }
      .hourly-temp {
        font-size: 0.92em;
      }
      .hourly-night {
        /* A faint wash, not a block: it should say where the day ends without
           making those hours harder to read than the rest. */
        background: rgba(50, 70, 110, 0.22);
        border-radius: 4px;
      }
      .hourly-wind {
        font-size: 0.7em;
        opacity: 0.65;
        min-height: 1em;
      }
      .hourly-pop {
        font-size: 0.72em;
        color: var(--pwcc-rain, #73c6ef);
        min-height: 1em;
      }
      .hourly-rain {
        font-size: 0.72em;
        color: var(--pwcc-rain, #73c6ef);
        min-height: 1em;
      }
      .comfort-row {
        display: table-row;
        margin-left: auto;
      }
      .comfort {
        display: table-cell;
        font-size: 0.85em;
        opacity: 0.75;
        text-align: right;
        padding-top: 2px;
      }
      .apparent-temp {
        display: table-row;
        margin-left: auto;
        height: 24px;
      }
      .apparent {
        display: table-cell;
        color: var(--primary-text-color);
        font-weight: 300;
        position: relative;
        line-height: 24px;
      }
      .unit-temp-small {
        display: table-cell;
        vertical-align: top;
        font-size: 10.5px;
        color: var(--primary-text-color);
        position: relative;
        line-height: 14px;
        padding-top: 3.6px;
        padding-left: 1px;
      }
      .line {
        margin-top : 7px;
        margin-bottom: -9px;
        color: var(--primary-text-color);
      }
      .forecast-text {
        font-size: ${s(o)};
        text-align: ${s(n)};
        line-height: 25px;
      }
      /* what follows the forecast: the sky, the wind, the temperature, the pressure */
      .forecast-details {
        font-size: 14px;
        line-height: 20px;
        margin-top: 4px;
        color: var(--secondary-text-color);
      }
      .forecast-text-right {
        font-size: ${s(o)};
        text-align: ${s(n)};
        width: 100%;
        align-items: center;
        display: flex;
        /* a column, so the details sit under the forecast and not glued to its end (#102) */
        flex-direction: column;
        justify-content: center;
        line-height: 25px;
        margin-left: -40px;
      }
      .variations {
        display: flex;
        flex-flow: row wrap;
        font-weight: 300;
        color: var(--primary-text-color);
        list-style: none;
        margin-block-start: 0px;
        margin-block-end: 0px;
        padding-inline-start: 8px;
      }
      .slot-list-item-1 {
        padding-right: 8px;
      }
      .variations > li,
      .variations-ugly > li {
        flex: 0 0 50%;
        min-width: 0;
        max-width: 50%;
        box-sizing: border-box;
        overflow: hidden;
      }
      .slot-list {
        list-style: none;
        padding: 0;
      }
      .slot-list li {
        height:24px;
        display: flex;
        align-items: center;
        min-width: 0;
      }
      .variations-ugly {
        display: flex;
        flex-flow: row wrap;
        justify-content: space-between;
        font-weight: 300;
        color: var(--primary-text-color);
        list-style: none;
        margin-block-start: 0px;
        margin-block-end: 0px;
        padding-inline-start: 8px;
      }
      .ha-icon {
        height: 24px;
        margin-right: 5px;
        color: var(--paper-item-icon-color);
      }
      .unit {
        font-size: 0.8em;
        display: table-cell;
        padding-left: 1px;
      }
      .warning-row {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 10px;
        margin: 0 0 4px;
        border-left: 4px solid;
        border-radius: 4px;
        /* background is set inline: a tint of the severity colour */
      }
      .warning-row.level-orange {
        padding: 8px 10px;
        border-left-width: 5px;
      }
      .warning-row.level-orange .warning-text {
        font-weight: 600;
      }
      .warning-row.level-red {
        padding: 10px;
        border-left-width: 6px;
      }
      .warning-row.level-red .warning-text {
        font-weight: 700;
        font-size: 1.05em;
      }
      .warning-row.level-red .warning-icon {
        --mdc-icon-size: 24px;
      }
      .warning-icon {
        flex: 0 0 auto;
        --mdc-icon-size: 20px;
      }
      /* the soft style: the colour is the stripe and the icon, and it fades out to the right */
      .warning-row.soft,
      .warning-row.soft.level-orange,
      .warning-row.soft.level-red {
        position: relative;
        overflow: hidden;
        border-left: 0;
        border-radius: 10px;
        padding: 8px 12px 8px 14px;
        background: linear-gradient(90deg,
          color-mix(in srgb, var(--sev) 32%, transparent),
          color-mix(in srgb, var(--sev) 7%, transparent) 65%,
          transparent);
      }
      .warning-row.soft::before {
        content: "";
        position: absolute;
        left: 0;
        top: 7px;
        bottom: 7px;
        width: 3px;
        border-radius: 3px;
        background: var(--sev);
      }
      .warning-row.soft .warning-icon { color: var(--sev); }
      .warning-row.soft.level-red {
        padding: 10px 12px 10px 14px;
        background: linear-gradient(90deg,
          color-mix(in srgb, var(--sev) 44%, transparent),
          color-mix(in srgb, var(--sev) 12%, transparent) 70%,
          transparent);
      }
      .warning-pill {
        display: flex;
        align-items: center;
        gap: 8px;
        width: fit-content;
        max-width: 100%;
        margin: 0 0 4px;
        padding: 4px 12px 4px 8px;
        border-radius: 999px;
        font-size: 0.9em;
        background: color-mix(in srgb, var(--primary-text-color, #fff) 9%, transparent);
        border: 1px solid color-mix(in srgb, var(--primary-text-color, #fff) 16%, transparent);
        color: var(--secondary-text-color, var(--primary-text-color));
      }
      .warning-pill .warning-icon {
        --mdc-icon-size: 16px;
        color: var(--sev);
      }
      .warning-text {
        flex: 1 1 auto;
        min-width: 0;
        font-weight: 500;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .config-warning {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        margin: 8px 0 4px;
        padding: 6px 10px;
        border-radius: 8px;
        background: rgba(255, 166, 0, 0.12);
        color: var(--primary-text-color);
        font-size: 12px;
        line-height: 1.35;
        overflow-wrap: anywhere;
      }
      .config-warning-icon {
        color: var(--warning-color, #ffa600);
        --mdc-icon-size: 18px;
        flex: 0 0 auto;
      }
      .config-warning-lines {
        flex: 1 1 auto;
        min-width: 0;
      }
      .config-warning-text {
        white-space: normal;
      }
      .warning-row.multi .warning-text {
        white-space: normal;
        overflow: visible;
        text-overflow: clip;
        line-height: 1.25;
      }
      .warning-expiry {
        flex: 0 0 auto;
        font-size: 0.85em;
        color: var(--secondary-text-color);
        white-space: nowrap;
      }
      .slot-list .slot {
        display: flex;
        align-items: center;
        min-width: 0;
        width: 100%;
      }
      /* the texts of the wind after its icon: they wrap, and the gust goes whole to a second line when the column is too narrow (#107) */
      .slot-list .slot-wrap {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        min-width: 0;
        /* the spaces between the direction, the speed and the gust: a gap is only there between two pieces on one line, so a piece
           that goes to the next line starts at its edge, and does not leave a space alone on a line of its own */
        column-gap: 0.25em;
      }
      .slot-list .slot-gust {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        max-width: 100%;
        column-gap: 0.25em;
      }
      /* the speed and its unit, the figure of the gust and its unit: never split */
      .slot-list .slot-piece {
        display: inline-flex;
        align-items: center;
        white-space: nowrap;
      }
      /* a wind slot that wraps grows by its second line instead of running into the next slot */
      .slot-list li[data-slot="wind"], .slot-list li[data-slot="wind_kt"] {
        height: auto;
        min-height: 24px;
      }
      .slot-list li[data-slot="wind"] .slot-wrap, .slot-list li[data-slot="wind_kt"] .slot-wrap {
        line-height: 22px;
        min-height: 24px;
        align-content: center;
      }
      /* on two lines or three the icon stays by the first, beside the direction it shows */
      .slot-list li[data-slot="wind"] .slot, .slot-list li[data-slot="wind_kt"] .slot {
        align-items: flex-start;
      }
      .overview-tappable {
        cursor: pointer;
        border-radius: 6px;
        transition: background 0.15s ease;
      }
      .overview-tappable:hover {
        background: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
      }
      li.slot-tappable {
        cursor: pointer;
        border-radius: 6px;
        transition: background 0.15s ease;
      }
      li.slot-tappable:hover {
        background: var(--secondary-background-color, rgba(127, 127, 127, 0.15));
      }
      .slot-list .slot-icon {
        /* Centred rather than block: icons differ in internal geometry, and
           without this an icon whose artwork sits high in its box — the UV alert
           one, for instance — lifts its whole row above its neighbour. */
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        position: relative;
        height: 18px;
        padding-right: 5px;
        color: var(--paper-item-icon-color);
      }
      .slot-icon ha-icon {
        display: flex;
        align-items: center;
        --mdc-icon-size: 18px;
      }
      .slot-text {
        display: table-cell;
        position: relative;
      }
      .slot-list .slot-text {
        display: block;
        flex: 0 0 auto;
        white-space: nowrap;
      }
      .slot-list .slot-text.trim {
        flex: 0 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .slot-forecast {
        font-size: 0.85em;
        opacity: 0.65;
      }
      .label-text {
        display: table-cell;
        position: relative;
        font-size: 0.85em;
        color: var(--secondary-text-color);
        padding-right: 4px;
      }
      .slot-list .label-text {
        display: block;
        flex: 0 0 auto;
        white-space: nowrap;
      }
      .fire-danger-text-color {
        display: inline-block;
        height: 18px;
        line-height: 20px;
        text-align: left;
        vertical-align: middle;
        margin: 0;
        padding-left: 4px;
        font-weight: 600;
        width: 108px;
      }
      .daily-forecast-horiz-section {
        display: flex;
        flex-flow: row wrap;
        width: 100%;
        margin: 0;
        clear: both;
      }
      .daily-forecast-horiz-section .day-horiz:nth-last-child(1) {
        border-right: transparent;
      }
      .day-horiz {
        flex: 1;
        min-width: 0;
        text-align: center;
        color: var(--primary-text-color);
        border-right: 0.5px solid rgba(217,217,217,0.25);
        box-sizing: border-box;
      }
      .daily-forecast-vert-section {
        display: flex;
        flex-flow: column nowrap;
        margin: 0 auto;
        clear: both;
      }
      .day-vert {
        flex: 1;
        color: var(--primary-text-color);
        border-top: 1px solid #d9d9d9;
        line-height: 24px;
        box-sizing: border-box;
        padding-bottom: 8px;
      }
      .day-vert-top {
        display: flex;
        width: 100%;
      }
      .day-vert-middle {
        display: flex;
        float: left;
        width: 100%;
      }
      .day-vert-bottom {
        text-align: left;
        float: left;
      }
      .day-vert-dayicon {
        width: 40px;
        text-align: left;
        float: left;
        margin-bottom: -8px;
      }
      .day-vert-temps {
        flex: 1;
        text-align: left;
        float: left;
        padding-left: 1em;
        padding-top: 0.5em;
      }
      .day-vert-rain {
        flex: 2;
        text-align: left;
        float: left;
        padding-left: 1em;
        padding-top: 0.5em;
      }
      .dayname {
        text-transform: uppercase;
      }
      .dayname-with-date {
        font-size: 0.8em;
        letter-spacing: -0.2px;
        white-space: nowrap;
      }
      .dayname-vert {
        min-width: 40px;
        max-width: 40px;
        text-transform: uppercase;
      }
      .icon {
        width: 49px;
        height: 42px;
        margin: auto;
        display: inline-block;
        background-size: contain;
        background-position: center center;
        background-repeat: no-repeat;
        text-indent: -9999px;
      }
      .f-slot-horiz {
        display: inline-block;
        text-align: center;
        list-style: none;
        overflow: hidden;
        font-weight: 300;
        padding: 0;
        margin-block-start: 0;
        margin-block-end: -12px;
      }
      .f-slot-horiz-text {
        height:20px;
      }
      .f-slot-horiz-icon {
        height:50px;
      }
      .f-summary-vert {
        padding-left: 1em;
        font-weight: 400;
      }
      .f-firedanger-vert {
        text-align: right;
        font-weight: 300;
        margin-top: -24px;
      }
      .f-slot-vert {
        display: table;
        overflow: hidden;
        height: 24px;
        font-weight: 300;
      }
      .f-slot-minmax {
        width: 100%;
      }
      .chart-section {
        padding: 4px 0;
      }
      .f-extended {
        /* block, not inline-table: the latter swallows the line breaks that
           separate one forecast source from the next */
        display: block;
        font-size: 13px;
        font-weight: 300;
        padding-top: 8px;
        line-height:20px;
      }
      .extended-section .f-extended {
        padding-top: 0;
      }
      .highTemp {
        display: table-cell;
        font-weight: bold;
      }
      .lowTemp {
        display: table-cell;
        font-weight: 300;
      }
      .slash {
        padding-left: 2px;
        padding-right: 2px;
      }
      .high-temp {
        display: table-cell;
        font-weight: bold;
        width: 21px;
        text-align: right;
      }
      .low-temp {
        display: table-cell;
        font-weight: 300;
        width: 21px;
        text-align: right;
      }
      .temp-label {
        display: table-cell;
        width: 32px;
        font-weight: 300;
      }
      .f-label {
        display: table-cell;
        white-space: nowrap;
        padding-right: 0.2em;
      }
      .pop {
        display: table-cell;
        font-weight: 300;
        color: var(--primary-text-color);
      }
      .pos {
        display: table-cell;
        font-weight: 300;
        color: var(--primary-text-color);
        white-space: nowrap;
      }
      .fcasttooltip {
        position: relative;
        display: inline-block;
      }
      .fcasttooltip .fcasttooltipblock {
        visibility: hidden;
        background-color: rgba(10, 20, 40, 0.96);
        color: #FFFFFF;
        text-align: center;
        border-radius: 6px;
        border-style: solid;
        border-color: #FFA100;
        border-width: 1px;
        padding: 5px 0;
        position: absolute;
        z-index: 1;
        bottom: 107%;
        margin-left: -2px;
      }
      .fcasttooltip:hover .fcasttooltipblock {
        visibility: ${s(t)};
      }
      .fcasttooltiptext {
        padding-left: 8px;
        padding-right: 8px;
        color: #ffffff;
      }
    `}};Oe._cloudSamples=new Map,Oe._cloudBand=new Map,Oe._lastDaylightCloud=new Map,Oe._lastRain=new Map,Oe._gaugeSeen=new Map,Oe._airSamples=new Map,Oe._gaugeRain=new Map,Oe._lastCondition=new Map,Oe.COMPASS_DEG={N:0,NNE:22.5,NE:45,ENE:67.5,E:90,ESE:112.5,SE:135,SSE:157.5,S:180,SSW:202.5,SW:225,WSW:247.5,W:270,WNW:292.5,NW:315,NNW:337.5,"С":0,"ССИ":22.5,"СИ":45,"ИСИ":67.5,"И":90,"ИЮИ":112.5,"ЮИ":135,"ЮЮИ":157.5,"Ю":180,"ЮЮЗ":202.5,"ЮЗ":225,"ЗЮЗ":247.5,"З":270,"ЗСЗ":292.5,"СЗ":315,"ССЗ":337.5,"В":90,"ССВ":22.5,"СВ":45,"ВСВ":67.5,"ВЮВ":112.5,"ЮВ":135,"ЮЮВ":157.5},t([ut()],Oe.prototype,"_subscribed",void 0),t([ut()],Oe.prototype,"_forecastEvent",void 0),t([ut()],Oe.prototype,"_hourlySubscribed",void 0),t([ut()],Oe.prototype,"_hourlyEvent",void 0),t([ut()],Oe.prototype,"_showHourly",void 0),t([dt({attribute:!1})],Oe.prototype,"hass",void 0),t([ut()],Oe.prototype,"_config",void 0),t([ut()],Oe.prototype,"_cardWidth",void 0),Oe=je=t([_t("platinum-weather-card-plus-charts")],Oe);var Ue;function Le(t){const e=t.trim().toLowerCase();let i=/^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(e);return i?[i[1],i[2],i[3]].map(t=>parseInt(t+t,16)):(i=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})(?:[0-9a-f]{2})?$/.exec(e),i?[i[1],i[2],i[3]].map(t=>parseInt(t,16)):(i=/^rgba?\(\s*(\d+(?:\.\d+)?)[\s,]+(\d+(?:\.\d+)?)[\s,]+(\d+(?:\.\d+)?)/.exec(e),i?[Number(i[1]),Number(i[2]),Number(i[3])]:null))}function We([t,e,i]){const o=t=>{const e=t/255;return e<=.03928?e/12.92:((e+.055)/1.055)**2.4};return.2126*o(t)+.7152*o(e)+.0722*o(i)}function Re(t,e){const i=Le(t),o=Le(e);if(!i||!o)return 1;const[n,a]=[We(i),We(o)].sort((t,e)=>e-t);return(n+.05)/(a+.05)}let Be=Ue=class extends rt{constructor(){super(...arguments),this._subElementEditor=void 0,this._whatsNewHidden=Ue._whatsNewSeen(),this._initialized=!1,this._config_version=8,this._cloudCoverFilter=t=>{var e;return t.entity_id.startsWith("weather.")?"number"==typeof(null===(e=t.attributes)||void 0===e?void 0:e.cloud_coverage):!!Ue._isPercentSensor(t)&&(!this._houseHasSkySensors()||Ue._namedForSky(t))},this._pickerFilters={},this._houseMemo={}}setConfig(t){const e=Array.isArray(t.section_order)?t.section_order:[],i=e.filter(t=>Zt.includes(t));for(const t of Zt)i.includes(t)||i.push(t);const o=!Array.isArray(t.section_order)||i.length!==e.length||i.some((t,i)=>t!==e[i]);this._config=o?Object.assign(Object.assign({},t),{section_order:i}):t,o&&vt(this,"config-changed",{config:this.sortObjectByKeys(this._config)}),this.loadCardHelpers()}sortObjectByKeys(t){return Object.keys(t).sort().reduce((e,i)=>(e[i]=t[i],e),{})}_configCleanup(){if(!this._config||!this.hass)return;let t=Object.assign({},this._config);t.static_icons&&(t.option_static_icons=t.static_icons,delete t.static_icons),t.time_format&&(t.option_time_format="12"===t.time_format?"12hour":"24hour",delete t.time_format),t.locale&&(t.option_locale=t.locale,delete t.locale),void 0!==t.show_today_decimals&&(t.option_today_temperature_decimals=t.show_today_decimals,delete t.show_today_decimals),t.show_decimals_pressure&&(t.option_pressure_decimals=t.show_decimals_pressure,delete t.show_decimals_pressure),t.tooltips&&(t.option_tooltips=t.tooltips,delete t.tooltips),t.show_beaufort&&(t.option_show_beaufort=t.show_beaufort,delete t.show_beaufort),t.entity_daytime_high&&(t.entity_forecast_max=t.entity_daytime_high,delete t.entity_daytime_high),t.entity_daytime_low&&(t.entity_forecast_min=t.entity_daytime_low,delete t.entity_daytime_low),t.entity_current_conditions&&(t.entity_forecast_icon=t.entity_current_conditions,delete t.entity_current_conditions),t.entity_current_text&&(t.entity_summary=t.entity_current_text,delete t.entity_current_text),t.entity_daily_summary&&(t.entity_extended=t.entity_daily_summary,delete t.entity_daily_summary),t.entity_forecast_high_temp_1&&(t.entity_forecast_max_1=t.entity_forecast_high_temp_1,delete t.entity_forecast_high_temp_1),t.entity_forecast_low_temp_1&&(t.entity_forecast_min_1=t.entity_forecast_low_temp_1,delete t.entity_forecast_low_temp_1),t.entity_possible_today&&(t.entity_pos=t.entity_possible_today,delete t.entity_possible_today),t.entity_fire_danger_summary&&(t.entity_fire_danger=t.entity_fire_danger_summary,delete t.entity_fire_danger_summary),t.show_decimals&&(t.option_show_overview_decimals=t.show_decimals,delete t.show_decimals),t.show_separator&&(t.option_show_overview_separator=t.show_separator,delete t.show_separator);for(const e of["slot_l1","slot_l2","slot_l3","slot_l4","slot_l5","slot_l6","slot_l7","slot_l8","slot_r1","slot_r2","slot_r3","slot_r4","slot_r5","slot_r6","slot_r7","slot_r8"])"daytime_high"===t[e]&&(t[e]="forecast_max"),"daytime_low"===t[e]&&(t[e]="forecast_min");const e=["type","card_config_version","section_order","show_section_overview","show_section_warnings","show_section_extended","show_section_slots","show_section_daily_forecast","show_section_charts","overview_layout","text_card_title","text_card_title_2","entity_update_time","update_time_use_attr","update_time_name_attr","text_update_time_prefix","entity_temperature","entity_apparent_temp","entity_forecast_icon","entity_summary","option_show_overview_decimals","option_show_overview_separator","entity_extended","extended_use_attr","extended_name_attr","slot_l1","slot_l2","slot_l3","slot_l4","slot_l5","slot_l6","slot_l7","slot_l8","slot_r1","slot_r2","slot_r3","slot_r4","slot_r5","slot_r6","slot_r7","slot_r8","entity_humidity","entity_pressure","entity_visibility","entity_wind_bearing","entity_wind_speed","entity_wind_gust","entity_wind_speed_kt","entity_wind_gust_kt","entity_temp_next","entity_temp_next_label","entity_temp_following","entity_temp_following_label","entity_forecast_max","entity_forecast_min","entity_observed_max","entity_observed_min","entity_fire_danger","entity_pop","entity_pos","entity_sun","entity_moon","entity_uv_alert_summary","entity_rainfall","entity_todays_fire_danger","entity_todays_uv_forecast","custom1_label","custom1_value","custom1_icon","custom1_units","custom2_label","custom2_value","custom2_icon","custom2_units","custom3_label","custom3_value","custom3_icon","custom3_units","custom4_label","custom4_value","custom4_icon","custom4_units","entity_forecast_icon_1","entity_pop_1","entity_pos_1","entity_summary_1","entity_forecast_min_1","entity_forecast_max_1","entity_extended_1","entity_fire_danger_1","daily_forecast_layout","daily_forecast_days","daily_extended_forecast_days","daily_extended_use_attr","daily_extended_name_attr","summary_1_use_attr","summary_1_name_attr","option_compact_slots","option_wind_bearing_icon","entity_pressure_trend","option_local_forecast","option_local_forecast_verbose","option_daily_forecast_date","option_slot_tap_more_info","option_moon_icon_only","option_sun_overrides_icon","option_trend_window_hours","entity_warning","entity_hourly","hourly_forecast_hours","hourly_forecast_step","show_section_hourly_forecast","option_hourly_precipitation","option_hourly_pop","option_editor_all_entities","option_hourly_wind","option_hourly_shade_night","option_hourly_group","option_effects","option_effects_area","option_warning_style","entity_lightning_distance","entity_lightning_azimuth","option_lightning_max_distance","option_warning_show_expiry","option_forecast_altitude","option_today_temperature_decimals","option_today_rainfall_decimals","option_forecast_decimals","option_show_current_day","option_show_temperature_chart","option_show_precipitation_chart","option_precip_chart_min","option_chart_height","icon_pack","icon_pack_path","option_show_gust_in_wind","option_show_forecast_wind","option_show_forecast_pop","option_pressure_decimals","pressure_units","option_wind_decimals","option_extended_separator","forecast_text_alignment","entity_solar_radiation","entity_cloud_cover","option_cloud_cover_oktas","option_cloud_overrides_icon","entity_rain_rate","entity_uv_index","entity_pm25","entity_pm10","option_air_warning","option_air_decimals","entity_dew_point","option_show_comfort","option_forecast_algorithm","entity_wind_bearing_6h","option_cloud_min_elevation_am","option_cloud_min_elevation_pm","option_color_fire_danger","option_daily_color_fire_danger","option_locale","option_static_icons","option_time_format","option_tooltips","old_daily_format","option_show_beaufort","weather_entity","forecast_type","tempformat","entity","tap_action","hold_action","double_tap_action","entity_possible_tomorrow","style","index","view_index"];for(const i in this._config)e.includes(i)||delete t[i];t=Object.assign(Object.assign({},t),{card_config_version:this._config_version}),this._config=t,vt(this,"config-changed",{config:this.sortObjectByKeys(this._config)})}shouldUpdate(){return this._initialized||this._initialize(),!0}get _section_order(){var t;return(null===(t=this._config)||void 0===t?void 0:t.section_order)||null}get _text_card_title(){var t;return(null===(t=this._config)||void 0===t?void 0:t.text_card_title)||""}get _text_card_title_2(){var t;return(null===(t=this._config)||void 0===t?void 0:t.text_card_title_2)||""}get _entity_update_time(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_update_time)||""}get _update_time_use_attr(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.update_time_use_attr)}get _update_time_name_attr(){var t;return(null===(t=this._config)||void 0===t?void 0:t.update_time_name_attr)||""}get _text_update_time_prefix(){var t;return(null===(t=this._config)||void 0===t?void 0:t.text_update_time_prefix)||""}get _overview_layout(){var t;return(null===(t=this._config)||void 0===t?void 0:t.overview_layout)||""}get _entity_temperature(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_temperature)||""}get _entity_apparent_temp(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_apparent_temp)||""}get _entity_forecast_icon(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_forecast_icon)||""}get _entity_summary(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_summary)||""}get _option_show_overview_decimals(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.option_show_overview_decimals)}get _option_show_overview_separator(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.option_show_overview_separator)}get _entity_extended(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_extended)||""}get _extended_use_attr(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.extended_use_attr)}get _extended_name_attr(){var t;return(null===(t=this._config)||void 0===t?void 0:t.extended_name_attr)||""}get _entity_todays_fire_danger(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_todays_fire_danger)||""}get _entity_todays_uv_forecast(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_todays_uv_forecast)||""}get _slot_l1(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_l1)||""}get _slot_l2(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_l2)||""}get _slot_l3(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_l3)||""}get _slot_l4(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_l4)||""}get _slot_l5(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_l5)||""}get _slot_l6(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_l6)||""}get _slot_l7(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_l7)||""}get _slot_l8(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_l8)||""}get _slot_r1(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_r1)||""}get _slot_r2(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_r2)||""}get _slot_r3(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_r3)||""}get _slot_r4(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_r4)||""}get _slot_r5(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_r5)||""}get _slot_r6(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_r6)||""}get _slot_r7(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_r7)||""}get _slot_r8(){var t;return(null===(t=this._config)||void 0===t?void 0:t.slot_r8)||""}get _entity_observed_max(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_observed_max)||""}get _entity_observed_min(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_observed_min)||""}get _entity_forecast_max(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_forecast_max)||""}get _entity_forecast_min(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_forecast_min)||""}get _entity_temp_next(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_temp_next)||""}get _entity_temp_next_label(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_temp_next_label)||""}get _entity_temp_following(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_temp_following)||""}get _entity_temp_following_label(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_temp_following_label)||""}get _entity_wind_bearing(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_wind_bearing)||""}get _entity_wind_speed(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_wind_speed)||""}get _entity_wind_gust(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_wind_gust)||""}get _entity_wind_speed_kt(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_wind_speed_kt)||""}get _entity_wind_gust_kt(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_wind_gust_kt)||""}get _entity_visibility(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_visibility)||""}get _entity_sun(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_sun)||""}get _entity_moon(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_moon)||""}get _entity_pop(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_pop)||""}get _entity_pos(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_pos)||""}get _entity_possible_tomorrow(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_possible_tomorrow)||""}get _entity_humidity(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_humidity)||""}get _entity_pressure_trend(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_pressure_trend)||""}get _entity_pressure(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_pressure)||""}get _entity_uv_alert_summary(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_uv_alert_summary)||""}get _entity_fire_danger(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_fire_danger)||""}get _entity_rainfall(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_rainfall)||""}get _custom1_value(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom1_value)||""}get _custom1_icon(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom1_icon)||""}get _custom1_label(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom1_label)||""}get _custom1_units(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom1_units)||""}get _custom2_value(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom2_value)||""}get _custom2_icon(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom2_icon)||""}get _custom2_label(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom2_label)||""}get _custom2_units(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom2_units)||""}get _custom3_value(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom3_value)||""}get _custom3_icon(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom3_icon)||""}get _custom3_label(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom3_label)||""}get _custom3_units(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom3_units)||""}get _custom4_value(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom4_value)||""}get _custom4_icon(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom4_icon)||""}get _custom4_label(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom4_label)||""}get _custom4_units(){var t;return(null===(t=this._config)||void 0===t?void 0:t.custom4_units)||""}get _daily_forecast_layout(){var t;return(null===(t=this._config)||void 0===t?void 0:t.daily_forecast_layout)||""}get _daily_forecast_days(){var t;return(null===(t=this._config)||void 0===t?void 0:t.daily_forecast_days)||null}get _daily_extended_forecast_days(){var t,e;return null!==(e=null===(t=this._config)||void 0===t?void 0:t.daily_extended_forecast_days)&&void 0!==e?e:null}get _entity_forecast_icon_1(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_forecast_icon_1)||""}get _weather_entity(){var t;return(null===(t=this._config)||void 0===t?void 0:t.weather_entity)||""}get _forecast_type(){var t;const e=(null===(t=this._config)||void 0===t?void 0:t.forecast_type)||"";return"hourly"===e?"daily":e}get _entity_summary_1(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_summary_1)||""}get _entity_forecast_min_1(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_forecast_min_1)||""}get _entity_forecast_max_1(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_forecast_max_1)||""}get _entity_pop_1(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_pop_1)||""}get _entity_pos_1(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_pos_1)||""}get _entity_extended_1(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_extended_1)||""}get _entity_fire_danger_1(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_fire_danger_1)||""}get _daily_extended_use_attr(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.daily_extended_use_attr)}get _daily_extended_name_attr(){var t;return(null===(t=this._config)||void 0===t?void 0:t.daily_extended_name_attr)||""}get _tap_action(){var t;return null===(t=this._config)||void 0===t?void 0:t.tap_action}get _hold_action(){var t;return null===(t=this._config)||void 0===t?void 0:t.hold_action}get _double_tap_action(){var t;return null===(t=this._config)||void 0===t?void 0:t.double_tap_action}get _summary_1_use_attr(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.summary_1_use_attr)}get _summary_1_name_attr(){var t;return(null===(t=this._config)||void 0===t?void 0:t.summary_1_name_attr)||""}get _option_today_temperature_decimals(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.option_today_temperature_decimals)}get _option_today_rainfall_decimals(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.option_today_rainfall_decimals)}get _option_forecast_decimals(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.option_forecast_decimals)}get _option_show_gust_in_wind(){var t;return!1!==(null===(t=this._config)||void 0===t?void 0:t.option_show_gust_in_wind)}get _icon_pack(){var t;return(null===(t=this._config)||void 0===t?void 0:t.icon_pack)||"default"}get _option_effects(){var t;const e=null===(t=this._config)||void 0===t?void 0:t.option_effects;return"subtle"===e||"full"===e?e:"off"}get _option_warning_style(){var t;return"classic"===(null===(t=this._config)||void 0===t?void 0:t.option_warning_style)?"classic":"soft"}get _option_effects_area(){var t;return"card"===(null===(t=this._config)||void 0===t?void 0:t.option_effects_area)?"card":"overview"}get _icon_pack_path(){var t;return(null===(t=this._config)||void 0===t?void 0:t.icon_pack_path)||""}get _option_show_forecast_wind(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.option_show_forecast_wind)}get _option_show_forecast_pop(){var t;return!1!==(null===(t=this._config)||void 0===t?void 0:t.option_show_forecast_pop)}get _option_show_current_day(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.option_show_current_day)}get _option_show_temperature_chart(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.option_show_temperature_chart)}get _option_show_precipitation_chart(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.option_show_precipitation_chart)}get _option_forecast_algorithm(){var t;return(null===(t=this._config)||void 0===t?void 0:t.option_forecast_algorithm)||"zambretti"}get _entity_wind_bearing_6h(){var t;return(null===(t=this._config)||void 0===t?void 0:t.entity_wind_bearing_6h)||""}get _option_pressure_decimals(){var t;return(null===(t=this._config)||void 0===t?void 0:t.option_pressure_decimals)||null}get _option_wind_decimals(){var t,e;return null!==(e=null===(t=this._config)||void 0===t?void 0:t.option_wind_decimals)&&void 0!==e?e:null}get _forecast_text_alignment(){var t;return(null===(t=this._config)||void 0===t?void 0:t.forecast_text_alignment)||""}get _option_color_fire_danger(){var t;return!1!==(null===(t=this._config)||void 0===t?void 0:t.option_color_fire_danger)}get _option_daily_color_fire_danger(){var t;return!1!==(null===(t=this._config)||void 0===t?void 0:t.option_daily_color_fire_danger)}get _option_tooltips(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.option_tooltips)}get _option_static_icons(){var t;return!0===(null===(t=this._config)||void 0===t?void 0:t.option_static_icons)}get _option_time_format(){var t,e;return null!==(e=null===(t=this._config)||void 0===t?void 0:t.option_time_format)&&void 0!==e?e:null}get _option_locale(){var t;return(null===(t=this._config)||void 0===t?void 0:t.option_locale)||""}get _optional_entities(){var t,e,i,o,n;const a=new Set;for(const t of Object.keys(Kt).map(t=>{var e;return(null===(e=this._config)||void 0===e?void 0:e[`slot_${t}`])||Kt[t]}))switch(t){case"observed_max":a.add("entity_observed_max");break;case"observed_min":a.add("entity_observed_min");break;case"forecast_max":a.add("entity_forecast_max");break;case"forecast_min":a.add("entity_forecast_min");break;case"temp_next":a.add("entity_temp_next").add("entity_temp_next_label");break;case"temp_following":a.add("entity_temp_following").add("entity_temp_following_label");break;case"temp_maximums":a.add("entity_forecast_max").add("entity_observed_max");break;case"temp_minimums":a.add("entity_forecast_min").add("entity_observed_min");break;case"wind":a.add("entity_wind_bearing").add("entity_wind_speed").add("entity_wind_gust");break;case"wind_kt":a.add("entity_wind_bearing").add("entity_wind_speed_kt").add("entity_wind_gust_kt");break;case"visibility":a.add("entity_visibility");break;case"sun_next":case"sun_following":a.add("entity_sun");break;case"moon":a.add("entity_moon");break;case"rain_rate":a.add("entity_rain_rate");break;case"uv_index":a.add("entity_uv_index");break;case"pm25":a.add("entity_pm25");break;case"pm10":a.add("entity_pm10");break;case"cloud_cover":a.add("entity_solar_radiation"),a.add("entity_sun"),a.add("entity_cloud_cover");break;case"pop":a.add("entity_pop");break;case"popforecast":a.add("entity_pop").add("entity_pos");break;case"humidity":a.add("entity_humidity");break;case"pressure":a.add("entity_pressure");break;case"uv_summary":a.add("entity_uv_alert_summary");break;case"fire_danger":a.add("entity_fire_danger");break;case"possible_today":a.add("entity_pos");break;case"possible_tomorrow":a.add("entity_possible_tomorrow");break;case"rainfall":a.add("entity_rainfall");break;case"custom1":a.add("custom1");break;case"custom2":a.add("custom2");break;case"custom3":a.add("custom3");break;case"custom4":a.add("custom4")}const s=a.has("entity_observed_max")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_observed_max"} .value=${this._entity_observed_max} .includeDomains=${["sensor"]} .entityFilter=${this._filterFor("entity_observed_max")}
          name="entity_observed_max" label=${this._t("entity_observed_max")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",r=a.has("entity_observed_min")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_observed_min"} .value=${this._entity_observed_min} .includeDomains=${["sensor"]} .entityFilter=${this._filterFor("entity_observed_min")}
          name="entity_observed_min" label=${this._t("entity_observed_min")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",l=a.has("entity_forecast_max")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_forecast_max"} .value=${this._entity_forecast_max} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_forecast_max")}
          name="entity_forecast_max" label=${this._t("entity_forecast_max")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",_=a.has("entity_forecast_min")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_forecast_min"} .value=${this._entity_forecast_min} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_forecast_min")}
          name="entity_forecast_min" label=${this._t("entity_forecast_min")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",c=a.has("entity_temp_next")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_temp_next"} .value=${this._entity_temp_next} .includeDomains=${["sensor"]} .entityFilter=${this._filterFor("entity_temp_next")}
          name="entity_temp_next" label=${this._t("entity_temp_next")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",d=a.has("entity_temp_next_label")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_temp_next_label"} .value=${this._entity_temp_next_label} .includeDomains=${["sensor"]}
          name="entity_temp_next_label" label=${this._t("entity_temp_next_label")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",u=a.has("entity_temp_following")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_temp_following"} .value=${this._entity_temp_following} .includeDomains=${["sensor"]} .entityFilter=${this._filterFor("entity_temp_following")}
          name="entity_temp_following" label=${this._t("entity_temp_following")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",h=a.has("entity_temp_following_label")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_temp_following_label"} .value=${this._entity_temp_following_label} .includeDomains=${["sensor"]}
          name="entity_temp_following_label" label=${this._t("entity_temp_fol_label")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",p=a.has("entity_wind_bearing")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_wind_bearing"} .value=${this._entity_wind_bearing} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_wind_bearing")}
          name="entity_wind_bearing" label=${this._t("entity_wind_bearing")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",m=a.has("entity_wind_speed")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_wind_speed"} .value=${this._entity_wind_speed} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_wind_speed")}
          name="entity_wind_speed" label=${this._t("entity_wind_speed")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",g=a.has("entity_wind_gust")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_wind_gust"} .value=${this._entity_wind_gust} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_wind_gust")}
          name="entity_wind_gust" label=${this._t("entity_wind_gust")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",v=a.has("entity_wind_speed_kt")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_wind_speed_kt"} .value=${this._entity_wind_speed_kt} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_wind_speed_kt")}
          name="entity_wind_speed_kt" label=${this._t("entity_wind_speed_kt")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",y=a.has("entity_wind_gust_kt")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_wind_gust_kt"} .value=${this._entity_wind_gust_kt} .includeDomains=${["sensor"]} .entityFilter=${this._filterFor("entity_wind_gust_kt")}
          name="entity_wind_gust_kt" label=${this._t("entity_wind_gust_kt")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",f=a.has("entity_visibility")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_visibility"} .value=${this._entity_visibility} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_visibility")}
          name="entity_visibility" label=${this._t("entity_visibility")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",w=a.has("entity_sun")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_sun"} .value=${this._entity_sun} .includeDomains=${["sun","sensor"]}
          name="entity_sun" label=${this._t("entity_sun")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",b=a.has("entity_solar_radiation")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_solar_radiation"} .value=${(null===(t=this._config)||void 0===t?void 0:t.entity_solar_radiation)||""} .includeDomains=${["sensor"]} .entityFilter=${this._filterFor("entity_solar_radiation")}
          name="entity_solar_radiation" label=${this._t("entity_solar_radiation")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        <div class="help-text">${this._t("entity_solar_radiation_hint")}</div>
      `:"",k=a.has("entity_cloud_cover")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_cloud_cover"} .value=${(null===(e=this._config)||void 0===e?void 0:e.entity_cloud_cover)||""} .includeDomains=${["sensor","weather"]} .entityFilter=${this._cloudCoverFilter}
          name="entity_cloud_cover" label=${this._t("entity_cloud_cover")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        <div class="side-by-side">
          <div>
            <div class="toggle-row">
                <span class=${(null===(i=this._config)||void 0===i?void 0:i.option_cloud_cover_oktas)?"pwc-switch active":"pwc-switch"} .value=${"option_cloud_cover_oktas"} @click=${this._toggleVisibility}></span>
                <span class="toggle-label">${this._t("cloud_cover_oktas")}</span>
              </div>
          </div>
          <div>
            <div class="toggle-row">
                <span class=${(null===(o=this._config)||void 0===o?void 0:o.option_cloud_overrides_icon)?"pwc-switch active":"pwc-switch"} .value=${"option_cloud_overrides_icon"} @click=${this._toggleVisibility}></span>
                <span class="toggle-label">${this._t("cloud_overrides_icon")}</span>
              </div>
          </div>
        </div>
        <div class="help-text">${this._t("cloud_overrides_icon_hint")}</div>
      `:"",x=a.has("entity_uv_index")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_uv_index"} .value=${(null===(n=this._config)||void 0===n?void 0:n.entity_uv_index)||""} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_uv_index")}
          name="entity_uv_index" label=${this._t("entity_uv_index")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",$=t=>{var e;return a.has(t)?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${t} .value=${(null===(e=this._config)||void 0===e?void 0:e[t])||""} .includeDomains=${["sensor"]} .entityFilter=${this._filterFor(t)}
          name=${t} label=${this._t(t)} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>`:""},z=$("entity_pm25"),S=$("entity_pm10"),j=a.has("entity_moon")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_moon"} .value=${this._entity_moon} .includeDomains=${["sensor"]} .entityFilter=${this._filterFor("entity_moon")}
          name="entity_moon" label=${this._t("entity_moon")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",P=a.has("entity_pop")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_pop"} .value=${this._entity_pop} .includeDomains=${["sensor","weather"]}
          name="entity_pop" label=${this._t("entity_pop")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",E=a.has("entity_pos")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_pos"} .value=${this._entity_pos} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_pos")}
          name="entity_pos" label=${this._t("entity_pos")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",M=a.has("entity_possible_tomorrow")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_possible_tomorrow"} .value=${this._entity_possible_tomorrow} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_possible_tomorrow")}
          name="entity_possible_tomorrow" label=${this._t("entity_2day_pos")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",D=a.has("entity_humidity")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_humidity"} .value=${this._entity_humidity} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_humidity")}
          name="entity_humidity" label=${this._t("entity_humidity")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",N=a.has("entity_pressure")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_pressure"} .value=${this._entity_pressure} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_pressure")}
          name="entity_pressure" label=${this._t("entity_pressure")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        ${""!==this._entity_pressure?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_pressure_trend"} .value=${this._entity_pressure_trend} .includeDomains=${["sensor","binary_sensor"]}
          name="entity_pressure_trend" label=${this._t("entity_pressure_trend")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>`:L``}
      `:"",V=a.has("entity_uv_alert_summary")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_uv_alert_summary"} .value=${this._entity_uv_alert_summary} .includeDomains=${["sensor"]}
          name="entity_uv_alert_summary" label=${this._t("entity_uv_summary")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",C=a.has("entity_fire_danger")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_fire_danger"} .value=${this._entity_fire_danger} .includeDomains=${["sensor"]}
          name="entity_fire_danger" label=${this._t("entity_fire_danger")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",T=a.has("entity_rainfall")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_rainfall"} .value=${this._entity_rainfall} .includeDomains=${["sensor"]} .entityFilter=${this._filterFor("entity_rainfall")}
          name="entity_rainfall" label=${this._t("entity_rainfall")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:"",F=a.has("custom1")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"custom1_value"} .value=${this._custom1_value} .includeDomains=${["sensor"]}
          name="custom1_value" label=${this._t("custom1_value")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        <div class="side-by-side">
          <ha-icon-picker .configValue=${"custom1_icon"} .value=${this._custom1_icon} name="custom1_icon"
            label=${this._t("custom1_icon")} @value-changed=${this._valueChanged}>
          </ha-icon-picker>
          <ha-input label=${this._t("custom1_units")} .value=${this._custom1_units} .configValue=${"custom1_units"} @input=${this._valueChanged}>
          </ha-input>
        </div>
        <ha-input label=${this._t("custom1_label")} .value=${this._custom1_label} .configValue=${"custom1_label"} @input=${this._valueChanged}>
        </ha-input>
      `:"",A=a.has("custom2")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"custom2_value"} .value=${this._custom2_value} .includeDomains=${["sensor"]}
          name="custom2_value" label=${this._t("custom2_value")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        <div class="side-by-side">
          <ha-icon-picker .configValue=${"custom2_icon"} .value=${this._custom2_icon} name="custom2_icon"
            label=${this._t("custom2_icon")} @value-changed=${this._valueChanged}>
          </ha-icon-picker>
          <ha-input label=${this._t("custom2_units")} .value=${this._custom2_units} .configValue=${"custom2_units"} @input=${this._valueChanged}>
          </ha-input>
        </div>
        <ha-input label=${this._t("custom2_label")} .value=${this._custom2_label} .configValue=${"custom2_label"} @input=${this._valueChanged}>
        </ha-input>
      `:"",O=a.has("custom3")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"custom3_value"} .value=${this._custom3_value} .includeDomains=${["sensor"]}
          name="custom3_value" label=${this._t("custom3_value")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        <div class="side-by-side">
          <ha-icon-picker .configValue=${"custom3_icon"} .value=${this._custom3_icon} name="custom3_icon"
            label=${this._t("custom3_icon")} @value-changed=${this._valueChanged}>
          </ha-icon-picker>
          <ha-input label=${this._t("custom3_units")} .value=${this._custom3_units} .configValue=${"custom3_units"} @input=${this._valueChanged}>
          </ha-input>
        </div>
        <ha-input label=${this._t("custom3_label")} .value=${this._custom3_label} .configValue=${"custom3_label"} @input=${this._valueChanged}>
        </ha-input>
      `:"",U=a.has("custom4")?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"custom4_value"} .value=${this._custom4_value} .includeDomains=${["sensor"]}
          name="custom4_value" label=${this._t("custom4_value")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        <div class="side-by-side">
          <ha-icon-picker .configValue=${"custom4_icon"} .value=${this._custom4_icon} name="custom4_icon"
            label=${this._t("custom4_icon")} @value-changed=${this._valueChanged}>
          </ha-icon-picker>
          <ha-input label=${this._t("custom4_units")} .value=${this._custom4_units} .configValue=${"custom4_units"} @input=${this._valueChanged}>
          </ha-input>
        </div>
        <ha-input label=${this._t("custom4_label")} .value=${this._custom4_label} .configValue=${"custom4_label"} @input=${this._valueChanged}>
        </ha-input>
      `:"";return L`
      ${s}
      ${r}
      ${l}
      ${_}
      ${c}
      ${d}
      ${u}
      ${h}
      ${p}
      ${m}
      ${g}
      ${v}
      ${y}
      ${f}
      ${w}
      ${b}
      ${k}
      ${x}
      ${z}
      ${S}
      ${j}
      ${P}
      ${E}
      ${M}
      ${D}
      ${N}
      ${V}
      ${C}
      ${T}
      ${F}
      ${A}
      ${O}
      ${U}`}get _lightningUnit(){var t,e,i,o,n;const a=null===(t=this._config)||void 0===t?void 0:t.entity_lightning_distance,s=a?null===(n=null===(o=null===(i=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===i?void 0:i[a])||void 0===o?void 0:o.attributes)||void 0===n?void 0:n.unit_of_measurement:void 0;return"string"==typeof s&&s.trim()?s:"km"}get _show_warning(){var t;return(null===(t=this._config)||void 0===t?void 0:t.show_warning)||!1}get _show_error(){var t;return(null===(t=this._config)||void 0===t?void 0:t.show_error)||!1}async firstUpdated(){var t;this._config&&this.hass&&this._config.card_config_version!==this._config_version&&this._configCleanup(),customElements.get("ha-switch")&&(customElements.get("ha-input")||customElements.get("ha-textfield"))&&customElements.get("ha-entity-picker")||null===(t=customElements.get("hui-entities-card"))||void 0===t||t.getConfigElement()}_sectionOverviewEditor(){return L`
      <ha-entity-picker .hass=${this.hass} .configValue=${"entity_update_time"} .value=${this._entity_update_time} .includeDomains=${["sensor"]} .entityFilter=${this._filterFor("entity_update_time")}
        name="entity_update_time" label=${this._t("entity_update_time")} allow-custom-entity
        @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      ${""!==this._entity_update_time?L`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${!1!==this._update_time_use_attr?"pwc-switch active":"pwc-switch"} .value=${"update_time_use_attr"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("use_attribute")}</span>
            </div>
        </div>
        ${""!==this._entity_update_time&&!0===this._update_time_use_attr?L`<ha-selector .hass=${this.hass} .entityId=${this._entity_update_time}
          .selector = ${{attribute:{entity_id:this._entity_update_time}}} .required=${!1}
          .configValue=${"update_time_name_attr"} .value=${this._update_time_name_attr} name="update_time_name_attr" label=${this._t("attribute")}
          allow-custom-value
          @value-changed=${this._valueChangedPicker}>
        </ha-selector>`:L``}
      </div>`:L``}
      <ha-input label=${this._t("update_time_prefix")} .value=${this._text_update_time_prefix}
        .configValue=${"text_update_time_prefix"} @input=${this._valueChanged}>
      </ha-input>
      ${"forecast"!==this._overview_layout?L`<ha-entity-picker .hass=${this.hass} .configValue=${"entity_temperature"} .value=${this._entity_temperature} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_temperature")}
          name="entity_temperature" label=${this._t("entity_temperature")} allow-custom-entity
          @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_apparent_temp"} .value=${this._entity_apparent_temp} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_apparent_temp")}
          name="entity_apparent_temp" label=${this._t("entity_apparent_temp")} allow-custom-entity
          @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>`:L``}
      ${"observations"!==this._overview_layout?L`<ha-entity-picker .hass=${this.hass} .configValue=${"entity_forecast_icon"} .value=${this._entity_forecast_icon} .includeDomains=${["sensor","weather"]}
          name="entity_forecast_icon" label=${this._t("entity_forecast_icon")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
          <ha-entity-picker .hass=${this.hass} .configValue=${"entity_summary"} .value=${this._entity_summary} .includeDomains=${["sensor","weather"]}
            name="entity_summary" label=${this._t("entity_summary")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>`:L``}
    `}_hourlyForecastOptions(){var t,e,i,o,n,a,s,r,l,_,c;const d=!!(null===(t=this._config)||void 0===t?void 0:t.entity_hourly);return L`
      <div class="side-by-side">
        <ha-entity-picker .hass=${this.hass} .value=${(null===(e=this._config)||void 0===e?void 0:e.entity_hourly)||""}
          .configValue=${"entity_hourly"} @value-changed=${this._valueChangedPicker}
          .includeDomains=${["weather"]} .entityFilter=${this._filterFor("entity_hourly")}
          name="entity_hourly" label=${this._t("entity_hourly")} allow-custom-entity>
        </ha-entity-picker>
      </div>
      <div class="help-text">${this._t("entity_hourly_hint")}</div>
      <div class="help-text">${this._t("hourly_switch_hint")}</div>
      ${d?L`
      <div class="side-by-side">
        <div>
          <ha-input type="number" label=${this._t("hourly_forecast_hours")}
            .value=${null!==(o=null===(i=this._config)||void 0===i?void 0:i.hourly_forecast_hours)&&void 0!==o?o:""}
            .configValue=${"hourly_forecast_hours"} @change=${this._valueChangedNumber}>
          </ha-input>
          <div class="help-text">${this._t("hourly_forecast_hours_hint")}</div>
        </div>
        <div>
          <ha-input type="number" label=${this._t("hourly_forecast_step")}
            .value=${null!==(a=null===(n=this._config)||void 0===n?void 0:n.hourly_forecast_step)&&void 0!==a?a:""}
            .configValue=${"hourly_forecast_step"} @change=${this._valueChangedNumber}>
          </ha-input>
          <div class="help-text">${this._t("hourly_forecast_step_hint")}</div>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
            <span class=${!1!==(null===(s=this._config)||void 0===s?void 0:s.option_hourly_shade_night)?"pwc-switch active":"pwc-switch"} .value=${"option_hourly_shade_night"} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("hourly_shade_night")}</span>
          </div>
          <div class="help-text">${this._t("hourly_shade_night_hint")}</div>
        </div>
        <div>
          <div class="toggle-row">
            <span class=${!1!==(null===(r=this._config)||void 0===r?void 0:r.option_hourly_precipitation)?"pwc-switch active":"pwc-switch"} .value=${"option_hourly_precipitation"} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("hourly_precipitation")}</span>
          </div>
          <div class="help-text">${this._t("hourly_precipitation_hint")}</div>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
            <span class=${(null===(l=this._config)||void 0===l?void 0:l.option_hourly_wind)?"pwc-switch active":"pwc-switch"} .value=${"option_hourly_wind"} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("hourly_wind")}</span>
          </div>
          <div class="help-text">${this._t("hourly_wind_hint")}</div>
        </div>
        <div>
          <div class="toggle-row">
            <span class=${(null===(_=this._config)||void 0===_?void 0:_.option_hourly_group)?"pwc-switch active":"pwc-switch"} .value=${"option_hourly_group"} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("hourly_group")}</span>
          </div>
          <div class="help-text">${this._t("hourly_group_hint")}</div>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
            <span class=${!1!==(null===(c=this._config)||void 0===c?void 0:c.option_hourly_pop)?"pwc-switch active":"pwc-switch"} .value=${"option_hourly_pop"} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("hourly_pop")}</span>
          </div>
          <div class="help-text">${this._t("hourly_pop_hint")}</div>
        </div>
      </div>`:L``}
    `}_sectionWarningsEditor(){var t,e,i,o,n,a,s;return L`
      <div class="side-by-side">
        <ha-entity-picker .hass=${this.hass} .value=${(null===(t=this._config)||void 0===t?void 0:t.entity_warning)||""}
          .configValue=${"entity_warning"} @value-changed=${this._valueChangedPicker}
          .includeDomains=${["binary_sensor"]}
          name="entity_warning" label=${this._t("entity_warning")} allow-custom-entity>
        </ha-entity-picker>
      </div>
      <div class="help-text">${this._t("entity_warning_hint")}</div>
      <div class="side-by-side">
        <div>
          <ha-entity-picker .hass=${this.hass} .value=${(null===(e=this._config)||void 0===e?void 0:e.entity_lightning_distance)||""}
            .configValue=${"entity_lightning_distance"} @value-changed=${this._valueChangedPicker}
            .includeDomains=${["sensor"]} .entityFilter=${this._filterFor("entity_lightning_distance")}
            name="entity_lightning_distance" label=${this._t("entity_lightning_distance")} allow-custom-entity>
          </ha-entity-picker>
        </div>
        <div>
          <ha-entity-picker .hass=${this.hass} .value=${(null===(i=this._config)||void 0===i?void 0:i.entity_lightning_azimuth)||""}
            .configValue=${"entity_lightning_azimuth"} @value-changed=${this._valueChangedPicker}
            .includeDomains=${["sensor"]} .entityFilter=${this._filterFor("entity_lightning_azimuth")}
            name="entity_lightning_azimuth" label=${this._t("entity_lightning_azimuth")} allow-custom-entity>
          </ha-entity-picker>
        </div>
      </div>
      ${(null===(o=this._config)||void 0===o?void 0:o.entity_lightning_distance)?L`
      <div class="side-by-side">
        <div>
          <ha-input type="number" label=${this._t("lightning_max_distance").replace("{unit}",this._lightningUnit)}
            .value=${null!==(a=null===(n=this._config)||void 0===n?void 0:n.option_lightning_max_distance)&&void 0!==a?a:""}
            .configValue=${"option_lightning_max_distance"} @change=${this._valueChangedNumber}>
          </ha-input>
          <div class="help-text">${this._t("lightning_max_distance_hint").replace("{default}",`${Math.round(50/ke(this._lightningUnit))} ${this._lightningUnit}`)}</div>
        </div>
        <div></div>
      </div>`:L``}
      <div class="help-text">${this._t("entity_lightning_hint")}</div>
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${!1!==(null===(s=this._config)||void 0===s?void 0:s.option_warning_show_expiry)?"pwc-switch active":"pwc-switch"} .value=${"option_warning_show_expiry"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("warning_show_expiry")}</span>
            </div>
        </div>
        <div></div>
      </div>
    `}_sectionExtendedEditor(){var t;return!0===this._extended_use_attr&&(void 0===this.hass||void 0===this.hass.states[this._entity_extended]||this.hass.states[this._entity_extended].attributes),L`
      <ha-entity-picker .hass=${this.hass} .configValue=${"entity_extended"} .value=${this._entity_extended} .includeDomains=${["sensor","weather"]}
        name="entity_extended" label=${this._t("entity_extended")} allow-custom-entity
        @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      ${""!==this._entity_extended?L`
        <div class="side-by-side">
          <div>
            <div class="toggle-row">
              <span class=${!1!==this._extended_use_attr?"pwc-switch active":"pwc-switch"} .value=${"extended_use_attr"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("use_attribute")}</span>
            </div>
          </div>
          ${""!==this._entity_extended&&!0===this._extended_use_attr?L`<ha-selector .hass=${this.hass} .entityId=${this._entity_extended}
            .selector = ${{attribute:{entity_id:this._entity_extended}}} .required=${!1}
            .configValue=${"extended_name_attr"} .value=${this._extended_name_attr} name="extended_name_attr" label=${this._t("attribute")}
            allow-custom-value
            @value-changed=${this._valueChangedPicker}>
          </ha-selector>`:L``}
        </div>`:L``}
      <ha-entity-picker .hass=${this.hass} .configValue=${"entity_todays_uv_forecast"} .value=${this._entity_todays_uv_forecast} .includeDomains=${["sensor"]}
        name="entity_todays_uv_forecast" label=${this._t("entity_uv_today")} allow-custom-entity
        @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      <ha-entity-picker .hass=${this.hass} .configValue=${"entity_todays_fire_danger"} .value=${this._entity_todays_fire_danger} .includeDomains=${["sensor"]}
        name="entity_todays_fire_danger" label=${this._t("entity_fire_today")} allow-custom-entity
        @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${!1!==(null===(t=this._config)||void 0===t?void 0:t.option_extended_separator)?"pwc-switch active":"pwc-switch"} .value=${"option_extended_separator"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("extended_separator")}</span>
            </div>
          <div class="help-text">${this._t("extended_separator_hint")}</div>
        </div>
        <div></div>
      </div>
    `}_slotOptions(t){const e=t=>/^custom\d$/.test(t)?this._t("slot_opt_custom").replace("{n}",t.slice(-1)):this._t(`slot_opt_${t}`);return L`${Ue._SLOT_MENU.map(i=>L`<option value="${i}" ?selected=${t===i}>${e(i)}</option>`)}`}_sectionSlotsEditor(){return L`
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t("slot_l1")}</label>
          <select class='ha-select-compat' .configValue=${"slot_l1"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l1)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t("slot_r1")}</label>
          <select class='ha-select-compat' .configValue=${"slot_r1"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r1)}
          </select>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t("slot_l2")}</label>
          <select class='ha-select-compat' .configValue=${"slot_l2"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l2)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t("slot_r2")}</label>
          <select class='ha-select-compat' .configValue=${"slot_r2"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r2)}
          </select>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t("slot_l3")}</label>
          <select class='ha-select-compat' .configValue=${"slot_l3"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l3)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t("slot_r3")}</label>
          <select class='ha-select-compat' .configValue=${"slot_r3"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r3)}
          </select>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t("slot_l4")}</label>
          <select class='ha-select-compat' .configValue=${"slot_l4"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l4)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t("slot_r4")}</label>
          <select class='ha-select-compat' .configValue=${"slot_r4"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r4)}
          </select>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t("slot_l5")}</label>
          <select class='ha-select-compat' .configValue=${"slot_l5"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l5)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t("slot_r5")}</label>
          <select class='ha-select-compat' .configValue=${"slot_r5"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r5)}
          </select>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t("slot_l6")}</label>
          <select class='ha-select-compat' .configValue=${"slot_l6"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l6)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t("slot_r6")}</label>
          <select class='ha-select-compat' .configValue=${"slot_r6"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r6)}
          </select>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t("slot_l7")}</label>
          <select class='ha-select-compat' .configValue=${"slot_l7"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l7)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t("slot_r7")}</label>
          <select class='ha-select-compat' .configValue=${"slot_r7"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r7)}
          </select>
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t("slot_l8")}</label>
          <select class='ha-select-compat' .configValue=${"slot_l8"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_l8)}
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t("slot_r8")}</label>
          <select class='ha-select-compat' .configValue=${"slot_r8"} @change=${this._valueChanged}>
            ${this._slotOptions(this._slot_r8)}
          </select>
        </div>
      </div>
      ${this._optional_entities}
    `}_sectionDailyForecastEditor(){return!0===this._daily_extended_use_attr&&(void 0===this.hass||void 0===this.hass.states[this._entity_extended_1]||this.hass.states[this._entity_extended_1].attributes),L`
      <ha-entity-picker .hass=${this.hass} .configValue=${"weather_entity"} .value=${this._weather_entity} .includeDomains=${["weather"]}
        name="weather_entity" label=${this._t("weather_entity")} allow-custom-entity
        @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      <label class='mdc-label'>${this._t("forecast_type")}</label>
      <select class='ha-select-compat' .configValue=${"forecast_type"} .value=${this._forecast_type} @change=${this._valueChanged}>
        <option value="">${this._t("opt_default")}</option>
        <option value="daily">${this._t("opt_daily")}</option>
        <option value="twice_daily">${this._t("opt_twice_daily")}</option>
      </select>
      <ha-entity-picker .hass=${this.hass} .configValue=${"entity_forecast_icon_1"} .value=${this._entity_forecast_icon_1} .includeDomains=${["sensor","weather"]}
        name="entity_forecast_icon_1" label=${this._t("entity_forecast_icon_1")} allow-custom-entity
        @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      <ha-entity-picker .hass=${this.hass} .configValue=${"entity_summary_1"} .value=${this._entity_summary_1} .includeDomains=${["sensor","weather"]}
        name="entity_summary_1" label=${this._t("entity_summary_1")} allow-custom-entity
        @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      ${""===this._entity_summary_1||this._entity_summary_1.match("^weather.")?L``:L`
        <div class="side-by-side">
          <div>
            <div class="toggle-row">
              <span class=${this._summary_1_use_attr?"pwc-switch active":"pwc-switch"} .value=${"summary_1_use_attr"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("use_attribute")}</span>
            </div>
          </div>
          ${this._summary_1_use_attr?L`
            <ha-selector .hass=${this.hass} .entityId=${this._entity_summary_1} .configValue=${"summary_1_name_attr"} .value=${this._summary_1_name_attr}
              .selector=${{attribute:{entity_id:this._entity_summary_1}}} .required=${!1}
              name="summary_1_name_attr" label=${this._t("attribute")} allow-custom-value
              @value-changed=${this._valueChangedPicker}>
            </ha-selector>`:L``}
        </div>`}
      <ha-entity-picker .hass=${this.hass} .configValue=${"entity_forecast_min_1"} .value=${this._entity_forecast_min_1} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_forecast_min_1")}
        name="entity_forecast_min_1" label=${this._t("entity_forecast_min_1")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      <ha-entity-picker .hass=${this.hass} .configValue=${"entity_forecast_max_1"} .value=${this._entity_forecast_max_1} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_forecast_max_1")}
        name="entity_forecast_max_1" label=${this._t("entity_forecast_max_1")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      <ha-entity-picker .hass=${this.hass} .configValue=${"entity_pop_1"} .value=${this._entity_pop_1}  .includeDomains=${["sensor","weather"]}
        name="entity_pop_1" label=${this._t("entity_pop_1")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      <ha-entity-picker .hass=${this.hass} .configValue=${"entity_pos_1"} .value=${this._entity_pos_1}  .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_pos_1")}
        name="entity_pos_1" label=${this._t("entity_pos_1")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
      </ha-entity-picker>
      ${"vertical"===this._daily_forecast_layout?L`
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_extended_1"} .value=${this._entity_extended_1} .includeDomains=${["sensor","weather"]}
          name="entity_extended_1" label=${this._t("entity_extended_1")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
        ${""!==this._entity_extended_1?L`
          <div class="side-by-side">
            <div>
              <div class="toggle-row">
              <span class=${!1!==this._daily_extended_use_attr?"pwc-switch active":"pwc-switch"} .value=${"daily_extended_use_attr"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("use_attribute")}</span>
            </div>
            </div>
            ${""!==this._entity_extended_1&&!0===this._daily_extended_use_attr?L`
              <ha-selector .hass=${this.hass} .entityId=${this._entity_extended_1} .configValue=${"daily_extended_name_attr"} .value=${this._daily_extended_name_attr} .includeDomains=${["sensor"]}
                .selector = ${{attribute:{entity_id:this._entity_extended_1}}} .required=${!1}
                name="daily_extended_name_attr" label=${this._t("attribute")} allow-custom-value @value-changed=${this._valueChangedPicker}>
              </ha-selector>`:L``}
          </div>`:L``}
        <ha-entity-picker .hass=${this.hass} .configValue=${"entity_fire_danger_1"} .value=${this._entity_fire_danger_1} .includeDomains=${["sensor"]}
          name="entity_fire_danger_1" label=${this._t("entity_fire_danger_1")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
        </ha-entity-picker>
      `:""}
    `}_optionChartsEditor(){var t,e,i,o;return L`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
            <span class=${!0===this._option_show_temperature_chart?"pwc-switch active":"pwc-switch"} .value=${"option_show_temperature_chart"} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("show_temp_chart")}</span>
          </div>
        </div>
        <div>
          <div class="toggle-row">
            <span class=${!0===this._option_show_precipitation_chart?"pwc-switch active":"pwc-switch"} .value=${"option_show_precipitation_chart"} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("show_precip_chart")}</span>
          </div>
        </div>
      </div>
      ${!0===this._option_show_temperature_chart||!0===this._option_show_precipitation_chart?L`
      <!-- #73: the height on the left and, with the rain chart, the scale of the rain beside it; the height alone with the temperature only -->
      <div class="side-by-side">
        <div>
          <!-- #73: the height of the chart in px; empty is 75, as it was -->
          <ha-input type="number" min="40" max="1000" step="1" label=${this._t("chart_height")}
            .value=${null!==(e=null===(t=this._config)||void 0===t?void 0:t.option_chart_height)&&void 0!==e?e:""}
            .configValue=${"option_chart_height"} @change=${this._valueChangedNumber}>
          </ha-input>
          <div class="help-text">${this._t("chart_height_hint")}${this._new()}</div>
        </div>
        ${!0===this._option_show_precipitation_chart?L`
        <div>
          <!-- #47: the bars against at least this much rain; empty is 10 mm or 0.4 in, 0 the wettest day -->
          <ha-input type="number" min="0" step="any" label=${this._t("precip_chart_min")}
            .value=${null!==(o=null===(i=this._config)||void 0===i?void 0:i.option_precip_chart_min)&&void 0!==o?o:""}
            .configValue=${"option_precip_chart_min"} @change=${this._valueChangedNumber}>
          </ha-input>
          <div class="help-text">${this._t("precip_chart_min_hint")}</div>
        </div>`:L``}
      </div>`:L``}
    `}_ovComfort(){var t,e;return L`
      <div class="side-by-side">
        <div>
          <ha-entity-picker .hass=${this.hass} .configValue=${"entity_dew_point"} .value=${(null===(t=this._config)||void 0===t?void 0:t.entity_dew_point)||""} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_dew_point")}
            name="entity_dew_point" label=${this._t("entity_dew_point")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${(null===(e=this._config)||void 0===e?void 0:e.option_show_comfort)?"pwc-switch active":"pwc-switch"} .value=${"option_show_comfort"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("show_comfort")}</span>
            </div>
          <div class="help-text">${this._t("show_comfort_hint")}</div>
        </div>
      </div>
    `}_ovLayout(){return L`
      <div class="side-by-side">
        <div class="full-width">
          <label class='mdc-label'>${this._t("condition_alignment")}</label>
          <select class='ha-select-compat' .configValue=${"forecast_text_alignment"} .value=${this._forecast_text_alignment} @change=${this._valueChanged}>
            <option value="">${this._t("opt_default")}</option>
            <option value="left">${this._t("align_left")}</option>
            <option value="center">${this._t("align_center")}</option>
            <option value="right">${this._t("align_right")}</option>
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t("overview_layout")}</label>
          <select class='ha-select-compat' .configValue=${"overview_layout"} .value=${this._overview_layout} @change=${this._valueChanged}>
            <option value="">${this._t("opt_default")}</option>
            <option value="complete">${this._t("opt_complete")}</option>
            <option value="observations">${this._t("opt_observations")}</option>
            <option value="forecast">${this._t("opt_forecast")}</option>
            <option value="title only">${this._t("opt_title_only")}</option>
          </select>
        </div>
        </div>
    `}_ovDecimals(){return L`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${!1!==this._option_show_overview_decimals?"pwc-switch active":"pwc-switch"} .value=${"option_show_overview_decimals"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("show_temp_decimals")}</span>
            </div>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${!1!==this._option_show_overview_separator?"pwc-switch active":"pwc-switch"} .value=${"option_show_overview_separator"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("show_separator")}</span>
            </div>
        </div>
      </div>
    `}_lfSwitch(){var t,e,i;return L`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${(null===(t=this._config)||void 0===t?void 0:t.option_local_forecast)?"pwc-switch active":"pwc-switch"} .value=${"option_local_forecast"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("local_forecast")}</span>
            </div>
        </div>
        ${!0===(null===(e=this._config)||void 0===e?void 0:e.option_local_forecast)?L`
        <div>
          <div class="toggle-row">
              <span class=${(null===(i=this._config)||void 0===i?void 0:i.option_local_forecast_verbose)?"pwc-switch active":"pwc-switch"} .value=${"option_local_forecast_verbose"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("local_forecast_verbose")}</span>
            </div>
        </div>`:L`<div></div>`}
      </div>
    `}_lfDetails(){var t,e,i,o,n,a,s;return L`
      ${!0===(null===(t=this._config)||void 0===t?void 0:t.option_local_forecast)?L`
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t("forecast_algorithm")}</label>
          <select class='ha-select-compat' .configValue=${"option_forecast_algorithm"} .value=${this._option_forecast_algorithm} @change=${this._valueChanged}>
            <option value="zambretti">Zambretti (1915)</option>
            <option value="sager">Sager Weathercaster (1942)</option>
          </select>
          <div class="help-text">${this._t("forecast_algorithm_hint")}</div>
        </div>
        <div>
          ${"sager"===(null===(e=this._config)||void 0===e?void 0:e.option_forecast_algorithm)?L`
          <ha-entity-picker .hass=${this.hass} .configValue=${"entity_wind_bearing_6h"} .value=${(null===(i=this._config)||void 0===i?void 0:i.entity_wind_bearing_6h)||""} .includeDomains=${["sensor"]} .entityFilter=${this._filterFor("entity_wind_bearing_6h")}
            name="entity_wind_bearing_6h" label=${this._t("entity_wind_bearing_6h")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
          <div class="help-text">${this._t("entity_wind_bearing_6h_hint")}</div>`:L``}
        </div>
      </div>
      <div class="side-by-side">
        <div>
          <ha-input type="number" label=${this._t("forecast_altitude")} .value=${null!==(n=null===(o=this._config)||void 0===o?void 0:o.option_forecast_altitude)&&void 0!==n?n:""} .configValue=${"option_forecast_altitude"} @input=${this._valueChangedNumber}>
          </ha-input>
          <div class="help-text">${Ue._sentence(this._t("forecast_altitude_hint"))} ${this._t("forecast_altitude_relative")}</div>
          ${this._haElevationOffer()}
        </div>
        <div>
          <ha-input type="number" label=${this._t("trend_window")} .value=${null!==(s=null===(a=this._config)||void 0===a?void 0:a.option_trend_window_hours)&&void 0!==s?s:""} .configValue=${"option_trend_window_hours"} @input=${this._valueChangedNumber}>
          </ha-input>
          <div class="help-text">${this._t("trend_window_hint")}</div>
        </div>
      </div>`:L``}
    `}_numTempPressure(){return L`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${!1!==this._option_today_temperature_decimals?"pwc-switch active":"pwc-switch"} .value=${"option_today_temperature_decimals"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("today_temp_decimals")}</span>
            </div>
        </div>
        <div>
          <label class='mdc-label'>${this._t("pressure_decimals")}</label>
          <select class='ha-select-compat' .configValue=${"option_pressure_decimals"} .value=${null!==this._option_pressure_decimals?String(this._option_pressure_decimals):""} @change=${this._valueChanged}>
            <option value="">${this._t("opt_default")}</option>
            <option value="0">0</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>
        </div>
      </div>
    `}_numWind(){return L`
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t("wind_decimals")}</label>
          <select class='ha-select-compat' .configValue=${"option_wind_decimals"} .value=${null!==this._option_wind_decimals?String(this._option_wind_decimals):""} @change=${this._valueChanged}>
            <option value="">${this._t("opt_default")}</option>
            <option value="0">0</option>
            <option value="1">1</option>
            <option value="2">2</option>
          </select>
          <div class="help-text">${this._t("wind_decimals_hint")}</div>
        </div>
        <div></div>
      </div>
    `}_numAir(){var t,e,i;return(null===(t=this._config)||void 0===t?void 0:t.entity_pm25)||(null===(e=this._config)||void 0===e?void 0:e.entity_pm10)?L`
      <div class="toggle-row">
        <span class=${!0===(null===(i=this._config)||void 0===i?void 0:i.option_air_decimals)?"pwc-switch active":"pwc-switch"} .value=${"option_air_decimals"} @click=${this._toggleVisibility}></span>
        <span class="toggle-label">${this._t("air_decimals")}</span>
      </div>
    `:L``}_numRainForecast(){return L`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${!1!==this._option_today_rainfall_decimals?"pwc-switch active":"pwc-switch"} .value=${"option_today_rainfall_decimals"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("today_rain_decimals")}</span>
            </div>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${!1!==this._option_forecast_decimals?"pwc-switch active":"pwc-switch"} .value=${"option_forecast_decimals"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("forecast_temp_decimals")}</span>
            </div>
        </div>
      </div>
    `}_dailyPopWind(){return L`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${!1!==this._option_show_forecast_pop?"pwc-switch active":"pwc-switch"} .value=${"option_show_forecast_pop"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("show_forecast_pop")}</span>
            </div>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${!0===this._option_show_forecast_wind?"pwc-switch active":"pwc-switch"} .value=${"option_show_forecast_wind"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("show_forecast_wind")}</span>
            </div>
        </div>
      </div>
    `}_readArrowMoon(){var t,e;return L`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${(null===(t=this._config)||void 0===t?void 0:t.option_wind_bearing_icon)?"pwc-switch active":"pwc-switch"} .value=${"option_wind_bearing_icon"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("wind_bearing_icon")}</span>
            </div>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${(null===(e=this._config)||void 0===e?void 0:e.option_moon_icon_only)?"pwc-switch active":"pwc-switch"} .value=${"option_moon_icon_only"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("moon_icon_only")}</span>
            </div>
        </div>
      </div>
    `}_readGustTap(){var t;return L`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${!1!==this._option_show_gust_in_wind?"pwc-switch active":"pwc-switch"} .value=${"option_show_gust_in_wind"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("show_gust_in_wind")}</span>
            </div>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${!1!==(null===(t=this._config)||void 0===t?void 0:t.option_slot_tap_more_info)?"pwc-switch active":"pwc-switch"} .value=${"option_slot_tap_more_info"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("slot_tap_more_info")}</span>
            </div>
        </div>
      </div>
    `}_dailyLayoutDays(){return L`
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t("daily_forecast_layout")}</label>
          <select class='ha-select-compat' .configValue=${"daily_forecast_layout"} .value=${this._daily_forecast_layout} @change=${this._valueChanged}>
            <option value="">${this._t("opt_default")}</option>
            <option value="horizontal">${this._t("opt_horizontal")}</option>
            <option value="vertical">${this._t("opt_vertical")}</option>
          </select>
        </div>
        <div>
          <label class='mdc-label'>${this._t("daily_forecast_days")}</label>
        <select class='ha-select-compat' .configValue=${"daily_forecast_days"} .value=${null!==this._daily_forecast_days?String(this._daily_forecast_days):""} @change=${this._valueChanged}>
          <option value="">${this._t("opt_default")}</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          ${"vertical"===this._daily_forecast_layout?L`
            <option value="6">6</option>
            <option value="7">7</option>`:L``}
        </select>
        </div>
      </div>
    `}_dailyExtendedDays(){return L`
      ${"vertical"===this._daily_forecast_layout?L`
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t("daily_extended_days")}</label>
          <select class='ha-select-compat' .configValue=${"daily_extended_forecast_days"} @change=${this._valueChangedNumber}>
          <option value="">${this._t("opt_default")}</option>
          <option value="0">0</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
        </select>
        </div>
        <div></div>
      </div>`:L``}
    `}_dailyTooltipsToday(){return L`
        <div class="side-by-side">
          <div>
            ${"vertical"!==this._daily_forecast_layout?L`
              <div class="toggle-row">
              <span class=${!1!==this._option_tooltips?"pwc-switch active":"pwc-switch"} .value=${"option_tooltips"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("forecast_tooltips")}</span>
            </div>`:L``}
          </div>
          <div>
            <div class="toggle-row">
              <span class=${!0===this._option_show_current_day?"pwc-switch active":"pwc-switch"} .value=${"option_show_current_day"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("include_today")}</span>
            </div>
          </div>
        </div>
    `}_dailyDate(){var t;return L`
        <div class="side-by-side">
          <div>
            <div class="toggle-row">
              <span class=${!0===(null===(t=this._config)||void 0===t?void 0:t.option_daily_forecast_date)?"pwc-switch active":"pwc-switch"} .value=${"option_daily_forecast_date"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("daily_forecast_date")}</span>
            </div>
          </div>
          </div>
    `}_fireColourSlots(){var t;return L`
      <div class="side-by-side">
        <div>
          ${(null===(t=this._config)||void 0===t?void 0:t.entity_fire_danger)?L`
          <div class="toggle-row">
              <span class=${!1!==this._option_color_fire_danger?"pwc-switch active":"pwc-switch"} .value=${"option_color_fire_danger"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("colour_fire_danger_slots")}</span>
            </div>`:L`
          <div class="toggle-row disabled">
              <span class=${!1!==this._option_color_fire_danger?"pwc-switch active":"pwc-switch"} .value=${"option_color_fire_danger"}></span>
              <span class="toggle-label">${this._t("colour_fire_danger_slots")}</span>
            </div>
          <div class="help-text">${this._t("choose_fire_danger_first")}</div>`}
        </div>
        <div></div>
      </div>
    `}_fireColourDaily(){return L`
        ${"vertical"===this._daily_forecast_layout?this._fireColourDailyRow():L``}
    `}_fireColourDailyRow(){var t;return L`
      <div class="side-by-side">
        <div>
          ${(null===(t=this._config)||void 0===t?void 0:t.entity_fire_danger_1)?L`
          <div class="toggle-row">
              <span class=${!1!==this._option_daily_color_fire_danger?"pwc-switch active":"pwc-switch"} .value=${"option_daily_color_fire_danger"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("colour_fire_danger_daily")}</span>
            </div>`:L`
          <div class="toggle-row disabled">
              <span class=${!1!==this._option_daily_color_fire_danger?"pwc-switch active":"pwc-switch"} .value=${"option_daily_color_fire_danger"}></span>
              <span class="toggle-label">${this._t("colour_fire_danger_daily")}</span>
            </div>
          <div class="help-text">${this._t("choose_fire_danger_first")}</div>`}
        </div>
        <div></div>
      </div>
    `}_cardTitles(){return L`
      <ha-input label=${this._t("card_title_1")} .value=${this._text_card_title} .configValue=${"text_card_title"}
        @input=${this._valueChanged}>
      </ha-input>
      <ha-input label=${this._t("card_title_2")} .value=${this._text_card_title_2} .configValue=${"text_card_title_2"}
        @input=${this._valueChanged}>
      </ha-input>
    `}_cardTimeLocale(){var t;return L`
      <div class="side-by-side">
        <div>
          <label class='mdc-label'>${this._t("time_format")}</label>
          <select class='ha-select-compat' .configValue=${"option_time_format"} .value=${null!==(t=this._option_time_format)&&void 0!==t?t:""} @change=${this._valueChanged}>
            <option value="">${this._t("opt_default")}</option>
            <option value="system">${this._t("opt_system")}</option>
            <option value="12hour">${this._t("opt_12hour")}</option>
            <option value="24hour">${this._t("opt_24hour")}</option>
          </select>
        </div>
        <div>
        <label class='mdc-label'>${this._t("locale")}</label>
        <select class='ha-select-compat' .configValue=${"option_locale"} .value=${this._option_locale} @change=${this._valueChanged}>
          <option value="">${this._t("opt_locale_auto")}</option>
          <option value="bg">🇧🇬 Български</option>
          <option value="cs">🇨🇿 Čeština</option>
          <option value="da">🇩🇰 Dansk</option>
          <option value="de">🇩🇪 Deutsch</option>
          <option value="en">🇬🇧 English</option>
          <option value="es">🇪🇸 Español</option>
          <option value="fr">🇫🇷 Français</option>
          <option value="he">🇮🇱 עברית</option>
          <option value="it">🇮🇹 Italiano</option>
          <option value="nl">🇳🇱 Nederlands</option>
          <option value="pl">🇵🇱 Polski</option>
          <option value="sr">🇷🇸 Српски</option>
          <option value="sr-Latn">🇷🇸 Srpski</option>
          <option value="ru">🇷🇺 Русский</option>
          <option value="ua">🇺🇦 Українська</option>
        </select>
        </div>
      </div>
    `}_editorAllEntities(){var t;return L`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
            <span class=${(null===(t=this._config)||void 0===t?void 0:t.option_editor_all_entities)?"pwc-switch active":"pwc-switch"} .value=${"option_editor_all_entities"} @click=${this._toggleVisibility}></span>
            <span class="toggle-label">${this._t("all_entities")}</span>
          </div>
          <div class="help-text">${this._t("all_entities_hint")}</div>
        </div>
      </div>
    `}_skyPyranometer(){var t,e;return L`
      <div class="side-by-side">
        <div>
          <ha-entity-picker .hass=${this.hass} .configValue=${"entity_solar_radiation"} .value=${(null===(t=this._config)||void 0===t?void 0:t.entity_solar_radiation)||""} .includeDomains=${["sensor"]} .entityFilter=${this._filterFor("entity_solar_radiation")}
            name="entity_solar_radiation" label=${this._t("entity_solar_radiation")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
          <div class="help-text">${this._t("entity_solar_radiation_hint")}</div>
        </div>
        <div>
          <ha-entity-picker .hass=${this.hass} .configValue=${"entity_cloud_cover"} .value=${(null===(e=this._config)||void 0===e?void 0:e.entity_cloud_cover)||""} .includeDomains=${["sensor","weather"]} .entityFilter=${this._cloudCoverFilter}
            name="entity_cloud_cover" label=${this._t("entity_cloud_cover")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
        </div>
      </div>
    `}_skyRain(){var t;return L`
      <div class="side-by-side">
        <div>
          <ha-entity-picker .hass=${this.hass} .configValue=${"entity_rain_rate"} .value=${(null===(t=this._config)||void 0===t?void 0:t.entity_rain_rate)||""} .includeDomains=${["sensor"]} .entityFilter=${this._filterFor("entity_rain_rate")}
            name="entity_rain_rate" label=${this._t("entity_rain_rate")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
          <div class="help-text">${this._t("entity_rain_rate_hint")}</div>
        </div>
        <div></div>
      </div>
    `}_skyElevations(){var t,e,i,o,n,a,s;return L`
      ${(null===(t=this._config)||void 0===t?void 0:t.entity_solar_radiation)?L`
      <div class="side-by-side">
        <div>
          <ha-input type="number" label=${this._t("cloud_min_elevation_am")}
            .value=${null!==(i=null===(e=this._config)||void 0===e?void 0:e.option_cloud_min_elevation_am)&&void 0!==i?i:""}
            .configValue=${"option_cloud_min_elevation_am"} @change=${this._valueChangedNumber}>
          </ha-input>
        </div>
        <div>
          <ha-input type="number" label=${this._t("cloud_min_elevation_pm")}
            .value=${null!==(n=null===(o=this._config)||void 0===o?void 0:o.option_cloud_min_elevation_pm)&&void 0!==n?n:""}
            .configValue=${"option_cloud_min_elevation_pm"} @change=${this._valueChangedNumber}>
          </ha-input>
        </div>
      </div>
      <div class="side-by-side full-width">
        <div class="full-width"><div class="help-text">${this._t("cloud_min_elevation_hint")}</div></div>
      </div>
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${(null===(a=this._config)||void 0===a?void 0:a.option_cloud_overrides_icon)?"pwc-switch active":"pwc-switch"} .value=${"option_cloud_overrides_icon"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("cloud_overrides_icon")}</span>
            </div>
          <div class="help-text">${this._t("cloud_overrides_icon_hint")}</div>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${(null===(s=this._config)||void 0===s?void 0:s.option_cloud_cover_oktas)?"pwc-switch active":"pwc-switch"} .value=${"option_cloud_cover_oktas"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("cloud_cover_oktas")}</span>
            </div>
        </div>
      </div>`:L``}
    `}_interactions(){return L`
      <hui-action-editor data-key="tap_action"
        .label=${this._t("tap_action")}
        .hass=${this.hass}
        .config=${this._tap_action}
        .actions=${["more-info","toggle","navigate","url","call-service","assist","none"]}
        @value-changed=${t=>this._valueChangedAction("tap_action",t)}>
      </hui-action-editor>
      <hui-action-editor data-key="hold_action"
        .label=${this._t("hold_action")}
        .hass=${this.hass}
        .config=${this._hold_action}
        .actions=${["more-info","toggle","navigate","url","call-service","assist","none"]}
        @value-changed=${t=>this._valueChangedAction("hold_action",t)}>
      </hui-action-editor>
      <hui-action-editor data-key="double_tap_action"
        .label=${this._t("double_tap_action")}
        .hass=${this.hass}
        .config=${this._double_tap_action}
        .actions=${["more-info","toggle","navigate","url","call-service","assist","none"]}
        @value-changed=${t=>this._valueChangedAction("double_tap_action",t)}>
      </hui-action-editor>
    `}_pick(t){this._valueChanged({target:t.currentTarget})}_packPicture(t){const e=(()=>{const t=import.meta.url.split("?")[0];return t.substring(0,t.lastIndexOf("/")+1)})(),i=t=>{var i;return null!==(i=be(e,t,qt,()=>this.requestUpdate()))&&void 0!==i?i:""};switch(t){case"default":return i(!0===this._option_static_icons?"s-cloudy-2-day.svg":"a-cloudy-2-day.svg");case"photoreal":return i("p-partlycloudy-day.webp");case"meteocons-fill":return"https://cdn.jsdelivr.net/gh/basmilius/weather-icons/production/fill/all/partly-cloudy-day.svg";case"meteocons-line":return"https://cdn.jsdelivr.net/gh/basmilius/weather-icons/production/line/all/partly-cloudy-day.svg";case"ha-official":return"https://cdn.jsdelivr.net/gh/scinos/lovelace-weather-icons@main/svg/partlycloudy.svg";default:return null}}static _sentence(t){return/[.!?։。…]$/.test(t.trim())?t:`${t.trim()}.`}_haElevationOffer(){var t,e,i;const o=Number(null===(t=this._config)||void 0===t?void 0:t.option_forecast_altitude),n=Number(null===(i=null===(e=this.hass)||void 0===e?void 0:e.config)||void 0===i?void 0:i.elevation);if(isFinite(o)&&o>0||!isFinite(n)||n<=0)return L``;const a=Math.round(n);return L`<button class="offer" .configValue=${"option_forecast_altitude"} .value=${a}
      @click=${t=>this._valueChangedNumber({target:t.currentTarget})}>${this._t("forecast_altitude_use_ha").replace("{n}",String(a))}</button>${this._new()}`}_apIconPack(){const t="wcc-2"===this._icon_pack?"default":this._icon_pack||"default";return L`
      <label class="label">${this._t("icon_pack")}</label>
      <div class="picker picker-packs" role="group" aria-label=${this._t("icon_pack")}>
        ${Ue._PACKS.map(([e,i])=>{const o=this._packPicture(e),n="default"===e?this._t("opt_default"):"custom"===e?this._t("icon_path"):i;return L`
          <button class="pick${t===e?" chosen":""}" aria-pressed=${t===e?"true":"false"} title=${n}
            .configValue=${"icon_pack"} .value=${e} @click=${this._pick}>
            ${null!==o?L`<img src=${o} alt="" @error=${t=>t.currentTarget.style.visibility="hidden"}>`:L`<ha-icon icon="mdi:folder-image"></ha-icon>`}
            <span>${n}${"photoreal"===e?this._new():""}</span>
          </button>`})}
      </div>
      ${"custom"===this._icon_pack?L`
      <div class="side-by-side">
        <div class="full-width">
          <ha-input .label=${this._t("icon_path")} .value=${this._icon_pack_path}
            .configValue=${"icon_pack_path"} @change=${this._valueChanged}>
          </ha-input>
          <div class="help-text">${this._t("icon_path_hint")}</div>
        </div>
      </div>`:L``}
    `}_apStaticCompact(){var t;return L`
      <div class="side-by-side">
        <div>
          <!-- the static icons are of the default pack: greyed, and no click, with any other, as the colours of the fire danger are without its entity -->
          <div class="toggle-row${["default","wcc-2"].includes(this._icon_pack||"default")?"":" disabled"}">
              ${["default","wcc-2"].includes(this._icon_pack||"default")?L`<span class=${!1!==this._option_static_icons?"pwc-switch active":"pwc-switch"} .value=${"option_static_icons"} @click=${this._toggleVisibility}></span>`:L`<span class=${!1!==this._option_static_icons?"pwc-switch active":"pwc-switch"} .value=${"option_static_icons"} aria-disabled="true"></span>`}
              <span class="toggle-label">${this._t("show_static_icons")}</span>
          </div>
        </div>
        <div>
          <div class="toggle-row">
              <span class=${(null===(t=this._config)||void 0===t?void 0:t.option_compact_slots)?"pwc-switch active":"pwc-switch"} .value=${"option_compact_slots"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("compact_slots")}</span>
            </div>
        </div>
      </div>
    `}_apSunIcon(){var t;return L`
      <div class="side-by-side">
        <div>
          <div class="toggle-row">
              <span class=${!1!==(null===(t=this._config)||void 0===t?void 0:t.option_sun_overrides_icon)?"pwc-switch active":"pwc-switch"} .value=${"option_sun_overrides_icon"} @click=${this._toggleVisibility}></span>
              <span class="toggle-label">${this._t("sun_overrides_icon")}</span>
            </div>
        </div>
        <div></div>
      </div>
    `}static _effectsPicture(t){return L`<svg viewBox="0 0 140 86" aria-hidden="true">
      <rect width="140" height="86" rx="8" fill="#151a22"></rect>
      ${"subtle"===t?W`<ellipse cx="62" cy="24" rx="26" ry="9" fill="#fff" opacity="0.1"></ellipse><ellipse cx="110" cy="62" rx="30" ry="9" fill="#fff" opacity="0.08"></ellipse>`:""}
      ${"full"===t?W`<circle cx="60" cy="12" r="1" fill="#fff" opacity=".8"></circle><circle cx="92" cy="9" r="1.1" fill="#fff" opacity=".7"></circle><circle cx="128" cy="20" r="1" fill="#fff" opacity=".6"></circle>
        <ellipse cx="58" cy="26" rx="30" ry="10" fill="#cfd8e6" opacity="0.22"></ellipse><ellipse cx="100" cy="58" rx="36" ry="11" fill="#cfd8e6" opacity="0.18"></ellipse>
        <g stroke="#9fc4ff" stroke-width="1.4" stroke-linecap="round" opacity=".7"><path d="M40 50l-3 8M56 56l-3 8M72 48l-3 8M88 60l-3 8M118 46l-3 8"></path></g>`:""}
      <circle cx="26" cy="30" r="10" fill="#f6c453"></circle>
    </svg>`}_apEffects(){const t=this._option_effects,e=this._option_effects_area;return L`
      <div class="picker picker-effects" role="group" aria-label=${this._t("effects")}>
        ${["off","subtle","full"].map(e=>L`
          <button class="pick${t===e?" chosen":""}" aria-pressed=${t===e?"true":"false"}
            .configValue=${"option_effects"} .value=${e} @click=${this._pick}>
            ${Ue._effectsPicture(e)}<span>${this._t(`effects_${e}`)}</span>
          </button>`)}
      </div>
      <label class="label">${this._t("effects_area")}${this._new()}</label>
      <div class="segmented" role="group" aria-label=${this._t("effects_area")}>
        ${["overview","card"].map(t=>L`
          <button class="seg${e===t?" chosen":""}" aria-pressed=${e===t?"true":"false"}
            .configValue=${"option_effects_area"} .value=${t} @click=${this._pick}>${this._t(`effects_area_${t}`)}</button>`)}
      </div>
      <div class="help-text">${this._t("effects_hint")}</div>
    `}_warnStyle(){const t=this._option_warning_style,e=W`<path d="M13 2 4 14h6l-1 8 9-12h-6z"></path>`,i=t=>L`<svg viewBox="0 0 24 24" fill="none" stroke=${t} stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`;return L`
      <label class="label">${this._t("warning_style")}${this._new()}</label>
      <div class="picker picker-warnings" role="group" aria-label=${this._t("warning_style")}>
        <button class="pick${"soft"===t?" chosen":""}" aria-pressed=${"soft"===t?"true":"false"}
          .configValue=${"option_warning_style"} .value=${"soft"} @click=${this._pick}>
          <span class="ws soft-bar">${i("#ffb74d")}22 km</span>
          <span class="ws soft-pill">${i("#ffd54f")}41 km</span>
          <span>${this._t("warning_style_soft")}</span>
        </button>
        <button class="pick${"classic"===t?" chosen":""}" aria-pressed=${"classic"===t?"true":"false"}
          .configValue=${"option_warning_style"} .value=${"classic"} @click=${this._pick}>
          <span class="ws classic-bar orange">${i("#ff9800")}22 km</span>
          <span class="ws classic-bar yellow">${i("#ffc107")}41 km</span>
          <span>${this._t("warning_style_classic")}</span>
        </button>
      </div>
    `}_lfPressure(){return L`
      <div class="side-by-side">
        <div>
          <ha-entity-picker .hass=${this.hass} .configValue=${"entity_pressure"} .value=${this._entity_pressure} .includeDomains=${["sensor","weather"]} .entityFilter=${this._filterFor("entity_pressure")}
            name="entity_pressure" label=${this._t("entity_pressure")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
        </div>
        <div>
          <ha-entity-picker .hass=${this.hass} .configValue=${"entity_pressure_trend"} .value=${this._entity_pressure_trend} .includeDomains=${["sensor","binary_sensor"]}
            name="entity_pressure_trend" label=${this._t("entity_pressure_trend")} allow-custom-entity @value-changed=${this._valueChangedPicker}>
          </ha-entity-picker>
        </div>
      </div>
    `}_pageOverview(){return L`${this._sectionOverviewEditor()}${this._ovComfort()}`}_pageDailyForecast(){return L`
      ${this._sectionDailyForecastEditor()}
      <div class="group-heading">${this._t("group_days")}</div>
      ${this._dailyLayoutDays()}${this._dailyExtendedDays()}${this._dailyTooltipsToday()}${this._dailyDate()}${this._dailyPopWind()}
    `}_topicAppearance(){return L`
      <div class="group-heading">${this._t("group_icons")}</div>
      ${this._apIconPack()}${this._apStaticCompact()}${this._apSunIcon()}
      <div class="group-heading">${this._t("group_effects")}${this._new()}</div>
      ${this._apEffects()}
      <div class="group-heading">${this._t("group_overview")}</div>
      ${this._ovLayout()}${this._ovDecimals()}
      <div class="group-heading">${this._t("group_numbers")}</div>
      ${this._numTempPressure()}${this._numWind()}${this._numRainForecast()}${this._numAir()}
      <div class="group-heading">${this._t("group_readings")}</div>
      ${this._readGustTap()}${this._readArrowMoon()}
    `}_topicWarnings(){return L`
      ${this._sectionWarningsEditor()}
      ${this._airWarning()}
      ${this._warnStyle()}
      <div class="group-heading">${this._t("group_fire_danger")}</div>
      ${this._fireColourSlots()}${this._fireColourDaily()}
    `}_airWarning(){var t,e,i,o;return(null===(t=this._config)||void 0===t?void 0:t.entity_pm25)||(null===(e=this._config)||void 0===e?void 0:e.entity_pm10)?!1===(null===(i=this._config)||void 0===i?void 0:i.show_section_warnings)?L``:L`
      <div class="toggle-row">
        <span class=${!1!==(null===(o=this._config)||void 0===o?void 0:o.option_air_warning)?"pwc-switch active":"pwc-switch"} .value=${"option_air_warning"} @click=${this._toggleVisibility}></span>
        <span class="toggle-label">${this._t("air_warning")}${this._new()}</span>
      </div>
      <div class="help-text">${this._t("air_warning_hint")}</div>
    `:L``}_topicSky(){return L`${this._skyPyranometer()}${this._skyElevations()}${this._skyRain()}`}_topicLocalForecast(){return L`
      ${this._lfSwitch()}${this._lfDetails()}
      <div class="group-heading">${this._t("group_barometer")}</div>
      ${this._lfPressure()}
    `}_topicCard(){return L`${this._cardTitles()}${this._cardTimeLocale()}${this._editorAllEntities()}`}_renderSubElementEditor(){var t,e,i,o;const n={section_overview:["overview_section",()=>this._pageOverview()],section_slots:["slots_section",()=>this._sectionSlotsEditor()],section_daily_forecast:["daily_forecast_section",()=>this._pageDailyForecast()],section_hourly_forecast:["hourly_heading",()=>this._hourlyForecastOptions()],section_charts:["charts_section",()=>this._optionChartsEditor()],section_extended:["extended_section",()=>this._sectionExtendedEditor()],topic_appearance:["topic_appearance",()=>this._topicAppearance()],topic_warnings:["topic_warnings",()=>this._topicWarnings()],topic_sky:["topic_sky",()=>this._topicSky()],topic_local_forecast:["topic_local_forecast",()=>this._topicLocalForecast()],topic_card:["topic_card",()=>this._topicCard()]},a=null!==(t=this._subElementEditor)&&void 0!==t?t:"",s=n[null!==(e=Ue._PAGE_ALIASES[a])&&void 0!==e?e:a];return s?L`
      <div class="header">
        <div class="back-title">
          <!-- Home Assistant's own button, as the arrows of the rows: the MWC elements are leaving its frontend -->
          <ha-icon-button class="back-button" .path=${"M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z"} .label=${(null===(o=null===(i=this.hass)||void 0===i?void 0:i.localize)||void 0===o?void 0:o.call(i,"ui.common.back"))||"Back"}
            @click=${this._goBack}>
          </ha-icon-button>
          <span class="page-title">${this._t(s[0])}</span>
        </div>
      </div>
      ${s[1]()}
    `:L``}static _isPercentSensor(t){var e,i;if(!t.entity_id.startsWith("sensor."))return!1;const o=null!==(e=t.attributes)&&void 0!==e?e:{};return"%"===o.unit_of_measurement&&!["battery","humidity","moisture","power_factor","signal_strength"].includes(String(null!==(i=o.device_class)&&void 0!==i?i:""))}static _namedForSky(t){var e,i;const o=`${t.entity_id} ${String(null!==(i=null===(e=t.attributes)||void 0===e?void 0:e.friendly_name)&&void 0!==i?i:"")}`.replace(/[._]/g," ");return Ue._SKY_NAME.test(o)}_houseHasSkySensors(){var t;const e=null===(t=this.hass)||void 0===t?void 0:t.states;if(this._skyMemo&&this._skyMemo.states===e)return this._skyMemo.any;const i=!!e&&Object.values(e).some(t=>Ue._isPercentSensor(t)&&Ue._namedForSky(t));return this._skyMemo={states:e,any:i},i}_filterFor(t){var e,i;if(Ue._PICKER_RULES[t])return null!==(e=(i=this._pickerFilters)[t])&&void 0!==e?e:i[t]=e=>this._pickerOffers(t,e)}static _sensorFits(t,e){var i,o,n,a,s,r;const l=null!==(i=e.attributes)&&void 0!==i?i:{},_=`${e.entity_id} ${String(null!==(o=l.friendly_name)&&void 0!==o?o:"")}`.replace(/[._]/g," "),c=!t.name||t.name.test(_);if(t.strictName&&!c)return!1;if(null===(n=t.classes)||void 0===n?void 0:n.includes(String(null!==(a=l.device_class)&&void 0!==a?a:"")))return!0;if(t.options&&Array.isArray(l.options)&&l.options.includes(t.options))return!0;const d=String(null!==(s=l.unit_of_measurement)&&void 0!==s?s:"");return(null===(r=t.units)||void 0===r?void 0:r.includes(d))||t.unitMatch&&t.unitMatch.test(d)?c:!(t.classes||t.units||t.unitMatch)&&(!!t.name&&c)}static _weatherFits(t,e){var i,o,n;if(t.hourly)return!(2&~Number(null!==(o=null===(i=e.attributes)||void 0===i?void 0:i.supported_features)&&void 0!==o?o:0));if(!t.weather)return!0;const a=null===(n=e.attributes)||void 0===n?void 0:n[t.weather];return null!=a&&""!==a}_houseHas(t,e){var i;const o=null===(i=this.hass)||void 0===i?void 0:i.states,n=`${t}:${e}`,a=this._houseMemo[n];if(a&&a.states===o)return a.any;const s=Ue._PICKER_RULES[t],r="sensor"===e?Ue._sensorFits:Ue._weatherFits,l=!!o&&Object.values(o).some(t=>t.entity_id.startsWith(`${e}.`)&&r(s,t));return this._houseMemo[n]={states:o,any:l},l}_pickerOffers(t,e){var i;if(!0===(null===(i=this._config)||void 0===i?void 0:i.option_editor_all_entities))return!0;const o=Ue._PICKER_RULES[t];return!o||(e.entity_id.startsWith("weather.")?Ue._weatherFits(o,e)||!!o.hourly&&!this._houseHas(t,"weather"):!e.entity_id.startsWith("sensor.")||(Ue._sensorFits(o,e)||!this._houseHas(t,"sensor")))}_goBack(){this._subElementEditor=void 0}get _show_section_overview(){var t;return!1!==(null===(t=this._config)||void 0===t?void 0:t.show_section_overview)}get _show_section_extended(){var t;return!1!==(null===(t=this._config)||void 0===t?void 0:t.show_section_extended)}get _show_section_slots(){var t;return!1!==(null===(t=this._config)||void 0===t?void 0:t.show_section_slots)}get _show_section_daily_forecast(){var t;return!1!==(null===(t=this._config)||void 0===t?void 0:t.show_section_daily_forecast)}get _show_section_charts(){var t;return!1!==(null===(t=this._config)||void 0===t?void 0:t.show_section_charts)}_sectionRow(t,e,i,o,n,a,s,r,l=!0){return L`
      <div class="section-flex section-row edit-${t.replace(/_/g,"-")}-section${i?"":" off"}">
        <div class="section-label">
          <span class=${i?"pwc-switch active":"pwc-switch"} .value=${e} @click=${this._toggleVisibility}></span>
          <ha-icon class="section-icon" icon=${o}></ha-icon>
          <div class="title-stack">
            <span class="section-title">${this._t(n)}${this._newBadge(t)}</span>
            ${this._hint(t)?L`<span class="row-summary">${this._hint(t)}</span>`:L``}
          </div>
        </div>
        <div>
          ${l?L`
          <ha-icon-button class="down-icon" .value=${t} .path=${"M11,4H13V16L18.5,10.5L19.92,11.92L12,19.84L4.08,11.92L5.5,10.5L11,16V4Z"} .disabled=${r} @click="${this._moveDown}">
          </ha-icon-button>
          <ha-icon-button class="up-icon" .value=${t} .path=${"M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z"} .disabled=${s} @click="${this._moveUp}">
          </ha-icon-button>`:L`<div class="no-icon"></div><div class="no-icon"></div>`}
          <ha-icon-button class="edit-icon" .value=${a} .path=${"M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z"} @click="${this._editSubmenu}">
          </ha-icon-button>
        </div>
      </div>
    `}getConfigBlock(t,e,i){var o,n;switch(t){case"overview":return this._sectionRow(t,"show_section_overview",!1!==this._show_section_overview,"mdi:eye-outline","overview_section","section_overview",e,i);case"warnings":return this._sectionRow(t,"show_section_warnings",!1!==(null===(o=this._config)||void 0===o?void 0:o.show_section_warnings),"mdi:alert-outline","warnings_section","topic_warnings",e,i);case"extended":return this._sectionRow(t,"show_section_extended",!1!==this._show_section_extended,"mdi:text-box-outline","extended_section","section_extended",e,i);case"slots":return this._sectionRow(t,"show_section_slots",!1!==this._show_section_slots,"mdi:view-grid-outline","slots_section","section_slots",e,i);case"daily_forecast":return this._sectionRow(t,"show_section_daily_forecast",!1!==this._show_section_daily_forecast,"mdi:calendar-week","daily_forecast_section","section_daily_forecast",e,i);case"charts":return this._sectionRow(t,"show_section_charts",!1!==this._show_section_charts,"mdi:chart-line","charts_section","section_charts",e,i);case"hourly_forecast":return this._sectionRow(t,"show_section_hourly_forecast",!0===(null===(n=this._config)||void 0===n?void 0:n.show_section_hourly_forecast),"mdi:clock-outline","hourly_heading","section_hourly_forecast",e,i,!1)}return L``}_new(t=1){return L`<span class="badge-new">${1===t?this._t("badge_new"):this._t("badge_new_count").replace("{n}",String(t))}</span>`}_newBadge(t){var e,i;const o=null!==(i=null===(e=Ue._NEW_IN[t])||void 0===e?void 0:e.length)&&void 0!==i?i:0;return o?this._new(o):""}static _whatsNewSeen(){try{return"1"===localStorage.getItem(Ue._WHATS_NEW_KEY)}catch(t){return!1}}_whatsNew(){var t;const e=void 0!==this._whatsNewBefore,i="photoreal"===(null===(t=this._config)||void 0===t?void 0:t.icon_pack)&&"off"!==this._option_effects;return this._whatsNewHidden||i&&!e?L``:L`
      <section class="whats-new" aria-labelledby="pwc-whats-new-title">
        <div class="whats-new-head">
          <span class="topic-tile whats-new-tile"><ha-icon icon="mdi:creation-outline"></ha-icon></span>
          <h3 id="pwc-whats-new-title">${this._t("whats_new_title")}</h3>
        </div>
        <p>${this._t(e?"whats_new_tried":"whats_new_body").replace("{save}",this._saveWord())}</p>
        <div class="whats-new-actions">
          <button class="whats-new-hide" @click=${this._whatsNewHide}>${this._t("whats_new_hide")}</button>
          <button class="whats-new-primary" style=${this._onPrimary()} @click=${e?this._whatsNewUndo:this._whatsNewTry}>${this._t(e?"whats_new_undo":"whats_new_try")}</button>
        </div>
      </section>`}_saveWord(){var t,e;let i;try{i=null===(e=null===(t=this.hass)||void 0===t?void 0:t.localize)||void 0===e?void 0:e.call(t,"ui.common.save")}catch(t){i=void 0}return"string"==typeof i&&""!==i.trim()&&"ui.common.save"!==i?i:this._t("whats_new_save")}_onPrimary(){let t="";try{t=getComputedStyle(this).getPropertyValue("--primary-color")}catch(e){t=""}const e=Le(i=t)?Re("#000000",i)>=Re("#ffffff",i)?"#000000":"#ffffff":null;var i;return e?`color: ${e}`:""}_whatsNewTry(){const t=Object.assign({},this._config);this._whatsNewBefore={icon_pack:t.icon_pack,option_effects:t.option_effects},"photoreal"!==t.icon_pack&&(t.icon_pack="photoreal"),"off"===this._option_effects&&(t.option_effects="subtle"),this._whatsNewApply(t)}_whatsNewUndo(){const t=this._whatsNewBefore;if(!t)return;const e=Object.assign({},this._config);for(const i of["icon_pack","option_effects"])void 0===t[i]?delete e[i]:e[i]=t[i];this._whatsNewBefore=void 0,this._whatsNewApply(e)}_whatsNewHide(){try{localStorage.setItem(Ue._WHATS_NEW_KEY,"1")}catch(t){}this._whatsNewHidden=!0}_whatsNewApply(t){this._config=t,vt(this,"config-changed",{config:this.sortObjectByKeys(this._config)})}_topicRows(){return L`
      <div class="topics-heading">${this._t("topics_heading")}</div>
      <div class="settings-group">
      ${Ue._TOPICS.map(([t,e])=>L`
        <button class="topic-row" .value=${t} data-topic=${t} @click=${this._editSubmenu}>
          <span class="topic-tile"><ha-icon icon=${e}></ha-icon></span>
          <div class="title-stack topic-title">
            <span class="section-title">${this._t(t)}${this._newBadge(t)}</span>
            <span class="row-summary">${this._hint(t)}</span>
          </div>
          <ha-icon class="topic-chevron" icon="mdi:chevron-right"></ha-icon>
        </button>`)}
      </div>
    `}_hint(t){const e=Ue._HINTS[t];return e?this._t(e):""}render(){if(!this.hass||!this._helpers)return L``;if(this._subElementEditor)return this._renderSubElementEditor();const t=[],e=this._section_order||[];t.push(this._whatsNew()),t.push(L`<div class="topics-heading">${this._t("sections_heading")}</div>`);const i=[];return e.forEach((t,o)=>{i.push(this.getConfigBlock(t,0===o,o+1===e.length)),"daily_forecast"===t&&i.push(this.getConfigBlock("hourly_forecast",!1,!1))}),t.push(L`<div class="settings-group">${i}</div>`),t.push(this._topicRows()),t.push(L`
      <ha-expansion-panel class="interactions" outlined .header=${this._t("interactions")}>
        ${this._interactions()}
      </ha-expansion-panel>
    `),L`${t}`}_t(t){var e;return function(t,e){var i,o,n;const a=Jt(t);return null!==(n=null!==(o=null===(i=Gt[a])||void 0===i?void 0:i.editor[e])&&void 0!==o?o:Gt.en.editor[e])&&void 0!==n?n:e}((null===(e=this.hass)||void 0===e?void 0:e.language)||"en",t)}_initialize(){void 0!==this.hass&&void 0!==this._config&&void 0!==this._helpers&&(this._initialized=!0)}async loadCardHelpers(){this._helpers=await window.loadCardHelpers()}_unchanged(t,e){var i;return(null!==(i=this._config[t])&&void 0!==i?i:"")===(null!=e?e:"")||`_${t}`in this&&this[`_${t}`]===e}_valueChangedPicker(t){if(!this._config||!this.hass)return;const e=t.target,i=t.detail.value;this._unchanged(e.configValue,i)||(e.configValue&&(i?this._config=Object.assign(Object.assign({},this._config),{[e.configValue]:i}):(this._config=Object.assign({},this._config),delete this._config[e.configValue])),vt(this,"config-changed",{config:this.sortObjectByKeys(this._config)}))}_valueChangedAction(t,e){const i=e.detail.value;null!=i&&(this._config=Object.assign(Object.assign({},this._config),{[t]:i}),vt(this,"config-changed",{config:this.sortObjectByKeys(this._config)}))}_editSubmenu(t){if(t.currentTarget){const e=t.currentTarget;this._subElementEditor=e.value}}_moveUp(t){if(this._config&&this.hass){if(t.currentTarget){const e=t.currentTarget;if(this._config.section_order){const t=this._config.section_order.findIndex(t=>t===e.value);if(t<=0)return;const i=[...this._config.section_order];[i[t],i[t-1]]=[this._config.section_order[t-1],this._config.section_order[t]],this._config=Object.assign(Object.assign({},this._config),{section_order:i})}}vt(this,"config-changed",{config:this.sortObjectByKeys(this._config)})}}_moveDown(t){if(this._config&&this.hass){if(t.currentTarget){const e=t.currentTarget;if(this._config.section_order){const t=this._config.section_order.findIndex(t=>t===e.value);if(-1===t||t>=this._config.section_order.length-1)return;const i=[...this._config.section_order];[i[t],i[t+1]]=[this._config.section_order[t+1],this._config.section_order[t]],this._config=Object.assign(Object.assign({},this._config),{section_order:i})}}vt(this,"config-changed",{config:this.sortObjectByKeys(this._config)})}}_toggleVisibility(t){const e=t.currentTarget,i=e.value,o=e.classList.contains("active");this._config=Object.assign(Object.assign({},this._config),{[i]:!o}),vt(this,"config-changed",{config:this.sortObjectByKeys(this._config)})}_valueChanged(t){var e;if(!this._config||!this.hass)return;const i=t.target,o=void 0!==(null===(e=t.detail)||void 0===e?void 0:e.value)?t.detail.value:void 0!==i.checked?i.checked:i.value;if(!this._unchanged(i.configValue,o)){if(i.configValue)if(""===o){const t=Object.assign({},this._config);delete t[i.configValue],this._config=t}else this._config=Object.assign(Object.assign({},this._config),{[i.configValue]:o});vt(this,"config-changed",{config:this.sortObjectByKeys(this._config)})}}_valueChangedNumber(t){if(!this._config||!this.hass)return;const e=t.target;this._unchanged(e.configValue,e.value)||(e.configValue&&(""===e.value||null===e.value?(this._config=Object.assign({},this._config),delete this._config[e.configValue]):this._config=Object.assign(Object.assign({},this._config),{[e.configValue]:Number(e.value)})),vt(this,"config-changed",{config:this.sortObjectByKeys(this._config)}))}};Be._SLOT_MENU=["humidity","rainfall","rain_rate","uv_index","pm25","pm10","pressure","wind","wind_gust","wind_kt","visibility","observed_max","observed_min","forecast_max","forecast_min","temp_next","temp_following","temp_maximums","temp_minimums","sun_next","sun_following","moon","cloud_cover","pop","popforecast","possible_today","possible_tomorrow","uv_summary","fire_danger","custom1","custom2","custom3","custom4","empty","remove"],Be._PACKS=[["default",""],["photoreal","Photoreal"],["meteocons-fill","Meteocons Fill"],["meteocons-line","Meteocons Line"],["ha-official","Home Assistant"],["custom",""]],Be._PAGE_ALIASES={option_overview:"section_overview",section_warnings:"topic_warnings",option_slots:"topic_appearance",option_daily_forecast:"section_daily_forecast",option_charts:"section_charts",option_hourly_forecast:"section_hourly_forecast",option_global_options:"topic_card",option_appearance:"topic_appearance"},Be._SKY_NAME=/cloud|overcast|\bsky\b|облач|облак|небе|покритост|bew[oö]lk|wolk|nuage|n[ée]bul|\bnub|nuvol|zachmurz|chmur|obla[cč]|zatažen|хмар|skyd[aæ]k/i,Be._TEMPERATURE_UNITS=["°C","°F","K"],Be._PRESSURE_UNITS=["hPa","mbar","kPa","Pa","bar","cbar","mmHg","inHg","psi"],Be._SPEED_UNITS=["km/h","m/s","mph","kn","ft/s","Beaufort","bft"],Be._LIGHTNING_NAME=/lightning|blitz|strike|thunder|мълни|светкав|гроза|foudre|orage|rayo|fulmin|bliksem|piorun|blesk|blixt|lyn/i,Be._HUMIDITY_NAME=/humid|влаж|feuchte|humedad|umidit|vochtig|wilgot|vlhk|fugt|вологість|vla[zž]n/i,Be._PICKER_RULES=(()=>{const t={classes:["temperature"],units:Ue._TEMPERATURE_UNITS},e={classes:["wind_speed"],units:Ue._SPEED_UNITS};return{entity_temperature:Object.assign(Object.assign({},t),{weather:"temperature"}),entity_apparent_temp:Object.assign(Object.assign({},t),{weather:"apparent_temperature"}),entity_dew_point:Object.assign(Object.assign({},t),{weather:"dew_point"}),entity_forecast_max:Object.assign(Object.assign({},t),{weather:"temperature"}),entity_forecast_min:Object.assign(Object.assign({},t),{weather:"temperature"}),entity_forecast_max_1:Object.assign(Object.assign({},t),{weather:"temperature"}),entity_forecast_min_1:Object.assign(Object.assign({},t),{weather:"temperature"}),entity_observed_max:Object.assign({},t),entity_observed_min:Object.assign({},t),entity_temp_next:Object.assign({},t),entity_temp_following:Object.assign({},t),entity_humidity:{classes:["humidity"],units:["%"],name:Ue._HUMIDITY_NAME,weather:"humidity"},entity_pressure:{classes:["pressure","atmospheric_pressure"],units:Ue._PRESSURE_UNITS,weather:"pressure"},entity_wind_speed:Object.assign(Object.assign({},e),{weather:"wind_speed"}),entity_wind_speed_kt:Object.assign(Object.assign({},e),{weather:"wind_speed"}),entity_wind_gust:Object.assign(Object.assign({},e),{weather:"wind_gust_speed"}),entity_wind_gust_kt:Object.assign({},e),entity_wind_bearing:{classes:["wind_direction"],units:["°"],weather:"wind_bearing"},entity_wind_bearing_6h:{classes:["wind_direction"],units:["°"]},entity_update_time:{classes:["timestamp"]},entity_solar_radiation:{classes:["irradiance"],units:["W/m²","W/m2"]},entity_rain_rate:{classes:["precipitation_intensity"],units:["mm/h","in/h","mm/d","mm/min"]},entity_rainfall:{classes:["precipitation"],units:["mm","in"]},entity_pos:{classes:["precipitation"],units:["mm","in"]},entity_pos_1:{classes:["precipitation"],units:["mm","in"]},entity_possible_tomorrow:{classes:["precipitation"],units:["mm","in"]},entity_uv_index:{unitMatch:/uv/i,weather:"uv_index"},entity_pm25:{classes:["pm25"],units:["μg/m³","µg/m³","ug/m3"]},entity_pm10:{classes:["pm10"],units:["μg/m³","µg/m³","ug/m3"]},entity_visibility:{classes:["distance"],units:["km","mi","m"],weather:"visibility"},entity_moon:{options:"full_moon",name:/moon|луна|lune|mond|luna|maan|księż|měsíc|måne|місяц/i},entity_lightning_distance:{classes:["distance"],units:["km","mi","m"],name:Ue._LIGHTNING_NAME,strictName:!0},entity_lightning_azimuth:{units:["°"],name:Ue._LIGHTNING_NAME,strictName:!0},entity_hourly:{hourly:!0}}})(),Be._NEW_IN={topic_appearance:["icon_pack: photoreal","option_effects","option_effects_area"],topic_warnings:["option_air_warning","option_warning_style"],topic_local_forecast:["forecast_altitude from Home Assistant"],slots:["pm25 and pm10"],charts:["option_chart_height"]},Be._WHATS_NEW_KEY=`pwc-whats-new-${qt.split(".").slice(0,2).join(".")}`,Be._TOPICS=[["topic_appearance","mdi:palette-outline"],["topic_warnings","mdi:alert-outline"],["topic_sky","mdi:weather-partly-cloudy"],["topic_local_forecast","mdi:gauge"],["topic_card","mdi:card-text-outline"]],Be._HINTS={warnings:"hint_warnings",overview:"hint_overview",extended:"hint_extended",slots:"hint_slots",daily_forecast:"hint_daily_forecast",hourly_forecast:"hint_hourly_forecast",charts:"hint_charts",topic_appearance:"hint_topic_appearance",topic_warnings:"hint_topic_warnings",topic_sky:"hint_topic_sky",topic_local_forecast:"hint_topic_local_forecast",topic_card:"hint_topic_card"},Be.styles=r`
    /* the first screen and the pages by topic (2.7) */
    .section-row {
      min-height: 48px;
    }
    .topics-heading, .group-heading {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--secondary-text-color);
      margin: 18px 0 6px;
    }
    .topic-row {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      min-height: 48px;
      padding: 4px 0;
      border: 0;
      border-bottom: 1px solid var(--divider-color);
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .topic-title {
      flex: 1;
    }
    /* A hint on two lines made a row as tall as its text, so its title met the hint of the row above. The air is around the text, not the
       row: a row of one line is as tall as its buttons and stays so; only a row whose text is taller grows by it. */
    .title-stack {
      display: flex;
      flex-direction: column;
      min-width: 0;
      padding: 4px 0;
    }
    /* a hint wraps to a second line rather than lose its end beside the arrows; a third is cut */
    .row-summary {
      font-size: 12px;
      line-height: 1.35;
      color: var(--secondary-text-color);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .topic-chevron {
      color: var(--secondary-text-color);
    }
    /* each topic on a tile of its own colour (2.7): coral, amber, blue, teal and slate, light enough for a white icon on either theme */
    .whats-new {
      border: 1px solid var(--primary-color);
      border-radius: 12px;
      padding: 12px 16px;
      margin-bottom: 12px;
    }
    .whats-new-head { display: flex; align-items: center; gap: 12px; }
    .whats-new h3 { margin: 0; font-size: 1.05em; font-weight: 500; }
    .whats-new p { margin: 10px 0; line-height: 1.5; color: var(--secondary-text-color); }
    .whats-new .whats-new-tile { background: #3a7fd0; }
    .whats-new-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
    .whats-new-actions button {
      min-height: 40px;
      padding: 0 16px;
      border-radius: 8px;
      font: inherit;
      font-weight: 500;
      cursor: pointer;
    }
    .whats-new-hide { background: transparent; border: none; color: var(--secondary-text-color); }
    /* the text is set white or black from the primary colour (_onPrimary); this is for a colour that cannot be read */
    .whats-new-primary { background: var(--primary-color); border: none; color: var(--text-primary-color, #fff); }
    .badge-new {
      display: inline-block;
      margin-inline-start: 8px;
      padding: 1px 8px;
      border-radius: 999px;
      font-size: 0.75em;
      font-weight: 600;
      vertical-align: middle;
      color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 16%, transparent);
    }
    /* round, as the icons of the Settings of Home Assistant; 36 px, as 40 was heavy in a row of 56 */
    .topic-tile {
      flex: none;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      --mdc-icon-size: 20px;
      background: #67758a;
    }
    .topic-row[data-topic="topic_appearance"] .topic-tile { background: #d9694f; }
    .topic-row[data-topic="topic_warnings"] .topic-tile { background: #bd8110; }
    .topic-row[data-topic="topic_sky"] .topic-tile { background: #3a7fd0; }
    .topic-row[data-topic="topic_local_forecast"] .topic-tile { background: #1b8f84; }
    .topic-row[data-topic="topic_card"] .topic-tile { background: #67758a; }
    /* a section that is off: dimmed, its switch and its pencil as they are */
    .section-row.off .section-icon,
    .section-row.off .title-stack,
    .section-row.off .down-icon,
    .section-row.off .up-icon {
      opacity: 0.45;
    }
    /* choices made by pressing a picture */
    .picker {
      display: grid;
      gap: 10px;
      margin: 6px 0 14px;
    }
    .picker-packs { grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); }
    .picker-effects { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .picker-warnings { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .pick {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      min-height: 44px;
      padding: 9px 6px 8px;
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
      font: 500 12.5px var(--paper-font-body1_-_font-family, inherit);
      cursor: pointer;
    }
    .pick.chosen {
      border: 2px solid var(--primary-color);
      padding: 8px 5px 7px;
    }
    .pick.chosen::after {
      content: '';
      position: absolute;
      top: 6px;
      right: 6px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--primary-color);
    }
    .pick img { width: 54px; height: 54px; object-fit: contain; }
    .pick ha-icon { --mdc-icon-size: 34px; height: 54px; display: flex; align-items: center; color: var(--secondary-text-color); }
    .pick svg { width: 100%; height: auto; display: block; border-radius: 8px; }
    .pick > span:last-child { text-align: center; }
    .pick .ws { align-self: stretch; display: flex; align-items: center; gap: 6px; font-size: 11.5px; padding: 6px 8px; }
    .pick .ws svg { width: 14px; height: 14px; border-radius: 0; flex: none; }
    .pick .soft-bar { border-radius: 10px; background: rgba(255, 152, 0, 0.16); color: #ffb74d; }
    .pick .soft-pill { align-self: flex-start; border-radius: 999px; padding: 3px 9px; background: rgba(255, 193, 7, 0.14); color: #ffd54f; }
    .pick .classic-bar { border-left: 4px solid; color: var(--primary-text-color); }
    .pick .classic-bar.orange { border-color: #ff9800; background: rgba(255, 152, 0, 0.24); }
    .pick .classic-bar.yellow { border-color: #ffc107; background: rgba(255, 193, 7, 0.16); }
    .segmented {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      margin: 6px 0 10px;
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      overflow: hidden;
    }
    .seg {
      min-height: 44px;
      border: 0;
      background: none;
      color: var(--primary-text-color);
      font: 500 14px var(--paper-font-body1_-_font-family, inherit);
      cursor: pointer;
    }
    .seg + .seg { border-left: 1px solid var(--divider-color); }
    /* a value offered to be taken with one press: the height of Home Assistant beside an empty station altitude */
    .offer {
      margin-top: 6px;
      min-height: 36px;
      padding: 6px 14px;
      border: 1px solid var(--primary-color);
      border-radius: 18px;
      background: none;
      color: var(--primary-color);
      font: 500 13px var(--paper-font-body1_-_font-family, inherit);
      cursor: pointer;
    }
    .seg.chosen { background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.22); color: var(--primary-color); }
    .page-title {
      font-size: 18px;
      font-weight: 500;
      margin-left: 4px;
    }
    /* under the two frames of the first screen: the same room above it and the same corners */
    .interactions {
      display: block;
      margin-top: 24px;
      border-radius: var(--ha-card-border-radius, 12px);
    }
    .toggle-row.disabled {
      opacity: 0.55;
      cursor: default;
    }

    ha-input,
    ha-entity-picker,
    ha-icon-picker,
    ha-selector {
      display: block;
      width: 100%;
      box-sizing: border-box;
    }
    .help-text {
      font-size: 12px;
      overflow-wrap: anywhere;
      line-height: 1.3;
      color: var(--secondary-text-color);
      margin: 2px 0 6px;
    }
    :host {
      display: block;
    }
    .ha-select-compat {
      display: block;
      width: 100%;
      max-width: 100%;
      box-sizing: border-box;
      padding: 8px;
      font-size: 13px;
      font-family: inherit;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 4px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      cursor: pointer;
      box-sizing: border-box;
    }
    .ha-select-compat:focus {
      outline: none;
      border-color: var(--primary-color, #03a9f4);
    }
    label.mdc-label {
      display: block;
      font-size: 12px;
      color: var(--secondary-text-color, #727272);
      margin-top: 8px;
      margin-bottom: 2px;
    }
    ha-input {
      display: block;
    }
    /* Three 48px buttons plus a spacer is 192px, which leaves nothing for a
       translated section name on a phone. */
    .section-flex .edit-icon,
    .section-flex .up-icon,
    .section-flex .down-icon,
    .section-flex .option-icon,
    .option-icon {
      --mdc-icon-button-size: 36px;
      --mdc-icon-size: 20px;
      flex: 0 0 auto;
    }
    .no-icon {
      display: inline-flex;
      width: 36px;
      flex: 0 0 auto;
    }
    /* .option {
      cursor: pointer;
    } */
    /* .row {
      display: flex;
      margin-bottom: -14px;
      pointer-events: none;
    } */
    /* .title {
      padding-left: 16px;
      margin-top: -6px;
      pointer-events: none;
    } */
    /* .secondary {
      padding-left: 40px;
      color: var(--secondary-text-color);
      pointer-events: none;
    } */
    /* .values {
      padding-left: 16px;
      background: var(--secondary-background-color);
    } */
    /* Each row also carries an .edit-<name>-section class with no rule of its
       own: intentional, as a stable hook for anyone styling the editor. */
    .section-flex {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    /* The buttons are fixed furniture; only the label may give way. Without this
       a long translated name pushes the submenu button onto its own line. */
    .section-flex > div:last-child {
      display: flex;
      align-items: center;
      flex: 0 0 auto;
      white-space: nowrap;
    }
    .section-label {
      display: flex;
      align-items: center;
      gap: 6px;
      flex: 1 1 auto;
      min-width: 0;
    }
    .visibility-spacer {
      width: 32px;
      flex-shrink: 0;
    }
    .section-title {
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-text-color);
      margin-left: 2px;
      /* The label is the only part of the row allowed to give way; without this
         a two-word name wraps and pushes the buttons out of alignment with
         every other row. */
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    /* Global Options is not a section row but sits in the same list, so it must
       match: same icon size, same button size, same right-hand alignment. */
    /* The sub-editor's back button: styled here for the first time — it had a
       class but no rule, so it sat flush against the fields below. */
    .header {
      display: flex;
      align-items: center;
      margin-bottom: 4px;
    }
    .back-title {
      display: flex;
      align-items: center;
      font-size: 18px;
    }
    /* The arrow looks as it did (22 px, at the left edge, the title beside it) while the button keeps a 36 px target: the extra size is
       taken back with negative margins. Both the Material variables and Home Assistant's own, since its button reads the latter now. */
    .back-title .back-button {
      --ha-icon-button-size: 36px;
      --mdc-icon-button-size: 36px;
      --mdc-icon-size: 22px;
      --ha-icon-size: 22px;
      margin: -7px;
    }
    .global-options-flex {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
    }
    .global-options-flex .settings-icon {
      --mdc-icon-size: 20px;
    }
    .section-icon {
      /* ha-icon reads --mdc-icon-size today; keep the Material token until
         Home Assistant settles on a replacement in its Web Awesome migration */
      --mdc-icon-size: 20px;
      color: var(--secondary-text-color);
      opacity: 0.9;
      flex-shrink: 0;
      margin-right: 2px;
    }
    .toggle-row {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 28px;
    }
    .pwc-switch {
      position: relative;
      display: inline-block;
      width: 30px;
      height: 16px;
      border-radius: 8px;
      background: var(--disabled-color, #9e9e9e);
      cursor: pointer;
      transition: background 0.2s ease;
      flex-shrink: 0;
    }
    .pwc-switch::after {
      content: '';
      position: absolute;
      top: 2px;
      left: 2px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #fff;
      transition: transform 0.2s ease;
      box-shadow: 0 1px 2px rgba(0,0,0,0.3);
    }
    .pwc-switch.active {
      background: var(--success-color, #4caf50);
    }
    .pwc-switch.active::after {
      transform: translateX(14px);
    }
    .toggle-label {
      font-size: 13px;
      color: var(--primary-text-color);
    }
    /* A real two-column grid rather than a bare flex row: equal halves that
       cannot overflow, and rows whose height is set by the taller column, so a
       field with a hint underneath no longer drags its neighbour out of line. */
    /* Each row is its own grid, so a tall left-hand cell in one row does not
       push the next row's right-hand cell out of line — but the columns of
       adjacent rows must still agree, hence the shared fraction and gap. Rows
       are also given a consistent bottom margin so a control with a hint under
       it does not appear to belong to the row below. */
    .side-by-side {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4px 8px;
      align-items: start;
      margin-bottom: 8px;
    }
    .side-by-side:last-child {
      margin-bottom: 0;
    }
    /* The hint belongs to the control above it, not to whatever follows */
    .side-by-side > div > .help-text {
      margin-bottom: 0;
    }
    .side-by-side > * {
      min-width: 0;
    }
    /* Anything the editor puts in a full-width row of its own */
    .side-by-side > .full-width {
      grid-column: 1 / -1;
    }
    .icon-side-by-side {
      display: flex;
    }
    .icon-condition {
      flex-grow: 1;
    }
    .no-switch {
      padding-left: 48px;
    }
    .condition_icon {
      position: relative;
    }
    .condition_icon .condition_icon_big {
      visibility: hidden;
      width: 96px;
      background-color: var(--card-background-color);
      border-radius: 6px;
      border-style: solid;
      border-width: 2px;
      /* Position the tooltip */
      position: absolute;
      z-index: 1;
      bottom: -50%;
      left: 60%;
      -webkit-transform: translateX(0%); /* Safari iOS */
      transform: translateX(-40%);
    }
    .condition_icon .condition_icon_big:after {
        content: "";
        position: absolute;
        top: 100%;
        left: 50%;
      }
    .condition_icon:hover .condition_icon_big {
      visibility: visible
    }
    /* The first screen as the Settings of Home Assistant draw a list (2.7): each group in one frame like a card, a thin line between its
       rows, a round icon in colour. The type keeps the sizes of beta.16 (a title of 14 px over a hint of 12 px), with a little more air
       around it than the 48 px of then, for the frame and the lines. Our own rules with the theme's variables, no element of HA's. */
    .topics-heading {
      font-size: 14px;
      font-weight: 500;
      letter-spacing: normal;
      text-transform: none;
      margin: 24px 0 8px;
      /* level with the start of the rows in the frame under it */
      padding-inline-start: 16px;
    }
    .settings-group {
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
      border-radius: var(--ha-card-border-radius, 12px);
      overflow: hidden;
    }
    .settings-group > .section-row,
    .settings-group > .topic-row {
      box-sizing: border-box;
      min-height: 56px;
      /* logical sides: in Hebrew the row starts on the right */
      padding-block: 4px;
      padding-inline: 16px 8px;
    }
    .settings-group > * + * {
      border-top: 1px solid var(--divider-color, #e0e0e0);
    }
    .settings-group .section-title {
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      margin-inline-start: 0;
    }
    .settings-group .row-summary {
      font-size: 12px;
      line-height: 16px;
    }
    .settings-group > .topic-row {
      gap: 16px;
      border-bottom: 0;
    }
    .settings-group > .topic-row:hover {
      background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
    }
    .settings-group > .topic-row:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
  `,t([dt({attribute:!1})],Be.prototype,"hass",void 0),t([ut()],Be.prototype,"_config",void 0),t([ut()],Be.prototype,"_helpers",void 0),t([ut()],Be.prototype,"_subElementEditor",void 0),t([ut()],Be.prototype,"_whatsNewBefore",void 0),t([ut()],Be.prototype,"_whatsNewHidden",void 0),Be=Ue=t([_t("platinum-weather-card-plus-charts-editor")],Be);var He=Object.freeze({__proto__:null,get WeatherCardEditor(){return Be}});export{Oe as PlatinumWeatherCard,Ve as forecastNumber};
