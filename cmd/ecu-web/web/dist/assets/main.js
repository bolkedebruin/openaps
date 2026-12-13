var Ze=globalThis,Ye=Ze.ShadowRoot&&(Ze.ShadyCSS===void 0||Ze.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Qe=Symbol(),Ct=new WeakMap;class et{constructor(e,t,r){if(this._$cssResult$=!0,r!==Qe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this._strings=t}get styleSheet(){let e=this._styleSheet,t=this._strings;if(Ye&&e===void 0){let r=t!==void 0&&t.length===1;if(r)e=Ct.get(t);if(e===void 0){if((this._styleSheet=e=new CSSStyleSheet).replaceSync(this.cssText),r)Ct.set(t,e)}}return e}toString(){return this.cssText}}var Mn=(e)=>{if(e._$cssResult$===!0)return e.cssText;else if(typeof e==="number")return e;else throw Error(`Value passed to 'css' function must be a 'css' function result: ${e}. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)},Zn=(e)=>new et(typeof e==="string"?e:String(e),void 0,Qe),y=(e,...t)=>{let r=e.length===1?e[0]:t.reduce((n,i,s)=>n+Mn(i)+e[s+1],e[0]);return new et(r,e,Qe)},It=(e,t)=>{if(Ye)e.adoptedStyleSheets=t.map((r)=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(let r of t){let n=document.createElement("style"),i=Ze.litNonce;if(i!==void 0)n.setAttribute("nonce",i);n.textContent=r.cssText,e.appendChild(n)}},An=(e)=>{let t="";for(let r of e.cssRules)t+=r.cssText;return Zn(t)},tt=Ye?(e)=>e:(e)=>e instanceof CSSStyleSheet?An(e):e;var{is:Dn,defineProperty:Rn,getOwnPropertyDescriptor:Tt,getOwnPropertyNames:On,getOwnPropertySymbols:Nn,getPrototypeOf:Mt}=Object,Ln=!1,R=globalThis;if(Ln)R.customElements??=customElements;var O=!0,F,Zt=R.trustedTypes,Un=Zt?Zt.emptyScript:"",Dt=O?R.reactiveElementPolyfillSupportDevMode:R.reactiveElementPolyfillSupport;if(O)R.litIssuedWarnings??=new Set,F=(e,t)=>{if(t+=` See https://lit.dev/msg/${e} for more information.`,!R.litIssuedWarnings.has(t)&&!R.litIssuedWarnings.has(e))console.warn(t),R.litIssuedWarnings.add(t)},queueMicrotask(()=>{if(F("dev-mode","Lit is in dev mode. Not recommended for production!"),R.ShadyDOM?.inUse&&Dt===void 0)F("polyfill-support-missing","Shadow DOM is being polyfilled via `ShadyDOM` but the `polyfill-support` module has not been loaded.")});var Fn=O?(e)=>{if(!R.emitLitDebugLogEvents)return;R.dispatchEvent(new CustomEvent("lit-debug",{detail:e}))}:void 0,oe=(e,t)=>e,rt={toAttribute(e,t){switch(t){case Boolean:e=e?Un:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e);break}return e},fromAttribute(e,t){let r=e;switch(t){case Boolean:r=e!==null;break;case Number:r=e===null?null:Number(e);break;case Object:case Array:try{r=JSON.parse(e)}catch(n){r=null}break}return r}},Rt=(e,t)=>!Dn(e,t),At={attribute:!0,type:String,converter:rt,reflect:!1,useDefault:!1,hasChanged:Rt};Symbol.metadata??=Symbol("metadata");R.litPropertyMetadata??=new WeakMap;class N extends HTMLElement{static addInitializer(e){this.__prepare(),(this._initializers??=[]).push(e)}static get observedAttributes(){return this.finalize(),this.__attributeToPropertyMap&&[...this.__attributeToPropertyMap.keys()]}static createProperty(e,t=At){if(t.state)t.attribute=!1;if(this.__prepare(),this.prototype.hasOwnProperty(e))t=Object.create(t),t.wrapped=!0;if(this.elementProperties.set(e,t),!t.noAccessor){let r=O?Symbol.for(`${String(e)} (@property() cache)`):Symbol(),n=this.getPropertyDescriptor(e,r,t);if(n!==void 0)Rn(this.prototype,e,n)}}static getPropertyDescriptor(e,t,r){let{get:n,set:i}=Tt(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};if(O&&n==null){if("value"in(Tt(this.prototype,e)??{}))throw Error(`Field ${JSON.stringify(String(e))} on ${this.name} was declared as a reactive property but it's actually declared as a value on the prototype. Usually this is due to using @property or @state on a method.`);F("reactive-property-without-getter",`Field ${JSON.stringify(String(e))} on ${this.name} was declared as a reactive property but it does not have a getter. This will be an error in a future version of Lit.`)}return{get:n,set(s){let a=n?.call(this);i?.call(this,s),this.requestUpdate(e,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??At}static __prepare(){if(this.hasOwnProperty(oe("elementProperties",this)))return;let e=Mt(this);if(e.finalize(),e._initializers!==void 0)this._initializers=[...e._initializers];this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(oe("finalized",this)))return;if(this.finalized=!0,this.__prepare(),this.hasOwnProperty(oe("properties",this))){let t=this.properties,r=[...On(t),...Nn(t)];for(let n of r)this.createProperty(n,t[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[r,n]of t)this.elementProperties.set(r,n)}this.__attributeToPropertyMap=new Map;for(let[t,r]of this.elementProperties){let n=this.__attributeNameForProperty(t,r);if(n!==void 0)this.__attributeToPropertyMap.set(n,t)}if(this.elementStyles=this.finalizeStyles(this.styles),O){if(this.hasOwnProperty("createProperty"))F("no-override-create-property","Overriding ReactiveElement.createProperty() is deprecated. The override will not be called with standard decorators");if(this.hasOwnProperty("getPropertyDescriptor"))F("no-override-get-property-descriptor","Overriding ReactiveElement.getPropertyDescriptor() is deprecated. The override will not be called with standard decorators")}}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let n of r)t.unshift(tt(n))}else if(e!==void 0)t.push(tt(e));return t}static __attributeNameForProperty(e,t){let r=t.attribute;return r===!1?void 0:typeof r==="string"?r:typeof e==="string"?e.toLowerCase():void 0}constructor(){super();this.__instanceProperties=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.__reflectingProperty=null,this.__initialize()}__initialize(){this.__updatePromise=new Promise((e)=>this.enableUpdating=e),this._$changedProperties=new Map,this.__saveInstanceProperties(),this.requestUpdate(),this.constructor._initializers?.forEach((e)=>e(this))}addController(e){if((this.__controllers??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected)e.hostConnected?.()}removeController(e){this.__controllers?.delete(e)}__saveInstanceProperties(){let e=new Map,t=this.constructor.elementProperties;for(let r of t.keys())if(this.hasOwnProperty(r))e.set(r,this[r]),delete this[r];if(e.size>0)this.__instanceProperties=e}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return It(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this.__controllers?.forEach((e)=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this.__controllers?.forEach((e)=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$attributeToProperty(e,r)}__propertyToAttribute(e,t){let n=this.constructor.elementProperties.get(e),i=this.constructor.__attributeNameForProperty(e,n);if(i!==void 0&&n.reflect===!0){let a=(n.converter?.toAttribute!==void 0?n.converter:rt).toAttribute(t,n.type);if(O&&this.constructor.enabledWarnings.includes("migration")&&a===void 0)F("undefined-attribute-value",`The attribute value for the ${e} property is undefined on element ${this.localName}. The attribute will be removed, but in the previous version of \`ReactiveElement\`, the attribute would not have changed.`);if(this.__reflectingProperty=e,a==null)this.removeAttribute(i);else this.setAttribute(i,a);this.__reflectingProperty=null}}_$attributeToProperty(e,t){let r=this.constructor,n=r.__attributeToPropertyMap.get(e);if(n!==void 0&&this.__reflectingProperty!==n){let i=r.getPropertyOptions(n),s=typeof i.converter==="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:rt;this.__reflectingProperty=n;let a=s.fromAttribute(t,i.type);this[n]=a??this.__defaultValues?.get(n)??a,this.__reflectingProperty=null}}requestUpdate(e,t,r,n=!1,i){if(e!==void 0){if(O&&e instanceof Event)F("","The requestUpdate() method was called with an Event as the property name. This is probably a mistake caused by binding this.requestUpdate as an event listener. Instead bind a function that will call it with no arguments: () => this.requestUpdate()");let s=this.constructor;if(n===!1)i=this[e];if(r??=s.getPropertyOptions(e),(r.hasChanged??Rt)(i,t)||r.useDefault&&r.reflect&&i===this.__defaultValues?.get(e)&&!this.hasAttribute(s.__attributeNameForProperty(e,r)))this._$changeProperty(e,t,r);else return}if(this.isUpdatePending===!1)this.__updatePromise=this.__enqueueUpdate()}_$changeProperty(e,t,{useDefault:r,reflect:n,wrapped:i},s){if(r&&!(this.__defaultValues??=new Map).has(e)){if(this.__defaultValues.set(e,s??t??this[e]),i!==!0||s!==void 0)return}if(!this._$changedProperties.has(e)){if(!this.hasUpdated&&!r)t=void 0;this._$changedProperties.set(e,t)}if(n===!0&&this.__reflectingProperty!==e)(this.__reflectingProperties??=new Set).add(e)}async __enqueueUpdate(){this.isUpdatePending=!0;try{await this.__updatePromise}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();if(e!=null)await e;return!this.isUpdatePending}scheduleUpdate(){let e=this.performUpdate();if(O&&this.constructor.enabledWarnings.includes("async-perform-update")&&typeof e?.then==="function")F("async-perform-update",`Element ${this.localName} returned a Promise from performUpdate(). This behavior is deprecated and will be removed in a future version of ReactiveElement.`);return e}performUpdate(){if(!this.isUpdatePending)return;if(Fn?.({kind:"update"}),!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),O){let i=[...this.constructor.elementProperties.keys()].filter((s)=>this.hasOwnProperty(s)&&(s in Mt(this)));if(i.length)throw Error(`The following properties on element ${this.localName} will not trigger updates as expected because they are set using class fields: ${i.join(", ")}. Native class fields and some compiled output will overwrite accessors used for detecting changes. See https://lit.dev/msg/class-field-shadowing for more information.`)}if(this.__instanceProperties){for(let[n,i]of this.__instanceProperties)this[n]=i;this.__instanceProperties=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[n,i]of r){let{wrapped:s}=i,a=this[n];if(s===!0&&!this._$changedProperties.has(n)&&a!==void 0)this._$changeProperty(n,void 0,i,a)}}let e=!1,t=this._$changedProperties;try{if(e=this.shouldUpdate(t),e)this.willUpdate(t),this.__controllers?.forEach((r)=>r.hostUpdate?.()),this.update(t);else this.__markUpdated()}catch(r){throw e=!1,this.__markUpdated(),r}if(e)this._$didUpdate(t)}willUpdate(e){}_$didUpdate(e){if(this.__controllers?.forEach((t)=>t.hostUpdated?.()),!this.hasUpdated)this.hasUpdated=!0,this.firstUpdated(e);if(this.updated(e),O&&this.isUpdatePending&&this.constructor.enabledWarnings.includes("change-in-update"))F("change-in-update",`Element ${this.localName} scheduled an update (generally because a property was set) after an update completed, causing a new update to be scheduled. This is inefficient and should be avoided unless the next update can only be scheduled as a side effect of the previous update.`)}__markUpdated(){this._$changedProperties=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.__updatePromise}shouldUpdate(e){return!0}update(e){this.__reflectingProperties&&=this.__reflectingProperties.forEach((t)=>this.__propertyToAttribute(t,this[t])),this.__markUpdated()}updated(e){}firstUpdated(e){}}N.elementStyles=[];N.shadowRootOptions={mode:"open"};N[oe("elementProperties",N)]=new Map;N[oe("finalized",N)]=new Map;Dt?.({ReactiveElement:N});if(O){N.enabledWarnings=["change-in-update","async-perform-update"];let e=function(t){if(!t.hasOwnProperty(oe("enabledWarnings",t)))t.enabledWarnings=t.enabledWarnings.slice()};N.enableWarning=function(t){if(e(this),!this.enabledWarnings.includes(t))this.enabledWarnings.push(t)},N.disableWarning=function(t){e(this);let r=this.enabledWarnings.indexOf(t);if(r>=0)this.enabledWarnings.splice(r,1)}}(R.reactiveElementVersions??=[]).push("2.1.2");if(O&&R.reactiveElementVersions.length>1)queueMicrotask(()=>{F("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.")});var L=globalThis,S=(e)=>{if(!L.emitLitDebugLogEvents)return;L.dispatchEvent(new CustomEvent("lit-debug",{detail:e}))},Bn=0,xe;L.litIssuedWarnings??=new Set,xe=(e,t)=>{if(t+=e?` See https://lit.dev/msg/${e} for more information.`:"",!L.litIssuedWarnings.has(t)&&!L.litIssuedWarnings.has(e))console.warn(t),L.litIssuedWarnings.add(t)},queueMicrotask(()=>{xe("dev-mode","Lit is in dev mode. Not recommended for production!")});var B=L.ShadyDOM?.inUse&&L.ShadyDOM?.noPatch===!0?L.ShadyDOM.wrap:(e)=>e,Ae=L.trustedTypes,Ot=Ae?Ae.createPolicy("lit-html",{createHTML:(e)=>e}):void 0,jn=(e)=>e,Ne=(e,t,r)=>jn,Vn=(e)=>{if(re!==Ne)throw Error("Attempted to overwrite existing lit-html security policy. setSanitizeDOMValueFactory should be called at most once.");re=e},Hn=()=>{re=Ne},at=(e,t,r)=>re(e,t,r),Vt="$lit$",W=`lit$${Math.random().toFixed(9).slice(2)}$`,Ht="?"+W,Wn=`<${Ht}>`,ee=document,ye=()=>ee.createComment(""),$e=(e)=>e===null||typeof e!="object"&&typeof e!="function",ct=Array.isArray,qn=(e)=>ct(e)||typeof e?.[Symbol.iterator]==="function",nt=`[ 	
\f\r]`,Gn=`[^ 	
\f\r"'\`<>=]`,Kn=`[^\\s"'>=/]`,ve=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Nt=1,it=2,Xn=3,Lt=/-->/g,Ut=/>/g,Y=new RegExp(`>|${nt}(?:(${Kn}+)(${nt}*=${nt}*(?:${Gn}|("|')|))|$)`,"g"),Jn=0,Ft=1,Yn=2,Bt=3,ot=/'/g,st=/"/g,Wt=/^(?:script|style|textarea|title)$/i,Qn=1,De=2,Re=3,lt=1,Oe=2,ei=3,ti=4,ri=5,ut=6,ni=7,dt=(e)=>(t,...r)=>{if(t.some((n)=>n===void 0))console.warn(`Some template strings are undefined.
This is probably caused by illegal octal escape sequences.`);if(r.some((n)=>n?._$litStatic$))xe("",`Static values 'literal' or 'unsafeStatic' cannot be used as values to non-static templates.
Please use the static 'html' tag function. See https://lit.dev/docs/templates/expressions/#static-expressions`);return{["_$litType$"]:e,strings:t,values:r}},o=dt(Qn),I=dt(De),eo=dt(Re),te=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),jt=new WeakMap,Q=ee.createTreeWalker(ee,129),re=Ne;function qt(e,t){if(!ct(e)||!e.hasOwnProperty("raw")){let r="invalid template strings array";throw r=`
          Internal Error: expected template strings to be an array
          with a 'raw' field. Faking a template strings array by
          calling html or svg like an ordinary function is effectively
          the same as calling unsafeHtml and can lead to major security
          issues, e.g. opening your code up to XSS attacks.
          If you're using the html or svg tagged template functions normally
          and still seeing this error, please file a bug at
          https://github.com/lit/lit/issues/new?template=bug_report.md
          and include information about your build tooling, if any.
        `.trim().replace(/\n */g,`
