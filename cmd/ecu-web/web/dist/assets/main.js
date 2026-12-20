var R4=globalThis,p4=R4.ShadowRoot&&(R4.ShadyCSS===void 0||R4.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,l4=Symbol(),O3=new WeakMap;class d4{constructor(Q,Y,G){if(this._$cssResult$=!0,G!==l4)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=Q,this._strings=Y}get styleSheet(){let Q=this._styleSheet,Y=this._strings;if(p4&&Q===void 0){let G=Y!==void 0&&Y.length===1;if(G)Q=O3.get(Y);if(Q===void 0){if((this._styleSheet=Q=new CSSStyleSheet).replaceSync(this.cssText),G)O3.set(Y,Q)}}return Q}toString(){return this.cssText}}var OQ=(Q)=>{if(Q._$cssResult$===!0)return Q.cssText;else if(typeof Q==="number")return Q;else throw Error(`Value passed to 'css' function must be a 'css' function result: ${Q}. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)},PQ=(Q)=>new d4(typeof Q==="string"?Q:String(Q),void 0,l4),L=(Q,...Y)=>{let G=Q.length===1?Q[0]:Y.reduce((X,K,B)=>X+OQ(K)+Q[B+1],Q[0]);return new d4(G,Q,l4)},P3=(Q,Y)=>{if(p4)Q.adoptedStyleSheets=Y.map((G)=>G instanceof CSSStyleSheet?G:G.styleSheet);else for(let G of Y){let X=document.createElement("style"),K=R4.litNonce;if(K!==void 0)X.setAttribute("nonce",K);X.textContent=G.cssText,Q.appendChild(X)}},EQ=(Q)=>{let Y="";for(let G of Q.cssRules)Y+=G.cssText;return PQ(Y)},n4=p4?(Q)=>Q:(Q)=>Q instanceof CSSStyleSheet?EQ(Q):Q;var{is:MQ,defineProperty:ZQ,getOwnPropertyDescriptor:E3,getOwnPropertyNames:RQ,getOwnPropertySymbols:_Q,getPrototypeOf:M3}=Object,wQ=!1,R=globalThis;if(wQ)R.customElements??=customElements;var _=!0,b,Z3=R.trustedTypes,TQ=Z3?Z3.emptyScript:"",_3=_?R.reactiveElementPolyfillSupportDevMode:R.reactiveElementPolyfillSupport;if(_)R.litIssuedWarnings??=new Set,b=(Q,Y)=>{if(Y+=` See https://lit.dev/msg/${Q} for more information.`,!R.litIssuedWarnings.has(Y)&&!R.litIssuedWarnings.has(Q))console.warn(Y),R.litIssuedWarnings.add(Y)},queueMicrotask(()=>{if(b("dev-mode","Lit is in dev mode. Not recommended for production!"),R.ShadyDOM?.inUse&&_3===void 0)b("polyfill-support-missing","Shadow DOM is being polyfilled via `ShadyDOM` but the `polyfill-support` module has not been loaded.")});var SQ=_?(Q)=>{if(!R.emitLitDebugLogEvents)return;R.dispatchEvent(new CustomEvent("lit-debug",{detail:Q}))}:void 0,a=(Q,Y)=>Q,i4={toAttribute(Q,Y){switch(Y){case Boolean:Q=Q?TQ:null;break;case Object:case Array:Q=Q==null?Q:JSON.stringify(Q);break}return Q},fromAttribute(Q,Y){let G=Q;switch(Y){case Boolean:G=Q!==null;break;case Number:G=Q===null?null:Number(Q);break;case Object:case Array:try{G=JSON.parse(Q)}catch(X){G=null}break}return G}},w3=(Q,Y)=>!MQ(Q,Y),R3={attribute:!0,type:String,converter:i4,reflect:!1,useDefault:!1,hasChanged:w3};Symbol.metadata??=Symbol("metadata");R.litPropertyMetadata??=new WeakMap;class w extends HTMLElement{static addInitializer(Q){this.__prepare(),(this._initializers??=[]).push(Q)}static get observedAttributes(){return this.finalize(),this.__attributeToPropertyMap&&[...this.__attributeToPropertyMap.keys()]}static createProperty(Q,Y=R3){if(Y.state)Y.attribute=!1;if(this.__prepare(),this.prototype.hasOwnProperty(Q))Y=Object.create(Y),Y.wrapped=!0;if(this.elementProperties.set(Q,Y),!Y.noAccessor){let G=_?Symbol.for(`${String(Q)} (@property() cache)`):Symbol(),X=this.getPropertyDescriptor(Q,G,Y);if(X!==void 0)ZQ(this.prototype,Q,X)}}static getPropertyDescriptor(Q,Y,G){let{get:X,set:K}=E3(this.prototype,Q)??{get(){return this[Y]},set(B){this[Y]=B}};if(_&&X==null){if("value"in(E3(this.prototype,Q)??{}))throw Error(`Field ${JSON.stringify(String(Q))} on ${this.name} was declared as a reactive property but it's actually declared as a value on the prototype. Usually this is due to using @property or @state on a method.`);b("reactive-property-without-getter",`Field ${JSON.stringify(String(Q))} on ${this.name} was declared as a reactive property but it does not have a getter. This will be an error in a future version of Lit.`)}return{get:X,set(B){let J=X?.call(this);K?.call(this,B),this.requestUpdate(Q,J,G)},configurable:!0,enumerable:!0}}static getPropertyOptions(Q){return this.elementProperties.get(Q)??R3}static __prepare(){if(this.hasOwnProperty(a("elementProperties",this)))return;let Q=M3(this);if(Q.finalize(),Q._initializers!==void 0)this._initializers=[...Q._initializers];this.elementProperties=new Map(Q.elementProperties)}static finalize(){if(this.hasOwnProperty(a("finalized",this)))return;if(this.finalized=!0,this.__prepare(),this.hasOwnProperty(a("properties",this))){let Y=this.properties,G=[...RQ(Y),..._Q(Y)];for(let X of G)this.createProperty(X,Y[X])}let Q=this[Symbol.metadata];if(Q!==null){let Y=litPropertyMetadata.get(Q);if(Y!==void 0)for(let[G,X]of Y)this.elementProperties.set(G,X)}this.__attributeToPropertyMap=new Map;for(let[Y,G]of this.elementProperties){let X=this.__attributeNameForProperty(Y,G);if(X!==void 0)this.__attributeToPropertyMap.set(X,Y)}if(this.elementStyles=this.finalizeStyles(this.styles),_){if(this.hasOwnProperty("createProperty"))b("no-override-create-property","Overriding ReactiveElement.createProperty() is deprecated. The override will not be called with standard decorators");if(this.hasOwnProperty("getPropertyDescriptor"))b("no-override-get-property-descriptor","Overriding ReactiveElement.getPropertyDescriptor() is deprecated. The override will not be called with standard decorators")}}static finalizeStyles(Q){let Y=[];if(Array.isArray(Q)){let G=new Set(Q.flat(1/0).reverse());for(let X of G)Y.unshift(n4(X))}else if(Q!==void 0)Y.push(n4(Q));return Y}static __attributeNameForProperty(Q,Y){let G=Y.attribute;return G===!1?void 0:typeof G==="string"?G:typeof Q==="string"?Q.toLowerCase():void 0}constructor(){super();this.__instanceProperties=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.__reflectingProperty=null,this.__initialize()}__initialize(){this.__updatePromise=new Promise((Q)=>this.enableUpdating=Q),this._$changedProperties=new Map,this.__saveInstanceProperties(),this.requestUpdate(),this.constructor._initializers?.forEach((Q)=>Q(this))}addController(Q){if((this.__controllers??=new Set).add(Q),this.renderRoot!==void 0&&this.isConnected)Q.hostConnected?.()}removeController(Q){this.__controllers?.delete(Q)}__saveInstanceProperties(){let Q=new Map,Y=this.constructor.elementProperties;for(let G of Y.keys())if(this.hasOwnProperty(G))Q.set(G,this[G]),delete this[G];if(Q.size>0)this.__instanceProperties=Q}createRenderRoot(){let Q=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return P3(Q,this.constructor.elementStyles),Q}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this.__controllers?.forEach((Q)=>Q.hostConnected?.())}enableUpdating(Q){}disconnectedCallback(){this.__controllers?.forEach((Q)=>Q.hostDisconnected?.())}attributeChangedCallback(Q,Y,G){this._$attributeToProperty(Q,G)}__propertyToAttribute(Q,Y){let X=this.constructor.elementProperties.get(Q),K=this.constructor.__attributeNameForProperty(Q,X);if(K!==void 0&&X.reflect===!0){let J=(X.converter?.toAttribute!==void 0?X.converter:i4).toAttribute(Y,X.type);if(_&&this.constructor.enabledWarnings.includes("migration")&&J===void 0)b("undefined-attribute-value",`The attribute value for the ${Q} property is undefined on element ${this.localName}. The attribute will be removed, but in the previous version of \`ReactiveElement\`, the attribute would not have changed.`);if(this.__reflectingProperty=Q,J==null)this.removeAttribute(K);else this.setAttribute(K,J);this.__reflectingProperty=null}}_$attributeToProperty(Q,Y){let G=this.constructor,X=G.__attributeToPropertyMap.get(Q);if(X!==void 0&&this.__reflectingProperty!==X){let K=G.getPropertyOptions(X),B=typeof K.converter==="function"?{fromAttribute:K.converter}:K.converter?.fromAttribute!==void 0?K.converter:i4;this.__reflectingProperty=X;let J=B.fromAttribute(Y,K.type);this[X]=J??this.__defaultValues?.get(X)??J,this.__reflectingProperty=null}}requestUpdate(Q,Y,G,X=!1,K){if(Q!==void 0){if(_&&Q instanceof Event)b("","The requestUpdate() method was called with an Event as the property name. This is probably a mistake caused by binding this.requestUpdate as an event listener. Instead bind a function that will call it with no arguments: () => this.requestUpdate()");let B=this.constructor;if(X===!1)K=this[Q];if(G??=B.getPropertyOptions(Q),(G.hasChanged??w3)(K,Y)||G.useDefault&&G.reflect&&K===this.__defaultValues?.get(Q)&&!this.hasAttribute(B.__attributeNameForProperty(Q,G)))this._$changeProperty(Q,Y,G);else return}if(this.isUpdatePending===!1)this.__updatePromise=this.__enqueueUpdate()}_$changeProperty(Q,Y,{useDefault:G,reflect:X,wrapped:K},B){if(G&&!(this.__defaultValues??=new Map).has(Q)){if(this.__defaultValues.set(Q,B??Y??this[Q]),K!==!0||B!==void 0)return}if(!this._$changedProperties.has(Q)){if(!this.hasUpdated&&!G)Y=void 0;this._$changedProperties.set(Q,Y)}if(X===!0&&this.__reflectingProperty!==Q)(this.__reflectingProperties??=new Set).add(Q)}async __enqueueUpdate(){this.isUpdatePending=!0;try{await this.__updatePromise}catch(Y){Promise.reject(Y)}let Q=this.scheduleUpdate();if(Q!=null)await Q;return!this.isUpdatePending}scheduleUpdate(){let Q=this.performUpdate();if(_&&this.constructor.enabledWarnings.includes("async-perform-update")&&typeof Q?.then==="function")b("async-perform-update",`Element ${this.localName} returned a Promise from performUpdate(). This behavior is deprecated and will be removed in a future version of ReactiveElement.`);return Q}performUpdate(){if(!this.isUpdatePending)return;if(SQ?.({kind:"update"}),!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),_){let K=[...this.constructor.elementProperties.keys()].filter((B)=>this.hasOwnProperty(B)&&(B in M3(this)));if(K.length)throw Error(`The following properties on element ${this.localName} will not trigger updates as expected because they are set using class fields: ${K.join(", ")}. Native class fields and some compiled output will overwrite accessors used for detecting changes. See https://lit.dev/msg/class-field-shadowing for more information.`)}if(this.__instanceProperties){for(let[X,K]of this.__instanceProperties)this[X]=K;this.__instanceProperties=void 0}let G=this.constructor.elementProperties;if(G.size>0)for(let[X,K]of G){let{wrapped:B}=K,J=this[X];if(B===!0&&!this._$changedProperties.has(X)&&J!==void 0)this._$changeProperty(X,void 0,K,J)}}let Q=!1,Y=this._$changedProperties;try{if(Q=this.shouldUpdate(Y),Q)this.willUpdate(Y),this.__controllers?.forEach((G)=>G.hostUpdate?.()),this.update(Y);else this.__markUpdated()}catch(G){throw Q=!1,this.__markUpdated(),G}if(Q)this._$didUpdate(Y)}willUpdate(Q){}_$didUpdate(Q){if(this.__controllers?.forEach((Y)=>Y.hostUpdated?.()),!this.hasUpdated)this.hasUpdated=!0,this.firstUpdated(Q);if(this.updated(Q),_&&this.isUpdatePending&&this.constructor.enabledWarnings.includes("change-in-update"))b("change-in-update",`Element ${this.localName} scheduled an update (generally because a property was set) after an update completed, causing a new update to be scheduled. This is inefficient and should be avoided unless the next update can only be scheduled as a side effect of the previous update.`)}__markUpdated(){this._$changedProperties=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.__updatePromise}shouldUpdate(Q){return!0}update(Q){this.__reflectingProperties&&=this.__reflectingProperties.forEach((Y)=>this.__propertyToAttribute(Y,this[Y])),this.__markUpdated()}updated(Q){}firstUpdated(Q){}}w.elementStyles=[];w.shadowRootOptions={mode:"open"};w[a("elementProperties",w)]=new Map;w[a("finalized",w)]=new Map;_3?.({ReactiveElement:w});if(_){w.enabledWarnings=["change-in-update","async-perform-update"];let Q=function(Y){if(!Y.hasOwnProperty(a("enabledWarnings",Y)))Y.enabledWarnings=Y.enabledWarnings.slice()};w.enableWarning=function(Y){if(Q(this),!this.enabledWarnings.includes(Y))this.enabledWarnings.push(Y)},w.disableWarning=function(Y){Q(this);let G=this.enabledWarnings.indexOf(Y);if(G>=0)this.enabledWarnings.splice(G,1)}}(R.reactiveElementVersions??=[]).push("2.1.2");if(_&&R.reactiveElementVersions.length>1)queueMicrotask(()=>{b("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.")});var T=globalThis,V=(Q)=>{if(!T.emitLitDebugLogEvents)return;T.dispatchEvent(new CustomEvent("lit-debug",{detail:Q}))},CQ=0,j4;T.litIssuedWarnings??=new Set,j4=(Q,Y)=>{if(Y+=Q?` See https://lit.dev/msg/${Q} for more information.`:"",!T.litIssuedWarnings.has(Y)&&!T.litIssuedWarnings.has(Q))console.warn(Y),T.litIssuedWarnings.add(Y)},queueMicrotask(()=>{j4("dev-mode","Lit is in dev mode. Not recommended for production!")});var k=T.ShadyDOM?.inUse&&T.ShadyDOM?.noPatch===!0?T.ShadyDOM.wrap:(Q)=>Q,_4=T.trustedTypes,T3=_4?_4.createPolicy("lit-html",{createHTML:(Q)=>Q}):void 0,bQ=(Q)=>Q,C4=(Q,Y,G)=>bQ,kQ=(Q)=>{if(i!==C4)throw Error("Attempted to overwrite existing lit-html security policy. setSanitizeDOMValueFactory should be called at most once.");i=Q},xQ=()=>{i=C4},Q3=(Q,Y,G)=>{return i(Q,Y,G)},v3="$lit$",c=`lit$${Math.random().toFixed(9).slice(2)}$`,h3="?"+c,gQ=`<${h3}>`,d=document,$4=()=>d.createComment(""),A4=(Q)=>Q===null||typeof Q!="object"&&typeof Q!="function",Y3=Array.isArray,vQ=(Q)=>Y3(Q)||typeof Q?.[Symbol.iterator]==="function",s4=`[ 	
\f\r]`,hQ=`[^ 	
\f\r"'\`<>=]`,cQ=`[^\\s"'>=/]`,W4=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,S3=1,t4=2,yQ=3,C3=/-->/g,b3=/>/g,r=new RegExp(`>|${s4}(?:(${cQ}+)(${s4}*=${s4}*(?:${hQ}|("|')|))|$)`,"g"),uQ=0,k3=1,mQ=2,x3=3,a4=/'/g,e4=/"/g,c3=/^(?:script|style|textarea|title)$/i,fQ=1,w4=2,T4=3,G3=1,S4=2,oQ=3,rQ=4,pQ=5,X3=6,lQ=7,K3=(Q)=>(Y,...G)=>{if(Y.some((X)=>X===void 0))console.warn(`Some template strings are undefined.
This is probably caused by illegal octal escape sequences.`);if(G.some((X)=>X?._$litStatic$))j4("",`Static values 'literal' or 'unsafeStatic' cannot be used as values to non-static templates.
Please use the static 'html' tag function. See https://lit.dev/docs/templates/expressions/#static-expressions`);return{["_$litType$"]:Q,strings:Y,values:G}},q=K3(fQ),S=K3(w4),o8=K3(T4),n=Symbol.for("lit-noChange"),z=Symbol.for("lit-nothing"),g3=new WeakMap,l=d.createTreeWalker(d,129),i=C4;function y3(Q,Y){if(!Y3(Q)||!Q.hasOwnProperty("raw")){let G="invalid template strings array";throw G=`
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
`),Error(G)}return T3!==void 0?T3.createHTML(Y):Y}var dQ=(Q,Y)=>{let G=Q.length-1,X=[],K=Y===w4?"<svg>":Y===T4?"<math>":"",B,J=W4;for(let U=0;U<G;U++){let W=Q[U],j=-1,D,I=0,F;while(I<W.length){if(J.lastIndex=I,F=J.exec(W),F===null)break;if(I=J.lastIndex,J===W4){if(F[S3]==="!--")J=C3;else if(F[S3]!==void 0)J=b3;else if(F[t4]!==void 0){if(c3.test(F[t4]))B=new RegExp(`</${F[t4]}`,"g");J=r}else if(F[yQ]!==void 0)throw Error("Bindings in tag names are not supported. Please use static templates instead. See https://lit.dev/docs/templates/expressions/#static-expressions")}else if(J===r)if(F[uQ]===">")J=B??W4,j=-1;else if(F[k3]===void 0)j=-2;else j=J.lastIndex-F[mQ].length,D=F[k3],J=F[x3]===void 0?r:F[x3]==='"'?e4:a4;else if(J===e4||J===a4)J=r;else if(J===C3||J===b3)J=W4;else J=r,B=void 0}console.assert(j===-1||J===r||J===a4||J===e4,"unexpected parse state B");let P=J===r&&Q[U+1].startsWith("/>")?" ":"";K+=J===W4?W+gQ:j>=0?(X.push(D),W.slice(0,j)+v3+W.slice(j))+c+P:W+c+(j===-2?U:P)}let H=K+(Q[G]||"<?>")+(Y===w4?"</svg>":Y===T4?"</math>":"");return[y3(Q,H),X]};class D4{constructor({strings:Q,["_$litType$"]:Y},G){this.parts=[];let X,K=0,B=0,J=Q.length-1,H=this.parts,[U,W]=dQ(Q,Y);if(this.el=D4.createElement(U,G),l.currentNode=this.el.content,Y===w4||Y===T4){let j=this.el.content.firstChild;j.replaceWith(...j.childNodes)}while((X=l.nextNode())!==null&&H.length<J){if(X.nodeType===1){{let j=X.localName;if(/^(?:textarea|template)$/i.test(j)&&X.innerHTML.includes(c)){let D=`Expressions are not supported inside \`${j}\` elements. See https://lit.dev/msg/expression-in-${j} for more information.`;if(j==="template")throw Error(D);else j4("",D)}}if(X.hasAttributes()){for(let j of X.getAttributeNames())if(j.endsWith(v3)){let D=W[B++],F=X.getAttribute(j).split(c),P=/([.?@])?(.*)/.exec(D);H.push({type:G3,index:K,name:P[2],strings:F,ctor:P[1]==="."?m3:P[1]==="?"?f3:P[1]==="@"?o3:F4}),X.removeAttribute(j)}else if(j.startsWith(c))H.push({type:X3,index:K}),X.removeAttribute(j)}if(c3.test(X.tagName)){let j=X.textContent.split(c),D=j.length-1;if(D>0){X.textContent=_4?_4.emptyScript:"";for(let I=0;I<D;I++)X.append(j[I],$4()),l.nextNode(),H.push({type:S4,index:++K});X.append(j[D],$4())}}}else if(X.nodeType===8)if(X.data===h3)H.push({type:S4,index:K});else{let D=-1;while((D=X.data.indexOf(c,D+1))!==-1)H.push({type:lQ,index:K}),D+=c.length-1}K++}if(W.length!==B)throw Error('Detected duplicate attribute bindings. This occurs if your template has duplicate attributes on an element tag. For example "<input ?disabled=${true} ?disabled=${false}>" contains a duplicate "disabled" attribute. The error was detected in the following template: \n`'+Q.join("${...}")+"`");V&&V({kind:"template prep",template:this,clonableTemplate:this.el,parts:this.parts,strings:Q})}static createElement(Q,Y){let G=d.createElement("template");return G.innerHTML=Q,G}}function e(Q,Y,G=Q,X){if(Y===n)return Y;let K=X!==void 0?G.__directives?.[X]:G.__directive,B=A4(Y)?void 0:Y._$litDirective$;if(K?.constructor!==B){if(K?._$notifyDirectiveConnectionChanged?.(!1),B===void 0)K=void 0;else K=new B(Q),K._$initialize(Q,G,X);if(X!==void 0)(G.__directives??=[])[X]=K;else G.__directive=K}if(K!==void 0)Y=e(Q,K._$resolve(Q,Y.values),K,X);return Y}class u3{constructor(Q,Y){this._$parts=[],this._$disconnectableChildren=void 0,this._$template=Q,this._$parent=Y}get parentNode(){return this._$parent.parentNode}get _$isConnected(){return this._$parent._$isConnected}_clone(Q){let{el:{content:Y},parts:G}=this._$template,X=(Q?.creationScope??d).importNode(Y,!0);l.currentNode=X;let K=l.nextNode(),B=0,J=0,H=G[0];while(H!==void 0){if(B===H.index){let U;if(H.type===S4)U=new L4(K,K.nextSibling,this,Q);else if(H.type===G3)U=new H.ctor(K,H.name,H.strings,this,Q);else if(H.type===X3)U=new r3(K,this,Q);this._$parts.push(U),H=G[++J]}if(B!==H?.index)K=l.nextNode(),B++}return l.currentNode=d,X}_update(Q){let Y=0;for(let G of this._$parts){if(G!==void 0)if(V&&V({kind:"set part",part:G,value:Q[Y],valueIndex:Y,values:Q,templateInstance:this}),G.strings!==void 0)G._$setValue(Q,G,Y),Y+=G.strings.length-2;else G._$setValue(Q[Y]);Y++}}}class L4{get _$isConnected(){return this._$parent?._$isConnected??this.__isConnected}constructor(Q,Y,G,X){this.type=S4,this._$committedValue=z,this._$disconnectableChildren=void 0,this._$startNode=Q,this._$endNode=Y,this._$parent=G,this.options=X,this.__isConnected=X?.isConnected??!0,this._textSanitizer=void 0}get parentNode(){let Q=k(this._$startNode).parentNode,Y=this._$parent;if(Y!==void 0&&Q?.nodeType===11)Q=Y.parentNode;return Q}get startNode(){return this._$startNode}get endNode(){return this._$endNode}_$setValue(Q,Y=this){if(this.parentNode===null)throw Error("This `ChildPart` has no `parentNode` and therefore cannot accept a value. This likely means the element containing the part was manipulated in an unsupported way outside of Lit's control such that the part's marker nodes were ejected from DOM. For example, setting the element's `innerHTML` or `textContent` can do this.");if(Q=e(this,Q,Y),A4(Q)){if(Q===z||Q==null||Q===""){if(this._$committedValue!==z)V&&V({kind:"commit nothing to child",start:this._$startNode,end:this._$endNode,parent:this._$parent,options:this.options}),this._$clear();this._$committedValue=z}else if(Q!==this._$committedValue&&Q!==n)this._commitText(Q)}else if(Q._$litType$!==void 0)this._commitTemplateResult(Q);else if(Q.nodeType!==void 0){if(this.options?.host===Q){this._commitText("[probable mistake: rendered a template's host in itself (commonly caused by writing ${this} in a template]"),console.warn("Attempted to render the template host",Q,"inside itself. This is almost always a mistake, and in dev mode ","we render some warning text. In production however, we'll ","render it, which will usually result in an error, and sometimes ","in the element disappearing from the DOM.");return}this._commitNode(Q)}else if(vQ(Q))this._commitIterable(Q);else this._commitText(Q)}_insert(Q){return k(k(this._$startNode).parentNode).insertBefore(Q,this._$endNode)}_commitNode(Q){if(this._$committedValue!==Q){if(this._$clear(),i!==C4){let Y=this._$startNode.parentNode?.nodeName;if(Y==="STYLE"||Y==="SCRIPT"){let G="Forbidden";if(Y==="STYLE")G="Lit does not support binding inside style nodes. This is a security risk, as style injection attacks can exfiltrate data and spoof UIs. Consider instead using css`...` literals to compose styles, and do dynamic styling with css custom properties, ::parts, <slot>s, and by mutating the DOM rather than stylesheets.";else G="Lit does not support binding inside script nodes. This is a security risk, as it could allow arbitrary code execution.";throw Error(G)}}V&&V({kind:"commit node",start:this._$startNode,parent:this._$parent,value:Q,options:this.options}),this._$committedValue=this._insert(Q)}}_commitText(Q){if(this._$committedValue!==z&&A4(this._$committedValue)){let Y=k(this._$startNode).nextSibling;if(this._textSanitizer===void 0)this._textSanitizer=Q3(Y,"data","property");Q=this._textSanitizer(Q),V&&V({kind:"commit text",node:Y,value:Q,options:this.options}),Y.data=Q}else{let Y=d.createTextNode("");if(this._commitNode(Y),this._textSanitizer===void 0)this._textSanitizer=Q3(Y,"data","property");Q=this._textSanitizer(Q),V&&V({kind:"commit text",node:Y,value:Q,options:this.options}),Y.data=Q}this._$committedValue=Q}_commitTemplateResult(Q){let{values:Y,["_$litType$"]:G}=Q,X=typeof G==="number"?this._$getTemplate(Q):(G.el===void 0&&(G.el=D4.createElement(y3(G.h,G.h[0]),this.options)),G);if(this._$committedValue?._$template===X)V&&V({kind:"template updating",template:X,instance:this._$committedValue,parts:this._$committedValue._$parts,options:this.options,values:Y}),this._$committedValue._update(Y);else{let K=new u3(X,this),B=K._clone(this.options);V&&V({kind:"template instantiated",template:X,instance:K,parts:K._$parts,options:this.options,fragment:B,values:Y}),K._update(Y),V&&V({kind:"template instantiated and updated",template:X,instance:K,parts:K._$parts,options:this.options,fragment:B,values:Y}),this._commitNode(B),this._$committedValue=K}}_$getTemplate(Q){let Y=g3.get(Q.strings);if(Y===void 0)g3.set(Q.strings,Y=new D4(Q));return Y}_commitIterable(Q){if(!Y3(this._$committedValue))this._$committedValue=[],this._$clear();let Y=this._$committedValue,G=0,X;for(let K of Q){if(G===Y.length)Y.push(X=new L4(this._insert($4()),this._insert($4()),this,this.options));else X=Y[G];X._$setValue(K),G++}if(G<Y.length)this._$clear(X&&k(X._$endNode).nextSibling,G),Y.length=G}_$clear(Q=k(this._$startNode).nextSibling,Y){this._$notifyConnectionChanged?.(!1,!0,Y);while(Q!==this._$endNode){let G=k(Q).nextSibling;k(Q).remove(),Q=G}}setConnected(Q){if(this._$parent===void 0)this.__isConnected=Q,this._$notifyConnectionChanged?.(Q);else throw Error("part.setConnected() may only be called on a RootPart returned from render().")}}class F4{get tagName(){return this.element.tagName}get _$isConnected(){return this._$parent._$isConnected}constructor(Q,Y,G,X,K){if(this.type=G3,this._$committedValue=z,this._$disconnectableChildren=void 0,this.element=Q,this.name=Y,this._$parent=X,this.options=K,G.length>2||G[0]!==""||G[1]!=="")this._$committedValue=Array(G.length-1).fill(new String),this.strings=G;else this._$committedValue=z;this._sanitizer=void 0}_$setValue(Q,Y=this,G,X){let K=this.strings,B=!1;if(K===void 0){if(Q=e(this,Q,Y,0),B=!A4(Q)||Q!==this._$committedValue&&Q!==n,B)this._$committedValue=Q}else{let J=Q;Q=K[0];let H,U;for(H=0;H<K.length-1;H++){if(U=e(this,J[G+H],Y,H),U===n)U=this._$committedValue[H];if(B||=!A4(U)||U!==this._$committedValue[H],U===z)Q=z;else if(Q!==z)Q+=(U??"")+K[H+1];this._$committedValue[H]=U}}if(B&&!X)this._commitValue(Q)}_commitValue(Q){if(Q===z)k(this.element).removeAttribute(this.name);else{if(this._sanitizer===void 0)this._sanitizer=i(this.element,this.name,"attribute");Q=this._sanitizer(Q??""),V&&V({kind:"commit attribute",element:this.element,name:this.name,value:Q,options:this.options}),k(this.element).setAttribute(this.name,Q??"")}}}class m3 extends F4{constructor(){super(...arguments);this.type=oQ}_commitValue(Q){if(this._sanitizer===void 0)this._sanitizer=i(this.element,this.name,"property");Q=this._sanitizer(Q),V&&V({kind:"commit property",element:this.element,name:this.name,value:Q,options:this.options}),this.element[this.name]=Q===z?void 0:Q}}class f3 extends F4{constructor(){super(...arguments);this.type=rQ}_commitValue(Q){V&&V({kind:"commit boolean attribute",element:this.element,name:this.name,value:!!(Q&&Q!==z),options:this.options}),k(this.element).toggleAttribute(this.name,!!Q&&Q!==z)}}class o3 extends F4{constructor(Q,Y,G,X,K){super(Q,Y,G,X,K);if(this.type=pQ,this.strings!==void 0)throw Error(`A \`<${Q.localName}>\` has a \`@${Y}=...\` listener with invalid content. Event listeners in templates must have exactly one expression and no surrounding text.`)}_$setValue(Q,Y=this){if(Q=e(this,Q,Y,0)??z,Q===n)return;let G=this._$committedValue,X=Q===z&&G!==z||Q.capture!==G.capture||Q.once!==G.once||Q.passive!==G.passive,K=Q!==z&&(G===z||X);if(V&&V({kind:"commit event listener",element:this.element,name:this.name,value:Q,options:this.options,removeListener:X,addListener:K,oldListener:G}),X)this.element.removeEventListener(this.name,this,G);if(K)this.element.addEventListener(this.name,this,Q);this._$committedValue=Q}handleEvent(Q){if(typeof this._$committedValue==="function")this._$committedValue.call(this.options?.host??this.element,Q);else this._$committedValue.handleEvent(Q)}}class r3{constructor(Q,Y,G){this.element=Q,this.type=X3,this._$disconnectableChildren=void 0,this._$parent=Y,this.options=G}get _$isConnected(){return this._$parent._$isConnected}_$setValue(Q){V&&V({kind:"commit to element binding",element:this.element,value:Q,options:this.options}),e(this,Q)}}var nQ=T.litHtmlPolyfillSupportDevMode;nQ?.(D4,L4);(T.litHtmlVersions??=[]).push("3.3.3");if(T.litHtmlVersions.length>1)queueMicrotask(()=>{j4("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.")});var U4=(Q,Y,G)=>{if(Y==null)throw TypeError(`The container to render into may not be ${Y}`);let X=CQ++,K=G?.renderBefore??Y,B=K._$litPart$;if(V&&V({kind:"begin render",id:X,value:Q,container:Y,options:G,part:B}),B===void 0){let J=G?.renderBefore??null;K._$litPart$=B=new L4(Y.insertBefore($4(),J),J,void 0,G??{})}return B._$setValue(Q),V&&V({kind:"end render",id:X,value:Q,container:Y,options:G,part:B}),B};U4.setSanitizer=kQ,U4.createSanitizer=Q3,U4._testOnlyClearSanitizerFactoryDoNotCallOrElse=xQ;var iQ=(Q,Y)=>Q,q3=!0,y=globalThis,p3;if(q3)y.litIssuedWarnings??=new Set,p3=(Q,Y)=>{if(Y+=` See https://lit.dev/msg/${Q} for more information.`,!y.litIssuedWarnings.has(Y)&&!y.litIssuedWarnings.has(Q))console.warn(Y),y.litIssuedWarnings.add(Y)};class $ extends w{constructor(){super(...arguments);this.renderOptions={host:this},this.__childPart=void 0}createRenderRoot(){let Q=super.createRenderRoot();return this.renderOptions.renderBefore??=Q.firstChild,Q}update(Q){let Y=this.render();if(!this.hasUpdated)this.renderOptions.isConnected=this.isConnected;super.update(Q),this.__childPart=U4(Y,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.__childPart?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.__childPart?.setConnected(!1)}render(){return n}}$._$litElement$=!0;$[iQ("finalized",$)]=!0;y.litElementHydrateSupport?.({LitElement:$});var sQ=q3?y.litElementPolyfillSupportDevMode:y.litElementPolyfillSupport;sQ?.({LitElement:$});(y.litElementVersions??=[]).push("4.2.2");if(q3&&y.litElementVersions.length>1)queueMicrotask(()=>{p3("multiple-versions","Multiple versions of Lit loaded. Loading multiple versions is not recommended.")});var n3=null;function B3(Q){n3=Q}async function tQ(Q,Y){let G=(await Q.text()).trim();if(G){try{let X=JSON.parse(G);if(typeof X?.error==="string"&&X.error)return X.error}catch{}return G}return`${Y}: ${Q.status}`}async function I4(Q,Y){if(Q.ok)return;if(Q.status===401)n3?.();throw Error(await tQ(Q,Y))}async function v(Q){let Y=await fetch(Q,{credentials:"same-origin"});return await I4(Y,Q),await Y.json()}async function b4(Q,Y){let G=await fetch(Q,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(Y)});await I4(G,Q)}async function C(Q,Y){let G=await fetch(Q,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(Y)});return await I4(G,Q),await G.json()}async function l3(Q,Y){let G=await fetch(Q,{method:"PUT",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(Y)});return await I4(G,Q),await G.json()}function Q4(Q){if(!Q||!Q.op)return!1;return Q.stage!==""&&Q.stage!=="done"&&Q.stage!=="aborted"&&Q.stage!=="error"}async function d3(Q,Y){let G=await fetch(Q,{method:"DELETE",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(Y)});return await I4(G,Q),await G.json()}var A={authStatus:()=>v("/api/auth/status"),setup:(Q)=>C("/api/auth/setup",{password:Q}),login:(Q)=>b4("/api/auth/login",{password:Q}),logout:()=>b4("/api/auth/logout",{}),recover:(Q,Y)=>C("/api/auth/recover",{recovery_code:Q,password:Y}),changePassword:(Q,Y)=>b4("/api/auth/change-password",{current_password:Q,new_password:Y}),regenerateRecovery:()=>C("/api/auth/recovery",{}),fleet:()=>v("/api/fleet"),system:()=>v("/api/system"),history:()=>v("/api/history"),events:(Q={})=>{let Y=new URLSearchParams;if(Q.since_ms)Y.set("since_ms",String(Q.since_ms));if(Q.kind)Y.set("kind",Q.kind);if(Q.severity)Y.set("severity",Q.severity);if(Q.inverter_uid)Y.set("inverter_uid",Q.inverter_uid);if(Q.limit)Y.set("limit",String(Q.limit));let G=Y.toString();return v("/api/events"+(G?`?${G}`:""))},getSettings:async()=>{let Q=await v("/api/settings");if(Q.error)return{error:Q.error};return{settings:{ecu_id:Q.ecu_id,mac:Q.mac,pan_override:Q.pan_override,zigbee_type:Q.zigbee_type,channel:Q.channel,inverter_names:Q.inverter_names??{}}}},saveSettings:(Q)=>l3("/api/settings",Q),verifyPassword:async(Q)=>{let Y=await fetch("/api/auth/verify",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:Q})});if(Y.status===200)return!0;if(Y.status===401)return!1;let G=await Y.text();throw Error(G.trim()||`/api/auth/verify: ${Y.status}`)},setPower:(Q)=>C("/api/power",Q),setInverterPhase:(Q,Y)=>b4("/api/inverters/phase",{uid:Q,leg:Y}),profiles:()=>v("/api/profiles"),overlays:()=>v("/api/overlays"),selectBase:(Q)=>C("/api/profiles/base",{id:Q}),saveOverlay:(Q)=>l3("/api/profiles/overlay",Q),deleteOverlay:(Q,Y)=>d3("/api/profiles/overlay",{id:Q,uids:Y}),pairingScan:(Q={})=>C("/api/pairing/scan",Q),pairingAdd:(Q)=>C("/api/pairing/add",{serial:Q}),pairingReplace:(Q,Y)=>C("/api/pairing/replace",{old_uid:Q,new_serial:Y}),pairingRekey:(Q,Y=0)=>C("/api/pairing/rekey",{new_pan:Q,channel:Y}),pairingChangeChannel:(Q)=>C("/api/pairing/change-channel",{channel:Q}),pairingRemove:(Q,Y)=>C("/api/inverters/remove",{serial:Q,force:Y}),pairingAbort:()=>C("/api/pairing/abort",{}),pairingStatus:()=>v("/api/pairing/status"),sshKeys:()=>v("/api/access/ssh-keys"),addSshKey:(Q,Y)=>C("/api/access/ssh-keys",{pubkey:Q,comment:Y}),removeSshKey:(Q)=>d3("/api/access/ssh-keys",{fingerprint:Q})};function i3(Q,Y){let G=new EventSource("/api/stream");return G.addEventListener("fleet",(X)=>{try{Q(JSON.parse(X.data))}catch{}}),G.onerror=()=>Y?.(),()=>G.close()}class s3 extends ${static properties={configured:{type:Boolean},error:{state:!0},busy:{state:!0},recoverMode:{state:!0},savedCode:{state:!0},copied:{state:!0}};constructor(){super();this.configured=!0,this.error="",this.busy=!1,this.recoverMode=!1,this.savedCode="",this.copied=!1}static styles=L`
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
  `;firstUpdated(){this.focusFirst()}updated(Q){if(Q.has("recoverMode")||Q.has("savedCode"))this.focusFirst()}focusFirst(){this.renderRoot.querySelector("input")?.focus()}val(Q){return this.renderRoot.querySelector(`#${Q}`)?.value??""}async submit(Q){if(Q.preventDefault(),this.busy)return;this.error="";let Y=!this.configured,G=this.configured&&this.recoverMode;if(Y||G){if(this.val("pw")!==this.val("pw2")){this.error="Passwords do not match.";return}}this.busy=!0;try{if(Y){let X=await A.setup(this.val("pw"));this.savedCode=X.recovery_code}else if(G){let X=await A.recover(this.val("code"),this.val("pw"));this.savedCode=X.recovery_code}else await A.login(this.val("pw")),this.done()}catch(X){this.error=X.message||"failed"}finally{this.busy=!1}}done(){this.dispatchEvent(new CustomEvent("authed",{bubbles:!0,composed:!0}))}async copyCode(){try{await navigator.clipboard?.writeText(this.savedCode),this.copied=!0}catch{}}render(){if(this.savedCode)return this.renderSaved();let Q=!this.configured,Y=this.configured&&this.recoverMode,G=Y?"Reset password":"ECU Console",X=Q?"First run — choose an operator password (min 8 characters).":Y?"Enter your recovery code and a new password.":"Enter the operator password.";return q`
      <form class="box" @submit=${this.submit}>
        <h1>${Y?G:q`<span class="brand">ECU</span> Console`}</h1>
        <p>${X}</p>

        ${Y?q`
              <label for="code">Recovery code</label>
              <input id="code" type="text" autocomplete="off" spellcheck="false"
                placeholder="XXXX-XXXX-XXXX-XXXX" ?disabled=${this.busy} />
            `:z}

        <label for="pw">${Y||Q?"New password":"Password"}</label>
        <input id="pw" type="password"
          autocomplete=${Q||Y?"new-password":"current-password"}
          ?disabled=${this.busy} />

        ${Q||Y?q`
              <label for="pw2">Confirm password</label>
              <input id="pw2" type="password" autocomplete="new-password" ?disabled=${this.busy} />
            `:z}

        <button class="primary" type="submit" ?disabled=${this.busy}>
          ${this.busy?"…":Q?"Set password":Y?"Reset password":"Sign in"}
        </button>
        <div class="err">${this.error}</div>

        ${this.configured?q`<button class="link" type="button" @click=${this.toggleRecover}>
              ${Y?"Back to sign in":"Forgot password?"}
            </button>`:z}
      </form>
    `}toggleRecover=()=>{this.recoverMode=!this.recoverMode,this.error=""};renderSaved(){return q`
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
    `}}customElements.define("login-view",s3);function Z(Q){if(!Number.isFinite(Q))return"";return String(Number(Q.toFixed(3)))}function M(Q){if(!Number.isFinite(Q))return"—";if(Math.abs(Q)>=1000)return`${(Q/1000).toFixed(2)} kW`;return`${Math.round(Q)} W`}function V4(Q){if(!Number.isFinite(Q))return"—";let Y=Math.abs(Q);if(Y>=1e6)return`${(Q/1e6).toFixed(2)} MWh`;if(Y>=1000)return`${(Q/1000).toFixed(2)} kWh`;return`${Math.round(Q)} Wh`}function Y4(Q){return Number.isFinite(Q)?`${Q.toFixed(0)}%`:"—"}function N4(Q){return Q>0?`${Q.toFixed(1)} V`:"—"}function k4(Q){return Q>0?`${Q.toFixed(2)} Hz`:"—"}function x4(Q){return Q!==void 0&&Number.isFinite(Q)?`${Q.toFixed(1)} °C`:"—"}function t3(Q){return Number.isFinite(Q)?`${Q.toFixed(2)} A`:"—"}function g4(Q){if(!(Q>0))return"idle";if(Q<40)return"low";if(Q<85)return"mid";return"high"}function a3(Q){if(!Number.isFinite(Q)||Q<0)return"—";if(Q<60)return`${Math.round(Q)}s ago`;if(Q<3600)return`${Math.round(Q/60)}m ago`;return`${Math.round(Q/3600)}h ago`}function J3(Q){return Q.replace(/_/g," ").replace(/\b\w/g,(Y)=>Y.toUpperCase())}function v4(Q){if(!Q)return[];return Object.keys(Q).filter((Y)=>Q[Y]).map(J3)}function G4(Q){if(!Q)return"—";return new Date(Q).toLocaleString(void 0,{hour12:!1})}function e3(Q){let Y=(Q||"").toLowerCase();if(Y==="error"||Y==="critical"||Y==="crit"||Y==="fault")return"err";if(Y==="warn"||Y==="warning")return"warn";return"info"}function h(Q){return Q.nameplate_w||0}function X4(Q){return Math.round(h(Q)*20/500)}function K4(Q){let Y=Q.protection?.DA;if(Y==null)return;return Math.round(Y/500*h(Q))}class Q9 extends ${static properties={power:{type:Number},cap:{type:Number}};constructor(){super();this.power=0,this.cap=0}static styles=L`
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
  `;pct(){if(!(this.cap>0))return 0;return Math.max(0,Math.min(100,this.power/this.cap*100))}render(){let Q=this.pct(),Y=g4(Q),G=90,X=Math.PI*90,K=X*(1-Q/100);return q`
      <div class="wrap">
        <svg viewBox="0 0 200 120" role="img" aria-label="fleet output gauge">
          <path
            class="track"
            d="M10 110 A 90 90 0 0 1 190 110"
            fill="none"
            stroke-width="14"
          />
          <path
            class="arc ${Y}"
            d="M10 110 A 90 90 0 0 1 190 110"
            fill="none"
            stroke-width="14"
            stroke-dasharray="${X}"
            stroke-dashoffset="${K}"
          />
        </svg>
        <div class="center">
          <div class="big">${M(this.power)}</div>
          <div class="sub">${Y4(Q)} of ${M(this.cap)}</div>
        </div>
      </div>
    `}}customElements.define("fleet-gauge",Q9);class Y9 extends ${static properties={label:{type:String},value:{type:String},sub:{type:String}};constructor(){super();this.label="",this.value="",this.sub=""}static styles=L`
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
  `;render(){return q`
      <div class="label">${this.label}</div>
      <div class="value">${this.value}</div>
      ${this.sub?q`<div class="sub">${this.sub}</div>`:""}
    `}}customElements.define("stat-card",Y9);class G9 extends ${static properties={inverter:{attribute:!1},pendingCap:{state:!0},busy:{state:!0},error:{state:!0}};dragging=!1;constructor(){super();this.pendingCap=null,this.busy=!1,this.error=""}static styles=L`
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
  `;capFromEvent(Q){let Y=this.renderRoot.querySelector(".bar"),G=h(this.inverter);if(!Y)return this.pendingCap??G;let X=Y.getBoundingClientRect(),K=Math.max(0,Math.min(1,(Q.clientX-X.left)/X.width));return Math.min(G,Math.max(X4(this.inverter),Math.round(K*G)))}onDown=(Q)=>{if(!this.inverter?.online||this.busy)return;Q.preventDefault(),this.dragging=!0;try{Q.currentTarget.setPointerCapture?.(Q.pointerId)}catch{}this.pendingCap=this.capFromEvent(Q)};onMove=(Q)=>{if(this.dragging)this.pendingCap=this.capFromEvent(Q)};onUp=(Q)=>{if(!this.dragging)return;this.dragging=!1;try{Q.currentTarget.releasePointerCapture?.(Q.pointerId)}catch{}this.commitCap()};async commitCap(){let Q=this.pendingCap;if(Q==null)return;this.busy=!0,this.error="";try{let G=(await A.setPower({uid:this.inverter.uid,watts:Q})).results?.[0];if(G&&!G.ok)this.error=G.error||"failed";else if(G)this.pendingCap=G.applied_watts}catch(Y){this.error=Y.message||"failed"}finally{this.busy=!1}}render(){let Q=this.inverter;if(!Q)return z;let Y=g4(Q.load_pct),G=Math.max(0,Math.min(100,Q.load_pct)),X=h(Q);if(X<=0)return q`<div class="bar"><div class="fill ${Y}" style="width:${G}%"></div></div>`;let K=this.pendingCap??K4(Q)??X,B=Math.max(0,Math.min(100,K/X*100));return q`
      <div class="row">
        <div
          class="barwrap ${Q.online?"":"off"}"
          @pointerdown=${this.onDown}
          @pointermove=${this.onMove}
          @pointerup=${this.onUp}
          title="drag to set the output cap"
        >
          <div class="bar"><div class="fill ${Y}" style="width:${G}%"></div></div>
          <div class="capline" style="left:${B}%"></div>
          <div class="caret" style="left:${B}%"></div>
        </div>
        <span class="capval" title="output cap">▼ ${M(K)}</span>
      </div>
      ${this.error?q`<div class="caperr">⚠ ${this.error}</div>`:z}
    `}}customElements.define("cap-bar",G9);class X9 extends ${static properties={inverter:{attribute:!1},name:{type:String},profile:{type:String},legError:{state:!0},legBusy:{state:!0}};constructor(){super();this.name="",this.profile="",this.legError="",this.legBusy=!1}async setLeg(Q){let Y=this.inverter;if(!Y||Y.phase===Q||this.legBusy)return;this.legBusy=!0,this.legError="";try{await A.setInverterPhase(Y.uid,Q),Y.phase=Q,this.dispatchEvent(new CustomEvent("inverter-updated",{bubbles:!0,composed:!0}))}catch(G){this.legError=G instanceof Error?G.message:String(G)}finally{this.legBusy=!1}}static styles=L`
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
    .metrics { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 8px; font-size: 13px; }
    .metric .k { color: var(--muted); font-size: 11px; }
    .metric .v { color: var(--text); font-weight: 600; white-space: nowrap; }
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
  `;render(){let Q=this.inverter;if(!Q)return z;let Y=v4(Q.faults);return q`
      <div class="head">
        <div>
          <div class="model">${this.name||Q.model||"unknown"}</div>
          <div class="uid">${this.name?`${Q.model} · ${Q.uid}`:Q.uid}</div>
          ${this.profile?q`<div class="profile" title="Local Site profile active">⚙ ${this.profile}</div>`:z}
        </div>
        <div class="state">
          <span class="dot ${Q.online?"on":"off"}"></span>
          ${Q.online?"online":"offline"} · ${a3(Q.age_s)}
        </div>
      </div>

      <div class="power">
        <span class="pw">${M(Q.active_power_w)}</span>
        <span class="cap">/ ${M(Q.nameplate_w)} · ${Y4(Q.load_pct)}</span>
      </div>
      <cap-bar .inverter=${Q}></cap-bar>

      <div class="metrics">
        ${Q.temperature_c!==void 0?q`<div class="metric"><div class="k">Temp</div><div class="v">${x4(Q.temperature_c)}</div></div>`:z}
        <div class="metric"><div class="k">Grid</div><div class="v">${N4(Q.grid_v)}</div></div>
        <div class="metric"><div class="k">Freq</div><div class="v">${k4(Q.freq_hz)}</div></div>
        <div class="metric"><div class="k">RSSI / LQI</div><div class="v">${Q.rssi} / ${Q.lqi}</div></div>
      </div>

      ${Q.panels?.length?q`<div class="panels">
            ${Q.panels.map((G)=>q`<div class="panel">
                <div class="pi">DC ${G.index+1}</div>
                <div class="pw">${M(G.w)}</div>
                <div>${N4(G.dc_v)} · ${t3(G.dc_a)}</div>
              </div>`)}
          </div>`:z}

      ${Y.length?q`<div class="chips">
            ${Y.map((G)=>q`<span class="chip">${G}</span>`)}
          </div>`:z}

      <div class="leg">
        <span class="k">Grid leg</span>
        ${Q.three_phase?q`<span class="three">3-phase · L1·L2·L3</span>`:q`<span class="legbtns">
              ${[1,2,3].map((G)=>q`<button
                  class="legbtn ${Q.phase===G?"sel":""}"
                  ?disabled=${this.legBusy}
                  @click=${()=>this.setLeg(G)}
                >
                  L${G}
                </button>`)}
            </span>`}
      </div>
      ${this.legError?q`<div class="leg-err">${this.legError}</div>`:z}
    `}}customElements.define("inverter-card",X9);class K9 extends ${static properties={system:{attribute:!1}};constructor(){super();this.system=null}static styles=L`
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
  `;idRow(Q,Y){return Y?q`<div class="k">${Q}</div><div class="v">${Y}</div>`:z}clients(){let Q=new Map;for(let Y of this.system?.peers??[]){let G=Q.get(Y.backend)??{backend:Y.backend,version:Y.version,controller:!1,conns:0};if(G.conns++,G.controller=G.controller||Y.controller,Y.version)G.version=Y.version;Q.set(Y.backend,G)}return[...Q.values()].sort((Y,G)=>Y.backend.localeCompare(G.backend))}render(){let Q=this.system,Y=Q?.ecu,G=this.clients(),X=!!(Y&&(Y.ecu_id||Y.hostname));return q`
      ${X?q`<div class="id">
            ${this.idRow("ECU ID",Y.ecu_id)}
            ${this.idRow("Host",Y.hostname)}
          </div>`:z}

      <div class="peers">
        <div class="peer">
          <span class="dot ${Q?.invdriver_connected?"on":"off"}"></span>
          <span class="name">inv-driver</span>
          <span class="role hub">hub</span>
          ${!Q?.invdriver_connected?q`<span class="role">offline</span>`:z}
        </div>
        ${G.map((K)=>q`<div class="peer">
            <span class="dot on"></span>
            <span class="name" title=${K.backend}>${eQ(K.backend)}</span>
            ${K.controller?q`<span class="role ctl">ctrl</span>`:z}
            ${K.conns>1?q`<span class="role">${K.conns} conns</span>`:z}
            <span class="ver">${K.version||""}</span>
          </div>`)}
      </div>

      ${Q?.status_error?q`<div class="warn">⚠ ${Q.status_error}</div>`:z}
    `}}customElements.define("ecu-clients-card",K9);var aQ={"apsystems-stock-zb":"ecu-zb"};function eQ(Q){if(!Q)return"(unnamed)";return aQ[Q]??Q}function Q8(Q,Y,G){if(Q.length<2)return{line:"",area:"",max:0};let X=Q[0].t,K=Math.max(1,Q[Q.length-1].t-X),B=Math.max(1,...Q.map((D)=>D.w)),J=(D)=>[(D.t-X)/K*Y,G-D.w/B*G],H="";for(let D=0;D<Q.length;D++){let[I,F]=J(Q[D]);H+=`${D===0?"M":"L"}${I.toFixed(1)} ${F.toFixed(1)} `}let[U]=J(Q[0]),[W]=J(Q[Q.length-1]),j=`${H}L${W.toFixed(1)} ${G} L${U.toFixed(1)} ${G} Z`;return{line:H.trim(),area:j,max:B}}var h4=600,O4=160;class q9 extends ${static properties={points:{attribute:!1},hoverIdx:{state:!0}};constructor(){super();this.points=[],this.hoverIdx=-1}static styles=L`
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
  `;onMove=(Q)=>{let Y=this.points.length;if(Y<2)return;let X=Q.currentTarget.clientWidth||1,K=Math.min(1,Math.max(0,Q.offsetX/X));this.hoverIdx=Math.round(K*(Y-1))};onLeave=()=>{this.hoverIdx=-1};render(){let Q=this.points??[];if(Q.length<2)return q`<div class="empty">Collecting power history…</div>`;let{line:Y,area:G,max:X}=Q8(Q,h4,O4),K=Q[Q.length-1].w,B=this.hoverIdx,J=B>=0&&B<Q.length,H=Q[0].t,U=Math.max(1,Q[Q.length-1].t-H),W=J?(Q[B].t-H)/U*h4:0,j=J?O4-Q[B].w/X*O4:0;return q`
      <div class="wrap">
        <svg
          viewBox="0 0 ${h4} ${O4}"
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
          ${S`<path class="area" d=${G} />`}
          ${S`<path class="line" d=${Y} />`}
          ${J?S`<line class="cross" x1=${W} y1="0" x2=${W} y2=${O4} /><circle class="cursor" cx=${W} cy=${j} r="3.5" />`:z}
        </svg>
        ${J?q`<div class="tip" style="left:${W/h4*100}%; top:${j}px">
              <span class="w">${M(Q[B].w)}</span>
              <span class="t">· ${G4(Q[B].t)}</span>
            </div>`:z}
      </div>
      <div class="labels">
        <span>now <span class="cur">${M(K)}</span></span>
        <span>peak ${M(X)}</span>
      </div>
    `}}customElements.define("power-chart",q9);class B9 extends ${static properties={fleet:{attribute:!1},system:{attribute:!1},names:{attribute:!1},profiles:{attribute:!1},history:{state:!0},arrayPendingCap:{state:!0},arrayBusy:{state:!0},arrayError:{state:!0}};timer=null;constructor(){super();this.fleet=null,this.system=null,this.names={},this.profiles={},this.history=[],this.arrayPendingCap=null,this.arrayBusy=!1,this.arrayError=""}setArrayCap=async(Q)=>{let Y=Math.round(Number(Q.target.value));if(!Number.isFinite(Y)||Y<=0)return;this.arrayPendingCap=Y,this.arrayBusy=!0,this.arrayError="";try{let G=await A.setPower({array:!0,watts:Y}),X=(G.results??[]).filter((K)=>!K.ok);if(X.length)this.arrayError=`${X.length} inverter(s) failed`;else{let K=(G.results??[]).reduce((B,J)=>B+J.applied_watts,0);if(K)this.arrayPendingCap=K}}catch(G){this.arrayError=G.message||"failed"}finally{this.arrayBusy=!1}};connectedCallback(){super.connectedCallback(),this.loadHistory(),this.timer=setInterval(()=>void this.loadHistory(),60000)}disconnectedCallback(){if(super.disconnectedCallback(),this.timer)clearInterval(this.timer);this.timer=null}async loadHistory(){try{this.history=await A.history()}catch{}}chartPoints(){if(!this.fleet)return this.history;return[...this.history,{t:Date.now(),w:this.fleet.active_power_w}]}static styles=L`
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
  `;render(){let Q=this.fleet;if(!Q)return q`<div class="empty">Waiting for inv-driver…</div>`;let Y=Q.inverters.reduce((B,J)=>B+h(J),0),G=Q.inverters.reduce((B,J)=>B+X4(J),0),X=Q.inverters.reduce((B,J)=>B+(K4(J)??h(J)),0),K=this.arrayPendingCap??X;return q`
      <div class="grid">
        <div class="panel">
          <h2>Array output</h2>
          <fleet-gauge .power=${Q.active_power_w} .cap=${Q.nameplate_total_w}></fleet-gauge>
          <div class="online">${Q.online_count} / ${Q.inverter_count} inverters online</div>
          ${Y>0?q`<div class="arrcap">
                <label for="arrcap">Total output cap</label>
                <div class="arrcap-row">
                  <input
                    id="arrcap"
                    type="number"
                    min=${G}
                    max=${Y}
                    step="10"
                    .value=${String(K)}
                    ?disabled=${Q.online_count===0||this.arrayBusy}
                    @change=${this.setArrayCap}
                  />
                  <span class="arrcap-max">W / ${M(Y)}</span>
                </div>
                ${this.arrayError?q`<div class="caperr">⚠ ${this.arrayError}</div>`:z}
              </div>`:z}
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
        <stat-card label="Today" value=${V4(Q.today_wh)}></stat-card>
        <stat-card label="This month" value=${V4(Q.month_wh)}></stat-card>
        <stat-card label="This year" value=${V4(Q.year_wh)}></stat-card>
        <stat-card label="Lifetime" value=${V4(Q.lifetime_wh)}></stat-card>
      </div>

      <h2>Inverters</h2>
      ${Q.inverters.length?q`<div class="cards">
            ${Q.inverters.map((B)=>q`<inverter-card
                .inverter=${B}
                .name=${this.names?.[B.uid]??""}
                .profile=${this.profiles?.[B.uid]??""}
              ></inverter-card>`)}
          </div>`:q`<div class="empty">No inverters discovered yet.</div>`}
      ${z}
    `}}customElements.define("dashboard-view",B9);class J9 extends ${static properties={inverter:{attribute:!1},pendingCap:{state:!0},busy:{state:!0},error:{state:!0}};constructor(){super();this.pendingCap=null,this.busy=!1,this.error=""}static styles=L`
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
  `;commit=async(Q)=>{let Y=Math.round(Number(Q.target.value));if(!Number.isFinite(Y)||Y<=0)return;this.pendingCap=Y,this.busy=!0,this.error="";try{let X=(await A.setPower({uid:this.inverter.uid,watts:Y})).results?.[0];if(X&&!X.ok)this.error=X.error||"failed";else if(X)this.pendingCap=X.applied_watts}catch(G){this.error=G.message||"failed"}finally{this.busy=!1}};render(){let Q=this.inverter;if(!Q)return z;let Y=h(Q);if(Y<=0)return q`<span class="max">—</span>`;let G=this.pendingCap??K4(Q)??Y;return q`
      <div class="row">
        <input
          type="number"
          min=${X4(Q)}
          max=${Y}
          step="10"
          .value=${String(Math.round(G))}
          ?disabled=${!Q.online||this.busy}
          @change=${this.commit}
          title="output cap, watts"
        />
        <span class="max">/ ${Math.round(Y)} W</span>
        ${this.error?q`<span class="err" title=${this.error}>⚠</span>`:z}
      </div>
    `}}customElements.define("cap-input",J9);class z9 extends ${static properties={busy:{attribute:!1},slow:{state:!0},serial:{state:!0}};constructor(){super();this.busy=!1,this.slow=!1,this.serial=""}static styles=L`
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
  `;startScan=()=>{if(this.busy)return;this.dispatchEvent(new CustomEvent("scan",{detail:{slow:this.slow},bubbles:!0,composed:!0}))};onSerialInput=(Q)=>{this.serial=Q.target.value.replace(/\D/g,"").slice(0,12)};addById=()=>{if(this.busy||this.serial.length!==12)return;this.dispatchEvent(new CustomEvent("add",{detail:{serial:this.serial},bubbles:!0,composed:!0})),this.serial=""};render(){let Q=this.serial.length===12;return q`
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
          ${this.slow?q`<p class="warn" role="alert">
                Slow scan sweeps the radio across ZigBee channels 11–26 on PAN 0xFFFF.
                This pauses telemetry for ~30 seconds while the module is off the
                operating PAN. Use for commissioning only.
              </p>`:q`<p class="hint">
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
              @keydown=${(Y)=>{if(Y.key==="Enter")this.addById()}}
            />
            <button class="go" ?disabled=${this.busy||!Q} @click=${this.addById}>Add</button>
          </div>
          ${this.serial.length>0&&!Q?q`<p class="hint">Serial must be exactly 12 digits (${this.serial.length}/12).</p>`:z}
        </fieldset>
      </div>
    `}}customElements.define("pairing-scan-panel",z9);var Y8=["scan","bind","migrate","configure","rekey"],G8=["evict","delete"],H9={scan:"Scan",bind:"Bind",migrate:"Migrate",configure:"Configure",rekey:"Re-key",remove:"Remove",evict:"Evict",delete:"Delete",done:"Done",aborted:"Aborted",error:"Error"};class W9 extends ${static properties={open:{attribute:!1},status:{attribute:!1},aborting:{attribute:!1}};constructor(){super();this.open=!1,this.status=null,this.aborting=!1}static styles=L`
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
  `;abort=()=>{this.dispatchEvent(new CustomEvent("abort",{bubbles:!0,composed:!0}))};close=()=>{this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))};stageClass(Q,Y,G){if(Q===Y)return"stage active";let X=G.indexOf(Q);if(G.indexOf(Y)>X&&X>=0)return"stage done";return"stage"}removeEvictFailed(Q){if(Q.op!=="remove"||Q.stage!=="done")return!1;if(Q.evicted)return!1;return(Q.per_inverter??[]).some((Y)=>Y.state==="evict-failed")}render(){let Q=this.status,Y=Q4(Q),G=Q?.stage??"",X=Q?.total??0,K=Q?.done??0,B=X>0?Math.min(100,Math.round(K/X*100)):Y?0:0,H=Q?.op==="remove"?G8:Y8,U=Q?this.removeEvictFailed(Q):!1;return q`
      <div class="scrim ${this.open?"open":""}" @click=${(W)=>{if(W.target===W.currentTarget&&!Y)this.close()}}>
        <aside class="drawer" role="dialog" aria-label="Pairing progress" aria-modal="true">
          <header>
            <h2>${Q?.op?`Pairing: ${Q.op}`:"Pairing"}</h2>
            <button class="x" aria-label="Close" ?disabled=${Y} @click=${this.close}>✕</button>
          </header>
          <div class="body">
            ${!Q||!Q.op?q`<p class="empty">No pairing operation running.</p>`:q`
                  <div class="stages">
                    ${H.map((W)=>q`<span class=${this.stageClass(W,G,H)}>${H9[W]}</span>`)}
                  </div>

                  ${X>0?q`<div class="bar"><i style="width:${B}%"></i></div>
                        <div class="meta"><span class="muted">${K} / ${X} inverters</span></div>`:z}

                  <div class="meta">
                    <div><span class="muted">Stage:</span> ${H9[G]??G??"—"}</div>
                    ${Q.current_serial?q`<div><span class="muted">Current:</span> ${Q.current_serial}</div>`:z}
                    ${Q.substep?q`<div><span class="muted">Step:</span> ${Q.substep}</div>`:z}
                    ${Q.message&&!U?q`<div class="muted">${Q.message}</div>`:z}
                  </div>

                  ${U?q`<div class="warn" role="alert">
                        ⚠ ${Q.message||"The inverter was deleted but could not be evicted — it may reappear if it calls in again. Re-run remove to evict it, or power it down."}
                      </div>`:z}

                  ${Q.sweep?q`<div class="sweep">Channel ${Q.sweep.chan} (sweep ${Q.sweep.chan_lo}–${Q.sweep.chan_hi}) — telemetry paused</div>`:z}

                  ${Q.error?q`<div class="err">Error: ${Q.error}</div>`:z}
                  ${G==="done"&&!U?q`<div class="ok">Completed.</div>`:z}
                  ${G==="aborted"?q`<div class="muted">Aborted.</div>`:z}

                  ${Q.per_inverter&&Q.per_inverter.length>0?q`<table>
                        <thead><tr><th>Serial</th><th>Addr</th><th>State</th><th>Link</th></tr></thead>
                        <tbody>
                          ${Q.per_inverter.map((W)=>q`<tr>
                              <td class="mono">${W.serial}</td>
                              <td class="mono">${W.short_addr?W.short_addr.toString(16):"—"}</td>
                              <td>${W.state}</td>
                              <td>${W.encrypted===!0?"\uD83D\uDD12":W.encrypted===!1?"⚠":"—"}</td>
                            </tr>`)}
                        </tbody>
                      </table>`:z}
                `}
          </div>
          <div class="actions">
            <button class="abort" ?disabled=${!Y||this.aborting} @click=${this.abort}>
              ${this.aborting?"Aborting…":"Safe abort"}
            </button>
          </div>
        </aside>
      </div>
    `}}customElements.define("pairing-progress-drawer",W9);class U9 extends ${static properties={kind:{attribute:!0},subject:{attribute:!0},busy:{attribute:!1},actionError:{attribute:!1},value:{state:!0},password:{state:!0},pwdError:{state:!0},valueError:{state:!0},pwdBusy:{state:!0},force:{state:!0}};constructor(){super();this.kind="rekey",this.subject="",this.busy=!1,this.actionError="",this.value="",this.password="",this.pwdError="",this.valueError="",this.pwdBusy=!1,this.force=!1}get hasValueField(){return this.kind!=="remove"}static styles=L`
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
  `;firstUpdated(){queueMicrotask(()=>{let Q=this.shadowRoot,Y=this.hasValueField?"#pcd_value":"#pcd_pwd";Q?.querySelector(Y)?.focus()})}validateValue(Q){let Y=Q.trim();if(this.kind==="rekey"){if(!/^[0-9a-fA-F]{1,4}$/.test(Y))return"PAN must be 1–4 hexadecimal digits.";return""}let G=Number(Y);if(!Number.isInteger(G)||G<11||G>26)return"Channel must be an integer 11–26.";return""}onValueInput=(Q)=>{if(this.value=Q.target.value,this.valueError)this.valueError=""};onPasswordInput=(Q)=>{if(this.password=Q.target.value,this.pwdError)this.pwdError=""};onKey=(Q)=>{if(Q.key==="Enter")Q.preventDefault(),this.submit();else if(Q.key==="Escape")Q.preventDefault(),this.cancel()};async submit(){if(this.pwdBusy||this.busy)return;if(this.hasValueField){let Q=this.validateValue(this.value);if(Q){this.valueError=Q,this.shadowRoot?.querySelector("#pcd_value")?.focus();return}}if(!this.password){this.pwdError="Password required.",this.shadowRoot?.querySelector("#pcd_pwd")?.focus();return}this.pwdBusy=!0,this.pwdError="";try{if(!await A.verifyPassword(this.password)){this.pwdError="Password is wrong.",this.shadowRoot?.querySelector("#pcd_pwd")?.focus();return}let Y={value:this.value.trim(),force:this.force};this.dispatchEvent(new CustomEvent("confirm",{detail:Y,bubbles:!0,composed:!0}))}catch(Q){this.pwdError=Q.message||"Verification failed."}finally{this.pwdBusy=!1}}cancel=()=>{if(this.pwdBusy||this.busy)return;this.dispatchEvent(new CustomEvent("cancel",{bubbles:!0,composed:!0}))};onBackdrop=(Q)=>{if(Q.target===Q.currentTarget)this.cancel()};stop=(Q)=>Q.stopPropagation();renderRekey(){return q`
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
      ${this.valueError?q`<div class="err-inline">${this.valueError}</div>`:z}
    `}renderChannel(){return q`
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
      ${this.valueError?q`<div class="err-inline">${this.valueError}</div>`:z}
    `}onForceToggle=(Q)=>{this.force=Q.target.checked};renderRemove(){let Q=this.subject||"this inverter";return q`
      <h3>Remove inverter</h3>
      <p>
        Removes <strong>${Q}</strong> from the fleet and deletes its stored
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
    `}renderBody(){switch(this.kind){case"rekey":return this.renderRekey();case"channel":return this.renderChannel();case"remove":return this.renderRemove()}}render(){let Q=this.kind==="rekey"?"Re-key fleet":this.kind==="channel"?"Change channel":"Remove inverter";return q`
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
          ${this.pwdError?q`<div class="err">${this.pwdError}</div>`:z}
          ${this.actionError&&!this.pwdError?q`<div class="err">${this.actionError}</div>`:z}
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
              ${this.pwdBusy?"Verifying…":this.busy?"Working…":Q}
            </button>
          </div>
        </div>
      </div>
    `}}customElements.define("password-confirm-dialog",U9);class j9 extends ${static properties={fleet:{attribute:!1},names:{attribute:!1},status:{state:!0},drawerOpen:{state:!0},busy:{state:!0},aborting:{state:!0},notice:{state:!0},privilegedDialog:{state:!0},privilegedError:{state:!0},removeUid:{state:!0},legBusy:{state:!0}};pollTimer=null;constructor(){super();this.fleet=null,this.names={},this.status=null,this.drawerOpen=!1,this.busy=!1,this.aborting=!1,this.notice="",this.privilegedDialog="",this.privilegedError="",this.removeUid="",this.legBusy=!1}async setLeg(Q,Y){let G=this.fleet?.inverters.find((X)=>X.uid===Q);if(!G||G.phase===Y||this.legBusy)return;this.legBusy=!0;try{await A.setInverterPhase(Q,Y),G.phase=Y,this.notice=""}catch(X){this.notice=`Grid leg: ${String(X.message||X)}`}finally{this.legBusy=!1}}connectedCallback(){super.connectedCallback(),this.fetchStatus()}disconnectedCallback(){super.disconnectedCallback(),this.stopPoll()}rename(Q,Y){let G=Y.target.value;this.dispatchEvent(new CustomEvent("rename",{detail:{uid:Q,name:G},bubbles:!0,composed:!0}))}encBadge(Q){if(Q===!0)return q`<span class="enc enc-ok" title="AES-encrypted link">🔒 AES</span>`;if(Q===!1)return q`<span class="enc enc-warn" title="Plaintext link — misconfigured or foreign unit">⚠ plaintext</span>`;return q`<span class="enc enc-unknown" title="Encryption state unknown">—</span>`}async fetchStatus(){try{let Q=await A.pairingStatus();if(this.status=Q.status??null,Q4(this.status))this.drawerOpen=!0,this.startPoll();else this.stopPoll()}catch{}}startPoll(){if(this.pollTimer)return;this.pollTimer=setInterval(()=>void this.fetchStatus(),1000)}stopPoll(){if(this.pollTimer)clearInterval(this.pollTimer);this.pollTimer=null}applyResp(Q){if(this.status=Q??null,this.drawerOpen=!0,Q4(this.status))this.startPoll()}onScan=async(Q)=>{let{slow:Y}=Q.detail;if(Y&&!confirm("Slow scan sweeps ZigBee channels 11–26 on PAN 0xFFFF and pauses fleet "+"telemetry for ~30 seconds. Continue?"))return;this.busy=!0,this.notice="";try{let G=await A.pairingScan({slow:Y});if(!G.ok)throw Error(G.error||"scan rejected");this.applyResp(G.status)}catch(G){this.notice=String(G.message||G)}finally{this.busy=!1}};onAdd=async(Q)=>{let{serial:Y}=Q.detail;this.busy=!0,this.notice="";try{let G=await A.pairingAdd(Y);if(!G.ok)throw Error(G.error||"add rejected");this.applyResp(G.status)}catch(G){this.notice=String(G.message||G)}finally{this.busy=!1}};onReplace=async(Q)=>{let Y=prompt(`Replace inverter ${Q}.

Enter the replacement's 12-digit serial, or leave blank to scan for it. The new unit inherits this one's grid profile, power cap and array slot.`);if(Y===null)return;let G=Y.replace(/\D/g,"");if(G!==""&&G.length!==12){this.notice="Replacement serial must be 12 digits (or blank to scan).";return}this.busy=!0,this.notice="";try{let X=await A.pairingReplace(Q,G);if(!X.ok)throw Error(X.error||"replace rejected");this.applyResp(X.status)}catch(X){this.notice=String(X.message||X)}finally{this.busy=!1}};onRekey=()=>{this.notice="",this.privilegedError="",this.privilegedDialog="rekey"};onChangeChannel=()=>{this.notice="",this.privilegedError="",this.privilegedDialog="channel"};onRemove=(Q)=>{this.notice="",this.privilegedError="",this.removeUid=Q,this.privilegedDialog="remove"};onPrivilegedCancel=()=>{if(this.busy)return;this.privilegedDialog="",this.privilegedError="",this.removeUid=""};onPrivilegedConfirm=async(Q)=>{let Y=this.privilegedDialog;if(!Y)return;let{value:G,force:X}=Q.detail;this.busy=!0,this.privilegedError="",this.notice="";try{let K;if(Y==="rekey")K=await A.pairingRekey(G,0);else if(Y==="channel")K=await A.pairingChangeChannel(Number(G));else K=await A.pairingRemove(this.removeUid,X??!1);if(!K.ok){let B=K.error||(Y==="rekey"?"re-key rejected":Y==="channel"?"channel change rejected":"remove rejected");throw Error(B)}this.privilegedDialog="",this.privilegedError="",this.removeUid="",this.applyResp(K.status)}catch(K){this.privilegedError=String(K.message||K)}finally{this.busy=!1}};onAbort=async()=>{this.aborting=!0;try{let Q=await A.pairingAbort();this.status=Q.status??this.status}catch(Q){this.notice=String(Q.message||Q)}finally{this.aborting=!1,this.fetchStatus()}};onCloseDrawer=()=>{if(Q4(this.status))return;this.drawerOpen=!1};static styles=L`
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
  `;renderTable(){let Q=this.fleet;if(!Q||Q.inverters.length===0)return q`<div class="empty">No inverters discovered yet.</div>`;return q`
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Inverter ID</th><th>Name</th><th>Model</th><th>Firmware</th><th>Status</th>
              <th>Encryption</th>
              <th class="num">Output</th><th class="num">Load</th><th>Output cap</th>
              <th class="num">Temp</th><th class="num">Grid</th><th class="num">Freq</th>
              <th>Grid leg</th>
              <th class="num">Panels</th><th class="num">Faults</th><th></th>
            </tr>
          </thead>
          <tbody>
            ${Q.inverters.map((Y)=>{let G=Y.faults?Object.values(Y.faults).filter(Boolean).length:0;return q`<tr>
                <td class="uid">${Y.uid}</td>
                <td>
                  <input
                    class="name-in"
                    .value=${this.names?.[Y.uid]??""}
                    placeholder="add a name"
                    @change=${(X)=>this.rename(Y.uid,X)}
                  />
                </td>
                <td>${Y.model||"—"}</td>
                <td class="fw">${Y.sw_version||"—"}</td>
                <td>
                  <span class="dot ${Y.online?"on":"off"}"></span>${Y.online?"online":"offline"}
                </td>
                <td>${this.encBadge(Y.encrypted)}</td>
                <td class="num">${M(Y.active_power_w)} / ${M(Y.nameplate_w)}</td>
                <td class="num">${Y4(Y.load_pct)}</td>
                <td class="capcell"><cap-input .inverter=${Y}></cap-input></td>
                <td class="num temp">${x4(Y.temperature_c)}</td>
                <td class="num">${N4(Y.grid_v)}</td>
                <td class="num">${k4(Y.freq_hz)}</td>
                <td>
                  ${Y.three_phase?q`<span class="three">3-phase</span>`:q`<span class="legbtns">
                        ${[1,2,3].map((X)=>q`<button
                            class="legbtn ${Y.phase===X?"sel":""}"
                            ?disabled=${this.legBusy}
                            title="Assign this inverter to grid leg L${X}"
                            @click=${()=>this.setLeg(Y.uid,X)}
                          >
                            L${X}
                          </button>`)}
                      </span>`}
                </td>
                <td class="num">${Y.panels?.length??0}</td>
                <td class="num ${G?"fault":""}">${G||"—"}</td>
                <td class="actions">
                  <button class="replace" title="Replace this inverter with a new unit"
                    ?disabled=${this.busy}
                    @click=${()=>this.onReplace(Y.uid)}>Replace</button>
                  <button class="remove" title="Remove this inverter from the fleet"
                    ?disabled=${this.busy}
                    @click=${()=>this.onRemove(Y.uid)}>Remove</button>
                </td>
              </tr>`})}
          </tbody>
        </table>
      </div>
    `}render(){return q`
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

      ${this.notice?q`<div class="notice" role="alert">${this.notice}</div>`:z}

      ${this.renderTable()}

      <pairing-progress-drawer
        .open=${this.drawerOpen}
        .status=${this.status}
        .aborting=${this.aborting}
        @abort=${this.onAbort}
        @close=${this.onCloseDrawer}
      ></pairing-progress-drawer>

      ${this.privilegedDialog?q`<password-confirm-dialog
            .kind=${this.privilegedDialog}
            .subject=${this.removeUid}
            .busy=${this.busy}
            .actionError=${this.privilegedError}
            @confirm=${this.onPrivilegedConfirm}
            @cancel=${this.onPrivilegedCancel}
          ></password-confirm-dialog>`:z}
    `}}customElements.define("inverters-view",j9);class $9 extends ${static properties={events:{attribute:!1}};constructor(){super();this.events=[]}static styles=L`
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
  `;render(){if(!this.events||this.events.length===0)return q`<div class="empty">No events recorded.</div>`;return q`
      <table>
        <thead>
          <tr><th>Time</th><th>Severity</th><th>Event</th><th>By</th><th>Inverter</th><th>Detail</th></tr>
        </thead>
        <tbody>
          ${this.events.map((Q)=>q`<tr>
              <td class="time">${G4(Q.ts_ms)}</td>
              <td><span class="sev ${e3(Q.severity)}">${Q.severity}</span></td>
              <td>${J3(Q.kind)}</td>
              <td class="by">${Q.by||"—"}</td>
              <td class="uid">${Q.inverter_uid||"—"}</td>
              <td class="detail">${Q.detail||(Q.raw_hex?Q.raw_hex:z)}</td>
            </tr>`)}
        </tbody>
      </table>
    `}}customElements.define("events-table",$9);var X8=30000,K8=86400000,q8=100;class A9 extends ${static properties={fleet:{attribute:!1},recent:{state:!0},recentLoading:{state:!0},recentError:{state:!0}};timer=null;constructor(){super();this.fleet=null,this.recent=[],this.recentLoading=!1,this.recentError=""}static styles=L`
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
  `;connectedCallback(){super.connectedCallback(),this.loadRecent(),this.timer=setInterval(()=>void this.loadRecent(),X8)}disconnectedCallback(){if(super.disconnectedCallback(),this.timer)clearInterval(this.timer),this.timer=null}updated(Q){if(Q.has("fleet"))this.loadRecent()}async loadRecent(){this.recentLoading=!0;try{let Q=await A.events({kind:"fault_raised",since_ms:Date.now()-K8,limit:q8});this.recent=Q.events??[],this.recentError=Q.error??""}catch(Q){this.recentError=Q.message||"failed to load events"}finally{this.recentLoading=!1}}alarms(){let Q=[];for(let Y of this.fleet?.inverters??[]){for(let G of v4(Y.faults))Q.push({uid:Y.uid,model:Y.model,label:G,severity:"fault"});if(!Y.online)Q.push({uid:Y.uid,model:Y.model,label:"Inverter offline",severity:"warning"})}return Q}renderLive(){let Q=this.alarms();if(Q.length===0)return q`<div class="ok"><div class="big">✓ No active alarms</div><div>All inverters reporting healthy.</div></div>`;return q`${Q.map((Y)=>q`<div class="row ${Y.severity}">
        <span class="sev">${Y.severity}</span>
        <span class="label">${Y.label} <span style="color:var(--muted)">· ${Y.model||"?"}</span></span>
        <span class="uid">${Y.uid}</span>
      </div>`)}`}renderRecent(){return q`
      <section class="section">
        <h3>Recent (24h)</h3>
        ${this.recentError?q`<div class="err">⚠ ${this.recentError}</div>`:z}
        ${this.recent.length===0?q`<div class="panel"><div class="empty">No fault events in the last 24h.</div></div>`:q`<div class="panel"><events-table .events=${this.recent}></events-table></div>`}
      </section>
    `}render(){return q`${this.renderLive()}${this.renderRecent()}`}}customElements.define("alarms-view",A9);class D9 extends ${static properties={events:{state:!0},error:{state:!0},loading:{state:!0}};timer=null;constructor(){super();this.events=[],this.error="",this.loading=!1}static styles=L`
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
  `;connectedCallback(){super.connectedCallback(),this.load(),this.timer=setInterval(()=>void this.load(),15000)}disconnectedCallback(){if(super.disconnectedCallback(),this.timer)clearInterval(this.timer);this.timer=null}async load(){this.loading=!0;try{let Q=await A.events({limit:200});this.events=Q.events??[],this.error=Q.error??""}catch(Q){this.error=Q.message}finally{this.loading=!1}}render(){return q`
      <div class="bar">
        <span class="count">${this.events.length} event(s)${this.loading?" · refreshing…":""}</span>
        <button @click=${()=>void this.load()}>Refresh</button>
      </div>
      ${this.error?q`<div class="err">⚠ ${this.error}</div>`:z}
      <div class="panel"><events-table .events=${this.events}></events-table></div>
    `}}customElements.define("events-view",D9);var L9;function O(Q,Y,G){function X(H,U){if(!H._zod)Object.defineProperty(H,"_zod",{value:{def:U,constr:J,traits:new Set},enumerable:!1});if(H._zod.traits.has(Q))return;H._zod.traits.add(Q),Y(H,U);let W=J.prototype,j=Object.keys(W);for(let D=0;D<j.length;D++){let I=j[D];if(!(I in H))H[I]=W[I].bind(H)}}let K=G?.Parent??Object;class B extends K{}Object.defineProperty(B,"name",{value:Q});function J(H){var U;let W=G?.Parent?new B:this;X(W,H),(U=W._zod).deferred??(U.deferred=[]);for(let j of W._zod.deferred)j();return W}return Object.defineProperty(J,"init",{value:X}),Object.defineProperty(J,Symbol.hasInstance,{value:(H)=>{if(G?.Parent&&H instanceof G.Parent)return!0;return H?._zod?.traits?.has(Q)}}),Object.defineProperty(J,"name",{value:Q}),J}var L6=Symbol("zod_brand");class u extends Error{constructor(){super("Encountered Promise during synchronous parse. Use .parseAsync() instead.")}}class H3 extends Error{constructor(Q){super(`Encountered unidirectional transform during encode: ${Q}`);this.name="ZodEncodeError"}}(L9=globalThis).__zod_globalConfig??(L9.__zod_globalConfig={});var z3=globalThis.__zod_globalConfig;function q4(Q){if(Q)Object.assign(z3,Q);return z3}function I9(Q,Y){if(typeof Y==="bigint")return Y.toString();return Y}function V9(Q){return{get value(){{let G=Q();return Object.defineProperty(this,"value",{value:G}),G}throw Error("cached value already set")}}}function N9(Q){return Q===null||Q===void 0}function O9(Q){let Y=Q.startsWith("^")?1:0,G=Q.endsWith("$")?Q.length-1:Q.length;return Q.slice(Y,G)}var F9=Symbol("evaluating");function x(Q,Y,G){let X=void 0;Object.defineProperty(Q,Y,{get(){if(X===F9)return;if(X===void 0)X=F9,X=G();return X},set(K){Object.defineProperty(Q,Y,{value:K})},configurable:!0})}var U3="captureStackTrace"in Error?Error.captureStackTrace:(...Q)=>{};function P9(Q){return typeof Q==="object"&&Q!==null&&!Array.isArray(Q)}function j3(Q,Y,G){let X=new Q._zod.constr(Y??Q._zod.def);if(!Y||G?.parent)X._zod.parent=Q;return X}function m(Q){let Y=Q;if(!Y)return{};if(typeof Y==="string")return{error:()=>Y};if(Y?.message!==void 0){if(Y?.error!==void 0)throw Error("Cannot specify both `message` and `error` params");Y.error=Y.message}if(delete Y.message,typeof Y.error==="string")return{...Y,error:()=>Y.error};return Y}function E9(Q){return Object.keys(Q).filter((Y)=>{return Q[Y]._zod.optin==="optional"&&Q[Y]._zod.optout==="optional"})}var B8={safeint:[Number.MIN_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],int32:[-2147483648,2147483647],uint32:[0,4294967295],float32:[-340282346638528860000000000000000000000,340282346638528860000000000000000000000],float64:[-Number.MAX_VALUE,Number.MAX_VALUE]};function P4(Q,Y=0){if(Q.aborted===!0)return!0;for(let G=Y;G<Q.issues.length;G++)if(Q.issues[G]?.continue!==!0)return!0;return!1}function M9(Q,Y=0){if(Q.aborted===!0)return!0;for(let G=Y;G<Q.issues.length;G++)if(Q.issues[G]?.continue===!1)return!0;return!1}function y4(Q,Y){return Y.map((G)=>{var X;return(X=G).path??(X.path=[]),G.path.unshift(Q),G})}function c4(Q){return typeof Q==="string"?Q:Q?.message}function B4(Q,Y,G){let X=Q.message?Q.message:c4(Q.inst?._zod.def?.error?.(Q))??c4(Y?.error?.(Q))??c4(G.customError?.(Q))??c4(G.localeError?.(Q))??"Invalid input",{inst:K,continue:B,input:J,...H}=Q;if(H.path??(H.path=[]),H.message=X,Y?.reportInput)H.input=J;return H}function Z9(Q){if(Array.isArray(Q))return"array";if(typeof Q==="string")return"string";return"unknown"}var R9=(Q,Y)=>{Q.name="$ZodError",Object.defineProperty(Q,"_zod",{value:Q._zod,enumerable:!1}),Object.defineProperty(Q,"issues",{value:Y,enumerable:!1}),Q.message=JSON.stringify(Y,I9,2),Object.defineProperty(Q,"toString",{value:()=>Q.message,enumerable:!1})},_9=O("$ZodError",R9),E4=O("$ZodError",R9,{Parent:Error});var z8=(Q)=>(Y,G,X,K)=>{let B=X?{...X,async:!1}:{async:!1},J=Y._zod.run({value:G,issues:[]},B);if(J instanceof Promise)throw new u;if(J.issues.length){let H=new(K?.Err??Q)(J.issues.map((U)=>B4(U,B,q4())));throw U3(H,K?.callee),H}return J.value},u4=z8(E4),H8=(Q)=>async(Y,G,X,K)=>{let B=X?{...X,async:!0}:{async:!0},J=Y._zod.run({value:G,issues:[]},B);if(J instanceof Promise)J=await J;if(J.issues.length){let H=new(K?.Err??Q)(J.issues.map((U)=>B4(U,B,q4())));throw U3(H,K?.callee),H}return J.value},m4=H8(E4),W8=(Q)=>(Y,G,X)=>{let K=X?{...X,async:!1}:{async:!1},B=Y._zod.run({value:G,issues:[]},K);if(B instanceof Promise)throw new u;return B.issues.length?{success:!1,error:new(Q??_9)(B.issues.map((J)=>B4(J,K,q4())))}:{success:!0,data:B.value}},s=W8(E4),U8=(Q)=>async(Y,G,X)=>{let K=X?{...X,async:!0}:{async:!0},B=Y._zod.run({value:G,issues:[]},K);if(B instanceof Promise)B=await B;return B.issues.length?{success:!1,error:new Q(B.issues.map((J)=>B4(J,K,q4())))}:{success:!0,data:B.value}},M4=U8(E4);var j8="(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",$8=new RegExp(`^${j8}$`);var w9=(Q)=>{let Y=Q?`[\\s\\S]{${Q?.minimum??0},${Q?.maximum??""}}`:"[\\s\\S]*";return new RegExp(`^${Y}$`)};var T9=/^-?\d+(?:\.\d+)?$/;var z4=O("$ZodCheck",(Q,Y)=>{var G;Q._zod??(Q._zod={}),Q._zod.def=Y,(G=Q._zod).onattach??(G.onattach=[])});var C9=O("$ZodCheckMinLength",(Q,Y)=>{var G;z4.init(Q,Y),(G=Q._zod.def).when??(G.when=(X)=>{let K=X.value;return!N9(K)&&K.length!==void 0}),Q._zod.onattach.push((X)=>{let K=X._zod.bag.minimum??Number.NEGATIVE_INFINITY;if(Y.minimum>K)X._zod.bag.minimum=Y.minimum}),Q._zod.check=(X)=>{let K=X.value;if(K.length>=Y.minimum)return;let J=Z9(K);X.issues.push({origin:J,code:"too_small",minimum:Y.minimum,inclusive:!0,input:K,inst:Q,continue:!Y.abort})}});var D8=O("$ZodCheckStringFormat",(Q,Y)=>{var G,X;if(z4.init(Q,Y),Q._zod.onattach.push((K)=>{let B=K._zod.bag;if(B.format=Y.format,Y.pattern)B.patterns??(B.patterns=new Set),B.patterns.add(Y.pattern)}),Y.pattern)(G=Q._zod).check??(G.check=(K)=>{if(Y.pattern.lastIndex=0,Y.pattern.test(K.value))return;K.issues.push({origin:"string",code:"invalid_format",format:Y.format,input:K.value,...Y.pattern?{pattern:Y.pattern.toString()}:{},inst:Q,continue:!Y.abort})});else(X=Q._zod).check??(X.check=()=>{})}),b9=O("$ZodCheckRegex",(Q,Y)=>{D8.init(Q,Y),Q._zod.check=(G)=>{if(Y.pattern.lastIndex=0,Y.pattern.test(G.value))return;G.issues.push({origin:"string",code:"invalid_format",format:"regex",input:G.value,pattern:Y.pattern.toString(),inst:Q,continue:!Y.abort})}});var k9=O("$ZodCheckOverwrite",(Q,Y)=>{z4.init(Q,Y),Q._zod.check=(G)=>{G.value=Y.tx(G.value)}});var x9={major:4,minor:4,patch:3};var f=O("$ZodType",(Q,Y)=>{var G;Q??(Q={}),Q._zod.def=Y,Q._zod.bag=Q._zod.bag||{},Q._zod.version=x9;let X=[...Q._zod.def.checks??[]];if(Q._zod.traits.has("$ZodCheck"))X.unshift(Q);for(let K of X)for(let B of K._zod.onattach)B(Q);if(X.length===0)(G=Q._zod).deferred??(G.deferred=[]),Q._zod.deferred?.push(()=>{Q._zod.run=Q._zod.parse});else{let K=(J,H,U)=>{let W=P4(J),j;for(let D of H){if(D._zod.def.when){if(M9(J))continue;if(!D._zod.def.when(J))continue}else if(W)continue;let I=J.issues.length,F=D._zod.check(J);if(F instanceof Promise&&U?.async===!1)throw new u;if(j||F instanceof Promise)j=(j??Promise.resolve()).then(async()=>{if(await F,J.issues.length===I)return;if(!W)W=P4(J,I)});else{if(J.issues.length===I)continue;if(!W)W=P4(J,I)}}if(j)return j.then(()=>{return J});return J},B=(J,H,U)=>{if(P4(J))return J.aborted=!0,J;let W=K(H,X,U);if(W instanceof Promise){if(U.async===!1)throw new u;return W.then((j)=>Q._zod.parse(j,U))}return Q._zod.parse(W,U)};Q._zod.run=(J,H)=>{if(H.skipChecks)return Q._zod.parse(J,H);if(H.direction==="backward"){let W=Q._zod.parse({value:J.value,issues:[]},{...H,skipChecks:!0});if(W instanceof Promise)return W.then((j)=>{return B(j,J,H)});return B(W,J,H)}let U=Q._zod.parse(J,H);if(U instanceof Promise){if(H.async===!1)throw new u;return U.then((W)=>K(W,X,H))}return K(U,X,H)}}x(Q,"~standard",()=>({validate:(K)=>{try{let B=s(Q,K);return B.success?{value:B.data}:{issues:B.error?.issues}}catch(B){return M4(Q,K).then((J)=>J.success?{value:J.data}:{issues:J.error?.issues})}},vendor:"zod",version:1}))}),h9=O("$ZodString",(Q,Y)=>{f.init(Q,Y),Q._zod.pattern=[...Q?._zod.bag?.patterns??[]].pop()??w9(Q._zod.bag),Q._zod.parse=(G,X)=>{if(Y.coerce)try{G.value=String(G.value)}catch(K){}if(typeof G.value==="string")return G;return G.issues.push({expected:"string",code:"invalid_type",input:G.value,inst:Q}),G}});var c9=O("$ZodNumber",(Q,Y)=>{f.init(Q,Y),Q._zod.pattern=Q._zod.bag.pattern??T9,Q._zod.parse=(G,X)=>{if(Y.coerce)try{G.value=Number(G.value)}catch(J){}let K=G.value;if(typeof K==="number"&&!Number.isNaN(K)&&Number.isFinite(K))return G;let B=typeof K==="number"?Number.isNaN(K)?"NaN":!Number.isFinite(K)?"Infinity":void 0:void 0;return G.issues.push({expected:"number",code:"invalid_type",input:K,inst:Q,...B?{received:B}:{}}),G}});function g9(Q,Y,G){if(Q.issues.length)Y.issues.push(...y4(G,Q.issues));Y.value[G]=Q.value}var y9=O("$ZodArray",(Q,Y)=>{f.init(Q,Y),Q._zod.parse=(G,X)=>{let K=G.value;if(!Array.isArray(K))return G.issues.push({expected:"array",code:"invalid_type",input:K,inst:Q}),G;G.value=Array(K.length);let B=[];for(let J=0;J<K.length;J++){let H=K[J],U=Y.element._zod.run({value:H,issues:[]},X);if(U instanceof Promise)B.push(U.then((W)=>g9(W,G,J)));else g9(U,G,J)}if(B.length)return Promise.all(B).then(()=>G);return G}});function o4(Q,Y,G,X,K,B){let J=G in X;if(Q.issues.length){if(K&&B&&!J)return;Y.issues.push(...y4(G,Q.issues))}if(!J&&!K){if(!Q.issues.length)Y.issues.push({code:"invalid_type",expected:"nonoptional",input:void 0,path:[G]});return}if(Q.value===void 0){if(J)Y.value[G]=void 0}else Y.value[G]=Q.value}function I8(Q){let Y=Object.keys(Q.shape);for(let X of Y)if(!Q.shape?.[X]?._zod?.traits?.has("$ZodType"))throw Error(`Invalid element at key "${X}": expected a Zod schema`);let G=E9(Q.shape);return{...Q,keys:Y,keySet:new Set(Y),numKeys:Y.length,optionalKeys:new Set(G)}}function V8(Q,Y,G,X,K,B){let J=[],H=K.keySet,U=K.catchall._zod,W=U.def.type,j=U.optin==="optional",D=U.optout==="optional";for(let I in Y){if(I==="__proto__")continue;if(H.has(I))continue;if(W==="never"){J.push(I);continue}let F=U.run({value:Y[I],issues:[]},X);if(F instanceof Promise)Q.push(F.then((P)=>o4(P,G,I,Y,j,D)));else o4(F,G,I,Y,j,D)}if(J.length)G.issues.push({code:"unrecognized_keys",keys:J,input:Y,inst:B});if(!Q.length)return G;return Promise.all(Q).then(()=>{return G})}var u9=O("$ZodObject",(Q,Y)=>{if(f.init(Q,Y),!Object.getOwnPropertyDescriptor(Y,"shape")?.get){let H=Y.shape;Object.defineProperty(Y,"shape",{get:()=>{let U={...H};return Object.defineProperty(Y,"shape",{value:U}),U}})}let X=V9(()=>I8(Y));x(Q._zod,"propValues",()=>{let H=Y.shape,U={};for(let W in H){let j=H[W]._zod;if(j.values){U[W]??(U[W]=new Set);for(let D of j.values)U[W].add(D)}}return U});let K=P9,B=Y.catchall,J;Q._zod.parse=(H,U)=>{J??(J=X.value);let W=H.value;if(!K(W))return H.issues.push({expected:"object",code:"invalid_type",input:W,inst:Q}),H;H.value={};let j=[],D=J.shape;for(let I of J.keys){let F=D[I],P=F._zod.optin==="optional",N=F._zod.optout==="optional",g=F._zod.run({value:W[I],issues:[]},U);if(g instanceof Promise)j.push(g.then((p)=>o4(p,H,I,W,P,N)));else o4(g,H,I,W,P,N)}if(!B)return j.length?Promise.all(j).then(()=>H):H;return V8(j,W,H,U,X.value,Q)}});var m9=O("$ZodTransform",(Q,Y)=>{f.init(Q,Y),Q._zod.optin="optional",Q._zod.parse=(G,X)=>{if(X.direction==="backward")throw new H3(Q.constructor.name);let K=Y.transform(G.value,G);if(X.async)return(K instanceof Promise?K:Promise.resolve(K)).then((J)=>{return G.value=J,G.fallback=!0,G});if(K instanceof Promise)throw new u;return G.value=K,G.fallback=!0,G}});function v9(Q,Y){if(Y===void 0&&(Q.issues.length||Q.fallback))return{issues:[],value:void 0};return Q}var f9=O("$ZodOptional",(Q,Y)=>{f.init(Q,Y),Q._zod.optin="optional",Q._zod.optout="optional",x(Q._zod,"values",()=>{return Y.innerType._zod.values?new Set([...Y.innerType._zod.values,void 0]):void 0}),x(Q._zod,"pattern",()=>{let G=Y.innerType._zod.pattern;return G?new RegExp(`^(${O9(G.source)})?$`):void 0}),Q._zod.parse=(G,X)=>{if(Y.innerType._zod.optin==="optional"){let K=G.value,B=Y.innerType._zod.run(G,X);if(B instanceof Promise)return B.then((J)=>v9(J,K));return v9(B,K)}if(G.value===void 0)return G;return Y.innerType._zod.run(G,X)}});var o9=O("$ZodPipe",(Q,Y)=>{f.init(Q,Y),x(Q._zod,"values",()=>Y.in._zod.values),x(Q._zod,"optin",()=>Y.in._zod.optin),x(Q._zod,"optout",()=>Y.out._zod.optout),x(Q._zod,"propValues",()=>Y.in._zod.propValues),Q._zod.parse=(G,X)=>{if(X.direction==="backward"){let B=Y.out._zod.run(G,X);if(B instanceof Promise)return B.then((J)=>f4(J,Y.in,X));return f4(B,Y.in,X)}let K=Y.in._zod.run(G,X);if(K instanceof Promise)return K.then((B)=>f4(B,Y.out,X));return f4(K,Y.out,X)}});function f4(Q,Y,G){if(Q.issues.length)return Q.aborted=!0,Q;return Y._zod.run({value:Q.value,issues:Q.issues,fallback:Q.fallback},G)}function r9(Q,Y){return new Q({type:"string",...m(Y)})}function p9(Q,Y){return new Q({type:"number",checks:[],...m(Y)})}function Z4(Q,Y){return new C9({check:"min_length",...m(Y),minimum:Q})}function r4(Q,Y){return new b9({check:"string_format",format:"regex",...m(Y),pattern:Q})}function l9(Q){return new k9({check:"overwrite",tx:Q})}function $3(){return l9((Q)=>Q.trim())}var t=O("ZodMiniType",(Q,Y)=>{if(!Q._zod)throw Error("Uninitialized schema in ZodMiniType.");f.init(Q,Y),Q.def=Y,Q.type=Y.type,Q.parse=(G,X)=>u4(Q,G,X,{callee:Q.parse}),Q.safeParse=(G,X)=>s(Q,G,X),Q.parseAsync=async(G,X)=>m4(Q,G,X,{callee:Q.parseAsync}),Q.safeParseAsync=async(G,X)=>M4(Q,G,X),Q.check=(...G)=>{return Q.clone({...Y,checks:[...Y.checks??[],...G.map((X)=>typeof X==="function"?{_zod:{check:X,def:{check:"custom"},onattach:[]}}:X)]},{parent:!0})},Q.with=Q.check,Q.clone=(G,X)=>j3(Q,G,X),Q.brand=()=>Q,Q.register=(G,X)=>{return G.add(Q,X),Q},Q.apply=(G)=>G(Q)}),P8=O("ZodMiniString",(Q,Y)=>{h9.init(Q,Y),t.init(Q,Y)});function H4(Q){return r9(P8,Q)}var E8=O("ZodMiniNumber",(Q,Y)=>{c9.init(Q,Y),t.init(Q,Y)});function d9(Q){return p9(E8,Q)}var M8=O("ZodMiniArray",(Q,Y)=>{y9.init(Q,Y),t.init(Q,Y)});function A3(Q,Y){return new M8({type:"array",element:Q,...m(Y)})}var Z8=O("ZodMiniObject",(Q,Y)=>{u9.init(Q,Y),t.init(Q,Y),x(Q,"shape",()=>Y.shape)});function D3(Q,Y){let G={type:"object",shape:Q??{},...m(Y)};return new Z8(G)}var R8=O("ZodMiniTransform",(Q,Y)=>{m9.init(Q,Y),t.init(Q,Y)});function n9(Q){return new R8({type:"transform",transform:Q})}var _8=O("ZodMiniOptional",(Q,Y)=>{f9.init(Q,Y),t.init(Q,Y)});function L3(Q){return new _8({type:"optional",innerType:Q})}var w8=O("ZodMiniPipe",(Q,Y)=>{o9.init(Q,Y),t.init(Q,Y)});function i9(Q,Y){return new w8({type:"pipe",in:Q,out:Y})}function s9(Q,Y){let G=new z4({check:"custom",...m(Y)});return G._zod.check=Q,G}var t9="invdriver.gridprofile/v1",C8=H4().check(r4(/^[A-Z]{2}$/,"must match ^[A-Z]{2}$")),b8=H4().check(r4(/^[0-9A-Fa-f]{12}$/,"must be 12 hex characters")),k8=i9(n9((Q)=>{if(Q&&typeof Q==="object"){let Y=Q,G="aps_code"in Y||"value"in Y,X="apply"in Y||"native"in Y;if(G)return{aps_code:Y.aps_code,value:Y.value,unit:Y.unit};if(X){let K=Y.apply??{},B=Y.native??{};return{aps_code:K.aps_code,value:B.value,unit:B.unit}}}return Q}),D3({aps_code:C8,value:d9(),unit:L3(H4())})),x8=D3({schema:L3(H4()),id:H4().check($3(),Z4(1,"must be a non-empty string")),uids:A3(b8).check(Z4(1,"must contain at least one inverter UID")),points:A3(k8).check(Z4(1,"must contain at least one parameter override"))}),g8=x8.check(s9((Q)=>{let Y=Q.value,G=new Map;for(let K=0;K<Y.points.length;K++){let B=Y.points[K].aps_code,J=G.get(B);if(J!==void 0)Q.issues.push({code:"custom",path:["points",K,"aps_code"],message:`duplicate aps_code "${B}" (also at points[${J}])`,input:Y});else G.set(B,K)}let X=new Map;for(let K=0;K<Y.uids.length;K++){let B=Y.uids[K].toLowerCase(),J=X.get(B);if(J!==void 0)Q.issues.push({code:"custom",path:["uids",K],message:`duplicate uid "${Y.uids[K]}" (also at uids[${J}])`,input:Y});else X.set(B,K)}}));function v8(Q){let Y="";for(let G of Q)if(typeof G==="number")Y+=`[${G}]`;else Y+=Y?`.${String(G)}`:String(G);return Y||"(root)"}function a9(Q){let Y=s(g8,Q);if(!Y.success)return{ok:!1,errors:Y.error.issues.map((J)=>`${v8(J.path)}: ${J.message}`)};let G=[];if(Y.data.schema!==void 0&&Y.data.schema!==t9)G.push(`schema tag "${Y.data.schema}" does not match expected "${t9}"`);let X=Y.data.points.map((B)=>{let J={aps_code:B.aps_code,value:B.value};if(B.unit!==void 0&&B.unit!=="")J.unit=B.unit;return J});return{ok:!0,profile:{id:Y.data.id.trim(),uids:Y.data.uids,points:X},warnings:G}}class e9 extends ${static properties={profiles:{attribute:!1},activeBase:{attribute:!1},reconcilerReady:{attribute:!1},busy:{attribute:!1},selected:{state:!0}};constructor(){super();this.profiles=[],this.activeBase="",this.reconcilerReady=!0,this.busy=!1,this.selected=""}static styles=L`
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
  `;onChange=(Q)=>{this.selected=Q.target.value};apply=()=>{let Q=this.effectiveSelected();if(!Q||Q===this.activeBase)return;this.dispatchEvent(new CustomEvent("apply",{detail:Q,bubbles:!0,composed:!0}))};effectiveSelected(){return this.selected||this.activeBase}labelFor(Q){let Y=[`${Q.vnom_v} V`];if(Q.source_ref)Y.push(Q.source_ref);return Y.push(`${Q.point_count} pts`),`${Q.id} — ${Y.join(" · ")}`}render(){let Q=this.effectiveSelected(),Y=this.profiles.find((X)=>X.id===this.activeBase),G=!this.busy&&this.reconcilerReady&&Q!==""&&Q!==this.activeBase;return q`
      <div class="grid">
        <div class="active">
          <span class="muted">Active profile:</span>
          ${this.activeBase?q` <strong>${this.activeBase}</strong>${Y?q` <span class="muted">(${Y.vnom_v} V · ${Y.point_count} pts)</span>`:z}`:q` <span class="none">none selected</span>`}
        </div>

        <label>
          Base profile
          <select id="profile" .value=${Q} @change=${this.onChange} ?disabled=${this.busy}>
            ${this.activeBase?z:q`<option value="" disabled selected>Select a profile…</option>`}
            ${this.profiles.map((X)=>q`<option value=${X.id} ?selected=${X.id===Q}>${this.labelFor(X)}</option>`)}
          </select>
        </label>

        <div class="actions">
          <button class="apply" @click=${this.apply} ?disabled=${!G}>
            ${this.busy?"Applying…":"Apply"}
          </button>
          ${!this.reconcilerReady?q`<span class="hint">reconciler not ready</span>`:Q&&Q!==this.activeBase?q`<span class="hint">applies to all inverters</span>`:z}
        </div>
      </div>
    `}}customElements.define("grid-profile-form",e9);var QQ={AC:{label:"Undervoltage trip — stage 2",desc:"Disconnect when AC voltage drops to this lower-stage level."},AQ:{label:"Undervoltage trip — deep",desc:"Disconnect quickly when voltage falls this far below nominal."},AH:{label:"Undervoltage trip — fast",desc:"Fast disconnect on a severe undervoltage."},AD:{label:"Overvoltage trip — slow",desc:"Disconnect when AC voltage rises above this (slower stage)."},AY:{label:"Overvoltage trip — slow (stage 2)",desc:"Second slower overvoltage disconnect threshold."},AB:{label:"10-minute mean overvoltage",desc:"Trips if the 10-minute average voltage exceeds this (EN 50549 sustained-overvoltage limit)."},AI:{label:"Overvoltage trip — fast",desc:"Fast disconnect on a severe overvoltage."},AE:{label:"Underfrequency trip — slow",desc:"Disconnect when grid frequency falls below this (slower stage)."},AJ:{label:"Underfrequency trip — fast",desc:"Fast disconnect on a severe underfrequency."},AF:{label:"Overfrequency trip — slow",desc:"Disconnect when grid frequency rises above this (slower stage)."},AK:{label:"Overfrequency trip — fast",desc:"Fast disconnect on a severe overfrequency."},BB:{label:"Undervoltage 1 — clearance time",desc:"How long the undervoltage condition must persist before tripping."},BD:{label:"Undervoltage 2 — clearance time",desc:"Clearance delay for the second undervoltage stage."},BC:{label:"Overvoltage 1 — clearance time",desc:"How long the overvoltage condition must persist before tripping."},BE:{label:"Overvoltage 2 — clearance time",desc:"Clearance delay for the second overvoltage stage."},BH:{label:"Underfrequency 1 — clearance time",desc:"Clearance delay for the first underfrequency stage."},BJ:{label:"Underfrequency 2 — clearance time",desc:"Clearance delay for the second underfrequency stage."},BI:{label:"Overfrequency 1 — clearance time",desc:"Clearance delay for the first overfrequency stage."},BK:{label:"Overfrequency 2 — clearance time",desc:"Clearance delay for the second overfrequency stage."},BN:{label:"Enter-service voltage — lower",desc:"Voltage must be above this before the inverter reconnects."},BO:{label:"Enter-service voltage — upper",desc:"Voltage must be below this before the inverter reconnects."},BP:{label:"Enter-service frequency — lower",desc:"Frequency must be above this before the inverter reconnects."},BQ:{label:"Enter-service frequency — upper",desc:"Frequency must be below this before the inverter reconnects."},AG:{label:"Grid-recovery delay",desc:"Wait time after the grid is healthy before reconnecting."},AS:{label:"Power ramp time",desc:"Time taken to ramp output back up after reconnecting."},CV:{label:"Curtailment enable (droop)",desc:"Enables the over-frequency droop power reduction (0 = off, 1 = on)."},CA:{label:"Curtailment start (droop deadband)",desc:"Over-frequency droop: power reduction begins at this frequency (deadband end)."},DD:{label:"Curtailment slope (droop)",desc:"Over-frequency droop gradient: % of rated power reduced per Hz above the start."},CG:{label:"Curtailment response time (droop)",desc:"Filter/response time of the droop control loop."},DH:{label:"Under-freq curve — low",desc:"Legacy frequency-Watt curve: lower frequency point of the under-frequency response."},DI:{label:"Under-freq curve — high",desc:"Legacy frequency-Watt curve: upper frequency point of the under-frequency response."},CB:{label:"Over-freq curve — start",desc:"Legacy frequency-Watt curve: over-frequency power reduction begins at this frequency."},CC:{label:"Over-freq curve — end",desc:"Legacy frequency-Watt curve: over-frequency reduction reaches its limit at this frequency."}},YQ={DERFreqDroop:{label:"Frequency-Watt droop",tip:"Linearly reduces active power as frequency rises above a deadband — over-frequency curtailment (SunSpec DERFreqDroop, model 711)."},CrvSet:{label:"Frequency-Watt curve",tip:"Legacy point-based power-versus-frequency response curve (model 134)."},MustTrip:{label:"Trip thresholds",tip:"Voltage and frequency limits that disconnect the inverter from the grid when crossed (protection trips)."},DEREnterService:{label:"Enter service",tip:"The voltage/frequency window and timing the inverter must satisfy before (re)connecting after a trip."}},F3=["DERFreqDroop","CrvSet","MustTrip","DEREnterService"],GQ=new Set(["MustTrip","DEREnterService"]);function h8(Q,Y){if(!Q)return Y;return Q.replace(/_/g," ").replace(/\b\w/g,(G)=>G.toUpperCase())}function XQ(Q,Y){return QQ[Q]?.label??h8(Y??"",Q)}function KQ(Q){return QQ[Q]?.desc??""}function I3(Q,Y){let G=[];for(let X of Q){let K=Y(X.left),B=Y(X.right);if(K!==void 0&&B!==void 0&&!(K<B))G.push(X.message)}return G}class qQ extends ${static properties={deadband:{type:Number},slope:{type:Number},trip:{type:Number},nominal:{type:Number}};constructor(){super();this.nominal=50}static styles=L`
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
  `;render(){let Q=this.deadband,Y=this.slope,G=this.trip,X=this.nominal;if(Q===void 0||Y===void 0||Y<=0)return q`<div class="empty">Set the curtailment start frequency and slope to preview the curve.</div>`;let K=Q+100/Y,B=X-0.3,J=Math.max(G??0,K,Q+1.5,X+1.5)+0.2,H=480,U=170,W=36,j=12,D=10,I=24,F=(E)=>W+(E-B)/(J-B)*(H-W-j),P=(E)=>D+(100-E)/100*(U-D-I),N=Math.min(K,J),g=Math.max(0,100-Y*(N-Q)),p=[[B,100],[Q,100],[N,g],...K<J?[[J,0]]:[]].map(([E,NQ])=>`${F(E).toFixed(1)},${P(NQ).toFixed(1)}`).join(" "),o=[];for(let E=Math.ceil(B*2)/2;E<=J;E+=0.5)o.push(E);return q`
      <svg viewBox="0 0 ${H} ${U}" role="img" aria-label="Frequency-Watt curtailment curve">
        ${[0,50,100].map((E)=>S`<line class="grid" x1=${W} y1=${P(E)} x2=${H-j} y2=${P(E)} />
            <text x=${W-4} y=${P(E)+3} text-anchor="end">${E}%</text>`)}
        ${o.map((E)=>S`<text x=${F(E)} y=${U-I+12} text-anchor="middle">${E.toFixed(1)}</text>`)}
        <line class="frame" x1=${W} y1=${D} x2=${W} y2=${U-I} />
        <line class="frame" x1=${W} y1=${U-I} x2=${H-j} y2=${U-I} />
        <line class="dead" x1=${F(Q)} y1=${D} x2=${F(Q)} y2=${U-I} />
        <text class="lbl" x=${F(Q)} y=${D+8} text-anchor="middle">start ${Z(Q)} Hz</text>
        ${K<=J?S`<line class="dead" x1=${F(K)} y1=${D} x2=${F(K)} y2=${U-I} />
              <text class="lbl" x=${F(K)} y=${D+8} text-anchor="middle">0% at ${Z(K)} Hz</text>`:z}
        ${G!==void 0&&G>=B&&G<=J?S`<line class="trip" x1=${F(G)} y1=${D} x2=${F(G)} y2=${U-I} />
              <text x=${F(G)} y=${U-I-4} text-anchor="middle" fill="var(--err)">trip ${Z(G)} Hz</text>`:z}
        <polyline class="curve" points=${p} />
        <text x=${H/2} y=${U-2} text-anchor="middle">Power vs frequency · slope ${Z(Y)} %Pref/Hz</text>
      </svg>
    `}}customElements.define("freq-watt-chart",qQ);class BQ extends ${static properties={unit:{type:String},nominal:{type:Number},markers:{attribute:!1}};constructor(){super();this.unit="",this.markers=[]}static styles=L`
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
  `;render(){let Q=(this.markers??[]).filter((N)=>Number.isFinite(N.value));if(!Q.length)return q`<div class="empty">No thresholds set.</div>`;let Y=Q.map((N)=>N.value).concat(this.nominal!==void 0?[this.nominal]:[]),G=Math.min(...Y),X=Math.max(...Y),K=(X-G)*0.14||1;G-=K,X+=K;let B=480,J=70,H=10,U=10,W=34,j=(N)=>H+(N-G)/(X-G)*(B-H-U),D=Q.filter((N)=>N.kind==="under").map((N)=>N.value),I=Q.filter((N)=>N.kind==="over").map((N)=>N.value),F=D.length?Math.max(...D):G,P=I.length?Math.min(...I):X;return q`
      <svg viewBox="0 0 ${B} ${J}" role="img" aria-label="Trip thresholds">
        ${P>F?S`<rect class="band" x=${j(F)} y=${W-8} width=${j(P)-j(F)} height=16 />`:z}
        <line class="axis" x1=${H} y1=${W} x2=${B-U} y2=${W} />
        ${this.nominal!==void 0?S`<line class="nom" x1=${j(this.nominal)} y1=${W-9} x2=${j(this.nominal)} y2=${W+9} />
              <text x=${j(this.nominal)} y=${W+20} text-anchor="middle" fill="var(--ok)">${Z(this.nominal)} ${this.unit}</text>`:z}
        ${Q.map((N,g)=>{let p=N.kind,E=g%2===0?W-12:W+22;return S`<line class=${p} x1=${j(N.value)} y1=${W-7} x2=${j(N.value)} y2=${W+7} />
            <text x=${j(N.value)} y=${E} text-anchor="middle">${N.label} ${Z(N.value)}</text>`})}
      </svg>
    `}}customElements.define("trip-line",BQ);class JQ extends ${static properties={params:{attribute:!1},inverters:{attribute:!1},defaults:{attribute:!1},rules:{attribute:!1},profile:{attribute:!1},names:{attribute:!1},busy:{attribute:!1},editing:{attribute:!1},name:{state:!0},selectedUids:{state:!0},values:{state:!0},localError:{state:!0}};constructor(){super();this.params=[],this.inverters=[],this.defaults={},this.rules=[],this.profile=null,this.names={},this.busy=!1,this.editing=!1,this.name="",this.selectedUids=[],this.values={},this.localError=""}static styles=L`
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
  `;willUpdate(Q){if(Q.has("profile")){let Y=this.profile;this.name=Y?.id??"",this.selectedUids=[...Y?.uids??[]];let G={};for(let X of Y?.points??[])G[X.aps_code]=String(X.value);this.values=G,this.localError=""}}effectiveWritable(){if(!this.selectedUids.length)return new Set;let Q=this.selectedUids.map((G)=>new Set(this.inverters.find((X)=>X.uid===G)?.writable_codes??[])),Y=Q[0];for(let G of Q.slice(1))Y=new Set([...Y].filter((X)=>G.has(X)));return Y}targetDefault(Q){let Y=this.defaults[Q];if(Y)return{value:Y.value,source:"base"};if(!this.selectedUids.length)return;let G;for(let X of this.selectedUids){let K=this.inverters.find((B)=>B.uid===X)?.current?.[Q];if(K===void 0)return;if(G===void 0)G=K;else if(Math.abs(K-G)>0.000001)return}return G===void 0?void 0:{value:G,source:"inverter"}}effectiveValue(Q){let Y=(this.values[Q]??"").trim();if(Y!==""&&!Number.isNaN(Number(Y)))return Number(Y);return this.targetDefault(Q)?.value}isOverride(Q){let Y=(this.values[Q]??"").trim();if(Y===""||Number.isNaN(Number(Y)))return!1;let G=this.targetDefault(Q);return!G||Number(Y)!==G.value}prefill(Q){if((this.values[Q]??"").trim()!=="")return;let Y=this.targetDefault(Q);if(Y)this.setValue(Q,Z(Y.value))}outOfRange(Q){let Y=(this.values[Q]??"").trim();if(Y===""||Number.isNaN(Number(Y)))return!1;let G=this.defaults[Q];if(!G)return!1;let X=Number(Y);return G.min!==void 0&&X<G.min||G.max!==void 0&&X>G.max}label(Q){return this.names[Q.uid]||Q.model||Q.uid}toggleTarget(Q,Y){this.selectedUids=Y?[...this.selectedUids,Q]:this.selectedUids.filter((G)=>G!==Q)}setValue(Q,Y){this.values={...this.values,[Q]:Y}}groups(){let Q={};for(let G of this.params)(Q[G.group]??=[]).push(G);return[...F3,...Object.keys(Q).filter((G)=>!F3.includes(G))].filter((G)=>Q[G]?.length).map((G)=>[G,Q[G]])}save=()=>{let Q=this.effectiveWritable(),Y=this.params.filter((X)=>Q.has(X.aps_code)&&this.isOverride(X.aps_code)).map((X)=>({aps_code:X.aps_code,value:Number(this.values[X.aps_code])}));if(!this.name.trim())return void(this.localError="Profile name is required.");if(!this.selectedUids.length)return void(this.localError="Select at least one target inverter.");if(!Y.length)return void(this.localError="Change at least one parameter from its default.");if(I3(this.rules,(X)=>this.effectiveValue(X)).length)return void(this.localError="Resolve the conflicts before saving.");this.localError="";let G={id:this.name.trim(),uids:this.selectedUids,points:Y};this.dispatchEvent(new CustomEvent("save",{detail:G,bubbles:!0,composed:!0}))};cancel=()=>this.dispatchEvent(new CustomEvent("cancel",{bubbles:!0,composed:!0}));markers(Q,Y){let G=[];for(let X of this.params){if(X.group!==Q||X.unit!==Y)continue;if(X.polarity!=="under"&&X.polarity!=="over")continue;let K=this.effectiveValue(X.aps_code);if(K!==void 0)G.push({value:K,label:X.aps_code,kind:X.polarity})}return G}vizFor(Q){if(Q==="DERFreqDroop")return q`<freq-watt-chart
        .deadband=${this.effectiveValue("CA")}
        .slope=${this.effectiveValue("DD")}
        .trip=${this.effectiveValue("AF")}
        .nominal=${50}
      ></freq-watt-chart>`;if(Q==="CrvSet"){let Y=this.markers(Q,"Hz");return Y.length?q`<trip-line unit="Hz" .nominal=${50} .markers=${Y}></trip-line>`:z}if(Q==="MustTrip"){let Y=this.markers(Q,"V"),G=this.markers(Q,"Hz");return q`
        ${Y.length?q`<trip-line unit="V" .nominal=${230} .markers=${Y}></trip-line>`:z}
        ${G.length?q`<trip-line unit="Hz" .nominal=${50} .markers=${G}></trip-line>`:z}
      `}return z}renderRow(Q,Y){let G=Y.has(Q.aps_code),X=this.targetDefault(Q.aps_code),K=this.defaults[Q.aps_code],B=(this.values[Q.aps_code]??"").trim(),J=this.isOverride(Q.aps_code),H=G&&this.outOfRange(Q.aps_code),U=G?this.values[Q.aps_code]??"":X?Z(X.value):"";return q`<tr class="${G?"":"off"} ${J?"over":""}">
      <td>
        <div class="plabel">
          ${XQ(Q.aps_code,Q.long_name)}
          ${J?q`<span class="otag">overridden</span>`:z}
          ${!G&&X?q`<span class="rotag">read-only</span>`:z}
        </div>
        <div class="pdesc">${KQ(Q.aps_code)}</div>
      </td>
      <td class="pcode">${Q.aps_code}</td>
      <td class="def">
        ${X?q`${Z(X.value)} ${Q.unit}${X.source==="inverter"?q` <span class="src" title="from the inverter's current value">inv</span>`:z}`:"—"}
      </td>
      <td class="val">
        <input
          type="number" step="any" ?disabled=${!G}
          .value=${U}
          placeholder=${X?Z(X.value):G?"—":"n/a"}
          @focus=${()=>this.prefill(Q.aps_code)}
          @input=${(W)=>this.setValue(Q.aps_code,W.target.value)}
        />
        <span class="unit">${Q.unit}</span>
        ${G&&B!==""?q`<button class="clear" title="Clear override" @click=${()=>this.setValue(Q.aps_code,"")}>↺</button>`:z}
        ${H?q`<span class="warn">⚠ outside base range${K?.min!==void 0?` (${Z(K.min)}–${Z(K.max)} ${Q.unit})`:""}</span>`:z}
      </td>
    </tr>`}render(){let Q=this.effectiveWritable(),Y=this.selectedUids.length>0,G=Y?I3(this.rules,(X)=>this.effectiveValue(X)):[];return q`
      <div class="grid">
        <label class="field">
          Profile name
          <input type="text" .value=${this.name} ?disabled=${this.editing} placeholder="e.g. victron-shift"
            @input=${(X)=>this.name=X.target.value} />
        </label>

        <fieldset>
          <legend>Target inverters</legend>
          <div class="targets">
            ${this.inverters.length===0?q`<span class="hint">No inverters seen yet.</span>`:this.inverters.map((X)=>q`<label class="target">
                    <input type="checkbox" .checked=${this.selectedUids.includes(X.uid)}
                      @change=${(K)=>this.toggleTarget(X.uid,K.target.checked)} />
                    ${this.label(X)} <span class="pcode">${X.model}</span>
                  </label>`)}
          </div>
        </fieldset>

        ${!Y?q`<span class="hint">Select a target to choose editable parameters.</span>`:q`
              ${G.length?q`<div class="conflicts">⚠ Conflicting settings — resolve to save:
                    <ul>${G.map((X)=>q`<li>${X}</li>`)}</ul>
                  </div>`:z}

              ${this.groups().map(([X,K])=>{let B=YQ[X];return q`<details class="group" ?open=${!GQ.has(X)}>
                  <summary>
                    <span class="gname">${B?.label??X}</span>
                    <span class="gcount">${K.length} setting${K.length===1?"":"s"}</span>
                  </summary>
                  ${B?.tip?q`<div class="gdesc">${B.tip}</div>`:z}
                  <div class="viz">${this.vizFor(X)}</div>
                  <table>
                    <thead><tr><th>Setting</th><th>Code</th><th>Default</th><th>Override</th></tr></thead>
                    <tbody>${K.map((J)=>this.renderRow(J,Q))}</tbody>
                  </table>
                </details>`})}

              ${this.selectedUids.length>1?q`<div class="hint">Greyed rows are not writable on every selected target.</div>`:z}
            `}

        ${this.localError?q`<div class="err">⚠ ${this.localError}</div>`:z}

        <div class="actions">
          <button class="save" @click=${this.save} ?disabled=${this.busy||G.length>0}>
            ${this.busy?"Applying…":"Save & apply"}
          </button>
          <button class="cancel" @click=${this.cancel} ?disabled=${this.busy}>Cancel</button>
          <span class="hint">${G.length?"resolve conflicts to save":"applies to the selected inverters"}</span>
        </div>
      </div>
    `}}customElements.define("local-site-profile-form",JQ);class zQ extends ${static properties={data:{state:!0},names:{state:!0},error:{state:!0},notice:{state:!0},baseBusy:{state:!0},overlayBusy:{state:!0},editing:{state:!0},editingExisting:{state:!0}};constructor(){super();this.data=null,this.names={},this.error="",this.notice="",this.baseBusy=!1,this.overlayBusy=!1,this.editing=null,this.editingExisting=!1}static styles=L`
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
  `;connectedCallback(){super.connectedCallback(),this.load()}async load(){try{let[Q,Y]=await Promise.all([A.profiles(),A.getSettings()]);this.data=Q,this.error=Q.error??"",this.names=Y.settings?.inverter_names??{}}catch(Q){this.error=Q.message}}invName(Q){if(this.names[Q])return this.names[Q];return this.data?.inverters.find((G)=>G.uid===Q)?.model||Q}onSelectBase=async(Q)=>{let Y=Q.detail;if(!window.confirm(`Apply base grid profile "${Y}" to every inverter? This writes grid-protection settings across the whole fleet.`))return;this.baseBusy=!0,this.notice="",this.error="";try{await A.selectBase(Y),await this.load(),this.notice=`Base profile "${Y}" selected — reconciling the fleet now. See Events for per-inverter progress and results.`}catch(G){this.error=G.message}finally{this.baseBusy=!1}};newProfile(){this.editing={id:"",uids:[],points:[]},this.editingExisting=!1,this.notice="",this.error=""}editProfile(Q){this.editing=Q,this.editingExisting=!0,this.notice="",this.error=""}onCancelEdit=()=>{this.editing=null};exportProfile(Q){let Y={id:Q.id,uids:Q.uids,points:Q.points.map((B)=>({aps_code:B.aps_code,value:B.value}))},G=new Blob([JSON.stringify(Y,null,2)],{type:"application/json"}),X=URL.createObjectURL(G),K=document.createElement("a");K.href=X,K.download=`${Q.id||"profile"}.json`,K.click(),URL.revokeObjectURL(X)}triggerImport=()=>{this.shadowRoot?.querySelector("#importfile")?.click()};onImportFile=async(Q)=>{let Y=Q.target,G=Y.files?.[0];if(Y.value="",!G)return;let X;try{X=JSON.parse(await G.text())}catch(H){this.error="Import failed: "+H.message;return}let K=a9(X);if(!K.ok){let H=K.errors.slice(0,3).join("; "),U=K.errors.length>3?` (+${K.errors.length-3} more)`:"";this.error="Import failed: "+H+U;return}this.editing=K.profile,this.editingExisting=!1,this.error="";let B=`Imported "${K.profile.id}" — review the targets and values, then Save.`,J=K.warnings.length>0?` — Note: ${K.warnings.join("; ")}`:"";this.notice=B+J};onSaveOverlay=async(Q)=>{let Y=Q.detail;if(!window.confirm(`Apply Local Site profile "${Y.id}" to ${Y.uids.length} inverter(s)? This writes grid-protection parameters to each.`))return;this.overlayBusy=!0,this.notice="",this.error="";try{let G=await A.saveOverlay(Y);this.editing=null,await this.load();let X=G.uids.length;this.notice=`Overlay "${G.id}" queued for ${X} inverter${X===1?"":"s"} — see Events for application results.`}catch(G){this.error=G.message}finally{this.overlayBusy=!1}};deleteProfile=async(Q)=>{if(!window.confirm(`Delete Local Site profile "${Q.id}" and clear it from ${Q.uids.length} inverter(s)?`))return;this.overlayBusy=!0,this.notice="",this.error="";try{let Y=await A.deleteOverlay(Q.id,Q.uids);if(this.editing?.id===Q.id)this.editing=null;await this.load();let G=Y.uids.length,X=`Profile "${Q.id}" cleared from ${G} inverter${G===1?"":"s"} — reconciling back to the base profile now. See Events for results.`;if(Y.failed&&Y.failed.length>0){let K=Y.failed.map((B)=>`${this.invName(B.uid)}: ${B.error||"rejected"}`).join("; ");X+=` Not queued on ${Y.failed.length} inverter(s): ${K}`}this.notice=X}catch(Y){this.error=Y.message}finally{this.overlayBusy=!1}};renderBase(){let Q=this.data?.base;return q`
      <div class="panel">
        <h2>Base grid profile</h2>
        <grid-profile-form
          .profiles=${Q?.profiles??[]}
          .activeBase=${Q?.active_base??""}
          .reconcilerReady=${Q?.reconciler_ready??!1}
          .busy=${this.baseBusy}
          @apply=${this.onSelectBase}
        ></grid-profile-form>
      </div>
    `}renderLocalSite(){let Q=this.data;return q`
      <div class="panel">
        <div class="row">
          <h2 style="margin:0">Local Site profiles</h2>
          ${this.editing===null?q`<div class="hdr-actions">
                <button class="ghost" @click=${this.triggerImport}>Import</button>
                <button class="primary" @click=${()=>this.newProfile()}>+ New profile</button>
              </div>`:z}
        </div>
        <input id="importfile" type="file" accept=".json,application/json" hidden @change=${this.onImportFile} />

        ${this.editing!==null?q`<local-site-profile-form
              .params=${Q?.params??[]}
              .inverters=${Q?.inverters??[]}
              .defaults=${Q?.base_defaults??{}}
              .rules=${Q?.conflict_rules??[]}
              .names=${this.names}
              .profile=${this.editing}
              .editing=${this.editingExisting}
              .busy=${this.overlayBusy}
              @save=${this.onSaveOverlay}
              @cancel=${this.onCancelEdit}
            ></local-site-profile-form>`:this.renderCards()}
      </div>
    `}renderCards(){let Q=this.data?.overlays??[];if(Q.length===0)return q`<div class="empty">No Local Site profiles yet. Create one to override grid-protection parameters on specific inverters.</div>`;return q`<div class="cards">
      ${Q.map((Y)=>q`<div class="card">
          <div class="title">${Y.id}</div>
          <div class="meta">Targets: ${Y.uids.map((G)=>this.invName(G)).join(", ")||"none"}</div>
          <div class="chips">
            ${Y.points.map((G)=>q`<span class="chip">${G.aps_code} = ${Z(G.value)}${G.unit?` ${G.unit}`:""}</span>`)}
          </div>
          <div class="cardactions">
            <button @click=${()=>this.editProfile(Y)}>Edit</button>
            <button @click=${()=>this.exportProfile(Y)}>Export</button>
            <button class="del" @click=${()=>this.deleteProfile(Y)}>Delete</button>
          </div>
        </div>`)}
    </div>`}render(){return q`
      ${this.notice?q`<div class="banner ok">${this.notice}</div>`:z}
      ${this.error?q`<div class="banner err">⚠ ${this.error}</div>`:z}
      ${this.data===null?q`<div class="panel"><div class="loading">Loading…</div></div>`:q`<div class="cols">
            <div>${this.renderLocalSite()}</div>
            <div>${this.renderBase()}</div>
          </div>`}
    `}}customElements.define("profiles-view",zQ);var HQ=16;class AQ extends ${static properties={settings:{attribute:!1},hostname:{attribute:!1},confirming:{state:!0},pendingDetail:{state:!0},pwdError:{state:!0},pwdBusy:{state:!0},typedMac:{state:!0},typedPan:{state:!0},typedChannel:{state:!0}};constructor(){super();this.settings={ecu_id:"",mac:"",pan_override:"",zigbee_type:"apsystems"},this.hostname="",this.confirming=!1,this.pendingDetail=null,this.pwdError="",this.pwdBusy=!1,this.typedMac="",this.typedPan="",this.typedChannel=""}willUpdate(Q){if(Q.has("settings"))this.typedMac=this.settings.mac??"",this.typedPan=this.settings.pan_override??"",this.typedChannel=jQ(this.settings.channel)}static styles=L`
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
  `;currentDetail(){let Q=this.shadowRoot,Y=(G)=>(Q?.querySelector(`#${G}`)?.value??"").trim();return{ecu_id:Y("ecu_id"),mac:Y("mac"),pan_override:Y("pan_override"),zigbee_type:Y("zigbee_type"),channel:c8(Y("channel"))}}computeEffectivePAN(Q){let Y=WQ(Q.pan_override);if(Y)return Y;return UQ(Q.mac||"")}effectivePAN(){return this.computeEffectivePAN(this.settings)}effectiveChannel(){let Q=this.settings.channel;return Q&&Q>0?Q:HQ}sensitiveChange(Q){return Q.mac!==(this.settings.mac??"")||Q.pan_override!==(this.settings.pan_override??"")}macInputInvalid(Q){if(Q.mac===(this.settings.mac??""))return!1;return Q.mac!==""&&!V3(Q.mac)}save=()=>{if($Q(this.typedChannel))return;let Q=this.currentDetail(),Y=this.sensitiveChange(Q);if(Y&&this.macInputInvalid(Q))return;let G=this.effectivePAN(),X=this.computeEffectivePAN(Q);if(Y&&!X)return;if(G&&X&&X!==G){this.pendingDetail=Q,this.pwdError="",this.confirming=!0,queueMicrotask(()=>{this.shadowRoot?.querySelector("#confirm_pwd")?.focus()});return}this.dispatchSave(Q)};dispatchSave(Q){this.dispatchEvent(new CustomEvent("save",{detail:Q,bubbles:!0,composed:!0}))}confirmCancel=()=>{this.confirming=!1,this.pendingDetail=null,this.pwdError="",this.pwdBusy=!1};confirmSubmit=async()=>{if(this.pwdBusy)return;let Y=this.shadowRoot?.querySelector("#confirm_pwd")?.value??"";if(!Y){this.pwdError="Password required.";return}this.pwdBusy=!0,this.pwdError="";try{if(!await A.verifyPassword(Y)){this.pwdError="Wrong password.";return}let X=this.pendingDetail;if(this.confirming=!1,this.pendingDetail=null,X)this.dispatchSave(X)}catch(G){this.pwdError=G.message||"Verification failed."}finally{this.pwdBusy=!1}};onPwdKey=(Q)=>{if(Q.key==="Enter")Q.preventDefault(),this.confirmSubmit()};render(){let Q=this.settings,Y="e.g. the serial on the device label",G=Q.ecu_id??"",X=this.hostname||"",K=this.effectivePAN(),B=this.effectiveChannel(),J=Q.mac?`effective PAN source: ${Q.mac}`:"",H=Q.pan_override?K?`effective: ${K}`:"":K?`effective: ${K} (from MAC)`:"",U=Q.zigbee_type?"":"effective: apsystems (default)",W=`effective: ${B}`,j=this.typedMac!==(Q.mac??""),D=this.typedPan!==(Q.pan_override??""),I=j||D,F=j&&this.typedMac!==""&&!V3(this.typedMac),P=!!WQ(this.typedPan)||!!UQ(this.typedMac),N=I&&!P,g=$Q(this.typedChannel),p=g||I&&(F||N),o="";if(F)o="MAC must be 6 colon-separated hex octets (e.g. aa:bb:cc:dd:ee:ff).";else if(I&&N)o="Cannot resolve effective PAN; refusing to save MAC / PAN-override changes.";return q`
      <div class="grid">
        <label>
          ECU ID
          <input
            id="ecu_id"
            type="text"
            placeholder=${"e.g. the serial on the device label"}
            .value=${G}
          />
          <div class="hint">
            effective: ${Q.ecu_id||"(none — blank in Modbus)"}${X?q` · suggestion: ${X}`:z}
          </div>
        </label>
        <label>
          MAC
          <input
            id="mac"
            type="text"
            placeholder="aa:bb:cc:dd:ee:ff"
            pattern="^[0-9a-fA-F]{2}(:[0-9a-fA-F]{2}){5}$"
            .value=${Q.mac??""}
            @input=${this.onMacInput}
          />
          ${J?q`<div class="hint">${J}</div>`:z}
          ${F?q`<div class="err-inline">Use colon-separated hex (e.g. aa:bb:cc:dd:ee:ff).</div>`:z}
        </label>
        <label>
          PAN override
          <input
            id="pan_override"
            type="text"
            placeholder="auto from MAC"
            .value=${Q.pan_override??""}
            @input=${this.onPanInput}
          />
          ${H?q`<div class="hint">${H}</div>`:z}
        </label>
        <label>
          ZigBee channel
          <input
            id="channel"
            type="number"
            min="11"
            max="26"
            step="1"
            placeholder=${`auto (${HQ})`}
            .value=${jQ(Q.channel)}
            @input=${this.onChannelInput}
          />
          ${W?q`<div class="hint">${W}</div>`:z}
          ${g?q`<div class="err-inline">Channel must be empty (auto) or an integer 11–26.</div>`:z}
        </label>
        <label>
          ZigBee type
          <select id="zigbee_type" .value=${Q.zigbee_type||"apsystems"}>
            <option value="apsystems">apsystems</option>
            <option value="general">general</option>
          </select>
          ${U?q`<div class="hint">${U}</div>`:z}
        </label>
        ${o?q`<div class="banner err">${o}</div>`:z}
        <div class="actions">
          <button class="save" ?disabled=${p} @click=${this.save}>
            Save
          </button>
        </div>
      </div>
      ${this.confirming?this.renderDialog():z}
    `}onMacInput=(Q)=>{this.typedMac=Q.target.value.trim()};onPanInput=(Q)=>{this.typedPan=Q.target.value.trim()};onChannelInput=(Q)=>{this.typedChannel=Q.target.value.trim()};renderDialog(){let Q=this.effectivePAN(),Y=this.pendingDetail?this.computeEffectivePAN(this.pendingDetail):"",G=!!this.pendingDetail&&(this.pendingDetail.mac??"")!==(this.settings.mac??"");return q`
      <div class="backdrop" @click=${this.onBackdropClick}>
        <div class="dialog" role="dialog" aria-modal="true" @click=${this.stop}>
          <h3>Confirm PAN change</h3>
          <p>
            Effective PAN ${Q||"—"} → ${Y||"—"}. Inverters bonded to
            ${Q||"the current PAN"} may stop responding.
          </p>
          ${G?q`<p class="warn">
                Applying a new MAC drops the network for a few seconds, up to
                ~15 s if the kernel is slow. Your browser may reconnect
                automatically; if not, refresh.
              </p>`:z}
          <label for="confirm_pwd">Password</label>
          <input
            id="confirm_pwd"
            type="password"
            autocomplete="current-password"
            @keydown=${this.onPwdKey}
            ?disabled=${this.pwdBusy}
          />
          ${this.pwdError?q`<div class="err">${this.pwdError}</div>`:z}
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
    `}onBackdropClick=()=>this.confirmCancel();stop=(Q)=>Q.stopPropagation()}function WQ(Q){let Y=(Q||"").trim().replace(/^0x/i,"");if(!Y)return"";if(!/^[0-9a-fA-F]{1,4}$/.test(Y))return"";return Y.toUpperCase().padStart(4,"0")}function UQ(Q){let Y=(Q||"").trim();if(!Y||!V3(Y))return"";return Y.replace(/:/g,"").slice(-4).toUpperCase()}function V3(Q){return/^[0-9a-fA-F]{2}(:[0-9a-fA-F]{2}){5}$/.test(Q)}function jQ(Q){return Q&&Q>0?String(Q):""}function c8(Q){let Y=(Q||"").trim();if(!Y)return 0;let G=Number(Y);return Number.isInteger(G)?G:0}function $Q(Q){let Y=(Q||"").trim();if(!Y)return!1;let G=Number(Y);if(!Number.isInteger(G))return!0;return G<11||G>26}customElements.define("settings-form",AQ);class DQ extends ${static properties={pwError:{state:!0},pwNotice:{state:!0},pwBusy:{state:!0},recError:{state:!0},recBusy:{state:!0},newCode:{state:!0}};constructor(){super();this.pwError="",this.pwNotice="",this.pwBusy=!1,this.recError="",this.recBusy=!1,this.newCode=""}static styles=L`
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
  `;val(Q){return this.renderRoot.querySelector(`#${Q}`)?.value??""}clear(Q){let Y=this.renderRoot.querySelector(`#${Q}`);if(Y)Y.value=""}changePassword=async(Q)=>{if(Q.preventDefault(),this.pwBusy)return;if(this.pwError="",this.pwNotice="",this.val("new")!==this.val("new2")){this.pwError="New passwords do not match.";return}this.pwBusy=!0;try{await A.changePassword(this.val("cur"),this.val("new")),this.pwNotice="Password changed.",this.clear("cur"),this.clear("new"),this.clear("new2")}catch(Y){this.pwError=Y.message||"failed"}finally{this.pwBusy=!1}};regenerate=async()=>{if(this.recBusy)return;this.recError="",this.newCode="",this.recBusy=!0;try{let Q=await A.regenerateRecovery();this.newCode=Q.recovery_code}catch(Q){this.recError=Q.message||"failed"}finally{this.recBusy=!1}};render(){return q`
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
          ${this.pwNotice?q`<div class="banner ok">${this.pwNotice}</div>`:z}
          ${this.pwError?q`<div class="banner err">⚠ ${this.pwError}</div>`:z}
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
        ${this.newCode?q`<div class="code">${this.newCode}</div>
              <p class="muted" style="margin-top:8px">Write this down now — it won't be shown again.</p>`:z}
        ${this.recError?q`<div class="banner err">⚠ ${this.recError}</div>`:z}
      </div>
    `}}customElements.define("account-security-form",DQ);class LQ extends ${static properties={settings:{state:!0},hostname:{state:!0},error:{state:!0},notice:{state:!0},loading:{state:!0},saving:{state:!0}};constructor(){super();this.settings=null,this.hostname="",this.error="",this.notice="",this.loading=!1,this.saving=!1}static styles=L`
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
  `;connectedCallback(){super.connectedCallback(),this.load(),this.loadHostname()}async load(){this.loading=!0;try{let Q=await A.getSettings();this.settings=Q.settings??null,this.error=Q.error??""}catch(Q){this.error=Q.message}finally{this.loading=!1}}async loadHostname(){try{let Q=await A.system();this.hostname=Q?.ecu?.hostname??""}catch{this.hostname=""}}onSave=async(Q)=>{this.saving=!0,this.notice="",this.error="";try{this.settings=await A.saveSettings(Q.detail),this.notice="Settings saved."}catch(Y){this.error=Y.message}finally{this.saving=!1,await this.load()}};render(){return q`
      <div class="panel">
        <h2>ECU settings</h2>
        ${this.notice?q`<div class="banner ok">${this.notice}</div>`:z}
        ${this.error?q`<div class="banner err">⚠ ${this.error}</div>`:z}
        ${this.loading&&!this.settings?q`<div class="loading">Loading…</div>`:q`<settings-form
              .settings=${this.settings??{ecu_id:"",mac:"",pan_override:"",zigbee_type:"apsystems"}}
              .hostname=${this.hostname}
              @save=${this.onSave}
            ></settings-form>`}
      </div>
      <div class="panel">
        <h2>Account &amp; security</h2>
        <account-security-form></account-security-form>
      </div>
    `}}customElements.define("settings-view",LQ);class FQ extends ${static properties={state:{state:!0},loading:{state:!0},error:{state:!0},notice:{state:!0},adding:{state:!0},addError:{state:!0},pendingFp:{state:!0},pwError:{state:!0},deleting:{state:!0}};constructor(){super();this.state=null,this.loading=!1,this.error="",this.notice="",this.adding=!1,this.addError="",this.pendingFp="",this.pwError="",this.deleting=!1}static styles=L`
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
  `;onVisible=()=>{if(document.visibilityState==="visible")this.load()};connectedCallback(){super.connectedCallback(),this.load(),document.addEventListener("visibilitychange",this.onVisible)}disconnectedCallback(){document.removeEventListener("visibilitychange",this.onVisible),super.disconnectedCallback()}async load(){this.loading=!0;try{this.state=await A.sshKeys(),this.error=this.state.error??""}catch(Q){this.error=Q.message}finally{this.loading=!1}}val(Q){return this.renderRoot.querySelector(`#${Q}`)?.value??""}clear(Q){let Y=this.renderRoot.querySelector(`#${Q}`);if(Y)Y.value=""}addKey=async(Q)=>{if(Q.preventDefault(),this.adding)return;this.addError="",this.notice="";let Y=this.val("pubkey").trim();if(!Y){this.addError="Paste a public key.";return}this.adding=!0;try{this.state=await A.addSshKey(Y,this.val("comment").trim()),this.error=this.state.error??"",this.notice="Key added.",this.clear("pubkey"),this.clear("comment")}catch(G){this.addError=G.message||"failed"}finally{this.adding=!1}};askDelete(Q){this.pendingFp=Q,this.pwError="",queueMicrotask(()=>{this.renderRoot.querySelector("#delpw")?.focus()})}cancelDelete=()=>{if(this.deleting)return;this.pendingFp="",this.pwError=""};confirmDelete=async()=>{if(this.deleting)return;let Q=this.val("delpw");if(!Q){this.pwError="Password required.";return}this.deleting=!0,this.pwError="",this.notice="";try{if(!await A.verifyPassword(Q)){this.pwError="Password is wrong.";return}this.state=await A.removeSshKey(this.pendingFp),this.error=this.state.error??"",this.notice="Key removed.",this.pendingFp=""}catch(Y){this.pwError=Y.message||"failed"}finally{this.deleting=!1}};onDialogKey=(Q)=>{if(Q.key==="Enter")Q.preventDefault(),this.confirmDelete();else if(Q.key==="Escape")Q.preventDefault(),this.cancelDelete()};renderKey(Q){return q`
      <li class="key">
        <div class="keymeta">
          ${Q.comment?q`<div class="comment">${Q.comment}</div>`:q`<div class="comment none">(no comment)</div>`}
          <div class="fp">${Q.fingerprint}</div>
          <div class="added">Added ${G4(Q.added_ms)}</div>
        </div>
        <button
          class="danger"
          type="button"
          @click=${()=>this.askDelete(Q.fingerprint)}
          ?disabled=${this.deleting}
        >
          Remove
        </button>
      </li>
    `}renderKeysPanel(){let Q=this.state?.keys??[],Y=this.state?.provider??"";return q`
      <div class="panel">
        <h2>SSH keys</h2>
        <p class="sub">
          Authorized keys for shell access${Y?q` · provider: ${Y}`:z}${this.state?.host_user?q` (${this.state.host_user})`:z}.
        </p>
        ${this.notice?q`<div class="banner ok">${this.notice}</div>`:z}
        ${this.error?q`<div class="banner err">⚠ ${this.error}</div>`:z}
        ${this.loading&&!this.state?q`<div class="loading">Loading…</div>`:Q.length===0?q`<div class="nudge">
                No SSH keys — add one below for shell access.
              </div>`:q`<ul class="keys">
                ${Q.map((G)=>this.renderKey(G))}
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
          ${this.addError?q`<div class="banner err" style="margin-top:12px">⚠ ${this.addError}</div>`:z}
        </form>
      </div>
    `}renderDeleteDialog(){if(!this.pendingFp)return z;return q`
      <div class="backdrop" @click=${(Q)=>{if(Q.target===Q.currentTarget)this.cancelDelete()}}>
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
          ${this.pwError?q`<div class="err">${this.pwError}</div>`:z}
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
    `}render(){return q`
      ${this.renderKeysPanel()}
      ${this.renderDeleteDialog()}
    `}}customElements.define("security-view",FQ);class IQ extends ${static properties={items:{attribute:!1},route:{type:String},open:{type:Boolean},version:{type:String},commit:{type:String}};constructor(){super();this.items=[],this.route="dashboard",this.open=!1,this.version="",this.commit=""}close=()=>{this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))};static styles=L`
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
  `;render(){return q`
      <nav class=${this.open?"open":""}>
        <div class="brand">ECU CONSOLE</div>
        ${this.items.map((Q)=>q`<a
            class="item ${this.route===Q.id?"active":""}"
            href="#/${Q.id}"
            @click=${this.close}
          ><span class="ic">${Q.icon}</span>${Q.label}</a>`)}
        ${this.version||this.commit?q`<div class="foot" title="OpenAPS ecu-web ${this.version}${this.commit?` (${this.commit})`:""}">
              ${this.version||"—"}${this.commit?q` · ${this.commit}`:z}
            </div>`:z}
      </nav>
      ${this.open?q`<div class="scrim" @click=${this.close}></div>`:z}
    `}}customElements.define("app-nav",IQ);var N3=[{id:"dashboard",label:"Dashboard",icon:"▮▮"},{id:"inverters",label:"Inverters",icon:"⌁"},{id:"alarms",label:"Alarms",icon:"!"},{id:"events",label:"Events",icon:"≣"},{id:"profiles",label:"Profiles",icon:"⛭"},{id:"settings",label:"Settings",icon:"⚙"},{id:"security",label:"Security",icon:"⚿"}];class VQ extends ${static properties={ready:{state:!0},authed:{state:!0},configured:{state:!0},route:{state:!0},fleet:{state:!0},system:{state:!0},names:{state:!0},customProfiles:{state:!0},navOpen:{state:!0}};closeSSE=null;sysTimer=null;settingsCache=null;constructor(){super();this.ready=!1,this.authed=!1,this.configured=!0,this.route="dashboard",this.fleet=null,this.system=null,this.names={},this.customProfiles={},this.navOpen=!1}static styles=L`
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
  `;connectedCallback(){super.connectedCallback(),window.addEventListener("hashchange",this.onHash),B3(this.onUnauthorized),this.onHash(),this.init()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("hashchange",this.onHash),B3(null),this.stopStreams()}onUnauthorized=()=>{if(!this.authed)return;this.authed=!1,this.stopStreams(),this.fleet=null,this.system=null};onHash=()=>{let Q=(location.hash.replace(/^#\/?/,"")||"dashboard").split("/")[0];if(this.route=N3.some((Y)=>Y.id===Q)?Q:"dashboard",this.navOpen=!1,this.route==="dashboard"&&this.authed)this.fetchOverlays()};async init(){try{let Q=await A.authStatus();if(this.configured=Q.configured,this.authed=Q.authenticated,this.authed)this.startStreams()}catch{}finally{this.ready=!0}}onAuthed=async()=>{this.authed=!0,this.configured=!0,this.startStreams()};logout=async()=>{try{await A.logout()}catch{}this.authed=!1,this.stopStreams(),this.fleet=null,this.system=null};startStreams(){this.stopStreams(),this.closeSSE=i3((Y)=>{this.fleet=Y});let Q=()=>A.system().then((Y)=>this.system=Y).catch(()=>{});Q(),this.sysTimer=setInterval(Q,5000),this.fetchSettings(),this.fetchOverlays()}async fetchSettings(){try{let Q=await A.getSettings();if(Q.settings)this.settingsCache=Q.settings,this.names=Q.settings.inverter_names??{}}catch{}}async fetchOverlays(){try{let Q=await A.overlays(),Y={};for(let G of Q)for(let X of G.uids)Y[X]=G.id;this.customProfiles=Y}catch{}}onRename=async(Q)=>{let{uid:Y,name:G}=Q.detail,X=this.settingsCache??{ecu_id:"",mac:"",pan_override:"",zigbee_type:""},K={...X.inverter_names??{}};if(G.trim())K[Y]=G.trim();else delete K[Y];let B={...X,inverter_names:K};try{await A.saveSettings(B),this.settingsCache=B,this.names=K}catch{}};stopStreams(){if(this.closeSSE?.(),this.closeSSE=null,this.sysTimer)clearInterval(this.sysTimer);this.sysTimer=null}activeView(){switch(this.route){case"inverters":return q`<inverters-view
          .fleet=${this.fleet}
          .names=${this.names}
          @rename=${this.onRename}
        ></inverters-view>`;case"alarms":return q`<alarms-view .fleet=${this.fleet}></alarms-view>`;case"events":return q`<events-view></events-view>`;case"profiles":return q`<profiles-view></profiles-view>`;case"settings":return q`<settings-view></settings-view>`;case"security":return q`<security-view></security-view>`;default:return q`<dashboard-view
          .fleet=${this.fleet}
          .system=${this.system}
          .names=${this.names}
          .profiles=${this.customProfiles}
        ></dashboard-view>`}}render(){if(!this.ready)return z;if(!this.authed)return q`<login-view .configured=${this.configured} @authed=${this.onAuthed}></login-view>`;let Q=N3.find((G)=>G.id===this.route)?.label??"Dashboard",Y=this.system?.invdriver_connected??!1;return q`
      <div class="layout">
        <app-nav
          .items=${N3}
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
              <h1>${Q}</h1>
            </div>
            <div class="right">
              <span class="conn">
                <span class="dot ${Y?"on":"off"}"></span>
                inv-driver ${Y?"connected":"down"}
              </span>
              <button class="logout" @click=${this.logout}>Sign out</button>
            </div>
          </div>
          ${this.activeView()}
        </main>
      </div>
    `}}customElements.define("ecu-app",VQ);
