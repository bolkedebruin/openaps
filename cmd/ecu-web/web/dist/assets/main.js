var Pe=globalThis,He=Pe.ShadowRoot&&(Pe.ShadyCSS===void 0||Pe.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,qe=Symbol(),_t=new WeakMap;class We{constructor(e,t,r){if(this._$cssResult$=!0,r!==qe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this._strings=t}get styleSheet(){let e=this._styleSheet,t=this._strings;if(He&&e===void 0){let r=t!==void 0&&t.length===1;if(r)e=_t.get(t);if(e===void 0){if((this._styleSheet=e=new CSSStyleSheet).replaceSync(this.cssText),r)_t.set(t,e)}}return e}toString(){return this.cssText}}var kn=(e)=>{if(e._$cssResult$===!0)return e.cssText;else if(typeof e==="number")return e;else throw Error(`Value passed to 'css' function must be a 'css' function result: ${e}. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)},zn=(e)=>new We(typeof e==="string"?e:String(e),void 0,qe),m=(e,...t)=>{let r=e.length===1?e[0]:t.reduce((n,i,s)=>n+kn(i)+e[s+1],e[0]);return new We(r,e,qe)},$t=(e,t)=>{if(He)e.adoptedStyleSheets=t.map((r)=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(let r of t){let n=document.createElement("style"),i=Pe.litNonce;if(i!==void 0)n.setAttribute("nonce",i);n.textContent=r.cssText,e.appendChild(n)}},En=(e)=>{let t="";for(let r of e.cssRules)t+=r.cssText;return zn(t)},Ke=He?(e)=>e:(e)=>e instanceof CSSStyleSheet?En(e):e;var{is:Pn,defineProperty:Sn,getOwnPropertyDescriptor:wt,getOwnPropertyNames:Cn,getOwnPropertySymbols:Zn,getPrototypeOf:kt}=Object,An=!1,P=globalThis;if(An)P.customElements??=customElements;var S=!0,T,zt=P.trustedTypes,Mn=zt?zt.emptyScript:"",Pt=S?P.reactiveElementPolyfillSupportDevMode:P.reactiveElementPolyfillSupport;if(S)P.litIssuedWarnings??=new Set,T=(e,t)=>{if(t+=` See https://lit.dev/msg/${e} for more information.`,!P.litIssuedWarnings.has(t)&&!P.litIssuedWarnings.has(e))console.warn(t),P.litIssuedWarnings.add(t)},queueMicrotask(()=>{if(T("dev-mode","Lit is in dev mode. Not recommended for production!"),P.ShadyDOM?.inUse&&Pt===void 0)T("polyfill-support-missing","Shadow DOM is being polyfilled via `ShadyDOM` but the `polyfill-support` module has not been loaded.")});var Tn=S?(e)=>{if(!P.emitLitDebugLogEvents)return;P.dispatchEvent(new CustomEvent("lit-debug",{detail:e}))}:void 0,Q=(e,t)=>e,Ge={toAttribute(e,t){switch(t){case Boolean:e=e?Mn:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e);break}return e},fromAttribute(e,t){let r=e;switch(t){case Boolean:r=e!==null;break;case Number:r=e===null?null:Number(e);break;case Object:case Array:try{r=JSON.parse(e)}catch(n){r=null}break}return r}},St=(e,t)=>!Pn(e,t),Et={attribute:!0,type:String,converter:Ge,reflect:!1,useDefault:!1,hasChanged:St};Symbol.metadata??=Symbol("metadata");P.litPropertyMetadata??=new WeakMap;class C extends HTMLElement{static addInitializer(e){this.__prepare(),(this._initializers??=[]).push(e)}static get observedAttributes(){return this.finalize(),this.__attributeToPropertyMap&&[...this.__attributeToPropertyMap.keys()]}static createProperty(e,t=Et){if(t.state)t.attribute=!1;if(this.__prepare(),this.prototype.hasOwnProperty(e))t=Object.create(t),t.wrapped=!0;if(this.elementProperties.set(e,t),!t.noAccessor){let r=S?Symbol.for(`${String(e)} (@property() cache)`):Symbol(),n=this.getPropertyDescriptor(e,r,t);if(n!==void 0)Sn(this.prototype,e,n)}}static getPropertyDescriptor(e,t,r){let{get:n,set:i}=wt(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};if(S&&n==null){if("value"in(wt(this.prototype,e)??{}))throw Error(`Field ${JSON.stringify(String(e))} on ${this.name} was declared as a reactive property but it's actually declared as a value on the prototype. Usually this is due to using @property or @state on a method.`);T("reactive-property-without-getter",`Field ${JSON.stringify(String(e))} on ${this.name} was declared as a reactive property but it does not have a getter. This will be an error in a future version of Lit.`)}return{get:n,set(s){let a=n?.call(this);i?.call(this,s),this.requestUpdate(e,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Et}static __prepare(){if(this.hasOwnProperty(Q("elementProperties",this)))return;let e=kt(this);if(e.finalize(),e._initializers!==void 0)this._initializers=[...e._initializers];this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Q("finalized",this)))return;if(this.finalized=!0,this.__prepare(),this.hasOwnProperty(Q("properties",this))){let t=this.properties,r=[...Cn(t),...Zn(t)];for(let n of r)this.createProperty(n,t[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[r,n]of t)this.elementProperties.set(r,n)}this.__attributeToPropertyMap=new Map;for(let[t,r]of this.elementProperties){let n=this.__attributeNameForProperty(t,r);if(n!==void 0)this.__attributeToPropertyMap.set(n,t)}if(this.elementStyles=this.finalizeStyles(this.styles),S){if(this.hasOwnProperty("createProperty"))T("no-override-create-property","Overriding ReactiveElement.createProperty() is deprecated. The override will not be called with standard decorators");if(this.hasOwnProperty("getPropertyDescriptor"))T("no-override-get-property-descriptor","Overriding ReactiveElement.getPropertyDescriptor() is deprecated. The override will not be called with standard decorators")}}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let n of r)t.unshift(Ke(n))}else if(e!==void 0)t.push(Ke(e));return t}static __attributeNameForProperty(e,t){let r=t.attribute;return r===!1?void 0:typeof r==="string"?r:typeof e==="string"?e.toLowerCase():void 0}constructor(){super();this.__instanceProperties=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.__reflectingProperty=null,this.__initialize()}__initialize(){this.__updatePromise=new Promise((e)=>this.enableUpdating=e),this._$changedProperties=new Map,this.__saveInstanceProperties(),this.requestUpdate(),this.constructor._initializers?.forEach((e)=>e(this))}addController(e){if((this.__controllers??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected)e.hostConnected?.()}removeController(e){this.__controllers?.delete(e)}__saveInstanceProperties(){let e=new Map,t=this.constructor.elementProperties;for(let r of t.keys())if(this.hasOwnProperty(r))e.set(r,this[r]),delete this[r];if(e.size>0)this.__instanceProperties=e}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return $t(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this.__controllers?.forEach((e)=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this.__controllers?.forEach((e)=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$attributeToProperty(e,r)}__propertyToAttribute(e,t){let n=this.constructor.elementProperties.get(e),i=this.constructor.__attributeNameForProperty(e,n);if(i!==void 0&&n.reflect===!0){let a=(n.converter?.toAttribute!==void 0?n.converter:Ge).toAttribute(t,n.type);if(S&&this.constructor.enabledWarnings.includes("migration")&&a===void 0)T("undefined-attribute-value",`The attribute value for the ${e} property is undefined on element ${this.localName}. The attribute will be removed, but in the previous version of \`ReactiveElement\`, the attribute would not have changed.`);if(this.__reflectingProperty=e,a==null)this.removeAttribute(i);else this.setAttribute(i,a);this.__reflectingProperty=null}}_$attributeToProperty(e,t){let r=this.constructor,n=r.__attributeToPropertyMap.get(e);if(n!==void 0&&this.__reflectingProperty!==n){let i=r.getPropertyOptions(n),s=typeof i.converter==="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:Ge;this.__reflectingProperty=n;let a=s.fromAttribute(t,i.type);this[n]=a??this.__defaultValues?.get(n)??a,this.__reflectingProperty=null}}requestUpdate(e,t,r,n=!1,i){if(e!==void 0){if(S&&e instanceof Event)T("","The requestUpdate() method was called with an Event as the property name. This is probably a mistake caused by binding this.requestUpdate as an event listener. Instead bind a function that will call it with no arguments: () => this.requestUpdate()");let s=this.constructor;if(n===!1)i=this[e];if(r??=s.getPropertyOptions(e),(r.hasChanged??St)(i,t)||r.useDefault&&r.reflect&&i===this.__defaultValues?.get(e)&&!this.hasAttribute(s.__attributeNameForProperty(e,r)))this._$changeProperty(e,t,r);else return}if(this.isUpdatePending===!1)this.__updatePromise=this.__enqueueUpdate()}_$changeProperty(e,t,{useDefault:r,reflect:n,wrapped:i},s){if(r&&!(this.__defaultValues??=new Map).has(e)){if(this.__defaultValues.set(e,s??t??this[e]),i!==!0||s!==void 0)return}if(!this._$changedProperties.has(e)){if(!this.hasUpdated&&!r)t=void 0;this._$changedProperties.set(e,t)}if(n===!0&&this.__reflectingProperty!==e)(this.__reflectingProperties??=new Set).add(e)}async __enqueueUpdate(){this.isUpdatePending=!0;try{await this.__updatePromise}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();if(e!=null)await e;return!this.isUpdatePending}scheduleUpdate(){let e=this.performUpdate();if(S&&this.constructor.enabledWarnings.includes("async-perform-update")&&typeof e?.then==="function")T("async-perform-update",`Element ${this.localName} returned a Promise from performUpdate(). This behavior is deprecated and will be removed in a future version of ReactiveElement.`);return e}performUpdate(){if(!this.isUpdatePending)return;if(Tn?.({kind:"update"}),!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),S){let i=[...this.constructor.elementProperties.keys()].filter((s)=>this.hasOwnProperty(s)&&(s in kt(this)));if(i.length)throw Error(`The following properties on element ${this.localName} will not trigger updates as expected because they are set using class fields: ${i.join(", ")}. Native class fields and some compiled output will overwrite accessors used for detecting changes. See https://lit.dev/msg/class-field-shadowing for more information.`)}if(this.__instanceProperties){for(let[n,i]of this.__instanceProperties)this[n]=i;this.__instanceProperties=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[n,i]of r){let{wrapped:s}=i,a=this[n];if(s===!0&&!this._$changedProperties.has(n)&&a!==void 0)this._$changeProperty(n,void 0,i,a)}}let e=!1,t=this._$changedProperties;try{if(e=this.shouldUpdate(t),e)this.willUpdate(t),this.__controllers?.forEach((r)=>r.hostUpdate?.()),this.update(t);else this.__markUpdated()}catch(r){throw e=!1,this.__markUpdated(),r}if(e)this._$didUpdate(t)}willUpdate(e){}_$didUpdate(e){if(this.__controllers?.forEach((t)=>t.hostUpdated?.()),!this.hasUpdated)this.hasUpdated=!0,this.firstUpdated(e);if(this.updated(e),S&&this.isUpdatePending&&this.constructor.enabledWarnings.includes("change-in-update"))T("change-in-update",`Element ${this.localName} scheduled an update (generally because a property was set) after an update completed, causing a new update to be scheduled. This is inefficient and should be avoided unless the next update can only be scheduled as a side effect of the previous update.`)}__markUpdated(){this._$changedProperties=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.__updatePromise}shouldUpdate(e){return!0}update(e){this.__reflectingProperties&&=this.__reflectingProperties.forEach((t)=>this.__propertyToAttribute(t,this[t])),this.__markUpdated()}updated(e){}firstUpdated(e){}}C.elementStyles=[];C.shadowRootOptions={mode:"open"};C[Q("elementProperties",C)]=new Map;C[Q("finalized",C)]=new Map;Pt?.({ReactiveElement:C});if(S){C.enabledWarnings=["change-in-update","async-perform-update"];let e=function(t){if(!t.hasOwnProperty(Q("enabledWarnings",t)))t.enabledWarnings=t.enabledWarnings.slice()};C.enableWarning=function(t){if(e(this),!this.enabledWarnings.includes(t))this.enabledWarnings.push(t)},C.disableWarning=function(t){e(this);let r=this.enabledWarnings.indexOf(t);if(r>=0)this.enabledWarnings.splice(r,1)}}(P.reactiveElementVersions??=[]).push("2.1.2");if(S&&P.reactiveElementVersions.length>1)queueMicrotask(()=>{T("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.")});var Z=globalThis,x=(e)=>{if(!Z.emitLitDebugLogEvents)return;Z.dispatchEvent(new CustomEvent("lit-debug",{detail:e}))},Rn=0,he;Z.litIssuedWarnings??=new Set,he=(e,t)=>{if(t+=e?` See https://lit.dev/msg/${e} for more information.`:"",!Z.litIssuedWarnings.has(t)&&!Z.litIssuedWarnings.has(e))console.warn(t),Z.litIssuedWarnings.add(t)},queueMicrotask(()=>{he("dev-mode","Lit is in dev mode. Not recommended for production!")});var R=Z.ShadyDOM?.inUse&&Z.ShadyDOM?.noPatch===!0?Z.ShadyDOM.wrap:(e)=>e,Se=Z.trustedTypes,Ct=Se?Se.createPolicy("lit-html",{createHTML:(e)=>e}):void 0,In=(e)=>e,Me=(e,t,r)=>In,Nn=(e)=>{if(X!==Me)throw Error("Attempted to overwrite existing lit-html security policy. setSanitizeDOMValueFactory should be called at most once.");X=e},On=()=>{X=Me},et=(e,t,r)=>X(e,t,r),Nt="$lit$",L=`lit$${Math.random().toFixed(9).slice(2)}$`,Ot="?"+L,Dn=`<${Ot}>`,K=document,me=()=>K.createComment(""),fe=(e)=>e===null||typeof e!="object"&&typeof e!="function",tt=Array.isArray,Ln=(e)=>tt(e)||typeof e?.[Symbol.iterator]==="function",Xe=`[ 	
\f\r]`,Fn=`[^ 	
\f\r"'\`<>=]`,Un=`[^\\s"'>=/]`,de=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Zt=1,Je=2,Bn=3,At=/-->/g,Mt=/>/g,H=new RegExp(`>|${Xe}(?:(${Un}+)(${Xe}*=${Xe}*(?:${Fn}|("|')|))|$)`,"g"),jn=0,Tt=1,Vn=2,Rt=3,Ye=/'/g,Qe=/"/g,Dt=/^(?:script|style|textarea|title)$/i,Hn=1,Ce=2,Ze=3,rt=1,Ae=2,qn=3,Wn=4,Kn=5,nt=6,Gn=7,it=(e)=>(t,...r)=>{if(t.some((n)=>n===void 0))console.warn(`Some template strings are undefined.
This is probably caused by illegal octal escape sequences.`);if(r.some((n)=>n?._$litStatic$))he("",`Static values 'literal' or 'unsafeStatic' cannot be used as values to non-static templates.
Please use the static 'html' tag function. See https://lit.dev/docs/templates/expressions/#static-expressions`);return{["_$litType$"]:e,strings:t,values:r}},o=it(Hn),A=it(Ce),qi=it(Ze),G=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),It=new WeakMap,W=K.createTreeWalker(K,129),X=Me;function Lt(e,t){if(!tt(e)||!e.hasOwnProperty("raw")){let r="invalid template strings array";throw r=`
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
`),Error(r)}return Ct!==void 0?Ct.createHTML(t):t}var Xn=(e,t)=>{let r=e.length-1,n=[],i=t===Ce?"<svg>":t===Ze?"<math>":"",s,a=de;for(let d=0;d<r;d++){let u=e[d],p=-1,g,b=0,v;while(b<u.length){if(a.lastIndex=b,v=a.exec(u),v===null)break;if(b=a.lastIndex,a===de){if(v[Zt]==="!--")a=At;else if(v[Zt]!==void 0)a=Mt;else if(v[Je]!==void 0){if(Dt.test(v[Je]))s=new RegExp(`</${v[Je]}`,"g");a=H}else if(v[Bn]!==void 0)throw Error("Bindings in tag names are not supported. Please use static templates instead. See https://lit.dev/docs/templates/expressions/#static-expressions")}else if(a===H)if(v[jn]===">")a=s??de,p=-1;else if(v[Tt]===void 0)p=-2;else p=a.lastIndex-v[Vn].length,g=v[Tt],a=v[Rt]===void 0?H:v[Rt]==='"'?Qe:Ye;else if(a===Qe||a===Ye)a=H;else if(a===At||a===Mt)a=de;else a=H,s=void 0}console.assert(p===-1||a===H||a===Ye||a===Qe,"unexpected parse state B");let w=a===H&&e[d+1].startsWith("/>")?" ":"";i+=a===de?u+Dn:p>=0?(n.push(g),u.slice(0,p)+Nt+u.slice(p))+L+w:u+L+(p===-2?d:w)}let l=i+(e[r]||"<?>")+(t===Ce?"</svg>":t===Ze?"</math>":"");return[Lt(e,l),n]};class ge{constructor({strings:e,["_$litType$"]:t},r){this.parts=[];let n,i=0,s=0,a=e.length-1,l=this.parts,[d,u]=Xn(e,t);if(this.el=ge.createElement(d,r),W.currentNode=this.el.content,t===Ce||t===Ze){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}while((n=W.nextNode())!==null&&l.length<a){if(n.nodeType===1){{let p=n.localName;if(/^(?:textarea|template)$/i.test(p)&&n.innerHTML.includes(L)){let g=`Expressions are not supported inside \`${p}\` elements. See https://lit.dev/msg/expression-in-${p} for more information.`;if(p==="template")throw Error(g);else he("",g)}}if(n.hasAttributes()){for(let p of n.getAttributeNames())if(p.endsWith(Nt)){let g=u[s++],v=n.getAttribute(p).split(L),w=/([.?@])?(.*)/.exec(g);l.push({type:rt,index:i,name:w[2],strings:v,ctor:w[1]==="."?Ut:w[1]==="?"?Bt:w[1]==="@"?jt:be}),n.removeAttribute(p)}else if(p.startsWith(L))l.push({type:nt,index:i}),n.removeAttribute(p)}if(Dt.test(n.tagName)){let p=n.textContent.split(L),g=p.length-1;if(g>0){n.textContent=Se?Se.emptyScript:"";for(let b=0;b<g;b++)n.append(p[b],me()),W.nextNode(),l.push({type:Ae,index:++i});n.append(p[g],me())}}}else if(n.nodeType===8)if(n.data===Ot)l.push({type:Ae,index:i});else{let g=-1;while((g=n.data.indexOf(L,g+1))!==-1)l.push({type:Gn,index:i}),g+=L.length-1}i++}if(u.length!==s)throw Error('Detected duplicate attribute bindings. This occurs if your template has duplicate attributes on an element tag. For example "<input ?disabled=${true} ?disabled=${false}>" contains a duplicate "disabled" attribute. The error was detected in the following template: \n`'+e.join("${...}")+"`");x&&x({kind:"template prep",template:this,clonableTemplate:this.el,parts:this.parts,strings:e})}static createElement(e,t){let r=K.createElement("template");return r.innerHTML=e,r}}function ee(e,t,r=e,n){if(t===G)return t;let i=n!==void 0?r.__directives?.[n]:r.__directive,s=fe(t)?void 0:t._$litDirective$;if(i?.constructor!==s){if(i?._$notifyDirectiveConnectionChanged?.(!1),s===void 0)i=void 0;else i=new s(e),i._$initialize(e,r,n);if(n!==void 0)(r.__directives??=[])[n]=i;else r.__directive=i}if(i!==void 0)t=ee(e,i._$resolve(e,t.values),i,n);return t}class Ft{constructor(e,t){this._$parts=[],this._$disconnectableChildren=void 0,this._$template=e,this._$parent=t}get parentNode(){return this._$parent.parentNode}get _$isConnected(){return this._$parent._$isConnected}_clone(e){let{el:{content:t},parts:r}=this._$template,n=(e?.creationScope??K).importNode(t,!0);W.currentNode=n;let i=W.nextNode(),s=0,a=0,l=r[0];while(l!==void 0){if(s===l.index){let d;if(l.type===Ae)d=new ve(i,i.nextSibling,this,e);else if(l.type===rt)d=new l.ctor(i,l.name,l.strings,this,e);else if(l.type===nt)d=new Vt(i,this,e);this._$parts.push(d),l=r[++a]}if(s!==l?.index)i=W.nextNode(),s++}return W.currentNode=K,n}_update(e){let t=0;for(let r of this._$parts){if(r!==void 0)if(x&&x({kind:"set part",part:r,value:e[t],valueIndex:t,values:e,templateInstance:this}),r.strings!==void 0)r._$setValue(e,r,t),t+=r.strings.length-2;else r._$setValue(e[t]);t++}}}class ve{get _$isConnected(){return this._$parent?._$isConnected??this.__isConnected}constructor(e,t,r,n){this.type=Ae,this._$committedValue=c,this._$disconnectableChildren=void 0,this._$startNode=e,this._$endNode=t,this._$parent=r,this.options=n,this.__isConnected=n?.isConnected??!0,this._textSanitizer=void 0}get parentNode(){let e=R(this._$startNode).parentNode,t=this._$parent;if(t!==void 0&&e?.nodeType===11)e=t.parentNode;return e}get startNode(){return this._$startNode}get endNode(){return this._$endNode}_$setValue(e,t=this){if(this.parentNode===null)throw Error("This `ChildPart` has no `parentNode` and therefore cannot accept a value. This likely means the element containing the part was manipulated in an unsupported way outside of Lit's control such that the part's marker nodes were ejected from DOM. For example, setting the element's `innerHTML` or `textContent` can do this.");if(e=ee(this,e,t),fe(e)){if(e===c||e==null||e===""){if(this._$committedValue!==c)x&&x({kind:"commit nothing to child",start:this._$startNode,end:this._$endNode,parent:this._$parent,options:this.options}),this._$clear();this._$committedValue=c}else if(e!==this._$committedValue&&e!==G)this._commitText(e)}else if(e._$litType$!==void 0)this._commitTemplateResult(e);else if(e.nodeType!==void 0){if(this.options?.host===e){this._commitText("[probable mistake: rendered a template's host in itself (commonly caused by writing ${this} in a template]"),console.warn("Attempted to render the template host",e,"inside itself. This is almost always a mistake, and in dev mode ","we render some warning text. In production however, we'll ","render it, which will usually result in an error, and sometimes ","in the element disappearing from the DOM.");return}this._commitNode(e)}else if(Ln(e))this._commitIterable(e);else this._commitText(e)}_insert(e){return R(R(this._$startNode).parentNode).insertBefore(e,this._$endNode)}_commitNode(e){if(this._$committedValue!==e){if(this._$clear(),X!==Me){let t=this._$startNode.parentNode?.nodeName;if(t==="STYLE"||t==="SCRIPT"){let r="Forbidden";if(t==="STYLE")r="Lit does not support binding inside style nodes. This is a security risk, as style injection attacks can exfiltrate data and spoof UIs. Consider instead using css`...` literals to compose styles, and do dynamic styling with css custom properties, ::parts, <slot>s, and by mutating the DOM rather than stylesheets.";else r="Lit does not support binding inside script nodes. This is a security risk, as it could allow arbitrary code execution.";throw Error(r)}}x&&x({kind:"commit node",start:this._$startNode,parent:this._$parent,value:e,options:this.options}),this._$committedValue=this._insert(e)}}_commitText(e){if(this._$committedValue!==c&&fe(this._$committedValue)){let t=R(this._$startNode).nextSibling;if(this._textSanitizer===void 0)this._textSanitizer=et(t,"data","property");e=this._textSanitizer(e),x&&x({kind:"commit text",node:t,value:e,options:this.options}),t.data=e}else{let t=K.createTextNode("");if(this._commitNode(t),this._textSanitizer===void 0)this._textSanitizer=et(t,"data","property");e=this._textSanitizer(e),x&&x({kind:"commit text",node:t,value:e,options:this.options}),t.data=e}this._$committedValue=e}_commitTemplateResult(e){let{values:t,["_$litType$"]:r}=e,n=typeof r==="number"?this._$getTemplate(e):(r.el===void 0&&(r.el=ge.createElement(Lt(r.h,r.h[0]),this.options)),r);if(this._$committedValue?._$template===n)x&&x({kind:"template updating",template:n,instance:this._$committedValue,parts:this._$committedValue._$parts,options:this.options,values:t}),this._$committedValue._update(t);else{let i=new Ft(n,this),s=i._clone(this.options);x&&x({kind:"template instantiated",template:n,instance:i,parts:i._$parts,options:this.options,fragment:s,values:t}),i._update(t),x&&x({kind:"template instantiated and updated",template:n,instance:i,parts:i._$parts,options:this.options,fragment:s,values:t}),this._commitNode(s),this._$committedValue=i}}_$getTemplate(e){let t=It.get(e.strings);if(t===void 0)It.set(e.strings,t=new ge(e));return t}_commitIterable(e){if(!tt(this._$committedValue))this._$committedValue=[],this._$clear();let t=this._$committedValue,r=0,n;for(let i of e){if(r===t.length)t.push(n=new ve(this._insert(me()),this._insert(me()),this,this.options));else n=t[r];n._$setValue(i),r++}if(r<t.length)this._$clear(n&&R(n._$endNode).nextSibling,r),t.length=r}_$clear(e=R(this._$startNode).nextSibling,t){this._$notifyConnectionChanged?.(!1,!0,t);while(e!==this._$endNode){let r=R(e).nextSibling;R(e).remove(),e=r}}setConnected(e){if(this._$parent===void 0)this.__isConnected=e,this._$notifyConnectionChanged?.(e);else throw Error("part.setConnected() may only be called on a RootPart returned from render().")}}class be{get tagName(){return this.element.tagName}get _$isConnected(){return this._$parent._$isConnected}constructor(e,t,r,n,i){if(this.type=rt,this._$committedValue=c,this._$disconnectableChildren=void 0,this.element=e,this.name=t,this._$parent=n,this.options=i,r.length>2||r[0]!==""||r[1]!=="")this._$committedValue=Array(r.length-1).fill(new String),this.strings=r;else this._$committedValue=c;this._sanitizer=void 0}_$setValue(e,t=this,r,n){let i=this.strings,s=!1;if(i===void 0){if(e=ee(this,e,t,0),s=!fe(e)||e!==this._$committedValue&&e!==G,s)this._$committedValue=e}else{let a=e;e=i[0];let l,d;for(l=0;l<i.length-1;l++){if(d=ee(this,a[r+l],t,l),d===G)d=this._$committedValue[l];if(s||=!fe(d)||d!==this._$committedValue[l],d===c)e=c;else if(e!==c)e+=(d??"")+i[l+1];this._$committedValue[l]=d}}if(s&&!n)this._commitValue(e)}_commitValue(e){if(e===c)R(this.element).removeAttribute(this.name);else{if(this._sanitizer===void 0)this._sanitizer=X(this.element,this.name,"attribute");e=this._sanitizer(e??""),x&&x({kind:"commit attribute",element:this.element,name:this.name,value:e,options:this.options}),R(this.element).setAttribute(this.name,e??"")}}}class Ut extends be{constructor(){super(...arguments);this.type=qn}_commitValue(e){if(this._sanitizer===void 0)this._sanitizer=X(this.element,this.name,"property");e=this._sanitizer(e),x&&x({kind:"commit property",element:this.element,name:this.name,value:e,options:this.options}),this.element[this.name]=e===c?void 0:e}}class Bt extends be{constructor(){super(...arguments);this.type=Wn}_commitValue(e){x&&x({kind:"commit boolean attribute",element:this.element,name:this.name,value:!!(e&&e!==c),options:this.options}),R(this.element).toggleAttribute(this.name,!!e&&e!==c)}}class jt extends be{constructor(e,t,r,n,i){super(e,t,r,n,i);if(this.type=Kn,this.strings!==void 0)throw Error(`A \`<${e.localName}>\` has a \`@${t}=...\` listener with invalid content. Event listeners in templates must have exactly one expression and no surrounding text.`)}_$setValue(e,t=this){if(e=ee(this,e,t,0)??c,e===G)return;let r=this._$committedValue,n=e===c&&r!==c||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,i=e!==c&&(r===c||n);if(x&&x({kind:"commit event listener",element:this.element,name:this.name,value:e,options:this.options,removeListener:n,addListener:i,oldListener:r}),n)this.element.removeEventListener(this.name,this,r);if(i)this.element.addEventListener(this.name,this,e);this._$committedValue=e}handleEvent(e){if(typeof this._$committedValue==="function")this._$committedValue.call(this.options?.host??this.element,e);else this._$committedValue.handleEvent(e)}}class Vt{constructor(e,t,r){this.element=e,this.type=nt,this._$disconnectableChildren=void 0,this._$parent=t,this.options=r}get _$isConnected(){return this._$parent._$isConnected}_$setValue(e){x&&x({kind:"commit to element binding",element:this.element,value:e,options:this.options}),ee(this,e)}}var Jn=Z.litHtmlPolyfillSupportDevMode;Jn?.(ge,ve);(Z.litHtmlVersions??=[]).push("3.3.3");if(Z.litHtmlVersions.length>1)queueMicrotask(()=>{he("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.")});var pe=(e,t,r)=>{if(t==null)throw TypeError(`The container to render into may not be ${t}`);let n=Rn++,i=r?.renderBefore??t,s=i._$litPart$;if(x&&x({kind:"begin render",id:n,value:e,container:t,options:r,part:s}),s===void 0){let a=r?.renderBefore??null;i._$litPart$=s=new ve(t.insertBefore(me(),a),a,void 0,r??{})}return s._$setValue(e),x&&x({kind:"end render",id:n,value:e,container:t,options:r,part:s}),s};pe.setSanitizer=Nn,pe.createSanitizer=et,pe._testOnlyClearSanitizerFactoryDoNotCallOrElse=On;var Yn=(e,t)=>e,ot=!0,F=globalThis,Ht;if(ot)F.litIssuedWarnings??=new Set,Ht=(e,t)=>{if(t+=` See https://lit.dev/msg/${e} for more information.`,!F.litIssuedWarnings.has(t)&&!F.litIssuedWarnings.has(e))console.warn(t),F.litIssuedWarnings.add(t)};class h extends C{constructor(){super(...arguments);this.renderOptions={host:this},this.__childPart=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();if(!this.hasUpdated)this.renderOptions.isConnected=this.isConnected;super.update(e),this.__childPart=pe(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.__childPart?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.__childPart?.setConnected(!1)}render(){return G}}h._$litElement$=!0;h[Yn("finalized",h)]=!0;F.litElementHydrateSupport?.({LitElement:h});var Qn=ot?F.litElementPolyfillSupportDevMode:F.litElementPolyfillSupport;Qn?.({LitElement:h});(F.litElementVersions??=[]).push("4.2.2");if(ot&&F.litElementVersions.length>1)queueMicrotask(()=>{Ht("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.")});var Kt=null;function st(e){Kt=e}async function ei(e,t){let r=(await e.text()).trim();if(r){try{let n=JSON.parse(r);if(typeof n?.error==="string"&&n.error)return n.error}catch{}return r}return`${t}: ${e.status}`}async function xe(e,t){if(e.ok)return;if(e.status===401)Kt?.();throw Error(await ei(e,t))}async function O(e){let t=await fetch(e,{credentials:"same-origin"});return await xe(t,e),await t.json()}async function Te(e,t){let r=await fetch(e,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});await xe(r,e)}async function M(e,t){let r=await fetch(e,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});return await xe(r,e),await r.json()}async function qt(e,t){let r=await fetch(e,{method:"PUT",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});return await xe(r,e),await r.json()}function te(e){if(!e||!e.op)return!1;return e.stage!==""&&e.stage!=="done"&&e.stage!=="aborted"&&e.stage!=="error"}async function Wt(e,t){let r=await fetch(e,{method:"DELETE",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});return await xe(r,e),await r.json()}var f={authStatus:()=>O("/api/auth/status"),setup:(e)=>M("/api/auth/setup",{password:e}),login:(e)=>Te("/api/auth/login",{password:e}),logout:()=>Te("/api/auth/logout",{}),recover:(e,t)=>M("/api/auth/recover",{recovery_code:e,password:t}),changePassword:(e,t)=>Te("/api/auth/change-password",{current_password:e,new_password:t}),regenerateRecovery:()=>M("/api/auth/recovery",{}),fleet:()=>O("/api/fleet"),system:()=>O("/api/system"),history:()=>O("/api/history"),events:(e={})=>{let t=new URLSearchParams;if(e.since_ms)t.set("since_ms",String(e.since_ms));if(e.kind)t.set("kind",e.kind);if(e.severity)t.set("severity",e.severity);if(e.inverter_uid)t.set("inverter_uid",e.inverter_uid);if(e.limit)t.set("limit",String(e.limit));let r=t.toString();return O("/api/events"+(r?`?${r}`:""))},getSettings:async()=>{let e=await O("/api/settings");if(e.error)return{error:e.error};return{settings:{ecu_id:e.ecu_id,mac:e.mac,pan_override:e.pan_override,zigbee_type:e.zigbee_type,channel:e.channel,inverter_names:e.inverter_names??{}}}},saveSettings:(e)=>qt("/api/settings",e),verifyPassword:async(e)=>{let t=await fetch("/api/auth/verify",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:e})});if(t.status===200)return!0;if(t.status===401)return!1;let r=await t.text();throw Error(r.trim()||`/api/auth/verify: ${t.status}`)},setPower:(e)=>M("/api/power",e),setInverterPhase:(e,t)=>Te("/api/inverters/phase",{uid:e,leg:t}),profiles:()=>O("/api/profiles"),overlays:()=>O("/api/overlays"),selectBase:(e)=>M("/api/profiles/base",{id:e}),saveOverlay:(e)=>qt("/api/profiles/overlay",e),deleteOverlay:(e,t)=>Wt("/api/profiles/overlay",{id:e,uids:t}),pairingScan:(e={})=>M("/api/pairing/scan",e),pairingAdd:(e)=>M("/api/pairing/add",{serial:e}),pairingReplace:(e,t)=>M("/api/pairing/replace",{old_uid:e,new_serial:t}),pairingRekey:(e,t=0)=>M("/api/pairing/rekey",{new_pan:e,channel:t}),pairingChangeChannel:(e)=>M("/api/pairing/change-channel",{channel:e}),pairingRemove:(e,t)=>M("/api/inverters/remove",{serial:e,force:t}),pairingAbort:()=>M("/api/pairing/abort",{}),pairingStatus:()=>O("/api/pairing/status"),sshKeys:()=>O("/api/access/ssh-keys"),addSshKey:(e,t)=>M("/api/access/ssh-keys",{pubkey:e,comment:t}),removeSshKey:(e)=>Wt("/api/access/ssh-keys",{fingerprint:e})};function Gt(e,t){let r=new EventSource("/api/stream");return r.addEventListener("fleet",(n)=>{try{e(JSON.parse(n.data))}catch{}}),r.onerror=()=>t?.(),()=>r.close()}class Xt extends h{static properties={configured:{type:Boolean},error:{state:!0},busy:{state:!0},recoverMode:{state:!0},savedCode:{state:!0},copied:{state:!0}};constructor(){super();this.toggleRecover=()=>{this.recoverMode=!this.recoverMode,this.error=""};this.configured=!0,this.error="",this.busy=!1,this.recoverMode=!1,this.savedCode="",this.copied=!1}static styles=m`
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
  `;firstUpdated(){this.focusFirst()}updated(e){if(e.has("recoverMode")||e.has("savedCode"))this.focusFirst()}focusFirst(){this.renderRoot.querySelector("input")?.focus()}val(e){return this.renderRoot.querySelector(`#${e}`)?.value??""}async submit(e){if(e.preventDefault(),this.busy)return;this.error="";let t=!this.configured,r=this.configured&&this.recoverMode;if(t||r){if(this.val("pw")!==this.val("pw2")){this.error="Passwords do not match.";return}}this.busy=!0;try{if(t){let n=await f.setup(this.val("pw"));this.savedCode=n.recovery_code}else if(r){let n=await f.recover(this.val("code"),this.val("pw"));this.savedCode=n.recovery_code}else await f.login(this.val("pw")),this.done()}catch(n){this.error=n.message||"failed"}finally{this.busy=!1}}done(){this.dispatchEvent(new CustomEvent("authed",{bubbles:!0,composed:!0}))}async copyCode(){try{await navigator.clipboard?.writeText(this.savedCode),this.copied=!0}catch{}}render(){if(this.savedCode)return this.renderSaved();let e=!this.configured,t=this.configured&&this.recoverMode,r=t?"Reset password":"ECU Console",n=e?"First run — choose an operator password (min 8 characters).":t?"Enter your recovery code and a new password.":"Enter the operator password.";return o`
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
    `}}customElements.define("login-view",Xt);function E(e){if(!Number.isFinite(e))return"";return String(Number(e.toFixed(3)))}function z(e){if(!Number.isFinite(e))return"—";if(Math.abs(e)>=1000)return`${(e/1000).toFixed(2)} kW`;return`${Math.round(e)} W`}function ye(e){if(!Number.isFinite(e))return"—";let t=Math.abs(e);if(t>=1e6)return`${(e/1e6).toFixed(2)} MWh`;if(t>=1000)return`${(e/1000).toFixed(2)} kWh`;return`${Math.round(e)} Wh`}function re(e){return Number.isFinite(e)?`${e.toFixed(0)}%`:"—"}function _e(e){return e>0?`${e.toFixed(1)} V`:"—"}function Re(e){return e>0?`${e.toFixed(2)} Hz`:"—"}function Jt(e){return Number.isFinite(e)?`${e.toFixed(2)} A`:"—"}function Ie(e){if(!(e>0))return"idle";if(e<40)return"low";if(e<85)return"mid";return"high"}function Yt(e){if(!Number.isFinite(e)||e<0)return"—";if(e<60)return`${Math.round(e)}s ago`;if(e<3600)return`${Math.round(e/60)}m ago`;return`${Math.round(e/3600)}h ago`}function at(e){return e.replace(/_/g," ").replace(/\b\w/g,(t)=>t.toUpperCase())}function Ne(e){if(!e)return[];return Object.keys(e).filter((t)=>e[t]).map(at)}function ne(e){if(!e)return"—";return new Date(e).toLocaleString(void 0,{hour12:!1})}function Qt(e){let t=(e||"").toLowerCase();if(t==="error"||t==="critical"||t==="crit"||t==="fault")return"err";if(t==="warn"||t==="warning")return"warn";return"info"}function D(e){return e.nameplate_w||0}function ie(e){return Math.round(D(e)*20/500)}function oe(e){let t=e.protection?.DA;if(t==null)return;return Math.round(t/500*D(e))}class er extends h{static properties={power:{type:Number},cap:{type:Number}};constructor(){super();this.power=0,this.cap=0}static styles=m`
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
  `;pct(){if(!(this.cap>0))return 0;return Math.max(0,Math.min(100,this.power/this.cap*100))}render(){let e=this.pct(),t=Ie(e),r=90,n=Math.PI*90,i=n*(1-e/100);return o`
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
          <div class="big">${z(this.power)}</div>
          <div class="sub">${re(e)} of ${z(this.cap)}</div>
        </div>
      </div>
    `}}customElements.define("fleet-gauge",er);class tr extends h{static properties={label:{type:String},value:{type:String},sub:{type:String}};constructor(){super();this.label="",this.value="",this.sub=""}static styles=m`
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
    `}}customElements.define("stat-card",tr);class rr extends h{static properties={inverter:{attribute:!1},pendingCap:{state:!0},busy:{state:!0},error:{state:!0}};constructor(){super();this.dragging=!1;this.onDown=(e)=>{if(!this.inverter?.online||this.busy)return;e.preventDefault(),this.dragging=!0;try{e.currentTarget.setPointerCapture?.(e.pointerId)}catch{}this.pendingCap=this.capFromEvent(e)};this.onMove=(e)=>{if(this.dragging)this.pendingCap=this.capFromEvent(e)};this.onUp=(e)=>{if(!this.dragging)return;this.dragging=!1;try{e.currentTarget.releasePointerCapture?.(e.pointerId)}catch{}this.commitCap()};this.pendingCap=null,this.busy=!1,this.error=""}static styles=m`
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
  `;capFromEvent(e){let t=this.renderRoot.querySelector(".bar"),r=D(this.inverter);if(!t)return this.pendingCap??r;let n=t.getBoundingClientRect(),i=Math.max(0,Math.min(1,(e.clientX-n.left)/n.width));return Math.min(r,Math.max(ie(this.inverter),Math.round(i*r)))}async commitCap(){let e=this.pendingCap;if(e==null)return;this.busy=!0,this.error="";try{let r=(await f.setPower({uid:this.inverter.uid,watts:e})).results?.[0];if(r&&!r.ok)this.error=r.error||"failed";else if(r)this.pendingCap=r.applied_watts}catch(t){this.error=t.message||"failed"}finally{this.busy=!1}}render(){let e=this.inverter;if(!e)return c;let t=Ie(e.load_pct),r=Math.max(0,Math.min(100,e.load_pct)),n=D(e);if(n<=0)return o`<div class="bar"><div class="fill ${t}" style="width:${r}%"></div></div>`;let i=this.pendingCap??oe(e)??n,s=Math.max(0,Math.min(100,i/n*100));return o`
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
        <span class="capval" title="output cap">▼ ${z(i)}</span>
      </div>
      ${this.error?o`<div class="caperr">⚠ ${this.error}</div>`:c}
    `}}customElements.define("cap-bar",rr);class nr extends h{static properties={inverter:{attribute:!1},name:{type:String},profile:{type:String},legError:{state:!0},legBusy:{state:!0}};constructor(){super();this.name="",this.profile="",this.legError="",this.legBusy=!1}async setLeg(e){let t=this.inverter;if(!t||t.phase===e||this.legBusy)return;this.legBusy=!0,this.legError="";try{await f.setInverterPhase(t.uid,e),t.phase=e,this.dispatchEvent(new CustomEvent("inverter-updated",{bubbles:!0,composed:!0}))}catch(r){this.legError=r instanceof Error?r.message:String(r)}finally{this.legBusy=!1}}static styles=m`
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
    .metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; font-size: 13px; }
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
  `;render(){let e=this.inverter;if(!e)return c;let t=Ne(e.faults);return o`
      <div class="head">
        <div>
          <div class="model">${this.name||e.model||"unknown"}</div>
          <div class="uid">${this.name?`${e.model} · ${e.uid}`:e.uid}</div>
          ${this.profile?o`<div class="profile" title="Local Site profile active">⚙ ${this.profile}</div>`:c}
        </div>
        <div class="state">
          <span class="dot ${e.online?"on":"off"}"></span>
          ${e.online?"online":"offline"} · ${Yt(e.age_s)}
        </div>
      </div>

      <div class="power">
        <span class="pw">${z(e.active_power_w)}</span>
        <span class="cap">/ ${z(e.nameplate_w)} · ${re(e.load_pct)}</span>
      </div>
      <cap-bar .inverter=${e}></cap-bar>

      <div class="metrics">
        <div class="metric"><div class="k">Grid</div><div class="v">${_e(e.grid_v)}</div></div>
        <div class="metric"><div class="k">Freq</div><div class="v">${Re(e.freq_hz)}</div></div>
        <div class="metric"><div class="k">RSSI / LQI</div><div class="v">${e.rssi} / ${e.lqi}</div></div>
      </div>

      ${e.panels?.length?o`<div class="panels">
            ${e.panels.map((r)=>o`<div class="panel">
                <div class="pi">DC ${r.index+1}</div>
                <div class="pw">${z(r.w)}</div>
                <div>${_e(r.dc_v)} · ${Jt(r.dc_a)}</div>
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
    `}}customElements.define("inverter-card",nr);class ir extends h{static properties={system:{attribute:!1}};constructor(){super();this.system=null}static styles=m`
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
            <span class="name" title=${i.backend}>${ri(i.backend)}</span>
            ${i.controller?o`<span class="role ctl">ctrl</span>`:c}
            ${i.conns>1?o`<span class="role">${i.conns} conns</span>`:c}
            <span class="ver">${i.version||""}</span>
          </div>`)}
      </div>

      ${e?.status_error?o`<div class="warn">⚠ ${e.status_error}</div>`:c}
    `}}customElements.define("ecu-clients-card",ir);var ti={"apsystems-stock-zb":"ecu-zb"};function ri(e){if(!e)return"(unnamed)";return ti[e]??e}function ni(e,t,r){if(e.length<2)return{line:"",area:"",max:0};let n=e[0].t,i=Math.max(1,e[e.length-1].t-n),s=Math.max(1,...e.map((g)=>g.w)),a=(g)=>[(g.t-n)/i*t,r-g.w/s*r],l="";for(let g=0;g<e.length;g++){let[b,v]=a(e[g]);l+=`${g===0?"M":"L"}${b.toFixed(1)} ${v.toFixed(1)} `}let[d]=a(e[0]),[u]=a(e[e.length-1]),p=`${l}L${u.toFixed(1)} ${r} L${d.toFixed(1)} ${r} Z`;return{line:l.trim(),area:p,max:s}}var Oe=600,$e=160;class or extends h{static properties={points:{attribute:!1},hoverIdx:{state:!0}};constructor(){super();this.onMove=(e)=>{let t=this.points.length;if(t<2)return;let n=e.currentTarget.clientWidth||1,i=Math.min(1,Math.max(0,e.offsetX/n));this.hoverIdx=Math.round(i*(t-1))};this.onLeave=()=>{this.hoverIdx=-1};this.points=[],this.hoverIdx=-1}static styles=m`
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
  `;render(){let e=this.points??[];if(e.length<2)return o`<div class="empty">Collecting power history…</div>`;let{line:t,area:r,max:n}=ni(e,Oe,$e),i=e[e.length-1].w,s=this.hoverIdx,a=s>=0&&s<e.length,l=e[0].t,d=Math.max(1,e[e.length-1].t-l),u=a?(e[s].t-l)/d*Oe:0,p=a?$e-e[s].w/n*$e:0;return o`
      <div class="wrap">
        <svg
          viewBox="0 0 ${Oe} ${$e}"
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
          ${A`<path class="area" d=${r} />`}
          ${A`<path class="line" d=${t} />`}
          ${a?A`<line class="cross" x1=${u} y1="0" x2=${u} y2=${$e} /><circle class="cursor" cx=${u} cy=${p} r="3.5" />`:c}
        </svg>
        ${a?o`<div class="tip" style="left:${u/Oe*100}%; top:${p}px">
              <span class="w">${z(e[s].w)}</span>
              <span class="t">· ${ne(e[s].t)}</span>
            </div>`:c}
      </div>
      <div class="labels">
        <span>now <span class="cur">${z(i)}</span></span>
        <span>peak ${z(n)}</span>
      </div>
    `}}customElements.define("power-chart",or);class sr extends h{static properties={fleet:{attribute:!1},system:{attribute:!1},names:{attribute:!1},profiles:{attribute:!1},history:{state:!0},arrayPendingCap:{state:!0},arrayBusy:{state:!0},arrayError:{state:!0}};constructor(){super();this.timer=null;this.setArrayCap=async(e)=>{let t=Math.round(Number(e.target.value));if(!Number.isFinite(t)||t<=0)return;this.arrayPendingCap=t,this.arrayBusy=!0,this.arrayError="";try{let r=await f.setPower({array:!0,watts:t}),n=(r.results??[]).filter((i)=>!i.ok);if(n.length)this.arrayError=`${n.length} inverter(s) failed`;else{let i=(r.results??[]).reduce((s,a)=>s+a.applied_watts,0);if(i)this.arrayPendingCap=i}}catch(r){this.arrayError=r.message||"failed"}finally{this.arrayBusy=!1}};this.fleet=null,this.system=null,this.names={},this.profiles={},this.history=[],this.arrayPendingCap=null,this.arrayBusy=!1,this.arrayError=""}connectedCallback(){super.connectedCallback(),this.loadHistory(),this.timer=setInterval(()=>void this.loadHistory(),60000)}disconnectedCallback(){if(super.disconnectedCallback(),this.timer)clearInterval(this.timer);this.timer=null}async loadHistory(){try{this.history=await f.history()}catch{}}chartPoints(){if(!this.fleet)return this.history;return[...this.history,{t:Date.now(),w:this.fleet.active_power_w}]}static styles=m`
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
  `;render(){let e=this.fleet;if(!e)return o`<div class="empty">Waiting for inv-driver…</div>`;let t=e.inverters.reduce((s,a)=>s+D(a),0),r=e.inverters.reduce((s,a)=>s+ie(a),0),n=e.inverters.reduce((s,a)=>s+(oe(a)??D(a)),0),i=this.arrayPendingCap??n;return o`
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
                  <span class="arrcap-max">W / ${z(t)}</span>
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
        <stat-card label="Today" value=${ye(e.today_wh)}></stat-card>
        <stat-card label="This month" value=${ye(e.month_wh)}></stat-card>
        <stat-card label="This year" value=${ye(e.year_wh)}></stat-card>
        <stat-card label="Lifetime" value=${ye(e.lifetime_wh)}></stat-card>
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
    `}}customElements.define("dashboard-view",sr);class ar extends h{static properties={enabled:{state:!0},issues:{state:!0},entries:{state:!0},serviceFilter:{state:!0},onlyIssues:{state:!0},autoRefresh:{state:!0},loading:{state:!0},error:{state:!0}};constructor(){super();this.timer=null;this.enabled=!1,this.issues=[],this.entries=[],this.serviceFilter="all",this.onlyIssues=!1,this.autoRefresh=!1,this.loading=!1,this.error=""}connectedCallback(){super.connectedCallback(),this.load()}disconnectedCallback(){if(super.disconnectedCallback(),this.timer)clearInterval(this.timer)}toggleAutoRefresh(e){if(this.autoRefresh=e,this.timer)clearInterval(this.timer),this.timer=null;if(e&&this.enabled)this.timer=setInterval(()=>void this.load(!0),5000)}async toggleEnabled(e){this.loading=!0,this.error="";try{let t=await fetch("/api/system-logs",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({enabled:e})});if(!t.ok)throw Error(`HTTP ${t.status}`);let r=await t.json();if(this.enabled=r.enabled,this.issues=r.issues??[],this.entries=r.entries??[],!this.enabled&&this.timer)clearInterval(this.timer),this.timer=null,this.autoRefresh=!1}catch(t){this.error=t.message}finally{this.loading=!1}}async load(e=!1){if(!e)this.loading=!0;this.error="";try{let t=new URLSearchParams({service:this.serviceFilter,only_issues:this.onlyIssues?"1":"0"}),r=await fetch(`/api/system-logs?${t.toString()}`,{cache:"no-store"});if(!r.ok)throw Error(`HTTP ${r.status}`);let n=await r.json();this.enabled=n.enabled,this.issues=n.issues??[],this.entries=n.entries??[]}catch(t){this.error=t.message}finally{this.loading=!1}}static styles=m`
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
    }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); margin: 0; }
    .sub { font-size: 13px; color: var(--muted); margin: 8px 0 0; }
    .controls { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
    .btn {
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bar-bg);
      color: var(--text);
      font-size: 13px;
      cursor: pointer;
    }
    .btn.on { border-color: #22c55e; background: rgba(34, 197, 94, 0.16); color: #4ade80; font-weight: 600; }
    .btn.off { border-color: #ef4444; background: rgba(239, 68, 68, 0.14); color: #f87171; }
    select {
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bar-bg);
      color: var(--text);
      font-size: 13px;
    }
    label.chk { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--muted); cursor: pointer; }
    .issue-card {
      border: 1px solid rgba(245, 158, 11, 0.45);
      background: rgba(245, 158, 11, 0.08);
      border-radius: 8px;
      padding: 12px;
      margin-top: 10px;
    }
    .issue-card.error {
      border-color: rgba(239, 68, 68, 0.5);
      background: rgba(239, 68, 68, 0.1);
    }
    .issue-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
    .badge {
      font-size: 11px;
      font-family: var(--mono);
      padding: 2px 7px;
      border-radius: 5px;
      background: rgba(148, 163, 184, 0.18);
      color: var(--text);
    }
    .issue-expl { font-size: 12px; color: var(--muted); margin: 4px 0; }
    .issue-sample { font-family: var(--mono); font-size: 11px; color: var(--muted); opacity: 0.85; word-break: break-all; }
    .ok-box {
      padding: 12px;
      border-radius: 8px;
      border: 1px solid rgba(34, 197, 94, 0.35);
      background: rgba(34, 197, 94, 0.08);
      color: #4ade80;
      font-size: 13px;
      margin-top: 12px;
    }
    .log-box {
      background: #090d16;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 10px;
      max-height: 440px;
      overflow-y: auto;
      font-family: var(--mono);
      font-size: 12px;
      line-height: 1.5;
    }
    .log-line {
      padding: 3px 6px;
      border-radius: 4px;
      word-break: break-word;
      border-bottom: 1px solid rgba(148, 163, 184, 0.08);
    }
    .log-line.warn { background: rgba(245, 158, 11, 0.12); color: #fcd34d; }
    .log-line.error { background: rgba(239, 68, 68, 0.16); color: #fca5a5; }
    .log-line.info { color: #cbd5e1; }
    .svc-tag { color: #38bdf8; margin-right: 6px; }
    .err { color: var(--err); font-size: 13px; margin-top: 10px; }
    .empty { color: var(--muted); font-size: 13px; padding: 20px 0; text-align: center; }
  `;render(){return o`
      <div class="panel">
        <div class="head">
          <div>
            <h2>Diagnostic &amp; Journaux système (Logs)</h2>
            <p class="sub">
              ${this.enabled?"Collecte activée — analyse en direct des journaux de l'ECU-C.":"Collecte désactivée (aucune lecture disque ni charge CPU en arrière-plan)."}
            </p>
          </div>
          <div class="controls">
            ${this.enabled?o`<button class="btn off" @click=${()=>void this.toggleEnabled(!1)}>Désactiver les logs</button>`:o`<button class="btn on" @click=${()=>void this.toggleEnabled(!0)}>Activer les logs</button>`}
          </div>
        </div>
        ${this.error?o`<div class="err">⚠ ${this.error}</div>`:c}
      </div>

      ${!this.enabled?c:o`
            <div class="panel">
              <h2>Diagnostic automatique des anomalies (${this.issues.length})</h2>
              ${this.issues.length===0?o`<div class="ok-box">✓ Aucune erreur ou alerte récente détectée dans les journaux des services OpenAPS.</div>`:this.issues.map((e)=>o`
                      <div class="issue-card ${e.severity}">
                        <div class="issue-head">
                          <strong>${e.severity==="error"?"\uD83D\uDD34":"\uD83D\uDFE0"} ${e.title}</strong>
                          <div>
                            <span class="badge">${e.service}</span>
                            <span class="badge">${e.count}×</span>
                            ${e.last_seen?o`<span class="badge">${e.last_seen}</span>`:c}
                          </div>
                        </div>
                        <div class="issue-expl">${e.explanation}</div>
                        <div class="issue-sample">${e.sample}</div>
                      </div>
                    `)}
            </div>

            <div class="panel">
              <div class="head" style="margin-bottom:12px;">
                <h2>Flux des journaux (${this.entries.length} lignes)</h2>
                <div class="controls">
                  <select
                    aria-label="Service"
                    .value=${this.serviceFilter}
                    @change=${(e)=>{this.serviceFilter=e.target.value,this.load()}}
                  >
                    <option value="all">Tous les services</option>
                    <option value="inv-driver">inv-driver</option>
                    <option value="ecu-zb">ecu-zb (ZigBee)</option>
                    <option value="ecu-sunspec">ecu-sunspec (Modbus)</option>
                    <option value="ecu-web">ecu-web (Interface)</option>
                    <option value="tls-proxy">tls-proxy</option>
                  </select>
                  <label class="chk">
                    <input
                      type="checkbox"
                      .checked=${this.onlyIssues}
                      @change=${(e)=>{this.onlyIssues=e.target.checked,this.load()}}
                    />
                    Problèmes uniquement
                  </label>
                  <label class="chk">
                    <input
                      type="checkbox"
                      .checked=${this.autoRefresh}
                      @change=${(e)=>this.toggleAutoRefresh(e.target.checked)}
                    />
                    Auto (5 s)
                  </label>
                  <button class="btn" @click=${()=>void this.load()}>Actualiser</button>
                </div>
              </div>

              ${this.entries.length===0?o`<div class="empty">Aucune ligne de log correspondant aux filtres.</div>`:o`<div class="log-box">
                    ${this.entries.map((e)=>o`<div class="log-line ${e.level}">
                        <span class="svc-tag">[${e.service}]</span>${e.raw}
                      </div>`)}
                  </div>`}
            </div>
          `}
    `}}customElements.define("logs-view",ar);class cr extends h{static styles=m`
    :host { display: block; }
    .panel {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 18px;
      margin-bottom: 16px;
    }
    h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); margin: 0 0 14px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid var(--border); vertical-align: top; }
    th { font-size: 11px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted); }
    .mono { font-family: var(--mono); font-size: 12px; color: var(--accent); white-space: nowrap; }
  `;render(){return o`
      <div class="panel">
        <h2>Guide des mesures électriques, thermiques et radio (APsystems DS3)</h2>
        <table>
          <thead>
            <tr>
              <th>Mesure</th>
              <th>Plage normale</th>
              <th>Signification &amp; diagnostic</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="mono">Puissance AC (W)</td>
              <td>0 – 880 W</td>
              <td>Puissance active injectée sur le réseau 230 V par le micro-onduleur. Légèrement inférieure à P1 + P2 (~96 % de rendement).</td>
            </tr>
            <tr>
              <td class="mono">Puissance P1 / P2 (W)</td>
              <td>0 – 450 W / entrée</td>
              <td>Production instantanée de chacun des deux panneaux solaires connectés au DS3. Permet d'isoler un panneau ombragé ou défectueux.</td>
            </tr>
            <tr>
              <td class="mono">Tension DC P1 / P2 (V)</td>
              <td>26 – 45 V DC</td>
              <td>Tension aux bornes de chaque panneau régulée par le MPPT. En dessous de 22 V, le micro-onduleur ne démarre pas.</td>
            </tr>
            <tr>
              <td class="mono">Courant DC P1 / P2 (A)</td>
              <td>0 – 18 A</td>
              <td>Intensité continue délivrée par chaque panneau solaire (directement proportionnelle à l'ensoleillement).</td>
            </tr>
            <tr>
              <td class="mono">Tension AC (V)</td>
              <td>207 – 253 V AC</td>
              <td>Tension du réseau électrique domestique mesurée au point d'injection du DS3. Au-delà de 253 V, l'onduleur découple par sécurité.</td>
            </tr>
            <tr>
              <td class="mono">Tension Bus (V)</td>
              <td>370 – 410 V DC</td>
              <td>Tension du bus capacitif interne du DS3 qui convertit le continu des panneaux en sinusoïde 230 V.</td>
            </tr>
            <tr>
              <td class="mono">Température (°C)</td>
              <td>-10 à +65 °C</td>
              <td>Température interne du micro-onduleur sous les panneaux. Au-delà de 75 °C, le DS3 réduit automatiquement sa puissance (derating).</td>
            </tr>
            <tr>
              <td class="mono">Fréquence (Hz)</td>
              <td>49,8 – 50,2 Hz</td>
              <td>Fréquence du réseau électrique européen.</td>
            </tr>
            <tr>
              <td class="mono">RSSI / LQI</td>
              <td>140 – 255 (bon)</td>
              <td>Force (RSSI) et qualité (LQI) du signal radio ZigBee (canal 16) entre le DS3 et l'ECU-C. En dessous de 90, des décrochages <em>offline</em> peuvent survenir.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="panel">
        <h2>Fonctions avancées de l'ECU-C OpenAPS</h2>
        <table>
          <thead>
            <tr>
              <th>Fonction</th>
              <th>Rôle</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="mono">Zéro Export / Limite</td>
              <td>Mesure en temps réel la puissance réseau via les pinces CT (<code>grid_w</code>) et ajuste dynamiquement le plafond de puissance des DS3 pour éviter ou limiter l'injection vers le réseau.</td>
            </tr>
            <tr>
              <td class="mono">SunSpec Modbus (:502)</td>
              <td>Expose les registres standard SunSpec sur TCP port 502 pour l'intégration directe avec Home Assistant ou un gestionnaire d'énergie local.</td>
            </tr>
            <tr>
              <td class="mono">Polling ZigBee</td>
              <td>Cadence d'interrogation radio des onduleurs réglable dans <strong>Settings</strong> (15 s par défaut).</td>
            </tr>
          </tbody>
        </table>
      </div>
    `}}customElements.define("infos-view",cr);class lr extends h{static properties={inverter:{attribute:!1},pendingCap:{state:!0},busy:{state:!0},error:{state:!0}};constructor(){super();this.commit=async(e)=>{let t=Math.round(Number(e.target.value));if(!Number.isFinite(t)||t<=0)return;this.pendingCap=t,this.busy=!0,this.error="";try{let n=(await f.setPower({uid:this.inverter.uid,watts:t})).results?.[0];if(n&&!n.ok)this.error=n.error||"failed";else if(n)this.pendingCap=n.applied_watts}catch(r){this.error=r.message||"failed"}finally{this.busy=!1}};this.pendingCap=null,this.busy=!1,this.error=""}static styles=m`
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
  `;render(){let e=this.inverter;if(!e)return c;let t=D(e);if(t<=0)return o`<span class="max">—</span>`;let r=this.pendingCap??oe(e)??t;return o`
      <div class="row">
        <input
          type="number"
          min=${ie(e)}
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
    `}}customElements.define("cap-input",lr);class ur extends h{static properties={busy:{attribute:!1},slow:{state:!0},serial:{state:!0}};constructor(){super();this.startScan=()=>{if(this.busy)return;this.dispatchEvent(new CustomEvent("scan",{detail:{slow:this.slow},bubbles:!0,composed:!0}))};this.onSerialInput=(e)=>{this.serial=e.target.value.replace(/\D/g,"").slice(0,12)};this.addById=()=>{if(this.busy||this.serial.length!==12)return;this.dispatchEvent(new CustomEvent("add",{detail:{serial:this.serial},bubbles:!0,composed:!0})),this.serial=""};this.busy=!1,this.slow=!1,this.serial=""}static styles=m`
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
    `}}customElements.define("pairing-scan-panel",ur);var ii=["scan","bind","migrate","configure","rekey"],oi=["evict","delete"],dr={scan:"Scan",bind:"Bind",migrate:"Migrate",configure:"Configure",rekey:"Re-key",remove:"Remove",evict:"Evict",delete:"Delete",done:"Done",aborted:"Aborted",error:"Error"};class pr extends h{static properties={open:{attribute:!1},status:{attribute:!1},aborting:{attribute:!1}};constructor(){super();this.abort=()=>{this.dispatchEvent(new CustomEvent("abort",{bubbles:!0,composed:!0}))};this.close=()=>{this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))};this.open=!1,this.status=null,this.aborting=!1}static styles=m`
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
  `;stageClass(e,t,r){if(e===t)return"stage active";let n=r.indexOf(e);if(r.indexOf(t)>n&&n>=0)return"stage done";return"stage"}removeEvictFailed(e){if(e.op!=="remove"||e.stage!=="done")return!1;if(e.evicted)return!1;return(e.per_inverter??[]).some((t)=>t.state==="evict-failed")}render(){let e=this.status,t=te(e),r=e?.stage??"",n=e?.total??0,i=e?.done??0,s=n>0?Math.min(100,Math.round(i/n*100)):t?0:0,l=e?.op==="remove"?oi:ii,d=e?this.removeEvictFailed(e):!1;return o`
      <div class="scrim ${this.open?"open":""}" @click=${(u)=>{if(u.target===u.currentTarget&&!t)this.close()}}>
        <aside class="drawer" role="dialog" aria-label="Pairing progress" aria-modal="true">
          <header>
            <h2>${e?.op?`Pairing: ${e.op}`:"Pairing"}</h2>
            <button class="x" aria-label="Close" ?disabled=${t} @click=${this.close}>✕</button>
          </header>
          <div class="body">
            ${!e||!e.op?o`<p class="empty">No pairing operation running.</p>`:o`
                  <div class="stages">
                    ${l.map((u)=>o`<span class=${this.stageClass(u,r,l)}>${dr[u]}</span>`)}
                  </div>

                  ${n>0?o`<div class="bar"><i style="width:${s}%"></i></div>
                        <div class="meta"><span class="muted">${i} / ${n} inverters</span></div>`:c}

                  <div class="meta">
                    <div><span class="muted">Stage:</span> ${dr[r]??r??"—"}</div>
                    ${e.current_serial?o`<div><span class="muted">Current:</span> ${e.current_serial}</div>`:c}
                    ${e.substep?o`<div><span class="muted">Step:</span> ${e.substep}</div>`:c}
                    ${e.message&&!d?o`<div class="muted">${e.message}</div>`:c}
                  </div>

                  ${d?o`<div class="warn" role="alert">
                        ⚠ ${e.message||"The inverter was deleted but could not be evicted — it may reappear if it calls in again. Re-run remove to evict it, or power it down."}
                      </div>`:c}

                  ${e.sweep?o`<div class="sweep">Channel ${e.sweep.chan} (sweep ${e.sweep.chan_lo}–${e.sweep.chan_hi}) — telemetry paused</div>`:c}

                  ${e.error?o`<div class="err">Error: ${e.error}</div>`:c}
                  ${r==="done"&&!d?o`<div class="ok">Completed.</div>`:c}
                  ${r==="aborted"?o`<div class="muted">Aborted.</div>`:c}

                  ${e.per_inverter&&e.per_inverter.length>0?o`<table>
                        <thead><tr><th>Serial</th><th>Addr</th><th>State</th><th>Link</th></tr></thead>
                        <tbody>
                          ${e.per_inverter.map((u)=>o`<tr>
                              <td class="mono">${u.serial}</td>
                              <td class="mono">${u.short_addr?u.short_addr.toString(16):"—"}</td>
                              <td>${u.state}</td>
                              <td>${u.encrypted===!0?"\uD83D\uDD12":u.encrypted===!1?"⚠":"—"}</td>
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
    `}}customElements.define("pairing-progress-drawer",pr);class hr extends h{static properties={kind:{attribute:!0},subject:{attribute:!0},busy:{attribute:!1},actionError:{attribute:!1},value:{state:!0},password:{state:!0},pwdError:{state:!0},valueError:{state:!0},pwdBusy:{state:!0},force:{state:!0}};constructor(){super();this.onValueInput=(e)=>{if(this.value=e.target.value,this.valueError)this.valueError=""};this.onPasswordInput=(e)=>{if(this.password=e.target.value,this.pwdError)this.pwdError=""};this.onKey=(e)=>{if(e.key==="Enter")e.preventDefault(),this.submit();else if(e.key==="Escape")e.preventDefault(),this.cancel()};this.cancel=()=>{if(this.pwdBusy||this.busy)return;this.dispatchEvent(new CustomEvent("cancel",{bubbles:!0,composed:!0}))};this.onBackdrop=(e)=>{if(e.target===e.currentTarget)this.cancel()};this.stop=(e)=>e.stopPropagation();this.onForceToggle=(e)=>{this.force=e.target.checked};this.kind="rekey",this.subject="",this.busy=!1,this.actionError="",this.value="",this.password="",this.pwdError="",this.valueError="",this.pwdBusy=!1,this.force=!1}get hasValueField(){return this.kind!=="remove"}static styles=m`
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
  `;firstUpdated(){queueMicrotask(()=>{let e=this.shadowRoot,t=this.hasValueField?"#pcd_value":"#pcd_pwd";e?.querySelector(t)?.focus()})}validateValue(e){let t=e.trim();if(this.kind==="rekey"){if(!/^[0-9a-fA-F]{1,4}$/.test(t))return"PAN must be 1–4 hexadecimal digits.";return""}let r=Number(t);if(!Number.isInteger(r)||r<11||r>26)return"Channel must be an integer 11–26.";return""}async submit(){if(this.pwdBusy||this.busy)return;if(this.hasValueField){let e=this.validateValue(this.value);if(e){this.valueError=e,this.shadowRoot?.querySelector("#pcd_value")?.focus();return}}if(!this.password){this.pwdError="Password required.",this.shadowRoot?.querySelector("#pcd_pwd")?.focus();return}this.pwdBusy=!0,this.pwdError="";try{if(!await f.verifyPassword(this.password)){this.pwdError="Password is wrong.",this.shadowRoot?.querySelector("#pcd_pwd")?.focus();return}let t={value:this.value.trim(),force:this.force};this.dispatchEvent(new CustomEvent("confirm",{detail:t,bubbles:!0,composed:!0}))}catch(e){this.pwdError=e.message||"Verification failed."}finally{this.pwdBusy=!1}}renderRekey(){return o`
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
    `}}customElements.define("password-confirm-dialog",hr);class mr extends h{static properties={fleet:{attribute:!1},names:{attribute:!1},status:{state:!0},drawerOpen:{state:!0},busy:{state:!0},aborting:{state:!0},notice:{state:!0},privilegedDialog:{state:!0},privilegedError:{state:!0},removeUid:{state:!0},legBusy:{state:!0}};constructor(){super();this.pollTimer=null;this.onScan=async(e)=>{let{slow:t}=e.detail;if(t&&!confirm("Slow scan sweeps ZigBee channels 11–26 on PAN 0xFFFF and pauses fleet "+"telemetry for ~30 seconds. Continue?"))return;this.busy=!0,this.notice="";try{let r=await f.pairingScan({slow:t});if(!r.ok)throw Error(r.error||"scan rejected");this.applyResp(r.status)}catch(r){this.notice=String(r.message||r)}finally{this.busy=!1}};this.onAdd=async(e)=>{let{serial:t}=e.detail;this.busy=!0,this.notice="";try{let r=await f.pairingAdd(t);if(!r.ok)throw Error(r.error||"add rejected");this.applyResp(r.status)}catch(r){this.notice=String(r.message||r)}finally{this.busy=!1}};this.onReplace=async(e)=>{let t=prompt(`Replace inverter ${e}.

Enter the replacement's 12-digit serial, or leave blank to scan for it. The new unit inherits this one's grid profile, power cap and array slot.`);if(t===null)return;let r=t.replace(/\D/g,"");if(r!==""&&r.length!==12){this.notice="Replacement serial must be 12 digits (or blank to scan).";return}this.busy=!0,this.notice="";try{let n=await f.pairingReplace(e,r);if(!n.ok)throw Error(n.error||"replace rejected");this.applyResp(n.status)}catch(n){this.notice=String(n.message||n)}finally{this.busy=!1}};this.onRekey=()=>{this.notice="",this.privilegedError="",this.privilegedDialog="rekey"};this.onChangeChannel=()=>{this.notice="",this.privilegedError="",this.privilegedDialog="channel"};this.onRemove=(e)=>{this.notice="",this.privilegedError="",this.removeUid=e,this.privilegedDialog="remove"};this.onPrivilegedCancel=()=>{if(this.busy)return;this.privilegedDialog="",this.privilegedError="",this.removeUid=""};this.onPrivilegedConfirm=async(e)=>{let t=this.privilegedDialog;if(!t)return;let{value:r,force:n}=e.detail;this.busy=!0,this.privilegedError="",this.notice="";try{let i;if(t==="rekey")i=await f.pairingRekey(r,0);else if(t==="channel")i=await f.pairingChangeChannel(Number(r));else i=await f.pairingRemove(this.removeUid,n??!1);if(!i.ok){let s=i.error||(t==="rekey"?"re-key rejected":t==="channel"?"channel change rejected":"remove rejected");throw Error(s)}this.privilegedDialog="",this.privilegedError="",this.removeUid="",this.applyResp(i.status)}catch(i){this.privilegedError=String(i.message||i)}finally{this.busy=!1}};this.onAbort=async()=>{this.aborting=!0;try{let e=await f.pairingAbort();this.status=e.status??this.status}catch(e){this.notice=String(e.message||e)}finally{this.aborting=!1,this.fetchStatus()}};this.onCloseDrawer=()=>{if(te(this.status))return;this.drawerOpen=!1};this.fleet=null,this.names={},this.status=null,this.drawerOpen=!1,this.busy=!1,this.aborting=!1,this.notice="",this.privilegedDialog="",this.privilegedError="",this.removeUid="",this.legBusy=!1}async setLeg(e,t){let r=this.fleet?.inverters.find((n)=>n.uid===e);if(!r||r.phase===t||this.legBusy)return;this.legBusy=!0;try{await f.setInverterPhase(e,t),r.phase=t,this.notice=""}catch(n){this.notice=`Grid leg: ${String(n.message||n)}`}finally{this.legBusy=!1}}connectedCallback(){super.connectedCallback(),this.fetchStatus()}disconnectedCallback(){super.disconnectedCallback(),this.stopPoll()}rename(e,t){let r=t.target.value;this.dispatchEvent(new CustomEvent("rename",{detail:{uid:e,name:r},bubbles:!0,composed:!0}))}encBadge(e){if(e===!0)return o`<span class="enc enc-ok" title="AES-encrypted link">🔒 AES</span>`;if(e===!1)return o`<span class="enc enc-warn" title="Plaintext link — misconfigured or foreign unit">⚠ plaintext</span>`;return o`<span class="enc enc-unknown" title="Encryption state unknown">—</span>`}async fetchStatus(){try{let e=await f.pairingStatus();if(this.status=e.status??null,te(this.status))this.drawerOpen=!0,this.startPoll();else this.stopPoll()}catch{}}startPoll(){if(this.pollTimer)return;this.pollTimer=setInterval(()=>void this.fetchStatus(),1000)}stopPoll(){if(this.pollTimer)clearInterval(this.pollTimer);this.pollTimer=null}applyResp(e){if(this.status=e??null,this.drawerOpen=!0,te(this.status))this.startPoll()}static styles=m`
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
              <th class="num">Grid</th><th class="num">Freq</th>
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
                <td class="num">${z(t.active_power_w)} / ${z(t.nameplate_w)}</td>
                <td class="num">${re(t.load_pct)}</td>
                <td class="capcell"><cap-input .inverter=${t}></cap-input></td>
                <td class="num">${_e(t.grid_v)}</td>
                <td class="num">${Re(t.freq_hz)}</td>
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
    `}}customElements.define("inverters-view",mr);class fr extends h{static properties={events:{attribute:!1}};constructor(){super();this.events=[]}static styles=m`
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
              <td class="time">${ne(e.ts_ms)}</td>
              <td><span class="sev ${Qt(e.severity)}">${e.severity}</span></td>
              <td>${at(e.kind)}</td>
              <td class="by">${e.by||"—"}</td>
              <td class="uid">${e.inverter_uid||"—"}</td>
              <td class="detail">${e.detail||(e.raw_hex?e.raw_hex:c)}</td>
            </tr>`)}
        </tbody>
      </table>
    `}}customElements.define("events-table",fr);var si=30000,ai=86400000,ci=100;class gr extends h{static properties={fleet:{attribute:!1},recent:{state:!0},recentLoading:{state:!0},recentError:{state:!0}};constructor(){super();this.timer=null;this.fleet=null,this.recent=[],this.recentLoading=!1,this.recentError=""}static styles=m`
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
  `;connectedCallback(){super.connectedCallback(),this.loadRecent(),this.timer=setInterval(()=>void this.loadRecent(),si)}disconnectedCallback(){if(super.disconnectedCallback(),this.timer)clearInterval(this.timer),this.timer=null}updated(e){if(e.has("fleet"))this.loadRecent()}async loadRecent(){this.recentLoading=!0;try{let e=await f.events({kind:"fault_raised",since_ms:Date.now()-ai,limit:ci});this.recent=e.events??[],this.recentError=e.error??""}catch(e){this.recentError=e.message||"failed to load events"}finally{this.recentLoading=!1}}alarms(){let e=[];for(let t of this.fleet?.inverters??[]){for(let r of Ne(t.faults))e.push({uid:t.uid,model:t.model,label:r,severity:"fault"});if(!t.online)e.push({uid:t.uid,model:t.model,label:"Inverter offline",severity:"warning"})}return e}renderLive(){let e=this.alarms();if(e.length===0)return o`<div class="ok"><div class="big">✓ No active alarms</div><div>All inverters reporting healthy.</div></div>`;return o`${e.map((t)=>o`<div class="row ${t.severity}">
        <span class="sev">${t.severity}</span>
        <span class="label">${t.label} <span style="color:var(--muted)">· ${t.model||"?"}</span></span>
        <span class="uid">${t.uid}</span>
      </div>`)}`}renderRecent(){return o`
      <section class="section">
        <h3>Recent (24h)</h3>
        ${this.recentError?o`<div class="err">⚠ ${this.recentError}</div>`:c}
        ${this.recent.length===0?o`<div class="panel"><div class="empty">No fault events in the last 24h.</div></div>`:o`<div class="panel"><events-table .events=${this.recent}></events-table></div>`}
      </section>
    `}render(){return o`${this.renderLive()}${this.renderRecent()}`}}customElements.define("alarms-view",gr);class vr extends h{static properties={events:{state:!0},error:{state:!0},loading:{state:!0}};constructor(){super();this.timer=null;this.events=[],this.error="",this.loading=!1}static styles=m`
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
  `;connectedCallback(){super.connectedCallback(),this.load(),this.timer=setInterval(()=>void this.load(),15000)}disconnectedCallback(){if(super.disconnectedCallback(),this.timer)clearInterval(this.timer);this.timer=null}async load(){this.loading=!0;try{let e=await f.events({limit:200});this.events=e.events??[],this.error=e.error??""}catch(e){this.error=e.message}finally{this.loading=!1}}render(){return o`
      <div class="bar">
        <span class="count">${this.events.length} event(s)${this.loading?" · refreshing…":""}</span>
        <button @click=${()=>void this.load()}>Refresh</button>
      </div>
      ${this.error?o`<div class="err">⚠ ${this.error}</div>`:c}
      <div class="panel"><events-table .events=${this.events}></events-table></div>
    `}}customElements.define("events-view",vr);var br;function _(e,t,r){function n(l,d){if(!l._zod)Object.defineProperty(l,"_zod",{value:{def:d,constr:a,traits:new Set},enumerable:!1});if(l._zod.traits.has(e))return;l._zod.traits.add(e),t(l,d);let u=a.prototype,p=Object.keys(u);for(let g=0;g<p.length;g++){let b=p[g];if(!(b in l))l[b]=u[b].bind(l)}}let i=r?.Parent??Object;class s extends i{}Object.defineProperty(s,"name",{value:e});function a(l){var d;let u=r?.Parent?new s:this;n(u,l),(d=u._zod).deferred??(d.deferred=[]);for(let p of u._zod.deferred)p();return u}return Object.defineProperty(a,"init",{value:n}),Object.defineProperty(a,Symbol.hasInstance,{value:(l)=>{if(r?.Parent&&l instanceof r.Parent)return!0;return l?._zod?.traits?.has(e)}}),Object.defineProperty(a,"name",{value:e}),a}var ks=Symbol("zod_brand");class U extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class lt extends Error{constructor(e){super(`Encountered unidirectional transform during encode: ${e}`);this.name="ZodEncodeError"}}(br=globalThis).__zod_globalConfig??(br.__zod_globalConfig={});var ct=globalThis.__zod_globalConfig;function se(e){if(e)Object.assign(ct,e);return ct}function yr(e,t){if(typeof t==="bigint")return t.toString();return t}function _r(e){return{get value(){{let r=e();return Object.defineProperty(this,"value",{value:r}),r}throw Error("cached value already set")}}}function $r(e){return e===null||e===void 0}function wr(e){let t=e.startsWith("^")?1:0,r=e.endsWith("$")?e.length-1:e.length;return e.slice(t,r)}var xr=Symbol("evaluating");function I(e,t,r){let n=void 0;Object.defineProperty(e,t,{get(){if(n===xr)return;if(n===void 0)n=xr,n=r();return n},set(i){Object.defineProperty(e,t,{value:i})},configurable:!0})}var dt="captureStackTrace"in Error?Error.captureStackTrace:(...e)=>{};function kr(e){return typeof e==="object"&&e!==null&&!Array.isArray(e)}function pt(e,t,r){let n=new e._zod.constr(t??e._zod.def);if(!t||r?.parent)n._zod.parent=e;return n}function B(e){let t=e;if(!t)return{};if(typeof t==="string")return{error:()=>t};if(t?.message!==void 0){if(t?.error!==void 0)throw Error("Cannot specify both `message` and `error` params");t.error=t.message}if(delete t.message,typeof t.error==="string")return{...t,error:()=>t.error};return t}function zr(e){return Object.keys(e).filter((t)=>e[t]._zod.optin==="optional"&&e[t]._zod.optout==="optional")}var li={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-340282346638528860000000000000000000000,340282346638528860000000000000000000000],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]};function we(e,t=0){if(e.aborted===!0)return!0;for(let r=t;r<e.issues.length;r++)if(e.issues[r]?.continue!==!0)return!0;return!1}function Er(e,t=0){if(e.aborted===!0)return!0;for(let r=t;r<e.issues.length;r++)if(e.issues[r]?.continue===!1)return!0;return!1}function Le(e,t){return t.map((r)=>{var n;return(n=r).path??(n.path=[]),r.path.unshift(e),r})}function De(e){return typeof e==="string"?e:e?.message}function ae(e,t,r){let n=e.message?e.message:De(e.inst?._zod.def?.error?.(e))??De(t?.error?.(e))??De(r.customError?.(e))??De(r.localeError?.(e))??"Invalid input",{inst:i,continue:s,input:a,...l}=e;if(l.path??(l.path=[]),l.message=n,t?.reportInput)l.input=a;return l}function Pr(e){if(Array.isArray(e))return"array";if(typeof e==="string")return"string";return"unknown"}var Sr=(e,t)=>{e.name="$ZodError",Object.defineProperty(e,"_zod",{value:e._zod,enumerable:!1}),Object.defineProperty(e,"issues",{value:t,enumerable:!1}),e.message=JSON.stringify(t,yr,2),Object.defineProperty(e,"toString",{value:()=>e.message,enumerable:!1})},Cr=_("$ZodError",Sr),ke=_("$ZodError",Sr,{Parent:Error});var di=(e)=>(t,r,n,i)=>{let s=n?{...n,async:!1}:{async:!1},a=t._zod.run({value:r,issues:[]},s);if(a instanceof Promise)throw new U;if(a.issues.length){let l=new(i?.Err??e)(a.issues.map((d)=>ae(d,s,se())));throw dt(l,i?.callee),l}return a.value},Fe=di(ke),pi=(e)=>async(t,r,n,i)=>{let s=n?{...n,async:!0}:{async:!0},a=t._zod.run({value:r,issues:[]},s);if(a instanceof Promise)a=await a;if(a.issues.length){let l=new(i?.Err??e)(a.issues.map((d)=>ae(d,s,se())));throw dt(l,i?.callee),l}return a.value},Ue=pi(ke),hi=(e)=>(t,r,n)=>{let i=n?{...n,async:!1}:{async:!1},s=t._zod.run({value:r,issues:[]},i);if(s instanceof Promise)throw new U;return s.issues.length?{success:!1,error:new(e??Cr)(s.issues.map((a)=>ae(a,i,se())))}:{success:!0,data:s.value}},J=hi(ke),mi=(e)=>async(t,r,n)=>{let i=n?{...n,async:!0}:{async:!0},s=t._zod.run({value:r,issues:[]},i);if(s instanceof Promise)s=await s;return s.issues.length?{success:!1,error:new e(s.issues.map((a)=>ae(a,i,se())))}:{success:!0,data:s.value}},ze=mi(ke);var fi="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",gi=new RegExp(`^${fi}$`);var Zr=(e)=>{let t=e?`[\\s\\S]{${e?.minimum??0},${e?.maximum??""}}`:"[\\s\\S]*";return new RegExp(`^${t}$`)};var Ar=/^-?\d+(?:\.\d+)?$/;var le=_("$ZodCheck",(e,t)=>{var r;e._zod??(e._zod={}),e._zod.def=t,(r=e._zod).onattach??(r.onattach=[])});var Tr=_("$ZodCheckMinLength",(e,t)=>{var r;le.init(e,t),(r=e._zod.def).when??(r.when=(n)=>{let i=n.value;return!$r(i)&&i.length!==void 0}),e._zod.onattach.push((n)=>{let i=n._zod.bag.minimum??Number.NEGATIVE_INFINITY;if(t.minimum>i)n._zod.bag.minimum=t.minimum}),e._zod.check=(n)=>{let i=n.value;if(i.length>=t.minimum)return;let a=Pr(i);n.issues.push({origin:a,code:"too_small",minimum:t.minimum,inclusive:!0,input:i,inst:e,continue:!t.abort})}});var bi=_("$ZodCheckStringFormat",(e,t)=>{var r,n;if(le.init(e,t),e._zod.onattach.push((i)=>{let s=i._zod.bag;if(s.format=t.format,t.pattern)s.patterns??(s.patterns=new Set),s.patterns.add(t.pattern)}),t.pattern)(r=e._zod).check??(r.check=(i)=>{if(t.pattern.lastIndex=0,t.pattern.test(i.value))return;i.issues.push({origin:"string",code:"invalid_format",format:t.format,input:i.value,...t.pattern?{pattern:t.pattern.toString()}:{},inst:e,continue:!t.abort})});else(n=e._zod).check??(n.check=()=>{})}),Rr=_("$ZodCheckRegex",(e,t)=>{bi.init(e,t),e._zod.check=(r)=>{if(t.pattern.lastIndex=0,t.pattern.test(r.value))return;r.issues.push({origin:"string",code:"invalid_format",format:"regex",input:r.value,pattern:t.pattern.toString(),inst:e,continue:!t.abort})}});var Ir=_("$ZodCheckOverwrite",(e,t)=>{le.init(e,t),e._zod.check=(r)=>{r.value=t.tx(r.value)}});var Nr={major:4,minor:4,patch:3};var j=_("$ZodType",(e,t)=>{var r;e??(e={}),e._zod.def=t,e._zod.bag=e._zod.bag||{},e._zod.version=Nr;let n=[...e._zod.def.checks??[]];if(e._zod.traits.has("$ZodCheck"))n.unshift(e);for(let i of n)for(let s of i._zod.onattach)s(e);if(n.length===0)(r=e._zod).deferred??(r.deferred=[]),e._zod.deferred?.push(()=>{e._zod.run=e._zod.parse});else{let i=(a,l,d)=>{let u=we(a),p;for(let g of l){if(g._zod.def.when){if(Er(a))continue;if(!g._zod.def.when(a))continue}else if(u)continue;let b=a.issues.length,v=g._zod.check(a);if(v instanceof Promise&&d?.async===!1)throw new U;if(p||v instanceof Promise)p=(p??Promise.resolve()).then(async()=>{if(await v,a.issues.length===b)return;if(!u)u=we(a,b)});else{if(a.issues.length===b)continue;if(!u)u=we(a,b)}}if(p)return p.then(()=>a);return a},s=(a,l,d)=>{if(we(a))return a.aborted=!0,a;let u=i(l,n,d);if(u instanceof Promise){if(d.async===!1)throw new U;return u.then((p)=>e._zod.parse(p,d))}return e._zod.parse(u,d)};e._zod.run=(a,l)=>{if(l.skipChecks)return e._zod.parse(a,l);if(l.direction==="backward"){let u=e._zod.parse({value:a.value,issues:[]},{...l,skipChecks:!0});if(u instanceof Promise)return u.then((p)=>s(p,a,l));return s(u,a,l)}let d=e._zod.parse(a,l);if(d instanceof Promise){if(l.async===!1)throw new U;return d.then((u)=>i(u,n,l))}return i(d,n,l)}}I(e,"~standard",()=>({validate:(i)=>{try{let s=J(e,i);return s.success?{value:s.data}:{issues:s.error?.issues}}catch(s){return ze(e,i).then((a)=>a.success?{value:a.data}:{issues:a.error?.issues})}},vendor:"zod",version:1}))}),Lr=_("$ZodString",(e,t)=>{j.init(e,t),e._zod.pattern=[...e?._zod.bag?.patterns??[]].pop()??Zr(e._zod.bag),e._zod.parse=(r,n)=>{if(t.coerce)try{r.value=String(r.value)}catch(i){}if(typeof r.value==="string")return r;return r.issues.push({expected:"string",code:"invalid_type",input:r.value,inst:e}),r}});var Fr=_("$ZodNumber",(e,t)=>{j.init(e,t),e._zod.pattern=e._zod.bag.pattern??Ar,e._zod.parse=(r,n)=>{if(t.coerce)try{r.value=Number(r.value)}catch(a){}let i=r.value;if(typeof i==="number"&&!Number.isNaN(i)&&Number.isFinite(i))return r;let s=typeof i==="number"?Number.isNaN(i)?"NaN":!Number.isFinite(i)?"Infinity":void 0:void 0;return r.issues.push({expected:"number",code:"invalid_type",input:i,inst:e,...s?{received:s}:{}}),r}});function Or(e,t,r){if(e.issues.length)t.issues.push(...Le(r,e.issues));t.value[r]=e.value}var Ur=_("$ZodArray",(e,t)=>{j.init(e,t),e._zod.parse=(r,n)=>{let i=r.value;if(!Array.isArray(i))return r.issues.push({expected:"array",code:"invalid_type",input:i,inst:e}),r;r.value=Array(i.length);let s=[];for(let a=0;a<i.length;a++){let l=i[a],d=t.element._zod.run({value:l,issues:[]},n);if(d instanceof Promise)s.push(d.then((u)=>Or(u,r,a)));else Or(d,r,a)}if(s.length)return Promise.all(s).then(()=>r);return r}});function je(e,t,r,n,i,s){let a=r in n;if(e.issues.length){if(i&&s&&!a)return;t.issues.push(...Le(r,e.issues))}if(!a&&!i){if(!e.issues.length)t.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[r]});return}if(e.value===void 0){if(a)t.value[r]=void 0}else t.value[r]=e.value}function _i(e){let t=Object.keys(e.shape);for(let n of t)if(!e.shape?.[n]?._zod?.traits?.has("$ZodType"))throw Error(`Invalid element at key "${n}": expected a Zod schema`);let r=zr(e.shape);return{...e,keys:t,keySet:new Set(t),numKeys:t.length,optionalKeys:new Set(r)}}function $i(e,t,r,n,i,s){let a=[],l=i.keySet,d=i.catchall._zod,u=d.def.type,p=d.optin==="optional",g=d.optout==="optional";for(let b in t){if(b==="__proto__")continue;if(l.has(b))continue;if(u==="never"){a.push(b);continue}let v=d.run({value:t[b],issues:[]},n);if(v instanceof Promise)e.push(v.then((w)=>je(w,r,b,t,p,g)));else je(v,r,b,t,p,g)}if(a.length)r.issues.push({code:"unrecognized_keys",keys:a,input:t,inst:s});if(!e.length)return r;return Promise.all(e).then(()=>r)}var Br=_("$ZodObject",(e,t)=>{if(j.init(e,t),!Object.getOwnPropertyDescriptor(t,"shape")?.get){let l=t.shape;Object.defineProperty(t,"shape",{get:()=>{let d={...l};return Object.defineProperty(t,"shape",{value:d}),d}})}let n=_r(()=>_i(t));I(e._zod,"propValues",()=>{let l=t.shape,d={};for(let u in l){let p=l[u]._zod;if(p.values){d[u]??(d[u]=new Set);for(let g of p.values)d[u].add(g)}}return d});let i=kr,s=t.catchall,a;e._zod.parse=(l,d)=>{a??(a=n.value);let u=l.value;if(!i(u))return l.issues.push({expected:"object",code:"invalid_type",input:u,inst:e}),l;l.value={};let p=[],g=a.shape;for(let b of a.keys){let v=g[b],w=v._zod.optin==="optional",y=v._zod.optout==="optional",N=v._zod.run({value:u[b],issues:[]},d);if(N instanceof Promise)p.push(N.then((q)=>je(q,l,b,u,w,y)));else je(N,l,b,u,w,y)}if(!s)return p.length?Promise.all(p).then(()=>l):l;return $i(p,u,l,d,n.value,e)}});var jr=_("$ZodTransform",(e,t)=>{j.init(e,t),e._zod.optin="optional",e._zod.parse=(r,n)=>{if(n.direction==="backward")throw new lt(e.constructor.name);let i=t.transform(r.value,r);if(n.async)return(i instanceof Promise?i:Promise.resolve(i)).then((a)=>(r.value=a,r.fallback=!0,r));if(i instanceof Promise)throw new U;return r.value=i,r.fallback=!0,r}});function Dr(e,t){if(t===void 0&&(e.issues.length||e.fallback))return{issues:[],value:void 0};return e}var Vr=_("$ZodOptional",(e,t)=>{j.init(e,t),e._zod.optin="optional",e._zod.optout="optional",I(e._zod,"values",()=>t.innerType._zod.values?new Set([...t.innerType._zod.values,void 0]):void 0),I(e._zod,"pattern",()=>{let r=t.innerType._zod.pattern;return r?new RegExp(`^(${wr(r.source)})?$`):void 0}),e._zod.parse=(r,n)=>{if(t.innerType._zod.optin==="optional"){let i=r.value,s=t.innerType._zod.run(r,n);if(s instanceof Promise)return s.then((a)=>Dr(a,i));return Dr(s,i)}if(r.value===void 0)return r;return t.innerType._zod.run(r,n)}});var Hr=_("$ZodPipe",(e,t)=>{j.init(e,t),I(e._zod,"values",()=>t.in._zod.values),I(e._zod,"optin",()=>t.in._zod.optin),I(e._zod,"optout",()=>t.out._zod.optout),I(e._zod,"propValues",()=>t.in._zod.propValues),e._zod.parse=(r,n)=>{if(n.direction==="backward"){let s=t.out._zod.run(r,n);if(s instanceof Promise)return s.then((a)=>Be(a,t.in,n));return Be(s,t.in,n)}let i=t.in._zod.run(r,n);if(i instanceof Promise)return i.then((s)=>Be(s,t.out,n));return Be(i,t.out,n)}});function Be(e,t,r){if(e.issues.length)return e.aborted=!0,e;return t._zod.run({value:e.value,issues:e.issues,fallback:e.fallback},r)}function qr(e,t){return new e({type:"string",...B(t)})}function Wr(e,t){return new e({type:"number",checks:[],...B(t)})}function Ee(e,t){return new Tr({check:"min_length",...B(t),minimum:e})}function Ve(e,t){return new Rr({check:"string_format",format:"regex",...B(t),pattern:e})}function Kr(e){return new Ir({check:"overwrite",tx:e})}function ht(){return Kr((e)=>e.trim())}var Y=_("ZodMiniType",(e,t)=>{if(!e._zod)throw Error("Uninitialized schema in ZodMiniType.");j.init(e,t),e.def=t,e.type=t.type,e.parse=(r,n)=>Fe(e,r,n,{callee:e.parse}),e.safeParse=(r,n)=>J(e,r,n),e.parseAsync=async(r,n)=>Ue(e,r,n,{callee:e.parseAsync}),e.safeParseAsync=async(r,n)=>ze(e,r,n),e.check=(...r)=>e.clone({...t,checks:[...t.checks??[],...r.map((n)=>typeof n==="function"?{_zod:{check:n,def:{check:"custom"},onattach:[]}}:n)]},{parent:!0}),e.with=e.check,e.clone=(r,n)=>pt(e,r,n),e.brand=()=>e,e.register=(r,n)=>(r.add(e,n),e),e.apply=(r)=>r(e)}),zi=_("ZodMiniString",(e,t)=>{Lr.init(e,t),Y.init(e,t)});function ue(e){return qr(zi,e)}var Ei=_("ZodMiniNumber",(e,t)=>{Fr.init(e,t),Y.init(e,t)});function Gr(e){return Wr(Ei,e)}var Pi=_("ZodMiniArray",(e,t)=>{Ur.init(e,t),Y.init(e,t)});function mt(e,t){return new Pi({type:"array",element:e,...B(t)})}var Si=_("ZodMiniObject",(e,t)=>{Br.init(e,t),Y.init(e,t),I(e,"shape",()=>t.shape)});function ft(e,t){let r={type:"object",shape:e??{},...B(t)};return new Si(r)}var Ci=_("ZodMiniTransform",(e,t)=>{jr.init(e,t),Y.init(e,t)});function Xr(e){return new Ci({type:"transform",transform:e})}var Zi=_("ZodMiniOptional",(e,t)=>{Vr.init(e,t),Y.init(e,t)});function gt(e){return new Zi({type:"optional",innerType:e})}var Ai=_("ZodMiniPipe",(e,t)=>{Hr.init(e,t),Y.init(e,t)});function Jr(e,t){return new Ai({type:"pipe",in:e,out:t})}function Yr(e,t){let r=new le({check:"custom",...B(t)});return r._zod.check=e,r}var Qr="invdriver.gridprofile/v1",Ri=ue().check(Ve(/^[A-Z]{2}$/,"must match ^[A-Z]{2}$")),Ii=ue().check(Ve(/^[0-9A-Fa-f]{12}$/,"must be 12 hex characters")),Ni=Jr(Xr((e)=>{if(e&&typeof e==="object"){let t=e,r="aps_code"in t||"value"in t,n="apply"in t||"native"in t;if(r)return{aps_code:t.aps_code,value:t.value,unit:t.unit};if(n){let i=t.apply??{},s=t.native??{};return{aps_code:i.aps_code,value:s.value,unit:s.unit}}}return e}),ft({aps_code:Ri,value:Gr(),unit:gt(ue())})),Oi=ft({schema:gt(ue()),id:ue().check(ht(),Ee(1,"must be a non-empty string")),uids:mt(Ii).check(Ee(1,"must contain at least one inverter UID")),points:mt(Ni).check(Ee(1,"must contain at least one parameter override"))}),Di=Oi.check(Yr((e)=>{let t=e.value,r=new Map;for(let i=0;i<t.points.length;i++){let s=t.points[i].aps_code,a=r.get(s);if(a!==void 0)e.issues.push({code:"custom",path:["points",i,"aps_code"],message:`duplicate aps_code "${s}" (also at points[${a}])`,input:t});else r.set(s,i)}let n=new Map;for(let i=0;i<t.uids.length;i++){let s=t.uids[i].toLowerCase(),a=n.get(s);if(a!==void 0)e.issues.push({code:"custom",path:["uids",i],message:`duplicate uid "${t.uids[i]}" (also at uids[${a}])`,input:t});else n.set(s,i)}}));function Li(e){let t="";for(let r of e)if(typeof r==="number")t+=`[${r}]`;else t+=t?`.${String(r)}`:String(r);return t||"(root)"}function en(e){let t=J(Di,e);if(!t.success)return{ok:!1,errors:t.error.issues.map((a)=>`${Li(a.path)}: ${a.message}`)};let r=[];if(t.data.schema!==void 0&&t.data.schema!==Qr)r.push(`schema tag "${t.data.schema}" does not match expected "${Qr}"`);let n=t.data.points.map((s)=>{let a={aps_code:s.aps_code,value:s.value};if(s.unit!==void 0&&s.unit!=="")a.unit=s.unit;return a});return{ok:!0,profile:{id:t.data.id.trim(),uids:t.data.uids,points:n},warnings:r}}class tn extends h{static properties={profiles:{attribute:!1},activeBase:{attribute:!1},reconcilerReady:{attribute:!1},busy:{attribute:!1},selected:{state:!0}};constructor(){super();this.onChange=(e)=>{this.selected=e.target.value};this.apply=()=>{let e=this.effectiveSelected();if(!e||e===this.activeBase)return;this.dispatchEvent(new CustomEvent("apply",{detail:e,bubbles:!0,composed:!0}))};this.profiles=[],this.activeBase="",this.reconcilerReady=!0,this.busy=!1,this.selected=""}static styles=m`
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
    `}}customElements.define("grid-profile-form",tn);var rn={AC:{label:"Undervoltage trip — stage 2",desc:"Disconnect when AC voltage drops to this lower-stage level."},AQ:{label:"Undervoltage trip — deep",desc:"Disconnect quickly when voltage falls this far below nominal."},AH:{label:"Undervoltage trip — fast",desc:"Fast disconnect on a severe undervoltage."},AD:{label:"Overvoltage trip — slow",desc:"Disconnect when AC voltage rises above this (slower stage)."},AY:{label:"Overvoltage trip — slow (stage 2)",desc:"Second slower overvoltage disconnect threshold."},AB:{label:"10-minute mean overvoltage",desc:"Trips if the 10-minute average voltage exceeds this (EN 50549 sustained-overvoltage limit)."},AI:{label:"Overvoltage trip — fast",desc:"Fast disconnect on a severe overvoltage."},AE:{label:"Underfrequency trip — slow",desc:"Disconnect when grid frequency falls below this (slower stage)."},AJ:{label:"Underfrequency trip — fast",desc:"Fast disconnect on a severe underfrequency."},AF:{label:"Overfrequency trip — slow",desc:"Disconnect when grid frequency rises above this (slower stage)."},AK:{label:"Overfrequency trip — fast",desc:"Fast disconnect on a severe overfrequency."},BB:{label:"Undervoltage 1 — clearance time",desc:"How long the undervoltage condition must persist before tripping."},BD:{label:"Undervoltage 2 — clearance time",desc:"Clearance delay for the second undervoltage stage."},BC:{label:"Overvoltage 1 — clearance time",desc:"How long the overvoltage condition must persist before tripping."},BE:{label:"Overvoltage 2 — clearance time",desc:"Clearance delay for the second overvoltage stage."},BH:{label:"Underfrequency 1 — clearance time",desc:"Clearance delay for the first underfrequency stage."},BJ:{label:"Underfrequency 2 — clearance time",desc:"Clearance delay for the second underfrequency stage."},BI:{label:"Overfrequency 1 — clearance time",desc:"Clearance delay for the first overfrequency stage."},BK:{label:"Overfrequency 2 — clearance time",desc:"Clearance delay for the second overfrequency stage."},BN:{label:"Enter-service voltage — lower",desc:"Voltage must be above this before the inverter reconnects."},BO:{label:"Enter-service voltage — upper",desc:"Voltage must be below this before the inverter reconnects."},BP:{label:"Enter-service frequency — lower",desc:"Frequency must be above this before the inverter reconnects."},BQ:{label:"Enter-service frequency — upper",desc:"Frequency must be below this before the inverter reconnects."},AG:{label:"Grid-recovery delay",desc:"Wait time after the grid is healthy before reconnecting."},AS:{label:"Power ramp time",desc:"Time taken to ramp output back up after reconnecting."},CV:{label:"Curtailment enable (droop)",desc:"Enables the over-frequency droop power reduction (0 = off, 1 = on)."},CA:{label:"Curtailment start (droop deadband)",desc:"Over-frequency droop: power reduction begins at this frequency (deadband end)."},DD:{label:"Curtailment slope (droop)",desc:"Over-frequency droop gradient: % of rated power reduced per Hz above the start."},CG:{label:"Curtailment response time (droop)",desc:"Filter/response time of the droop control loop."},DH:{label:"Under-freq curve — low",desc:"Legacy frequency-Watt curve: lower frequency point of the under-frequency response."},DI:{label:"Under-freq curve — high",desc:"Legacy frequency-Watt curve: upper frequency point of the under-frequency response."},CB:{label:"Over-freq curve — start",desc:"Legacy frequency-Watt curve: over-frequency power reduction begins at this frequency."},CC:{label:"Over-freq curve — end",desc:"Legacy frequency-Watt curve: over-frequency reduction reaches its limit at this frequency."}},nn={DERFreqDroop:{label:"Frequency-Watt droop",tip:"Linearly reduces active power as frequency rises above a deadband — over-frequency curtailment (SunSpec DERFreqDroop, model 711)."},CrvSet:{label:"Frequency-Watt curve",tip:"Legacy point-based power-versus-frequency response curve (model 134)."},MustTrip:{label:"Trip thresholds",tip:"Voltage and frequency limits that disconnect the inverter from the grid when crossed (protection trips)."},DEREnterService:{label:"Enter service",tip:"The voltage/frequency window and timing the inverter must satisfy before (re)connecting after a trip."}},vt=["DERFreqDroop","CrvSet","MustTrip","DEREnterService"],on=new Set(["MustTrip","DEREnterService"]);function Fi(e,t){if(!e)return t;return e.replace(/_/g," ").replace(/\b\w/g,(r)=>r.toUpperCase())}function sn(e,t){return rn[e]?.label??Fi(t??"",e)}function an(e){return rn[e]?.desc??""}function bt(e,t){let r=[];for(let n of e){let i=t(n.left),s=t(n.right);if(i!==void 0&&s!==void 0&&!(i<s))r.push(n.message)}return r}class cn extends h{static properties={deadband:{type:Number},slope:{type:Number},trip:{type:Number},nominal:{type:Number}};constructor(){super();this.nominal=50}static styles=m`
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
  `;render(){let e=this.deadband,t=this.slope,r=this.trip,n=this.nominal;if(e===void 0||t===void 0||t<=0)return o`<div class="empty">Set the curtailment start frequency and slope to preview the curve.</div>`;let i=e+100/t,s=n-0.3,a=Math.max(r??0,i,e+1.5,n+1.5)+0.2,l=480,d=170,u=36,p=12,g=10,b=24,v=(k)=>u+(k-s)/(a-s)*(l-u-p),w=(k)=>g+(100-k)/100*(d-g-b),y=Math.min(i,a),N=Math.max(0,100-t*(y-e)),q=[[s,100],[e,100],[y,N],...i<a?[[a,0]]:[]].map(([k,wn])=>`${v(k).toFixed(1)},${w(wn).toFixed(1)}`).join(" "),V=[];for(let k=Math.ceil(s*2)/2;k<=a;k+=0.5)V.push(k);return o`
      <svg viewBox="0 0 ${l} ${d}" role="img" aria-label="Frequency-Watt curtailment curve">
        ${[0,50,100].map((k)=>A`<line class="grid" x1=${u} y1=${w(k)} x2=${l-p} y2=${w(k)} />
            <text x=${u-4} y=${w(k)+3} text-anchor="end">${k}%</text>`)}
        ${V.map((k)=>A`<text x=${v(k)} y=${d-b+12} text-anchor="middle">${k.toFixed(1)}</text>`)}
        <line class="frame" x1=${u} y1=${g} x2=${u} y2=${d-b} />
        <line class="frame" x1=${u} y1=${d-b} x2=${l-p} y2=${d-b} />
        <line class="dead" x1=${v(e)} y1=${g} x2=${v(e)} y2=${d-b} />
        <text class="lbl" x=${v(e)} y=${g+8} text-anchor="middle">start ${E(e)} Hz</text>
        ${i<=a?A`<line class="dead" x1=${v(i)} y1=${g} x2=${v(i)} y2=${d-b} />
              <text class="lbl" x=${v(i)} y=${g+8} text-anchor="middle">0% at ${E(i)} Hz</text>`:c}
        ${r!==void 0&&r>=s&&r<=a?A`<line class="trip" x1=${v(r)} y1=${g} x2=${v(r)} y2=${d-b} />
              <text x=${v(r)} y=${d-b-4} text-anchor="middle" fill="var(--err)">trip ${E(r)} Hz</text>`:c}
        <polyline class="curve" points=${q} />
        <text x=${l/2} y=${d-2} text-anchor="middle">Power vs frequency · slope ${E(t)} %Pref/Hz</text>
      </svg>
    `}}customElements.define("freq-watt-chart",cn);class ln extends h{static properties={unit:{type:String},nominal:{type:Number},markers:{attribute:!1}};constructor(){super();this.unit="",this.markers=[]}static styles=m`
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
  `;render(){let e=(this.markers??[]).filter((y)=>Number.isFinite(y.value));if(!e.length)return o`<div class="empty">No thresholds set.</div>`;let t=e.map((y)=>y.value).concat(this.nominal!==void 0?[this.nominal]:[]),r=Math.min(...t),n=Math.max(...t),i=(n-r)*0.14||1;r-=i,n+=i;let s=480,a=70,l=10,d=10,u=34,p=(y)=>l+(y-r)/(n-r)*(s-l-d),g=e.filter((y)=>y.kind==="under").map((y)=>y.value),b=e.filter((y)=>y.kind==="over").map((y)=>y.value),v=g.length?Math.max(...g):r,w=b.length?Math.min(...b):n;return o`
      <svg viewBox="0 0 ${s} ${a}" role="img" aria-label="Trip thresholds">
        ${w>v?A`<rect class="band" x=${p(v)} y=${u-8} width=${p(w)-p(v)} height=16 />`:c}
        <line class="axis" x1=${l} y1=${u} x2=${s-d} y2=${u} />
        ${this.nominal!==void 0?A`<line class="nom" x1=${p(this.nominal)} y1=${u-9} x2=${p(this.nominal)} y2=${u+9} />
              <text x=${p(this.nominal)} y=${u+20} text-anchor="middle" fill="var(--ok)">${E(this.nominal)} ${this.unit}</text>`:c}
        ${e.map((y,N)=>{let q=y.kind,k=N%2===0?u-12:u+22;return A`<line class=${q} x1=${p(y.value)} y1=${u-7} x2=${p(y.value)} y2=${u+7} />
            <text x=${p(y.value)} y=${k} text-anchor="middle">${y.label} ${E(y.value)}</text>`})}
      </svg>
    `}}customElements.define("trip-line",ln);class un extends h{static properties={params:{attribute:!1},inverters:{attribute:!1},defaults:{attribute:!1},rules:{attribute:!1},profile:{attribute:!1},names:{attribute:!1},busy:{attribute:!1},editing:{attribute:!1},name:{state:!0},selectedUids:{state:!0},values:{state:!0},localError:{state:!0}};constructor(){super();this.save=()=>{let e=this.effectiveWritable(),t=this.params.filter((n)=>e.has(n.aps_code)&&this.isOverride(n.aps_code)).map((n)=>({aps_code:n.aps_code,value:Number(this.values[n.aps_code])}));if(!this.name.trim())return void(this.localError="Profile name is required.");if(!this.selectedUids.length)return void(this.localError="Select at least one target inverter.");if(!t.length)return void(this.localError="Change at least one parameter from its default.");if(bt(this.rules,(n)=>this.effectiveValue(n)).length)return void(this.localError="Resolve the conflicts before saving.");this.localError="";let r={id:this.name.trim(),uids:this.selectedUids,points:t};this.dispatchEvent(new CustomEvent("save",{detail:r,bubbles:!0,composed:!0}))};this.cancel=()=>this.dispatchEvent(new CustomEvent("cancel",{bubbles:!0,composed:!0}));this.params=[],this.inverters=[],this.defaults={},this.rules=[],this.profile=null,this.names={},this.busy=!1,this.editing=!1,this.name="",this.selectedUids=[],this.values={},this.localError=""}static styles=m`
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
  `;willUpdate(e){if(e.has("profile")){let t=this.profile;this.name=t?.id??"",this.selectedUids=[...t?.uids??[]];let r={};for(let n of t?.points??[])r[n.aps_code]=String(n.value);this.values=r,this.localError=""}}effectiveWritable(){if(!this.selectedUids.length)return new Set;let e=this.selectedUids.map((r)=>new Set(this.inverters.find((n)=>n.uid===r)?.writable_codes??[])),t=e[0];for(let r of e.slice(1))t=new Set([...t].filter((n)=>r.has(n)));return t}targetDefault(e){let t=this.defaults[e];if(t)return{value:t.value,source:"base"};if(!this.selectedUids.length)return;let r;for(let n of this.selectedUids){let i=this.inverters.find((s)=>s.uid===n)?.current?.[e];if(i===void 0)return;if(r===void 0)r=i;else if(Math.abs(i-r)>0.000001)return}return r===void 0?void 0:{value:r,source:"inverter"}}effectiveValue(e){let t=(this.values[e]??"").trim();if(t!==""&&!Number.isNaN(Number(t)))return Number(t);return this.targetDefault(e)?.value}isOverride(e){let t=(this.values[e]??"").trim();if(t===""||Number.isNaN(Number(t)))return!1;let r=this.targetDefault(e);return!r||Number(t)!==r.value}prefill(e){if((this.values[e]??"").trim()!=="")return;let t=this.targetDefault(e);if(t)this.setValue(e,E(t.value))}outOfRange(e){let t=(this.values[e]??"").trim();if(t===""||Number.isNaN(Number(t)))return!1;let r=this.defaults[e];if(!r)return!1;let n=Number(t);return r.min!==void 0&&n<r.min||r.max!==void 0&&n>r.max}label(e){return this.names[e.uid]||e.model||e.uid}toggleTarget(e,t){this.selectedUids=t?[...this.selectedUids,e]:this.selectedUids.filter((r)=>r!==e)}setValue(e,t){this.values={...this.values,[e]:t}}groups(){let e={};for(let r of this.params)(e[r.group]??=[]).push(r);return[...vt,...Object.keys(e).filter((r)=>!vt.includes(r))].filter((r)=>e[r]?.length).map((r)=>[r,e[r]])}markers(e,t){let r=[];for(let n of this.params){if(n.group!==e||n.unit!==t)continue;if(n.polarity!=="under"&&n.polarity!=="over")continue;let i=this.effectiveValue(n.aps_code);if(i!==void 0)r.push({value:i,label:n.aps_code,kind:n.polarity})}return r}vizFor(e){if(e==="DERFreqDroop")return o`<freq-watt-chart
        .deadband=${this.effectiveValue("CA")}
        .slope=${this.effectiveValue("DD")}
        .trip=${this.effectiveValue("AF")}
        .nominal=${50}
      ></freq-watt-chart>`;if(e==="CrvSet"){let t=this.markers(e,"Hz");return t.length?o`<trip-line unit="Hz" .nominal=${50} .markers=${t}></trip-line>`:c}if(e==="MustTrip"){let t=this.markers(e,"V"),r=this.markers(e,"Hz");return o`
        ${t.length?o`<trip-line unit="V" .nominal=${230} .markers=${t}></trip-line>`:c}
        ${r.length?o`<trip-line unit="Hz" .nominal=${50} .markers=${r}></trip-line>`:c}
      `}return c}renderRow(e,t){let r=t.has(e.aps_code),n=this.targetDefault(e.aps_code),i=this.defaults[e.aps_code],s=(this.values[e.aps_code]??"").trim(),a=this.isOverride(e.aps_code),l=r&&this.outOfRange(e.aps_code),d=r?this.values[e.aps_code]??"":n?E(n.value):"";return o`<tr class="${r?"":"off"} ${a?"over":""}">
      <td>
        <div class="plabel">
          ${sn(e.aps_code,e.long_name)}
          ${a?o`<span class="otag">overridden</span>`:c}
          ${!r&&n?o`<span class="rotag">read-only</span>`:c}
        </div>
        <div class="pdesc">${an(e.aps_code)}</div>
      </td>
      <td class="pcode">${e.aps_code}</td>
      <td class="def">
        ${n?o`${E(n.value)} ${e.unit}${n.source==="inverter"?o` <span class="src" title="from the inverter's current value">inv</span>`:c}`:"—"}
      </td>
      <td class="val">
        <input
          type="number" step="any" ?disabled=${!r}
          .value=${d}
          placeholder=${n?E(n.value):r?"—":"n/a"}
          @focus=${()=>this.prefill(e.aps_code)}
          @input=${(u)=>this.setValue(e.aps_code,u.target.value)}
        />
        <span class="unit">${e.unit}</span>
        ${r&&s!==""?o`<button class="clear" title="Clear override" @click=${()=>this.setValue(e.aps_code,"")}>↺</button>`:c}
        ${l?o`<span class="warn">⚠ outside base range${i?.min!==void 0?` (${E(i.min)}–${E(i.max)} ${e.unit})`:""}</span>`:c}
      </td>
    </tr>`}render(){let e=this.effectiveWritable(),t=this.selectedUids.length>0,r=t?bt(this.rules,(n)=>this.effectiveValue(n)):[];return o`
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

              ${this.groups().map(([n,i])=>{let s=nn[n];return o`<details class="group" ?open=${!on.has(n)}>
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
    `}}customElements.define("local-site-profile-form",un);class dn extends h{static properties={data:{state:!0},names:{state:!0},error:{state:!0},notice:{state:!0},baseBusy:{state:!0},overlayBusy:{state:!0},editing:{state:!0},editingExisting:{state:!0}};constructor(){super();this.onSelectBase=async(e)=>{let t=e.detail;if(!window.confirm(`Apply base grid profile "${t}" to every inverter? This writes grid-protection settings across the whole fleet.`))return;this.baseBusy=!0,this.notice="",this.error="";try{await f.selectBase(t),await this.load(),this.notice=`Base profile "${t}" selected — reconciling the fleet now. See Events for per-inverter progress and results.`}catch(r){this.error=r.message}finally{this.baseBusy=!1}};this.onCancelEdit=()=>{this.editing=null};this.triggerImport=()=>{this.shadowRoot?.querySelector("#importfile")?.click()};this.onImportFile=async(e)=>{let t=e.target,r=t.files?.[0];if(t.value="",!r)return;let n;try{n=JSON.parse(await r.text())}catch(l){this.error="Import failed: "+l.message;return}let i=en(n);if(!i.ok){let l=i.errors.slice(0,3).join("; "),d=i.errors.length>3?` (+${i.errors.length-3} more)`:"";this.error="Import failed: "+l+d;return}this.editing=i.profile,this.editingExisting=!1,this.error="";let s=`Imported "${i.profile.id}" — review the targets and values, then Save.`,a=i.warnings.length>0?` — Note: ${i.warnings.join("; ")}`:"";this.notice=s+a};this.onSaveOverlay=async(e)=>{let t=e.detail;if(!window.confirm(`Apply Local Site profile "${t.id}" to ${t.uids.length} inverter(s)? This writes grid-protection parameters to each.`))return;this.overlayBusy=!0,this.notice="",this.error="";try{let r=await f.saveOverlay(t);this.editing=null,await this.load();let n=r.uids.length;this.notice=`Overlay "${r.id}" queued for ${n} inverter${n===1?"":"s"} — see Events for application results.`}catch(r){this.error=r.message}finally{this.overlayBusy=!1}};this.deleteProfile=async(e)=>{if(!window.confirm(`Delete Local Site profile "${e.id}" and clear it from ${e.uids.length} inverter(s)?`))return;this.overlayBusy=!0,this.notice="",this.error="";try{let t=await f.deleteOverlay(e.id,e.uids);if(this.editing?.id===e.id)this.editing=null;await this.load();let r=t.uids.length,n=`Profile "${e.id}" cleared from ${r} inverter${r===1?"":"s"} — reconciling back to the base profile now. See Events for results.`;if(t.failed&&t.failed.length>0){let i=t.failed.map((s)=>`${this.invName(s.uid)}: ${s.error||"rejected"}`).join("; ");n+=` Not queued on ${t.failed.length} inverter(s): ${i}`}this.notice=n}catch(t){this.error=t.message}finally{this.overlayBusy=!1}};this.data=null,this.names={},this.error="",this.notice="",this.baseBusy=!1,this.overlayBusy=!1,this.editing=null,this.editingExisting=!1}static styles=m`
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
  `;connectedCallback(){super.connectedCallback(),this.load()}async load(){try{let[e,t]=await Promise.all([f.profiles(),f.getSettings()]);this.data=e,this.error=e.error??"",this.names=t.settings?.inverter_names??{}}catch(e){this.error=e.message}}invName(e){if(this.names[e])return this.names[e];return this.data?.inverters.find((r)=>r.uid===e)?.model||e}newProfile(){this.editing={id:"",uids:[],points:[]},this.editingExisting=!1,this.notice="",this.error=""}editProfile(e){this.editing=e,this.editingExisting=!0,this.notice="",this.error=""}exportProfile(e){let t={id:e.id,uids:e.uids,points:e.points.map((s)=>({aps_code:s.aps_code,value:s.value}))},r=new Blob([JSON.stringify(t,null,2)],{type:"application/json"}),n=URL.createObjectURL(r),i=document.createElement("a");i.href=n,i.download=`${e.id||"profile"}.json`,i.click(),URL.revokeObjectURL(n)}renderBase(){let e=this.data?.base;return o`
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
            ${t.points.map((r)=>o`<span class="chip">${r.aps_code} = ${E(r.value)}${r.unit?` ${r.unit}`:""}</span>`)}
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
    `}}customElements.define("profiles-view",dn);var pn=16;class vn extends h{static properties={settings:{attribute:!1},hostname:{attribute:!1},confirming:{state:!0},pendingDetail:{state:!0},pwdError:{state:!0},pwdBusy:{state:!0},typedMac:{state:!0},typedPan:{state:!0},typedChannel:{state:!0}};constructor(){super();this.save=()=>{if(gn(this.typedChannel))return;let e=this.currentDetail(),t=this.sensitiveChange(e);if(t&&this.macInputInvalid(e))return;let r=this.effectivePAN(),n=this.computeEffectivePAN(e);if(t&&!n)return;if(r&&n&&n!==r){this.pendingDetail=e,this.pwdError="",this.confirming=!0,queueMicrotask(()=>{this.shadowRoot?.querySelector("#confirm_pwd")?.focus()});return}this.dispatchSave(e)};this.confirmCancel=()=>{this.confirming=!1,this.pendingDetail=null,this.pwdError="",this.pwdBusy=!1};this.confirmSubmit=async()=>{if(this.pwdBusy)return;let t=this.shadowRoot?.querySelector("#confirm_pwd")?.value??"";if(!t){this.pwdError="Password required.";return}this.pwdBusy=!0,this.pwdError="";try{if(!await f.verifyPassword(t)){this.pwdError="Wrong password.";return}let n=this.pendingDetail;if(this.confirming=!1,this.pendingDetail=null,n)this.dispatchSave(n)}catch(r){this.pwdError=r.message||"Verification failed."}finally{this.pwdBusy=!1}};this.onPwdKey=(e)=>{if(e.key==="Enter")e.preventDefault(),this.confirmSubmit()};this.onMacInput=(e)=>{this.typedMac=e.target.value.trim()};this.onPanInput=(e)=>{this.typedPan=e.target.value.trim()};this.onChannelInput=(e)=>{this.typedChannel=e.target.value.trim()};this.onBackdropClick=()=>this.confirmCancel();this.stop=(e)=>e.stopPropagation();this.settings={ecu_id:"",mac:"",pan_override:"",zigbee_type:"apsystems"},this.hostname="",this.confirming=!1,this.pendingDetail=null,this.pwdError="",this.pwdBusy=!1,this.typedMac="",this.typedPan="",this.typedChannel=""}willUpdate(e){if(e.has("settings"))this.typedMac=this.settings.mac??"",this.typedPan=this.settings.pan_override??"",this.typedChannel=fn(this.settings.channel)}static styles=m`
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
  `;currentDetail(){let e=this.shadowRoot,t=(r)=>(e?.querySelector(`#${r}`)?.value??"").trim();return{ecu_id:t("ecu_id"),mac:t("mac"),pan_override:t("pan_override"),zigbee_type:t("zigbee_type"),channel:Ui(t("channel"))}}computeEffectivePAN(e){let t=hn(e.pan_override);if(t)return t;return mn(e.mac||"")}effectivePAN(){return this.computeEffectivePAN(this.settings)}effectiveChannel(){let e=this.settings.channel;return e&&e>0?e:pn}sensitiveChange(e){return e.mac!==(this.settings.mac??"")||e.pan_override!==(this.settings.pan_override??"")}macInputInvalid(e){if(e.mac===(this.settings.mac??""))return!1;return e.mac!==""&&!xt(e.mac)}dispatchSave(e){this.dispatchEvent(new CustomEvent("save",{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.settings,t="e.g. the serial on the device label",r=e.ecu_id??"",n=this.hostname||"",i=this.effectivePAN(),s=this.effectiveChannel(),a=e.mac?`effective PAN source: ${e.mac}`:"",l=e.pan_override?i?`effective: ${i}`:"":i?`effective: ${i} (from MAC)`:"",d=e.zigbee_type?"":"effective: apsystems (default)",u=`effective: ${s}`,p=this.typedMac!==(e.mac??""),g=this.typedPan!==(e.pan_override??""),b=p||g,v=p&&this.typedMac!==""&&!xt(this.typedMac),w=!!hn(this.typedPan)||!!mn(this.typedMac),y=b&&!w,N=gn(this.typedChannel),q=N||b&&(v||y),V="";if(v)V="MAC must be 6 colon-separated hex octets (e.g. aa:bb:cc:dd:ee:ff).";else if(b&&y)V="Cannot resolve effective PAN; refusing to save MAC / PAN-override changes.";return o`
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
          ${v?o`<div class="err-inline">Use colon-separated hex (e.g. aa:bb:cc:dd:ee:ff).</div>`:c}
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
            placeholder=${`auto (${pn})`}
            .value=${fn(e.channel)}
            @input=${this.onChannelInput}
          />
          ${u?o`<div class="hint">${u}</div>`:c}
          ${N?o`<div class="err-inline">Channel must be empty (auto) or an integer 11–26.</div>`:c}
        </label>
        <label>
          ZigBee type
          <select id="zigbee_type" .value=${e.zigbee_type||"apsystems"}>
            <option value="apsystems">apsystems</option>
            <option value="general">general</option>
          </select>
          ${d?o`<div class="hint">${d}</div>`:c}
        </label>
        ${V?o`<div class="banner err">${V}</div>`:c}
        <div class="actions">
          <button class="save" ?disabled=${q} @click=${this.save}>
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
    `}}function hn(e){let t=(e||"").trim().replace(/^0x/i,"");if(!t)return"";if(!/^[0-9a-fA-F]{1,4}$/.test(t))return"";return t.toUpperCase().padStart(4,"0")}function mn(e){let t=(e||"").trim();if(!t||!xt(t))return"";return t.replace(/:/g,"").slice(-4).toUpperCase()}function xt(e){return/^[0-9a-fA-F]{2}(:[0-9a-fA-F]{2}){5}$/.test(e)}function fn(e){return e&&e>0?String(e):""}function Ui(e){let t=(e||"").trim();if(!t)return 0;let r=Number(t);return Number.isInteger(r)?r:0}function gn(e){let t=(e||"").trim();if(!t)return!1;let r=Number(t);if(!Number.isInteger(r))return!0;return r<11||r>26}customElements.define("settings-form",vn);class bn extends h{static properties={pwError:{state:!0},pwNotice:{state:!0},pwBusy:{state:!0},recError:{state:!0},recBusy:{state:!0},newCode:{state:!0}};constructor(){super();this.changePassword=async(e)=>{if(e.preventDefault(),this.pwBusy)return;if(this.pwError="",this.pwNotice="",this.val("new")!==this.val("new2")){this.pwError="New passwords do not match.";return}this.pwBusy=!0;try{await f.changePassword(this.val("cur"),this.val("new")),this.pwNotice="Password changed.",this.clear("cur"),this.clear("new"),this.clear("new2")}catch(t){this.pwError=t.message||"failed"}finally{this.pwBusy=!1}};this.regenerate=async()=>{if(this.recBusy)return;this.recError="",this.newCode="",this.recBusy=!0;try{let e=await f.regenerateRecovery();this.newCode=e.recovery_code}catch(e){this.recError=e.message||"failed"}finally{this.recBusy=!1}};this.pwError="",this.pwNotice="",this.pwBusy=!1,this.recError="",this.recBusy=!1,this.newCode=""}static styles=m`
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
    `}}customElements.define("account-security-form",bn);class xn extends h{static properties={settings:{state:!0},hostname:{state:!0},error:{state:!0},notice:{state:!0},loading:{state:!0},saving:{state:!0}};constructor(){super();this.onSave=async(e)=>{this.saving=!0,this.notice="",this.error="";try{this.settings=await f.saveSettings(e.detail),this.notice="Settings saved."}catch(t){this.error=t.message}finally{this.saving=!1,await this.load()}};this.settings=null,this.hostname="",this.error="",this.notice="",this.loading=!1,this.saving=!1}static styles=m`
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
  `;connectedCallback(){super.connectedCallback(),this.load(),this.loadHostname()}async load(){this.loading=!0;try{let e=await f.getSettings();this.settings=e.settings??null,this.error=e.error??""}catch(e){this.error=e.message}finally{this.loading=!1}}async loadHostname(){try{let e=await f.system();this.hostname=e?.ecu?.hostname??""}catch{this.hostname=""}}render(){return o`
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
    `}}customElements.define("settings-view",xn);class yn extends h{static properties={state:{state:!0},loading:{state:!0},error:{state:!0},notice:{state:!0},adding:{state:!0},addError:{state:!0},pendingFp:{state:!0},pwError:{state:!0},deleting:{state:!0}};constructor(){super();this.onVisible=()=>{if(document.visibilityState==="visible")this.load()};this.addKey=async(e)=>{if(e.preventDefault(),this.adding)return;this.addError="",this.notice="";let t=this.val("pubkey").trim();if(!t){this.addError="Paste a public key.";return}this.adding=!0;try{this.state=await f.addSshKey(t,this.val("comment").trim()),this.error=this.state.error??"",this.notice="Key added.",this.clear("pubkey"),this.clear("comment")}catch(r){this.addError=r.message||"failed"}finally{this.adding=!1}};this.cancelDelete=()=>{if(this.deleting)return;this.pendingFp="",this.pwError=""};this.confirmDelete=async()=>{if(this.deleting)return;let e=this.val("delpw");if(!e){this.pwError="Password required.";return}this.deleting=!0,this.pwError="",this.notice="";try{if(!await f.verifyPassword(e)){this.pwError="Password is wrong.";return}this.state=await f.removeSshKey(this.pendingFp),this.error=this.state.error??"",this.notice="Key removed.",this.pendingFp=""}catch(t){this.pwError=t.message||"failed"}finally{this.deleting=!1}};this.onDialogKey=(e)=>{if(e.key==="Enter")e.preventDefault(),this.confirmDelete();else if(e.key==="Escape")e.preventDefault(),this.cancelDelete()};this.state=null,this.loading=!1,this.error="",this.notice="",this.adding=!1,this.addError="",this.pendingFp="",this.pwError="",this.deleting=!1}static styles=m`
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
  `;connectedCallback(){super.connectedCallback(),this.load(),document.addEventListener("visibilitychange",this.onVisible)}disconnectedCallback(){document.removeEventListener("visibilitychange",this.onVisible),super.disconnectedCallback()}async load(){this.loading=!0;try{this.state=await f.sshKeys(),this.error=this.state.error??""}catch(e){this.error=e.message}finally{this.loading=!1}}val(e){return this.renderRoot.querySelector(`#${e}`)?.value??""}clear(e){let t=this.renderRoot.querySelector(`#${e}`);if(t)t.value=""}askDelete(e){this.pendingFp=e,this.pwError="",queueMicrotask(()=>{this.renderRoot.querySelector("#delpw")?.focus()})}renderKey(e){return o`
      <li class="key">
        <div class="keymeta">
          ${e.comment?o`<div class="comment">${e.comment}</div>`:o`<div class="comment none">(no comment)</div>`}
          <div class="fp">${e.fingerprint}</div>
          <div class="added">Added ${ne(e.added_ms)}</div>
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
    `}}customElements.define("security-view",yn);class _n extends h{static properties={items:{attribute:!1},route:{type:String},open:{type:Boolean},version:{type:String},commit:{type:String}};constructor(){super();this.close=()=>{this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))};this.items=[],this.route="dashboard",this.open=!1,this.version="",this.commit=""}static styles=m`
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
    `}}customElements.define("app-nav",_n);var yt=[{id:"dashboard",label:"Dashboard",icon:"▮▮"},{id:"inverters",label:"Inverters",icon:"⌁"},{id:"alarms",label:"Alarms",icon:"!"},{id:"events",label:"Events",icon:"≣"},{id:"profiles",label:"Profiles",icon:"⛭"},{id:"settings",label:"Settings",icon:"⚙"},{id:"logs",label:"Logs",icon:"▤"},{id:"infos",label:"Infos",icon:"ⓘ"},{id:"security",label:"Security",icon:"⚿"}];class $n extends h{static properties={ready:{state:!0},authed:{state:!0},configured:{state:!0},route:{state:!0},fleet:{state:!0},system:{state:!0},names:{state:!0},customProfiles:{state:!0},navOpen:{state:!0}};constructor(){super();this.closeSSE=null;this.sysTimer=null;this.settingsCache=null;this.onUnauthorized=()=>{if(!this.authed)return;this.authed=!1,this.stopStreams(),this.fleet=null,this.system=null};this.onHash=()=>{let e=(location.hash.replace(/^#\/?/,"")||"dashboard").split("/")[0];if(this.route=yt.some((t)=>t.id===e)?e:"dashboard",this.navOpen=!1,this.route==="dashboard"&&this.authed)this.fetchOverlays()};this.onAuthed=async()=>{this.authed=!0,this.configured=!0,this.startStreams()};this.logout=async()=>{try{await f.logout()}catch{}this.authed=!1,this.stopStreams(),this.fleet=null,this.system=null};this.onRename=async(e)=>{let{uid:t,name:r}=e.detail,n=this.settingsCache??{ecu_id:"",mac:"",pan_override:"",zigbee_type:""},i={...n.inverter_names??{}};if(r.trim())i[t]=r.trim();else delete i[t];let s={...n,inverter_names:i};try{await f.saveSettings(s),this.settingsCache=s,this.names=i}catch{}};this.ready=!1,this.authed=!1,this.configured=!0,this.route="dashboard",this.fleet=null,this.system=null,this.names={},this.customProfiles={},this.navOpen=!1}static styles=m`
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
  `;connectedCallback(){super.connectedCallback(),window.addEventListener("hashchange",this.onHash),st(this.onUnauthorized),this.onHash(),this.init()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("hashchange",this.onHash),st(null),this.stopStreams()}async init(){try{let e=await f.authStatus();if(this.configured=e.configured,this.authed=e.authenticated,this.authed)this.startStreams()}catch{}finally{this.ready=!0}}startStreams(){this.stopStreams(),this.closeSSE=Gt((t)=>{this.fleet=t});let e=()=>f.system().then((t)=>this.system=t).catch(()=>{});e(),this.sysTimer=setInterval(e,5000),this.fetchSettings(),this.fetchOverlays()}async fetchSettings(){try{let e=await f.getSettings();if(e.settings)this.settingsCache=e.settings,this.names=e.settings.inverter_names??{}}catch{}}async fetchOverlays(){try{let e=await f.overlays(),t={};for(let r of e)for(let n of r.uids)t[n]=r.id;this.customProfiles=t}catch{}}stopStreams(){if(this.closeSSE?.(),this.closeSSE=null,this.sysTimer)clearInterval(this.sysTimer);this.sysTimer=null}activeView(){switch(this.route){case"logs":return o`<logs-view></logs-view>`;case"infos":return o`<infos-view></infos-view>`;case"inverters":return o`<inverters-view
          .fleet=${this.fleet}
          .names=${this.names}
          @rename=${this.onRename}
        ></inverters-view>`;case"alarms":return o`<alarms-view .fleet=${this.fleet}></alarms-view>`;case"events":return o`<events-view></events-view>`;case"profiles":return o`<profiles-view></profiles-view>`;case"settings":return o`<settings-view></settings-view>`;case"security":return o`<security-view></security-view>`;default:return o`<dashboard-view
          .fleet=${this.fleet}
          .system=${this.system}
          .names=${this.names}
          .profiles=${this.customProfiles}
        ></dashboard-view>`}}render(){if(!this.ready)return c;if(!this.authed)return o`<login-view .configured=${this.configured} @authed=${this.onAuthed}></login-view>`;let e=yt.find((r)=>r.id===this.route)?.label??"Dashboard",t=this.system?.invdriver_connected??!1;return o`
      <div class="layout">
        <app-nav
          .items=${yt}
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
    `}}customElements.define("ecu-app",$n);