`),Error(r)}return Ot!==void 0?Ot.createHTML(t):t}var ii=(e,t)=>{let r=e.length-1,n=[],i=t===De?"<svg>":t===Re?"<math>":"",s,a=ve;for(let u=0;u<r;u++){let d=e[u],p=-1,h,m=0,f;while(m<d.length){if(a.lastIndex=m,f=a.exec(d),f===null)break;if(m=a.lastIndex,a===ve){if(f[Nt]==="!--")a=Lt;else if(f[Nt]!==void 0)a=Ut;else if(f[it]!==void 0){if(Wt.test(f[it]))s=new RegExp(`</${f[it]}`,"g");a=Y}else if(f[Xn]!==void 0)throw Error("Bindings in tag names are not supported. Please use static templates instead. See https://lit.dev/docs/templates/expressions/#static-expressions")}else if(a===Y)if(f[Jn]===">")a=s??ve,p=-1;else if(f[Ft]===void 0)p=-2;else p=a.lastIndex-f[Yn].length,h=f[Ft],a=f[Bt]===void 0?Y:f[Bt]==='"'?st:ot;else if(a===st||a===ot)a=Y;else if(a===Lt||a===Ut)a=ve;else a=Y,s=void 0}console.assert(p===-1||a===Y||a===ot||a===st,"unexpected parse state B");let _=a===Y&&e[u+1].startsWith("/>")?" ":"";i+=a===ve?d+Wn:p>=0?(n.push(h),d.slice(0,p)+Vt+d.slice(p))+W+_:d+W+(p===-2?u:_)}let l=i+(e[r]||"<?>")+(t===De?"</svg>":t===Re?"</math>":"");return[qt(e,l),n]};class _e{constructor({strings:e,["_$litType$"]:t},r){this.parts=[];let n,i=0,s=0,a=e.length-1,l=this.parts,[u,d]=ii(e,t);if(this.el=_e.createElement(u,r),Q.currentNode=this.el.content,t===De||t===Re){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}while((n=Q.nextNode())!==null&&l.length<a){if(n.nodeType===1){{let p=n.localName;if(/^(?:textarea|template)$/i.test(p)&&n.innerHTML.includes(W)){let h=`Expressions are not supported inside \`${p}\` elements. See https://lit.dev/msg/expression-in-${p} for more information.`;if(p==="template")throw Error(h);else xe("",h)}}if(n.hasAttributes()){for(let p of n.getAttributeNames())if(p.endsWith(Vt)){let h=d[s++],f=n.getAttribute(p).split(W),_=/([.?@])?(.*)/.exec(h);l.push({type:lt,index:i,name:_[2],strings:f,ctor:_[1]==="."?Kt:_[1]==="?"?Xt:_[1]==="@"?Jt:ke}),n.removeAttribute(p)}else if(p.startsWith(W))l.push({type:ut,index:i}),n.removeAttribute(p)}if(Wt.test(n.tagName)){let p=n.textContent.split(W),h=p.length-1;if(h>0){n.textContent=Ae?Ae.emptyScript:"";for(let m=0;m<h;m++)n.append(p[m],ye()),Q.nextNode(),l.push({type:Oe,index:++i});n.append(p[h],ye())}}}else if(n.nodeType===8)if(n.data===Ht)l.push({type:Oe,index:i});else{let h=-1;while((h=n.data.indexOf(W,h+1))!==-1)l.push({type:ni,index:i}),h+=W.length-1}i++}if(d.length!==s)throw Error('Detected duplicate attribute bindings. This occurs if your template has duplicate attributes on an element tag. For example "<input ?disabled=${true} ?disabled=${false}>" contains a duplicate "disabled" attribute. The error was detected in the following template: \n`'+e.join("${...}")+"`");S&&S({kind:"template prep",template:this,clonableTemplate:this.el,parts:this.parts,strings:e})}static createElement(e,t){let r=ee.createElement("template");return r.innerHTML=e,r}}function se(e,t,r=e,n){if(t===te)return t;let i=n!==void 0?r.__directives?.[n]:r.__directive,s=$e(t)?void 0:t._$litDirective$;if(i?.constructor!==s){if(i?._$notifyDirectiveConnectionChanged?.(!1),s===void 0)i=void 0;else i=new s(e),i._$initialize(e,r,n);if(n!==void 0)(r.__directives??=[])[n]=i;else r.__directive=i}if(i!==void 0)t=se(e,i._$resolve(e,t.values),i,n);return t}class Gt{constructor(e,t){this._$parts=[],this._$disconnectableChildren=void 0,this._$template=e,this._$parent=t}get parentNode(){return this._$parent.parentNode}get _$isConnected(){return this._$parent._$isConnected}_clone(e){let{el:{content:t},parts:r}=this._$template,n=(e?.creationScope??ee).importNode(t,!0);Q.currentNode=n;let i=Q.nextNode(),s=0,a=0,l=r[0];while(l!==void 0){if(s===l.index){let u;if(l.type===Oe)u=new we(i,i.nextSibling,this,e);else if(l.type===lt)u=new l.ctor(i,l.name,l.strings,this,e);else if(l.type===ut)u=new Yt(i,this,e);this._$parts.push(u),l=r[++a]}if(s!==l?.index)i=Q.nextNode(),s++}return Q.currentNode=ee,n}_update(e){let t=0;for(let r of this._$parts){if(r!==void 0)if(S&&S({kind:"set part",part:r,value:e[t],valueIndex:t,values:e,templateInstance:this}),r.strings!==void 0)r._$setValue(e,r,t),t+=r.strings.length-2;else r._$setValue(e[t]);t++}}}class we{get _$isConnected(){return this._$parent?._$isConnected??this.__isConnected}constructor(e,t,r,n){this.type=Oe,this._$committedValue=c,this._$disconnectableChildren=void 0,this._$startNode=e,this._$endNode=t,this._$parent=r,this.options=n,this.__isConnected=n?.isConnected??!0,this._textSanitizer=void 0}get parentNode(){let e=B(this._$startNode).parentNode,t=this._$parent;if(t!==void 0&&e?.nodeType===11)e=t.parentNode;return e}get startNode(){return this._$startNode}get endNode(){return this._$endNode}_$setValue(e,t=this){if(this.parentNode===null)throw Error("This `ChildPart` has no `parentNode` and therefore cannot accept a value. This likely means the element containing the part was manipulated in an unsupported way outside of Lit's control such that the part's marker nodes were ejected from DOM. For example, setting the element's `innerHTML` or `textContent` can do this.");if(e=se(this,e,t),$e(e)){if(e===c||e==null||e===""){if(this._$committedValue!==c)S&&S({kind:"commit nothing to child",start:this._$startNode,end:this._$endNode,parent:this._$parent,options:this.options}),this._$clear();this._$committedValue=c}else if(e!==this._$committedValue&&e!==te)this._commitText(e)}else if(e._$litType$!==void 0)this._commitTemplateResult(e);else if(e.nodeType!==void 0){if(this.options?.host===e){this._commitText("[probable mistake: rendered a template's host in itself (commonly caused by writing ${this} in a template]"),console.warn("Attempted to render the template host",e,"inside itself. This is almost always a mistake, and in dev mode ","we render some warning text. In production however, we'll ","render it, which will usually result in an error, and sometimes ","in the element disappearing from the DOM.");return}this._commitNode(e)}else if(qn(e))this._commitIterable(e);else this._commitText(e)}_insert(e){return B(B(this._$startNode).parentNode).insertBefore(e,this._$endNode)}_commitNode(e){if(this._$committedValue!==e){if(this._$clear(),re!==Ne){let t=this._$startNode.parentNode?.nodeName;if(t==="STYLE"||t==="SCRIPT"){let r="Forbidden";if(t==="STYLE")r="Lit does not support binding inside style nodes. This is a security risk, as style injection attacks can exfiltrate data and spoof UIs. Consider instead using css`...` literals to compose styles, and do dynamic styling with css custom properties, ::parts, <slot>s, and by mutating the DOM rather than stylesheets.";else r="Lit does not support binding inside script nodes. This is a security risk, as it could allow arbitrary code execution.";throw Error(r)}}S&&S({kind:"commit node",start:this._$startNode,parent:this._$parent,value:e,options:this.options}),this._$committedValue=this._insert(e)}}_commitText(e){if(this._$committedValue!==c&&$e(this._$committedValue)){let t=B(this._$startNode).nextSibling;if(this._textSanitizer===void 0)this._textSanitizer=at(t,"data","property");e=this._textSanitizer(e),S&&S({kind:"commit text",node:t,value:e,options:this.options}),t.data=e}else{let t=ee.createTextNode("");if(this._commitNode(t),this._textSanitizer===void 0)this._textSanitizer=at(t,"data","property");e=this._textSanitizer(e),S&&S({kind:"commit text",node:t,value:e,options:this.options}),t.data=e}this._$committedValue=e}_commitTemplateResult(e){let{values:t,["_$litType$"]:r}=e,n=typeof r==="number"?this._$getTemplate(e):(r.el===void 0&&(r.el=_e.createElement(qt(r.h,r.h[0]),this.options)),r);if(this._$committedValue?._$template===n)S&&S({kind:"template updating",template:n,instance:this._$committedValue,parts:this._$committedValue._$parts,options:this.options,values:t}),this._$committedValue._update(t);else{let i=new Gt(n,this),s=i._clone(this.options);S&&S({kind:"template instantiated",template:n,instance:i,parts:i._$parts,options:this.options,fragment:s,values:t}),i._update(t),S&&S({kind:"template instantiated and updated",template:n,instance:i,parts:i._$parts,options:this.options,fragment:s,values:t}),this._commitNode(s),this._$committedValue=i}}_$getTemplate(e){let t=jt.get(e.strings);if(t===void 0)jt.set(e.strings,t=new _e(e));return t}_commitIterable(e){if(!ct(this._$committedValue))this._$committedValue=[],this._$clear();let t=this._$committedValue,r=0,n;for(let i of e){if(r===t.length)t.push(n=new we(this._insert(ye()),this._insert(ye()),this,this.options));else n=t[r];n._$setValue(i),r++}if(r<t.length)this._$clear(n&&B(n._$endNode).nextSibling,r),t.length=r}_$clear(e=B(this._$startNode).nextSibling,t){this._$notifyConnectionChanged?.(!1,!0,t);while(e!==this._$endNode){let r=B(e).nextSibling;B(e).remove(),e=r}}setConnected(e){if(this._$parent===void 0)this.__isConnected=e,this._$notifyConnectionChanged?.(e);else throw Error("part.setConnected() may only be called on a RootPart returned from render().")}}class ke{get tagName(){return this.element.tagName}get _$isConnected(){return this._$parent._$isConnected}constructor(e,t,r,n,i){if(this.type=lt,this._$committedValue=c,this._$disconnectableChildren=void 0,this.element=e,this.name=t,this._$parent=n,this.options=i,r.length>2||r[0]!==""||r[1]!=="")this._$committedValue=Array(r.length-1).fill(new String),this.strings=r;else this._$committedValue=c;this._sanitizer=void 0}_$setValue(e,t=this,r,n){let i=this.strings,s=!1;if(i===void 0){if(e=se(this,e,t,0),s=!$e(e)||e!==this._$committedValue&&e!==te,s)this._$committedValue=e}else{let a=e;e=i[0];let l,u;for(l=0;l<i.length-1;l++){if(u=se(this,a[r+l],t,l),u===te)u=this._$committedValue[l];if(s||=!$e(u)||u!==this._$committedValue[l],u===c)e=c;else if(e!==c)e+=(u??"")+i[l+1];this._$committedValue[l]=u}}if(s&&!n)this._commitValue(e)}_commitValue(e){if(e===c)B(this.element).removeAttribute(this.name);else{if(this._sanitizer===void 0)this._sanitizer=re(this.element,this.name,"attribute");e=this._sanitizer(e??""),S&&S({kind:"commit attribute",element:this.element,name:this.name,value:e,options:this.options}),B(this.element).setAttribute(this.name,e??"")}}}class Kt extends ke{constructor(){super(...arguments);this.type=ei}_commitValue(e){if(this._sanitizer===void 0)this._sanitizer=re(this.element,this.name,"property");e=this._sanitizer(e),S&&S({kind:"commit property",element:this.element,name:this.name,value:e,options:this.options}),this.element[this.name]=e===c?void 0:e}}class Xt extends ke{constructor(){super(...arguments);this.type=ti}_commitValue(e){S&&S({kind:"commit boolean attribute",element:this.element,name:this.name,value:!!(e&&e!==c),options:this.options}),B(this.element).toggleAttribute(this.name,!!e&&e!==c)}}class Jt extends ke{constructor(e,t,r,n,i){super(e,t,r,n,i);if(this.type=ri,this.strings!==void 0)throw Error(`A \`<${e.localName}>\` has a \`@${t}=...\` listener with invalid content. Event listeners in templates must have exactly one expression and no surrounding text.`)}_$setValue(e,t=this){if(e=se(this,e,t,0)??c,e===te)return;let r=this._$committedValue,n=e===c&&r!==c||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,i=e!==c&&(r===c||n);if(S&&S({kind:"commit event listener",element:this.element,name:this.name,value:e,options:this.options,removeListener:n,addListener:i,oldListener:r}),n)this.element.removeEventListener(this.name,this,r);if(i)this.element.addEventListener(this.name,this,e);this._$committedValue=e}handleEvent(e){if(typeof this._$committedValue==="function")this._$committedValue.call(this.options?.host??this.element,e);else this._$committedValue.handleEvent(e)}}class Yt{constructor(e,t,r){this.element=e,this.type=ut,this._$disconnectableChildren=void 0,this._$parent=t,this.options=r}get _$isConnected(){return this._$parent._$isConnected}_$setValue(e){S&&S({kind:"commit to element binding",element:this.element,value:e,options:this.options}),se(this,e)}}var oi=L.litHtmlPolyfillSupportDevMode;oi?.(_e,we);(L.litHtmlVersions??=[]).push("3.3.3");if(L.litHtmlVersions.length>1)queueMicrotask(()=>{xe("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.")});var be=(e,t,r)=>{if(t==null)throw TypeError(`The container to render into may not be ${t}`);let n=Bn++,i=r?.renderBefore??t,s=i._$litPart$;if(S&&S({kind:"begin render",id:n,value:e,container:t,options:r,part:s}),s===void 0){let a=r?.renderBefore??null;i._$litPart$=s=new we(t.insertBefore(ye(),a),a,void 0,r??{})}return s._$setValue(e),S&&S({kind:"end render",id:n,value:e,container:t,options:r,part:s}),s};be.setSanitizer=Vn,be.createSanitizer=at,be._testOnlyClearSanitizerFactoryDoNotCallOrElse=Hn;var si=(e,t)=>e,pt=!0,q=globalThis,Qt;if(pt)q.litIssuedWarnings??=new Set,Qt=(e,t)=>{if(t+=` See https://lit.dev/msg/${e} for more information.`,!q.litIssuedWarnings.has(t)&&!q.litIssuedWarnings.has(e))console.warn(t),q.litIssuedWarnings.add(t)};class v extends N{constructor(){super(...arguments);this.renderOptions={host:this},this.__childPart=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();if(!this.hasUpdated)this.renderOptions.isConnected=this.isConnected;super.update(e),this.__childPart=be(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.__childPart?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.__childPart?.setConnected(!1)}render(){return te}}v._$litElement$=!0;v[si("finalized",v)]=!0;q.litElementHydrateSupport?.({LitElement:v});var ai=pt?q.litElementPolyfillSupportDevMode:q.litElementPolyfillSupport;ai?.({LitElement:v});(q.litElementVersions??=[]).push("4.2.2");if(pt&&q.litElementVersions.length>1)queueMicrotask(()=>{Qt("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.")});var rr=null;function ht(e){rr=e}async function ci(e,t){let r=(await e.text()).trim();if(r){try{let n=JSON.parse(r);if(typeof n?.error==="string"&&n.error)return n.error}catch{}return r}return`${t}: ${e.status}`}async function ze(e,t){if(e.ok)return;if(e.status===401)rr?.();throw Error(await ci(e,t))}async function V(e){let t=await fetch(e,{credentials:"same-origin"});return await ze(t,e),await t.json()}async function Le(e,t){let r=await fetch(e,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});await ze(r,e)}async function U(e,t){let r=await fetch(e,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});return await ze(r,e),await r.json()}async function er(e,t){let r=await fetch(e,{method:"PUT",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});return await ze(r,e),await r.json()}function ae(e){if(!e||!e.op)return!1;return e.stage!==""&&e.stage!=="done"&&e.stage!=="aborted"&&e.stage!=="error"}async function tr(e,t){let r=await fetch(e,{method:"DELETE",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});return await ze(r,e),await r.json()}var b={authStatus:()=>V("/api/auth/status"),setup:(e)=>U("/api/auth/setup",{password:e}),login:(e)=>Le("/api/auth/login",{password:e}),logout:()=>Le("/api/auth/logout",{}),recover:(e,t)=>U("/api/auth/recover",{recovery_code:e,password:t}),changePassword:(e,t)=>Le("/api/auth/change-password",{current_password:e,new_password:t}),regenerateRecovery:()=>U("/api/auth/recovery",{}),fleet:()=>V("/api/fleet"),system:()=>V("/api/system"),history:()=>V("/api/history"),events:(e={})=>{let t=new URLSearchParams;if(e.since_ms)t.set("since_ms",String(e.since_ms));if(e.kind)t.set("kind",e.kind);if(e.severity)t.set("severity",e.severity);if(e.inverter_uid)t.set("inverter_uid",e.inverter_uid);if(e.limit)t.set("limit",String(e.limit));let r=t.toString();return V("/api/events"+(r?`?${r}`:""))},getSettings:async()=>{let e=await V("/api/settings");if(e.error)return{error:e.error};return{settings:{ecu_id:e.ecu_id,mac:e.mac,pan_override:e.pan_override,zigbee_type:e.zigbee_type,channel:e.channel,inverter_names:e.inverter_names??{}}}},saveSettings:(e)=>er("/api/settings",e),verifyPassword:async(e)=>{let t=await fetch("/api/auth/verify",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})});if(t.status===200)return!0;if(t.status===401)return!1;let r=await t.text();throw Error(r.trim()||`/api/auth/verify: ${t.status}`)},setPower:(e)=>U("/api/power",e),setInverterPhase:(e,t)=>Le("/api/inverters/phase",{uid:e,leg:t}),profiles:()=>V("/api/profiles"),overlays:()=>V("/api/overlays"),selectBase:(e)=>U("/api/profiles/base",{id:e}),saveOverlay:(e)=>er("/api/profiles/overlay",e),deleteOverlay:(e,t)=>tr("/api/profiles/overlay",{id:e,uids:t}),pairingScan:(e={})=>U("/api/pairing/scan",e),pairingAdd:(e)=>U("/api/pairing/add",{serial:e}),pairingReplace:(e,t)=>U("/api/pairing/replace",{old_uid:e,new_serial:t}),pairingRekey:(e,t=0)=>U("/api/pairing/rekey",{new_pan:e,channel:t}),pairingChangeChannel:(e)=>U("/api/pairing/change-channel",{channel:e}),pairingRemove:(e,t)=>U("/api/inverters/remove",{serial:e,force:t}),pairingAbort:()=>U("/api/pairing/abort",{}),pairingStatus:()=>V("/api/pairing/status"),sshKeys:()=>V("/api/access/ssh-keys"),addSshKey:(e,t)=>U("/api/access/ssh-keys",{pubkey:e,comment:t}),removeSshKey:(e)=>tr("/api/access/ssh-keys",{fingerprint:e})};function nr(e,t){let r=new EventSource("/api/stream");return r.addEventListener("fleet",(n)=>{try{e(JSON.parse(n.data))}catch{}}),r.onerror=()=>t?.(),()=>r.close()}class ir extends v{static properties={configured:{type:Boolean},error:{state:!0},busy:{state:!0},recoverMode:{state:!0},savedCode:{state:!0},copied:{state:!0}};constructor(){super();this.toggleRecover=()=>{this.recoverMode=!this.recoverMode,this.error=""};this.configured=!0,this.error="",this.busy=!1,this.recoverMode=!1,this.savedCode="",this.copied=!1}static styles=y`
    :host {
      display: grid;
      place-items: center;
      min-height: 100vh;
    }
    .box {
      width: 340px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 28px;
    }
    h1 { font-size: 20px; margin: 0 0 4px; color: var(--text); }
    p { color: var(--muted); font-size: 13px; margin: 0 0 18px; }
    label { display: block; font-size: 12px; color: var(--muted); margin: 14px 0 6px; }
    label:first-of-type { margin-top: 0; }
    input {
      width: 100%;
      box-sizing: border-box;
      padding: 10px 12px;
      background: var(--bar-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--text);
      font-size: 14px;
    }
    button.primary {
      width: 100%;
      margin-top: 18px;
      padding: 10px;
      background: var(--accent);
      color: #04222b;
      border: none;
      border-radius: 8px;
      font-weight: 700;
      cursor: pointer;
    }
    button.primary:disabled { opacity: 0.6; cursor: default; }
    .err { color: var(--err); font-size: 13px; margin-top: 12px; min-height: 16px; }
    .brand { color: var(--accent); font-weight: 700; letter-spacing: 0.04em; }
    .link {
      display: inline-block;
      margin-top: 16px;
      background: none;
      border: none;
      padding: 0;
      color: var(--muted);
      font-size: 13px;
      text-decoration: underline;
      cursor: pointer;
    }
    .link:hover { color: var(--text); }
    .code {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 18px;
      letter-spacing: 0.06em;
      text-align: center;
      background: var(--bar-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 14px;
      color: var(--text);
      user-select: all;
      word-break: break-all;
    }
    .warn { color: var(--text); font-size: 13px; margin: 0 0 14px; }
    .copy {
      width: 100%;
      margin-top: 10px;
      padding: 8px;
      background: transparent;
      border: 1px solid var(--border);
      color: var(--muted);
      border-radius: 8px;
      font-size: 13px;
      cursor: pointer;
    }
    .copy:hover { color: var(--text); border-color: var(--muted); }
  `;firstUpdated(){this.focusFirst()}updated(e){if(e.has("recoverMode")||e.has("savedCode"))this.focusFirst()}focusFirst(){this.renderRoot.querySelector("input")?.focus()}val(e){return this.renderRoot.querySelector(`#${e}`)?.value??""}async submit(e){if(e.preventDefault(),this.busy)return;this.error="";let t=!this.configured,r=this.configured&&this.recoverMode;if(t||r){if(this.val("pw")!==this.val("pw2")){this.error="Passwords do not match.";return}}this.busy=!0;try{if(t){let n=await b.setup(this.val("pw"));this.savedCode=n.recovery_code}else if(r){let n=await b.recover(this.val("code"),this.val("pw"));this.savedCode=n.recovery_code}else await b.login(this.val("pw")),this.done()}catch(n){this.error=n.message||"failed"}finally{this.busy=!1}}done(){this.dispatchEvent(new CustomEvent("authed",{bubbles:!0,composed:!0}))}async copyCode(){try{await navigator.clipboard?.writeText(this.savedCode),this.copied=!0}catch{}}render(){if(this.savedCode)return this.renderSaved();let e=!this.configured,t=this.configured&&this.recoverMode,r=t?"Reset password":"ECU Console",n=e?"First run — choose an operator password (min 8 characters).":t?"Enter your recovery code and a new password.":"Enter the operator password.";return o`
      <form class="box" @submit=${this.submit}>
        <h1>${t?r:o`<span class="brand">ECU</span> Console`}</h1>
        <p>${n}</p>

        ${t?o`
              <label for="code">Recovery code</label>
              <input id="code" type="text" autocomplete="off" spellcheck="false"
                placeholder="XXXX-XXXX-XXXX-XXXX" ?disabled=${this.busy} />
            `:c}

        <label for="pw">${t||e?"New password":"Password"}</label>
        <input id="pw" type="password"
          autocomplete=${e||t?"new-password":"current-password"}
          ?disabled=${this.busy} />

        ${e||t?o`
              <label for="pw2">Confirm password</label>
              <input id="pw2" type="password" autocomplete="new-password" ?disabled=${this.busy} />
            `:c}

        <button class="primary" type="submit" ?disabled=${this.busy}>
          ${this.busy?"…":e?"Set password":t?"Reset password":"Sign in"}
        </button>
        <div class="err">${this.error}</div>

        ${this.configured?o`<button class="link" type="button" @click=${this.toggleRecover}>
              ${t?"Back to sign in":"Forgot password?"}
            </button>`:c}
      </form>
    `}renderSaved(){return o`
      <div class="box">
        <h1>Save your recovery code</h1>
        <p class="warn">
          Write this down and keep it safe. It's the only way to reset your password
          without console access, and it's shown only once. Using it later replaces it
          with a new code.
        </p>
        <div class="code">${this.savedCode}</div>
        <button class="copy" type="button" @click=${this.copyCode}>
          ${this.copied?"Copied ✓":"Copy to clipboard"}
        </button>
        <button class="primary" type="button" @click=${this.done}>
          I've saved it — continue
        </button>
      </div>
    `}}customElements.define("login-view",ir);function Z(e){if(!Number.isFinite(e))return"";return String(Number(e.toFixed(3)))}function M(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`${(e/1000).toFixed(2)} kW`;return`${Math.round(e)} W`}function T(e){if(!Number.isFinite(e))return"—";let t=Math.abs(e);if(t>=1e6)return`${(e/1e6).toFixed(2)} MWh`;if(t>=1000)return`${(e/1000).toFixed(2)} kWh`;return`${Math.round(e)} Wh`}function ce(e){return Number.isFinite(e)?`${e.toFixed(0)}%`:"—"}function Ee(e){return e>0?`${e.toFixed(1)} V`:"—"}function Ue(e){return e>0?`${e.toFixed(2)} Hz`:"—"}function Fe(e){return e!==void 0&&Number.isFinite(e)?`${e.toFixed(1)} °C`:"—"}function or(e){return Number.isFinite(e)?`${e.toFixed(2)} A`:"—"}function Be(e){if(!(e>0))return"idle";if(e<40)return"low";if(e<85)return"mid";return"high"}function sr(e){if(!Number.isFinite(e)||e<0)return"—";if(e<60)return`${Math.round(e)}s ago`;if(e<3600)return`${Math.round(e/60)}m ago`;return`${Math.round(e/3600)}h ago`}function mt(e){return e.replace(/_/g," ").replace(/\b\w/g,(t)=>t.toUpperCase())}function je(e){if(!e)return[];return Object.keys(e).filter((t)=>e[t]).map(mt)}function le(e){if(!e)return"—";return new Date(e).toLocaleString(void 0,{hour12:!1})}function ar(e){let t=(e||"").toLowerCase();if(t==="error"||t==="critical"||t==="crit"||t==="fault")return"err";if(t==="warn"||t==="warning")return"warn";return"info"}function H(e){return e.nameplate_w||0}function ue(e){return Math.round(H(e)*20/500)}function de(e){let t=e.protection?.DA;if(t==null)return;return Math.round(t/500*H(e))}class cr extends v{static properties={power:{type:Number},cap:{type:Number}};constructor(){super();this.power=0,this.cap=0}static styles=y`
    :host { display: block; text-align: center; }
    .wrap { position: relative; width: 220px; margin: 0 auto; }
    svg { width: 100%; height: auto; display: block; }
    .track { stroke: var(--bar-bg); }
    .arc { stroke-linecap: round; transition: stroke-dashoffset 0.5s ease, stroke 0.3s; }
    .arc.low { stroke: var(--ok); }
    .arc.mid { stroke: var(--accent); }
    .arc.high { stroke: var(--warn); }
    .arc.idle { stroke: var(--muted); }
    .center {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 10%;
    }
    .big { font-size: 30px; font-weight: 700; color: var(--text); }
    .sub { font-size: 13px; color: var(--muted); margin-top: 2px; }
  `;pct(){if(!(this.cap>0))return 0;return Math.max(0,Math.min(100,this.power/this.cap*100))}render(){let e=this.pct(),t=Be(e),r=90,n=Math.PI*90,i=n*(1-e/100);return o`
      <div class="wrap">
        <svg viewBox="0 0 200 120" role="img" aria-label="fleet output gauge">
          <path
            class="track"
            d="M10 110 A 90 90 0 0 1 190 110"
            fill="none"
            stroke-width="14"
          />
          <path
            class="arc ${t}"
            d="M10 110 A 90 90 0 0 1 190 110"
            fill="none"
            stroke-width="14"
            stroke-dasharray="${n}"
            stroke-dashoffset="${i}"
          />
        </svg>
        <div class="center">
          <div class="big">${M(this.power)}</div>
          <div class="sub">${ce(e)} of ${M(this.cap)}</div>
        </div>
      </div>
    `}}customElements.define("fleet-gauge",cr);class lr extends v{static properties={label:{type:String},value:{type:String},sub:{type:String}};constructor(){super();this.label="",this.value="",this.sub=""}static styles=y`
    :host {
      display: block;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px 16px;
    }
    .label {
      color: var(--muted);
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .value {
      font-size: 22px;
      font-weight: 700;
      color: var(--text);
      margin-top: 4px;
    }
    .sub {
      font-size: 12px;
      color: var(--muted);
      margin-top: 2px;
    }
  `;render(){return o`
      <div class="label">${this.label}</div>
      <div class="value">${this.value}</div>
      ${this.sub?o`<div class="sub">${this.sub}</div>`:""}
    `}}customElements.define("stat-card",lr);class ur extends v{static properties={inverter:{attribute:!1},pendingCap:{state:!0},busy:{state:!0},error:{state:!0}};constructor(){super();this.dragging=!1;this.onDown=(e)=>{if(!this.inverter?.online||this.busy)return;e.preventDefault(),this.dragging=!0;try{e.currentTarget.setPointerCapture?.(e.pointerId)}catch{}this.pendingCap=this.capFromEvent(e)};this.onMove=(e)=>{if(this.dragging)this.pendingCap=this.capFromEvent(e)};this.onUp=(e)=>{if(!this.dragging)return;this.dragging=!1;try{e.currentTarget.releasePointerCapture?.(e.pointerId)}catch{}this.commitCap()};this.pendingCap=null,this.busy=!1,this.error=""}static styles=y`
    :host { display: block; }
    .row { display: flex; align-items: center; gap: 10px; }
    .barwrap { position: relative; height: 20px; flex: 1; min-width: 90px; touch-action: none; cursor: pointer; }
    .barwrap.off { cursor: default; opacity: 0.6; }
    .bar { height: 8px; background: var(--bar-bg); border-radius: 4px; position: relative; overflow: hidden; }
    .fill { height: 100%; border-radius: 4px; transition: width 0.4s ease; }
    .fill.low { background: var(--ok); }
    .fill.mid { background: var(--accent); }
    .fill.high { background: var(--warn); }
    .fill.idle { background: var(--muted); }
    .capline { position: absolute; top: -1px; height: 10px; width: 2px; background: var(--err); transform: translateX(-1px); pointer-events: none; }
    .caret {
      position: absolute; top: 11px;
      width: 0; height: 0;
      border-left: 5px solid transparent;
      border-right: 5px solid transparent;
      border-bottom: 7px solid var(--err);
      transform: translateX(-5px);
      pointer-events: none;
    }
    .capval { color: var(--err); font-size: 13px; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .caperr { color: var(--err); font-size: 12px; margin-top: 4px; }
  `;capFromEvent(e){let t=this.renderRoot.querySelector(".bar"),r=H(this.inverter);if(!t)return this.pendingCap??r;let n=t.getBoundingClientRect(),i=Math.max(0,Math.min(1,(e.clientX-n.left)/n.width));return Math.min(r,Math.max(ue(this.inverter),Math.round(i*r)))}async commitCap(){let e=this.pendingCap;if(e==null)return;this.busy=!0,this.error="";try{let r=(await b.setPower({uid:this.inverter.uid,watts:e})).results?.[0];if(r&&!r.ok)this.error=r.error||"failed";else if(r)this.pendingCap=r.applied_watts}catch(t){this.error=t.message||"failed"}finally{this.busy=!1}}render(){let e=this.inverter;if(!e)return c;let t=Be(e.load_pct),r=Math.max(0,Math.min(100,e.load_pct)),n=H(e);if(n<=0)return o`<div class="bar"><div class="fill ${t}" style="width:${r}%"></div></div>`;let i=this.pendingCap??de(e)??n,s=Math.max(0,Math.min(100,i/n*100));return o`
      <div class="row">
        <div
          class="barwrap ${e.online?"":"off"}"
          @pointerdown=${this.onDown}
          @pointermove=${this.onMove}
          @pointerup=${this.onUp}
          title="drag to set the output cap"
        >
          <div class="bar"><div class="fill ${t}" style="width:${r}%"></div></div>
          <div class="capline" style="left:${s}%"></div>
          <div class="caret" style="left:${s}%"></div>
        </div>
        <span class="capval" title="output cap">▼ ${M(i)}</span>
      </div>
      ${this.error?o`<div class="caperr">⚠ ${this.error}</div>`:c}
    `}}customElements.define("cap-bar",ur);class dr extends v{static properties={inverter:{attribute:!1},name:{type:String},profile:{type:String},legError:{state:!0},legBusy:{state:!0}};constructor(){super();this.name="",this.profile="",this.legError="",this.legBusy=!1}async setLeg(e){let t=this.inverter;if(!t||t.phase===e||this.legBusy)return;this.legBusy=!0,this.legError="";try{await b.setInverterPhase(t.uid,e),t.phase=e,this.dispatchEvent(new CustomEvent("inverter-updated",{bubbles:!0,composed:!0}))}catch(r){this.legError=r instanceof Error?r.message:String(r)}finally{this.legBusy=!1}}static styles=y`
    :host {
      display: block;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 16px;
    }
    .head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }
    .model { font-weight: 600; font-size: 15px; }
    .uid { color: var(--muted); font-size: 12px; font-family: var(--mono); }
    .profile {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      margin-top: 6px;
      background: color-mix(in srgb, var(--accent) 16%, transparent);
      color: var(--accent);
      border: 1px solid color-mix(in srgb, var(--accent) 55%, transparent);
      border-radius: 999px;
      padding: 2px 9px;
      font-size: 11px;
      font-weight: 600;
    }
    .dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; margin-right: 6px; }
    .dot.on { background: var(--ok); box-shadow: 0 0 6px var(--ok); }
    .dot.off { background: var(--muted); }
    .state { font-size: 12px; color: var(--muted); }
    .power { display: flex; align-items: baseline; gap: 8px; }
    .pw { font-size: 28px; font-weight: 700; color: var(--text); }
    .cap { color: var(--muted); font-size: 13px; }
    cap-bar { margin: 10px 0 16px; }
    .metrics { display: grid; grid-template-columns: repeat(auto-fit, minmax(78px, 1fr)); gap: 8px; font-size: 13px; }
    .metric .k { color: var(--muted); font-size: 11px; }
    .metric .v { color: var(--text); font-weight: 600; }
    .panels { margin-top: 14px; display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 6px; }
    .panel { background: var(--bar-bg); border-radius: 6px; padding: 6px 8px; font-size: 11px; }
    .panel .pi { color: var(--muted); }
    .panel .pw { font-size: 13px; }
    .chips { margin-top: 12px; display: flex; flex-wrap: wrap; gap: 6px; }
    .chip {
      background: color-mix(in srgb, var(--err) 20%, transparent);
      color: var(--err);
      border: 1px solid var(--err);
      border-radius: 999px;
      padding: 2px 8px;
      font-size: 11px;
    }
    .leg { margin-top: 14px; display: flex; align-items: center; gap: 10px; }
    .leg .k { color: var(--muted); font-size: 11px; }
    .legbtns { display: inline-flex; gap: 4px; }
    .legbtn {
      background: var(--bar-bg);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 3px 10px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .legbtn.sel {
      background: color-mix(in srgb, var(--accent) 20%, transparent);
      color: var(--accent);
      border-color: color-mix(in srgb, var(--accent) 55%, transparent);
    }
    .legbtn:disabled { opacity: 0.5; cursor: default; }
    .three { color: var(--muted); font-size: 12px; }
    .leg-err { margin-top: 6px; color: var(--err); font-size: 11px; }
  `;render(){let e=this.inverter;if(!e)return c;let t=je(e.faults);return o`
      <div class="head">
        <div>
          <div class="model">${this.name||e.model||"unknown"}</div>
          <div class="uid">${this.name?`${e.model} · ${e.uid}`:e.uid}</div>
          ${this.profile?o`<div class="profile" title="Local Site profile active">⚙ ${this.profile}</div>`:c}
        </div>
        <div class="state">
          <span class="dot ${e.online?"on":"off"}"></span>
          ${e.online?"online":"offline"} · ${sr(e.age_s)}
        </div>
      </div>

      <div class="power">
        <span class="pw">${M(e.active_power_w)}</span>
        <span class="cap">/ ${M(e.nameplate_w)} · ${ce(e.load_pct)}</span>
      </div>
      <cap-bar .inverter=${e}></cap-bar>

      <div class="metrics">
        <div class="metric"><div class="k">Grid</div><div class="v">${Ee(e.grid_v)}</div></div>
        <div class="metric"><div class="k">Freq</div><div class="v">${Ue(e.freq_hz)}</div></div>
        <div class="metric"><div class="k">Temp</div><div class="v">${Fe(e.temperature_c)}</div></div>
        <div class="metric"><div class="k">RSSI / LQI</div><div class="v">${e.rssi} / ${e.lqi}</div></div>
      </div>

      ${e.panels?.length?o`<div class="panels">
            ${e.panels.map((r)=>o`<div class="panel">
                <div class="pi">DC ${r.index+1}</div>
                <div class="pw">${M(r.w)}</div>
                <div>${Ee(r.dc_v)} · ${or(r.dc_a)}</div>
              </div>`)}
          </div>`:c}

      ${t.length?o`<div class="chips">
            ${t.map((r)=>o`<span class="chip">${r}</span>`)}
          </div>`:c}

      <div class="leg">
        <span class="k">Grid leg</span>
        ${e.three_phase?o`<span class="three">3-phase · L1·L2·L3</span>`:o`<span class="legbtns">
              ${[1,2,3].map((r)=>o`<button
                  class="legbtn ${e.phase===r?"sel":""}"
                  ?disabled=${this.legBusy}
                  @click=${()=>this.setLeg(r)}
                >
                  L${r}
                </button>`)}
            </span>`}
      </div>
      ${this.legError?o`<div class="leg-err">${this.legError}</div>`:c}
    `}}customElements.define("inverter-card",dr);class pr extends v{static properties={system:{attribute:!1}};constructor(){super();this.system=null}static styles=y`
    :host { display: block; }
    .id {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 4px 12px;
      font-size: 13px;
      margin-bottom: 14px;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--border);
    }
    .id .k { color: var(--muted); }
    .id .v { color: var(--text); font-family: var(--mono); }
    .peers { display: flex; flex-direction: column; gap: 8px; }
    .peer { display: flex; align-items: center; gap: 8px; font-size: 13px; }
    .dot { width: 9px; height: 9px; border-radius: 50%; flex: none; }
    .dot.on { background: var(--ok); box-shadow: 0 0 6px var(--ok); }
    .dot.off { background: var(--err); }
    .name { color: var(--text); flex: 1; }
    .role {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--muted);
      border: 1px solid var(--border);
      border-radius: 999px;
      padding: 1px 7px;
    }
    .ctl { color: var(--accent); border-color: var(--accent); }
    .hub { color: var(--ok); border-color: var(--ok); }
    .ver { color: var(--muted); font-size: 11px; font-family: var(--mono); min-width: 0; }
    .warn { color: var(--warn); font-size: 12px; margin-top: 10px; }
    .empty { color: var(--muted); font-size: 13px; }
  `;idRow(e,t){return t?o`<div class="k">${e}</div><div class="v">${t}</div>`:c}clients(){let e=new Map;for(let t of this.system?.peers??[]){let r=e.get(t.backend)??{backend:t.backend,version:t.version,controller:!1,conns:0};if(r.conns++,r.controller=r.controller||t.controller,t.version)r.version=t.version;e.set(t.backend,r)}return[...e.values()].sort((t,r)=>t.backend.localeCompare(r.backend))}render(){let e=this.system,t=e?.ecu,r=this.clients(),n=!!(t&&(t.ecu_id||t.hostname));return o`
      ${n?o`<div class="id">
            ${this.idRow("ECU ID",t.ecu_id)}
            ${this.idRow("Host",t.hostname)}
          </div>`:c}

      <div class="peers">
        <div class="peer">
          <span class="dot ${e?.invdriver_connected?"on":"off"}"></span>
          <span class="name">inv-driver</span>
          <span class="role hub">hub</span>
          ${!e?.invdriver_connected?o`<span class="role">offline</span>`:c}
        </div>
        ${r.map((i)=>o`<div class="peer">
            <span class="dot on"></span>
            <span class="name" title=${i.backend}>${ui(i.backend)}</span>
            ${i.controller?o`<span class="role ctl">ctrl</span>`:c}
            ${i.conns>1?o`<span class="role">${i.conns} conns</span>`:c}
            <span class="ver">${i.version||""}</span>
          </div>`)}
      </div>

      ${e?.status_error?o`<div class="warn">⚠ ${e.status_error}</div>`:c}
    `}}customElements.define("ecu-clients-card",pr);var li={"apsystems-stock-zb":"ecu-zb"};function ui(e){if(!e)return"(unnamed)";return li[e]??e}function di(e,t,r){if(e.length<2)return{line:"",area:"",max:0};let n=e[0].t,i=Math.max(1,e[e.length-1].t-n),s=Math.max(1,...e.map((h)=>h.w)),a=(h)=>[(h.t-n)/i*t,r-h.w/s*r],l="";for(let h=0;h<e.length;h++){let[m,f]=a(e[h]);l+=`${h===0?"M":"L"}${m.toFixed(1)} ${f.toFixed(1)} `}let[u]=a(e[0]),[d]=a(e[e.length-1]),p=`${l}L${d.toFixed(1)} ${r} L${u.toFixed(1)} ${r} Z`;return{line:l.trim(),area:p,max:s}}var Ve=600,Se=160;class hr extends v{static properties={points:{attribute:!1},hoverIdx:{state:!0}};constructor(){super();this.onMove=(e)=>{let t=this.points.length;if(t<2)return;let n=e.currentTarget.clientWidth||1,i=Math.min(1,Math.max(0,e.offsetX/n));this.hoverIdx=Math.round(i*(t-1))};this.onLeave=()=>{this.hoverIdx=-1};this.points=[],this.hoverIdx=-1}static styles=y`
    :host { display: block; }
    .empty { color: var(--muted); text-align: center; padding: 48px 0; font-size: 13px; }
    .wrap { position: relative; }
    svg { width: 100%; height: 160px; display: block; }
    .area { fill: url(#pc-grad); }
    .line { fill: none; stroke: var(--accent); stroke-width: 2; vector-effect: non-scaling-stroke; }
    .cross { stroke: var(--muted); stroke-width: 1; vector-effect: non-scaling-stroke; opacity: 0.6; }
    .cursor { fill: var(--accent); stroke: var(--bg); stroke-width: 1.5; vector-effect: non-scaling-stroke; }
    .tip {
      position: absolute;
      transform: translate(-50%, -118%);
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 4px 8px;
      font-size: 12px;
      color: var(--text);
      white-space: nowrap;
      pointer-events: none;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
    }
    .tip .t { color: var(--muted); }
    .tip .w { font-weight: 600; }
    .labels { display: flex; justify-content: space-between; font-size: 12px; color: var(--muted); margin-top: 6px; }
    .cur { color: var(--text); font-weight: 600; }
  `;render(){let e=this.points??[];if(e.length<2)return o`<div class="empty">Collecting power history…</div>`;let{line:t,area:r,max:n}=di(e,Ve,Se),i=e[e.length-1].w,s=this.hoverIdx,a=s>=0&&s<e.length,l=e[0].t,u=Math.max(1,e[e.length-1].t-l),d=a?(e[s].t-l)/u*Ve:0,p=a?Se-e[s].w/n*Se:0;return o`
      <div class="wrap">
        <svg
          viewBox="0 0 ${Ve} ${Se}"
          preserveAspectRatio="none"
          role="img"
          aria-label="fleet output over time"
          @mousemove=${this.onMove}
          @mouseleave=${this.onLeave}
        >
          <defs>
            <linearGradient id="pc-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.35" />
              <stop offset="100%" stop-color="var(--accent)" stop-opacity="0" />
            </linearGradient>
          </defs>
          ${I`<path class="area" d=${r} />`}
          ${I`<path class="line" d=${t} />`}
          ${a?I`<line class="cross" x1=${d} y1="0" x2=${d} y2=${Se} /><circle class="cursor" cx=${d} cy=${p} r="3.5" />`:c}
        </svg>
        ${a?o`<div class="tip" style="left:${d/Ve*100}%; top:${p}px">
              <span class="w">${M(e[s].w)}</span>
              <span class="t">· ${le(e[s].t)}</span>
            </div>`:c}
      </div>
      <div class="labels">
        <span>now <span class="cur">${M(i)}</span></span>
        <span>peak ${M(n)}</span>
      </div>
    `}}customElements.define("power-chart",hr);class mr extends v{static properties={fleet:{attribute:!1},system:{attribute:!1},names:{attribute:!1},profiles:{attribute:!1},history:{state:!0},arrayPendingCap:{state:!0},arrayBusy:{state:!0},arrayError:{state:!0}};constructor(){super();this.timer=null;this.setArrayCap=async(e)=>{let t=Math.round(Number(e.target.value));if(!Number.isFinite(t)||t<=0)return;this.arrayPendingCap=t,this.arrayBusy=!0,this.arrayError="";try{let r=await b.setPower({array:!0,watts:t}),n=(r.results??[]).filter((i)=>!i.ok);if(n.length)this.arrayError=`${n.length} inverter(s) failed`;else{let i=(r.results??[]).reduce((s,a)=>s+a.applied_watts,0);if(i)this.arrayPendingCap=i}}catch(r){this.arrayError=r.message||"failed"}finally{this.arrayBusy=!1}};this.fleet=null,this.system=null,this.names={},this.profiles={},this.history=[],this.arrayPendingCap=null,this.arrayBusy=!1,this.arrayError=""}connectedCallback(){super.connectedCallback(),this.loadHistory(),this.timer=setInterval(()=>void this.loadHistory(),60000)}disconnectedCallback(){if(super.disconnectedCallback(),this.timer)clearInterval(this.timer);this.timer=null}async loadHistory(){try{this.history=await b.history()}catch{}}chartPoints(){if(!this.fleet)return this.history;return[...this.history,{t:Date.now(),w:this.fleet.active_power_w}]}static styles=y`
    :host { display: block; }
    .grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 16px;
    }
    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 16px;
    }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); margin: 0 0 14px; }
    .chart { margin-bottom: 16px; }
    .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 16px; }
    .online { text-align: center; color: var(--muted); font-size: 12px; margin-top: 10px; }
    .arrcap { margin-top: 16px; }
    .arrcap label { display: block; color: var(--muted); font-size: 11px; margin-bottom: 6px; }
    .arrcap-row { display: flex; align-items: center; gap: 10px; }
    .arrcap input {
      width: 130px;
      box-sizing: border-box;
      padding: 9px 12px;
      background: var(--bar-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--text);
      font-size: 14px;
    }
    .arrcap input:disabled { opacity: 0.6; }
    .arrcap-max { color: var(--muted); font-size: 13px; }
    .caperr { color: var(--err); font-size: 12px; margin-top: 8px; }
    .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
    .empty { color: var(--muted); padding: 32px; text-align: center; }
    @media (max-width: 720px) { .grid, .stats { grid-template-columns: 1fr; } }
  `;render(){let e=this.fleet;if(!e)return o`<div class="empty">Waiting for inv-driver…</div>`;let t=e.inverters.reduce((s,a)=>s+H(a),0),r=e.inverters.reduce((s,a)=>s+ue(a),0),n=e.inverters.reduce((s,a)=>s+(de(a)??H(a)),0),i=this.arrayPendingCap??n;return o`
      <div class="grid">
        <div class="panel">
          <h2>Array output</h2>
          <fleet-gauge .power=${e.active_power_w} .cap=${e.nameplate_total_w}></fleet-gauge>
          <div class="online">${e.online_count} / ${e.inverter_count} inverters online</div>
          ${t>0?o`<div class="arrcap">
                <label for="arrcap">Total output cap</label>
                <div class="arrcap-row">
                  <input
                    id="arrcap"
                    type="number"
                    min=${r}
                    max=${t}
                    step="10"
                    .value=${String(i)}
                    ?disabled=${e.online_count===0||this.arrayBusy}
                    @change=${this.setArrayCap}
                  />
                  <span class="arrcap-max">W / ${M(t)}</span>
                </div>
                ${this.arrayError?o`<div class="caperr">⚠ ${this.arrayError}</div>`:c}
              </div>`:c}
        </div>
        <div class="panel">
          <h2>ECU &amp; clients</h2>
          <ecu-clients-card .system=${this.system}></ecu-clients-card>
        </div>
      </div>

      <div class="panel chart">
        <h2>Output</h2>
        <power-chart .points=${this.chartPoints()}></power-chart>
      </div>

      <div class="stats">
        <stat-card label="Today" value=${T(e.today_wh)}></stat-card>
        <stat-card label="This month" value=${T(e.month_wh)}></stat-card>
        <stat-card label="This year" value=${T(e.year_wh)}></stat-card>
        <stat-card label="Lifetime" value=${T(e.lifetime_wh)}></stat-card>
      </div>

      <h2>Inverters</h2>
      ${e.inverters.length?o`<div class="cards">
            ${e.inverters.map((s)=>o`<inverter-card
                .inverter=${s}
                .name=${this.names?.[s.uid]??""}
                .profile=${this.profiles?.[s.uid]??""}
              ></inverter-card>`)}
          </div>`:o`<div class="empty">No inverters discovered yet.</div>`}
      ${c}
    `}}customElements.define("dashboard-view",mr);var fr=["#38bdf8","#22c55e","#f59e0b","#c084fc","#f87171","#2dd4bf","#fb923c","#a3e635"],gr=[{id:"ac_w",label:"Puissance AC",shortLabel:"AC",color:"#38bdf8",unit:"W",zeroBase:!0,get:(e)=>e.ac_w},{id:"p1_w",label:"Puissance P1",shortLabel:"P1",color:"#22c55e",unit:"W",zeroBase:!0,get:(e)=>e.p1_w},{id:"p2_w",label:"Puissance P2",shortLabel:"P2",color:"#f59e0b",unit:"W",zeroBase:!0,get:(e)=>e.p2_w},{id:"p1_v",label:"Tension DC P1",shortLabel:"V DC1",color:"#4ade80",unit:"V",get:(e)=>e.p1_v},{id:"p2_v",label:"Tension DC P2",shortLabel:"V DC2",color:"#fbbf24",unit:"V",get:(e)=>e.p2_v},{id:"p1_a",label:"Courant DC P1",shortLabel:"I DC1",color:"#10b981",unit:"A",zeroBase:!0,get:(e)=>e.p1_a},{id:"p2_a",label:"Courant DC P2",shortLabel:"I DC2",color:"#f97316",unit:"A",zeroBase:!0,get:(e)=>e.p2_a},{id:"grid_v",label:"Tension AC",shortLabel:"V AC",color:"#60a5fa",unit:"V",get:(e)=>e.grid_v},{id:"bus_v",label:"Tension Bus",shortLabel:"V Bus",color:"#c084fc",unit:"V",get:(e)=>e.bus_v},{id:"temp_c",label:"Température",shortLabel:"Temp",color:"#f87171",unit:"°C",get:(e)=>e.temp_c!==void 0?e.temp_c:null},{id:"freq_hz",label:"Fréquence",shortLabel:"Hz",color:"#2dd4bf",unit:"Hz",get:(e)=>e.freq_hz},{id:"rssi",label:"RSSI",shortLabel:"RSSI",color:"#818cf8",unit:"",get:(e)=>e.rssi},{id:"lqi",label:"LQI",shortLabel:"LQI",color:"#a3e635",unit:"",get:(e)=>e.lqi}];class vr extends v{static properties={fleet:{attribute:!1},tab:{state:!0},chartStyle:{state:!0},selectedUIDs:{state:!0},selectedSeries:{state:!0},hoverIdx:{state:!0},hoverBarIdx:{state:!0},showGuide:{state:!0},ym:{state:!0},year:{state:!0},fromDate:{state:!0},toDate:{state:!0},data:{state:!0},powerPoints:{state:!0},invSeries:{state:!0},loading:{state:!0},error:{state:!0}};constructor(){super();this.exportCSV=()=>{let e=[],t=this.selectedUIDs.length===0?"flotte":this.selectedUIDs.length===1?`ds3-${this.selectedUIDs[0]}`:`multi-${this.selectedUIDs.length}ds3`,r=`openaps-${t}-${this.tab}.csv`,n=this.selectedUIDs.length>0?this.selectedUIDs:Object.keys(this.invSeries);if(this.tab==="day"||this.tab==="custom"&&this.chartStyle==="detail")if(n.length>0){e=["uid;horodatage;ac_w;p1_w;p2_w;p1_v;p2_v;p1_a;p2_a;grid_v;bus_v;freq_hz;temp_c;rssi;lqi"];for(let l of n)for(let u of this.invSeries[l]??[])e.push([l,new Date(u.t).toISOString(),u.ac_w,u.p1_w,u.p2_w,u.p1_v,u.p2_v,u.p1_a,u.p2_a,u.grid_v,u.bus_v,u.freq_hz,u.temp_c??"",u.rssi,u.lqi].join(";"))}else{e=["horodatage;puissance_w"];for(let l of this.powerPoints)e.push(`${new Date(l.t).toISOString()};${Math.round(l.w)}`)}else{let l=this.data?.bars??[];e=["periode;total_wh;total_kwh"];for(let u of l)e.push(`${u.key};${u.wh.toFixed(1)};${(u.wh/1000).toFixed(3)}`);if(this.tab==="month")r=`openaps-${t}-${this.ym}.csv`;if(this.tab==="year")r=`openaps-${t}-${this.year}.csv`;if(this.tab==="custom")r=`openaps-${t}-${this.fromDate}_${this.toDate}.csv`}let i=new Blob(["\uFEFF"+e.join(`
`)],{type:"text/csv;charset=utf-8;"}),s=URL.createObjectURL(i),a=document.createElement("a");a.href=s,a.download=r,a.click(),URL.revokeObjectURL(s)};let e=new Date,t=String(e.getFullYear()),r=String(e.getMonth()+1).padStart(2,"0"),n=String(e.getDate()).padStart(2,"0");this.fleet=null,this.tab="month",this.chartStyle="bar",this.selectedUIDs=[],this.selectedSeries=["ac_w"],this.hoverIdx=null,this.hoverBarIdx=null,this.showGuide=!1,this.ym=`${t}-${r}`,this.year=t,this.fromDate=`${t}-${r}-01`,this.toDate=`${t}-${r}-${n}`,this.data=null,this.powerPoints=[],this.invSeries={},this.loading=!1,this.error=""}connectedCallback(){super.connectedCallback(),this.load()}colorForUID(e){let r=(this.data?.inverters??[]).findIndex((n)=>n.uid===e);return fr[(r>=0?r:0)%fr.length]}shortUID(e){return e.length>6?`…${e.slice(-6)}`:e}selectTab(e){if(this.tab=e,this.hoverIdx=null,this.hoverBarIdx=null,e==="custom")this.chartStyle="detail";else if(e!=="day")this.chartStyle="bar";this.load()}toggleUID(e){if(this.selectedUIDs.includes(e))this.selectedUIDs=this.selectedUIDs.filter((t)=>t!==e);else this.selectedUIDs=[...this.selectedUIDs,e];if(this.selectedUIDs.length===1&&this.selectedSeries.length===1&&this.selectedSeries[0]==="ac_w")this.selectedSeries=["ac_w","p1_w","p2_w"];else if(this.selectedUIDs.length>1&&this.selectedSeries.length>1)this.selectedSeries=[this.selectedSeries[0]];this.load()}selectAllDS3(){let e=this.data?.inverters??[];if(this.selectedUIDs=e.map((t)=>t.uid),this.selectedSeries.length>1)this.selectedSeries=[this.selectedSeries[0]];this.load()}selectFleetOnly(){this.selectedUIDs=[],this.load()}toggleSeries(e){if(this.selectedSeries.includes(e)){if(this.selectedSeries.length===1)return;this.selectedSeries=this.selectedSeries.filter((t)=>t!==e)}else this.selectedSeries=[...this.selectedSeries,e]}setPresetGroup(e){this.selectedSeries=[...e]}async load(){this.loading=!0,this.error="",this.hoverIdx=null,this.hoverBarIdx=null;try{if(!this.data){let n=await fetch("/api/energy-history?mode=month",{cache:"no-store"});if(n.ok)this.data=await n.json()}if(this.tab==="day"){if(this.selectedUIDs.length>0){let n=new URLSearchParams({uids:this.selectedUIDs.join(",")}),i=await fetch(`/api/inverter-history?${n.toString()}`,{cache:"no-store"});if(!i.ok)throw Error(`HTTP ${i.status}`);let s=await i.json();this.invSeries=s.series??{}}else this.powerPoints=await b.history();return}let e=new URLSearchParams({mode:this.tab});if(this.selectedUIDs.length>0)e.set("uids",this.selectedUIDs.join(","));if(this.tab==="month")e.set("ym",this.ym);if(this.tab==="year")e.set("year",this.year);if(this.tab==="custom")e.set("from",this.fromDate),e.set("to",this.toDate);let t=await fetch(`/api/energy-history?${e.toString()}`,{cache:"no-store"});if(!t.ok)throw Error(`HTTP ${t.status}`);let r=await t.json();if(this.data=r,r.error)this.error=r.error;if(this.tab==="custom"){let n=this.selectedUIDs.length>0?this.selectedUIDs:(r.inverters??[]).map((a)=>a.uid),i=new URLSearchParams({from:this.fromDate,to:this.toDate});if(n.length>0)i.set("uids",n.join(","));let s=await fetch(`/api/inverter-history?${i.toString()}`,{cache:"no-store"});if(s.ok){let a=await s.json();if(this.invSeries=a.series??{},!Object.values(this.invSeries).some((u)=>(u?.length??0)>=2)&&this.chartStyle==="detail")this.chartStyle="line"}}}catch(e){this.error=e.message||"Erreur de chargement"}finally{this.loading=!1}}handleTimeMove(e,t){if(t.length<2)return;let n=e.currentTarget.getBoundingClientRect(),i="touches"in e?e.touches[0]?.clientX??n.left:e.clientX,s=Math.min(1,Math.max(0,(i-n.left)/Math.max(n.width,1))),a=t[0],l=t[t.length-1],u=a+s*(l-a),d=0,p=1/0;for(let h=0;h<t.length;h++){let m=Math.abs(t[h]-u);if(m<p)p=m,d=h}this.hoverIdx=d}handleBarMove(e,t){if(t<1)return;let n=e.currentTarget.getBoundingClientRect(),i="touches"in e?e.touches[0]?.clientX??n.left:e.clientX,s=Math.min(1,Math.max(0,(i-n.left)/Math.max(n.width,1)));this.hoverBarIdx=t===1?0:Math.round(s*(t-1))}static styles=y`
    :host { display: block; }
    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 16px;
      margin-bottom: 16px;
    }
    .head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 12px;
    }
    .head h2 { margin: 0; }
    .head-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); margin: 0 0 14px; }
    .ds3-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 7px;
      padding: 10px;
      background: var(--bar-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      margin-bottom: 14px;
    }
    .ds3-title { font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); margin-right: 4px; }
    .ds3-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 10px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--muted);
      font-family: var(--mono);
      font-size: 11px;
      cursor: pointer;
    }
    .ds3-chip.active {
      border-color: var(--accent);
      background: color-mix(in srgb, var(--accent) 18%, transparent);
      color: var(--text);
      font-weight: 600;
    }
    .tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
    .tab {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 12px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bar-bg);
      color: var(--muted);
      font-size: 12px;
      cursor: pointer;
    }
    .tab.active {
      background: color-mix(in srgb, var(--accent) 18%, transparent);
      border-color: var(--accent);
      color: var(--text);
      font-weight: 600;
    }
    .dot-chip { width: 8px; height: 8px; border-radius: 50%; flex: none; }
    .presets { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 12px; font-size: 12px; color: var(--muted); }
    .mini-btn {
      padding: 4px 10px;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: transparent;
      color: var(--muted);
      font-size: 11px;
      cursor: pointer;
    }
    .mini-btn:hover { color: var(--text); border-color: var(--accent); }
    .filters {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;
    }
    .filters-left { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px; }
    .field label { display: block; font-size: 11px; color: var(--muted); margin-bottom: 4px; }
    select, .field input {
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bar-bg);
      color: var(--text);
      font-size: 13px;
    }
    .btn {
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid #0284c7;
      background: #0284c7;
      color: #fff;
      font-size: 13px;
      cursor: pointer;
    }
    .btn.secondary {
      border-color: var(--border);
      background: var(--bar-bg);
      color: var(--text);
    }
    .btn.secondary:hover { border-color: #38bdf8; }
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 16px; }
    .bars-wrap { overflow-x: auto; padding: 12px 4px 4px; }
    .bars {
      display: flex;
      align-items: flex-end;
      gap: 6px;
      height: 220px;
      min-width: 100%;
      border-bottom: 1px solid var(--border);
      padding-bottom: 6px;
    }
    .bar-col {
      flex: 1 1 28px;
      min-width: 24px;
      max-width: 64px;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      align-items: center;
      gap: 4px;
    }
    .bar-val { font-size: 10px; color: var(--muted); white-space: nowrap; }
    .bar-fill {
      width: 100%;
      background: #38bdf8;
      border-radius: 4px 4px 0 0;
      min-height: 2px;
      transition: height 0.2s ease;
    }
    .bar-lbl { font-size: 11px; color: var(--muted); margin-top: 4px; white-space: nowrap; }
    .legend { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 10px; font-size: 12px; color: var(--muted); }
    .legend-item { display: flex; align-items: center; gap: 6px; }
    .swatch { width: 10px; height: 3px; border-radius: 2px; }

    .chart-shell {
      display: grid;
      grid-template-columns: 64px 1fr;
      gap: 8px;
      align-items: stretch;
    }
    .y-axis {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      text-align: right;
      font-size: 11px;
      font-family: var(--mono);
      color: var(--muted);
      padding: 4px 0 22px;
      user-select: none;
    }
    .chart-main { display: flex; flex-direction: column; min-width: 0; }
    .chart-box {
      position: relative;
      height: 240px;
      background: var(--bar-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      cursor: crosshair;
      touch-action: none;
    }
    svg.chart { width: 100%; height: 100%; display: block; border-radius: 8px; }
    .x-axis {
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      font-family: var(--mono);
      color: var(--muted);
      padding-top: 6px;
      user-select: none;
    }
    .grafana-tip {
      position: absolute;
      top: 10px;
      z-index: 10;
      min-width: 195px;
      max-width: 280px;
      background: rgba(15, 23, 42, 0.95);
      border: 1px solid rgba(148, 163, 184, 0.35);
      border-radius: 8px;
      padding: 8px 10px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
      pointer-events: none;
      font-size: 12px;
      color: #f8fafc;
    }
    .tip-time {
      font-family: var(--mono);
      font-size: 11px;
      color: #94a3b8;
      border-bottom: 1px solid rgba(148, 163, 184, 0.2);
      padding-bottom: 4px;
      margin-bottom: 6px;
    }
    .tip-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      line-height: 1.45;
    }
    .tip-lbl { display: flex; align-items: center; gap: 6px; color: #cbd5e1; }
    .tip-val { font-family: var(--mono); font-weight: 600; color: #fff; }

    .guide-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 10px;
      margin-top: 12px;
    }
    .guide-item {
      background: var(--bar-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 10px 12px;
      font-size: 12px;
      line-height: 1.45;
    }
    .guide-item strong { color: var(--text); display: block; margin-bottom: 3px; }
    .guide-item span { color: var(--muted); }

    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid var(--border); }
    th { font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }
    td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; }
    .mono { font-family: var(--mono); font-size: 12px; }
    .row-click { cursor: pointer; }
    .row-click:hover { background: var(--bar-bg); }
    .row-click.selected { background: color-mix(in srgb, var(--accent) 12%, transparent); }
    .empty { color: var(--muted); font-size: 13px; padding: 24px 0; text-align: center; }
    .err { color: var(--err); font-size: 13px; margin-bottom: 12px; }
    @media (max-width: 720px) {
      .stats { grid-template-columns: 1fr; }
      .chart-shell { grid-template-columns: 52px 1fr; }
    }
  `;fmtDateTime(e){let t=new Date(e),r=String(t.getDate()).padStart(2,"0"),n=String(t.getMonth()+1).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),s=String(t.getMinutes()).padStart(2,"0");return`${r}/${n} ${i}:${s}`}renderFleetDayChart(){let e=this.powerPoints;if(e.length<2)return o`<div class="empty">En attente de points de puissance pour la flotte aujourd'hui…</div>`;let t=800,r=240,n=e[0].t,i=Math.max(e[e.length-1].t,n+1),s=Math.max(...e.map((_)=>_.w),50),a=(_)=>(_-n)/(i-n)*t,l=(_)=>r-_/s*(r-16)-6,u=e.map((_)=>`${a(_.t).toFixed(1)},${l(_.w).toFixed(1)}`),d=[`0,${r}`,...u,`${t},${r}`],p=e.map((_)=>_.t),h=this.hoverIdx!==null&&this.hoverIdx<e.length?this.hoverIdx:null,m=h!==null?e[h]:null,f=m?(m.t-n)/(i-n)*100:0;return o`
      <div class="chart-shell">
        <div class="y-axis">
          <span>${Math.round(s)} W</span>
          <span>${Math.round(s*0.75)} W</span>
          <span>${Math.round(s*0.5)} W</span>
          <span>${Math.round(s*0.25)} W</span>
          <span>0 W</span>
        </div>
        <div class="chart-main">
          <div
            class="chart-box"
            @mousemove=${(_)=>this.handleTimeMove(_,p)}
            @touchmove=${(_)=>this.handleTimeMove(_,p)}
            @mouseleave=${()=>this.hoverIdx=null}
          >
            <svg class="chart" viewBox="0 0 ${t} ${r}" preserveAspectRatio="none">
              ${[0,0.25,0.5,0.75,1].map((_)=>{let k=10+_*(r-16);return I`<line x1="0" y1=${k} x2=${t} y2=${k} stroke="rgba(148,163,184,0.18)" stroke-width="1" />`})}
              <polygon fill="rgba(56,189,248,0.16)" points=${d.join(" ")} />
              <polyline fill="none" stroke="#38bdf8" stroke-width="2.2" points=${u.join(" ")} />
              ${m?I`
                    <line x1=${a(m.t)} y1="0" x2=${a(m.t)} y2=${r} stroke="#f8fafc" stroke-opacity="0.6" stroke-dasharray="4 3" stroke-width="1.2" />
                    <circle cx=${a(m.t)} cy=${l(m.w)} r="4.5" fill="#38bdf8" stroke="#0f172a" stroke-width="1.5" />
                  `:c}
            </svg>
            ${m?o`<div
                  class="grafana-tip"
                  style=${f>65?`right: ${100-f+2}%`:`left: ${f+2}%`}
                >
                  <div class="tip-time">${this.fmtDateTime(m.t)}</div>
                  <div class="tip-row">
                    <span class="tip-lbl"><span class="dot-chip" style="background:#38bdf8"></span>Flotte AC</span>
                    <span class="tip-val">${Math.round(m.w)} W</span>
                  </div>
                </div>`:c}
          </div>
          <div class="x-axis">
            ${[0,0.25,0.5,0.75,1].map((_)=>o`<span>${this.fmtDateTime(n+_*(i-n))}</span>`)}
          </div>
        </div>
      </div>
    `}buildPlottedLines(e){let t=gr.filter((i)=>this.selectedSeries.includes(i.id)),r=e.length>1,n=[];for(let i of e){let s=this.invSeries[i]??[];if(!s.length)continue;let a=this.colorForUID(i);for(let l of t){let u=[];for(let d of s){let p=l.get(d);if(p!==null&&Number.isFinite(p))u.push({t:d.t,v:p})}if(!u.length)continue;n.push({key:`${i}:${l.id}`,label:r?`${this.shortUID(i)} · ${l.shortLabel}`:l.shortLabel,color:r&&t.length===1?a:r?a:l.color,unit:l.unit,zeroBase:l.zeroBase,pts:u})}}return n}renderMultiInverterDetailChart(e){let t=this.buildPlottedLines(e);return o`
      <div class="presets">
        <span>Mesures :</span>
        <button class="mini-btn" @click=${()=>this.setPresetGroup(["ac_w"])}>Puissance AC</button>
        <button class="mini-btn" @click=${()=>this.setPresetGroup(["ac_w","p1_w","p2_w"])}>AC + P1 + P2</button>
        <button class="mini-btn" @click=${()=>this.setPresetGroup(["p1_v","p2_v"])}>Tension DC</button>
        <button class="mini-btn" @click=${()=>this.setPresetGroup(["grid_v"])}>Tension AC</button>
        <button class="mini-btn" @click=${()=>this.setPresetGroup(["temp_c"])}>Température</button>
        <button class="mini-btn" @click=${()=>this.setPresetGroup(["rssi","lqi"])}>RSSI / LQI</button>
      </div>

      <div class="tabs">
        ${gr.map((r)=>{let n=this.selectedSeries.includes(r.id);return o`<button
            class="tab ${n?"active":""}"
            @click=${()=>this.toggleSeries(r.id)}
          >
            <span class="dot-chip" style="background:${r.color}"></span>
            <span>${r.label}</span>
          </button>`})}
      </div>

      ${t.length===0||t.every((r)=>r.pts.length<2)?o`<div class="empty">Aucun point détaillé disponible sur cette plage (collecte en direct 1 pt/min conservée sur 7 jours).</div>`:this.renderPlottedLinesSVG(t)}
    `}renderPlottedLinesSVG(e){let s=1/0,a=-1/0,l=new Set;for(let g of e)for(let w of g.pts){if(w.t<s)s=w.t;if(w.t>a)a=w.t;l.add(w.t)}if(!Number.isFinite(s))return c;if(a<=s)a=s+1;let u=Array.from(l).sort((g,w)=>g-w),p=new Set(e.map((g)=>g.unit)).size===1?e[0].unit:null,h=new Map,m=1/0,f=-1/0;for(let g of e){let w=1/0,E=-1/0;for(let D of g.pts){if(D.v<w)w=D.v;if(D.v>E)E=D.v}if(g.zeroBase&&w>0)w=0;if(E<=w)E=w+1;if(h.set(g.key,{min:w,max:E}),w<m)m=w;if(E>f)f=E}if(p!==null)for(let g of h.keys())h.set(g,{min:m,max:f});let _=(g)=>(g-s)/(a-s)*800,k=(g,w,E)=>10+(1-(g-w)/(E-w))*220,A=p!==null?[1,0.75,0.5,0.25,0].map((g)=>{let w=m+g*(f-m);return`${w>=100?Math.round(w):w.toFixed(1)}${p?` ${p}`:""}`}):["100 %","75 %","50 %","25 %","0 %"],x=this.hoverIdx!==null&&this.hoverIdx<u.length?this.hoverIdx:null,P=x!==null?u[x]:u[u.length-1],z=x!==null?(P-s)/(a-s)*100:0,J=(g,w)=>{let E=g[0],D=Math.abs(g[0].t-w);for(let Me=1;Me<g.length;Me++){let Pt=Math.abs(g[Me].t-w);if(Pt<D)D=Pt,E=g[Me]}return D<=180000?E:null};return o`
      <div class="legend">
        ${e.map((g)=>{let w=h.get(g.key),E=J(g.pts,P),D=w?` [${w.min.toFixed(1)}..${w.max.toFixed(1)}${g.unit?` ${g.unit}`:""}]`:"";return o`<span class="legend-item">
            <span class="swatch" style="background:${g.color}"></span>
            <span>
              ${g.label} :
              <strong>${E?`${E.v}${g.unit?` ${g.unit}`:""}`:"—"}</strong>
              ${D}
            </span>
          </span>`})}
      </div>

      <div class="chart-shell">
        <div class="y-axis">
          ${A.map((g)=>o`<span>${g}</span>`)}
        </div>
        <div class="chart-main">
          <div
            class="chart-box"
            @mousemove=${(g)=>this.handleTimeMove(g,u)}
            @touchmove=${(g)=>this.handleTimeMove(g,u)}
            @mouseleave=${()=>this.hoverIdx=null}
          >
            <svg class="chart" viewBox="0 0 ${800} ${240}" preserveAspectRatio="none">
              ${[0,0.25,0.5,0.75,1].map((g)=>{let w=10+g*220;return I`<line x1="0" y1=${w} x2=${800} y2=${w} stroke="rgba(148,163,184,0.18)" stroke-width="1" />`})}
              ${e.map((g)=>{let w=h.get(g.key);if(!w||g.pts.length<2)return c;let E=g.pts.map((D)=>`${_(D.t).toFixed(1)},${k(D.v,w.min,w.max).toFixed(1)}`);return I`<polyline fill="none" stroke=${g.color} stroke-width="2" points=${E.join(" ")} />`})}
              ${x!==null?I`
                    <line x1=${_(P)} y1="0" x2=${_(P)} y2=${240} stroke="#f8fafc" stroke-opacity="0.6" stroke-dasharray="4 3" stroke-width="1.2" />
                    ${e.map((g)=>{let w=h.get(g.key),E=J(g.pts,P);if(!w||!E)return c;return I`<circle cx=${_(E.t)} cy=${k(E.v,w.min,w.max)} r="4" fill=${g.color} stroke="#0f172a" stroke-width="1.5" />`})}
                  `:c}
            </svg>

            ${x!==null?o`<div
                  class="grafana-tip"
                  style=${z>62?`right: ${100-z+2}%`:`left: ${z+2}%`}
                >
                  <div class="tip-time">${this.fmtDateTime(P)}</div>
                  ${e.map((g)=>{let w=J(g.pts,P);return o`<div class="tip-row">
                      <span class="tip-lbl"><span class="dot-chip" style="background:${g.color}"></span>${g.label}</span>
                      <span class="tip-val">${w?`${w.v}${g.unit?` ${g.unit}`:""}`:"—"}</span>
                    </div>`})}
                </div>`:c}
          </div>
          <div class="x-axis">
            ${[0,0.25,0.5,0.75,1].map((g)=>o`<span>${this.fmtDateTime(s+g*(a-s))}</span>`)}
          </div>
        </div>
      </div>
    `}renderPeriodEnergyChart(){let e=this.data?.bars??[];if(!e.length)return o`<div class="empty">Aucune donnée d'énergie enregistrée pour cette période.</div>`;let t=this.data?.total_wh??0,r=t/e.length,n=Math.max(...e.map((x)=>x.wh),1),i=o`
      <div class="stats">
        <stat-card label="Total période" value=${T(t)}></stat-card>
        <stat-card label="Moyenne" value=${T(r)}></stat-card>
        <stat-card label="Maximum" value=${T(n)}></stat-card>
      </div>
    `;if(this.chartStyle==="bar")return o`
        ${i}
        <div class="bars-wrap">
          <div class="bars">
            ${e.map((x)=>{let P=Math.max(2,Math.round(x.wh/n*100));return o`
                <div class="bar-col" title="${x.key} : ${T(x.wh)}">
                  <div class="bar-val">${x.wh>=1000?`${(x.wh/1000).toFixed(1)}`:Math.round(x.wh)}</div>
                  <div class="bar-fill" style="height: ${P}%"></div>
                  <div class="bar-lbl">${x.label}</div>
                </div>
              `})}
          </div>
        </div>
      `;let s=this.data?.series_by_uid??{},a=this.selectedUIDs.length>0?this.selectedUIDs:["flotte"],l=e.map((x)=>x.key),u=10;for(let x of a){let P=x==="flotte"?e:s[x]??[];for(let z of P)if(z.wh>u)u=z.wh}let d=800,p=230,h=12,m=12,f=(x)=>l.length<=1?d/2:x/(l.length-1)*(d-24)+12,_=(x)=>h+(1-x/u)*(p-h-m),k=this.hoverBarIdx!==null&&this.hoverBarIdx<l.length?this.hoverBarIdx:null,A=k!==null?l.length<=1?50:k/(l.length-1)*100:0;return o`
      ${i}
      <div class="legend">
        ${a.map((x)=>{let P=x==="flotte"?"#38bdf8":this.colorForUID(x),z=x==="flotte"?"Flotte totale":`DS3 ${this.shortUID(x)}`;return o`<span class="legend-item">
            <span class="swatch" style="background:${P}"></span>
            <span>${z}</span>
          </span>`})}
      </div>

      <div class="chart-shell">
        <div class="y-axis">
          <span>${T(u)}</span>
          <span>${T(u*0.75)}</span>
          <span>${T(u*0.5)}</span>
          <span>${T(u*0.25)}</span>
          <span>0 Wh</span>
        </div>
        <div class="chart-main">
          <div
            class="chart-box"
            @mousemove=${(x)=>this.handleBarMove(x,l.length)}
            @touchmove=${(x)=>this.handleBarMove(x,l.length)}
            @mouseleave=${()=>this.hoverBarIdx=null}
          >
            <svg class="chart" viewBox="0 0 ${d} ${p}" preserveAspectRatio="none">
              ${[0,0.25,0.5,0.75,1].map((x)=>{let P=h+x*(p-h-m);return I`<line x1="0" y1=${P} x2=${d} y2=${P} stroke="rgba(148,163,184,0.18)" stroke-width="1" />`})}
              ${a.map((x)=>{let P=x==="flotte"?"#38bdf8":this.colorForUID(x),z=x==="flotte"?e:s[x]??[],J=new Map(z.map((E)=>[E.key,E.wh])),g=l.map((E,D)=>({x:f(D),y:_(J.get(E)??0)})),w=g.map((E)=>`${E.x.toFixed(1)},${E.y.toFixed(1)}`).join(" ");return I`
                  ${g.length>=2?I`<polyline fill="none" stroke=${P} stroke-width="2.2" points=${w} />`:c}
                  ${g.map((E)=>I`<circle cx=${E.x} cy=${E.y} r="4" fill=${P} stroke="#0f172a" stroke-width="1.5" />`)}
                `})}
              ${k!==null?I`<line x1=${f(k)} y1="0" x2=${f(k)} y2=${p} stroke="#f8fafc" stroke-opacity="0.6" stroke-dasharray="4 3" stroke-width="1.2" />`:c}
            </svg>

            ${k!==null?o`<div
                  class="grafana-tip"
                  style=${A>62?`right: ${100-A+2}%`:`left: ${A+2}%`}
                >
                  <div class="tip-time">${l[k]}</div>
                  ${a.map((x)=>{let P=x==="flotte"?"#38bdf8":this.colorForUID(x),z=x==="flotte"?"Flotte":this.shortUID(x),g=(x==="flotte"?e:s[x]??[]).find((w)=>w.key===l[k]);return o`<div class="tip-row">
                      <span class="tip-lbl"><span class="dot-chip" style="background:${P}"></span>${z}</span>
                      <span class="tip-val">${T(g?.wh??0)}</span>
                    </div>`})}
                </div>`:c}
          </div>
          <div class="x-axis">
            ${e.map((x)=>o`<span>${x.label}</span>`)}
          </div>
        </div>
      </div>
    `}renderQuickGuide(){if(!this.showGuide)return c;return o`
      <div class="panel">
        <h2>Comprendre les valeurs affichées</h2>
        <div class="guide-grid">
          <div class="guide-item">
            <strong>Puissance AC (W)</strong>
            <span>Puissance active injectée sur le réseau 230 V par l'onduleur (~96 % de P1 + P2).</span>
          </div>
          <div class="guide-item">
            <strong>Puissance P1 / P2 (W)</strong>
            <span>Production individuelle de chacun des deux panneaux solaires raccordés au DS3.</span>
          </div>
          <div class="guide-item">
            <strong>Tension DC P1 / P2 (V)</strong>
            <span>Tension continue régulée par le MPPT (26 V à 45 V en fonctionnement ; arrêt sous ~22 V).</span>
          </div>
          <div class="guide-item">
            <strong>Température (°C) &amp; Tension AC (V)</strong>
            <span>Température interne du boîtier DS3 (-10 à +65 °C) et tension réseau EDF (~230 V).</span>
          </div>
          <div class="guide-item">
            <strong>RSSI &amp; LQI (Signal ZigBee)</strong>
            <span>Qualité de la liaison radio sur canal 16 (0 à 255 ; stable au-dessus de 140).</span>
          </div>
        </div>
      </div>
    `}renderInverters(){let e=this.data?.inverters??[];if(!e.length)return c;let t=e.reduce((r,n)=>r+n.total_wh,0);return o`
      <div class="panel">
        <h2>Production cumulée par onduleur (cliquez pour ajouter/retirer du graphique)</h2>
        <table>
          <thead>
            <tr>
              <th>UID</th>
              <th>Modèle</th>
              <th>Détail panneaux</th>
              <th class="num">Total</th>
              <th class="num">Part</th>
            </tr>
          </thead>
          <tbody>
            ${e.map((r)=>{let n=t>0?(r.total_wh/t*100).toFixed(1):"0.0",i=this.selectedUIDs.includes(r.uid);return o`
                <tr
                  class="row-click ${i?"selected":""}"
                  @click=${()=>this.toggleUID(r.uid)}
                >
                  <td class="mono">
                    <span class="dot-chip" style="display:inline-block;margin-right:6px;background:${this.colorForUID(r.uid)}"></span>
                    ${r.uid}
                  </td>
                  <td>${r.model||"DS3"}</td>
                  <td>${r.channels.map((s)=>`P${s.channel}: ${T(s.wh)}`).join(" · ")}</td>
                  <td class="num"><strong>${T(r.total_wh)}</strong></td>
                  <td class="num">${n} %</td>
                </tr>
              `})}
          </tbody>
        </table>
      </div>
    `}render(){let e=this.data?.available_months?.length?this.data.available_months:[this.ym],t=this.data?.available_years?.length?this.data.available_years:[this.year],r=this.data?.inverters??[],n=this.selectedUIDs.length>0?this.selectedUIDs:r.map((i)=>i.uid);return o`
      <div class="panel">
        <div class="head">
          <h2>Historique de production</h2>
          <div class="head-actions">
            <button class="btn secondary" @click=${()=>this.showGuide=!this.showGuide}>
              ${this.showGuide?"Masquer infos":"ⓘ Infos valeurs"}
            </button>
            <button class="btn secondary" @click=${this.exportCSV}>Exporter CSV</button>
          </div>
        </div>

        <div class="ds3-bar">
          <span class="ds3-title">Onduleurs :</span>
          <button
            class="ds3-chip ${this.selectedUIDs.length===0?"active":""}"
            @click=${()=>this.selectFleetOnly()}
          >Toute la flotte</button>
          <button
            class="ds3-chip ${r.length>0&&this.selectedUIDs.length===r.length?"active":""}"
            @click=${()=>this.selectAllDS3()}
          >Comparer les ${r.length} DS3</button>
          ${r.map((i)=>{let s=this.selectedUIDs.includes(i.uid);return o`<button
              class="ds3-chip ${s?"active":""}"
              @click=${()=>this.toggleUID(i.uid)}
            >
              <span class="dot-chip" style="background:${this.colorForUID(i.uid)}"></span>
              <span>${this.shortUID(i.uid)}</span>
            </button>`})}
        </div>

        <div class="tabs">
          <button class="tab ${this.tab==="day"?"active":""}" @click=${()=>this.selectTab("day")}>Jour (courbe)</button>
          <button class="tab ${this.tab==="month"?"active":""}" @click=${()=>this.selectTab("month")}>Mois</button>
          <button class="tab ${this.tab==="year"?"active":""}" @click=${()=>this.selectTab("year")}>Année</button>
          <button class="tab ${this.tab==="all"?"active":""}" @click=${()=>this.selectTab("all")}>Toutes années</button>
          <button class="tab ${this.tab==="custom"?"active":""}" @click=${()=>this.selectTab("custom")}>Période libre</button>
        </div>

        ${this.tab!=="day"?o`<div class="filters">
              <div class="filters-left">
                ${this.tab==="month"?o`<div class="field">
                      <label for="h-ym">Mois</label>
                      <select
                        id="h-ym"
                        .value=${this.ym}
                        @change=${(i)=>{this.ym=i.target.value,this.load()}}
                      >
                        ${e.map((i)=>o`<option value=${i} ?selected=${i===this.ym}>${i}</option>`)}
                      </select>
                    </div>`:c}

                ${this.tab==="year"?o`<div class="field">
                      <label for="h-yr">Année</label>
                      <select
                        id="h-yr"
                        .value=${this.year}
                        @change=${(i)=>{this.year=i.target.value,this.load()}}
                      >
                        ${t.map((i)=>o`<option value=${i} ?selected=${i===this.year}>${i}</option>`)}
                      </select>
                    </div>`:c}

                ${this.tab==="custom"?o`
                      <div class="field">
                        <label for="h-from">Du</label>
                        <input
                          id="h-from"
                          type="date"
                          .value=${this.fromDate}
                          @change=${(i)=>this.fromDate=i.target.value}
                        />
                      </div>
                      <div class="field">
                        <label for="h-to">Au</label>
                        <input
                          id="h-to"
                          type="date"
                          .value=${this.toDate}
                          @change=${(i)=>this.toDate=i.target.value}
                        />
                      </div>
                      <button class="btn" @click=${()=>void this.load()}>Afficher</button>
                    `:c}
              </div>

              <div class="tabs" style="margin:0;">
                ${this.tab==="custom"?o`<button
                      class="tab ${this.chartStyle==="detail"?"active":""}"
                      @click=${()=>this.chartStyle="detail"}
                    >Courbe détaillée</button>`:c}
                <button
                  class="tab ${this.chartStyle==="line"?"active":""}"
                  @click=${()=>this.chartStyle="line"}
                >Courbe énergie (Wh)</button>
                <button
                  class="tab ${this.chartStyle==="bar"?"active":""}"
                  @click=${()=>this.chartStyle="bar"}
                >Barres (Wh)</button>
              </div>
            </div>`:c}

        ${this.error?o`<div class="err">⚠ ${this.error}</div>`:c}
        ${this.loading?o`<div class="empty">Chargement…</div>`:c}

        ${!this.loading&&this.tab==="day"&&this.selectedUIDs.length===0?o`
              <div class="stats">
                <stat-card label="Aujourd'hui" value=${T(this.fleet?.today_wh??0)}></stat-card>
                <stat-card label="Ce mois" value=${T(this.fleet?.month_wh??0)}></stat-card>
                <stat-card label="Cette année" value=${T(this.fleet?.year_wh??0)}></stat-card>
              </div>
              ${this.renderFleetDayChart()}
            `:c}

        ${!this.loading&&this.tab==="day"&&this.selectedUIDs.length>0?this.renderMultiInverterDetailChart(this.selectedUIDs):c}

        ${!this.loading&&this.tab==="custom"&&this.chartStyle==="detail"?this.renderMultiInverterDetailChart(n):c}

        ${!this.loading&&this.tab!=="day"&&!(this.tab==="custom"&&this.chartStyle==="detail")?this.renderPeriodEnergyChart():c}
      </div>

      ${this.renderQuickGuide()}
      ${this.renderInverters()}
    `}}customElements.define("history-view",vr);class br extends v{static properties={inverter:{attribute:!1},pendingCap:{state:!0},busy:{state:!0},error:{state:!0}};constructor(){super();this.commit=async(e)=>{let t=Math.round(Number(e.target.value));if(!Number.isFinite(t)||t<=0)return;this.pendingCap=t,this.busy=!0,this.error="";try{let n=(await b.setPower({uid:this.inverter.uid,watts:t})).results?.[0];if(n&&!n.ok)this.error=n.error||"failed";else if(n)this.pendingCap=n.applied_watts}catch(r){this.error=r.message||"failed"}finally{this.busy=!1}};this.pendingCap=null,this.busy=!1,this.error=""}static styles=y`
    :host { display: inline-block; }
    .row { display: flex; align-items: center; gap: 6px; white-space: nowrap; }
    input {
      width: 76px;
      box-sizing: border-box;
      padding: 5px 7px;
      background: var(--bar-bg);
      border: 1px solid var(--border);
      border-radius: 6px;
      color: var(--text);
      font: inherit;
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
    input:focus { outline: none; border-color: var(--accent); }
    input:disabled { opacity: 0.6; }
    .max { color: var(--muted); font-variant-numeric: tabular-nums; }
    .err { color: var(--err); }
  `;render(){let e=this.inverter;if(!e)return c;let t=H(e);if(t<=0)return o`<span class="max">—</span>`;let r=this.pendingCap??de(e)??t;return o`
      <div class="row">
        <input
          type="number"
          min=${ue(e)}
          max=${t}
          step="10"
          .value=${String(Math.round(r))}
          ?disabled=${!e.online||this.busy}
          @change=${this.commit}
          title="output cap, watts"
        />
        <span class="max">/ ${Math.round(t)} W</span>
        ${this.error?o`<span class="err" title=${this.error}>⚠</span>`:c}
      </div>
    `}}customElements.define("cap-input",br);class xr extends v{static properties={busy:{attribute:!1},slow:{state:!0},serial:{state:!0}};constructor(){super();this.startScan=()=>{if(this.busy)return;this.dispatchEvent(new CustomEvent("scan",{detail:{slow:this.slow},bubbles:!0,composed:!0}))};this.onSerialInput=(e)=>{this.serial=e.target.value.replace(/\D/g,"").slice(0,12)};this.addById=()=>{if(this.busy||this.serial.length!==12)return;this.dispatchEvent(new CustomEvent("add",{detail:{serial:this.serial},bubbles:!0,composed:!0})),this.serial=""};this.busy=!1,this.slow=!1,this.serial=""}static styles=y`
    :host { display: block; }
    .panel { display: grid; gap: 16px; max-width: 520px; }
    fieldset { border: 1px solid var(--border); border-radius: 10px; padding: 14px 16px; margin: 0; }
    legend { color: var(--muted); font-size: 12px; padding: 0 6px; text-transform: uppercase; letter-spacing: 0.04em; }
    .row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
    .toggle { display: inline-flex; border: 1px solid var(--border); border-radius: 8px; overflow: hidden; }
    .toggle button {
      background: transparent; border: none; color: var(--muted);
      padding: 7px 16px; font: inherit; font-size: 13px; cursor: pointer;
    }
    .toggle button.sel { background: var(--accent); color: #04121a; font-weight: 600; }
    .warn {
      color: var(--err); font-size: 12px; background: color-mix(in srgb, var(--err) 12%, transparent);
      border: 1px solid color-mix(in srgb, var(--err) 40%, transparent);
      border-radius: 8px; padding: 8px 10px;
    }
    input.serial {
      background: var(--bar-bg); border: 1px solid var(--border); color: var(--text);
      border-radius: 8px; padding: 8px 11px; font: inherit; font-size: 14px;
      font-family: var(--mono); width: 170px; letter-spacing: 0.02em;
    }
    input.serial:focus { outline: none; border-color: var(--accent); }
    button.go {
      background: var(--accent); border: none; color: #04121a; border-radius: 8px;
      padding: 8px 18px; font-size: 14px; font-weight: 600; cursor: pointer; white-space: nowrap;
    }
    button.go:hover:not(:disabled) { filter: brightness(1.08); }
    button.go:disabled { opacity: 0.45; cursor: not-allowed; }
    .hint { font-size: 12px; color: var(--muted); }
  `;render(){let e=this.serial.length===12;return o`
      <div class="panel">
        <fieldset>
          <legend>Scan for inverters</legend>
          <div class="row">
            <div class="toggle" role="group" aria-label="Scan speed">
              <button
                class=${!this.slow?"sel":""}
                aria-pressed=${!this.slow}
                ?disabled=${this.busy}
                @click=${()=>this.slow=!1}
              >Fast</button>
              <button
                class=${this.slow?"sel":""}
                aria-pressed=${this.slow}
                ?disabled=${this.busy}
                @click=${()=>this.slow=!0}
              >Slow</button>
            </div>
            <button class="go" ?disabled=${this.busy} @click=${this.startScan}>
              ${this.busy?"Scanning…":"Scan"}
            </button>
          </div>
          ${this.slow?o`<p class="warn" role="alert">
                Slow scan sweeps the radio across ZigBee channels 11–26 on PAN 0xFFFF.
                This pauses telemetry for ~30 seconds while the module is off the
                operating PAN. Use for commissioning only.
              </p>`:o`<p class="hint">
                Fast scan solicits new inverters on PAN 0xFFFF on the current channel.
                Telemetry briefly pauses while the radio is parked for discovery.
              </p>`}
        </fieldset>

        <fieldset>
          <legend>Add by serial</legend>
          <div class="row">
            <input
              class="serial"
              inputmode="numeric"
              placeholder="12-digit serial"
              .value=${this.serial}
              ?disabled=${this.busy}
              @input=${this.onSerialInput}
              @keydown=${(t)=>{if(t.key==="Enter")this.addById()}}
            />
            <button class="go" ?disabled=${this.busy||!e} @click=${this.addById}>Add</button>
          </div>
          ${this.serial.length>0&&!e?o`<p class="hint">Serial must be exactly 12 digits (${this.serial.length}/12).</p>`:c}
        </fieldset>
      </div>
    `}}customElements.define("pairing-scan-panel",xr);var pi=["scan","bind","migrate","configure","rekey"],hi=["evict","delete"],yr={scan:"Scan",bind:"Bind",migrate:"Migrate",configure:"Configure",rekey:"Re-key",remove:"Remove",evict:"Evict",delete:"Delete",done:"Done",aborted:"Aborted",error:"Error"};class $r extends v{static properties={open:{attribute:!1},status:{attribute:!1},aborting:{attribute:!1}};constructor(){super();this.abort=()=>{this.dispatchEvent(new CustomEvent("abort",{bubbles:!0,composed:!0}))};this.close=()=>{this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))};this.open=!1,this.status=null,this.aborting=!1}static styles=y`
    :host { display: block; }
    .scrim {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.45);
      z-index: 40; display: none;
    }
    .scrim.open { display: block; }
    .drawer {
      position: fixed; top: 0; right: 0; bottom: 0; width: 420px; max-width: 92vw;
      background: var(--bg, #0c1116); border-left: 1px solid var(--border);
      box-shadow: -8px 0 30px rgba(0, 0, 0, 0.4);
      transform: translateX(100%); transition: transform 0.18s ease;
      z-index: 41; display: flex; flex-direction: column;
      box-sizing: border-box;
    }
    .scrim.open .drawer { transform: translateX(0); }
    header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 16px 18px; border-bottom: 1px solid var(--border);
    }
    header h2 { margin: 0; font-size: 16px; color: var(--text); }
    button.x {
      background: transparent; border: 1px solid var(--border); color: var(--muted);
      border-radius: 8px; padding: 4px 10px; font-size: 15px; line-height: 1; cursor: pointer;
    }
    button.x:disabled { opacity: 0.4; cursor: not-allowed; }
    .body { padding: 16px 18px; overflow-y: auto; display: grid; gap: 16px; }
    .stages { display: flex; gap: 6px; flex-wrap: wrap; }
    .stage {
      font-size: 11px; padding: 4px 9px; border-radius: 999px;
      border: 1px solid var(--border); color: var(--muted);
    }
    .stage.active { background: var(--accent); color: #04121a; border-color: var(--accent); font-weight: 600; }
    .stage.done { color: var(--ok); border-color: color-mix(in srgb, var(--ok) 50%, transparent); }
    .bar { height: 8px; border-radius: 999px; background: var(--bar-bg); overflow: hidden; }
    .bar > i { display: block; height: 100%; background: var(--accent); transition: width 0.2s ease; }
    .meta { font-size: 13px; color: var(--text); display: grid; gap: 4px; }
    .meta .muted { color: var(--muted); }
    .sweep { font-size: 12px; color: var(--muted); }
    .err { color: var(--err); font-size: 13px; }
    .ok { color: var(--ok); font-size: 13px; }
    .warn {
      color: var(--text); font-size: 13px; line-height: 1.45;
      border: 1px solid var(--err);
      background: color-mix(in srgb, var(--err) 12%, transparent);
      border-radius: 8px; padding: 10px 12px;
    }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th, td { text-align: left; padding: 6px 8px; border-bottom: 1px solid var(--border); }
    th { color: var(--muted); text-transform: uppercase; font-size: 10px; letter-spacing: 0.04em; }
    td.mono { font-family: var(--mono); }
    .actions { padding: 14px 18px; border-top: 1px solid var(--border); display: flex; gap: 12px; }
    button.abort {
      background: transparent; border: 1px solid var(--err); color: var(--err);
      border-radius: 8px; padding: 8px 16px; font-size: 13px; font-weight: 600; cursor: pointer;
    }
    button.abort:hover:not(:disabled) { background: color-mix(in srgb, var(--err) 14%, transparent); }
    button.abort:disabled { opacity: 0.4; cursor: not-allowed; }
    .empty { color: var(--muted); font-size: 13px; }
    @media (max-width: 480px) { .drawer { width: 100vw; } }
  `;stageClass(e,t,r){if(e===t)return"stage active";let n=r.indexOf(e);if(r.indexOf(t)>n&&n>=0)return"stage done";return"stage"}removeEvictFailed(e){if(e.op!=="remove"||e.stage!=="done")return!1;if(e.evicted)return!1;return(e.per_inverter??[]).some((t)=>t.state==="evict-failed")}render(){let e=this.status,t=ae(e),r=e?.stage??"",n=e?.total??0,i=e?.done??0,s=n>0?Math.min(100,Math.round(i/n*100)):t?0:0,l=e?.op==="remove"?hi:pi,u=e?this.removeEvictFailed(e):!1;return o`
      <div class="scrim ${this.open?"open":""}" @click=${(d)=>{if(d.target===d.currentTarget&&!t)this.close()}}>
        <aside class="drawer" role="dialog" aria-label="Pairing progress" aria-modal="true">
          <header>
            <h2>${e?.op?`Pairing: ${e.op}`:"Pairing"}</h2>
            <button class="x" aria-label="Close" ?disabled=${t} @click=${this.close}>✕</button>
          </header>
          <div class="body">
            ${!e||!e.op?o`<p class="empty">No pairing operation running.</p>`:o`
                  <div class="stages">
                    ${l.map((d)=>o`<span class=${this.stageClass(d,r,l)}>${yr[d]}</span>`)}
                  </div>

                  ${n>0?o`<div class="bar"><i style="width:${s}%"></i></div>
                        <div class="meta"><span class="muted">${i} / ${n} inverters</span></div>`:c}

                  <div class="meta">
                    <div><span class="muted">Stage:</span> ${yr[r]??r??"—"}</div>
                    ${e.current_serial?o`<div><span class="muted">Current:</span> ${e.current_serial}</div>`:c}
                    ${e.substep?o`<div><span class="muted">Step:</span> ${e.substep}</div>`:c}
                    ${e.message&&!u?o`<div class="muted">${e.message}</div>`:c}
                  </div>

                  ${u?o`<div class="warn" role="alert">
                        ⚠ ${e.message||"The inverter was deleted but could not be evicted — it may reappear if it calls in again. Re-run remove to evict it, or power it down."}
                      </div>`:c}

                  ${e.sweep?o`<div class="sweep">Channel ${e.sweep.chan} (sweep ${e.sweep.chan_lo}–${e.sweep.chan_hi}) — telemetry paused</div>`:c}

                  ${e.error?o`<div class="err">Error: ${e.error}</div>`:c}
                  ${r==="done"&&!u?o`<div class="ok">Completed.</div>`:c}
                  ${r==="aborted"?o`<div class="muted">Aborted.</div>`:c}

                  ${e.per_inverter&&e.per_inverter.length>0?o`<table>
                        <thead><tr><th>Serial</th><th>Addr</th><th>State</th><th>Link</th></tr></thead>
                        <tbody>
                          ${e.per_inverter.map((d)=>o`<tr>
                              <td class="mono">${d.serial}</td>
                              <td class="mono">${d.short_addr?d.short_addr.toString(16):"—"}</td>
                              <td>${d.state}</td>
                              <td>${d.encrypted===!0?"\uD83D\uDD12":d.encrypted===!1?"⚠":"—"}</td>
                            </tr>`)}
                        </tbody>
                      </table>`:c}
                `}
          </div>
          <div class="actions">
            <button class="abort" ?disabled=${!t||this.aborting} @click=${this.abort}>
              ${this.aborting?"Aborting…":"Safe abort"}
            </button>
          </div>
        </aside>
      </div>
    `}}customElements.define("pairing-progress-drawer",$r);class _r extends v{static properties={kind:{attribute:!0},subject:{attribute:!0},busy:{attribute:!1},actionError:{attribute:!1},value:{state:!0},password:{state:!0},pwdError:{state:!0},valueError:{state:!0},pwdBusy:{state:!0},force:{state:!0}};constructor(){super();this.onValueInput=(e)=>{if(this.value=e.target.value,this.valueError)this.valueError=""};this.onPasswordInput=(e)=>{if(this.password=e.target.value,this.pwdError)this.pwdError=""};this.onKey=(e)=>{if(e.key==="Enter")e.preventDefault(),this.submit();else if(e.key==="Escape")e.preventDefault(),this.cancel()};this.cancel=()=>{if(this.pwdBusy||this.busy)return;this.dispatchEvent(new CustomEvent("cancel",{bubbles:!0,composed:!0}))};this.onBackdrop=(e)=>{if(e.target===e.currentTarget)this.cancel()};this.stop=(e)=>e.stopPropagation();this.onForceToggle=(e)=>{this.force=e.target.checked};this.kind="rekey",this.subject="",this.busy=!1,this.actionError="",this.value="",this.password="",this.pwdError="",this.valueError="",this.pwdBusy=!1,this.force=!1}get hasValueField(){return this.kind!=="remove"}static styles=y`
    :host { display: contents; }
    .backdrop {
      position: fixed; inset: 0;
      background: rgba(0, 0, 0, 0.55);
      display: flex; align-items: center; justify-content: center;
      z-index: 1000;
    }
    .dialog {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 20px 22px;
      max-width: 460px;
      width: 92%;
      color: var(--text);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
      box-sizing: border-box;
    }
    .dialog h3 { margin: 0 0 10px; font-size: 15px; }
    .dialog p {
      margin: 0 0 14px; font-size: 13px; color: var(--muted); line-height: 1.45;
    }
    .dialog p.warn {
      color: var(--text);
      border: 1px solid var(--accent);
      background: color-mix(in srgb, var(--accent) 10%, transparent);
      border-radius: 8px;
      padding: 8px 10px;
      font-size: 12px;
      margin: 0 0 12px;
    }
    .dialog label {
      display: block; font-size: 12px; color: var(--muted);
      margin: 8px 0 6px;
    }
    .dialog label.check {
      display: flex; align-items: flex-start; gap: 8px;
      font-size: 12px; color: var(--text); line-height: 1.4;
      margin: 4px 0 12px; cursor: pointer;
    }
    .dialog label.check input { width: auto; margin-top: 1px; }
    .dialog strong { color: var(--text); font-family: var(--mono); }
    .dialog input {
      width: 100%;
      box-sizing: border-box;
      padding: 9px 11px;
      background: var(--bar-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--text);
      font: inherit;
    }
    .dialog .err {
      color: var(--err);
      border: 1px solid var(--err);
      background: color-mix(in srgb, var(--err) 12%, transparent);
      border-radius: 8px;
      padding: 8px 10px;
      font-size: 12px;
      margin-top: 10px;
    }
    .dialog .err-inline {
      color: var(--err); font-size: 12px; margin-top: 6px;
    }
    .dialog .row {
      display: flex; gap: 10px; justify-content: flex-end; margin-top: 16px;
    }
    .dialog button {
      padding: 8px 14px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .dialog button.primary {
      background: var(--accent); color: #04121a; border: none;
    }
    .dialog button.secondary {
      background: transparent; color: var(--muted); border: 1px solid var(--border);
    }
    .dialog button:disabled { opacity: 0.6; cursor: default; }
    @media (max-width: 480px) {
      .dialog { width: 96%; padding: 18px 16px; }
    }
  `;firstUpdated(){queueMicrotask(()=>{let e=this.shadowRoot,t=this.hasValueField?"#pcd_value":"#pcd_pwd";e?.querySelector(t)?.focus()})}validateValue(e){let t=e.trim();if(this.kind==="rekey"){if(!/^[0-9a-fA-F]{1,4}$/.test(t))return"PAN must be 1–4 hexadecimal digits.";return""}let r=Number(t);if(!Number.isInteger(r)||r<11||r>26)return"Channel must be an integer 11–26.";return""}async submit(){if(this.pwdBusy||this.busy)return;if(this.hasValueField){let e=this.validateValue(this.value);if(e){this.valueError=e,this.shadowRoot?.querySelector("#pcd_value")?.focus();return}}if(!this.password){this.pwdError="Password required.",this.shadowRoot?.querySelector("#pcd_pwd")?.focus();return}this.pwdBusy=!0,this.pwdError="";try{if(!await b.verifyPassword(this.password)){this.pwdError="Password is wrong.",this.shadowRoot?.querySelector("#pcd_pwd")?.focus();return}let t={value:this.value.trim(),force:this.force};this.dispatchEvent(new CustomEvent("confirm",{detail:t,bubbles:!0,composed:!0}))}catch(e){this.pwdError=e.message||"Verification failed."}finally{this.pwdBusy=!1}}renderRekey(){return o`
      <h3>Fleet re-key</h3>
      <p>
        Broadcasts a new PAN to every inverter (opcode 0x22) and moves the
        radio onto it. Telemetry pauses while the broadcast runs; on failure
        the old PAN is restored.
      </p>
      <p class="warn">
        Privileged action — your password is required to confirm.
      </p>
      <label for="pcd_value">New PAN (1–4 hex digits, e.g. 0DCE)</label>
      <input
        id="pcd_value"
        type="text"
        autocomplete="off"
        spellcheck="false"
        maxlength="4"
        placeholder="0DCE"
        .value=${this.value}
        @input=${this.onValueInput}
        @keydown=${this.onKey}
        ?disabled=${this.pwdBusy||this.busy}
      />
      ${this.valueError?o`<div class="err-inline">${this.valueError}</div>`:c}
    `}renderChannel(){return o`
      <h3>Change ZigBee channel</h3>
      <p>
        Migrates the whole fleet to a new RF channel: each inverter is hopped
        to the new channel, then the radio follows. Telemetry pauses while the
        radio moves.
      </p>
      <p class="warn">
        Not atomic — an inverter hops the instant it gets the command, so a
        partway failure can split the fleet across the old and new channels
        (the module rolls back, but already-hopped units stay on the new one).
        Re-running this same change-channel toward the new channel converges
        them. Privileged action — your password is required to confirm.
      </p>
      <label for="pcd_value">New channel (11–26)</label>
      <input
        id="pcd_value"
        type="number"
        min="11"
        max="26"
        step="1"
        inputmode="numeric"
        placeholder="20"
        .value=${this.value}
        @input=${this.onValueInput}
        @keydown=${this.onKey}
        ?disabled=${this.pwdBusy||this.busy}
      />
      ${this.valueError?o`<div class="err-inline">${this.valueError}</div>`:c}
    `}renderRemove(){let e=this.subject||"this inverter";return o`
      <h3>Remove inverter</h3>
      <p>
        Removes <strong>${e}</strong> from the fleet and deletes its stored
        telemetry, panels and lifetime energy. By default the unit is first
        evicted onto the rendezvous PAN 0xFFFF (best-effort) so it stops reporting
        here; if that fails it may reappear when it next calls in and you can
        re-run remove to evict it.
      </p>
      <label class="check">
        <input
          type="checkbox"
          .checked=${this.force}
          @change=${this.onForceToggle}
          ?disabled=${this.pwdBusy||this.busy}
        />
        This was a mistyped / never-live entry — just delete it, skip the radio
        evict.
      </label>
      <p class="warn">
        Privileged action — your password is required to confirm.
      </p>
    `}renderBody(){switch(this.kind){case"rekey":return this.renderRekey();case"channel":return this.renderChannel();case"remove":return this.renderRemove()}}render(){let e=this.kind==="rekey"?"Re-key fleet":this.kind==="channel"?"Change channel":"Remove inverter";return o`
      <div class="backdrop" @click=${this.onBackdrop}>
        <div class="dialog" role="dialog" aria-modal="true" @click=${this.stop}>
          ${this.renderBody()}
          <label for="pcd_pwd">Password</label>
          <input
            id="pcd_pwd"
            type="password"
            autocomplete="current-password"
            .value=${this.password}
            @input=${this.onPasswordInput}
            @keydown=${this.onKey}
            ?disabled=${this.pwdBusy||this.busy}
          />
          ${this.pwdError?o`<div class="err">${this.pwdError}</div>`:c}
          ${this.actionError&&!this.pwdError?o`<div class="err">${this.actionError}</div>`:c}
          <div class="row">
            <button
              class="secondary"
              type="button"
              @click=${this.cancel}
              ?disabled=${this.pwdBusy||this.busy}
            >
              Cancel
            </button>
            <button
              class="primary"
              type="button"
              @click=${()=>void this.submit()}
              ?disabled=${this.pwdBusy||this.busy}
            >
              ${this.pwdBusy?"Verifying…":this.busy?"Working…":e}
            </button>
          </div>
        </div>
      </div>
    `}}customElements.define("password-confirm-dialog",_r);class wr extends v{static properties={fleet:{attribute:!1},names:{attribute:!1},status:{state:!0},drawerOpen:{state:!0},busy:{state:!0},aborting:{state:!0},notice:{state:!0},privilegedDialog:{state:!0},privilegedError:{state:!0},removeUid:{state:!0},legBusy:{state:!0}};constructor(){super();this.pollTimer=null;this.onScan=async(e)=>{let{slow:t}=e.detail;if(t&&!confirm("Slow scan sweeps ZigBee channels 11–26 on PAN 0xFFFF and pauses fleet "+"telemetry for ~30 seconds. Continue?"))return;this.busy=!0,this.notice="";try{let r=await b.pairingScan({slow:t});if(!r.ok)throw Error(r.error||"scan rejected");this.applyResp(r.status)}catch(r){this.notice=String(r.message||r)}finally{this.busy=!1}};this.onAdd=async(e)=>{let{serial:t}=e.detail;this.busy=!0,this.notice="";try{let r=await b.pairingAdd(t);if(!r.ok)throw Error(r.error||"add rejected");this.applyResp(r.status)}catch(r){this.notice=String(r.message||r)}finally{this.busy=!1}};this.onReplace=async(e)=>{let t=prompt(`Replace inverter ${e}.

Enter the replacement's 12-digit serial, or leave blank to scan for it. The new unit inherits this one's grid profile, power cap and array slot.`);if(t===null)return;let r=t.replace(/\D/g,"");if(r!==""&&r.length!==12){this.notice="Replacement serial must be 12 digits (or blank to scan).";return}this.busy=!0,this.notice="";try{let n=await b.pairingReplace(e,r);if(!n.ok)throw Error(n.error||"replace rejected");this.applyResp(n.status)}catch(n){this.notice=String(n.message||n)}finally{this.busy=!1}};this.onRekey=()=>{this.notice="",this.privilegedError="",this.privilegedDialog="rekey"};this.onChangeChannel=()=>{this.notice="",this.privilegedError="",this.privilegedDialog="channel"};this.onRemove=(e)=>{this.notice="",this.privilegedError="",this.removeUid=e,this.privilegedDialog="remove"};this.onPrivilegedCancel=()=>{if(this.busy)return;this.privilegedDialog="",this.privilegedError="",this.removeUid=""};this.onPrivilegedConfirm=async(e)=>{let t=this.privilegedDialog;if(!t)return;let{value:r,force:n}=e.detail;this.busy=!0,this.privilegedError="",this.notice="";try{let i;if(t==="rekey")i=await b.pairingRekey(r,0);else if(t==="channel")i=await b.pairingChangeChannel(Number(r));else i=await b.pairingRemove(this.removeUid,n??!1);if(!i.ok){let s=i.error||(t==="rekey"?"re-key rejected":t==="channel"?"channel change rejected":"remove rejected");throw Error(s)}this.privilegedDialog="",this.privilegedError="",this.removeUid="",this.applyResp(i.status)}catch(i){this.privilegedError=String(i.message||i)}finally{this.busy=!1}};this.onAbort=async()=>{this.aborting=!0;try{let e=await b.pairingAbort();this.status=e.status??this.status}catch(e){this.notice=String(e.message||e)}finally{this.aborting=!1,this.fetchStatus()}};this.onCloseDrawer=()=>{if(ae(this.status))return;this.drawerOpen=!1};this.fleet=null,this.names={},this.status=null,this.drawerOpen=!1,this.busy=!1,this.aborting=!1,this.notice="",this.privilegedDialog="",this.privilegedError="",this.removeUid="",this.legBusy=!1}async setLeg(e,t){let r=this.fleet?.inverters.find((n)=>n.uid===e);if(!r||r.phase===t||this.legBusy)return;this.legBusy=!0;try{await b.setInverterPhase(e,t),r.phase=t,this.notice=""}catch(n){this.notice=`Grid leg: ${String(n.message||n)}`}finally{this.legBusy=!1}}connectedCallback(){super.connectedCallback(),this.fetchStatus()}disconnectedCallback(){super.disconnectedCallback(),this.stopPoll()}rename(e,t){let r=t.target.value;this.dispatchEvent(new CustomEvent("rename",{detail:{uid:e,name:r},bubbles:!0,composed:!0}))}encBadge(e){if(e===!0)return o`<span class="enc enc-ok" title="AES-encrypted link">🔒 AES</span>`;if(e===!1)return o`<span class="enc enc-warn" title="Plaintext link — misconfigured or foreign unit">⚠ plaintext</span>`;return o`<span class="enc enc-unknown" title="Encryption state unknown">—</span>`}async fetchStatus(){try{let e=await b.pairingStatus();if(this.status=e.status??null,ae(this.status))this.drawerOpen=!0,this.startPoll();else this.stopPoll()}catch{}}startPoll(){if(this.pollTimer)return;this.pollTimer=setInterval(()=>void this.fetchStatus(),1000)}stopPoll(){if(this.pollTimer)clearInterval(this.pollTimer);this.pollTimer=null}applyResp(e){if(this.status=e??null,this.drawerOpen=!0,ae(this.status))this.startPoll()}static styles=y`
    :host { display: block; }
    .controls {
      display: flex; align-items: flex-start; justify-content: space-between;
      gap: 16px; flex-wrap: wrap; margin-bottom: 20px;
    }
    .rekey {
      display: flex; flex-direction: column; gap: 6px; align-items: flex-end;
    }
    button.rekey-btn {
      background: transparent; border: 1px solid var(--err); color: var(--err);
      border-radius: 8px; padding: 8px 16px; font-size: 13px; font-weight: 600; cursor: pointer;
      white-space: nowrap;
    }
    button.rekey-btn:hover:not(:disabled) { background: color-mix(in srgb, var(--err) 12%, transparent); }
    button.rekey-btn:disabled { opacity: 0.45; cursor: not-allowed; }
    .rekey .hint { font-size: 11px; color: var(--muted); max-width: 220px; text-align: right; }
    .notice {
      color: var(--err); font-size: 13px; margin-bottom: 16px;
      border: 1px solid color-mix(in srgb, var(--err) 40%, transparent);
      border-radius: 8px; padding: 8px 10px;
    }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid var(--border); }
    th { color: var(--muted); text-transform: uppercase; font-size: 11px; letter-spacing: 0.04em; }
    td { color: var(--text); }
    .uid { font-family: var(--mono); color: var(--muted); font-size: 11px; }
    .name-in {
      background: transparent;
      border: 1px solid transparent;
      border-radius: 6px;
      color: var(--text);
      font: inherit;
      padding: 3px 6px;
      width: 150px;
    }
    .name-in:hover { border-color: var(--border); }
    .name-in:focus { outline: none; border-color: var(--accent); background: var(--bar-bg); }
    .dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; margin-right: 6px; }
    .dot.on { background: var(--ok); }
    .dot.off { background: var(--muted); }
    .num { text-align: right; font-variant-numeric: tabular-nums; }
    .capcell { white-space: nowrap; }
    .fw { font-variant-numeric: tabular-nums; color: var(--muted); }
    .fault { color: var(--err); }
    .empty { color: var(--muted); padding: 32px; text-align: center; }
    .enc { font-size: 11px; white-space: nowrap; }
    .enc-ok { color: var(--ok); }
    .enc-warn { color: var(--err); }
    .enc-unknown { color: var(--muted); }
    .legbtns { display: inline-flex; gap: 3px; white-space: nowrap; }
    .legbtn {
      background: var(--bar-bg);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 5px;
      padding: 2px 7px;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
    }
    .legbtn.sel {
      background: color-mix(in srgb, var(--accent) 20%, transparent);
      color: var(--accent);
      border-color: color-mix(in srgb, var(--accent) 55%, transparent);
    }
    .legbtn:disabled { opacity: 0.5; cursor: default; }
    .three { color: var(--muted); font-size: 11px; white-space: nowrap; }
    button.replace {
      background: transparent;
      border: 1px solid var(--border);
      color: var(--muted);
      border-radius: 6px;
      padding: 4px 10px;
      font-size: 12px;
      cursor: pointer;
      white-space: nowrap;
    }
    button.replace:hover { color: var(--text); border-color: var(--muted); }
    td.actions { white-space: nowrap; }
    td.actions button + button { margin-left: 6px; }
    button.remove {
      background: transparent;
      border: 1px solid var(--err);
      color: var(--err);
      border-radius: 6px;
      padding: 4px 10px;
      font-size: 12px;
      cursor: pointer;
      white-space: nowrap;
    }
    button.remove:hover:not(:disabled) { background: color-mix(in srgb, var(--err) 12%, transparent); }
    button.remove:disabled { opacity: 0.45; cursor: not-allowed; }
  `;renderTable(){let e=this.fleet;if(!e||e.inverters.length===0)return o`<div class="empty">No inverters discovered yet.</div>`;return o`
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Inverter ID</th><th>Name</th><th>Model</th><th>Firmware</th><th>Status</th>
              <th>Encryption</th>
              <th class="num">Output</th><th class="num">Load</th><th>Output cap</th>
              <th class="num">Grid</th><th class="num">Freq</th><th class="num">Temp</th>
              <th>Grid leg</th>
              <th class="num">Panels</th><th class="num">Faults</th><th></th>
            </tr>
          </thead>
          <tbody>
            ${e.inverters.map((t)=>{let r=t.faults?Object.values(t.faults).filter(Boolean).length:0;return o`<tr>
                <td class="uid">${t.uid}</td>
                <td>
                  <input
                    class="name-in"
                    .value=${this.names?.[t.uid]??""}
                    placeholder="add a name"
                    @change=${(n)=>this.rename(t.uid,n)}
                  />
                </td>
                <td>${t.model||"—"}</td>
                <td class="fw">${t.sw_version||"—"}</td>
                <td>
                  <span class="dot ${t.online?"on":"off"}"></span>${t.online?"online":"offline"}
                </td>
                <td>${this.encBadge(t.encrypted)}</td>
                <td class="num">${M(t.active_power_w)} / ${M(t.nameplate_w)}</td>
                <td class="num">${ce(t.load_pct)}</td>
                <td class="capcell"><cap-input .inverter=${t}></cap-input></td>
                <td class="num">${Ee(t.grid_v)}</td>
                <td class="num">${Ue(t.freq_hz)}</td>
                <td class="num">${Fe(t.temperature_c)}</td>
                <td>
                  ${t.three_phase?o`<span class="three">3-phase</span>`:o`<span class="legbtns">
                        ${[1,2,3].map((n)=>o`<button
                            class="legbtn ${t.phase===n?"sel":""}"
                            ?disabled=${this.legBusy}
                            title="Assign this inverter to grid leg L${n}"
                            @click=${()=>this.setLeg(t.uid,n)}
                          >
                            L${n}
                          </button>`)}
                      </span>`}
                </td>
                <td class="num">${t.panels?.length??0}</td>
                <td class="num ${r?"fault":""}">${r||"—"}</td>
                <td class="actions">
                  <button class="replace" title="Replace this inverter with a new unit"
                    ?disabled=${this.busy}
                    @click=${()=>this.onReplace(t.uid)}>Replace</button>
                  <button class="remove" title="Remove this inverter from the fleet"
                    ?disabled=${this.busy}
                    @click=${()=>this.onRemove(t.uid)}>Remove</button>
                </td>
              </tr>`})}
          </tbody>
        </table>
      </div>
    `}render(){return o`
      <div class="controls">
        <pairing-scan-panel
          .busy=${this.busy}
          @scan=${this.onScan}
          @add=${this.onAdd}
        ></pairing-scan-panel>
        <div class="rekey">
          <button class="rekey-btn" ?disabled=${this.busy} @click=${this.onRekey}>Fleet re-key…</button>
          <span class="hint">Broadcasts a new PAN to the whole fleet. Confirmation required.</span>
          <button class="rekey-btn" ?disabled=${this.busy} @click=${this.onChangeChannel}>Change ZigBee channel…</button>
          <span class="hint">Migrates the whole fleet to a new RF channel. Confirmation required.</span>
        </div>
      </div>

      ${this.notice?o`<div class="notice" role="alert">${this.notice}</div>`:c}

      ${this.renderTable()}

      <pairing-progress-drawer
        .open=${this.drawerOpen}
        .status=${this.status}
        .aborting=${this.aborting}
        @abort=${this.onAbort}
        @close=${this.onCloseDrawer}
      ></pairing-progress-drawer>

      ${this.privilegedDialog?o`<password-confirm-dialog
            .kind=${this.privilegedDialog}
            .subject=${this.removeUid}
            .busy=${this.busy}
            .actionError=${this.privilegedError}
            @confirm=${this.onPrivilegedConfirm}
            @cancel=${this.onPrivilegedCancel}
          ></password-confirm-dialog>`:c}
    `}}customElements.define("inverters-view",wr);class kr extends v{static properties={events:{attribute:!1}};constructor(){super();this.events=[]}static styles=y`
    :host { display: block; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { text-align: left; padding: 9px 12px; border-bottom: 1px solid var(--border); vertical-align: top; }
    th { color: var(--muted); text-transform: uppercase; font-size: 11px; letter-spacing: 0.04em; }
    td { color: var(--text); }
    .time { color: var(--muted); white-space: nowrap; font-variant-numeric: tabular-nums; }
    .uid { font-family: var(--mono); color: var(--muted); font-size: 12px; }
    .by { color: var(--accent); font-size: 12px; white-space: nowrap; }
    .detail { color: var(--muted); }
    .sev {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      border-radius: 999px;
      padding: 1px 8px;
      border: 1px solid var(--border);
    }
    .sev.info { color: var(--muted); }
    .sev.warn { color: var(--warn); border-color: var(--warn); }
    .sev.err { color: var(--err); border-color: var(--err); }
    .empty { color: var(--muted); padding: 32px; text-align: center; }
  `;render(){if(!this.events||this.events.length===0)return o`<div class="empty">No events recorded.</div>`;return o`
      <table>
        <thead>
          <tr><th>Time</th><th>Severity</th><th>Event</th><th>By</th><th>Inverter</th><th>Detail</th></tr>
        </thead>
        <tbody>
          ${this.events.map((e)=>o`<tr>
              <td class="time">${le(e.ts_ms)}</td>
              <td><span class="sev ${ar(e.severity)}">${e.severity}</span></td>
              <td>${mt(e.kind)}</td>
              <td class="by">${e.by||"—"}</td>
              <td class="uid">${e.inverter_uid||"—"}</td>
              <td class="detail">${e.detail||(e.raw_hex?e.raw_hex:c)}</td>
            </tr>`)}
        </tbody>
      </table>
    `}}customElements.define("events-table",kr);var mi=30000,fi=86400000,gi=100;class zr extends v{static properties={fleet:{attribute:!1},recent:{state:!0},recentLoading:{state:!0},recentError:{state:!0}};constructor(){super();this.timer=null;this.fleet=null,this.recent=[],this.recentLoading=!1,this.recentError=""}static styles=y`
    :host { display: block; }
    .row {
      display: flex;
      align-items: center;
      gap: 12px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-left-width: 3px;
      border-radius: 8px;
      padding: 12px 14px;
      margin-bottom: 8px;
    }
    .row.fault { border-left-color: var(--err); }
    .row.warning { border-left-color: var(--warn); }
    .sev {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      width: 64px;
    }
    .row.fault .sev { color: var(--err); }
    .row.warning .sev { color: var(--warn); }
    .label { color: var(--text); flex: 1; }
    .uid { font-family: var(--mono); color: var(--muted); font-size: 12px; }
    .ok { color: var(--muted); padding: 32px; text-align: center; }
    .ok .big { color: var(--ok); font-size: 16px; }

    .section { margin-top: 24px; }
    .section h3 {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--muted);
      margin: 0 0 10px 2px;
      font-weight: 600;
    }
    .section .err { color: var(--muted); font-size: 12px; margin: 0 2px 8px; }
    .panel { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }
    .empty { color: var(--muted); padding: 24px; text-align: center; font-size: 13px; }
  `;connectedCallback(){super.connectedCallback(),this.loadRecent(),this.timer=setInterval(()=>void this.loadRecent(),mi)}disconnectedCallback(){if(super.disconnectedCallback(),this.timer)clearInterval(this.timer),this.timer=null}updated(e){if(e.has("fleet"))this.loadRecent()}async loadRecent(){this.recentLoading=!0;try{let e=await b.events({kind:"fault_raised",since_ms:Date.now()-fi,limit:gi});this.recent=e.events??[],this.recentError=e.error??""}catch(e){this.recentError=e.message||"failed to load events"}finally{this.recentLoading=!1}}alarms(){let e=[];for(let t of this.fleet?.inverters??[]){for(let r of je(t.faults))e.push({uid:t.uid,model:t.model,label:r,severity:"fault"});if(!t.online)e.push({uid:t.uid,model:t.model,label:"Inverter offline",severity:"warning"})}return e}renderLive(){let e=this.alarms();if(e.length===0)return o`<div class="ok"><div class="big">✓ No active alarms</div><div>All inverters reporting healthy.</div></div>`;return o`${e.map((t)=>o`<div class="row ${t.severity}">
        <span class="sev">${t.severity}</span>
        <span class="label">${t.label} <span style="color:var(--muted)">· ${t.model||"?"}</span></span>
        <span class="uid">${t.uid}</span>
      </div>`)}`}renderRecent(){return o`
      <section class="section">
        <h3>Recent (24h)</h3>
        ${this.recentError?o`<div class="err">⚠ ${this.recentError}</div>`:c}
        ${this.recent.length===0?o`<div class="panel"><div class="empty">No fault events in the last 24h.</div></div>`:o`<div class="panel"><events-table .events=${this.recent}></events-table></div>`}
      </section>
    `}render(){return o`${this.renderLive()}${this.renderRecent()}`}}customElements.define("alarms-view",zr);class Er extends v{static properties={events:{state:!0},error:{state:!0},loading:{state:!0}};constructor(){super();this.timer=null;this.events=[],this.error="",this.loading=!1}static styles=y`
    :host { display: block; }
    .bar { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
    .count { color: var(--muted); font-size: 13px; }
    button {
      background: transparent;
      border: 1px solid var(--border);
      color: var(--muted);
      border-radius: 8px;
      padding: 6px 12px;
      font-size: 13px;
      cursor: pointer;
    }
    button:hover { color: var(--text); border-color: var(--muted); }
    .err { color: var(--err); font-size: 13px; margin-bottom: 12px; }
    .panel { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }
  `;connectedCallback(){super.connectedCallback(),this.load(),this.timer=setInterval(()=>void this.load(),15000)}disconnectedCallback(){if(super.disconnectedCallback(),this.timer)clearInterval(this.timer);this.timer=null}async load(){this.loading=!0;try{let e=await b.events({limit:200});this.events=e.events??[],this.error=e.error??""}catch(e){this.error=e.message}finally{this.loading=!1}}render(){return o`
      <div class="bar">
        <span class="count">${this.events.length} event(s)${this.loading?" · refreshing…":""}</span>
        <button @click=${()=>void this.load()}>Refresh</button>
      </div>
      ${this.error?o`<div class="err">⚠ ${this.error}</div>`:c}
      <div class="panel"><events-table .events=${this.events}></events-table></div>
    `}}customElements.define("events-view",Er);var Sr;function C(e,t,r){function n(l,u){if(!l._zod)Object.defineProperty(l,"_zod",{value:{def:u,constr:a,traits:new Set},enumerable:!1});if(l._zod.traits.has(e))return;l._zod.traits.add(e),t(l,u);let d=a.prototype,p=Object.keys(d);for(let h=0;h<p.length;h++){let m=p[h];if(!(m in l))l[m]=d[m].bind(l)}}let i=r?.Parent??Object;class s extends i{}Object.defineProperty(s,"name",{value:e});function a(l){var u;let d=r?.Parent?new s:this;n(d,l),(u=d._zod).deferred??(u.deferred=[]);for(let p of d._zod.deferred)p();return d}return Object.defineProperty(a,"init",{value:n}),Object.defineProperty(a,Symbol.hasInstance,{value:(l)=>{if(r?.Parent&&l instanceof r.Parent)return!0;return l?._zod?.traits?.has(e)}}),Object.defineProperty(a,"name",{value:e}),a}var Zs=Symbol("zod_brand");class G extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class gt extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`);this.name="ZodEncodeError"}}(Sr=globalThis).__zod_globalConfig??(Sr.__zod_globalConfig={});var ft=globalThis.__zod_globalConfig;function pe(e){if(e)Object.assign(ft,e);return ft}function Cr(e,t){if(typeof t==="bigint")return t.toString();return t}function Ir(e){return{get value(){{let r=e();return Object.defineProperty(this,"value",{value:r}),r}throw Error("cached value already set")}}}function Tr(e){return e===null||e===void 0}function Mr(e){let t=e.startsWith("^")?1:0,r=e.endsWith("$")?e.length-1:e.length;return e.slice(t,r)}var Pr=Symbol("evaluating");function j(e,t,r){let n=void 0;Object.defineProperty(e,t,{get(){if(n===Pr)return;if(n===void 0)n=Pr,n=r();return n},set(i){Object.defineProperty(e,t,{value:i})},configurable:!0})}var bt="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function Zr(e){return typeof e==="object"&&e!==null&&!Array.isArray(e)}function xt(e,t,r){let n=new e._zod.constr(t??e._zod.def);if(!t||r?.parent)n._zod.parent=e;return n}function K(e){let t=e;if(!t)return{};if(typeof t==="string")return{error:()=>t};if(t?.message!==void 0){if(t?.error!==void 0)throw Error("Cannot specify both `message` and `error` params");t.error=t.message}if(delete t.message,typeof t.error==="string")return{...t,error:()=>t.error};return t}function Ar(e){return Object.keys(e).filter((t)=>e[t]._zod.optin==="optional"&&e[t]._zod.optout==="optional")}var vi={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-340282346638528860000000000000000000000,340282346638528860000000000000000000000],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]};function Pe(e,t=0){if(e.aborted===!0)return!0;for(let r=t;r<e.issues.length;r++)if(e.issues[r]?.continue!==!0)return!0;return!1}function Dr(e,t=0){if(e.aborted===!0)return!0;for(let r=t;r<e.issues.length;r++)if(e.issues[r]?.continue===!1)return!0;return!1}function We(e,t){return t.map((r)=>{var n;return(n=r).path??(n.path=[]),r.path.unshift(e),r})}function He(e){return typeof e==="string"?e:e?.message}function he(e,t,r){let n=e.message?e.message:He(e.inst?._zod.def?.error?.(e))??He(t?.error?.(e))??He(r.customError?.(e))??He(r.localeError?.(e))??"Invalid input",{inst:i,continue:s,input:a,...l}=e;if(l.path??(l.path=[]),l.message=n,t?.reportInput)l.input=a;return l}function Rr(e){if(Array.isArray(e))return"array";if(typeof e==="string")return"string";return"unknown"}var Or=(e,t)=>{e.name="$ZodError",Object.defineProperty(e,"_zod",{value:e._zod,enumerable:!1}),Object.defineProperty(e,"issues",{value:t,enumerable:!1}),e.message=JSON.stringify(t,Cr,2),Object.defineProperty(e,"toString",{value:()=>e.message,enumerable:!1})},Nr=C("$ZodError",Or),Ce=C("$ZodError",Or,{Parent:Error});var xi=(e)=>(t,r,n,i)=>{let s=n?{...n,async:!1}:{async:!1},a=t._zod.run({value:r,issues:[]},s);if(a instanceof Promise)throw new G;if(a.issues.length){let l=new(i?.Err??e)(a.issues.map((u)=>he(u,s,pe())));throw bt(l,i?.callee),l}return a.value},qe=xi(Ce),yi=(e)=>async(t,r,n,i)=>{let s=n?{...n,async:!0}:{async:!0},a=t._zod.run({value:r,issues:[]},s);if(a instanceof Promise)a=await a;if(a.issues.length){let l=new(i?.Err??e)(a.issues.map((u)=>he(u,s,pe())));throw bt(l,i?.callee),l}return a.value},Ge=yi(Ce),$i=(e)=>(t,r,n)=>{let i=n?{...n,async:!1}:{async:!1},s=t._zod.run({value:r,issues:[]},i);if(s instanceof Promise)throw new G;return s.issues.length?{success:!1,error:new(e??Nr)(s.issues.map((a)=>he(a,i,pe())))}:{success:!0,data:s.value}},ne=$i(Ce),_i=(e)=>async(t,r,n)=>{let i=n?{...n,async:!0}:{async:!0},s=t._zod.run({value:r,issues:[]},i);if(s instanceof Promise)s=await s;return s.issues.length?{success:!1,error:new e(s.issues.map((a)=>he(a,i,pe())))}:{success:!0,data:s.value}},Ie=_i(Ce);var wi="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",ki=new RegExp(`^${wi}$`);var Lr=(e)=>{let t=e?`[\\s\\S]{${e?.minimum??0},${e?.maximum??""}}`:"[\\s\\S]*";return new RegExp(`^${t}$`)};var Ur=/^-?\d+(?:\.\d+)?$/;var fe=C("$ZodCheck",(e,t)=>{var r;e._zod??(e._zod={}),e._zod.def=t,(r=e._zod).onattach??(r.onattach=[])});var Br=C("$ZodCheckMinLength",(e,t)=>{var r;fe.init(e,t),(r=e._zod.def).when??(r.when=(n)=>{let i=n.value;return!Tr(i)&&i.length!==void 0}),e._zod.onattach.push((n)=>{let i=n._zod.bag.minimum??Number.NEGATIVE_INFINITY;if(t.minimum>i)n._zod.bag.minimum=t.minimum}),e._zod.check=(n)=>{let i=n.value;if(i.length>=t.minimum)return;let a=Rr(i);n.issues.push({origin:a,code:"too_small",minimum:t.minimum,inclusive:!0,input:i,inst:e,continue:!t.abort})}});var Ei=C("$ZodCheckStringFormat",(e,t)=>{var r,n;if(fe.init(e,t),e._zod.onattach.push((i)=>{let s=i._zod.bag;if(s.format=t.format,t.pattern)s.patterns??(s.patterns=new Set),s.patterns.add(t.pattern)}),t.pattern)(r=e._zod).check??(r.check=(i)=>{if(t.pattern.lastIndex=0,t.pattern.test(i.value))return;i.issues.push({origin:"string",code:"invalid_format",format:t.format,input:i.value,...t.pattern?{pattern:t.pattern.toString()}:{},inst:e,continue:!t.abort})});else(n=e._zod).check??(n.check=()=>{})}),jr=C("$ZodCheckRegex",(e,t)=>{Ei.init(e,t),e._zod.check=(r)=>{if(t.pattern.lastIndex=0,t.pattern.test(r.value))return;r.issues.push({origin:"string",code:"invalid_format",format:"regex",input:r.value,pattern:t.pattern.toString(),inst:e,continue:!t.abort})}});var Vr=C("$ZodCheckOverwrite",(e,t)=>{fe.init(e,t),e._zod.check=(r)=>{r.value=t.tx(r.value)}});var Hr={major:4,minor:4,patch:3};var X=C("$ZodType",(e,t)=>{var r;e??(e={}),e._zod.def=t,e._zod.bag=e._zod.bag||{},e._zod.version=Hr;let n=[...e._zod.def.checks??[]];if(e._zod.traits.has("$ZodCheck"))n.unshift(e);for(let i of n)for(let s of i._zod.onattach)s(e);if(n.length===0)(r=e._zod).deferred??(r.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{let i=(a,l,u)=>{let d=Pe(a),p;for(let h of l){if(h._zod.def.when){if(Dr(a))continue;if(!h._zod.def.when(a))continue}else if(d)continue;let m=a.issues.length,f=h._zod.check(a);if(f instanceof Promise&&u?.async===!1)throw new G;if(p||f instanceof Promise)p=(p??Promise.resolve()).then(async()=>{if(await f,a.issues.length===m)return;if(!d)d=Pe(a,m)});else{if(a.issues.length===m)continue;if(!d)d=Pe(a,m)}}if(p)return p.then(()=>a);return a},s=(a,l,u)=>{if(Pe(a))return a.aborted=!0,a;let d=i(l,n,u);if(d instanceof Promise){if(u.async===!1)throw new G;return d.then((p)=>e._zod.parse(p,u))}return e._zod.parse(d,u)};e._zod.run=(a,l)=>{if(l.skipChecks)return e._zod.parse(a,l);if(l.direction==="backward"){let d=e._zod.parse({value:a.value,issues:[]},{...l,skipChecks:!0});if(d instanceof Promise)return d.then((p)=>s(p,a,l));return s(d,a,l)}let u=e._zod.parse(a,l);if(u instanceof Promise){if(l.async===!1)throw new G;return u.then((d)=>i(d,n,l))}return i(u,n,l)}}j(e,"~standard",()=>({validate:(i)=>{try{let s=ne(e,i);return s.success?{value:s.data}:{issues:s.error?.issues}}catch(s){return Ie(e,i).then((a)=>a.success?{value:a.data}:{issues:a.error?.issues})}},vendor:"zod",version:1}))}),Gr=C("$ZodString",(e,t)=>{X.init(e,t),e._zod.pattern=[...e?._zod.bag?.patterns??[]].pop()??Lr(e._zod.bag),e._zod.parse=(r,n)=>{if(t.coerce)try{r.value=String(r.value)}catch(i){}if(typeof r.value==="string")return r;return r.issues.push({expected:"string",code:"invalid_type",input:r.value,inst:e}),r}});var Kr=C("$ZodNumber",(e,t)=>{X.init(e,t),e._zod.pattern=e._zod.bag.pattern??Ur,e._zod.parse=(r,n)=>{if(t.coerce)try{r.value=Number(r.value)}catch(a){}let i=r.value;if(typeof i==="number"&&!Number.isNaN(i)&&Number.isFinite(i))return r;let s=typeof i==="number"?Number.isNaN(i)?"NaN":!Number.isFinite(i)?"Infinity":void 0:void 0;return r.issues.push({expected:"number",code:"invalid_type",input:i,inst:e,...s?{received:s}:{}}),r}});function Wr(e,t,r){if(e.issues.length)t.issues.push(...We(r,e.issues));t.value[r]=e.value}var Xr=C("$ZodArray",(e,t)=>{X.init(e,t),e._zod.parse=(r,n)=>{let i=r.value;if(!Array.isArray(i))return r.issues.push({expected:"array",code:"invalid_type",input:i,inst:e}),r;r.value=Array(i.length);let s=[];for(let a=0;a<i.length;a++){let l=i[a],u=t.element._zod.run({value:l,issues:[]},n);if(u instanceof Promise)s.push(u.then((d)=>Wr(d,r,a)));else Wr(u,r,a)}if(s.length)return Promise.all(s).then(()=>r);return r}});function Xe(e,t,r,n,i,s){let a=r in n;if(e.issues.length){if(i&&s&&!a)return;t.issues.push(...We(r,e.issues))}if(!a&&!i){if(!e.issues.length)t.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[r]});return}if(e.value===void 0){if(a)t.value[r]=void 0}else t.value[r]=e.value}function Ci(e){let t=Object.keys(e.shape);for(let n of t)if(!e.shape?.[n]?._zod?.traits?.has("$ZodType"))throw Error(`Invalid element at key "${n}": expected a Zod schema`);let r=Ar(e.shape);return{...e,keys:t,keySet:new Set(t),numKeys:t.length,optionalKeys:new Set(r)}}function Ii(e,t,r,n,i,s){let a=[],l=i.keySet,u=i.catchall._zod,d=u.def.type,p=u.optin==="optional",h=u.optout==="optional";for(let m in t){if(m==="__proto__")continue;if(l.has(m))continue;if(d==="never"){a.push(m);continue}let f=u.run({value:t[m],issues:[]},n);if(f instanceof Promise)e.push(f.then((_)=>Xe(_,r,m,t,p,h)));else Xe(f,r,m,t,p,h)}if(a.length)r.issues.push({code:"unrecognized_keys",keys:a,input:t,inst:s});if(!e.length)return r;return Promise.all(e).then(()=>r)}var Jr=C("$ZodObject",(e,t)=>{if(X.init(e,t),!Object.getOwnPropertyDescriptor(t,"shape")?.get){let l=t.shape;Object.defineProperty(t,"shape",{get:()=>{let u={...l};return Object.defineProperty(t,"shape",{value:u}),u}})}let n=Ir(()=>Ci(t));j(e._zod,"propValues",()=>{let l=t.shape,u={};for(let d in l){let p=l[d]._zod;if(p.values){u[d]??(u[d]=new Set);for(let h of p.values)u[d].add(h)}}return u});let i=Zr,s=t.catchall,a;e._zod.parse=(l,u)=>{a??(a=n.value);let d=l.value;if(!i(d))return l.issues.push({expected:"object",code:"invalid_type",input:d,inst:e}),l;l.value={};let p=[],h=a.shape;for(let m of a.keys){let f=h[m],_=f._zod.optin==="optional",k=f._zod.optout==="optional",A=f._zod.run({value:d[m],issues:[]},u);if(A instanceof Promise)p.push(A.then((x)=>Xe(x,l,m,d,_,k)));else Xe(A,l,m,d,_,k)}if(!s)return p.length?Promise.all(p).then(()=>l):l;return Ii(p,d,l,u,n.value,e)}});var Yr=C("$ZodTransform",(e,t)=>{X.init(e,t),e._zod.optin="optional",e._zod.parse=(r,n)=>{if(n.direction==="backward")throw new gt(e.constructor.name);let i=t.transform(r.value,r);if(n.async)return(i instanceof Promise?i:Promise.resolve(i)).then((a)=>(r.value=a,r.fallback=!0,r));if(i instanceof Promise)throw new G;return r.value=i,r.fallback=!0,r}});function qr(e,t){if(t===void 0&&(e.issues.length||e.fallback))return{issues:[],value:void 0};return e}var Qr=C("$ZodOptional",(e,t)=>{X.init(e,t),e._zod.optin="optional",e._zod.optout="optional",j(e._zod,"values",()=>t.innerType._zod.values?new Set([...t.innerType._zod.values,void 0]):void 0),j(e._zod,"pattern",()=>{let r=t.innerType._zod.pattern;return r?new RegExp(`^(${Mr(r.source)})?$`):void 0}),e._zod.parse=(r,n)=>{if(t.innerType._zod.optin==="optional"){let i=r.value,s=t.innerType._zod.run(r,n);if(s instanceof Promise)return s.then((a)=>qr(a,i));return qr(s,i)}if(r.value===void 0)return r;return t.innerType._zod.run(r,n)}});var en=C("$ZodPipe",(e,t)=>{X.init(e,t),j(e._zod,"values",()=>t.in._zod.values),j(e._zod,"optin",()=>t.in._zod.optin),j(e._zod,"optout",()=>t.out._zod.optout),j(e._zod,"propValues",()=>t.in._zod.propValues),e._zod.parse=(r,n)=>{if(n.direction==="backward"){let s=t.out._zod.run(r,n);if(s instanceof Promise)return s.then((a)=>Ke(a,t.in,n));return Ke(s,t.in,n)}let i=t.in._zod.run(r,n);if(i instanceof Promise)return i.then((s)=>Ke(s,t.out,n));return Ke(i,t.out,n)}});function Ke(e,t,r){if(e.issues.length)return e.aborted=!0,e;return t._zod.run({value:e.value,issues:e.issues,fallback:e.fallback},r)}function tn(e,t){return new e({type:"string",...K(t)})}function rn(e,t){return new e({type:"number",checks:[],...K(t)})}function Te(e,t){return new Br({check:"min_length",...K(t),minimum:e})}function Je(e,t){return new jr({check:"string_format",format:"regex",...K(t),pattern:e})}function nn(e){return new Vr({check:"overwrite",tx:e})}function yt(){return nn((e)=>e.trim())}var ie=C("ZodMiniType",(e,t)=>{if(!e._zod)throw Error("Uninitialized schema in ZodMiniType.");X.init(e,t),e.def=t,e.type=t.type,e.parse=(r,n)=>qe(e,r,n,{callee:e.parse}),e.safeParse=(r,n)=>ne(e,r,n),e.parseAsync=async(r,n)=>Ge(e,r,n,{callee:e.parseAsync}),e.safeParseAsync=async(r,n)=>Ie(e,r,n),e.check=(...r)=>e.clone({...t,checks:[...t.checks??[],...r.map((n)=>typeof n==="function"?{_zod:{check:n,def:{check:"custom"},onattach:[]}}:n)]},{parent:!0}),e.with=e.check,e.clone=(r,n)=>xt(e,r,n),e.brand=()=>e,e.register=(r,n)=>(r.add(e,n),e),e.apply=(r)=>r(e)}),Zi=C("ZodMiniString",(e,t)=>{Gr.init(e,t),ie.init(e,t)});function ge(e){return tn(Zi,e)}var Ai=C("ZodMiniNumber",(e,t)=>{Kr.init(e,t),ie.init(e,t)});function on(e){return rn(Ai,e)}var Di=C("ZodMiniArray",(e,t)=>{Xr.init(e,t),ie.init(e,t)});function $t(e,t){return new Di({type:"array",element:e,...K(t)})}var Ri=C("ZodMiniObject",(e,t)=>{Jr.init(e,t),ie.init(e,t),j(e,"shape",()=>t.shape)});function _t(e,t){let r={type:"object",shape:e??{},...K(t)};return new Ri(r)}var Oi=C("ZodMiniTransform",(e,t)=>{Yr.init(e,t),ie.init(e,t)});function sn(e){return new Oi({type:"transform",transform:e})}var Ni=C("ZodMiniOptional",(e,t)=>{Qr.init(e,t),ie.init(e,t)});function wt(e){return new Ni({type:"optional",innerType:e})}var Li=C("ZodMiniPipe",(e,t)=>{en.init(e,t),ie.init(e,t)});function an(e,t){return new Li({type:"pipe",in:e,out:t})}function cn(e,t){let r=new fe({check:"custom",...K(t)});return r._zod.check=e,r}var ln="invdriver.gridprofile/v1",Bi=ge().check(Je(/^[A-Z]{2}$/,"must match ^[A-Z]{2}$")),ji=ge().check(Je(/^[0-9A-Fa-f]{12}$/,"must be 12 hex characters")),Vi=an(sn((e)=>{if(e&&typeof e==="object"){let t=e,r="aps_code"in t||"value"in t,n="apply"in t||"native"in t;if(r)return{aps_code:t.aps_code,value:t.value,unit:t.unit};if(n){let i=t.apply??{},s=t.native??{};return{aps_code:i.aps_code,value:s.value,unit:s.unit}}}return e}),_t({aps_code:Bi,value:on(),unit:wt(ge())})),Hi=_t({schema:wt(ge()),id:ge().check(yt(),Te(1,"must be a non-empty string")),uids:$t(ji).check(Te(1,"must contain at least one inverter UID")),points:$t(Vi).check(Te(1,"must contain at least one parameter override"))}),Wi=Hi.check(cn((e)=>{let t=e.value,r=new Map;for(let i=0;i<t.points.length;i++){let s=t.points[i].aps_code,a=r.get(s);if(a!==void 0)e.issues.push({code:"custom",path:["points",i,"aps_code"],message:`duplicate aps_code "${s}" (also at points[${a}])`,input:t});else r.set(s,i)}let n=new Map;for(let i=0;i<t.uids.length;i++){let s=t.uids[i].toLowerCase(),a=n.get(s);if(a!==void 0)e.issues.push({code:"custom",path:["uids",i],message:`duplicate uid "${t.uids[i]}" (also at uids[${a}])`,input:t});else n.set(s,i)}}));function qi(e){let t="";for(let r of e)if(typeof r==="number")t+=`[${r}]`;else t+=t?`.${String(r)}`:String(r);return t||"(root)"}function un(e){let t=ne(Wi,e);if(!t.success)return{ok:!1,errors:t.error.issues.map((a)=>`${qi(a.path)}: ${a.message}`)};let r=[];if(t.data.schema!==void 0&&t.data.schema!==ln)r.push(`schema tag "${t.data.schema}" does not match expected "${ln}"`);let n=t.data.points.map((s)=>{let a={aps_code:s.aps_code,value:s.value};if(s.unit!==void 0&&s.unit!=="")a.unit=s.unit;return a});return{ok:!0,profile:{id:t.data.id.trim(),uids:t.data.uids,points:n},warnings:r}}class dn extends v{static properties={profiles:{attribute:!1},activeBase:{attribute:!1},reconcilerReady:{attribute:!1},busy:{attribute:!1},selected:{state:!0}};constructor(){super();this.onChange=(e)=>{this.selected=e.target.value};this.apply=()=>{let e=this.effectiveSelected();if(!e||e===this.activeBase)return;this.dispatchEvent(new CustomEvent("apply",{detail:e,bubbles:!0,composed:!0}))};this.profiles=[],this.activeBase="",this.reconcilerReady=!0,this.busy=!1,this.selected=""}static styles=y`
    :host { display: block; }
    .grid { display: grid; gap: 16px; max-width: 460px; }
    .active { font-size: 14px; color: var(--text); }
    .active .muted { color: var(--muted); }
    .active .none { color: var(--muted); font-style: italic; }
    label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--muted); min-width: 0; }
    select {
      width: 100%;
      max-width: 100%;
      box-sizing: border-box;
      background: var(--bar-bg);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 8px;
      padding: 9px 11px;
      font-size: 14px;
      font-family: inherit;
    }
    select:focus { outline: none; border-color: var(--accent); }
    .actions { display: flex; align-items: center; gap: 12px; margin-top: 4px; }
    button.apply {
      background: var(--accent);
      border: none;
      color: #04121a;
      border-radius: 8px;
      padding: 9px 18px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }
    button.apply:hover:not(:disabled) { filter: brightness(1.08); }
    button.apply:disabled { opacity: 0.45; cursor: not-allowed; }
    .hint { font-size: 12px; color: var(--muted); }
  `;effectiveSelected(){return this.selected||this.activeBase}labelFor(e){let t=[`${e.vnom_v} V`];if(e.source_ref)t.push(e.source_ref);return t.push(`${e.point_count} pts`),`${e.id} — ${t.join(" · ")}`}render(){let e=this.effectiveSelected(),t=this.profiles.find((n)=>n.id===this.activeBase),r=!this.busy&&this.reconcilerReady&&e!==""&&e!==this.activeBase;return o`
      <div class="grid">
        <div class="active">
          <span class="muted">Active profile:</span>
          ${this.activeBase?o` <strong>${this.activeBase}</strong>${t?o` <span class="muted">(${t.vnom_v} V · ${t.point_count} pts)</span>`:c}`:o` <span class="none">none selected</span>`}
        </div>

        <label>
          Base profile
          <select id="profile" .value=${e} @change=${this.onChange} ?disabled=${this.busy}>
            ${this.activeBase?c:o`<option value="" disabled selected>Select a profile…</option>`}
            ${this.profiles.map((n)=>o`<option value=${n.id} ?selected=${n.id===e}>${this.labelFor(n)}</option>`)}
          </select>
        </label>

        <div class="actions">
          <button class="apply" @click=${this.apply} ?disabled=${!r}>
            ${this.busy?"Applying…":"Apply"}
          </button>
          ${!this.reconcilerReady?o`<span class="hint">reconciler not ready</span>`:e&&e!==this.activeBase?o`<span class="hint">applies to all inverters</span>`:c}
        </div>
      </div>
    `}}customElements.define("grid-profile-form",dn);var pn={AC:{label:"Undervoltage trip — stage 2",desc:"Disconnect when AC voltage drops to this lower-stage level."},AQ:{label:"Undervoltage trip — deep",desc:"Disconnect quickly when voltage falls this far below nominal."},AH:{label:"Undervoltage trip — fast",desc:"Fast disconnect on a severe undervoltage."},AD:{label:"Overvoltage trip — slow",desc:"Disconnect when AC voltage rises above this (slower stage)."},AY:{label:"Overvoltage trip — slow (stage 2)",desc:"Second slower overvoltage disconnect threshold."},AB:{label:"10-minute mean overvoltage",desc:"Trips if the 10-minute average voltage exceeds this (EN 50549 sustained-overvoltage limit)."},AI:{label:"Overvoltage trip — fast",desc:"Fast disconnect on a severe overvoltage."},AE:{label:"Underfrequency trip — slow",desc:"Disconnect when grid frequency falls below this (slower stage)."},AJ:{label:"Underfrequency trip — fast",desc:"Fast disconnect on a severe underfrequency."},AF:{label:"Overfrequency trip — slow",desc:"Disconnect when grid frequency rises above this (slower stage)."},AK:{label:"Overfrequency trip — fast",desc:"Fast disconnect on a severe overfrequency."},BB:{label:"Undervoltage 1 — clearance time",desc:"How long the undervoltage condition must persist before tripping."},BD:{label:"Undervoltage 2 — clearance time",desc:"Clearance delay for the second undervoltage stage."},BC:{label:"Overvoltage 1 — clearance time",desc:"How long the overvoltage condition must persist before tripping."},BE:{label:"Overvoltage 2 — clearance time",desc:"Clearance delay for the second overvoltage stage."},BH:{label:"Underfrequency 1 — clearance time",desc:"Clearance delay for the first underfrequency stage."},BJ:{label:"Underfrequency 2 — clearance time",desc:"Clearance delay for the second underfrequency stage."},BI:{label:"Overfrequency 1 — clearance time",desc:"Clearance delay for the first overfrequency stage."},BK:{label:"Overfrequency 2 — clearance time",desc:"Clearance delay for the second overfrequency stage."},BN:{label:"Enter-service voltage — lower",desc:"Voltage must be above this before the inverter reconnects."},BO:{label:"Enter-service voltage — upper",desc:"Voltage must be below this before the inverter reconnects."},BP:{label:"Enter-service frequency — lower",desc:"Frequency must be above this before the inverter reconnects."},BQ:{label:"Enter-service frequency — upper",desc:"Frequency must be below this before the inverter reconnects."},AG:{label:"Grid-recovery delay",desc:"Wait time after the grid is healthy before reconnecting."},AS:{label:"Power ramp time",desc:"Time taken to ramp output back up after reconnecting."},CV:{label:"Curtailment enable (droop)",desc:"Enables the over-frequency droop power reduction (0 = off, 1 = on)."},CA:{label:"Curtailment start (droop deadband)",desc:"Over-frequency droop: power reduction begins at this frequency (deadband end)."},DD:{label:"Curtailment slope (droop)",desc:"Over-frequency droop gradient: % of rated power reduced per Hz above the start."},CG:{label:"Curtailment response time (droop)",desc:"Filter/response time of the droop control loop."},DH:{label:"Under-freq curve — low",desc:"Legacy frequency-Watt curve: lower frequency point of the under-frequency response."},DI:{label:"Under-freq curve — high",desc:"Legacy frequency-Watt curve: upper frequency point of the under-frequency response."},CB:{label:"Over-freq curve — start",desc:"Legacy frequency-Watt curve: over-frequency power reduction begins at this frequency."},CC:{label:"Over-freq curve — end",desc:"Legacy frequency-Watt curve: over-frequency reduction reaches its limit at this frequency."}},hn={DERFreqDroop:{label:"Frequency-Watt droop",tip:"Linearly reduces active power as frequency rises above a deadband — over-frequency curtailment (SunSpec DERFreqDroop, model 711)."},CrvSet:{label:"Frequency-Watt curve",tip:"Legacy point-based power-versus-frequency response curve (model 134)."},MustTrip:{label:"Trip thresholds",tip:"Voltage and frequency limits that disconnect the inverter from the grid when crossed (protection trips)."},DEREnterService:{label:"Enter service",tip:"The voltage/frequency window and timing the inverter must satisfy before (re)connecting after a trip."}},kt=["DERFreqDroop","CrvSet","MustTrip","DEREnterService"],mn=new Set(["MustTrip","DEREnterService"]);function Gi(e,t){if(!e)return t;return e.replace(/_/g," ").replace(/\b\w/g,(r)=>r.toUpperCase())}function fn(e,t){return pn[e]?.label??Gi(t??"",e)}function gn(e){return pn[e]?.desc??""}function zt(e,t){let r=[];for(let n of e){let i=t(n.left),s=t(n.right);if(i!==void 0&&s!==void 0&&!(i<s))r.push(n.message)}return r}class vn extends v{static properties={deadband:{type:Number},slope:{type:Number},trip:{type:Number},nominal:{type:Number}};constructor(){super();this.nominal=50}static styles=y`
    :host { display: block; }
    svg { width: 100%; height: auto; }
    .frame { stroke: var(--border); fill: none; }
    .grid { stroke: color-mix(in srgb, var(--border) 60%, transparent); }
    .curve { stroke: var(--accent); stroke-width: 2; fill: none; }
    .dead { stroke: var(--muted); stroke-dasharray: 3 3; }
    .trip { stroke: var(--err); stroke-width: 1.5; }
    text { fill: var(--muted); font-size: 9px; }
    .lbl { fill: var(--text); }
    .empty { color: var(--muted); font-size: 12px; padding: 8px 0; }
  `;render(){let e=this.deadband,t=this.slope,r=this.trip,n=this.nominal;if(e===void 0||t===void 0||t<=0)return o`<div class="empty">Set the curtailment start frequency and slope to preview the curve.</div>`;let i=e+100/t,s=n-0.3,a=Math.max(r??0,i,e+1.5,n+1.5)+0.2,l=480,u=170,d=36,p=12,h=10,m=24,f=(z)=>d+(z-s)/(a-s)*(l-d-p),_=(z)=>h+(100-z)/100*(u-h-m),k=Math.min(i,a),A=Math.max(0,100-t*(k-e)),x=[[s,100],[e,100],[k,A],...i<a?[[a,0]]:[]].map(([z,J])=>`${f(z).toFixed(1)},${_(J).toFixed(1)}`).join(" "),P=[];for(let z=Math.ceil(s*2)/2;z<=a;z+=0.5)P.push(z);return o`
      <svg viewBox="0 0 ${l} ${u}" role="img" aria-label="Frequency-Watt curtailment curve">
        ${[0,50,100].map((z)=>I`<line class="grid" x1=${d} y1=${_(z)} x2=${l-p} y2=${_(z)} />
            <text x=${d-4} y=${_(z)+3} text-anchor="end">${z}%</text>`)}
        ${P.map((z)=>I`<text x=${f(z)} y=${u-m+12} text-anchor="middle">${z.toFixed(1)}</text>`)}
        <line class="frame" x1=${d} y1=${h} x2=${d} y2=${u-m} />
        <line class="frame" x1=${d} y1=${u-m} x2=${l-p} y2=${u-m} />
        <line class="dead" x1=${f(e)} y1=${h} x2=${f(e)} y2=${u-m} />
        <text class="lbl" x=${f(e)} y=${h+8} text-anchor="middle">start ${Z(e)} Hz</text>
        ${i<=a?I`<line class="dead" x1=${f(i)} y1=${h} x2=${f(i)} y2=${u-m} />
              <text class="lbl" x=${f(i)} y=${h+8} text-anchor="middle">0% at ${Z(i)} Hz</text>`:c}
        ${r!==void 0&&r>=s&&r<=a?I`<line class="trip" x1=${f(r)} y1=${h} x2=${f(r)} y2=${u-m} />
              <text x=${f(r)} y=${u-m-4} text-anchor="middle" fill="var(--err)">trip ${Z(r)} Hz</text>`:c}
        <polyline class="curve" points=${x} />
        <text x=${l/2} y=${u-2} text-anchor="middle">Power vs frequency · slope ${Z(t)} %Pref/Hz</text>
      </svg>
    `}}customElements.define("freq-watt-chart",vn);class bn extends v{static properties={unit:{type:String},nominal:{type:Number},markers:{attribute:!1}};constructor(){super();this.unit="",this.markers=[]}static styles=y`
    :host { display: block; }
    svg { width: 100%; height: auto; }
    .axis { stroke: var(--border); }
    .band { fill: color-mix(in srgb, var(--ok) 16%, transparent); }
    .under { stroke: var(--accent); }
    .over { stroke: var(--err); }
    .curve { stroke: var(--muted); stroke-dasharray: 2 2; }
    .nom { stroke: var(--ok); }
    text { font-size: 9px; fill: var(--muted); }
    .empty { color: var(--muted); font-size: 12px; padding: 6px 0; }
  `;render(){let e=(this.markers??[]).filter((k)=>Number.isFinite(k.value));if(!e.length)return o`<div class="empty">No thresholds set.</div>`;let t=e.map((k)=>k.value).concat(this.nominal!==void 0?[this.nominal]:[]),r=Math.min(...t),n=Math.max(...t),i=(n-r)*0.14||1;r-=i,n+=i;let s=480,a=70,l=10,u=10,d=34,p=(k)=>l+(k-r)/(n-r)*(s-l-u),h=e.filter((k)=>k.kind==="under").map((k)=>k.value),m=e.filter((k)=>k.kind==="over").map((k)=>k.value),f=h.length?Math.max(...h):r,_=m.length?Math.min(...m):n;return o`
      <svg viewBox="0 0 ${s} ${a}" role="img" aria-label="Trip thresholds">
        ${_>f?I`<rect class="band" x=${p(f)} y=${d-8} width=${p(_)-p(f)} height=16 />`:c}
        <line class="axis" x1=${l} y1=${d} x2=${s-u} y2=${d} />
        ${this.nominal!==void 0?I`<line class="nom" x1=${p(this.nominal)} y1=${d-9} x2=${p(this.nominal)} y2=${d+9} />
              <text x=${p(this.nominal)} y=${d+20} text-anchor="middle" fill="var(--ok)">${Z(this.nominal)} ${this.unit}</text>`:c}
        ${e.map((k,A)=>{let x=k.kind,z=A%2===0?d-12:d+22;return I`<line class=${x} x1=${p(k.value)} y1=${d-7} x2=${p(k.value)} y2=${d+7} />
            <text x=${p(k.value)} y=${z} text-anchor="middle">${k.label} ${Z(k.value)}</text>`})}
      </svg>
    `}}customElements.define("trip-line",bn);class xn extends v{static properties={params:{attribute:!1},inverters:{attribute:!1},defaults:{attribute:!1},rules:{attribute:!1},profile:{attribute:!1},names:{attribute:!1},busy:{attribute:!1},editing:{attribute:!1},name:{state:!0},selectedUids:{state:!0},values:{state:!0},localError:{state:!0}};constructor(){super();this.save=()=>{let e=this.effectiveWritable(),t=this.params.filter((n)=>e.has(n.aps_code)&&this.isOverride(n.aps_code)).map((n)=>({aps_code:n.aps_code,value:Number(this.values[n.aps_code])}));if(!this.name.trim())return void(this.localError="Profile name is required.");if(!this.selectedUids.length)return void(this.localError="Select at least one target inverter.");if(!t.length)return void(this.localError="Change at least one parameter from its default.");if(zt(this.rules,(n)=>this.effectiveValue(n)).length)return void(this.localError="Resolve the conflicts before saving.");this.localError="";let r={id:this.name.trim(),uids:this.selectedUids,points:t};this.dispatchEvent(new CustomEvent("save",{detail:r,bubbles:!0,composed:!0}))};this.cancel=()=>this.dispatchEvent(new CustomEvent("cancel",{bubbles:!0,composed:!0}));this.params=[],this.inverters=[],this.defaults={},this.rules=[],this.profile=null,this.names={},this.busy=!1,this.editing=!1,this.name="",this.selectedUids=[],this.values={},this.localError=""}static styles=y`
    :host { display: block; }
    .grid { display: grid; gap: 18px; }
    label.field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--muted); }
    input[type="text"], input[type="number"] {
      background: var(--bar-bg); border: 1px solid var(--border); color: var(--text);
      border-radius: 8px; padding: 8px 10px; font-size: 14px; font-family: inherit;
    }
    input:focus { outline: none; border-color: var(--accent); }
    input:disabled { opacity: 0.4; }
    fieldset { border: 1px solid var(--border); border-radius: 8px; padding: 12px 14px; margin: 0; }
    legend { font-size: 12px; color: var(--muted); padding: 0 6px; }
    .targets { display: flex; flex-wrap: wrap; gap: 14px; }
    .target { display: flex; align-items: center; gap: 6px; font-size: 14px; color: var(--text); }

    details.group { border: 1px solid var(--border); border-radius: 8px; overflow: hidden; }
    details.group + details.group { margin-top: 10px; }
    summary { list-style: none; cursor: pointer; padding: 10px 14px; display: flex; align-items: center; gap: 10px; background: var(--bar-bg); }
    summary::-webkit-details-marker { display: none; }
    summary .gname { font-size: 14px; font-weight: 600; color: var(--text); }
    summary .gcount { font-size: 12px; color: var(--muted); margin-left: auto; }
    .gdesc { padding: 8px 14px 0; font-size: 12px; color: var(--muted); }
    .viz { padding: 10px 14px; border-bottom: 1px solid var(--border); }
    .viz:empty { display: none; }

    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th { text-align: left; color: var(--muted); font-weight: 500; padding: 6px 14px; border-bottom: 1px solid var(--border); }
    td { padding: 6px 14px; border-bottom: 1px solid color-mix(in srgb, var(--border) 50%, transparent); vertical-align: top; }
    td.val input { width: 110px; }
    tr.off td { color: var(--muted); }
    tr.over td { background: color-mix(in srgb, var(--accent) 9%, transparent); }
    .plabel { color: var(--text); }
    .pdesc { color: var(--muted); font-size: 11px; margin-top: 2px; max-width: 320px; }
    .pcode { color: var(--muted); font-variant-numeric: tabular-nums; font-size: 11px; }
    .def { color: var(--muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
    .unit { color: var(--muted); }
    .otag {
      margin-left: 8px; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em;
      color: var(--accent); border: 1px solid color-mix(in srgb, var(--accent) 55%, transparent); border-radius: 999px; padding: 1px 6px;
    }
    .rotag {
      margin-left: 8px; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em;
      color: var(--muted); border: 1px solid var(--border); border-radius: 999px; padding: 1px 6px;
    }
    .src { font-size: 10px; color: var(--muted); border: 1px solid var(--border); border-radius: 4px; padding: 0 3px; cursor: help; }
    button.clear {
      margin-left: 6px; background: transparent; border: 1px solid var(--border); color: var(--muted);
      border-radius: 6px; width: 24px; height: 24px; font-size: 12px; cursor: pointer; vertical-align: middle;
    }
    button.clear:hover { color: var(--text); border-color: var(--muted); }
    .warn { display: block; margin-top: 4px; font-size: 11px; color: var(--warn); }

    .conflicts { border-radius: 8px; padding: 10px 12px; font-size: 13px; color: var(--err);
      border: 1px solid var(--err); background: color-mix(in srgb, var(--err) 12%, transparent); }
    .conflicts ul { margin: 6px 0 0; padding-left: 18px; }

    .actions { display: flex; align-items: center; gap: 12px; }
    button { border-radius: 8px; padding: 9px 18px; font-size: 14px; font-weight: 600; cursor: pointer; border: none; }
    button.save { background: var(--accent); color: #04121a; }
    button.save:hover:not(:disabled) { filter: brightness(1.08); }
    button.cancel { background: transparent; border: 1px solid var(--border); color: var(--text); }
    button:disabled { opacity: 0.45; cursor: not-allowed; }
    .err { color: var(--err); font-size: 13px; }
    .hint { color: var(--muted); font-size: 12px; }
  `;willUpdate(e){if(e.has("profile")){let t=this.profile;this.name=t?.id??"",this.selectedUids=[...t?.uids??[]];let r={};for(let n of t?.points??[])r[n.aps_code]=String(n.value);this.values=r,this.localError=""}}effectiveWritable(){if(!this.selectedUids.length)return new Set;let e=this.selectedUids.map((r)=>new Set(this.inverters.find((n)=>n.uid===r)?.writable_codes??[])),t=e[0];for(let r of e.slice(1))t=new Set([...t].filter((n)=>r.has(n)));return t}targetDefault(e){let t=this.defaults[e];if(t)return{value:t.value,source:"base"};if(!this.selectedUids.length)return;let r;for(let n of this.selectedUids){let i=this.inverters.find((s)=>s.uid===n)?.current?.[e];if(i===void 0)return;if(r===void 0)r=i;else if(Math.abs(i-r)>0.000001)return}return r===void 0?void 0:{value:r,source:"inverter"}}effectiveValue(e){let t=(this.values[e]??"").trim();if(t!==""&&!Number.isNaN(Number(t)))return Number(t);return this.targetDefault(e)?.value}isOverride(e){let t=(this.values[e]??"").trim();if(t===""||Number.isNaN(Number(t)))return!1;let r=this.targetDefault(e);return!r||Number(t)!==r.value}prefill(e){if((this.values[e]??"").trim()!=="")return;let t=this.targetDefault(e);if(t)this.setValue(e,Z(t.value))}outOfRange(e){let t=(this.values[e]??"").trim();if(t===""||Number.isNaN(Number(t)))return!1;let r=this.defaults[e];if(!r)return!1;let n=Number(t);return r.min!==void 0&&n<r.min||r.max!==void 0&&n>r.max}label(e){return this.names[e.uid]||e.model||e.uid}toggleTarget(e,t){this.selectedUids=t?[...this.selectedUids,e]:this.selectedUids.filter((r)=>r!==e)}setValue(e,t){this.values={...this.values,[e]:t}}groups(){let e={};for(let r of this.params)(e[r.group]??=[]).push(r);return[...kt,...Object.keys(e).filter((r)=>!kt.includes(r))].filter((r)=>e[r]?.length).map((r)=>[r,e[r]])}markers(e,t){let r=[];for(let n of this.params){if(n.group!==e||n.unit!==t)continue;if(n.polarity!=="under"&&n.polarity!=="over")continue;let i=this.effectiveValue(n.aps_code);if(i!==void 0)r.push({value:i,label:n.aps_code,kind:n.polarity})}return r}vizFor(e){if(e==="DERFreqDroop")return o`<freq-watt-chart
        .deadband=${this.effectiveValue("CA")}
        .slope=${this.effectiveValue("DD")}
        .trip=${this.effectiveValue("AF")}
        .nominal=${50}
      ></freq-watt-chart>`;if(e==="CrvSet"){let t=this.markers(e,"Hz");return t.length?o`<trip-line unit="Hz" .nominal=${50} .markers=${t}></trip-line>`:c}if(e==="MustTrip"){let t=this.markers(e,"V"),r=this.markers(e,"Hz");return o`
        ${t.length?o`<trip-line unit="V" .nominal=${230} .markers=${t}></trip-line>`:c}
        ${r.length?o`<trip-line unit="Hz" .nominal=${50} .markers=${r}></trip-line>`:c}
      `}return c}renderRow(e,t){let r=t.has(e.aps_code),n=this.targetDefault(e.aps_code),i=this.defaults[e.aps_code],s=(this.values[e.aps_code]??"").trim(),a=this.isOverride(e.aps_code),l=r&&this.outOfRange(e.aps_code),u=r?this.values[e.aps_code]??"":n?Z(n.value):"";return o`<tr class="${r?"":"off"} ${a?"over":""}">
      <td>
        <div class="plabel">
          ${fn(e.aps_code,e.long_name)}
          ${a?o`<span class="otag">overridden</span>`:c}
          ${!r&&n?o`<span class="rotag">read-only</span>`:c}
        </div>
        <div class="pdesc">${gn(e.aps_code)}</div>
      </td>
      <td class="pcode">${e.aps_code}</td>
      <td class="def">
        ${n?o`${Z(n.value)} ${e.unit}${n.source==="inverter"?o` <span class="src" title="from the inverter's current value">inv</span>`:c}`:"—"}
      </td>
      <td class="val">
        <input
          type="number" step="any" ?disabled=${!r}
          .value=${u}
          placeholder=${n?Z(n.value):r?"—":"n/a"}
          @focus=${()=>this.prefill(e.aps_code)}
          @input=${(d)=>this.setValue(e.aps_code,d.target.value)}
        />
        <span class="unit">${e.unit}</span>
        ${r&&s!==""?o`<button class="clear" title="Clear override" @click=${()=>this.setValue(e.aps_code,"")}>↺</button>`:c}
        ${l?o`<span class="warn">⚠ outside base range${i?.min!==void 0?` (${Z(i.min)}–${Z(i.max)} ${e.unit})`:""}</span>`:c}
      </td>
    </tr>`}render(){let e=this.effectiveWritable(),t=this.selectedUids.length>0,r=t?zt(this.rules,(n)=>this.effectiveValue(n)):[];return o`
      <div class="grid">
        <label class="field">
          Profile name
          <input type="text" .value=${this.name} ?disabled=${this.editing} placeholder="e.g. victron-shift"
            @input=${(n)=>this.name=n.target.value} />
        </label>

        <fieldset>
          <legend>Target inverters</legend>
          <div class="targets">
            ${this.inverters.length===0?o`<span class="hint">No inverters seen yet.</span>`:this.inverters.map((n)=>o`<label class="target">
                    <input type="checkbox" .checked=${this.selectedUids.includes(n.uid)}
                      @change=${(i)=>this.toggleTarget(n.uid,i.target.checked)} />
                    ${this.label(n)} <span class="pcode">${n.model}</span>
                  </label>`)}
          </div>
        </fieldset>

        ${!t?o`<span class="hint">Select a target to choose editable parameters.</span>`:o`
              ${r.length?o`<div class="conflicts">⚠ Conflicting settings — resolve to save:
                    <ul>${r.map((n)=>o`<li>${n}</li>`)}</ul>
                  </div>`:c}

              ${this.groups().map(([n,i])=>{let s=hn[n];return o`<details class="group" ?open=${!mn.has(n)}>
                  <summary>
                    <span class="gname">${s?.label??n}</span>
                    <span class="gcount">${i.length} setting${i.length===1?"":"s"}</span>
                  </summary>
                  ${s?.tip?o`<div class="gdesc">${s.tip}</div>`:c}
                  <div class="viz">${this.vizFor(n)}</div>
                  <table>
                    <thead><tr><th>Setting</th><th>Code</th><th>Default</th><th>Override</th></tr></thead>
                    <tbody>${i.map((a)=>this.renderRow(a,e))}</tbody>
                  </table>
                </details>`})}

              ${this.selectedUids.length>1?o`<div class="hint">Greyed rows are not writable on every selected target.</div>`:c}
            `}

        ${this.localError?o`<div class="err">⚠ ${this.localError}</div>`:c}

        <div class="actions">
          <button class="save" @click=${this.save} ?disabled=${this.busy||r.length>0}>
            ${this.busy?"Applying…":"Save & apply"}
          </button>
          <button class="cancel" @click=${this.cancel} ?disabled=${this.busy}>Cancel</button>
          <span class="hint">${r.length?"resolve conflicts to save":"applies to the selected inverters"}</span>
        </div>
      </div>
    `}}customElements.define("local-site-profile-form",xn);class yn extends v{static properties={data:{state:!0},names:{state:!0},error:{state:!0},notice:{state:!0},baseBusy:{state:!0},overlayBusy:{state:!0},editing:{state:!0},editingExisting:{state:!0}};constructor(){super();this.onSelectBase=async(e)=>{let t=e.detail;if(!window.confirm(`Apply base grid profile "${t}" to every inverter? This writes grid-protection settings across the whole fleet.`))return;this.baseBusy=!0,this.notice="",this.error="";try{await b.selectBase(t),await this.load(),this.notice=`Base profile "${t}" selected — reconciling the fleet now. See Events for per-inverter progress and results.`}catch(r){this.error=r.message}finally{this.baseBusy=!1}};this.onCancelEdit=()=>{this.editing=null};this.triggerImport=()=>{this.shadowRoot?.querySelector("#importfile")?.click()};this.onImportFile=async(e)=>{let t=e.target,r=t.files?.[0];if(t.value="",!r)return;let n;try{n=JSON.parse(await r.text())}catch(l){this.error="Import failed: "+l.message;return}let i=un(n);if(!i.ok){let l=i.errors.slice(0,3).join("; "),u=i.errors.length>3?` (+${i.errors.length-3} more)`:"";this.error="Import failed: "+l+u;return}this.editing=i.profile,this.editingExisting=!1,this.error="";let s=`Imported "${i.profile.id}" — review the targets and values, then Save.`,a=i.warnings.length>0?` — Note: ${i.warnings.join("; ")}`:"";this.notice=s+a};this.onSaveOverlay=async(e)=>{let t=e.detail;if(!window.confirm(`Apply Local Site profile "${t.id}" to ${t.uids.length} inverter(s)? This writes grid-protection parameters to each.`))return;this.overlayBusy=!0,this.notice="",this.error="";try{let r=await b.saveOverlay(t);this.editing=null,await this.load();let n=r.uids.length;this.notice=`Overlay "${r.id}" queued for ${n} inverter${n===1?"":"s"} — see Events for application results.`}catch(r){this.error=r.message}finally{this.overlayBusy=!1}};this.deleteProfile=async(e)=>{if(!window.confirm(`Delete Local Site profile "${e.id}" and clear it from ${e.uids.length} inverter(s)?`))return;this.overlayBusy=!0,this.notice="",this.error="";try{let t=await b.deleteOverlay(e.id,e.uids);if(this.editing?.id===e.id)this.editing=null;await this.load();let r=t.uids.length,n=`Profile "${e.id}" cleared from ${r} inverter${r===1?"":"s"} — reconciling back to the base profile now. See Events for results.`;if(t.failed&&t.failed.length>0){let i=t.failed.map((s)=>`${this.invName(s.uid)}: ${s.error||"rejected"}`).join("; ");n+=` Not queued on ${t.failed.length} inverter(s): ${i}`}this.notice=n}catch(t){this.error=t.message}finally{this.overlayBusy=!1}};this.data=null,this.names={},this.error="",this.notice="",this.baseBusy=!1,this.overlayBusy=!1,this.editing=null,this.editingExisting=!1}static styles=y`
    :host { display: block; }
    .cols {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 320px;
      gap: 20px;
      align-items: start;
      max-width: 1200px;
    }
    @media (max-width: 900px) { .cols { grid-template-columns: 1fr; } }
    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 24px;
      margin-bottom: 20px;
      min-width: 0;
    }
    h2 { font-size: 15px; margin: 0 0 16px; color: var(--text); }
    .row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
    .banner { border-radius: 8px; padding: 10px 12px; font-size: 13px; margin-bottom: 16px; }
    .banner.ok { color: var(--ok); border: 1px solid var(--ok); background: color-mix(in srgb, var(--ok) 12%, transparent); }
    .banner.err { color: var(--err); border: 1px solid var(--err); background: color-mix(in srgb, var(--err) 12%, transparent); }
    .loading { color: var(--muted); font-size: 13px; }
    .hdr-actions { display: flex; gap: 10px; }
    button.primary { background: var(--accent); border: none; color: #04121a; border-radius: 8px; padding: 8px 14px; font-size: 13px; font-weight: 600; cursor: pointer; }
    button.primary:hover { filter: brightness(1.08); }
    button.ghost { background: transparent; border: 1px solid var(--border); color: var(--text); border-radius: 8px; padding: 8px 14px; font-size: 13px; font-weight: 600; cursor: pointer; }
    button.ghost:hover { border-color: var(--muted); }
    .cards { display: grid; gap: 12px; }
    .card { border: 1px solid var(--border); border-radius: 8px; padding: 14px 16px; }
    .card .title { font-size: 14px; font-weight: 600; color: var(--text); }
    .card .meta { font-size: 12px; color: var(--muted); margin-top: 4px; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
    .chip { font-size: 12px; background: var(--bar-bg); border: 1px solid var(--border); border-radius: 12px; padding: 2px 9px; color: var(--text); }
    .cardactions { display: flex; gap: 10px; margin-top: 12px; }
    .cardactions button { font-size: 12px; border-radius: 6px; padding: 5px 12px; cursor: pointer; border: 1px solid var(--border); background: transparent; color: var(--text); }
    .cardactions button.del { color: var(--err); border-color: color-mix(in srgb, var(--err) 50%, var(--border)); }
    .empty { color: var(--muted); font-size: 13px; }
  `;connectedCallback(){super.connectedCallback(),this.load()}async load(){try{let[e,t]=await Promise.all([b.profiles(),b.getSettings()]);this.data=e,this.error=e.error??"",this.names=t.settings?.inverter_names??{}}catch(e){this.error=e.message}}invName(e){if(this.names[e])return this.names[e];return this.data?.inverters.find((r)=>r.uid===e)?.model||e}newProfile(){this.editing={id:"",uids:[],points:[]},this.editingExisting=!1,this.notice="",this.error=""}editProfile(e){this.editing=e,this.editingExisting=!0,this.notice="",this.error=""}exportProfile(e){let t={id:e.id,uids:e.uids,points:e.points.map((s)=>({aps_code:s.aps_code,value:s.value}))},r=new Blob([JSON.stringify(t,null,2)],{type:"application/json"}),n=URL.createObjectURL(r),i=document.createElement("a");i.href=n,i.download=`${e.id||"profile"}.json`,i.click(),URL.revokeObjectURL(n)}renderBase(){let e=this.data?.base;return o`
      <div class="panel">
        <h2>Base grid profile</h2>
        <grid-profile-form
          .profiles=${e?.profiles??[]}
          .activeBase=${e?.active_base??""}
          .reconcilerReady=${e?.reconciler_ready??!1}
          .busy=${this.baseBusy}
          @apply=${this.onSelectBase}
        ></grid-profile-form>
      </div>
    `}renderLocalSite(){let e=this.data;return o`
      <div class="panel">
        <div class="row">
          <h2 style="margin:0">Local Site profiles</h2>
          ${this.editing===null?o`<div class="hdr-actions">
                <button class="ghost" @click=${this.triggerImport}>Import</button>
                <button class="primary" @click=${()=>this.newProfile()}>+ New profile</button>
              </div>`:c}
        </div>
        <input id="importfile" type="file" accept=".json,application/json" hidden @change=${this.onImportFile} />

        ${this.editing!==null?o`<local-site-profile-form
              .params=${e?.params??[]}
              .inverters=${e?.inverters??[]}
              .defaults=${e?.base_defaults??{}}
              .rules=${e?.conflict_rules??[]}
              .names=${this.names}
              .profile=${this.editing}
              .editing=${this.editingExisting}
              .busy=${this.overlayBusy}
              @save=${this.onSaveOverlay}
              @cancel=${this.onCancelEdit}
            ></local-site-profile-form>`:this.renderCards()}
      </div>
    `}renderCards(){let e=this.data?.overlays??[];if(e.length===0)return o`<div class="empty">No Local Site profiles yet. Create one to override grid-protection parameters on specific inverters.</div>`;return o`<div class="cards">
      ${e.map((t)=>o`<div class="card">
          <div class="title">${t.id}</div>
          <div class="meta">Targets: ${t.uids.map((r)=>this.invName(r)).join(", ")||"none"}</div>
          <div class="chips">
            ${t.points.map((r)=>o`<span class="chip">${r.aps_code} = ${Z(r.value)}${r.unit?` ${r.unit}`:""}</span>`)}
          </div>
          <div class="cardactions">
            <button @click=${()=>this.editProfile(t)}>Edit</button>
            <button @click=${()=>this.exportProfile(t)}>Export</button>
            <button class="del" @click=${()=>this.deleteProfile(t)}>Delete</button>
          </div>
        </div>`)}
    </div>`}render(){return o`
      ${this.notice?o`<div class="banner ok">${this.notice}</div>`:c}
      ${this.error?o`<div class="banner err">⚠ ${this.error}</div>`:c}
      ${this.data===null?o`<div class="panel"><div class="loading">Loading…</div></div>`:o`<div class="cols">
            <div>${this.renderLocalSite()}</div>
            <div>${this.renderBase()}</div>
          </div>`}
    `}}customElements.define("profiles-view",yn);var $n=16;class En extends v{static properties={settings:{attribute:!1},hostname:{attribute:!1},confirming:{state:!0},pendingDetail:{state:!0},pwdError:{state:!0},pwdBusy:{state:!0},typedMac:{state:!0},typedPan:{state:!0},typedChannel:{state:!0}};constructor(){super();this.save=()=>{if(zn(this.typedChannel))return;let e=this.currentDetail(),t=this.sensitiveChange(e);if(t&&this.macInputInvalid(e))return;let r=this.effectivePAN(),n=this.computeEffectivePAN(e);if(t&&!n)return;if(r&&n&&n!==r){this.pendingDetail=e,this.pwdError="",this.confirming=!0,queueMicrotask(()=>{this.shadowRoot?.querySelector("#confirm_pwd")?.focus()});return}this.dispatchSave(e)};this.confirmCancel=()=>{this.confirming=!1,this.pendingDetail=null,this.pwdError="",this.pwdBusy=!1};this.confirmSubmit=async()=>{if(this.pwdBusy)return;let t=this.shadowRoot?.querySelector("#confirm_pwd")?.value??"";if(!t){this.pwdError="Password required.";return}this.pwdBusy=!0,this.pwdError="";try{if(!await b.verifyPassword(t)){this.pwdError="Wrong password.";return}let n=this.pendingDetail;if(this.confirming=!1,this.pendingDetail=null,n)this.dispatchSave(n)}catch(r){this.pwdError=r.message||"Verification failed."}finally{this.pwdBusy=!1}};this.onPwdKey=(e)=>{if(e.key==="Enter")e.preventDefault(),this.confirmSubmit()};this.onMacInput=(e)=>{this.typedMac=e.target.value.trim()};this.onPanInput=(e)=>{this.typedPan=e.target.value.trim()};this.onChannelInput=(e)=>{this.typedChannel=e.target.value.trim()};this.onBackdropClick=()=>this.confirmCancel();this.stop=(e)=>e.stopPropagation();this.settings={ecu_id:"",mac:"",pan_override:"",zigbee_type:"apsystems"},this.hostname="",this.confirming=!1,this.pendingDetail=null,this.pwdError="",this.pwdBusy=!1,this.typedMac="",this.typedPan="",this.typedChannel=""}willUpdate(e){if(e.has("settings"))this.typedMac=this.settings.mac??"",this.typedPan=this.settings.pan_override??"",this.typedChannel=kn(this.settings.channel)}static styles=y`
    :host { display: block; }
    .grid { display: grid; gap: 18px; max-width: 460px; }
    label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--muted); }
    input, select {
      background: var(--bar-bg);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 8px;
      padding: 9px 11px;
      font-size: 14px;
      font-family: inherit;
    }
    input:focus, select:focus { outline: none; border-color: var(--accent); }
    .hint { font-size: 12px; color: var(--muted); margin-top: -2px; }
    .err-inline {
      font-size: 12px;
      color: var(--err);
      margin-top: -2px;
    }
    .banner.err {
      color: var(--err);
      border: 1px solid var(--err);
      background: color-mix(in srgb, var(--err) 12%, transparent);
      border-radius: 8px;
      padding: 9px 11px;
      font-size: 13px;
    }
    button.save:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
    .actions { display: flex; gap: 12px; margin-top: 4px; }
    button.save {
      background: var(--accent);
      border: none;
      color: #04121a;
      border-radius: 8px;
      padding: 9px 18px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }
    button.save:hover { filter: brightness(1.08); }

    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }
    .dialog {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 20px 22px;
      max-width: 440px;
      width: 92%;
      color: var(--text);
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
    }
    .dialog h3 { margin: 0 0 10px; font-size: 15px; }
    .dialog p { margin: 0 0 14px; font-size: 13px; color: var(--muted); line-height: 1.45; }
    .dialog label { display: block; font-size: 12px; color: var(--muted); margin: 4px 0 6px; }
    .dialog input {
      width: 100%;
      box-sizing: border-box;
      padding: 9px 11px;
      background: var(--bar-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--text);
      font: inherit;
    }
    .dialog .err {
      color: var(--err);
      border: 1px solid var(--err);
      background: color-mix(in srgb, var(--err) 12%, transparent);
      border-radius: 8px;
      padding: 8px 10px;
      font-size: 12px;
      margin-top: 10px;
    }
    .dialog p.warn {
      color: var(--text);
      border: 1px solid var(--accent);
      background: color-mix(in srgb, var(--accent) 10%, transparent);
      border-radius: 8px;
      padding: 8px 10px;
      font-size: 12px;
      margin: 0 0 12px;
    }
    .dialog .row {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
      margin-top: 16px;
    }
    .dialog button {
      padding: 8px 14px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .dialog button.primary { background: var(--accent); color: #04121a; border: none; }
    .dialog button.secondary { background: transparent; color: var(--muted); border: 1px solid var(--border); }
    .dialog button:disabled { opacity: 0.6; cursor: default; }
  `;currentDetail(){let e=this.shadowRoot,t=(r)=>(e?.querySelector(`#${r}`)?.value??"").trim();return{ecu_id:t("ecu_id"),mac:t("mac"),pan_override:t("pan_override"),zigbee_type:t("zigbee_type"),channel:Ki(t("channel"))}}computeEffectivePAN(e){let t=_n(e.pan_override);if(t)return t;return wn(e.mac||"")}effectivePAN(){return this.computeEffectivePAN(this.settings)}effectiveChannel(){let e=this.settings.channel;return e&&e>0?e:$n}sensitiveChange(e){return e.mac!==(this.settings.mac??"")||e.pan_override!==(this.settings.pan_override??"")}macInputInvalid(e){if(e.mac===(this.settings.mac??""))return!1;return e.mac!==""&&!Et(e.mac)}dispatchSave(e){this.dispatchEvent(new CustomEvent("save",{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.settings,t="e.g. the serial on the device label",r=e.ecu_id??"",n=this.hostname||"",i=this.effectivePAN(),s=this.effectiveChannel(),a=e.mac?`effective PAN source: ${e.mac}`:"",l=e.pan_override?i?`effective: ${i}`:"":i?`effective: ${i} (from MAC)`:"",u=e.zigbee_type?"":"effective: apsystems (default)",d=`effective: ${s}`,p=this.typedMac!==(e.mac??""),h=this.typedPan!==(e.pan_override??""),m=p||h,f=p&&this.typedMac!==""&&!Et(this.typedMac),_=!!_n(this.typedPan)||!!wn(this.typedMac),k=m&&!_,A=zn(this.typedChannel),x=A||m&&(f||k),P="";if(f)P="MAC must be 6 colon-separated hex octets (e.g. aa:bb:cc:dd:ee:ff).";else if(m&&k)P="Cannot resolve effective PAN; refusing to save MAC / PAN-override changes.";return o`
      <div class="grid">
        <label>
          ECU ID
          <input
            id="ecu_id"
            type="text"
            placeholder=${"e.g. the serial on the device label"}
            .value=${r}
          />
          <div class="hint">
            effective: ${e.ecu_id||"(none — blank in Modbus)"}${n?o` · suggestion: ${n}`:c}
          </div>
        </label>
        <label>
          MAC
          <input
            id="mac"
            type="text"
            placeholder="aa:bb:cc:dd:ee:ff"
            pattern="^[0-9a-fA-F]{2}(:[0-9a-fA-F]{2}){5}$"
            .value=${e.mac??""}
            @input=${this.onMacInput}
          />
          ${a?o`<div class="hint">${a}</div>`:c}
          ${f?o`<div class="err-inline">Use colon-separated hex (e.g. aa:bb:cc:dd:ee:ff).</div>`:c}
        </label>
        <label>
          PAN override
          <input
            id="pan_override"
            type="text"
            placeholder="auto from MAC"
            .value=${e.pan_override??""}
            @input=${this.onPanInput}
          />
          ${l?o`<div class="hint">${l}</div>`:c}
        </label>
        <label>
          ZigBee channel
          <input
            id="channel"
            type="number"
            min="11"
            max="26"
            step="1"
            placeholder=${`auto (${$n})`}
            .value=${kn(e.channel)}
            @input=${this.onChannelInput}
          />
          ${d?o`<div class="hint">${d}</div>`:c}
          ${A?o`<div class="err-inline">Channel must be empty (auto) or an integer 11–26.</div>`:c}
        </label>
        <label>
          ZigBee type
          <select id="zigbee_type" .value=${e.zigbee_type||"apsystems"}>
            <option value="apsystems">apsystems</option>
            <option value="general">general</option>
          </select>
          ${u?o`<div class="hint">${u}</div>`:c}
        </label>
        ${P?o`<div class="banner err">${P}</div>`:c}
        <div class="actions">
          <button class="save" ?disabled=${x} @click=${this.save}>
            Save
          </button>
        </div>
      </div>
      ${this.confirming?this.renderDialog():c}
    `}renderDialog(){let e=this.effectivePAN(),t=this.pendingDetail?this.computeEffectivePAN(this.pendingDetail):"",r=!!this.pendingDetail&&(this.pendingDetail.mac??"")!==(this.settings.mac??"");return o`
      <div class="backdrop" @click=${this.onBackdropClick}>
        <div class="dialog" role="dialog" aria-modal="true" @click=${this.stop}>
          <h3>Confirm PAN change</h3>
          <p>
            Effective PAN ${e||"—"} → ${t||"—"}. Inverters bonded to
            ${e||"the current PAN"} may stop responding.
          </p>
          ${r?o`<p class="warn">
                Applying a new MAC drops the network for a few seconds, up to
                ~15 s if the kernel is slow. Your browser may reconnect
                automatically; if not, refresh.
              </p>`:c}
          <label for="confirm_pwd">Password</label>
          <input
            id="confirm_pwd"
            type="password"
            autocomplete="current-password"
            @keydown=${this.onPwdKey}
            ?disabled=${this.pwdBusy}
          />
          ${this.pwdError?o`<div class="err">${this.pwdError}</div>`:c}
          <div class="row">
            <button class="secondary" @click=${this.confirmCancel} ?disabled=${this.pwdBusy}>
              Cancel
            </button>
            <button class="primary" @click=${this.confirmSubmit} ?disabled=${this.pwdBusy}>
              Confirm
            </button>
          </div>
        </div>
      </div>
    `}}function _n(e){let t=(e||"").trim().replace(/^0x/i,"");if(!t)return"";if(!/^[0-9a-fA-F]{1,4}$/.test(t))return"";return t.toUpperCase().padStart(4,"0")}function wn(e){let t=(e||"").trim();if(!t||!Et(t))return"";return t.replace(/:/g,"").slice(-4).toUpperCase()}function Et(e){return/^[0-9a-fA-F]{2}(:[0-9a-fA-F]{2}){5}$/.test(e)}function kn(e){return e&&e>0?String(e):""}function Ki(e){let t=(e||"").trim();if(!t)return 0;let r=Number(t);return Number.isInteger(r)?r:0}function zn(e){let t=(e||"").trim();if(!t)return!1;let r=Number(t);if(!Number.isInteger(r))return!0;return r<11||r>26}customElements.define("settings-form",En);class Sn extends v{static properties={pwError:{state:!0},pwNotice:{state:!0},pwBusy:{state:!0},recError:{state:!0},recBusy:{state:!0},newCode:{state:!0}};constructor(){super();this.changePassword=async(e)=>{if(e.preventDefault(),this.pwBusy)return;if(this.pwError="",this.pwNotice="",this.val("new")!==this.val("new2")){this.pwError="New passwords do not match.";return}this.pwBusy=!0;try{await b.changePassword(this.val("cur"),this.val("new")),this.pwNotice="Password changed.",this.clear("cur"),this.clear("new"),this.clear("new2")}catch(t){this.pwError=t.message||"failed"}finally{this.pwBusy=!1}};this.regenerate=async()=>{if(this.recBusy)return;this.recError="",this.newCode="",this.recBusy=!0;try{let e=await b.regenerateRecovery();this.newCode=e.recovery_code}catch(e){this.recError=e.message||"failed"}finally{this.recBusy=!1}};this.pwError="",this.pwNotice="",this.pwBusy=!1,this.recError="",this.recBusy=!1,this.newCode=""}static styles=y`
    :host { display: block; }
    h3 { font-size: 13px; margin: 0 0 12px; color: var(--text); }
    .section + .section { margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--border); }
    label { display: block; font-size: 12px; color: var(--muted); margin: 12px 0 6px; }
    label:first-of-type { margin-top: 0; }
    input {
      width: 100%;
      box-sizing: border-box;
      padding: 9px 12px;
      background: var(--bar-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--text);
      font-size: 14px;
    }
    button {
      margin-top: 14px;
      padding: 9px 16px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    button.primary { background: var(--accent); color: #04222b; border: none; }
    button.secondary { background: transparent; color: var(--muted); border: 1px solid var(--border); }
    button.secondary:hover { color: var(--text); border-color: var(--muted); }
    button:disabled { opacity: 0.6; cursor: default; }
    .muted { color: var(--muted); font-size: 13px; margin: 0 0 6px; }
    .banner { border-radius: 8px; padding: 8px 12px; font-size: 13px; margin-top: 12px; }
    .banner.ok { color: var(--ok); border: 1px solid var(--ok); background: color-mix(in srgb, var(--ok) 12%, transparent); }
    .banner.err { color: var(--err); border: 1px solid var(--err); background: color-mix(in srgb, var(--err) 12%, transparent); }
    .code {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 16px;
      letter-spacing: 0.06em;
      text-align: center;
      background: var(--bar-bg);
      border: 1px solid var(--accent);
      border-radius: 8px;
      padding: 12px;
      color: var(--text);
      user-select: all;
      margin-top: 12px;
    }
  `;val(e){return this.renderRoot.querySelector(`#${e}`)?.value??""}clear(e){let t=this.renderRoot.querySelector(`#${e}`);if(t)t.value=""}render(){return o`
      <div class="section">
        <h3>Change password</h3>
        <form @submit=${this.changePassword}>
          <label for="cur">Current password</label>
          <input id="cur" type="password" autocomplete="current-password" ?disabled=${this.pwBusy} />
          <label for="new">New password</label>
          <input id="new" type="password" autocomplete="new-password" ?disabled=${this.pwBusy} />
          <label for="new2">Confirm new password</label>
          <input id="new2" type="password" autocomplete="new-password" ?disabled=${this.pwBusy} />
          <button class="primary" type="submit" ?disabled=${this.pwBusy}>
            ${this.pwBusy?"…":"Change password"}
          </button>
          ${this.pwNotice?o`<div class="banner ok">${this.pwNotice}</div>`:c}
          ${this.pwError?o`<div class="banner err">⚠ ${this.pwError}</div>`:c}
        </form>
      </div>

      <div class="section">
        <h3>Recovery code</h3>
        <p class="muted">
          The recovery code resets your password without console access. Generating a
          new one invalidates the previous code. It's shown only once.
        </p>
        <button class="secondary" type="button" @click=${this.regenerate} ?disabled=${this.recBusy}>
          ${this.recBusy?"…":"Generate new recovery code"}
        </button>
        ${this.newCode?o`<div class="code">${this.newCode}</div>
              <p class="muted" style="margin-top:8px">Write this down now — it won't be shown again.</p>`:c}
        ${this.recError?o`<div class="banner err">⚠ ${this.recError}</div>`:c}
      </div>
    `}}customElements.define("account-security-form",Sn);class Pn extends v{static properties={settings:{state:!0},hostname:{state:!0},error:{state:!0},notice:{state:!0},loading:{state:!0},saving:{state:!0}};constructor(){super();this.onSave=async(e)=>{this.saving=!0,this.notice="",this.error="";try{this.settings=await b.saveSettings(e.detail),this.notice="Settings saved."}catch(t){this.error=t.message}finally{this.saving=!1,await this.load()}};this.settings=null,this.hostname="",this.error="",this.notice="",this.loading=!1,this.saving=!1}static styles=y`
    :host { display: block; }
    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 24px;
      max-width: 560px;
    }
    .panel + .panel { margin-top: 22px; }
    h2 { font-size: 15px; margin: 0 0 16px; color: var(--text); }
    .banner { border-radius: 8px; padding: 10px 12px; font-size: 13px; margin-bottom: 16px; }
    .banner.ok { color: var(--ok); border: 1px solid var(--ok); background: color-mix(in srgb, var(--ok) 12%, transparent); }
    .banner.err { color: var(--err); border: 1px solid var(--err); background: color-mix(in srgb, var(--err) 12%, transparent); }
    .loading { color: var(--muted); font-size: 13px; }
  `;connectedCallback(){super.connectedCallback(),this.load(),this.loadHostname()}async load(){this.loading=!0;try{let e=await b.getSettings();this.settings=e.settings??null,this.error=e.error??""}catch(e){this.error=e.message}finally{this.loading=!1}}async loadHostname(){try{let e=await b.system();this.hostname=e?.ecu?.hostname??""}catch{this.hostname=""}}render(){return o`
      <div class="panel">
        <h2>ECU settings</h2>
        ${this.notice?o`<div class="banner ok">${this.notice}</div>`:c}
        ${this.error?o`<div class="banner err">⚠ ${this.error}</div>`:c}
        ${this.loading&&!this.settings?o`<div class="loading">Loading…</div>`:o`<settings-form
              .settings=${this.settings??{ecu_id:"",mac:"",pan_override:"",zigbee_type:"apsystems"}}
              .hostname=${this.hostname}
              @save=${this.onSave}
            ></settings-form>`}
      </div>
      <div class="panel">
        <h2>Account &amp; security</h2>
        <account-security-form></account-security-form>
      </div>
    `}}customElements.define("settings-view",Pn);class Cn extends v{static properties={state:{state:!0},loading:{state:!0},error:{state:!0},notice:{state:!0},adding:{state:!0},addError:{state:!0},pendingFp:{state:!0},pwError:{state:!0},deleting:{state:!0}};constructor(){super();this.onVisible=()=>{if(document.visibilityState==="visible")this.load()};this.addKey=async(e)=>{if(e.preventDefault(),this.adding)return;this.addError="",this.notice="";let t=this.val("pubkey").trim();if(!t){this.addError="Paste a public key.";return}this.adding=!0;try{this.state=await b.addSshKey(t,this.val("comment").trim()),this.error=this.state.error??"",this.notice="Key added.",this.clear("pubkey"),this.clear("comment")}catch(r){this.addError=r.message||"failed"}finally{this.adding=!1}};this.cancelDelete=()=>{if(this.deleting)return;this.pendingFp="",this.pwError=""};this.confirmDelete=async()=>{if(this.deleting)return;let e=this.val("delpw");if(!e){this.pwError="Password required.";return}this.deleting=!0,this.pwError="",this.notice="";try{if(!await b.verifyPassword(e)){this.pwError="Password is wrong.";return}this.state=await b.removeSshKey(this.pendingFp),this.error=this.state.error??"",this.notice="Key removed.",this.pendingFp=""}catch(t){this.pwError=t.message||"failed"}finally{this.deleting=!1}};this.onDialogKey=(e)=>{if(e.key==="Enter")e.preventDefault(),this.confirmDelete();else if(e.key==="Escape")e.preventDefault(),this.cancelDelete()};this.state=null,this.loading=!1,this.error="",this.notice="",this.adding=!1,this.addError="",this.pendingFp="",this.pwError="",this.deleting=!1}static styles=y`
    :host { display: block; }
    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 24px;
      max-width: 680px;
    }
    .panel + .panel { margin-top: 22px; }
    h2 { font-size: 15px; margin: 0 0 4px; color: var(--text); }
    .sub { color: var(--muted); font-size: 12px; margin: 0 0 16px; }
    .banner { border-radius: 8px; padding: 10px 12px; font-size: 13px; margin-bottom: 16px; }
    .banner.ok { color: var(--ok); border: 1px solid var(--ok); background: color-mix(in srgb, var(--ok) 12%, transparent); }
    .banner.err { color: var(--err); border: 1px solid var(--err); background: color-mix(in srgb, var(--err) 12%, transparent); }
    .loading { color: var(--muted); font-size: 13px; }
    .nudge {
      border: 1px dashed var(--border);
      border-radius: 8px;
      padding: 16px;
      color: var(--muted);
      font-size: 13px;
      text-align: center;
    }
    ul.keys { list-style: none; margin: 0; padding: 0; }
    li.key {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 0;
      border-top: 1px solid var(--border);
    }
    li.key:first-child { border-top: none; }
    .keymeta { min-width: 0; }
    .comment { color: var(--text); font-size: 14px; font-weight: 600; }
    .comment.none { color: var(--muted); font-weight: 400; font-style: italic; }
    .fp {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
      color: var(--muted);
      word-break: break-all;
      margin-top: 3px;
    }
    .added { color: var(--muted); font-size: 12px; margin-top: 3px; }
    label { display: block; font-size: 12px; color: var(--muted); margin: 14px 0 6px; }
    textarea, input {
      width: 100%;
      box-sizing: border-box;
      padding: 9px 12px;
      background: var(--bar-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      color: var(--text);
      font-size: 14px;
    }
    textarea {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
      resize: vertical;
      min-height: 64px;
    }
    button {
      margin-top: 14px;
      padding: 9px 16px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    button.primary { background: var(--accent); color: #04222b; border: none; }
    button.danger {
      margin-top: 0;
      background: transparent;
      color: var(--err);
      border: 1px solid var(--err);
      padding: 6px 12px;
      flex: none;
    }
    button.danger:hover { background: color-mix(in srgb, var(--err) 12%, transparent); }
    button:disabled { opacity: 0.6; cursor: default; }
    .addrow { border-top: 1px solid var(--border); margin-top: 18px; padding-top: 6px; }
    /* step-up dialog */
    .backdrop {
      position: fixed; inset: 0;
      background: rgba(0, 0, 0, 0.55);
      display: flex; align-items: center; justify-content: center;
      z-index: 1000;
    }
    .dialog {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 20px 22px;
      max-width: 440px;
      width: 92%;
      box-sizing: border-box;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
    }
    .dialog h3 { margin: 0 0 10px; font-size: 15px; color: var(--text); }
    .dialog p { margin: 0 0 12px; font-size: 13px; color: var(--muted); line-height: 1.45; }
    .dialog .row { display: flex; gap: 10px; justify-content: flex-end; margin-top: 16px; }
    .dialog button { margin-top: 0; }
    .dialog button.secondary { background: transparent; color: var(--muted); border: 1px solid var(--border); }
    .dialog .err { color: var(--err); font-size: 12px; margin-top: 8px; }
  `;connectedCallback(){super.connectedCallback(),this.load(),document.addEventListener("visibilitychange",this.onVisible)}disconnectedCallback(){document.removeEventListener("visibilitychange",this.onVisible),super.disconnectedCallback()}async load(){this.loading=!0;try{this.state=await b.sshKeys(),this.error=this.state.error??""}catch(e){this.error=e.message}finally{this.loading=!1}}val(e){return this.renderRoot.querySelector(`#${e}`)?.value??""}clear(e){let t=this.renderRoot.querySelector(`#${e}`);if(t)t.value=""}askDelete(e){this.pendingFp=e,this.pwError="",queueMicrotask(()=>{this.renderRoot.querySelector("#delpw")?.focus()})}renderKey(e){return o`
      <li class="key">
        <div class="keymeta">
          ${e.comment?o`<div class="comment">${e.comment}</div>`:o`<div class="comment none">(no comment)</div>`}
          <div class="fp">${e.fingerprint}</div>
          <div class="added">Added ${le(e.added_ms)}</div>
        </div>
        <button
          class="danger"
          type="button"
          @click=${()=>this.askDelete(e.fingerprint)}
          ?disabled=${this.deleting}
        >
          Remove
        </button>
      </li>
    `}renderKeysPanel(){let e=this.state?.keys??[],t=this.state?.provider??"";return o`
      <div class="panel">
        <h2>SSH keys</h2>
        <p class="sub">
          Authorized keys for shell access${t?o` · provider: ${t}`:c}${this.state?.host_user?o` (${this.state.host_user})`:c}.
        </p>
        ${this.notice?o`<div class="banner ok">${this.notice}</div>`:c}
        ${this.error?o`<div class="banner err">⚠ ${this.error}</div>`:c}
        ${this.loading&&!this.state?o`<div class="loading">Loading…</div>`:e.length===0?o`<div class="nudge">
                No SSH keys — add one below for shell access.
              </div>`:o`<ul class="keys">
                ${e.map((r)=>this.renderKey(r))}
              </ul>`}

        <form class="addrow" @submit=${this.addKey}>
          <label for="pubkey">Public key</label>
          <textarea
            id="pubkey"
            placeholder="ssh-ed25519 AAAA… user@host"
            spellcheck="false"
            ?disabled=${this.adding}
          ></textarea>
          <label for="comment">Comment (optional)</label>
          <input id="comment" type="text" placeholder="laptop" ?disabled=${this.adding} />
          <button class="primary" type="submit" ?disabled=${this.adding}>
            ${this.adding?"…":"Add key"}
          </button>
          ${this.addError?o`<div class="banner err" style="margin-top:12px">⚠ ${this.addError}</div>`:c}
        </form>
      </div>
    `}renderDeleteDialog(){if(!this.pendingFp)return c;return o`
      <div class="backdrop" @click=${(e)=>{if(e.target===e.currentTarget)this.cancelDelete()}}>
        <div class="dialog" role="dialog" aria-modal="true">
          <h3>Remove SSH key</h3>
          <p>
            Removing this key revokes its shell access. If it's the only key,
            you may lose console-less access to the box. Confirm with your
            password.
          </p>
          <input
            id="delpw"
            type="password"
            autocomplete="current-password"
            placeholder="Password"
            @keydown=${this.onDialogKey}
            ?disabled=${this.deleting}
          />
          ${this.pwError?o`<div class="err">${this.pwError}</div>`:c}
          <div class="row">
            <button class="secondary" type="button" @click=${this.cancelDelete} ?disabled=${this.deleting}>
              Cancel
            </button>
            <button class="danger" type="button" @click=${()=>void this.confirmDelete()} ?disabled=${this.deleting}>
              ${this.deleting?"Removing…":"Remove key"}
            </button>
          </div>
        </div>
      </div>
    `}render(){return o`
      ${this.renderKeysPanel()}
      ${this.renderDeleteDialog()}
    `}}customElements.define("security-view",Cn);class In extends v{static properties={items:{attribute:!1},route:{type:String},open:{type:Boolean},version:{type:String},commit:{type:String}};constructor(){super();this.close=()=>{this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))};this.items=[],this.route="dashboard",this.open=!1,this.version="",this.commit=""}static styles=y`
    :host { display: block; height: 100%; }
    nav {
      height: 100%;
      box-sizing: border-box;
      background: var(--surface);
      border-right: 1px solid var(--border);
      padding: 20px 12px;
      display: flex;
      flex-direction: column;
    }
    .foot {
      margin-top: auto;
      padding: 14px 12px 2px;
      font-size: 11px;
      line-height: 1.4;
      color: var(--muted);
      font-family: var(--mono);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .brand {
      font-weight: 800;
      letter-spacing: 0.06em;
      color: var(--accent);
      padding: 0 12px 20px;
      font-size: 16px;
    }
    a.item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 8px;
      color: var(--muted);
      text-decoration: none;
      font-size: 14px;
      margin-bottom: 2px;
    }
    a.item:hover { background: var(--bar-bg); color: var(--text); }
    a.item.active { background: color-mix(in srgb, var(--accent) 18%, transparent); color: var(--accent); }
    .ic { width: 18px; text-align: center; opacity: 0.8; }
    .scrim { display: none; }
    @media (max-width: 720px) {
      :host { height: auto; }
      nav {
        position: fixed;
        top: 0;
        left: 0;
        bottom: 0;
        width: 240px;
        z-index: 30;
        transform: translateX(-100%);
        transition: transform 0.2s ease;
        overflow-y: auto;
      }
      nav.open { transform: translateX(0); box-shadow: 4px 0 32px rgba(0, 0, 0, 0.5); }
      .scrim { display: block; position: fixed; inset: 0; background: rgba(0, 0, 0, 0.5); z-index: 20; }
    }
  `;render(){return o`
      <nav class=${this.open?"open":""}>
        <div class="brand">ECU CONSOLE</div>
        ${this.items.map((e)=>o`<a
            class="item ${this.route===e.id?"active":""}"
            href="#/${e.id}"
            @click=${this.close}
          ><span class="ic">${e.icon}</span>${e.label}</a>`)}
        ${this.version||this.commit?o`<div class="foot" title="OpenAPS ecu-web ${this.version}${this.commit?` (${this.commit})`:""}">
              ${this.version||"—"}${this.commit?o` · ${this.commit}`:c}
            </div>`:c}
      </nav>
      ${this.open?o`<div class="scrim" @click=${this.close}></div>`:c}
    `}}customElements.define("app-nav",In);var St=[{id:"dashboard",label:"Dashboard",icon:"▮▮"},{id:"history",label:"History",icon:"▤"},{id:"inverters",label:"Inverters",icon:"⌁"},{id:"alarms",label:"Alarms",icon:"!"},{id:"events",label:"Events",icon:"≣"},{id:"profiles",label:"Profiles",icon:"⛭"},{id:"settings",label:"Settings",icon:"⚙"},{id:"security",label:"Security",icon:"⚿"}];class Tn extends v{static properties={ready:{state:!0},authed:{state:!0},configured:{state:!0},route:{state:!0},fleet:{state:!0},system:{state:!0},names:{state:!0},customProfiles:{state:!0},navOpen:{state:!0}};constructor(){super();this.closeSSE=null;this.sysTimer=null;this.settingsCache=null;this.onUnauthorized=()=>{if(!this.authed)return;this.authed=!1,this.stopStreams(),this.fleet=null,this.system=null};this.onHash=()=>{let e=(location.hash.replace(/^#\/?/,"")||"dashboard").split("/")[0];if(this.route=St.some((t)=>t.id===e)?e:"dashboard",this.navOpen=!1,this.route==="dashboard"&&this.authed)this.fetchOverlays()};this.onAuthed=async()=>{this.authed=!0,this.configured=!0,this.startStreams()};this.logout=async()=>{try{await b.logout()}catch{}this.authed=!1,this.stopStreams(),this.fleet=null,this.system=null};this.onRename=async(e)=>{let{uid:t,name:r}=e.detail,n=this.settingsCache??{ecu_id:"",mac:"",pan_override:"",zigbee_type:""},i={...n.inverter_names??{}};if(r.trim())i[t]=r.trim();else delete i[t];let s={...n,inverter_names:i};try{await b.saveSettings(s),this.settingsCache=s,this.names=i}catch{}};this.ready=!1,this.authed=!1,this.configured=!0,this.route="dashboard",this.fleet=null,this.system=null,this.names={},this.customProfiles={},this.navOpen=!1}static styles=y`
    :host { display: block; }
    .layout { display: grid; grid-template-columns: 220px 1fr; min-height: 100vh; }
    main { padding: 24px 28px; }
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 22px;
    }
    h1 { font-size: 20px; margin: 0; color: var(--text); }
    .right { display: flex; align-items: center; gap: 16px; }
    .conn { font-size: 12px; color: var(--muted); display: flex; align-items: center; gap: 6px; }
    .dot { width: 8px; height: 8px; border-radius: 50%; }
    .dot.on { background: var(--ok); box-shadow: 0 0 6px var(--ok); }
    .dot.off { background: var(--err); }
    button.logout {
      background: transparent;
      border: 1px solid var(--border);
      color: var(--muted);
      border-radius: 8px;
      padding: 6px 12px;
      font-size: 13px;
      cursor: pointer;
    }
    button.logout:hover { color: var(--text); border-color: var(--muted); }
    .titlewrap { display: flex; align-items: center; gap: 12px; min-width: 0; }
    h1 { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    button.hamburger {
      display: none;
      background: transparent;
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: 8px;
      padding: 5px 10px;
      font-size: 17px;
      line-height: 1;
      cursor: pointer;
    }
    @media (max-width: 720px) {
      .layout {
        grid-template-columns: 1fr;
        /* On mobile, app-nav is position:fixed → its grid row is empty.
           Without this, the two implicit rows stretch (align-content: normal
           ≈ stretch) and split min-height:100vh 50/50, pushing main into the
           vertical middle. Pin row 1 to content (0) and row 2 to 1fr so main
           top-aligns and fills the viewport. */
        grid-template-rows: auto 1fr;
      }
      button.hamburger { display: inline-flex; }
      main { padding: 18px 16px; }
    }
  `;connectedCallback(){super.connectedCallback(),window.addEventListener("hashchange",this.onHash),ht(this.onUnauthorized),this.onHash(),this.init()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("hashchange",this.onHash),ht(null),this.stopStreams()}async init(){try{let e=await b.authStatus();if(this.configured=e.configured,this.authed=e.authenticated,this.authed)this.startStreams()}catch{}finally{this.ready=!0}}startStreams(){this.stopStreams(),this.closeSSE=nr((t)=>{this.fleet=t});let e=()=>b.system().then((t)=>this.system=t).catch(()=>{});e(),this.sysTimer=setInterval(e,5000),this.fetchSettings(),this.fetchOverlays()}async fetchSettings(){try{let e=await b.getSettings();if(e.settings)this.settingsCache=e.settings,this.names=e.settings.inverter_names??{}}catch{}}async fetchOverlays(){try{let e=await b.overlays(),t={};for(let r of e)for(let n of r.uids)t[n]=r.id;this.customProfiles=t}catch{}}stopStreams(){if(this.closeSSE?.(),this.closeSSE=null,this.sysTimer)clearInterval(this.sysTimer);this.sysTimer=null}activeView(){switch(this.route){case"history":return o`<history-view .fleet=${this.fleet}></history-view>`;case"inverters":return o`<inverters-view
          .fleet=${this.fleet}
          .names=${this.names}
          @rename=${this.onRename}
        ></inverters-view>`;case"alarms":return o`<alarms-view .fleet=${this.fleet}></alarms-view>`;case"events":return o`<events-view></events-view>`;case"profiles":return o`<profiles-view></profiles-view>`;case"settings":return o`<settings-view></settings-view>`;case"security":return o`<security-view></security-view>`;default:return o`<dashboard-view
          .fleet=${this.fleet}
          .system=${this.system}
          .names=${this.names}
          .profiles=${this.customProfiles}
        ></dashboard-view>`}}render(){if(!this.ready)return c;if(!this.authed)return o`<login-view .configured=${this.configured} @authed=${this.onAuthed}></login-view>`;let e=St.find((r)=>r.id===this.route)?.label??"Dashboard",t=this.system?.invdriver_connected??!1;return o`
      <div class="layout">
        <app-nav
          .items=${St}
          .route=${this.route}
          .open=${this.navOpen}
          .version=${this.system?.web_version??""}
          .commit=${this.system?.web_commit??""}
          @close=${()=>this.navOpen=!1}
        ></app-nav>
        <main>
          <div class="topbar">
            <div class="titlewrap">
              <button class="hamburger" aria-label="Menu" aria-expanded=${this.navOpen} @click=${()=>this.navOpen=!this.navOpen}>☰</button>
              <h1>${e}</h1>
            </div>
            <div class="right">
              <span class="conn">
                <span class="dot ${t?"on":"off"}"></span>
                inv-driver ${t?"connected":"down"}
              </span>
              <button class="logout" @click=${this.logout}>Sign out</button>
            </div>
          </div>
          ${this.activeView()}
        </main>
      </div>
    `}}customElements.define("ecu-app",Tn);
