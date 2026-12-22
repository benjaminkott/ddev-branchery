var fr=globalThis,Rt=fr.ShadowRoot&&(fr.ShadyCSS===void 0||fr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ui=Symbol(),On=new WeakMap,$a=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==Ui)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(Rt&&e===void 0){let a=t!==void 0&&t.length===1;a&&(e=On.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),a&&On.set(t,e))}return e}toString(){return this.cssText}},O=r=>new $a(typeof r=="string"?r:r+"",void 0,Ui),m=(r,...e)=>{let t=r.length===1?r[0]:e.reduce((a,i,o)=>a+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[o+1],r[0]);return new $a(t,r,Ui)},kr=(r,e)=>{if(Rt)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let a=document.createElement("style"),i=fr.litNonce;i!==void 0&&a.setAttribute("nonce",i),a.textContent=t.cssText,r.appendChild(a)}},Wi=Rt?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(let a of e.cssRules)t+=a.cssText;return O(t)})(r):r;var{is:Tb,defineProperty:Cb,getOwnPropertyDescriptor:Ab,getOwnPropertyNames:zb,getOwnPropertySymbols:Eb,getPrototypeOf:qb}=Object,vr=globalThis,In=vr.trustedTypes,Rb=In?In.emptyScript:"",Lb=vr.reactiveElementPolyfillSupport,_a=(r,e)=>r,ji={toAttribute(r,e){switch(e){case Boolean:r=r?Rb:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},Nn=(r,e)=>!Tb(r,e),Fn={attribute:!0,type:String,converter:ji,reflect:!1,useDefault:!1,hasChanged:Nn};Symbol.metadata??=Symbol("metadata"),vr.litPropertyMetadata??=new WeakMap;var Fe=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Fn){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let a=Symbol(),i=this.getPropertyDescriptor(e,a,t);i!==void 0&&Cb(this.prototype,e,i)}}static getPropertyDescriptor(e,t,a){let{get:i,set:o}=Ab(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:i,set(s){let l=i?.call(this);o?.call(this,s),this.requestUpdate(e,l,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Fn}static _$Ei(){if(this.hasOwnProperty(_a("elementProperties")))return;let e=qb(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(_a("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_a("properties"))){let t=this.properties,a=[...zb(t),...Eb(t)];for(let i of a)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[a,i]of t)this.elementProperties.set(a,i)}this._$Eh=new Map;for(let[t,a]of this.elementProperties){let i=this._$Eu(t,a);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let a=new Set(e.flat(1/0).reverse());for(let i of a)t.unshift(Wi(i))}else e!==void 0&&t.push(Wi(e));return t}static _$Eu(e,t){let a=t.attribute;return a===!1?void 0:typeof a=="string"?a:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let a of t.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return kr(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,a){this._$AK(e,a)}_$ET(e,t){let a=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,a);if(i!==void 0&&a.reflect===!0){let o=(a.converter?.toAttribute!==void 0?a.converter:ji).toAttribute(t,a.type);this._$Em=e,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(e,t){let a=this.constructor,i=a._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let o=a.getPropertyOptions(i),s=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:ji;this._$Em=i;let l=s.fromAttribute(t,o.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(e,t,a,i=!1,o){if(e!==void 0){let s=this.constructor;if(i===!1&&(o=this[e]),a??=s.getPropertyOptions(e),!((a.hasChanged??Nn)(o,t)||a.useDefault&&a.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,a))))return;this.C(e,t,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:a,reflect:i,wrapped:o},s){a&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),o!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||a||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[i,o]of a){let{wrapped:s}=o,l=this[i];s!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,o,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(t)):this._$EM()}catch(a){throw e=!1,this._$EM(),a}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};Fe.elementStyles=[],Fe.shadowRootOptions={mode:"open"},Fe[_a("elementProperties")]=new Map,Fe[_a("finalized")]=new Map,Lb?.({ReactiveElement:Fe}),(vr.reactiveElementVersions??=[]).push("2.1.2");var Zi=globalThis,Hn=r=>r,gr=Zi.trustedTypes,Bn=gr?gr.createPolicy("lit-html",{createHTML:r=>r}):void 0,Vi="$lit$",Ne=`lit$${Math.random().toFixed(9).slice(2)}$`,Qi="?"+Ne,Db=`<${Qi}>`,ut=document,Ta=()=>ut.createComment(""),Ca=r=>r===null||typeof r!="object"&&typeof r!="function",Gi=Array.isArray,Vn=r=>Gi(r)||typeof r?.[Symbol.iterator]=="function",Ki=`[ 	
\f\r]`,Sa=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Un=/-->/g,Wn=/>/g,bt=RegExp(`>|${Ki}(?:([^\\s"'>=/]+)(${Ki}*=${Ki}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),jn=/'/g,Kn=/"/g,Qn=/^(?:script|style|textarea|title)$/i,Ji=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),n=Ji(1),Sr=Ji(2),pv=Ji(3),le=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),Zn=new WeakMap,pt=ut.createTreeWalker(ut,129);function Gn(r,e){if(!Gi(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Bn!==void 0?Bn.createHTML(e):e}var Jn=(r,e)=>{let t=r.length-1,a=[],i,o=e===2?"<svg>":e===3?"<math>":"",s=Sa;for(let l=0;l<t;l++){let d=r[l],h,p,u=-1,f=0;for(;f<d.length&&(s.lastIndex=f,p=s.exec(d),p!==null);)f=s.lastIndex,s===Sa?p[1]==="!--"?s=Un:p[1]!==void 0?s=Wn:p[2]!==void 0?(Qn.test(p[2])&&(i=RegExp("</"+p[2],"g")),s=bt):p[3]!==void 0&&(s=bt):s===bt?p[0]===">"?(s=i??Sa,u=-1):p[1]===void 0?u=-2:(u=s.lastIndex-p[2].length,h=p[1],s=p[3]===void 0?bt:p[3]==='"'?Kn:jn):s===Kn||s===jn?s=bt:s===Un||s===Wn?s=Sa:(s=bt,i=void 0);let $=s===bt&&r[l+1].startsWith("/>")?" ":"";o+=s===Sa?d+Db:u>=0?(a.push(h),d.slice(0,u)+Vi+d.slice(u)+Ne+$):d+Ne+(u===-2?l:$)}return[Gn(r,o+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),a]},Aa=class r{constructor({strings:e,_$litType$:t},a){let i;this.parts=[];let o=0,s=0,l=e.length-1,d=this.parts,[h,p]=Jn(e,t);if(this.el=r.createElement(h,a),pt.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=pt.nextNode())!==null&&d.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(Vi)){let f=p[s++],$=i.getAttribute(u).split(Ne),_=/([.?@])?(.*)/.exec(f);d.push({type:1,index:o,name:_[2],strings:$,ctor:_[1]==="."?yr:_[1]==="?"?xr:_[1]==="@"?$r:ft}),i.removeAttribute(u)}else u.startsWith(Ne)&&(d.push({type:6,index:o}),i.removeAttribute(u));if(Qn.test(i.tagName)){let u=i.textContent.split(Ne),f=u.length-1;if(f>0){i.textContent=gr?gr.emptyScript:"";for(let $=0;$<f;$++)i.append(u[$],Ta()),pt.nextNode(),d.push({type:2,index:++o});i.append(u[f],Ta())}}}else if(i.nodeType===8)if(i.data===Qi)d.push({type:2,index:o});else{let u=-1;for(;(u=i.data.indexOf(Ne,u+1))!==-1;)d.push({type:7,index:o}),u+=Ne.length-1}o++}}static createElement(e,t){let a=ut.createElement("template");return a.innerHTML=e,a}};function mt(r,e,t=r,a){if(e===le)return e;let i=a!==void 0?t._$Co?.[a]:t._$Cl,o=Ca(e)?void 0:e._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(r),i._$AT(r,t,a)),a!==void 0?(t._$Co??=[])[a]=i:t._$Cl=i),i!==void 0&&(e=mt(r,i._$AS(r,e.values),i,a)),e}var wr=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:a}=this._$AD,i=(e?.creationScope??ut).importNode(t,!0);pt.currentNode=i;let o=pt.nextNode(),s=0,l=0,d=a[0];for(;d!==void 0;){if(s===d.index){let h;d.type===2?h=new Lt(o,o.nextSibling,this,e):d.type===1?h=new d.ctor(o,d.name,d.strings,this,e):d.type===6&&(h=new _r(o,this,e)),this._$AV.push(h),d=a[++l]}s!==d?.index&&(o=pt.nextNode(),s++)}return pt.currentNode=ut,i}p(e){let t=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(e,a,t),t+=a.strings.length-2):a._$AI(e[t])),t++}},Lt=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,a,i){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=a,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=mt(this,e,t),Ca(e)?e===c||e==null||e===""?(this._$AH!==c&&this._$AR(),this._$AH=c):e!==this._$AH&&e!==le&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Vn(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==c&&Ca(this._$AH)?this._$AA.nextSibling.data=e:this.T(ut.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:a}=e,i=typeof a=="number"?this._$AC(e):(a.el===void 0&&(a.el=Aa.createElement(Gn(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===i)this._$AH.p(t);else{let o=new wr(i,this),s=o.u(this.options);o.p(t),this.T(s),this._$AH=o}}_$AC(e){let t=Zn.get(e.strings);return t===void 0&&Zn.set(e.strings,t=new Aa(e)),t}k(e){Gi(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,a,i=0;for(let o of e)i===t.length?t.push(a=new r(this.O(Ta()),this.O(Ta()),this,this.options)):a=t[i],a._$AI(o),i++;i<t.length&&(this._$AR(a&&a._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let a=Hn(e).nextSibling;Hn(e).remove(),e=a}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ft=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,a,i,o){this.type=1,this._$AH=c,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=o,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=c}_$AI(e,t=this,a,i){let o=this.strings,s=!1;if(o===void 0)e=mt(this,e,t,0),s=!Ca(e)||e!==this._$AH&&e!==le,s&&(this._$AH=e);else{let l=e,d,h;for(e=o[0],d=0;d<o.length-1;d++)h=mt(this,l[a+d],t,d),h===le&&(h=this._$AH[d]),s||=!Ca(h)||h!==this._$AH[d],h===c?e=c:e!==c&&(e+=(h??"")+o[d+1]),this._$AH[d]=h}s&&!i&&this.j(e)}j(e){e===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},yr=class extends ft{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===c?void 0:e}},xr=class extends ft{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==c)}},$r=class extends ft{constructor(e,t,a,i,o){super(e,t,a,i,o),this.type=5}_$AI(e,t=this){if((e=mt(this,e,t,0)??c)===le)return;let a=this._$AH,i=e===c&&a!==c||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,o=e!==c&&(a===c||i);i&&this.element.removeEventListener(this.name,this,a),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},_r=class{constructor(e,t,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){mt(this,e)}},Yn={M:Vi,P:Ne,A:Qi,C:1,L:Jn,R:wr,D:Vn,V:mt,I:Lt,H:ft,N:xr,U:$r,B:yr,F:_r},Pb=Zi.litHtmlPolyfillSupport;Pb?.(Aa,Lt),(Zi.litHtmlVersions??=[]).push("3.3.3");var D=(r,e,t)=>{let a=t?.renderBefore??e,i=a._$litPart$;if(i===void 0){let o=t?.renderBefore??null;a._$litPart$=i=new Lt(e.insertBefore(Ta(),o),o,void 0,t??{})}return i._$AI(r),i};var Yi=globalThis,w=class extends Fe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=D(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return le}};w._$litElement$=!0,w.finalized=!0,Yi.litElementHydrateSupport?.({LitElement:w});var Mb=Yi.litElementPolyfillSupport;Mb?.({LitElement:w});(Yi.litElementVersions??=[]).push("4.2.2");var tl={showMore:"Show more",showLess:"Show less",timerLeft:"{time} left",timerEnded:"Time has ended",offline:"You are offline. The app saves your changes when the connection is back.",backOnline:"Back online",qrCode:"QR code",play:"Play",playMedia:"Play: {label}",cropFrame:"Crop area",cropHelp:"The arrow keys move the picture. Plus and minus zoom. Zero resets the crop. Shift makes the steps larger. A click in the picture moves the centre of the crop there.",cropHelpFree:"The arrow keys move the crop. Shift and the arrow keys change its width or height. Plus and minus zoom the picture behind the crop. Zero selects the whole picture.",cropStatusFree:"Crop of {width} by {height} pixels, {x} pixels from the left and {y} pixels from the top.",cropStatus:"Zoom {zoom} percent. The centre of the crop is {x} percent from the left and {y} percent from the top.",close:"Close",dismiss:"Dismiss",options:"Options",loading:"Loading\u2026",more:"More",selectAll:"Select all",loadingMore:"Loading more\u2026",remove:"Remove",removeItem:"Remove {item}",removed:"Removed",restore:"Restore",restoreItem:"Restore {item}",viewItem:"View {item}",selectItem:"Select {item}",attachmentUploading:"Uploading\u2026",attachmentFailed:"Cannot attach the file.",notifications:"Notifications",toastsMore:{one:"{count} more notification",other:"{count} more notifications"},avatar:"Avatar",logo:"Logo",moreCount:{one:"Show {count} more person",other:"Show {count} more people"},morePeople:"More people",presence_online:"online",presence_away:"away",presence_busy:"busy",presence_offline:"offline",avatarActive:"active",progress:"Progress",progressAmount:"{value} of {max}",progressEta:"About {time} left",breadcrumb:"Breadcrumb",sites:"Sites",footerLegal:"Legal",required:"required",optional:"optional",selectRequired:"Select an item in the list.",selectOption:"Select one of these options.",invalidValue:"Enter a valid value.",checkRequired:"Select this option to continue.",emailInvalid:"Enter an email address, for example name@example.com.",urlInvalid:"Enter a web address, for example https://example.com.",patternInvalid:"Enter the value in the requested format.",textTooShort:{by:"min",one:"Enter at least {min} character.",other:"Enter at least {min} characters."},textTooLong:{by:"max",one:"Enter at most {max} character.",other:"Enter at most {max} characters."},valueUnderflow:"Enter {min} or more.",valueOverflow:"Enter {max} or less.",stepInvalid:"Enter a valid value, for example {low} or {high}.",checkAtLeastOne:"Check at least one option.",checkAtLeast:{by:"min",one:"Check at least {min} option.",other:"Check at least {min} options."},checkAtMost:{by:"max",one:"Check at most {max} option.",other:"Check at most {max} options."},errorSummaryHeading:"There is a problem",errorSummaryEntry:"{label}: {message}",dialog:"Dialog",confirm:"Confirm",cancel:"Cancel",imageViewer:"Image viewer",imageEditor:"Image editor",editorCrop:"Crop",editorAdjust:"Adjust",editorFilters:"Filters",editorZoomIn:"Zoom in",editorZoomOut:"Zoom out",editorSize:"{width} \xD7 {height}",editorLight:"Light",editorColour:"Colour",editorEffects:"Effects",editorHighlights:"Highlights",editorShadows:"Shadows",editorWarmth:"Warmth",editorVignette:"Vignette",editorBefore:"Before",editorAfter:"After",editorFilterOriginal:"Original",editorFilterVivid:"Vivid",editorFilterWarm:"Warm",editorFilterCool:"Cool",editorFilterFade:"Fade",editorFilterVintage:"Vintage",editorFilterMono:"Mono",editorFilterNoir:"Noir",editorTool:"Tool",editorCompare:"Compare",editorCompareEdited:"Edited",editorCompareSlider:"Divider",editorCompareSide:"Side by side",editorFormat:"Format",editorFormatFree:"Free",editorFormatSquare:"Square",editorRotateLeft:"Rotate left",editorRotateRight:"Rotate right",editorFlipX:"Flip horizontally",editorFlipY:"Flip vertically",editorStraighten:"Straighten",editorBrightness:"Brightness",editorContrast:"Contrast",editorSaturation:"Saturation",editorUndo:"Undo",editorRedo:"Redo",editorReset:"Reset",editorResetCrop:"Reset the crop",editorResetFilters:"Remove the filter",editorResetAdjust:"Reset the adjustments",editorResetFocus:"Reset the focus",editorFocus:"Focus",editorFocusX:"From the left",editorFocusY:"From the top",editorFocusHint:"Put the point on the part of the picture that every crop shows.",editorFocusHelp:"The arrow keys move the focus. Shift and the arrow keys move it further. A click in the picture sets the focus there.",editorFormatOriginal:"Original",editorSwapRatio:"Swap width and height",editorStrength:"Strength",editorTarget:"Crop for",editorTargetPicture:"Main",editorAuto:"Follows the focus",editorFollowFocus:"Follow the focus",editorTurn:"Rotate and flip",editorHold:"Hold to see the original",imageCompare:"Image comparison",compareBefore:"Before",compareAfter:"After",compareDivider:"Divider between {before} and {after}",compareShown:"{item}: {percent}",compareShow:"Picture to show",compareZoomHelp:"Plus and Minus zoom. The 0 key shows the whole picture. The arrow keys pan.",previousImage:"Previous image",nextImage:"Next image",zoomIn:"Zoom in",zoomOut:"Zoom out",zoomFit:"Fit to view",zoomActual:"Actual size",zoomLevel:"Zoom level",zoom:"Zoom",zoomAtMax:"The zoom is at its largest level.",zoomAtMin:"The zoom is at its smallest level.",zoomInvalid:"Enter a valid zoom level in percent.",imageError:"Cannot load the image.",pictureRetry:"Try again",imageCounter:"{index} of {total}",openImage:"Open image {index}",video:"Video",pause:"Pause",mute:"Mute",captions:"Captions",fullscreen:"Full screen",exitFullscreen:"Exit full screen",videoSeek:"Position",videoTime:"{current} of {duration}",videoError:"Cannot play the video.",audio:"Audio",audioWaveform:"Waveform",audioEmpty:"No sound",audioMark:"{label}: {from} to {to}",audioMarkAt:"{label}: at {from}",audioError:"Cannot play the sound.",audioLevel:"Level",audioQuiet:"Too quiet",audioGood:"Good",audioLoud:"Too loud",recorder:"Recorder",recordStart:"Record",recordAgain:"Record again",recordStop:"Stop",recordReady:"Ready",recordStarting:"Waiting for the microphone\u2026",recordRefused:"No access to the microphone",recordRefusedHint:"Allow the microphone for this page in the settings of the browser. Then record again.",recordSoon:"Get ready",recordOn:"Recording",recordRecorded:"Recorded",recordChecking:"Checking\u2026",recordAccepted:"Accepted",recordRejected:"Not accepted",recordTake:"Take {take}",recordTakeOf:"Take {take} of {takes}",chooseDate:"Select date",previousMonth:"Previous month",nextMonth:"Next month",previousYear:"Previous year",nextYear:"Next year",today:"Today",selectMonthYear:"Select month and year",dateUnderflow:"Select {date} or later.",dateOverflow:"Select {date} or earlier.",dateInvalid:"Enter a valid date.",previousYears:"Earlier years",nextYears:"Later years",dateFormatDay:"dd",dateFormatMonth:"mm",dateFormatYear:"yyyy",rangeStartDate:"start date",rangeEndDate:"end date",rangeStartChosen:"Start date {date}. Now select the end date.",rangeChosen:"Selected: {range}",chooseDateRange:"Select date range",dateRangeInvalid:"Enter a start date and an end date.",calendarLegend:"Legend",calendarMonthMoveInstructions:"To move the event, press {keys}. Choose the day with the arrow keys and press Enter.",calendarWeekMoveInstructions:"To move the event, press {keys}. Choose the time with the arrow keys and press Enter. To change the end, use Shift and the up or down arrow.",calendarMovePickedUp:"{item} picked up. Choose the new time with the arrow keys.",calendarMoveTarget:"{item}, {when}.",calendarMoved:"{item} moved to {when}.",calendarMoveCancelled:"Move cancelled. {item} stays at its time.",dateRangeRelativeInvalid:"Enter two dates or a relative range such as now-15m to now.",dateRangeOrder:"The start must be before the end.",recentRanges:"Recent",startTime:"Start time",endTime:"End time",cascadeColumn:"Level {n}",cascadeBack:"Back",transferAvailable:"Available",transferChosen:"Added",transferAdd:"Add selected",transferAddAll:"Add all",transferRemove:"Remove selected",transferRemoveAll:"Remove all",transferMoveUp:"Move up",transferMoveDown:"Move down",transferMoved:{one:"{label} moved to {list}",other:"{count} items moved to {list}"},transferReordered:"{label} moved to position {position} of {count}",weekView:"Week view",weekPrevious:"Previous week",weekNext:"Next week",eventsMore:{one:"+{count} more",other:"+{count} more"},eventsMoreLabel:{one:"Show {count} more event, {date}",other:"Show {count} more events, {date}"},eventCount:{one:"{count} event",other:"{count} events"},allDay:"All day",noEvents:"No events",chooseMonth:"Select month",chooseWeek:"Select week",monthInvalid:"Enter a valid month.",weekInvalid:"Enter a valid week.",monthUnderflow:"Select {month} or later.",monthOverflow:"Select {month} or earlier.",weekUnderflow:"Select {week} or later.",weekOverflow:"Select {week} or earlier.",weekOfYear:"Week {week}, {year}",dateFormatWeek:"ww",timeHours:"Hours",timeMinutes:"Minutes",timeSeconds:"Seconds",timeDayPeriod:"AM/PM",timeEmpty:"empty",timeInvalid:"Enter a complete time.",timeUnderflow:"Select {time} or later.",timeOverflow:"Select {time} or earlier.",timeStep:"Select a valid time, for example {time}.",durationUnderflow:"Enter {duration} or more.",durationOverflow:"Enter {duration} or less.",durationStep:"Enter a valid duration, for example {duration}.",chooseColor:"Select colour",colorPicker:"Colour picker",colorArea:"Saturation and brightness",colorArea2d:"2D slider",colorAreaValue:"saturation {saturation}, brightness {brightness}",hue:"Hue",alpha:"Opacity",colorValue:"Colour value",colorFormat:"Colour format",colorSwatches:"Swatches",colorSwatch:"Colour {value}",eyedropper:"Select a colour on the screen",noColor:"No colour",colorRequired:"Select a colour.",colorInvalid:"Enter a valid colour.",moreInformation:"More information",carousel:"Carousel",slideOf:"Slide {n} of {m}",slidesOf:"Slides {from} to {to} of {m}",slides:"Slides",previousSlide:"Previous slide",nextSlide:"Next slide",goToSlide:"Go to slide {n}",pauseSlides:"Pause automatic slide show",playSlides:"Start automatic slide show",rating:"Rating",ratingOf:"{value} of {max}",ratedOf:"Rated {value} out of {max}",codeCharacter:"Character {n} of {m}",resizeSheet:"Drag or tap to resize. Drag down to close.",moveWindow:"Move window",resizeWindow:"Resize window",share:"Share",copyLink:"Copy link",linkCopied:"Link copied",backToTop:"Back to top",switchOn:"On",switchOff:"Off",week:"Week",weekNumber:"Wk",weekNumberOf:"Week {n}",tabs:"Tabs",menu:"Menu",tabClose:"Close {item}",tabCloseHint:"Press Delete to close",menuItemRemove:"Remove {item}",menuItemRemoveHint:"Press Delete to remove",tabDot:"New activity",chipGroupMore:{one:"+{count} more",other:"+{count} more"},chipGroupLess:"Show less",buttonCount:"{count} new",buttonDot:"New activity",contextMenu:"Context menu",collapseSidebar:"Collapse sidebar",expandSidebar:"Expand sidebar",openNavigation:"Open navigation",closeNavigation:"Close navigation",skipToContent:"Skip to content",mainNavigation:"Main navigation",sidePanel:"Side panel",closePanel:"Close panel",resizePanel:"Resize side panel",navPanel:"Navigation panel",showNavPanel:"Show navigation panel",hideNavPanel:"Hide navigation panel",resizeNavPanel:"Resize navigation panel",navGroupToggle:"{label} items",menuFilter:"Filter",menuNoMatches:"No matches",menuBar:"Menu bar",tableOfContents:"On this page",tabAdd:"Add tab",splitBack:"Back",openSearch:"Search",searchShortcut:"Go to search",alertInfo:"Information",alertSuccess:"Success",alertWarning:"Warning",alertAttention:"Needs your attention",alertDanger:"Error",resizePane:"Resize pane {index}",resizeColumn:"Resize column {index}",resizeRow:"Resize row {index}",keypadAdd:"New key on place {place}",keypadChange:"Change {key}",keypadDelete:"Delete {key}",keyboardShortcuts:"Keyboard shortcuts",keyCtrl:"Ctrl",keyAlt:"Alt",keyShift:"Shift",keyMeta:"Win",keyEnter:"Enter",keyEscape:"Esc",keySpace:"Space",keyTab:"Tab",keyBackspace:"Backspace",keyDelete:"Del",keyCommand:"Command",keyOption:"Option",keyControl:"Control",shortcutPlaceholder:"Press the keys",shortcutRequired:"Press the keys for the shortcut.",shortcutSet:"Shortcut: {keys}",shortcutRemoved:"Shortcut removed",shortcutNeedsModifier:"Hold {keys} while you press the key.",shortcutKeyUnusable:"A shortcut cannot contain this key. Press another key.",meter:"Meter",edit:"Edit",editItem:"Edit {item}",unsavedHeading:"Discard changes?",unsavedMessage:"You have unsaved changes.",discardChanges:"Discard",keepEditing:"Keep editing",maskIncomplete:"Enter the complete value.",stepProgress:"Step {current} of {total}",stepBack:"Back",stepNext:"Next",stepSubmit:"Submit",searchFilters:{one:"{count} filter",other:"{count} filters"},searchQualifiers:"Qualifiers",searchSuggestions:"Suggestions",save:"Save",valueRequired:"Enter a value.",actionFailed:"Cannot complete the action.",decrease:"Decrease",increase:"Increase",clear:"Clear",showPassword:"Show password",characterCount:"{count} / {max}",characterCountLabel:({max:r})=>r===""?{one:"{count} character",other:"{count} characters"}:"{count} of {max} characters",charactersLeft:{one:"{left} character left",other:"{left} characters left"},valuesAtMost:{by:"max",one:"Enter at most {max} value.",other:"Enter at most {max} values."},valueCountLabel:({max:r})=>r===""?{one:"{count} value",other:"{count} values"}:"{count} of {max} values",valuesLeft:{one:"{left} value left",other:"{left} values left"},comboboxLoading:"Loading\u2026",comboboxNoResults:"No results",comboboxResults:{one:"{count} result",other:"{count} results"},comboboxSelected:"Selected: {items}",comboboxAdd:"Add \u201C{query}\u201D",rangeStart:"Minimum",rangeEnd:"Maximum",chartShowTable:"Show as table",chartShowChart:"Show as chart",chartData:"Chart data",chartLegend:"Legend",chartLegendLast:"Show another series before you hide this one.",chartCategory:"Category",chartValue:"Value",chartTotal:"Total",chartShare:"Share",chartReference:"Reference",chartNoData:"No data",chartMark:"{category}, {series}: {value}",chartNoValue:"no value",chartCategoryDetail:"{category}, {detail}",chartTrend:"Trend",chartSummary:"{label}: minimum {min}, maximum {max}, last {last}",chartRange:"Range",chartCount:"Count",chartMarkAt:"{label} at {value}",chartMarkRange:"{label} from {from} to {to}",chartPrevious:"Previous period",chartChange:"Change",chartBetter:"{change} better",chartWorse:"{change} worse",chartSummaryBridge:{one:"{label}: from {first} to {last} in one step.",other:"{label}: from {first} to {last} in {count} steps. Largest step: {top} ({change}).",by:"count"},diagramError:"Cannot draw the diagram: {message}",diagramZoom:"Enlarge the diagram: {title}",diagramSignYes:"yes, available",diagramSignPartly:"in part",diagramSignNo:"no, missing",diagramSignUnknown:"not known",diagramSignDot:"present",diagramSignRing:"planned",diagramSignPage:"in the page",diagramSignPanel:"in a panel next to the page",diagramSignBoth:"both",diagramSignForm:"in a form or dialog",diagramSignBar:"in the bar over the page",diagramSignNav:"in the navigation beside the page",diagramSignDocheader:"in the head of a module",diagramSignAny:"in the editing interface, filled for each case",diagramNew:"NEW",diagramChanged:"CHANGED",chartResetZoom:"Reset zoom",chartSelectionStart:"Range starts at {from}. Move to the end, then press Enter.",chartSelectionRange:"Range {from} to {to}. Press Enter to apply or Escape to cancel.",chartZoomed:"Showing {from} to {to}",chartSize:"Size",chartGroup:"Group",chartPoint:"{group}{x}, {y}",chartLess:"Less",chartMore:"More",chartDay:"{date}: {value}",chartDate:"Date",chartStatus:"Status",chartDetail:"Detail",chartStatusSuccess:"Success",chartStatusWarning:"Warning",chartStatusDanger:"Failure",chartStatusNeutral:"No data",chartCell:"{label}, {status}",chartSummaryUp:"{label} rose from {first} to {last} between {from} and {to}. Highest: {max} ({maxAt}).",chartSummaryDown:"{label} fell from {first} to {last} between {from} and {to}. Highest: {max} ({maxAt}).",chartSummaryBetter:"{label} improved from {first} to {last} between {from} and {to}. Best: {best} ({bestAt}).",chartSummaryWorse:"{label} worsened from {first} to {last} between {from} and {to}. Best: {best} ({bestAt}).",chartSummaryFlat:"{label} did not change. It was {last} between {from} and {to}.",chartSummaryCategories:{one:"{label}: one category, {top} with {max}.",other:"{label}: {count} categories. Highest: {top} ({max}). Lowest: {bottom} ({min}).",by:"count"},chartSummaryLayers:{one:"{label}: one layer, {top}. Total {first} at the start, {last} at the end.",other:"{label}: {count} layers. Largest: {top} ({share}). Total {first} at the start, {last} at the end.",by:"count"},chartSummaryPoints:{one:"{label}: one point.",other:"{label}: {count} points. {xLabel} from {xMin} to {xMax}, {yLabel} from {yMin} to {yMax}.",by:"count"},chartSummaryCells:{one:"{label}: one cell.",other:"{label}: {count} cells. Highest: {max} ({maxAt}). Lowest: {min} ({minAt}).",by:"count"},chartSummaryDays:{one:"{label}: one day with data, {total} in total.",other:"{label}: {total} on {count} days between {from} and {to}. Busiest day: {maxAt} ({max}).",by:"count"},chartSummaryTracker:{one:"{label}: one entry, {status}.",other:"{label}: {share} {status} in {count} entries. Latest: {latest}.",by:"count"},chartSummaryCompare:"Compared with {previous}: {change}.",chartPart:"{label}: {value} ({share})",chartStage:"Stage",chartFunnelStep:"Conversion from the previous stage",chartFunnelOverall:"Conversion from the first stage",chartFunnelFirst:"{stage}: {value}",chartFunnelMark:"{stage}: {value}, {step} of the previous stage, {overall} of the first stage",chartSummaryFunnel:{one:"{label}: one stage with {first}.",other:"{label}: {count} stages from {first} ({from}) to {last} ({to}). Overall conversion: {overall}. Largest drop: {drop} at {dropAt}.",by:"count"},chartSummaryMarks:"Marked: {marks}.",chartValueUnit:"{value} {unit}",chartBulletAbove:"{deviation} above",chartBulletBelow:"{deviation} below",chartBulletEqual:"the same",chartBulletBand:"Typical range",chartBulletRange:"{from} to {to}",chartBulletDeviation:"Deviation",chartBulletSummaryValue:"{label} {value}",chartBulletSummary:"{label} {value}, {reference} {target}, {deviation}",chartBulletSummaryBand:"{label} {value}, {reference} {target}, {deviation}. {band}: {from} to {to}",statUp:"Up",statDown:"Down",statFlat:"No change",deltaUp:"Up {value}",deltaDown:"Down {value}",deltaNew:"New",deltaRank:"#{rank}",deltaRankUp:{one:"Rank {to}, up one place from rank {from}",other:"Rank {to}, up {count} places from rank {from}",by:"count"},deltaRankDown:{one:"Rank {to}, down one place from rank {from}",other:"Rank {to}, down {count} places from rank {from}",by:"count"},deltaRankSame:"Rank {to}, no change",deltaRankNew:"Rank {to}, new",deltaRankTier:"{rank}, in the top {tier}",collapsePanel:"Collapse panel",expandPanel:"Expand panel",content:"Content",folderBrowserTrail:"Current folder",folderBrowserRoot:"Root folder",folderBrowserHidden:"Show the folders of the path",folderBrowserUp:"Up to \u201C{folder}\u201D",folderBrowserPlaces:"Go to",folderBrowserNoMatches:"No folder matches \u201C{filter}\u201D.",folderBrowserPickItem:"Use {name}",folderBrowserNew:"New folder",folderBrowserName:"Folder name",folderBrowserCreate:"Create folder \u201C{name}\u201D",folderBrowserCreating:"Creating folder\u2026",folderBrowserNameEmpty:"Enter a name for the folder.",folderBrowserNameDots:"Enter a name other than \u201C.\u201D or \u201C..\u201D.",folderBrowserNameSlash:"Enter a name without \u201C/\u201D and \u201C\\\u201D.",folderBrowserList:"Folders in {folder}",folderBrowserEmpty:"This folder contains no folders.",details:"Details",table:"Table",tableSortedAscending:"Sorted by {column}, ascending",tableSortedDescending:"Sorted by {column}, descending",tableSelectRow:"Select {row}",tableSelectAll:"Select all rows",tableSelection:"Selection",tableExpandRow:"Expand row",tableCollapseRow:"Collapse row",tableExpandGroup:"Expand {group}",tableCollapseGroup:"Collapse {group}",tableResizeColumn:"Resize column {column}",tableColumnWidth:"{width} pixels",tableColumnWider:"Wider",tableColumnNarrower:"Narrower",tableColumnReset:"Reset width",tableFilterColumn:"Filter {column}",tableFilterColumnActive:"Filter {column} (active)",tableFilterApply:"Apply",tableFilterClear:"Clear filter",filtersActive:{"=0":"No filters active",one:"{count} filter active",other:"{count} filters active"},filterBarLabel:"Active filters",filterBarClear:"Clear all",tableColumnMenu:"Options for {column}",tableSortAscending:"Sort ascending",tableSortDescending:"Sort descending",tableSortBy:"Sort by",tablePinStart:"Pin to start",tablePinEnd:"Pin to end",tableUnpin:"Unpin",tableMoveLeft:"Move left",tableMoveRight:"Move right",tableHideColumn:"Hide column",tableColumns:"Columns",tableResetColumns:"Reset columns",tableColumnHidden:"{column} hidden",tableColumnShown:"{column} shown",tableColumnPinned:"{column} pinned",tableColumnUnpinned:"{column} unpinned",tableColumnsReset:"Columns reset",tableOrder:"Order",tableCopiedRows:{one:"{count} row copied",other:"{count} rows copied"},tableCellChanged:"{column} changed to {value}",tableYes:"Yes",tableNo:"No",tableRecommended:"Recommended",selectedCount:"{count} selected",opensInNewTab:"(opens in a new tab)",opensInNewTabNamed:"{label} (opens in a new tab)",unread:"Unread",editModeOn:"Edit mode on",editModeOff:"Edit mode off",listSearchPlaceholder:"Search",listSearchLabel:"Search",listSearchResults:{one:"{count} option",other:"{count} options"},listSearchNone:"No options found",listSearchReset:"Reset",listSearchApply:"Apply",clearSelection:"Clear selection",selectionActions:"Actions for the selection",commandPalette:"Command palette",openCommandPalette:"Open command palette",commandPlaceholder:"Search or run a command",commandResults:"Results",commandNoResults:"No results",commandNoResultsFor:"No results for \u201C{query}\u201D",commandResultCount:{one:"{count} result",other:"{count} results"},commandRecent:"Recent",commandNavigate:"to navigate",commandSelect:"to select",commandClose:"to close",stepDone:"completed",stepCurrent:"current",stepPending:"pending",stepError:"failed",stepSkipped:"skipped",stepCancelled:"cancelled",stepOutput:"Output",taskPending:"queued",taskRunning:"running",taskWaiting:"waiting for you",taskDone:"done",taskError:"failed",taskSkipped:"skipped",taskCancelled:"cancelled",pagination:"Pagination",previousPage:"Previous",nextPage:"Next",pagerLabel:"More pages",periodNavLabel:"Period navigation",periodPrevious:"Previous period",periodNext:"Next period",periodCurrent:"Current period",pageNumber:"Page {page}",pageOf:"Page {page} of {pages}",paginationSummary:"{from}\u2013{to} of {total}",paginationEmpty:"No items",copy:"Copy",copied:"Copied",copyFailed:"Cannot copy.",copyItem:"Copy {item}",copyItemLabel:"{label}: {item}",copyByHandHeading:"Copy the text",copyByHandLabel:"Text to copy",copyByHandKeys:"The browser does not let the page copy. Press {keys} to copy the selected text.",copyByHandTouch:"The browser does not let the page copy. Touch and hold the selected text, then select Copy.",copyByHandDone:"Done",jsonCopyValue:"Copy value",jsonCopyPath:"Copy path",jsonShowText:"Show as text",jsonEntries:{by:"n",one:"{count} entry",other:"{count} entries"},jsonItems:{by:"n",one:"{count} item",other:"{count} items"},jsonShowMore:"Show {count} more",jsonInvalid:"Not valid JSON",jsonSearch:"Search keys and values",jsonMatches:{by:"n","=0":"No matches",one:"{count} match",other:"{count} matches"},jsonMatchOf:"{index} of {count}",jsonPreviousMatch:"Previous match",jsonNextMatch:"Next match",jsonOnlyMatches:"Show only matches",jsonExpandAll:"Expand all",jsonCollapseAll:"Collapse all",jsonCopyAll:"Copy all",jsonView:"View",jsonViewTree:"Tree",jsonViewRaw:"Raw",jsonValueView:"View of the value",jsonViewFormatted:"Formatted",jsonViewText:"Text",jsonViewTable:"Table",jsonSelected:"Selected value",jsonCharacters:{by:"n",one:"{count} character",other:"{count} characters"},fileDropPrompt:"Drop a file here or",fileDropPromptMany:"Drop files here or",fileBrowse:"select a file",fileBrowseMany:"select files",fileBrowseFolder:"select a folder",fileDropPromptFolders:"Drop files or folders here or",fileList:"Selected files",fileRequired:"Select a file.",fileTooLarge:"{name} is larger than {max}.",fileRetryItem:"Retry {item}",fileCount:{one:"{count} file",other:"{count} files"},fileCountOf:{by:"max",one:"{count} of {max} file",other:"{count} of {max} files"},fileRemoveAll:"Remove all",fileAdd:"Add",fileReplace:"Replace",fileMoveItem:"{position}: Move {item}",filesLeftOut:{one:"Cannot add {count} file. Remove a file to add this one.",other:"Cannot add {count} files. Remove files to add them."},filesSelected:{"=0":"No file selected",one:"{count} file selected",other:"{count} files selected"},sortableInstructions:"Press Space or Enter to pick up the item. Use the arrow keys to move it. Press Space or Enter to drop it, or Escape to cancel.",sortableHandle:"Move {item}",sortablePickedUp:"{item} picked up. Position {position} of {total}.",sortableMoved:"{item}, position {position} of {total}.",sortableMovedList:"{item}, in {list}, position {position} of {total}.",sortableDropped:"{item} dropped. Position {position} of {total}.",sortableDroppedList:"{item} dropped in {list}. Position {position} of {total}.",sortableCancelled:"Move cancelled. {item} is back at position {position} of {total}.",sortableMoveUp:"Move up",sortableMoveDown:"Move down",sortableMoveTop:"Move to top",sortableMoveBottom:"Move to bottom",sortableMoveToList:"Move to {list}",sortableListN:"list {n}",treeInstructionsMove:"To move the item, press {keys}. Choose a place with the arrow keys and press Enter.",treeInstructionsRename:"To rename the item, press F2.",treeInstructionsMoveRename:"To move the item, press {keys}. Choose a place with the arrow keys and press Enter. To rename it, press F2.",treeMovePickedUp:"{item} picked up. Choose a place with the arrow keys.",treeMoveBefore:"{item}, before {target}.",treeMoveAfter:"{item}, after {target}.",treeMoveInto:"{item}, into {target}.",treeMovedBefore:"{item} moved before {target}.",treeMovedAfter:"{item} moved after {target}.",treeMovedInto:"{item} moved into {target}.",treeMoveCancelled:"Move cancelled. {item} stays in its place.",treeRenameField:"New name for {item}",sizeWider:"Wider",sizeNarrower:"Narrower",sizeReset:"Reset size",sizeCollapse:"Collapse",sizeRestore:"Restore",panGroup:"Pan the image",panLeft:"Pan left",panRight:"Pan right",panUp:"Pan up",panDown:"Pan down",messageFromUser:"You",messageFromAssistant:"Assistant",messageFromSystem:"System",messageLabel:"{author}, {time}",messageSending:"Sending\u2026",messageWriting:"Writing\u2026",messageNotSent:"Not sent",messageRetry:"Retry",conversation:"Conversation",jumpToLatest:"Go to latest",newMessages:{one:"{count} new message",other:"{count} new messages"},pinnedPrompt:"Your message",composerLabel:"Message",composerSend:"Send",composerStop:"Stop",composerDictate:"Dictate",composerDictateStop:"Stop dictation",composerRecording:"Recording",composerCompletions:"Suggestions",diffNew:"new",diffDeleted:"deleted",diffRenamed:"renamed",diffRetry:"Try again",diffAdded:"added",diffRemoved:"removed",diffCounts:{by:"added",one:"{added} line added, {removed} removed",other:"{added} lines added, {removed} removed"},diffNoChanges:"No line changes",toolPending:"Pending",toolRunning:"Running",toolWaiting:"Waiting for you",toolDone:"Done",toolError:"Failed",toolDenied:"Denied",toolInput:"Input",toolOutput:"Result",toolGroupFailed:{one:"{count} step failed",other:"{count} steps failed"},approvalAllow:"Allow",approvalDeny:"Deny",approvalApproved:"You approved",approvalDenied:"You denied",reasoningBusy:"Thinking\u2026",reasoningDone:"Thought for {duration}",reasoningDoneNoTime:"Thoughts",sourceN:"Source {index}: {name}",sourceIndex:"Source {index}",footnoteN:"Footnote {number}",footnoteBack:"Go back to reference {label}",footnoteAsOf:"As of {date}",footnotes:"Footnotes",feedbackLabel:"Rate this answer",feedbackGood:"Good answer",feedbackBad:"Bad answer",branchesLabel:"Versions",branchPrevious:"Previous version",branchNext:"Next version",branchPosition:"{index} of {count}",branchFirst:"This is the first version",branchLast:"This is the last version",composerTokenAdded:"{label} added",composerTokenRemoved:"{label} removed",richTextToolbar:"Formatting",richTextBlock:"Text style",richTextParagraph:"Paragraph",richTextBold:"Bold",richTextItalic:"Italic",richTextCode:"Code",richTextLink:"Link",richTextHeading2:"Heading 2",richTextHeading3:"Heading 3",richTextQuote:"Quote",richTextBulletedList:"Bulleted list",richTextNumberedList:"Numbered list",richTextLinkAddress:"Link address",richTextLinkApply:"Apply link",richTextLinkRemove:"Remove link",richTextLinkInvalid:"Enter a web address, an email address or a path.",richTextRequired:"Enter some text.",richTextTooLong:{by:"max",one:"Enter at most {max} character.",other:"Enter at most {max} characters."},codeMarkedLines:"Marked lines: {lines}",codeLineRange:"{from} to {to}",proseMarkdownView:"Markdown view",proseMarkdownSource:"Source",proseMarkdownPreview:"Preview",stackInternalFrames:{one:"{count} internal frame",other:"{count} internal frames"},waterfallStep:"Step",waterfallTime:"Time",waterfallDuration:"Duration",waterfallRange:"from {from} to {to}",modelViewer:"3D view",modelViewerHelp:"Drag the model, or turn and tilt it with the arrow keys. Scroll or press Plus and Minus to zoom. Home resets the view.",modelViewerStepHelp:"Page Up and Page Down show the previous or next model.",modelLoading:"Loading the model\u2026",modelError:"Cannot load the model.",modelUnavailable:"Cannot show 3D models on this page.",modelCounter:"{index} of {total}",modelStatus:"{index} of {total} \xB7 {name}",previousModel:"Previous model",nextModel:"Next model",turnLeft:"Turn left",turnRight:"Turn right",tiltUp:"Tilt up",tiltDown:"Tilt down",resetView:"Reset view"},Pt=new Map,Xi=new Set,eo=()=>Xi.forEach(r=>r());function al(r,e){let t=r.toLowerCase();Pt.set(t,{...Pt.get(t),...e}),eo()}function Ob(r,e){let t=r.toLowerCase();Pt.set(t,{...e,...Pt.get(t)})}var rl=new Set,Dt=new Map;async function il(){return Dt.size?(await Promise.all(Dt.values()),!0):!1}var Ib=new Set,Xn=new Set,to=new Map;function S(r,e,t){Ob(r,t);let a=`${r}:${e}`;rl.add(a),Dt.delete(a)&&eo()}function Fb(r,e){let t=`${e}:${r}`;if(Ib.has(e)||rl.has(t)||Dt.has(t))return;let a=to.get(r)?.[e];a&&Dt.set(t,a().catch(i=>{Dt.delete(t),console.error(i)}))}function Nb(r){if(!(Xn.has(r)||!1)){Xn.add(r);for(let e of to.keys())Fb(e,r)}}var Hb=r=>[...to.values()].some(e=>r in e);function J(r){if(!1)return r.getAttribute?.("lang")||"en";let e=r;for(;e;){if(e instanceof Element){let t=e.getAttribute("lang");if(t)return t}e=e.parentNode??(e instanceof ShadowRoot?e.host:null)}return globalThis.document?.documentElement.lang||"en"}var el=new Map;function Bb(r,e){let t=el.get(r);if(!t){try{t=new Intl.PluralRules(r)}catch{t=new Intl.PluralRules("en")}el.set(r,t)}return t.select(e)}function Ub(r,e,t){let a=Number(t[r.by??"count"]);return Number.isFinite(a)?r[`=${a}`]??r[Bb(e,a)]??r.other:r.other}var Wb=new Set(["de","en"]),Tr=new Set,jb=new Set;function U(r,e,t={}){let a=r.toLowerCase(),i=a.split("-")[0];i!=="en"&&Nb(i),Wb.has(i)&&!Pt.has(i)&&!Tr.has(i)&&!Hb(i)&&(Tr.add(i),console.warn(`@bk2k/ui: the page is in "${i}", but its texts are not loaded. Add: import "@bk2k/ui/i18n/${i}.js";`));let o=[a,i,"en"].map(p=>[Pt.get(p)?.[e],p]).find(([p])=>p!==void 0);if(!o)return jb.add(e),Tr.has(`text:${e}`)||(Tr.add(`text:${e}`),console.warn(`@bk2k/ui: no loaded catalog contains the text "${e}" for "${r}". Import a catalog, for example: import "@bk2k/ui/i18n/en.js";`)),e;let[s,l]=o,d=typeof s=="function"?s(t):s;return(typeof d=="string"?d:Ub(d,l,t)).replace(/\{(\w+)\}/g,(p,u)=>String(t[u]??`{${u}}`))}typeof MutationObserver<"u"&&globalThis.document&&new MutationObserver(eo).observe(document.documentElement,{attributes:!0,attributeFilter:["lang"]});var C=class{host;update=()=>this.host.requestUpdate();constructor(e){this.host=e,e.addController(this)}hostConnected(){Xi.add(this.update)}hostDisconnected(){Xi.delete(this.update)}get locale(){return J(this.host)}t(e,t){return U(this.locale,e,t)}};al("en",tl);var za=[],Kb=new Set;function Cr(r,e){let t=za.indexOf(r);t>=0&&za.splice(t,1),e&&za.push(r);for(let a of[...Kb])a()}function ao(){for(let e=za.length-1;e>=0;e--){let t=za[e];if(t.isConnected&&t.matches(":modal"))return t}let r;for(let e of document.querySelectorAll("dialog"))e.matches(":modal")&&(r=e);return r}var Zb={polite:{pending:[]},assertive:{pending:[]}};function K(r,e={}){if(!r||typeof document>"u")return;let t=e.assertive?"assertive":"polite",a=Zb[t];if(!a.el){let l=a.el=document.createElement("div");l.setAttribute("aria-live",t),l.setAttribute("aria-atomic","true"),l.setAttribute("data-bk-announcer",t==="polite"?"":t),l.style.cssText="position:fixed;inline-size:1px;block-size:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;"}let i=a.el,o=ao()??document.body;i.parentNode!==o&&o.append(i);let s=a.pending.findIndex(l=>l.source===e.source);s>=0&&a.pending.splice(s,1),a.pending.push({text:r,source:e.source}),i.textContent="",clearTimeout(a.timer),a.timer=setTimeout(()=>{i.replaceChildren(...a.pending.map(l=>Object.assign(document.createElement("div"),{textContent:l.text}))),a.pending=[]},50)}var ro=`
  color: var(--bk-link-fg, var(--bk-accent-text));
  text-decoration: underline; text-decoration-color: var(--bk-link-underline, color-mix(in oklch, currentColor 35%, transparent));
  text-underline-offset: var(--bk-link-underline-offset, 0.15em);
  border-radius: var(--bk-link-radius, var(--bk-radius-sm)); outline: none;`,io="color: var(--bk-link-hover-fg, var(--bk-link-fg, var(--bk-accent-text))); text-decoration-color: currentColor;",oo="outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset);",Vb="[data-row-link], bk-breadcrumbs > a, bk-page-footer-column > a, bk-shell-sites > a",Ea=(r="")=>`:where(a[href]:not(${Vb})${r})`,ol=`
@layer bk.components {
  ${Ea()} {${ro}
  }
  @media (hover: hover) { ${Ea(":hover")} { ${io} } }
  ${Ea(":focus-visible")} { ${oo} }
  @media (forced-colors: active) { ${Ea()} { color: LinkText; } ${Ea(":focus-visible")} { outline-color: Highlight; } }
}
`;var sl=["#396ed6","#eb6834","#00a470","#c08204","#d86d96","#008300","#6250d6","#e34948"],Mt={accent:"oklch(0.55 0.2 264)",neutral:"oklch(0.55 0.006 286)",success:"oklch(0.58 0.15 150)",warning:"oklch(0.78 0.15 75)",danger:"oklch(0.58 0.2 25)",info:"oklch(0.6 0.13 235)"},Qb={distance:[4,12,32],light:{contact:[.07,.07,.08],ambient:[.04,.12,.2],highlight:[0,0,0]},dark:{contact:[.3,.35,.4],ambient:[.4,.55,.7],highlight:[0,.06,.08]}},oe=(r,e)=>`calc(${r} - ${e} * max(0, cos((h - 190) * 1deg)))`;function Gb(){let r=o=>o?`${o}px`:"0",e=(o,s)=>`light-dark(oklch(from var(--_bk-neutral) 0.2 c h / calc(${o} * var(--bk-shadow-strength))), oklch(from var(--_bk-neutral) 0.1 calc(c * 0.5) h / calc(${s} * var(--bk-shadow-strength))))`,{distance:t,light:a,dark:i}=Qb;return t.map((o,s)=>{let l=[`0 ${r(o/4)} ${r(o/2)} ${e(a.contact[s],i.contact[s])}`,`0 ${r(o)} ${r(o*2.5)} ${r(-o/2)} ${e(a.ambient[s],i.ambient[s])}`];return i.highlight[s]&&l.unshift(`inset 0 1px 0 light-dark(transparent, oklch(from var(--_bk-neutral) 1 0 h / calc(${i.highlight[s]} * min(1, var(--bk-shadow-strength)))))`),`    --bk-elev-${s+1}: ${l.join(", ")};`}).join(`
`)}var qa="calc(clamp(0, (c - 0.04) * 1000, 1) * (1 - var(--bk-accent-light)))",so=`calc(${qa} * clamp(0.5, l, ${oe(.56,.06)}) + (1 - ${qa}) * clamp(0.66, max(l, 1.13 - l), 0.92))`,no=r=>`oklch(from ${r} calc(${qa} + (1 - ${qa}) * 0.18) calc(c * 0.2 * (1 - ${qa})) h)`,Ot=r=>`calc(l + ${r} - ${2*r} * clamp(0, (0.6 - l) * 100, 1))`,It=r=>`oklch(from oklab(from ${r} l calc(a * 16) calc(b * 16)) l calc(c / 16) h)`;function Jb(){return sl.map((r,e)=>{let t=e+1,a=`var(--bk-hue-${t})`;return[`    --bk-hue-${t}-solid: light-dark(oklch(from ${a} clamp(0.38, l, ${oe(.5,.05)}) c h), oklch(from ${a} clamp(0.66, l, 0.8) c h));`,`    --bk-on-hue-${t}: light-dark(oklch(1 0 0), oklch(from ${a} 0.18 calc(c * 0.2) h));`,`    --bk-hue-${t}-soft: oklch(from var(--bk-hue-${t}-solid) calc(l + (0.85 - l) * var(--bk-tint)) calc(c * (1 + 0.2 * var(--bk-tint))) h / calc(0.12 * (1 + 0.8 * var(--bk-contrast)) * (1 + 1.15 * var(--bk-tint) * clamp(0, (0.62 - l) * 100, 1))));`,`    --bk-hue-${t}-text: light-dark(oklch(from ${a} calc(${oe(.46,.04)} - 0.05 * var(--bk-contrast)) c h), oklch(from ${a} 0.84 c h));`].join(`
`)}).join(`
`)}var kt=String.raw`
@layer bk.tokens {
  :root {
    color-scheme: light dark;
    --bk-tokens-loaded: yes;
    --bk-accent: ${Mt.accent};
    --bk-neutral: ${Mt.neutral};
    --bk-success: ${Mt.success};
    --bk-warning: ${Mt.warning};
    --bk-danger: ${Mt.danger};
    --bk-info: ${Mt.info};
${sl.map((r,e)=>`    --bk-hue-${e+1}: ${r};`).join(`
`)}
    --bk-shadow-strength: 1.5;
    --bk-surface-lift: 0.06;
    --bk-level: 0;
    --bk-bg-light: 0.985;
    --bk-bg-dark: 0.15;
    --bk-radius-scale: 1.4;
    --bk-space-scale: 1;
    --bk-section-scale: 1;
    --bk-type-fluid: 0;
    --bk-control-scale: 1;
    --bk-line-strength: 1;
    --bk-motion: 1;
    --bk-contrast: 0;
    --bk-tint: 0;
    --bk-control-shadow-strength: 1;
    --bk-line-translucent: 0;
    --bk-accent-light: 0;
    --bk-current-tint: 0;
    --bk-canvas-chroma: 0.35;
    --bk-field-fill: 0;
    --bk-glow-strength: 0;
    --bk-gradient: 0;
    --bk-gradient-angle: 120deg;
    --bk-font: "Inter Variable", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
    --bk-font-mono: "JetBrains Mono Variable", "JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    --bk-text-scale: 1;
    --bk-leading: 1.5;
    --bk-leading-tight: 1.25;
    --bk-leading-solid: 1;
    --bk-leading-display: 1.1;
    --bk-leading-heading: 1.25;
    --bk-leading-body: var(--bk-leading);
    --bk-tracking-display: -0.02em;
    --bk-tracking-heading: -0.02em;
    --bk-tracking-body: 0;
    --bk-tracking-label: 0.06em;
    --bk-measure-prose: 68ch;
    --bk-measure-lead: 56ch;
    --bk-measure-display: 24ch;
    --bk-measure-heading: 36ch;
    --bk-measure-subtitle: 76ch;
    --bk-measure-min: 16ch;
    --bk-weight-thin: 200;
    --bk-weight-light: 300;
    --bk-weight-regular: 400;
    --bk-weight-medium: 500;
    --bk-weight-semibold: 600;
    --bk-weight-bold: 700;
    --bk-weight-extrabold: 800;
    --bk-radius-full: 999px;
    --bk-border-width: 1px;
    --bk-indicator-width: 2px;
    --bk-target-min: 24px;
    --bk-safe-top: env(safe-area-inset-top, 0px);
    --bk-safe-bottom: env(safe-area-inset-bottom, 0px);
    --bk-safe-start: env(safe-area-inset-left, 0px);
    --bk-safe-end: env(safe-area-inset-right, 0px);
    --bk-keyboard-inset: 0px;
    --bk-loading-delay: 200ms;
    --bk-loading-min: 400ms;
    --bk-target-floor: 24px;
    --bk-count-size: 18px;
    --bk-count-padding: 5px;
    --bk-focus-width: 2px;
    --bk-focus-offset: 2px;
    --bk-disabled-opacity: 0.5;
    --bk-focus-offset-inset: -2px;
    --bk-blur-scrim: blur(3px);
    --bk-glass: blur(14px) saturate(1.4);
    --bk-ease: cubic-bezier(0.2, 0, 0, 1);
    --bk-ease-enter: cubic-bezier(0, 0, 0, 1);
    --bk-ease-exit: cubic-bezier(0.3, 0, 1, 1);
    --bk-ease-emphasized: cubic-bezier(0.05, 0.7, 0.1, 1);
    --bk-z-sticky: 10;
    --bk-z-dropdown: 100;
    --bk-width-page: 1200px;
    --bk-width-narrow: 720px;
    --bk-width-wide: 1440px;
    --bk-width-sidebar: 248px;
    --bk-width-panel: 320px;
    --bk-width-2xs: 8rem;
    --bk-width-xs: 10rem;
    --bk-width-sm: 12.5rem;
    --bk-width-md: 15rem;
    --bk-width-lg: 20rem;
    --bk-width-xl: 25rem;
    --bk-breakpoint-sm: 480px;
    --bk-breakpoint-md: 640px;
    --bk-breakpoint-lg: 960px;
    --bk-breakpoint-xl: 1200px;
    --bk-dialog-width-sm: 400px;
    --bk-dialog-width-md: 560px;
    --bk-dialog-width-lg: 800px;
    --bk-drawer-size-sm: 320px;
    --bk-drawer-size-md: 400px;
    --bk-drawer-size-lg: 560px;
    --bk-avatar-size-xs: 20px;
    --bk-avatar-size-sm: 24px;
    --bk-avatar-size-md: 32px;
    --bk-avatar-size-lg: 40px;
    --bk-avatar-size-xl: 56px;
    --bk-sheet-below: 40rem;
    --bk-popup-min-width: 180px;
    --bk-popup-width-sm: 280px;
    --bk-popup-width-md: 320px;
    --bk-popup-width-lg: 360px;
    --bk-popup-width-xl: 460px;
    --bk-popup-height-sm: 320px;
    --bk-popup-height-md: 360px;
    --bk-popup-height-lg: 480px;
    --bk-app-viewport-height: 100dvh;
    --bk-app-frame-width: none;
    --bk-app-sidebar-bg: transparent;
    --bk-app-centered-width: var(--bk-dialog-width-sm);
  }
  :root, [data-theme], [data-bk-scope], :is(:state(bk-scope)) {
    --_bk-neutral: ${It("var(--bk-neutral)")};
    --bk-text-2xs: round(calc(11px * var(--bk-text-scale)), 1px);
    --bk-text-xs: round(calc(12px * var(--bk-text-scale)), 1px);
    --bk-text-sm: round(calc(13px * var(--bk-text-scale)), 1px);
    --bk-text-md: round(calc(14px * var(--bk-text-scale)), 1px);
    --bk-text-lg: round(calc(16px * var(--bk-text-scale)), 1px);
    --bk-text-xl: round(calc(20px * var(--bk-text-scale)), 1px);
    --bk-text-2xl: round(calc(24px * var(--bk-text-scale)), 1px);
    --bk-text-3xl: round(calc(30px * var(--bk-text-scale)), 1px);
    --bk-type-display: round(clamp(calc(40px * var(--bk-text-scale)), calc(40px * var(--bk-text-scale) + var(--bk-type-fluid) * (2cqi - 10px * var(--bk-text-scale))), calc((40px + 12px * var(--bk-type-fluid)) * var(--bk-text-scale))), 1px);
    --bk-type-h1: round(clamp(calc(30px * var(--bk-text-scale)), calc(30px * var(--bk-text-scale) + var(--bk-type-fluid) * (1.8cqi - 10px * var(--bk-text-scale))), calc((30px + 10px * var(--bk-type-fluid)) * var(--bk-text-scale))), 1px);
    --bk-type-h2: round(clamp(calc(24px * var(--bk-text-scale)), calc(24px * var(--bk-text-scale) + var(--bk-type-fluid) * (1.5cqi - 8px * var(--bk-text-scale))), calc((24px + 11px * var(--bk-type-fluid)) * var(--bk-text-scale))), 1px);
    --bk-type-h3: var(--bk-text-xl);
    --bk-type-page: var(--bk-text-2xl);
    --bk-type-lead: var(--bk-text-lg);
    --bk-type-body: var(--bk-text-md);
    --bk-type-small: var(--bk-text-sm);
    --bk-heading-wrap: balance;
    --bk-body-wrap: pretty;
    --bk-type-eyebrow: var(--bk-text-xs);
    --bk-line-height-body: round(up, calc(var(--bk-leading-body) * 1em), 1px);
    --bk-line-height-tight: round(up, calc(var(--bk-leading-tight) * 1em), 1px);
    --bk-line-height-heading: round(up, calc(var(--bk-leading-heading) * 1em), 1px);
    --bk-line-height-display: round(up, calc(var(--bk-leading-display) * 1em), 1px);
    --bk-row-height: calc(32px * var(--bk-text-scale) * var(--bk-control-scale));
    --bk-radius-xs: calc(4px * var(--bk-radius-scale));
    --bk-radius-sm: calc(6px * var(--bk-radius-scale));
    --bk-radius-md: calc(8px * var(--bk-radius-scale));
    --bk-radius-lg: calc(12px * var(--bk-radius-scale));
    --bk-radius-xl: calc(16px * var(--bk-radius-scale));
    --bk-control-sm: max(round(calc(28px * var(--bk-text-scale) * var(--bk-control-scale)), 2px), var(--bk-target-floor));
    --bk-control-md: max(round(calc(36px * var(--bk-text-scale) * var(--bk-control-scale)), 2px), var(--bk-target-floor));
    --bk-control-lg: max(round(calc(44px * var(--bk-text-scale) * var(--bk-control-scale)), 2px), var(--bk-target-floor));
    --bk-icon-xs: round(calc(12px * var(--bk-text-scale)), 2px);
    --bk-icon-sm: round(calc(16px * var(--bk-text-scale)), 2px);
    --bk-icon-md: round(calc(20px * var(--bk-text-scale)), 2px);
    --bk-icon-lg: round(calc(24px * var(--bk-text-scale)), 2px);
    --bk-icon-xl: round(calc(32px * var(--bk-text-scale)), 2px);
    --bk-control-icon-sm: var(--bk-icon-sm);
    --bk-control-icon-md: var(--bk-icon-sm);
    --bk-control-icon-lg: var(--bk-icon-md);
    --bk-row-radius: var(--bk-radius-row, var(--bk-radius-sm));
    --bk-space-1: calc(4px * var(--bk-space-scale));
    --bk-space-5: calc(20px * var(--bk-space-scale));
    --bk-space-2: calc(8px * var(--bk-space-scale));
    --bk-space-6: calc(24px * var(--bk-space-scale));
    --bk-duration-fast: calc(120ms * var(--bk-motion));
    --bk-space-16: calc(64px * var(--bk-space-scale));
    --bk-space-10: calc(40px * var(--bk-space-scale));
    --bk-space-12: calc(48px * var(--bk-space-scale));
    --bk-space-3: calc(12px * var(--bk-space-scale));
    --bk-space-4: calc(16px * var(--bk-space-scale));
    --bk-duration: calc(200ms * var(--bk-motion));
    --bk-duration-slow: calc(320ms * var(--bk-motion));
    --bk-space-8: calc(32px * var(--bk-space-scale));
    --bk-space-2-5: calc(10px * var(--bk-space-scale));
    --bk-space-1-5: calc(6px * var(--bk-space-scale));
    --bk-space-0: calc(2px * var(--bk-space-scale));
    --bk-space-inline: var(--bk-space-2);
    --bk-space-cluster: var(--bk-space-2);
    --bk-space-lines: var(--bk-space-1);
    --bk-space-flow: var(--bk-space-4);
    --bk-space-components: var(--bk-space-6);
    --bk-space-section: round(min(calc(var(--bk-space-12) * var(--bk-section-scale)), max(var(--bk-space-12), 6cqi)), 1px);
    --bk-row-pad: var(--bk-space-2);
    --bk-row-pad-inline: var(--bk-space-2);
    --bk-row-gap: var(--bk-space-inline);
    --bk-row-spacing: var(--bk-space-0);
    --bk-base-light: min(1, calc(var(--bk-bg-light) + var(--bk-level) * (1 - var(--bk-bg-light))));
    --bk-base-dark: calc(var(--bk-bg-dark) + var(--bk-level) * var(--bk-surface-lift));
    --bk-canvas-tint: oklch(from ${It("var(--bk-canvas, oklch(from var(--_bk-neutral) l calc(c * 0.15) h))")} l calc(min(c, 0.035) * var(--bk-canvas-chroma)) h);
    --bk-ink-tint: oklch(from ${It("var(--bk-ink, oklch(from var(--_bk-neutral) l calc(c * 0.5) h))")} l min(c, 0.07) h);
    --bk-canvas-dark: oklch(from ${It("var(--bk-canvas, oklch(from var(--_bk-neutral) l calc(c * 0.5) h))")} l calc(min(c, calc(0.035 + 0.035 * var(--bk-dark-true, 0) + 0.4 * var(--bk-canvas-vivid, 0))) * (max(var(--bk-dark-true, 0), var(--bk-canvas-vivid, 0)) + (1 - max(var(--bk-dark-true, 0), var(--bk-canvas-vivid, 0))) * (1 - 0.8 * max(0, cos((h - 85) * 1deg))))) h);
    --bk-dark-text: oklch(from ${It("var(--bk-ink, oklch(from var(--_bk-neutral) l calc(c * 0.5) h))")} max(0.93, l) calc(min(c, 0.025) * (1 - 0.8 * max(0, cos((h - 85) * 1deg)))) h);
    --bk-dark-text-muted: oklch(from var(--_bk-neutral) max(calc(0.74 + 0.1 * var(--bk-contrast)), calc(var(--bk-base-dark) + 0.52)) calc(c * 0.8) h);
    --bk-bg: light-dark(oklch(from var(--bk-canvas-tint) var(--bk-base-light) c h), oklch(from var(--bk-canvas-dark) var(--bk-base-dark) c h));
    --bk-ground: var(--bk-bg);
    --bk-surface: light-dark(oklch(from var(--_bk-neutral) 1 0 h), oklch(from var(--bk-canvas-dark) calc(var(--bk-base-dark) + var(--bk-surface-lift)) min(calc(c * 1.2), calc(0.045 + max(0, c - 0.045) * var(--bk-canvas-vivid, 0))) h));
    --bk-surface-2: light-dark(oklch(from var(--bk-canvas-tint) calc(var(--bk-base-light) - 0.02) min(calc(c * 1.67), 0.025) h), oklch(from var(--bk-canvas-dark) calc(var(--bk-base-dark) + 0.08) min(calc(c * 1.3), calc(0.045 + max(0, c - 0.045) * var(--bk-canvas-vivid, 0))) h));
    --bk-surface-3: light-dark(oklch(from var(--bk-canvas-tint) calc(var(--bk-base-light) - 0.055) min(calc(c * 2.33), 0.03) h), oklch(from var(--bk-canvas-dark) calc(var(--bk-base-dark) + 0.13) min(calc(c * 1.5), calc(0.045 + max(0, c - 0.045) * var(--bk-canvas-vivid, 0))) h));
    --bk-surface-float: light-dark(oklch(from var(--_bk-neutral) 1 0 h), oklch(from var(--bk-canvas-dark) calc(var(--bk-base-dark) + 2 * var(--bk-surface-lift)) min(calc(c * 1.3), calc(0.045 + max(0, c - 0.045) * var(--bk-canvas-vivid, 0))) h));
    --bk-scrim: light-dark(oklch(from var(--_bk-neutral) 0.2 c h / 0.4), oklch(0 0 0 / 0.6));
    --bk-track: var(--bk-surface-3);
    --bk-count-bg: var(--bk-surface-3);
    --bk-count-fg: var(--bk-text-muted);
    --bk-count-selected-bg: var(--bk-accent-soft);
    --bk-count-selected-fg: var(--bk-accent-text);
    --bk-text-heading: light-dark(oklch(from ${It("var(--bk-ink, var(--bk-text))")} min(l, 0.3) min(c, 0.12) h), var(--bk-text));
    --bk-text: light-dark(oklch(from var(--bk-ink-tint) 0.22 min(calc(c * 1.6), 0.09) h), var(--bk-dark-text));
    --bk-text-muted: light-dark(oklch(from var(--_bk-neutral) min(calc(0.46 - 0.1 * var(--bk-contrast)), calc(var(--bk-base-light) - 0.525)) c h), var(--bk-dark-text-muted));
    --bk-text-faint: light-dark(oklch(from var(--_bk-neutral) min(calc(0.53 - 0.12 * var(--bk-contrast)), calc(var(--bk-base-light) - 0.455)) calc(c * 0.8) h), oklch(from var(--_bk-neutral) max(calc(0.64 + 0.14 * var(--bk-contrast)), calc(var(--bk-base-dark) + 0.5)) calc(c * 0.8) h));
    --bk-line-strength-used: calc(var(--bk-line-strength) + var(--bk-contrast) * max(0, 2 - var(--bk-line-strength)));
    --bk-line: light-dark(oklch(from var(--_bk-neutral) calc((var(--bk-base-light) - 0.075 * var(--bk-line-strength-used)) + (0.2 - (var(--bk-base-light) - 0.075 * var(--bk-line-strength-used))) * var(--bk-line-translucent)) calc(c * 0.35) h / calc(1 - var(--bk-line-translucent) * (1 - 0.075 * var(--bk-line-strength-used) / (var(--bk-base-light) - 0.2)))), oklch(from var(--_bk-neutral) calc((var(--bk-base-dark) + 0.14 * var(--bk-line-strength-used)) + (0.98 - (var(--bk-base-dark) + 0.14 * var(--bk-line-strength-used))) * var(--bk-line-translucent)) calc(c * 0.65) h / calc(1 - var(--bk-line-translucent) * (1 - 0.14 * var(--bk-line-strength-used) / (0.98 - var(--bk-base-dark))))));
    --bk-line-strong: light-dark(oklch(from var(--_bk-neutral) min(calc(0.64 - 0.14 * var(--bk-contrast)), calc(var(--bk-base-light) - 0.345)) calc(c * 0.7) h), oklch(from var(--_bk-neutral) max(calc(0.53 + 0.12 * var(--bk-contrast)), calc(var(--bk-base-dark) + 0.39)) calc(c * 0.8) h));
    --bk-line-mid: light-dark(oklch(from var(--_bk-neutral) calc((var(--bk-base-light) - 0.145 * var(--bk-line-strength-used)) + (0.2 - (var(--bk-base-light) - 0.145 * var(--bk-line-strength-used))) * var(--bk-line-translucent)) calc(c * 0.5) h / calc(1 - var(--bk-line-translucent) * (1 - 0.145 * var(--bk-line-strength-used) / (var(--bk-base-light) - 0.2)))), oklch(from var(--_bk-neutral) calc((var(--bk-base-dark) + 0.23 * var(--bk-line-strength-used)) + (0.98 - (var(--bk-base-dark) + 0.23 * var(--bk-line-strength-used))) * var(--bk-line-translucent)) calc(c * 0.8) h / calc(1 - var(--bk-line-translucent) * (1 - 0.23 * var(--bk-line-strength-used) / (0.98 - var(--bk-base-dark))))));
    --bk-scrollbar-thumb: var(--bk-line-mid);
    --bk-scrollbar-track: transparent;
    scrollbar-color: var(--bk-scrollbar-thumb) var(--bk-scrollbar-track);
    --bk-line-hover: light-dark(oklch(from var(--_bk-neutral) calc(var(--bk-base-light) - 0.3) calc(c * 0.8) h), oklch(from var(--_bk-neutral) calc(var(--bk-base-dark) + 0.34) calc(c * 0.8) h));
    --bk-model-part: light-dark(oklch(from var(--_bk-neutral) calc(var(--bk-base-light) - 0.21) calc(c * 0.6) h), oklch(from var(--_bk-neutral) calc(var(--bk-base-dark) + 0.45) calc(c * 0.6) h));
    --bk-line-ink: light-dark(oklch(from var(--_bk-neutral) 0.2 c h / calc(0.16 + 0.14 * var(--bk-contrast))), oklch(1 0 0 / calc(0.18 + 0.14 * var(--bk-contrast))));
    --bk-hover: light-dark(oklch(from var(--_bk-neutral) 0.2 c h / 0.05), oklch(1 0 0 / 0.06));
    --bk-thumb: oklch(1 0 0);
    --bk-pressed: light-dark(oklch(from var(--_bk-neutral) 0.2 c h / 0.1), oklch(1 0 0 / 0.11));
    --bk-selected: light-dark(oklch(from var(--_bk-neutral) 0.2 c h / 0.08), oklch(1 0 0 / 0.1));
    --bk-surface-glass: oklch(from var(--bk-surface) l c h / 0.78);
    --bk-media-backdrop: oklch(from var(--bk-canvas-dark) var(--bk-bg-dark) c h / 0.94);
    --bk-on-media: var(--bk-dark-text);
    --bk-on-media-muted: var(--bk-dark-text-muted);
    --bk-media-control-bg: oklch(from var(--bk-canvas-dark) calc(var(--bk-base-dark) + 2.5 * var(--bk-surface-lift)) min(calc(c * 1.3), calc(0.045 + max(0, c - 0.045) * var(--bk-canvas-vivid, 0))) h / 0.72);
    --bk-media-line: light-dark(transparent, var(--bk-line));
${Gb()}
    --bk-layer-border: var(--bk-line);
    --bk-layer-sunken-bg: var(--bk-surface-2);
    --bk-layer-sunken-band-bg: light-dark(var(--bk-surface-2), oklch(from var(--bk-canvas-dark) max(min(calc(var(--bk-base-dark) - 0.02), 0.12), calc(var(--bk-base-dark) - 0.04)) c h));
    --bk-layer-base-bg: var(--bk-bg);
    --bk-layer-sticky-bg: var(--bk-surface);
    --bk-layer-sticky-border: var(--bk-line);
    --bk-layer-raised-bg: var(--bk-surface);
    --bk-layer-raised-border: var(--bk-layer-border);
    --bk-layer-raised-shadow: var(--bk-elev-1);
    --bk-layer-overlay-bg: var(--bk-surface-float);
    --bk-layer-overlay-border: var(--bk-layer-border);
    --bk-layer-overlay-shadow: var(--bk-elev-2);
    --bk-layer-modal-bg: var(--bk-surface);
    --bk-layer-modal-border: var(--bk-layer-border);
    --bk-layer-modal-shadow: var(--bk-elev-3);
    --bk-backdrop-line: oklch(from var(--bk-line) l c h / calc(alpha * 0.5));
    --bk-backdrop-tint: var(--bk-accent-soft);
    --bk-backdrop-veil: linear-gradient(oklch(from var(--bk-bg) l c h / var(--bk-backdrop-veil-opacity, 0.82)) 0 0);
    --bk-alpha-pattern: repeating-conic-gradient(var(--bk-line-mid) 0 25%, transparent 0 50%) 0 0 / calc(2 * var(--bk-space-1-5)) calc(2 * var(--bk-space-1-5));
    --bk-current-bg: color-mix(in oklch, var(--bk-surface-3), var(--bk-accent-soft) calc(var(--bk-current-tint) * 100%));
    --bk-current-fg: color-mix(in oklch, var(--bk-text), var(--bk-accent-text) calc(var(--bk-current-tint) * 100%));
    --bk-field-surface: color-mix(in oklch, var(--bk-surface), var(--bk-bg) calc(var(--bk-field-fill) * 100%));
    --bk-ring-focus: 0 0 0 3px oklch(from var(--bk-focus-color, var(--bk-accent-ring)) l c h / 0.14);
    --bk-shadow-edge: light-dark(oklch(from var(--_bk-neutral) 0.2 c h / calc(0.2 * var(--bk-shadow-strength))), oklch(0 0 0 / calc(0.45 * var(--bk-shadow-strength))));
    --bk-shadow-control: 0 1px 2px light-dark(oklch(from var(--_bk-neutral) 0.2 c h / calc(0.06 * var(--bk-shadow-strength) * var(--bk-control-shadow-strength))), oklch(0 0 0 / calc(0.3 * var(--bk-shadow-strength) * var(--bk-control-shadow-strength))));
    --bk-ring-separator-width: 2px;
    --bk-ring-separator: 0 0 0 var(--bk-ring-separator-width) var(--bk-layer-raised-bg);
    --bk-accent-solid: light-dark(oklch(from var(--bk-accent) clamp(calc(0.2 + 0.58 * var(--bk-accent-light)), l, calc(${oe(.56,.06)} + (0.92 - ${oe(.56,.06)}) * var(--bk-accent-light))) c h), oklch(from var(--bk-accent) ${so} c h));
    --bk-accent-ring: light-dark(oklch(from var(--bk-accent-solid) calc(l - 0.32 * var(--bk-accent-light)) c h), oklch(from var(--bk-accent-solid) max(l, calc(var(--bk-base-dark) + 0.48)) c h));
    --bk-on-accent: light-dark(oklch(from var(--bk-accent) calc(1 - 0.82 * var(--bk-accent-light)) calc(c * 0.2 * var(--bk-accent-light)) h), ${no("var(--bk-accent)")});
    --bk-accent-hover: light-dark(oklch(from var(--bk-accent-solid) calc(l - 0.05 + 0.12 * clamp(0, (0.3 - l) * 100, 1)) c h), oklch(from var(--bk-accent-solid) ${Ot(.05)} c h));
    --bk-accent-soft: oklch(from var(--bk-accent-solid) calc(l + (0.85 - l) * var(--bk-tint)) calc(c * (1 + 0.2 * var(--bk-tint))) h / calc(0.1 * (1 + 0.8 * var(--bk-contrast)) * (1 + 1.15 * var(--bk-tint) * clamp(0, (0.62 - l) * 100, 1))));
    --bk-accent-text: light-dark(oklch(from var(--bk-accent) calc(min(l, ${oe(.48,.04)}) - 0.05 * var(--bk-contrast)) c h), oklch(from var(--bk-accent) max(calc(0.8 + 0.1 * var(--bk-contrast)), calc(1.13 - l + 0.1 * var(--bk-contrast)), calc(var(--bk-base-dark) + 0.5)) c h));
    --bk-accent-active: light-dark(oklch(from var(--bk-accent-solid) calc(l - 0.09 + 0.2 * clamp(0, (0.3 - l) * 100, 1)) c h), oklch(from var(--bk-accent-solid) ${Ot(.09)} c h));
    --bk-accent-2-solid: light-dark(oklch(from var(--bk-accent-2, var(--bk-accent)) clamp(calc(0.2 + 0.58 * var(--bk-accent-light)), l, calc(${oe(.56,.06)} + (0.92 - ${oe(.56,.06)}) * var(--bk-accent-light))) c h), oklch(from var(--bk-accent-2, var(--bk-accent)) ${so} c h));
    --bk-on-accent-2: light-dark(oklch(from var(--bk-accent-2, var(--bk-accent)) calc(1 - 0.82 * var(--bk-accent-light)) calc(c * 0.2 * var(--bk-accent-light)) h), ${no("var(--bk-accent-2, var(--bk-accent))")});
    --bk-accent-2-hover: light-dark(oklch(from var(--bk-accent-2-solid) calc(l - 0.05 + 0.12 * clamp(0, (0.3 - l) * 100, 1)) c h), oklch(from var(--bk-accent-2-solid) ${Ot(.05)} c h));
    --bk-accent-2-active: light-dark(oklch(from var(--bk-accent-2-solid) calc(l - 0.09 + 0.2 * clamp(0, (0.3 - l) * 100, 1)) c h), oklch(from var(--bk-accent-2-solid) ${Ot(.09)} c h));
    --bk-accent-2-soft: oklch(from var(--bk-accent-2-solid) calc(l + (0.85 - l) * var(--bk-tint)) calc(c * (1 + 0.2 * var(--bk-tint))) h / calc(0.1 * (1 + 0.8 * var(--bk-contrast)) * (1 + 1.15 * var(--bk-tint) * clamp(0, (0.62 - l) * 100, 1))));
    --bk-accent-2-text: light-dark(oklch(from var(--bk-accent-2, var(--bk-accent)) calc(min(l, ${oe(.48,.04)}) - 0.05 * var(--bk-contrast)) c h), oklch(from var(--bk-accent-2, var(--bk-accent)) max(calc(0.8 + 0.1 * var(--bk-contrast)), calc(1.13 - l + 0.1 * var(--bk-contrast)), calc(var(--bk-base-dark) + 0.5)) c h));
    --bk-accent-3-solid: light-dark(oklch(from var(--bk-accent-3, var(--bk-accent-2, var(--bk-accent))) clamp(calc(0.2 + 0.58 * var(--bk-accent-light)), l, calc(${oe(.56,.06)} + (0.92 - ${oe(.56,.06)}) * var(--bk-accent-light))) c h), oklch(from var(--bk-accent-3, var(--bk-accent-2, var(--bk-accent))) ${so} c h));
    --bk-on-accent-3: light-dark(oklch(from var(--bk-accent-3, var(--bk-accent-2, var(--bk-accent))) calc(1 - 0.82 * var(--bk-accent-light)) calc(c * 0.2 * var(--bk-accent-light)) h), ${no("var(--bk-accent-3, var(--bk-accent-2, var(--bk-accent)))")});
    --bk-accent-3-hover: light-dark(oklch(from var(--bk-accent-3-solid) calc(l - 0.05 + 0.12 * clamp(0, (0.3 - l) * 100, 1)) c h), oklch(from var(--bk-accent-3-solid) ${Ot(.05)} c h));
    --bk-accent-3-active: light-dark(oklch(from var(--bk-accent-3-solid) calc(l - 0.09 + 0.2 * clamp(0, (0.3 - l) * 100, 1)) c h), oklch(from var(--bk-accent-3-solid) ${Ot(.09)} c h));
    --bk-accent-3-soft: oklch(from var(--bk-accent-3-solid) calc(l + (0.85 - l) * var(--bk-tint)) calc(c * (1 + 0.2 * var(--bk-tint))) h / calc(0.1 * (1 + 0.8 * var(--bk-contrast)) * (1 + 1.15 * var(--bk-tint) * clamp(0, (0.62 - l) * 100, 1))));
    --bk-accent-3-text: light-dark(oklch(from var(--bk-accent-3, var(--bk-accent-2, var(--bk-accent))) calc(min(l, ${oe(.48,.04)}) - 0.05 * var(--bk-contrast)) c h), oklch(from var(--bk-accent-3, var(--bk-accent-2, var(--bk-accent))) max(calc(0.8 + 0.1 * var(--bk-contrast)), calc(1.13 - l + 0.1 * var(--bk-contrast)), calc(var(--bk-base-dark) + 0.5)) c h));
    --bk-accent-gradient: linear-gradient(var(--bk-gradient-angle), var(--bk-accent-solid), var(--bk-accent-2-solid));
    --bk-accent-gradient-hover: linear-gradient(var(--bk-gradient-angle), var(--bk-accent-hover), var(--bk-accent-2-hover));
    --bk-accent-fill: linear-gradient(var(--bk-gradient-angle), var(--bk-accent-solid), color-mix(in oklch, var(--bk-accent-solid), var(--bk-accent-2-solid) calc(var(--bk-gradient) * 100%)));
    --bk-accent-fill-hover: linear-gradient(var(--bk-gradient-angle), var(--bk-accent-hover), color-mix(in oklch, var(--bk-accent-hover), var(--bk-accent-2-hover) calc(var(--bk-gradient) * 100%)));
    --bk-accent-gradient-text: linear-gradient(var(--bk-gradient-angle), var(--bk-accent-text), var(--bk-accent-2-text));
    --bk-link: var(--bk-accent-text);
    --bk-link-hover: light-dark(oklch(from var(--bk-accent-text) calc(l - 0.08) c h), oklch(from var(--bk-accent-text) calc(l + 0.06) c h));
    --bk-success-solid: light-dark(oklch(from var(--bk-success) clamp(0.38, l, 0.5) c h), oklch(from var(--bk-success) clamp(0.66, l, 0.8) c h));
    --bk-on-success: light-dark(oklch(1 0 0), oklch(from var(--bk-success) 0.18 calc(c * 0.2) h));
    --bk-success-hover: light-dark(oklch(from var(--bk-success-solid) calc(l - 0.05) c h), oklch(from var(--bk-success-solid) calc(l + 0.05) c h));
    --bk-success-soft: oklch(from var(--bk-success-solid) calc(l + (0.85 - l) * var(--bk-tint)) calc(c * (1 + 0.2 * var(--bk-tint))) h / calc(0.1 * (1 + 0.8 * var(--bk-contrast)) * (1 + 1.15 * var(--bk-tint) * clamp(0, (0.62 - l) * 100, 1))));
    --bk-success-text: light-dark(oklch(from var(--bk-success) calc(0.42 - 0.05 * var(--bk-contrast)) c h), oklch(from var(--bk-success) 0.82 c h));
    --bk-warning-solid: light-dark(oklch(from var(--bk-warning) clamp(0.7, l, 0.84) c h), oklch(from var(--bk-warning) clamp(0.74, l, 0.86) c h));
    --bk-on-warning: oklch(from var(--bk-warning) 0.22 calc(c * 0.3) h);
    --bk-warning-hover: oklch(from var(--bk-warning-solid) calc(l - 0.05) c h);
    --bk-warning-soft: oklch(from var(--bk-warning-solid) calc(l + (0.85 - l) * var(--bk-tint)) calc(c * (1 + 0.2 * var(--bk-tint))) h / calc(0.12 * (1 + 0.8 * var(--bk-contrast)) * (1 + 1.15 * var(--bk-tint) * clamp(0, (0.62 - l) * 100, 1))));
    --bk-warning-text: light-dark(oklch(from var(--bk-warning) calc(0.45 - 0.05 * var(--bk-contrast)) c h), oklch(from var(--bk-warning) 0.86 c h));
    --bk-danger-solid: light-dark(oklch(from var(--bk-danger) clamp(0.38, l, ${oe(.54,.05)}) c h), oklch(from var(--bk-danger) clamp(0.66, l, 0.8) c h));
    --bk-on-danger: light-dark(oklch(1 0 0), oklch(from var(--bk-danger) 0.18 calc(c * 0.2) h));
    --bk-danger-hover: light-dark(oklch(from var(--bk-danger-solid) calc(l - 0.05) c h), oklch(from var(--bk-danger-solid) calc(l + 0.05) c h));
    --bk-danger-soft: oklch(from var(--bk-danger-solid) calc(l + (0.85 - l) * var(--bk-tint)) calc(c * (1 + 0.2 * var(--bk-tint))) h / calc(0.1 * (1 + 0.8 * var(--bk-contrast)) * (1 + 1.15 * var(--bk-tint) * clamp(0, (0.62 - l) * 100, 1))));
    --bk-danger-text: light-dark(oklch(from var(--bk-danger) calc(0.46 - 0.05 * var(--bk-contrast)) c h), oklch(from var(--bk-danger) 0.8 c h));
    --bk-info-solid: light-dark(oklch(from var(--bk-info) clamp(0.38, l, 0.5) c h), oklch(from var(--bk-info) clamp(0.66, l, 0.8) c h));
    --bk-on-info: light-dark(oklch(1 0 0), oklch(from var(--bk-info) 0.18 calc(c * 0.2) h));
    --bk-info-hover: light-dark(oklch(from var(--bk-info-solid) calc(l - 0.05) c h), oklch(from var(--bk-info-solid) calc(l + 0.05) c h));
    --bk-info-soft: oklch(from var(--bk-info-solid) calc(l + (0.85 - l) * var(--bk-tint)) calc(c * (1 + 0.2 * var(--bk-tint))) h / calc(0.1 * (1 + 0.8 * var(--bk-contrast)) * (1 + 1.15 * var(--bk-tint) * clamp(0, (0.62 - l) * 100, 1))));
    --bk-info-text: light-dark(oklch(from var(--bk-info) calc(0.44 - 0.05 * var(--bk-contrast)) c h), oklch(from var(--bk-info) 0.84 c h));
    --bk-attention-solid: light-dark(oklch(from var(--bk-attention, var(--bk-accent-3, var(--bk-accent))) clamp(0.38, l, ${oe(.5,.05)}) c h), oklch(from var(--bk-attention, var(--bk-accent-3, var(--bk-accent))) clamp(0.66, l, 0.8) c h));
    --bk-on-attention: light-dark(oklch(1 0 0), oklch(from var(--bk-attention, var(--bk-accent-3, var(--bk-accent))) 0.18 calc(c * 0.2) h));
    --bk-attention-hover: light-dark(oklch(from var(--bk-attention-solid) calc(l - 0.05) c h), oklch(from var(--bk-attention-solid) calc(l + 0.05) c h));
    --bk-attention-soft: oklch(from var(--bk-attention-solid) calc(l + (0.85 - l) * var(--bk-tint)) calc(c * (1 + 0.2 * var(--bk-tint))) h / calc(0.1 * (1 + 0.8 * var(--bk-contrast)) * (1 + 1.15 * var(--bk-tint) * clamp(0, (0.62 - l) * 100, 1))));
    --bk-attention-text: light-dark(oklch(from var(--bk-attention, var(--bk-accent-3, var(--bk-accent))) calc(${oe(.46,.04)} - 0.05 * var(--bk-contrast)) c h), oklch(from var(--bk-attention, var(--bk-accent-3, var(--bk-accent))) 0.84 c h));
    --bk-neutral-solid: light-dark(oklch(from var(--_bk-neutral) 0.28 calc(c * 0.8) h), oklch(from var(--_bk-neutral) 0.9 calc(c * 0.35) h));
    --bk-on-neutral: light-dark(oklch(1 0 0), oklch(from var(--_bk-neutral) 0.17 calc(c * 0.5) h));
    --bk-neutral-hover: light-dark(oklch(from var(--bk-neutral-solid) calc(l + 0.08) c h), oklch(from var(--bk-neutral-solid) calc(l - 0.06) c h));
    --bk-neutral-soft: oklch(from var(--bk-neutral-solid) l c h / calc(0.09 * (1 + 0.8 * var(--bk-contrast))));
    --bk-neutral-text: var(--bk-text);
${Jb()}
    --bk-on-solid: light-dark(oklch(1 0 0), oklch(from var(--_bk-neutral) 0.17 calc(c * 0.5) h));
    --bk-focus-ring: var(--bk-focus-width) solid var(--bk-focus-color, var(--bk-accent-ring));
  }
  :root, :root * { scrollbar-width: var(--bk-scrollbar-width, thin); }
  :root[data-theme="light"], [data-theme="light"] { color-scheme: light; }
  :root[data-theme="dark"], [data-theme="dark"] { color-scheme: dark; }
  @media (prefers-reduced-motion: reduce) {
    :root, [data-theme], [data-bk-scope], :is(:state(bk-scope)) { --bk-duration-fast: 0ms; --bk-duration: 0ms; --bk-duration-slow: 0ms; }
  }
  @media (prefers-contrast: more) {
    :root { --bk-contrast: 1; }
  }
  html:has(:is(bk-shell-app, bk-shell-centered, bk-shell-sites)) { background: var(--bk-bg); }
  html:has(:is(bk-shell-app, bk-shell-centered, bk-shell-sites)) body { margin: 0; color: var(--bk-text); font-family: var(--bk-font); }
  @media print { [data-print="hide"] { display: none; } }
  html[data-bk-scroll-locked] { overflow: hidden; overflow-anchor: none; }
  html[data-bk-scroll-locked="gutter"] { scrollbar-gutter: stable; }
  @media (pointer: coarse) {
    :root { --bk-target-min: 44px; --bk-field-font-min: 16px; }
  }
}
${ol}`;function nl(r=globalThis.document){if(!r?.head||r.querySelector("[data-bk-tokens]")||r.defaultView?.getComputedStyle(r.documentElement).getPropertyValue("--bk-tokens-loaded").trim())return;let e=r.createElement("style");e.setAttribute("data-bk-tokens",""),e.textContent=kt,r.head.prepend(e)}var ll="accordion accordion-item action-bar alert alert-offline app-state attachment audio-level audio-player audio-recorder audio-waveform avatar avatar-group badge bar brand breadcrumbs button button-copy button-group button-share button-top calendar calendar-event calendar-month calendar-week card carousel carousel-controls carousel-item chart-area chart-bar chart-bar-list chart-bridge chart-bullet chart-calendar chart-donut chart-funnel chart-heatmap chart-histogram chart-legend chart-line chart-mark chart-scatter chart-sparkline chart-stacked-bar chart-tracker chart-waterfall checkbox checkbox-group chip chip-group cluster code code-diff code-display code-stack color-panel columns combobox command-menu command-palette composer delta diagram dialog disclosure divider drawer drop-target empty-state error-summary facts facts-item feature fieldset filter-bar float folder-browser footnote footnotes footnotes-item form-guard form-row form-steps grid icon icon-tile image-compare image-crop image-editor image-viewer input-code input-color input-date input-date-range input-duration input-file input-group input-inline input-month input-number input-rating input-rich input-search input-shortcut input-slider input-slider-range input-tags input-text input-time input-time-zone input-week item item-group json json-browser kbd kbd-shortcuts keypad keypad-key lightbox lines link listbox listbox-columns listbox-item listbox-search listbox-transfer logo logo-wall menu menu-bar menu-context menu-divider menu-item menu-label menu-list message message-approval message-branches message-citation message-feedback message-list message-reasoning message-source message-tool message-tool-group meter model-viewer nav nav-divider nav-group nav-item nav-toc number overflow page-cta page-footer page-footer-column page-header page-hero page-pager page-section pagination pane panel period-nav picture popover popover-help presence-cursor preview progress prose qr-code radio radio-group rating scroll segmented segmented-item select select-cascade select-tree shell-app shell-centered shell-sites skeleton sortable spinner split split-grid stack stat stat-group status-dot steps steps-item surface swatch swatch-group swatch-palette switch table tabs tabs-item tabs-panel tasks tasks-item testimonial text time time-countdown time-relative timeline timeline-item toast toast-group toolbar tooltip tree tree-item video visually-hidden zoom";var hl={observe(){},unobserve(){},disconnect(){},takeRecords:()=>[]};function W(r){return new ResizeObserver(r)}function q(r){return new MutationObserver(r)}function T(r){return r}var dl=new WeakSet,cl="hydrate-internals-";function bl(r){let e=r.prototype;if(dl.has(e))return;dl.add(e);let t=e.createRenderRoot;e.createRenderRoot=function(){let a=this.shadowRoot;if(!a)return t.call(this);for(let i of this.getAttributeNames())i.startsWith(cl)&&(this.removeAttribute(i.slice(cl.length)),this.removeAttribute(i));return a.replaceChildren(),kr(a,this.constructor.elementStyles),a}}function g(r,e){nl(),Yb(),!customElements.get(r)&&(bl(e),customElements.define(r,e))}var lo=2e3,Ra=new Set,bo=new Set,pl,co,ho=!1;function Yb(){ho||typeof document>"u"||(clearTimeout(co),co=setTimeout(ul,lo))}function ul(){if(document.readyState!=="complete"){co=setTimeout(ul,lo);return}ho=!0;let r=()=>{ho=!1,ml()};typeof requestIdleCallback=="function"?requestIdleCallback(r,{timeout:lo}):setTimeout(r,0)}function ml(r=document){pl??=new Set(ll.split(" ").map(e=>`bk-${e}`));for(let e of r.querySelectorAll("*")){let t=e.localName;if(!(!t.startsWith("bk-")||!pl.has(t)))if(customElements.get(t))e.shadowRoot&&ml(e.shadowRoot);else{if(Ra.has(t)||r!==document&&bo.has(t))continue;Ra.add(t),console.warn(`@bk2k/ui: <${t}> is in the page, but no code defines it. Add: import "@bk2k/ui/${t}.js";`)}}}function fl(r){return r!=="change"}function P(r,e){return r.dispatchEvent(new Event(e,{bubbles:!0,composed:fl(e)}))}function M(r,e,t,a=!1){return r.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:fl(e),cancelable:a}))}function Z(r,e,t=!1){return r.dispatchEvent(new Event(e,{cancelable:t}))}function Y(r,e){return r.dispatchEvent(new ToggleEvent("toggle",{oldState:e?"closed":"open",newState:e?"open":"closed"}))}var kl={};var vl=new Map(Object.entries(kl)),po=new Set;function y(r){for(let[e,t]of Object.entries(r))vl.set(e,t);for(let e of po)e()}function uo(r){return vl.get(r)}function gl(r){return po.add(r),()=>po.delete(r)}var Xb='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="m421-389-98-98q-9-9-22-9t-23 10q-9 9-9 22t9 22l122 123q9 9 21 9t21-9l239-239q10-10 10-23t-10-23q-10-9-23.5-8.5T635-603L421-389Zm59 309q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-156t86-127Q252-817 325-848.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 82-31.5 155T763-197.5q-54 54.5-127 86T480-80Zm0-60q142 0 241-99.5T820-480q0-142-99-241t-241-99q-141 0-240.5 99T140-480q0 141 99.5 240.5T480-140Zm0-340Z"/></svg>';y({"check-circle":Xb});var ep='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M503.5-289.48q9.5-9.48 9.5-23.5t-9.48-23.52q-9.48-9.5-23.5-9.5t-23.52 9.48q-9.5 9.48-9.5 23.5t9.48 23.52q9.48 9.5 23.5 9.5t23.52-9.48Zm1-152.15q8.5-8.62 8.5-21.37v-193q0-12.75-8.68-21.38-8.67-8.62-21.5-8.62-12.82 0-21.32 8.62-8.5 8.63-8.5 21.38v193q0 12.75 8.68 21.37 8.67 8.63 21.5 8.63 12.82 0 21.32-8.63ZM480.27-80q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Zm.23-60Q622-140 721-239.5t99-241Q820-622 721.19-721T480-820q-141 0-240.5 98.81T140-480q0 141 99.5 240.5t241 99.5Zm-.5-340Z"/></svg>';y({error:ep});var tp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M504.5-288.63q8.5-8.62 8.5-21.37v-180q0-12.75-8.68-21.38-8.67-8.62-21.5-8.62-12.82 0-21.32 8.62-8.5 8.63-8.5 21.38v180q0 12.75 8.68 21.37 8.67 8.63 21.5 8.63 12.82 0 21.32-8.63Zm-1-314.57q9.5-9.2 9.5-22.8 0-14.45-9.48-24.22-9.48-9.78-23.5-9.78t-23.52 9.78Q447-640.45 447-626q0 13.6 9.48 22.8 9.48 9.2 23.5 9.2t23.52-9.2ZM480.27-80q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Zm.23-60Q622-140 721-239.5t99-241Q820-622 721.19-721T480-820q-141 0-240.5 98.81T140-480q0 141 99.5 240.5t241 99.5Zm-.5-340Z"/></svg>';y({info:tp});var ap='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M190-200q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h50v-304q0-84 49.5-150.5T420-798v-22q0-25 17.5-42.5T480-880q25 0 42.5 17.5T540-820v22q81 17 130.5 83.5T720-564v304h50q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H190Zm290-302Zm0 422q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80ZM300-260h360v-304q0-75-52.5-127.5T480-744q-75 0-127.5 52.5T300-564v304Z"/></svg>';y({notifications:ap});var rp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M92-120q-9 0-15.5-4T66-135q-4-7-4.5-14.5T66-165l388-670q5-8 11.5-11.5T480-850q8 0 14.5 3.5T506-835l388 670q5 8 4.5 15.5T894-135q-4 7-10.5 11t-15.5 4H92Zm52-60h672L480-760 144-180Zm361.5-65.5Q514-254 514-267t-8.5-21.5Q497-297 484-297t-21.5 8.5Q454-280 454-267t8.5 21.5Q471-237 484-237t21.5-8.5Zm0-111Q514-365 514-378v-164q0-13-8.5-21.5T484-572q-13 0-21.5 8.5T454-542v164q0 13 8.5 21.5T484-348q13 0 21.5-8.5ZM480-470Z"/></svg>';y({warning:rp});var wl={neutral:"info",accent:"info",info:"info",success:"check-circle",warning:"warning",danger:"error",attention:"notifications"};function yl(r,e){return e==="none"?null:e||wl[r]||wl.neutral}function xl(r){Z(r,"cancel",!0)&&(r.hidden=!0,Z(r,"close"))}function $l(r,e){return r?e?n`<div class="heading" part="heading" role="heading" aria-level=${e}>${r}</div>`:n`<p class="heading" part="heading">${r}</p>`:c}function _l(r){let e=n`<slot name="actions"></slot>`;return n`<div class="box ${r.boxClass??""}" part="base">
    <slot name="icon">${r.icon?n`<bk-icon class="icon" part="icon" name=${r.icon}></bk-icon>`:c}</slot>
    <div class="content">
      <div class="text">
        ${r.prefix?n`<span class="sr-only">${r.prefix}:</span>`:c}
        <slot name="heading">${r.heading}</slot>
        <div class="message" part="message"><slot></slot></div>
      </div>
      ${r.actions==="below"?n`<div class="actions" ?hidden=${!r.hasActions}>${e}</div>`:c}
    </div>
    ${r.actions==="end"?n`<div class="actions end" ?hidden=${!r.hasActions&&r.close===c}>${e}${r.close}</div>`:r.close}
  </div>`}var Sl=m`
  :host {
    --_bk-message-tone-soft: var(--bk-info-soft); --_bk-message-tone-text: var(--bk-info-text);
  }
  :host([tone="accent"]) { --_bk-message-tone-soft: var(--bk-accent-soft); --_bk-message-tone-text: var(--bk-accent-text); }
  :host([tone="neutral"]) { --_bk-message-tone-soft: var(--bk-surface-2); --_bk-message-tone-text: var(--bk-text-muted); }
  :host([tone="success"]) { --_bk-message-tone-soft: var(--bk-success-soft); --_bk-message-tone-text: var(--bk-success-text); }
  :host([tone="warning"]) { --_bk-message-tone-soft: var(--bk-warning-soft); --_bk-message-tone-text: var(--bk-warning-text); }
  :host([tone="danger"]) { --_bk-message-tone-soft: var(--bk-danger-soft); --_bk-message-tone-text: var(--bk-danger-text); }
  :host([tone="attention"]) { --_bk-message-tone-soft: var(--bk-attention-soft); --_bk-message-tone-text: var(--bk-attention-text); }
  .box { display: flex; align-items: flex-start; gap: var(--_bk-msg-gap); }
  .icon, ::slotted([slot="icon"]) {
    flex: none; --bk-icon-size: var(--bk-icon-md);
    margin-block-start: calc((1lh - var(--bk-icon-md)) / 2); color: var(--_bk-msg-icon-color, var(--_bk-message-tone-text));
  }
  /* With a heading the first line is the heading's: the icon centres on its line height. */
  .box:has(.heading) .icon { margin-block-start: round(calc((var(--bk-line-height-heading) - var(--bk-icon-md)) / 2), 1px); }
  .content { flex: 1; min-width: 0; }
  /* minmax(0, …): content that cannot wrap (a code block) scrolls in the column and does not make it wider. */
  .text { min-width: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--_bk-msg-content-gap); }
  .heading, ::slotted([slot="heading"]) { margin: 0; font-size: inherit; font-weight: var(--bk-weight-semibold); line-height: var(--bk-line-height-heading); }
  .message { overflow-wrap: anywhere; }
  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--bk-space-cluster); }
`;function ip(r){return r.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.ELEMENT_NODE?!e.hasAttribute("hidden"):!!e.textContent?.trim())}var A=class{host;filled=new Set;blanks=new Set;seen=new Set;hiddenObserver=q(()=>this.refreshAll());constructor(e){this.host=e,e.addController(this)}has(e=""){return this.filled.has(e)}blank(e=""){return this.blanks.has(e)}onSlotChange=e=>{let t=e.target;t instanceof HTMLSlotElement&&(this.seen.add(t),this.observeAssigned(),this.update(t))};observeAssigned(){this.hiddenObserver.disconnect();for(let e of this.seen)for(let t of e.assignedNodes({flatten:!0}))t.nodeType===Node.ELEMENT_NODE&&this.hiddenObserver.observe(t,{attributes:!0,attributeFilter:["hidden"]})}refreshAll(){for(let e of this.seen)this.update(e)}update(e){let t=ip(e),a=!t&&e.assignedNodes().length>0;this.filled.has(e.name)===t&&this.blanks.has(e.name)===a||(t?this.filled.add(e.name):this.filled.delete(e.name),a?this.blanks.add(e.name):this.blanks.delete(e.name),this.host.requestUpdate())}hostConnected(){this.host.shadowRoot?.addEventListener("slotchange",this.onSlotChange),this.seen.size&&queueMicrotask(()=>{this.host.isConnected&&(this.observeAssigned(),this.refreshAll())})}hostDisconnected(){this.host.shadowRoot?.removeEventListener("slotchange",this.onSlotChange),this.hiddenObserver.disconnect()}};function Ft(r,e){return n`<slot>${e}</slot>${r.blank()?e:c}`}var op=new Set(["local","session","memory","url"]);function Tl(r,e=""){let t=e?`bk:${e}:`:"bk:",a=()=>r==="local"?localStorage:sessionStorage;return{read(i){try{let o=a().getItem(t+i);return o===null?void 0:JSON.parse(o)}catch{return}},write(i,o){try{o===void 0?a().removeItem(t+i):a().setItem(t+i,JSON.stringify(o))}catch{}},watch:r==="local"?i=>{let o=s=>{if(s.storageArea!==localStorage||!s.key?.startsWith(t))return;let l=s.key.slice(t.length),d;try{d=s.newValue===null?void 0:JSON.parse(s.newValue)}catch{return}i(l,d)};return window.addEventListener("storage",o),()=>window.removeEventListener("storage",o)}:void 0}}function sp(r={}){let e=r.param??(o=>o.slice(o.indexOf(":")+1)),t=o=>!r.keys||r.keys.includes(e(o)),a=new Map,i=o=>{if(!t(o))return r.fallback?.read?.(o);if(typeof location>"u")return;let s=e(o);a.set(s,o);let l=new URLSearchParams(location.search).get(s);if(l!==null)try{return JSON.parse(l)}catch{return l}};return{read:i,write(o,s){if(!t(o))return r.fallback?.write(o,s);if(typeof location>"u")return;let l=e(o);a.set(l,o);let d=new URL(location.href);if(s===void 0)d.searchParams.delete(l);else{let h=typeof s=="string"&&(()=>{try{return JSON.parse(s),!1}catch{return!0}})();d.searchParams.set(l,h?s:JSON.stringify(s))}d.href!==location.href&&history[r.history==="push"?"pushState":"replaceState"](history.state,"",d)},watch(o){let s=()=>{for(let d of a.values())o(d,i(d))};window.addEventListener("popstate",s);let l=r.fallback?.watch?.(o);return()=>{window.removeEventListener("popstate",s),l?.()}}}}var np=()=>({write(){}}),La=(r,e)=>`${e}\0${r}`,Cl=(r,e)=>{if(Object.is(r,e))return!0;if(typeof r!="object"||typeof e!="object"||r===null||e===null)return!1;try{return JSON.stringify(r)===JSON.stringify(e)}catch{return!1}},Ar=class{namespace;onChange;values=new Map;seen=new Map;listeners=new Map;adapters=new Map;unwatch=new Map;loads=new Set;handle;constructor(e,t){this.namespace=e,this.onChange=t,this.handle=Object.freeze({get:this.get.bind(this),set:this.set.bind(this),update:this.update.bind(this),subscribe:this.subscribe.bind(this)}),this.useAdapter(Tl("local",e),"local"),this.useAdapter(Tl("session",e),"session"),this.useAdapter(np(),"memory"),this.useAdapter(sp(),"url")}get ready(){return Promise.all([...this.loads]).then(()=>{})}get(e,t="local"){this.see(e,t);let a=La(e,t);if(this.values.has(a))return this.values.get(a);let i=this.adapters.get(t)?.read;return i?i(e):void 0}set(e,t,a="local"){if(Cl(this.get(e,a),t))return;let i=this.adapters.get(a);i?.read||this.values.set(La(e,a),t),i?.write(e,t),this.notify(e,t,a)}update(e,t,a="local"){this.set(e,t(this.get(e,a)),a)}subscribe(e,t,a="local"){this.see(e,a);let i=La(e,a),o=this.listeners.get(i);return o||this.listeners.set(i,o=new Set),o.add(t),()=>{o.delete(t),o.size||this.listeners.delete(i)}}useAdapter(e,t="local"){this.unwatch.get(t)?.(),this.adapters.set(t,e);let a=e.watch?.((o,s)=>this.external(o,s,t));a?this.unwatch.set(t,a):this.unwatch.delete(t);for(let o of[...this.values.keys()])o.startsWith(`${t}\0`)&&this.values.delete(o);if(!e.load)return;let i=Promise.resolve(e.load()).then(o=>{if(this.adapters.get(t)===e)for(let[s,l]of Object.entries(o??{}))this.external(s,l,t)}).catch(()=>{}).finally(()=>this.loads.delete(i));this.loads.add(i)}reset(e,t="local"){for(let a of e!==void 0?[e]:[...this.seen.get(t)??[]])this.set(a,void 0,t)}snapshot(e="local"){let t={};for(let a of this.seen.get(e)??[]){let i=this.get(a,e);i!==void 0&&(t[a]=i)}return t}see(e,t){let a=this.seen.get(t);a||this.seen.set(t,a=new Set),a.add(e)}external(e,t,a){this.see(e,a);let i=La(e,a);if(!this.adapters.get(a)?.read){if(this.values.has(i)&&Cl(this.values.get(i),t))return;this.values.set(i,t)}this.notify(e,t,a)}notify(e,t,a){for(let i of[...this.listeners.get(La(e,a))??[]])i(t);this.onChange?.({key:e,value:t,scope:a})}},Al=new WeakMap,lp;function dp(r){let e=r;for(;e;){if(e instanceof Element&&e.localName==="bk-app-state")return e;e=e.parentNode??(e instanceof ShadowRoot?e.host:null)}return null}function cp(r){let e=Al.get(r);return e||(e=new Ar(r.getAttribute("storage-key")??"",t=>r.dispatchEvent(new CustomEvent("change",{bubbles:!0,detail:t}))),Al.set(r,e)),e}function hp(){return lp??=new Ar("")}function bp(r){let e=dp(r);return(e?cp(e):hp()).handle}var X=class{host;keyOf;opts;state;key;off;own=!1;bound;constructor(e,t,a={}){this.host=e,this.keyOf=t,this.opts=a,e.addController(this)}get value(){return this.sync(),!this.key||!this.state?this.opts.fallback:this.state.get(this.key,this.scope)??this.opts.fallback}set(e){if(this.sync(),!(!this.key||!this.state)){this.own=!0;try{this.state.set(this.key,e,this.scope)}finally{this.own=!1}this.host.requestUpdate()}}update(e){this.set(e(this.value))}get scope(){if(this.opts.scope)return this.opts.scope;let e=this.host.getAttribute("persist-scope");return e&&op.has(e)?e:void 0}hostConnected(){this.state=void 0,this.key=void 0,this.sync()}hostDisconnected(){this.off?.(),this.off=void 0}hostUpdate(){this.sync()}sync(){if(!this.host.isConnected)return;let e=this.state??=bp(this.host),t=(typeof this.keyOf=="function"?this.keyOf():this.keyOf)||void 0,a=this.scope;t===this.key&&a===this.bound&&this.off||(this.off?.(),this.off=void 0,this.key=t,this.bound=a,t&&(this.off=e.subscribe(t,i=>{this.own||(this.opts.onChange?.(i),this.host.requestUpdate())},a),this.opts.onChange?.(e.get(t,a))))}};var Te=m`
  color: var(--bk-text-heading, inherit);
  font-family: var(--bk-font-heading, inherit); font-style: var(--bk-style-heading, normal);
  text-transform: var(--bk-transform-heading, none); font-feature-settings: var(--bk-features-heading, normal);
  /* A long word (a German compound) breaks with a hyphen in the language of the page. Short words never break. */
  hyphens: var(--bk-hyphens-heading, auto); hyphenate-limit-chars: 12 5 5;
`,zl=m`
  color: var(--bk-text-heading, inherit);
  font-family: var(--bk-font-display, var(--bk-font-heading, inherit)); font-style: var(--bk-style-display, var(--bk-style-heading, normal));
  text-transform: var(--bk-transform-display, var(--bk-transform-heading, none));
  font-feature-settings: var(--bk-features-display, var(--bk-features-heading, normal));
  hyphens: var(--bk-hyphens-display, var(--bk-hyphens-heading, auto)); hyphenate-limit-chars: 12 5 5;
`,x=m`
  :host { box-sizing: border-box; font-family: var(--bk-font); }
  /* Like the browser: hidden="until-found" keeps the box (content-visibility: hidden), so find-in-page reaches it
     and a closing panel can animate. */
  :host([hidden]:not([hidden="until-found"])), [hidden]:not([hidden="until-found"]) { display: none !important; }
  /* Every box of the shadow tree is border-box, also when the CSS of an app makes the host content-box: a part with a
     size of 100% and a border then stays inside the host. */
  *, *::before, *::after { box-sizing: border-box; }
  :host, * { scrollbar-width: var(--bk-scrollbar-width, thin); }
  /* A popover opens in the top layer but inherits from where its trigger stands (a cell with
     text-align: end, an uppercase label, a bold heading). Its text starts fresh; the component's
     own rules still win (zero specificity). */
  :where([popover]), :host(:where([popover])) {
    text-align: start; text-indent: 0; text-transform: none; letter-spacing: normal; word-spacing: normal;
    white-space: normal; font-style: normal; font-weight: var(--bk-weight-regular);
  }
`,El=m`
  :host {
    text-align: start;
    --_bk-page-section-items: initial;
    --_bk-page-section-justify: initial;
  }
`,Ce=m`
  ::slotted(*) { min-inline-size: 0; }
  ::slotted(:is(h1, h2, h3, h4, h5, h6, p, blockquote, figure, pre, dl, ul, ol)) { margin-block: 0; }
`,mo=O(`
  .bk-grip {
    position: absolute; top: 50%; left: 50%; translate: -50% -50%; z-index: 1; pointer-events: none;
    inline-size: var(--bk-space-1-5); block-size: var(--bk-space-6); border-radius: var(--bk-radius-full);
    background: var(--_bk-grip-color, var(--bk-accent-solid)); opacity: 0;
  }
  [aria-orientation="horizontal"] > .bk-grip { inline-size: var(--bk-space-6); block-size: var(--bk-space-1-5); }
  :focus-visible > .bk-grip { opacity: 1; outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset); }
  @media (forced-colors: active) { .bk-grip { background: Highlight; } }
`),ql=m`${mo}`,Rl=m`
  .focusable:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset); }
`,zr=m`
  .footer ::slotted(:is(div, section, article, aside, nav, form, h1, h2, h3, h4, h5, h6, p, blockquote, figure, pre, dl, ul, ol,
    bk-stack, bk-lines, bk-grid, bk-bar, bk-composer)) { flex: 1 1 100%; min-width: 0; }
  .footer ::slotted(:is(h1, h2, h3, h4, h5, h6, p, blockquote, figure, pre, dl, ul, ol)) { margin-block: 0; }
`,ug=m`
  :host {
    --_bk-heading-rule-pad: calc(var(--bk-heading-rule, 0px) + min(var(--bk-heading-rule, 0px) * 1000, var(--bk-heading-rule-gap, var(--bk-space-3))));
  }
  .heading {
    --_bk-heading-rule-w: var(--bk-heading-rule, 0px);
    --_bk-heading-rule-l: var(--bk-heading-rule-length, calc(2 * var(--bk-space-16)));
    --_bk-heading-rule-c: var(--bk-heading-rule-start, var(--bk-accent-solid));
    --_bk-heading-rule-e: var(--bk-heading-rule-end, var(--_bk-heading-rule-c));
    --_bk-heading-rule-m: var(--bk-heading-rule-mid, color-mix(in oklab, var(--_bk-heading-rule-c), var(--_bk-heading-rule-e)));
    --_bk-heading-rule-dash: var(--bk-heading-rule-dash, 100%);
    position: relative;
    padding-block-end: var(--_bk-heading-rule-pad);
    /* Below the rule the same room as above it: the text under the heading follows at the gap of the lines, so the
       heading adds the rest. A transparent border, because the rule stands on the edge of the padding and stays. */
    border-block-end: min(var(--bk-heading-rule, 0px) * 1000, max(0px, var(--bk-heading-rule-gap, var(--bk-space-3)) - var(--bk-space-lines))) solid transparent;
  }
  /* The track: a hairline across the heading, on the bottom edge of the rule. It is a pseudo-element, not a
     background of the heading: a heading with a background reads as a surface whose text touches its edge. */
  .heading::before {
    content: ""; position: absolute; inset-inline: 0; inset-block-end: 0;
    block-size: min(var(--_bk-heading-rule-w), var(--bk-border-width));
    background: var(--bk-heading-rule-track, transparent);
  }
  .heading::after {
    content: ""; position: absolute; inset-block-end: 0;
    inset-inline-start: 0;
    inline-size: var(--_bk-heading-rule-l); block-size: var(--_bk-heading-rule-w);
    background: linear-gradient(to right in oklab, var(--_bk-heading-rule-c), var(--_bk-heading-rule-m), var(--_bk-heading-rule-e));
    mask: repeating-linear-gradient(to right, #000 0 var(--_bk-heading-rule-dash), transparent 0 calc(2 * var(--_bk-heading-rule-dash)));
  }
  :host(:dir(rtl)) .heading::after {
    background: linear-gradient(to left in oklab, var(--_bk-heading-rule-c), var(--_bk-heading-rule-m), var(--_bk-heading-rule-e));
    mask: repeating-linear-gradient(to left, #000 0 var(--_bk-heading-rule-dash), transparent 0 calc(2 * var(--_bk-heading-rule-dash)));
  }
  /* Centred: the rule fades from the centre to both ends, and the dashes start at the centre.
     A component that selects its alignment itself (bk-page-hero) marks a centred heading with the class centred. */
  :host([align="center"]) .heading::after, .centred .heading::after {
    inset-inline-start: round(calc((100% - var(--_bk-heading-rule-l)) / 2), 1px);
    background: linear-gradient(to right, var(--_bk-heading-rule-e), var(--_bk-heading-rule-c), var(--_bk-heading-rule-e));
    mask: repeating-linear-gradient(to right, #000 0 var(--_bk-heading-rule-dash), transparent 0 calc(2 * var(--_bk-heading-rule-dash)));
    mask-position: calc(var(--_bk-heading-rule-l) / 2 - var(--_bk-heading-rule-dash) / 2) 0;
  }
  @media (forced-colors: active) { .heading::after { forced-color-adjust: none; background: CanvasText; } }
`,vt=m`
  position: absolute; inset-block-start: 0; inset-inline-start: 0;
  width: 1px; height: 1px; margin: -1px; padding: 0; border: 0;
  overflow: hidden; clip-path: inset(50%); white-space: nowrap;
`,Ll=m`
  position: static; inset: auto; width: auto; height: auto; margin: 0;
  overflow: visible; clip-path: none; white-space: inherit;
`,I=m`
  .sr-only { ${vt} }
`,ke=m`
  ${I}
  .field { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--bk-field-gap, var(--bk-space-1)); min-width: 0; } /* long values ellipsize instead of widening the field */
  /* A field grid shares the label, box and message tracks through the host's subgrid. Outside one,
     the host has no row template and the field keeps its intrinsic rows. */
  .field-root { display: var(--_bk-field-root-display, block); grid-template-rows: subgrid; grid-row: 1 / -1; row-gap: 0; min-width: 0; }
  .field { grid-template-rows: var(--_bk-field-grid-template, none); grid-row: var(--_bk-field-grid-span, auto); row-gap: var(--_bk-field-grid-gap, var(--bk-field-gap, var(--bk-space-1))); }
  .field > .label-row { grid-row: 1; align-self: var(--_bk-field-label-align, normal); padding-block-end: var(--_bk-field-label-pad, 0px); }
  .field > :not(.label-row, .hint, .error, .foot) { grid-row: var(--_bk-field-box-row, auto); align-self: var(--_bk-field-box-align, normal); }
  .field > :is(.hint, .error, .foot) { grid-row: var(--_bk-field-message-row, auto); padding-block-start: var(--_bk-field-message-pad, 0px); }
  /* An inner control (for example a picker inside a field) starts its own layout. */
  .field > * > * {
    --_bk-field-root-display: initial; --_bk-field-grid-template: initial; --_bk-field-grid-span: initial; --_bk-field-grid-gap: initial;
    --_bk-field-label-align: initial; --_bk-field-box-align: initial; --_bk-field-label-pad: initial; --_bk-field-message-pad: initial;
    --_bk-field-box-row: initial; --_bk-field-message-row: initial;
  }
  /* Label, hint and error set their own line, in whole pixels: an inherited 1.5 × 13px puts the control on half a pixel. */
  .label {
    font-size: var(--bk-field-label-size, var(--bk-label-size, var(--bk-type-small))); line-height: var(--bk-line-height-body);
    font-weight: var(--bk-field-label-weight, var(--bk-label-weight, var(--bk-weight-medium)));
    font-family: var(--bk-font-label, inherit);
    text-transform: var(--bk-label-transform, none); letter-spacing: var(--bk-label-tracking, normal);
    color: var(--bk-field-label-color, var(--bk-label-color, var(--bk-text)));
  }
  /* The label and the label-end slot (a bk-popover-help) share one row. The slotted control reaches over the line above
     and below instead of making the row taller, so a field with help lines up with one without. */
  .label-row { display: flex; align-items: center; gap: var(--bk-space-1); min-width: 0; }
  .label-row ::slotted(*) { margin-block: min(0px, calc((1lh - var(--bk-control-sm)) / 2)); }
  .req { color: var(--bk-field-required-color, var(--bk-danger-text)); margin-inline-start: var(--bk-space-0); }
  .opt { color: var(--bk-field-optional-color, var(--bk-text-muted)); font-weight: var(--bk-weight-regular); text-transform: none; letter-spacing: normal; }
  .hint { font-size: var(--bk-text-xs); line-height: var(--bk-line-height-body); color: var(--bk-field-hint-color, var(--bk-text-muted)); }
  .error { font-size: var(--bk-text-xs); line-height: var(--bk-line-height-body); color: var(--bk-field-error-color, var(--bk-danger-text)); }
  .foot { display: flex; align-items: baseline; justify-content: flex-end; gap: var(--bk-space-inline); }
  .foot > :not(.foot-end) { flex: 1; min-width: 0; }
  :host([label-position="start"]) .field {
    /* The control keeps at least half of a narrow field (a cell of a grid), and the label wraps first. */
    grid-template-columns: minmax(0, var(--bk-field-label-width, var(--bk-measure-min))) minmax(min(50%, var(--bk-measure-min)), 1fr);
    column-gap: var(--bk-field-label-gap, var(--bk-space-3));
  }
  :host([label-position="start"]) .field > * { align-self: start; }
  :host([label-position="start"]) .field > .label-row { grid-column: 1; grid-row: 1; align-items: start; }
  :host([label-position="start"]) .field > :not(.label-row) { grid-column: 2; }
  :host([label-position="start"]) .label {
    padding-block-start: max(0px, round(down, calc((var(--_bk-control-box-h, var(--bk-control-md)) - var(--bk-line-height-body)) / 2), 1px));
  }
  .foot-end { flex: none; font-size: var(--bk-text-xs); line-height: var(--bk-line-height-body); color: var(--bk-field-hint-color, var(--bk-text-muted)); }
`,Dl=m`
  :host { inline-size: var(--bk-field-width,); max-inline-size: min(var(--bk-field-width,), 100%); }
  :host > * { --bk-field-width: initial; }
`,Pl=m`
  :host {
    --_bk-control-box-h: var(--bk-field-height-md, var(--bk-control-md));
    --_bk-control-box-inset: var(--bk-field-button-inset, var(--bk-space-1));
  }
  :host([size="sm"]) {
    --_bk-control-box-h: var(--bk-field-height-sm, var(--bk-control-sm));
    --_bk-control-box-inset: var(--bk-field-button-inset, var(--bk-space-0));
  }
  :host([size="lg"]) {
    --_bk-control-box-h: var(--bk-field-height-lg, var(--bk-control-lg));
    --_bk-control-box-inset: var(--bk-field-button-inset, var(--bk-space-1-5));
  }
  .box {
    --_bk-control-box-bw: var(--bk-field-border-width, var(--bk-border-width));
    --_bk-control-box-button-size: calc(var(--_bk-control-box-h) - 2 * var(--_bk-control-box-bw) - 2 * var(--_bk-control-box-inset));
    --_bk-control-box-button-radius: max(0px, calc(var(--bk-field-radius, var(--bk-radius-control, var(--bk-radius-md))) - var(--_bk-control-box-bw) - var(--_bk-control-box-inset)));
  }
  .box {
    display: flex; align-items: center; gap: var(--bk-field-gap-inline, var(--bk-space-inline));
    min-height: var(--bk-field-height-md, var(--bk-control-md));
    padding-inline: var(--bk-field-padding-md, var(--bk-space-3));
    background: var(--bk-field-bg, var(--bk-field-surface)); color: var(--bk-field-fg, var(--bk-text));
    border: var(--bk-field-border-width, var(--bk-border-width)) solid var(--bk-field-border, var(--bk-line-strong));
    border-radius: var(--bk-field-radius, var(--bk-radius-control, var(--bk-radius-md)));
    box-shadow: var(--bk-field-shadow, var(--bk-shadow-control));
    font-size: max(1em, var(--bk-field-font-min, 0px)); /* on touch: at least 16px, or iOS zooms in on focus */
    transition: border-color var(--bk-duration-fast), box-shadow var(--bk-duration-fast);
  }
  @media (hover: hover) { :host(:not([disabled])) .box:hover:not(:focus-within) { border-color: var(--bk-field-border-hover, var(--bk-line-hover)); } }
  /* A field shows focus on any focus, since you type into it: a strong border and a soft halo around it. */
  .box:focus-within, .box:focus-visible {
    outline: none;
    border-color: var(--bk-field-border-focus, var(--bk-focus-color, var(--bk-accent-ring)));
    box-shadow: var(--bk-field-focus-ring, var(--bk-ring-focus)), var(--bk-field-shadow, var(--bk-shadow-control));
  }
  @media (forced-colors: active) { .box:focus-within, .box:focus-visible { outline: 2px solid Highlight; outline-offset: 1px; } }
  :host([size="sm"]) .box {
    min-height: var(--bk-field-height-sm, var(--bk-control-sm));
    padding-inline: var(--bk-field-padding-sm, var(--bk-space-2)); font-size: max(var(--bk-type-small), var(--bk-field-font-min, 0px));
  }
  :host([size="lg"]) .box {
    min-height: var(--bk-field-height-lg, var(--bk-control-lg));
    padding-inline: var(--bk-field-padding-lg, var(--bk-space-4)); font-size: max(var(--bk-type-lead), var(--bk-field-font-min, 0px));
  }
  .box.has-error { border-color: var(--bk-danger-solid); }
  :host([disabled]) .box { opacity: var(--bk-disabled-opacity); cursor: not-allowed; background: var(--bk-field-disabled-bg, var(--bk-layer-sunken-bg)); }
  ::slotted([slot="start"]), ::slotted([slot="end"]) { flex: none; color: var(--bk-text-muted); }
  ::placeholder { color: var(--bk-field-placeholder, var(--bk-text-faint)); opacity: 1; }
`,Ae=m`
  .count {
    display: inline-grid; place-items: center; min-width: var(--bk-count-size); height: var(--bk-count-size); padding: 0 var(--bk-count-padding); flex: none;
    border-radius: var(--bk-radius-full); font-size: var(--bk-text-2xs); font-weight: var(--bk-weight-semibold);
    font-variant-numeric: tabular-nums; line-height: 1;
    background: var(--bk-count-bg); color: var(--bk-count-fg);
  }
  .count.selected, [aria-selected="true"] .count, [aria-current="page"] .count {
    background: var(--bk-count-selected-bg); color: var(--bk-count-selected-fg);
  }
`,Er=m`
  :host { --_bk-control-icon: var(--bk-control-icon-md); }
  :host([size="sm"]) { --_bk-control-icon: var(--bk-control-icon-sm); }
  :host([size="lg"]) { --_bk-control-icon: var(--bk-control-icon-lg); }
`,de=m`
  .interactive { cursor: pointer; -webkit-tap-highlight-color: transparent; transition: background-color var(--bk-duration-fast), color var(--bk-duration-fast), border-color var(--bk-duration-fast); }
  @media (hover: hover) { .interactive:hover:not([aria-disabled="true"]):not(:disabled) { background-color: var(--_bk-interactive-hover, var(--bk-hover)); } }
  .interactive:active:not([aria-disabled="true"]):not(:disabled) { background-color: var(--_bk-interactive-pressed, var(--bk-pressed)); }
  .interactive.filled { background: var(--_bk-interactive-bg); }
  @media (hover: hover) {
    .interactive.filled:hover:not([aria-disabled="true"]):not(:disabled) {
      background-color: var(--_bk-interactive-bg);
      background-image: linear-gradient(var(--_bk-interactive-hover, var(--bk-hover)), var(--_bk-interactive-hover, var(--bk-hover)));
    }
  }
  .interactive.filled:active:not([aria-disabled="true"]):not(:disabled) {
    background-color: var(--_bk-interactive-bg);
    background-image: linear-gradient(var(--_bk-interactive-pressed, var(--bk-pressed)), var(--_bk-interactive-pressed, var(--bk-pressed)));
  }
  .interactive:focus { outline: none; }
  .interactive:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--_bk-interactive-focus-offset, var(--bk-focus-offset)); }
  .interactive:disabled, .interactive[aria-disabled="true"] { opacity: var(--bk-disabled-opacity); cursor: not-allowed; }
`,Ke=m`
  [popover] {
    --_bk-popup-shift: 0 calc(-1 * var(--bk-space-1));
    opacity: 0; translate: var(--_bk-popup-shift);
    transition: opacity var(--bk-duration-fast) var(--bk-ease), translate var(--bk-duration-fast) var(--bk-ease),
      overlay var(--bk-duration-fast) allow-discrete, display var(--bk-duration-fast) allow-discrete;
  }
  [popover][data-side="top"] { --_bk-popup-shift: 0 var(--bk-space-1); }
  [popover][data-side="left"] { --_bk-popup-shift: var(--bk-space-1) 0; }
  [popover][data-side="right"] { --_bk-popup-shift: calc(-1 * var(--bk-space-1)) 0; }
  [popover]:popover-open { opacity: 1; translate: 0 0; }
  @starting-style { [popover]:popover-open { opacity: 0; translate: var(--_bk-popup-shift); } }
  @media (prefers-reduced-motion: reduce) { [popover], [popover]:popover-open { translate: none; } }
`,Ze=m`
  [popover] {
    box-sizing: border-box; margin: 0; padding: var(--_bk-popup-padding, var(--bk-space-1));
    max-width: min(var(--_bk-popup-max-width, 100vw), calc(100vw - 2 * var(--bk-space-2)));
    max-height: min(var(--_bk-popup-max-height, 100dvh), calc(100dvh - 2 * var(--bk-space-2)));
    overflow: auto; overscroll-behavior: contain;
    background: var(--_bk-popup-bg, var(--bk-layer-overlay-bg)); color: var(--_bk-popup-fg, var(--bk-text));
    border: var(--bk-border-width) solid var(--_bk-popup-border, var(--bk-layer-overlay-border));
    border-radius: var(--_bk-popup-radius, var(--bk-radius-md));
    /* A popup of rows (menu, list of options, nav flyout) uses this radius: concentric with the rows, so the corners
       of a highlighted row and of the frame keep one distance. */
    --_bk-popup-row-radius: calc(var(--bk-row-radius) + var(--_bk-popup-padding, var(--bk-space-1)) + var(--bk-border-width));
    box-shadow: var(--_bk-popup-shadow, var(--bk-layer-overlay-shadow)); font-family: var(--bk-font);
    /* The rows of a popup do not take the start column of a card around it. */
    --_bk-card-start-size: initial; --_bk-card-start-gap: initial;
  }
  @media (forced-colors: active) { [popover] { border-color: CanvasText; } }
`,Nt=m`
  .group-label {
    padding: var(--_bk-group-label-padding, var(--bk-space-2) var(--bk-row-pad-inline) var(--bk-space-1));
    font-size: var(--_bk-group-label-size, var(--bk-group-label-size, var(--bk-text-xs)));
    font-weight: var(--_bk-group-label-weight, var(--bk-group-label-weight, var(--bk-label-weight, var(--bk-weight-medium))));
    font-family: var(--bk-font-label, inherit);
    text-transform: var(--bk-group-label-transform, var(--bk-label-transform, none));
    letter-spacing: var(--bk-group-label-tracking, var(--bk-label-tracking, normal));
    color: var(--_bk-group-label-color, var(--bk-group-label-color, var(--bk-text-muted)));
    line-height: var(--bk-line-height-tight); user-select: none;
  }
`;function qr(r){let e=(t,a)=>`@container (max-width: ${t}px) { ${r(`:host(:is(${a.map(i=>`[collapse="${i}"]`).join(", ")}))`)} }`;return O([e(480,["sm"]),e(640,["","md"]),e(960,["lg"])].join(`
`))}var Rr="position: absolute; inset-block-start: 0; inset-inline-start: 0; width: 1px; height: 1px; margin: -1px; padding: 0; border: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap;",Ml=[1,2,3,4,5,6,7,8],Ht=O(Ml.map(r=>`:host([hue="${r}"]) {
  --_bk-hue-solid: var(--bk-hue-${r}-solid); --_bk-hue-on: var(--bk-on-hue-${r});
  --_bk-hue-soft: var(--bk-hue-${r}-soft); --_bk-hue-text: var(--bk-hue-${r}-text);
}`).join(`
`)),Bt=O(`:host(:is(${Ml.map(r=>`[hue="${r}"]`).join(", ")}))`);var Ol={};var fo=class extends w{static properties={name:{reflect:!0,useDefault:!0},label:{},size:{reflect:!0},spin:{type:Boolean,reflect:!0,useDefault:!0},tone:{reflect:!0},muted:{type:Boolean,reflect:!0}};off;internals=this.attachInternals();constructor(){super(),this.name="",this.label="",this.muted=!1,this.spin=!1}static styles=[x,m`
    :host {
      display: inline-flex; flex: none; vertical-align: middle;
      width: var(--bk-icon-size, 1em); height: var(--bk-icon-size, 1em);
      /* currentColor on color is the colour of the text around it. */
      --_bk-icon-c: currentColor; color: var(--bk-icon-color, var(--_bk-icon-c));
    }
    :host([muted]) { --_bk-icon-c: var(--bk-text-muted); }
    :host([tone="neutral"]) { --_bk-icon-c: var(--bk-text); }
    :host([tone="accent"]) { --_bk-icon-c: var(--bk-accent-text); }
    :host([tone="info"]) { --_bk-icon-c: var(--bk-info-text); }
    :host([tone="success"]) { --_bk-icon-c: var(--bk-success-text); }
    :host([tone="warning"]) { --_bk-icon-c: var(--bk-warning-text); }
    :host([tone="danger"]) { --_bk-icon-c: var(--bk-danger-text); }
    :host([tone="attention"]) { --_bk-icon-c: var(--bk-attention-text); }
    :host([size="xs"]) { --bk-icon-size: var(--bk-icon-xs); }
    :host([size="sm"]) { --bk-icon-size: var(--bk-icon-sm); }
    :host([size="md"]) { --bk-icon-size: var(--bk-icon-md); }
    :host([size="lg"]) { --bk-icon-size: var(--bk-icon-lg); }
    :host([size="xl"]) { --bk-icon-size: var(--bk-icon-xl); }
    svg { width: 100%; height: 100%; display: block; }
    /* An SVG with its own fill (a stroke icon has fill="none") keeps it; its stroke stays as the SVG sets it. */
    svg:not([fill]) { fill: currentColor; }
    :host([spin]) svg { animation: bk-icon-spin var(--bk-icon-spin-duration, calc(3 * var(--bk-duration-slow))) linear infinite; }
    @keyframes bk-icon-spin { to { transform: rotate(1turn); } }
    @media (prefers-reduced-motion: reduce) { :host([spin]) svg { animation: none; } }
  `];willUpdate(e){if(e.has("name")&&this.name&&!!1&&!uo(this.name)&&up(this.name),!e.has("label"))return;let t=this.internals;t.role=this.label?"img":null,t.ariaLabel=this.label||null,t.ariaHidden=this.label?null:"true"}connectedCallback(){super.connectedCallback(),this.off=gl(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this.off?.()}render(){return mp(this.name)??c}},Il=new Set,pp=new Set;function up(r){if(Il.has(r))return;Il.add(r);let e=Ol[r];if(e){pp.add(r),e().catch(()=>console.warn(`<bk-icon>: cannot load the icon "${r}".`));return}console.warn(`<bk-icon>: no code loaded the icon "${r}". For an icon of the core set, add: import "@bk2k/ui/icons/${r}.js"; for another icon, register it with registerIcons().`)}var Fl=new Map;function mp(r){let e=uo(r);if(!e)return;let t=Fl.get(e);if(!t){let a=e.replace("<svg",'<svg part="svg" aria-hidden="true" focusable="false"');t={_$litType$:1,strings:Object.assign([a],{raw:[a]}),values:[]},Fl.set(e,t)}return t}g("bk-icon",fo);var k=r=>r??c;var Nl;var Hl=new Set;function Ul(r){return r===void 0||!Nl?r:Nl(r)}var ko=new WeakMap;function Wl(r){for(let e of r){let t=e.getAttribute("href");if(t===null)continue;let a=e.getAttribute("data-bk-href"),i=a!==null&&ko.get(e)===t?a:t,o=Ul(i);o===i?(e.removeAttribute("data-bk-href"),ko.delete(e)):(a!==i&&e.setAttribute("data-bk-href",i),ko.set(e,o)),t!==o&&e.setAttribute("href",o)}}var Bl=new WeakSet;function vo(r,e,t=r){if(e.defaultPrevented||Bl.has(e)||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;let a=r.getAttribute("href");if(a===null||r.hasAttribute("download"))return;let i=r.getAttribute("target");i&&i.toLowerCase()!=="_self"||(Bl.add(e),M(t,"navigate",{href:a},!0)||e.preventDefault())}function go(r){return r.composedPath().find(e=>e instanceof HTMLAnchorElement)}function wo(r,e){let t=e.currentTarget instanceof HTMLAnchorElement?e.currentTarget:go(e);t&&vo(t,e,r)}var H=class{host;constructor(e){this.host=e,e.addController(this)}hostConnected(){Hl.add(this.host)}hostDisconnected(){Hl.delete(this.host)}href(e){return Ul(e)}click=e=>wo(this.host,e)};var ze=class{host;active=!1;visible=!1;shownAt=0;timer=0;constructor(e){this.host=e,e.addController(this)}set(e){if(e!==this.active){if(!1){this.active=e;return}if(this.active=e,clearTimeout(this.timer),e){if(this.visible)return;let{delay:t}=this.read();t<=0?this.show(!0):this.timer=window.setTimeout(()=>this.show(!0),t)}else if(this.visible){let{min:t}=this.read(),a=t-(performance.now()-this.shownAt);a<=0?this.show(!1):this.timer=window.setTimeout(()=>this.show(!1),a)}}}hostDisconnected(){clearTimeout(this.timer),this.visible=!1,this.shownAt=0}hostConnected(){this.active&&!this.visible&&(this.active=!1,this.set(!0))}show(e){this.visible=e,e&&(this.shownAt=performance.now()),this.host.requestUpdate()}read(){return fp(this.host)}};function fp(r){if(!r.isConnected)return{delay:200,min:400};let e=document.createElement("span");e.style.cssText="position: absolute; visibility: hidden; pointer-events: none",(r.shadowRoot??r).appendChild(e);let t=getComputedStyle(e),a=(o,s)=>{e.style.transitionDuration=`var(${o}, ${s}ms)`;let l=t.transitionDuration.split(",")[0].trim(),d=parseFloat(l);return Number.isFinite(d)?l.endsWith("ms")?d:d*1e3:s},i={delay:a("--bk-loading-delay",200),min:a("--bk-loading-min",400)};return e.remove(),i}var yo=8,kp=typeof CSS<"u"&&!!CSS.supports?.("anchor-name: --a"),vp=0,jl=new WeakMap;function gp(r,e=!1){let[t,a]=String(r||"bottom-start").split("-");return{side:t==="start"?e?"right":"left":t==="end"?e?"left":"right":t==="top"||t==="left"||t==="right"?t:"bottom",align:a==="start"||a==="end"?a:"center"}}var Kl={top:"bottom",bottom:"top",left:"right",right:"left"};function wp(r,e){return r==="top"||r==="bottom"?`${r} ${e==="start"?"span-x-end":e==="end"?"span-x-start":"center"}`:`${r} ${e==="start"?"span-bottom":e==="end"?"span-top":"center"}`}var yp={bottom:"marginTop",top:"marginBottom",right:"marginLeft",left:"marginRight"};function xp(r,e,t){let{width:a,height:i}=e,{width:o,height:s}=t.viewport,l=t.offset,d=t.side,h={top:r.top,bottom:s-r.bottom,left:r.left,right:o-r.right},p=d==="top"||d==="bottom"?i+l:a+l;h[d]<p+yo&&h[Kl[d]]>h[d]&&(d=Kl[d]);let u,f,$=(_,R,z)=>Math.max(yo,Math.min(_,z-R-yo));if(d==="top"||d==="bottom"){f=d==="bottom"?r.bottom+l:r.top-l-i;let _=t.rtl?r.right-a:r.left,R=t.rtl?r.left:r.right-a;u=t.align==="start"?_:t.align==="end"?R:r.left+(r.width-a)/2,u=$(u,a,o)}else u=d==="right"?r.right+l:r.left-l-a,f=t.align==="start"?r.top:t.align==="end"?r.bottom-i:r.top+(r.height-i)/2,f=$(f,i,s);return{x:Math.round(u),y:Math.round(f),side:d}}function Ee(r,e,t={}){let a=getComputedStyle(e).direction==="rtl",{side:i,align:o}=gp(t.placement,a),s=t.offset??4,l=e.getRootNode()===r.getRootNode(),d=t.strategy==="css"||t.strategy!=="js"&&kp&&l,h=r.style;if(h.position="fixed",h.inset="auto",h.margin="0",r.dataset.side=i,d){let R=jl.get(e);return R||jl.set(e,R=`--bk-anchor-${++vp}`),e.style.setProperty("anchor-name",R),h.setProperty("position-anchor",R),h.setProperty("position-area",wp(i,o)),h.setProperty("position-try-fallbacks",i==="top"||i==="bottom"?"flip-block, flip-inline, flip-block flip-inline":"flip-inline, flip-block, flip-inline flip-block"),h[yp[i]]=`${s}px`,()=>{}}for(let R of["position-anchor","position-area","position-try-fallbacks"])h.removeProperty(R);let p=()=>{if(!e.isConnected||!r.isConnected)return;let R=e.getBoundingClientRect(),z=xp(R,{width:r.offsetWidth,height:r.offsetHeight},{side:i,align:o,offset:s,rtl:a,viewport:{width:document.documentElement.clientWidth,height:window.innerHeight}});h.left=`${z.x}px`,h.top=`${z.y}px`,r.dataset.side!==z.side&&(r.dataset.side=z.side)},u=0,f=()=>{u||(u=requestAnimationFrame(()=>{u=0,p()}))};p();let $={capture:!0,passive:!0};window.addEventListener("scroll",f,$),window.addEventListener("resize",f,{passive:!0});let _=typeof ResizeObserver<"u"?new ResizeObserver(f):void 0;return _?.observe(r),_?.observe(e),()=>{cancelAnimationFrame(u),u=0,window.removeEventListener("scroll",f,$),window.removeEventListener("resize",f),_?.disconnect()}}function Qe(r){let e=r.style;e.marginTop="var(--_bk-popup-offset, var(--bk-space-1))";let t=parseFloat(getComputedStyle(r).marginTop);return e.marginTop="",Number.isFinite(t)?t:4}function Lr(r,e){if(e==="always")return!0;if(e==="never")return!1;let t=r.style;t.marginTop="var(--bk-sheet-below, 40rem)";let a=parseFloat(getComputedStyle(r).marginTop);return t.marginTop="",a>0&&document.documentElement.clientWidth<a}function Ut(r){let e=r.shadowRoot;if(e?.delegatesFocus){let t=e.querySelector("button, a[href], input, select, textarea, [tabindex]");if(t)return t}return r}function Da(r){let e=Ut(r);return r.hasAttribute("disabled")||e.matches(":disabled")||e.getAttribute("aria-disabled")==="true"}function Ve(r){if(!1)return null;let e=r instanceof Element?[r]:r?[...r]:[];return e.length?e:null}function B(r,e){if(typeof r.forwardAria=="function"){r.forwardAria(e);return}let t=Ut(r),a=(i,o)=>{o!==void 0&&(o===null?t.removeAttribute(i):t.setAttribute(i,o))};a("aria-haspopup",e.haspopup),a("aria-expanded",e.expanded===void 0?void 0:e.expanded===null?null:String(e.expanded)),e.controls!==void 0&&"ariaControlsElements"in t&&(t.ariaControlsElements=Ve(e.controls)),e.details!==void 0&&"ariaDetailsElements"in t&&(t.ariaDetailsElements=Ve(e.details)),e.description!==void 0&&(t.ariaDescription=e.description)}function V(r=document){let e=r.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function pe(r,e){for(let t=e??null;t;t=t.parentNode??(t instanceof ShadowRoot?t.host:null))if(t===r)return!0;return!1}function Dr(r){return r?.updateComplete??Promise.resolve()}var $p=Sr`<path class="track" d="M2 12h4l3-7 5 14 3-7h5"></path><path class="beat" d="M2 12h4l3-7 5 14 3-7h5"></path>`,xo=class extends w{static properties={label:{},size:{reflect:!0},variant:{reflect:!0,useDefault:!0}};internals=this.attachInternals();constructor(){super(),this.label="",this.variant="ring"}static styles=[x,m`
    :host { display: inline-flex; vertical-align: middle; width: var(--bk-spinner-size, 1em); height: var(--bk-spinner-size, 1em); }
    :host([size="sm"]) { --bk-spinner-size: var(--bk-icon-sm); }
    :host([size="md"]) { --bk-spinner-size: var(--bk-icon-md); }
    :host([size="lg"]) { --bk-spinner-size: calc(2 * var(--bk-icon-sm)); }
    svg { width: 100%; height: 100%; animation: spin var(--bk-spinner-duration, 0.8s) linear infinite; }
    circle { fill: none; stroke-width: var(--bk-spinner-width, 2.5); }
    .track { stroke: var(--bk-spinner-track, color-mix(in oklab, currentColor 18%, transparent)); }
    .arc { stroke: var(--bk-spinner-color, currentColor); stroke-linecap: round; stroke-dasharray: 40 100; }
    @keyframes spin { to { transform: rotate(1turn); } }
    @media (prefers-reduced-motion: reduce) { svg { animation-duration: 2.4s; } }
    /* pulse: the svg stands still, the beat (a 14 long dash on a 40 long line) runs along the trace.
       The dash pattern repeats every 54, so one beat leaves on the right while the next one enters on the left. */
    svg.pulse { overflow: visible; animation: none; }
    path { fill: none; stroke-width: var(--bk-spinner-width, 2.5); stroke-linecap: round; stroke-linejoin: round; }
    svg.pulse { --_bk-spinner-c: var(--bk-spinner-pulse-color, var(--bk-spinner-color, currentColor)); }
    path.track { stroke: var(--bk-spinner-track, color-mix(in oklab, var(--_bk-spinner-c) 30%, transparent)); }
    path.beat { stroke: var(--_bk-spinner-c); stroke-dasharray: 14 40; animation: beat var(--bk-spinner-duration, 1.3s) cubic-bezier(0.4, 0, 0.6, 1) infinite; }
    @keyframes beat { from { stroke-dashoffset: 14; } to { stroke-dashoffset: -40; } }
    @media (prefers-reduced-motion: reduce) { path.beat { display: none; } path.track { stroke: var(--_bk-spinner-c); } }
    @media (forced-colors: active) { path.track { stroke: GrayText; } path.beat { stroke: CanvasText; } }
  `];willUpdate(e){if(!e.has("label"))return;let t=this.internals;t.role=this.label?"status":null,t.ariaLabel=this.label||null,t.ariaHidden=this.label?null:"true"}render(){return this.variant==="pulse"?n`<svg class="pulse" viewBox="0 0 24 24" part="svg">${$p}</svg>`:n`<svg viewBox="0 0 24 24" part="svg"><circle class="track" cx="12" cy="12" r="9.5"></circle><circle class="arc" cx="12" cy="12" r="9.5"></circle></svg>`}};g("bk-spinner",xo);var $o;function Pr(r){return r==="2xs"||r==="xs"||r==="sm"||r==="md"||r==="lg"||r==="xl"}function Zl(r){return r==="sm"||r==="md"||r==="lg"||r==="xl"}function Mr(r,e,t=0){if(typeof document>"u"||!r.isConnected)return t;let a=$o?.ownerDocument===r.ownerDocument?$o:$o=r.ownerDocument.createElement("span");a.style.cssText=`position: absolute; visibility: hidden; pointer-events: none; margin-left: ${e.startsWith("--")?`var(${e})`:e}`,(r.shadowRoot??r).appendChild(a);let i=parseFloat(getComputedStyle(a).marginLeft);return a.remove(),Number.isFinite(i)?i:t}S("de","shortcuts",{keyAlt:"Alt",keyBackspace:"R\xFCcktaste",keyCommand:"Befehl",keyControl:"Control",keyCtrl:"Strg",keyDelete:"Entf",keyEnter:"Eingabe",keyEscape:"Esc",keyMeta:"Win",keyOption:"Wahl",keyShift:"Umschalt",keySpace:"Leertaste",keyTab:"Tab"});var yt=new Map,gt=[],_o=new Set,Vl=new Map,Ql;function Ir(){if(Ql!==void 0)return Ql;let r=globalThis.navigator;return r?/mac|iphone|ipad|ipod/i.test(r.userAgentData?.platform||r.platform||r.userAgent||""):!1}function Fr(r){return _o.add(r),()=>_o.delete(r)}function Gl(){_o.forEach(r=>r())}function Wt(r){for(let e of r)yt.set(e.id,{...e});return Gl(),()=>{for(let e of r)yt.get(e.id)?.keys===e.keys&&yt.delete(e.id);Gl()}}function Nr(r){return yt.get(r)}function jt(r,e){!gt.length&&typeof window<"u"&&window.addEventListener("keydown",Yl,!0);let t={id:r,run:e};return gt.push(t),()=>{let a=gt.indexOf(t);a<0||(gt.splice(a,1),!gt.length&&typeof window<"u"&&window.removeEventListener("keydown",Yl,!0))}}var ed={esc:"Escape",escape:"Escape",enter:"Enter",return:"Enter",space:"Space",spacebar:"Space",tab:"Tab",backspace:"Backspace",delete:"Delete",del:"Delete",insert:"Insert",up:"ArrowUp",down:"ArrowDown",left:"ArrowLeft",right:"ArrowRight",arrowup:"ArrowUp",arrowdown:"ArrowDown",arrowleft:"ArrowLeft",arrowright:"ArrowRight",home:"Home",end:"End",pageup:"PageUp",pagedown:"PageDown",plus:"+"},_p={"/":"Slash",",":"Comma",".":"Period",";":"Semicolon","'":"Quote","[":"BracketLeft","]":"BracketRight","-":"Minus","=":"Equal","\\":"Backslash","`":"Backquote"};function td(r){let e=r.length===1?r.toUpperCase():r;return e.length===1?e:r}var Sp=r=>/^[a-z0-9]$/i.test(r.key)?r.key.toUpperCase():void 0;function Hr(r,e=Ir()){let t=`${e}|${r}`,a=Vl.get(t);if(a)return a;let i=r.trim().replace(/\+\+$/,"+plus").split("+").map(d=>d.trim()).filter(Boolean),o=i.pop()??"",s={ctrl:!1,meta:!1,alt:!1,shift:!1,key:""};for(let d of i){let h=d.toLowerCase();h==="mod"?e?s.meta=!0:s.ctrl=!0:h==="ctrl"||h==="control"?s.ctrl=!0:h==="meta"||h==="cmd"||h==="command"||h==="super"||h==="win"?s.meta=!0:h==="alt"||h==="option"||h==="opt"?s.alt=!0:h==="shift"&&(s.shift=!0)}let l=ed[o.toLowerCase()];return s.key=l??(/^f\d{1,2}$/i.test(o)?o.toUpperCase():td(o)),Vl.set(t,s),s}function Tp(r){return/^[A-Z]$/.test(r)?`Key${r}`:/^\d$/.test(r)?`Digit${r}`:r==="+"?"Equal":_p[r]??r}function Cp(r,e){let t=Hr(e);if(r.ctrlKey!==t.ctrl||r.metaKey!==t.meta||r.altKey!==t.alt)return!1;let a=Tp(t.key);if(r.code&&r.code!=="Unidentified"){let o=/^[A-Z0-9]$/.test(t.key)?Sp(r):void 0;return o?o===t.key&&r.shiftKey===t.shift:r.code===a&&r.shiftKey===t.shift?!0:t.key.length===1&&!/^[A-Z0-9]$/.test(t.key)&&td(r.key)===t.key&&(t.shift?r.shiftKey:!0)}return r.shiftKey!==t.shift&&!(t.key.length===1&&!/^[A-Z0-9]$/.test(t.key))?!1:(r.key===" "?"Space":r.key.length===1?r.key.toUpperCase():r.key)===t.key}var Ap="data-bk-records-keys",zp=/^(text|search|email|url|tel|password|number|date|datetime-local|month|week|time)$/i,Ep=new Set(["combobox","listbox","option","searchbox","spinbutton","textbox"]),qp=new Set(["gridcell","menuitem","menuitemcheckbox","menuitemradio","radio","separator","slider","tab","treeitem"]),Rp=new Set(["bk-radio","bk-tree-item"]),Jl=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End","PageUp","PageDown"," ","Enter"]);function Lp(r,e){if(!(r instanceof HTMLElement))return!1;if(r instanceof HTMLInputElement)return zp.test(r.type||"text")?!0:r.type==="range"&&(e===void 0||Jl.has(e));if(r instanceof HTMLTextAreaElement||r instanceof HTMLSelectElement||r.isContentEditable)return!0;let t=r.getAttribute("role")??"";return Ep.has(t)?!0:(Rp.has(r.localName)||qp.has(t)&&(t!=="separator"||r.tabIndex>=0))&&(e===void 0||Jl.has(e))}function Yl(r){if(r.repeat||r.isComposing||r.defaultPrevented)return;let e=r.composedPath()[0];if(e instanceof Element&&e.hasAttribute(Ap))return;let t=new Set;for(let s of yt.values())Cp(r,s.keys)&&t.add(s.id);if(!t.size)return;let a=r.composedPath(),i=a.some(s=>s instanceof Element&&s.hasAttribute("data-own-keys")),o=Lp(a[0],r.key);for(let s=gt.length-1;s>=0;s--){let l=gt[s];if(!l||!t.has(l.id))continue;let d=yt.get(l.id);if(!(i&&!d?.global)&&!(o&&!d?.global&&!d?.fields)&&l.run(r)!==!1){r.preventDefault(),r.stopPropagation();return}}}function wt(r,e){return U(r,e)}function ad(){return globalThis.document?.documentElement.lang||"en"}var So={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192"},Xl={Enter:"\u21A9",Tab:"\u21E5",Backspace:"\u232B",Delete:"\u2326",PageUp:"\u21DE",PageDown:"\u21DF",Home:"\u2196",End:"\u2198"},Or={Enter:"keyEnter",Escape:"keyEscape",Space:"keySpace",Tab:"keyTab",Backspace:"keyBackspace",Delete:"keyDelete"};function To(r){return yt.get(r)?.keys??r}function Dp(r,e,t){return So[r]?So[r]:e&&Xl[r]?Xl[r]:Or[r]?wt(t,Or[r]):r==="PageUp"?"PgUp":r==="PageDown"?"PgDn":r}function Pa(r,e={}){let t=To(r);if(!t)return[];let a=e.apple??Ir(),i=e.locale??ad(),o=Hr(t,a),s=[];return a?(o.ctrl&&s.push("\u2303"),o.alt&&s.push("\u2325"),o.shift&&s.push("\u21E7"),o.meta&&s.push("\u2318")):(o.ctrl&&s.push(wt(i,"keyCtrl")),o.alt&&s.push(wt(i,"keyAlt")),o.shift&&s.push(wt(i,"keyShift")),o.meta&&s.push(wt(i,"keyMeta"))),o.key&&s.push(Dp(o.key,a,i)),s}function rd(r,e={}){let t=e.apple??Ir();return Pa(r,{...e,apple:t}).join(t?"":"+")}function id(r,e={}){let t=e.apple??Ir();if(!t)return Pa(r,e).join(" ");let a=e.locale??ad(),i={"\u2303":"keyControl","\u2325":"keyOption","\u21E7":"keyShift","\u2318":"keyCommand"},o=To(r),s=Hr(o,t),l=So[s.key]?s.key.replace("Arrow",""):Or[s.key]?wt(a,Or[s.key]):s.key;return[...Pa(o,{...e,apple:t}).slice(0,-1).map(d=>wt(a,i[d]??d)),l].join(" ")}function Kt(r){let e=To(r);if(!e)return"";let t=Hr(e),a=t.key==="Space"?"Space":t.key==="+"?"Plus":t.key;return[t.ctrl&&"Control",t.alt&&"Alt",t.shift&&"Shift",t.meta&&"Meta",a].filter(Boolean).join("+")}function od(r){if(Ma(r))return!0;let e=r?.trim().toLowerCase()??"";return e in ed&&e.length>1&&e!=="plus"||/^f([1-9]|1[0-9]|2[0-4])$/.test(e)}function Ma(r){return!!r&&/^\s*(mod|ctrl|control|cmd|command|meta|alt|option|opt|shift|super|win)\s*\+\s*\S/i.test(r)}var Co=class extends w{static properties={keys:{},shortcut:{},size:{reflect:!0,useDefault:!0}};i18n=new C(this);internals=this.attachInternals();unsubscribe;constructor(){super(),this.size="md"}connectedCallback(){super.connectedCallback(),this.unsubscribe=Fr(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.()}static styles=[x,I,m`
    :host {
      display: inline-flex; align-items: center; vertical-align: middle; gap: var(--bk-kbd-gap, var(--bk-space-0));
      font-size: var(--bk-kbd-font-size, var(--bk-text-xs)); white-space: nowrap;
    }
    :host(:state(empty)) { display: none; }
    :host([size="sm"]) { font-size: var(--bk-kbd-font-size, var(--bk-text-2xs)); }
    :host([size="lg"]) { font-size: var(--bk-kbd-font-size, var(--bk-text-sm)); }
    kbd {
      display: inline-grid; place-items: center; box-sizing: border-box;
      min-width: var(--bk-kbd-height, 1.75em); height: var(--bk-kbd-height, 1.75em); padding: 0 var(--bk-kbd-padding, var(--bk-space-1));
      font-family: var(--bk-kbd-font, var(--bk-font)); font-size: inherit; font-weight: var(--bk-kbd-font-weight, var(--bk-weight-medium));
      line-height: 1; color: var(--bk-kbd-fg, var(--bk-text-muted)); background: var(--bk-kbd-bg, var(--bk-surface-2));
      border: var(--bk-border-width) solid var(--bk-kbd-border, var(--bk-line-mid)); border-bottom-width: 2px;
      border-radius: var(--bk-kbd-radius, var(--bk-radius-xs));
    }
    .caps { display: contents; }
    @media (forced-colors: active) { kbd { border-color: CanvasText; } }
  `];get source(){let e=this.shortcut?.trim();return e?Nr(e)?.keys??"":(this.keys??"").trim()}willUpdate(e){super.willUpdate(e),this.shortcut?.trim()&&!this.source?this.internals.states.add("empty"):this.internals.states.delete("empty")}render(){let e=this.source;if(!e&&this.shortcut?.trim())return c;if(!e)return n`<kbd part="key" translate="no"><slot></slot></kbd>`;let t=this.i18n.locale,a=Pa(e,{locale:t});return a.length?n`<span class="caps" aria-hidden="true" translate="no">${a.map(i=>n`<kbd part="key">${i}</kbd>`)}</span><span
      class="sr-only">${id(e,{locale:t})}</span>`:c}};g("bk-kbd",Co);var Pp=100,Mp=300,qe=null,sd=0,nd=r=>r instanceof Element?r.getAttribute("aria-hidden")==="true"?"":[...r.childNodes].map(nd).join(""):r.nodeType===Node.TEXT_NODE?r.textContent??"":"",Ao=class extends w{static properties={content:{},shortcut:{},for:{reflect:!0},placement:{reflect:!0,useDefault:!0},delay:{type:Number},open:{type:Boolean,reflect:!0}};target=null;listenEl=null;described=null;showTimer;hideTimer;stopAnchor;constructor(){super(),this.content="",this.placement="top",this.delay=400,this.open=!1}static styles=[x,m`
    :host { display: inline-flex; vertical-align: middle; }
    :host([for]) { display: contents; }
    :host([for]) .anchor { display: none; }
    .anchor { display: inline-flex; max-width: 100%; }
    .tip {
      box-sizing: border-box; margin: 0; padding: var(--bk-tooltip-padding, var(--bk-space-1) var(--bk-space-2)); width: max-content;
      max-width: min(var(--bk-tooltip-max-width, var(--bk-popup-width-sm)), calc(100vw - 2 * var(--bk-space-2))); overflow: visible;
      background: var(--bk-tooltip-bg, var(--bk-text)); color: var(--bk-tooltip-fg, var(--bk-surface));
      border: var(--bk-border-width) solid transparent; border-radius: var(--bk-tooltip-radius, var(--bk-radius-sm));
      box-shadow: var(--bk-tooltip-shadow, var(--bk-layer-overlay-shadow));
      font-family: var(--bk-font); font-size: var(--bk-tooltip-font-size, var(--bk-text-xs));
      font-weight: var(--bk-tooltip-font-weight, var(--bk-weight-medium)); line-height: var(--bk-line-height-tight);
      text-align: start; overflow-wrap: break-word; white-space: normal;
      --_bk-tooltip-from: 0 var(--bk-space-0);
      opacity: 0; translate: var(--_bk-tooltip-from);
      transition: opacity var(--bk-duration-fast) var(--bk-ease), translate var(--bk-duration-fast) var(--bk-ease),
        overlay var(--bk-duration-fast) allow-discrete, display var(--bk-duration-fast) allow-discrete;
    }
    .keys { margin-inline-start: var(--bk-space-1-5); vertical-align: middle; --bk-kbd-bg: transparent; --bk-kbd-fg: inherit; --bk-kbd-border: currentColor; }
    .tip[data-side="bottom"] { --_bk-tooltip-from: 0 calc(-1 * var(--bk-space-0)); }
    .tip[data-side="left"] { --_bk-tooltip-from: var(--bk-space-0) 0; }
    .tip[data-side="right"] { --_bk-tooltip-from: calc(-1 * var(--bk-space-0)) 0; }
    .tip:popover-open { opacity: 1; translate: 0 0; }
    @starting-style { .tip:popover-open { opacity: 0; translate: var(--_bk-tooltip-from); } }
    @media (forced-colors: active) { .tip { border-color: CanvasText; } }
  `];get tip(){return this.renderRoot?.querySelector(".tip")??null}get anchorEl(){return this.renderRoot?.querySelector(".anchor")??null}show(){this.target&&Ut(this.target).getAttribute("aria-expanded")==="true"||(clearTimeout(this.showTimer),clearTimeout(this.hideTimer),this.open=!0)}hide(){clearTimeout(this.showTimer),clearTimeout(this.hideTimer),this.open=!1}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.resolveTarget()}disconnectedCallback(){super.disconnectedCallback(),this.hide(),this.unbind(),this.stopAnchor?.(),this.stopAnchor=void 0,document.removeEventListener("keydown",this.onDocKeydown,!0),qe===this&&(qe=null)}firstUpdated(){this.resolveTarget()}updated(e){if(e.has("for")&&this.resolveTarget(),(e.has("content")||e.has("shortcut"))&&this.target&&this.describe(),!e.has("open"))return;let t=this.tip;if(!(!t||!this.isConnected))if(this.open&&!t.matches(":popover-open")){qe&&qe!==this&&qe.hide(),qe=this,t.showPopover();let a=this.for?this.target:this.anchorEl;a&&(this.stopAnchor=Ee(t,a,{placement:this.placement,offset:Mr(t,"var(--bk-tooltip-offset, var(--bk-space-1-5))",6)})),document.addEventListener("keydown",this.onDocKeydown,!0)}else!this.open&&t.matches(":popover-open")&&(t.hidePopover(),this.stopAnchor?.(),this.stopAnchor=void 0,document.removeEventListener("keydown",this.onDocKeydown,!0),sd=Date.now(),qe===this&&(qe=null))}resolveTarget(){let e=null;this.for?e=this.getRootNode().getElementById?.(this.for)??null:e=this.renderRoot?.querySelector("slot:not([name])")?.assignedElements()[0]??null;let t=this.for?e:this.anchorEl;if(e===this.target&&t===this.listenEl)return;this.unbind(),this.target=e,this.listenEl=e?t:null;let a=this.listenEl;a&&(a.addEventListener("pointerenter",this.onEnter),a.addEventListener("pointerleave",this.onLeave),a.addEventListener("pointerdown",this.onPointerDown),a.addEventListener("keydown",this.onTargetKeydown),a.addEventListener("focusin",this.onFocusIn),a.addEventListener("focusout",this.onFocusOut)),e&&Dr(e).then(()=>this.target===e&&this.describe())}unbind(){let e=this.listenEl;if(e&&(e.removeEventListener("pointerenter",this.onEnter),e.removeEventListener("pointerleave",this.onLeave),e.removeEventListener("pointerdown",this.onPointerDown),e.removeEventListener("keydown",this.onTargetKeydown),e.removeEventListener("focusin",this.onFocusIn),e.removeEventListener("focusout",this.onFocusOut)),this.described){let{el:t,forwarding:a,description:i,title:o}=this.described;a?t.forwardAria({description:null,hideTitle:!1}):(t.ariaDescription=i,o!==null&&t.setAttribute("title",o)),this.described=null}this.listenEl=null,this.target=null}get text(){let e=[...this.children].filter(t=>t.slot==="content").map(nd).join(" ");return(this.content||e).replace(/\s+/g," ").trim()}describe(){if(!this.target)return;let e=this.target,t=Ut(e),a=typeof e.forwardAria=="function",i=a?e:t;(!this.described||this.described.el!==i)&&(this.described={el:i,forwarding:a,description:t.ariaDescription,title:t.getAttribute("title")},a||t.removeAttribute("title"));let o=this.text,s=(t.getAttribute("aria-label")??"").trim(),l=o&&o.toLowerCase()!==s.toLowerCase()?o:a?null:this.described.description;a?e.forwardAria({description:l,hideTitle:!0}):t.ariaDescription=l,this.shortcut&&Ma(this.shortcut)&&t.setAttribute("aria-keyshortcuts",Kt(this.shortcut))}onEnter=e=>{if(e.pointerType==="touch"||(clearTimeout(this.hideTimer),this.open))return;clearTimeout(this.showTimer);let t=Date.now()-sd<Mp||qe!==null&&qe!==this;this.showTimer=setTimeout(()=>this.show(),t?0:this.delay)};onLeave=e=>{e.pointerType!=="touch"&&(clearTimeout(this.showTimer),this.scheduleHide())};onPointerDown=()=>this.hide();onTargetKeydown=e=>{["Enter"," ","ArrowDown","ArrowUp"].includes(e.key)&&this.target&&Ut(this.target).hasAttribute("aria-haspopup")&&this.hide()};onFocusIn=()=>{V()?.matches(":focus-visible")&&this.show()};onFocusOut=()=>this.hide();onDocKeydown=e=>{e.key!=="Escape"||!this.open||(e.preventDefault(),this.hide())};scheduleHide(){clearTimeout(this.hideTimer),this.hideTimer=setTimeout(()=>this.hide(),Pp)}onTipEnter=()=>clearTimeout(this.hideTimer);onTipLeave=()=>this.scheduleHide();render(){return n`<span class="anchor" part="anchor"><slot @slotchange=${()=>this.resolveTarget()}></slot></span>
      <div class="tip" part="tooltip" popover="manual" role="tooltip" @pointerenter=${this.onTipEnter} @pointerleave=${this.onTipLeave}>
        <slot name="content" @slotchange=${()=>this.describe()}>${this.content}</slot>${this.shortcut?n`<bk-kbd class="keys" size="sm" keys=${Ma(this.shortcut)?this.shortcut:c} shortcut=${Ma(this.shortcut)?c:this.shortcut} aria-hidden="true"></bk-kbd>`:c}
      </div>`}};g("bk-tooltip",Ao);var Oa=Symbol.for("bk.submitButton"),zo=r=>typeof r[Oa]=="function"&&r[Oa]()!==null,dd=r=>r instanceof HTMLButtonElement&&r.type==="submit"||r instanceof HTMLInputElement&&(r.type==="submit"||r.type==="image");function cd(r){for(let e of r.elements)if(dd(e)||zo(e))return e;return null}function hd(r){return dd(r)?r.matches(":disabled"):zo(r)?r[Oa]()===!0:!0}function bd(r){if(!r||!r.isConnected)return;let e=cd(r);if(!e){r.requestSubmit();return}hd(e)||e.click()}var Op=new Set(["text","search","url","tel","email","password","date","month","week","time","datetime-local","number"]);function Ip(r){if(r.key!=="Enter"||r.defaultPrevented||r.isComposing)return;let e=r.composedPath()[0];if(!(e instanceof HTMLInputElement)||!Op.has(e.type))return;let t=e.form;if(!t)return;let a=cd(t);!a||!zo(a)||(r.preventDefault(),hd(a)||setTimeout(()=>a.isConnected&&a.click()))}var ld=!1;function pd(){ld||typeof document>"u"||(ld=!0,document.addEventListener("keydown",Ip))}S("de","components/bk-button",{buttonCount:"{count} neu",buttonDot:"Neue Aktivit\xE4t",cancel:"Abbrechen",content:"Inhalt",loading:"L\xE4dt\u2026",opensInNewTab:"(\xF6ffnet in neuem Tab)"});var Fp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M140-160q-24.75 0-42.37-17.63Q80-195.25 80-220v-520q0-24.75 17.63-42.38Q115.25-800 140-800h471q14.25 0 27 6.37 12.75 6.38 21 17.63l195 260q12 15.68 12 35.84Q866-460 854-444L660-184q-8.25 11.25-21 17.62-12.75 6.38-27 6.38H140Zm0-60h471l195-260-195-260H140v520Zm333-260Z"/></svg>';y({label:Fp});var ud=r=>r.stopPropagation(),Np=new Set(["bk-icon","svg","img","bk-avatar"]),Hp={fromAttribute:r=>r!==null&&r!=="false",toAttribute:r=>r?"":null},Eo=class extends w{static formAssociated=!0;static shadowRootOptions={...w.shadowRootOptions,delegatesFocus:!0};static properties={variant:{reflect:!0,useDefault:!0},tone:{reflect:!0,useDefault:!0},size:{reflect:!0,useDefault:!0},type:{reflect:!0,useDefault:!0},accept:{},multiple:{type:Boolean,reflect:!0},href:{},target:{},rel:{},download:{},name:{},value:{},command:{},commandfor:{},icon:{},iconEnd:{attribute:"icon-end"},label:{},disabled:{type:Boolean,reflect:!0},disabledReason:{attribute:"disabled-reason",reflect:!0},loading:{type:Boolean,reflect:!0},hideTooltip:{attribute:"hide-tooltip",type:Boolean,reflect:!0},block:{type:Boolean,reflect:!0},align:{reflect:!0},pressed:{reflect:!0,converter:Hp},floating:{type:Boolean,reflect:!0},collapse:{reflect:!0},current:{attribute:"aria-current"},hostExpanded:{attribute:"aria-expanded"},hostControls:{attribute:"aria-controls"},count:{type:Number},dot:{type:Boolean,reflect:!0}};files=[];internals;slots=new A(this);loader=new ze(this);i18n=new C(this);visualOnly=!1;faces=!1;links=new H(this);constructor(){super(),this.internals=this.attachInternals(),this.variant="outline",this.tone="neutral",this.size="md",this.type="button",this.multiple=!1,this.disabled=!1,this.loading=!1,this.hideTooltip=!1,this.block=!1,this.floating=!1,this.dot=!1,this.command=void 0,this.commandfor=void 0,this.addEventListener("click",e=>{if(this.inactive){e.preventDefault(),e.stopImmediatePropagation();return}if(this.href)return;if(this.type==="file"){this.showPicker();return}let t=this.internals.form;if(t)if(this.type==="submit")if(this.name||this.value){let a=Object.assign(document.createElement("button"),{type:"submit",name:this.name,value:this.value??"",hidden:!0});t.append(a),t.requestSubmit(a),a.remove()}else t.requestSubmit();else this.type==="reset"&&t.reset()})}get form(){return this.internals.form}showPicker(){this.type!=="file"||this.inactive||this.renderRoot.querySelector("input[type=file]")?.click()}onPicked=e=>{e.stopPropagation();let t=e.target;this.files=Array.from(t.files??[]),t.value="",P(this,"change")};onPickCancel=e=>{e.stopPropagation(),Z(this,"cancel")};fieldsetDisabled=!1;get isDisabled(){return this.disabled||this.fieldsetDisabled&&!this.href}get inactive(){return this.isDisabled||this.loading||!!this.disabledReason}shouldUpdate(e){return e.has("disabled")&&this.toggleAttribute("disabled",!!this.disabled),super.shouldUpdate(e)}formDisabledCallback(e){this.fieldsetDisabled=e,this.requestUpdate()}[Oa](){return this.type==="submit"&&!this.href?this.inactive:null}forwarded={haspopup:null,expanded:null,controls:null,description:null,hideTitle:!1};hostControlled(){if(!this.hostControls||!this.isConnected)return null;let e=this.getRootNode(),t=this.hostControls.split(/\s+/).map(a=>e.getElementById?.(a)).filter(a=>!!a);return t.length?t:null}forwardAria(e){let t=this.forwarded;this.forwarded={haspopup:e.haspopup===void 0?t.haspopup:e.haspopup,expanded:e.expanded===void 0?t.expanded:e.expanded,controls:e.controls===void 0?t.controls:e.controls,description:e.description===void 0?t.description:e.description,hideTitle:e.hideTitle??t.hideTitle},this.requestUpdate()}static styles=[x,Er,Ae,m`
    :host {
      --_bk-button-fill: initial; --_bk-button-fill-hover: initial; --_bk-button-lift-hover: initial; --_bk-button-shadow-hover: initial;
      display: inline-flex; vertical-align: middle;
      --_bk-button-h: var(--bk-button-height-md, var(--bk-control-md));
      --_bk-button-px: var(--bk-button-padding-md, var(--bk-space-4));
      --_bk-button-fs: var(--bk-button-font-size-md, var(--bk-text-md));
      --_bk-button-gap: var(--bk-button-gap, var(--bk-space-1-5));
      /* tone set (neutral) */
      --_bk-button-solid: var(--bk-button-neutral-solid, var(--bk-neutral-solid));
      --_bk-button-on: var(--bk-button-neutral-on, var(--bk-on-neutral));
      --_bk-button-solid-hover: var(--bk-button-neutral-hover, var(--bk-neutral-hover));
      --_bk-button-soft: var(--bk-button-neutral-soft, var(--bk-neutral-soft));
      --_bk-button-text: var(--bk-button-neutral-text, var(--bk-text));
      --_bk-button-frame: var(--bk-button-neutral-border, var(--bk-line-strong));
      --_bk-button-tint: var(--bk-button-neutral-tint, var(--bk-hover));
      /* variant (outline) */
      --_bk-button-bg: var(--bk-button-outline-bg, var(--bk-surface));
      --_bk-button-fg: var(--_bk-button-text);
      --_bk-button-bd: var(--_bk-button-frame);
      --_bk-button-hover: var(--bk-button-hover, var(--bk-hover));
      --_bk-button-shadow: var(--bk-button-outline-shadow, var(--bk-shadow-control));
      --_bk-button-lift-hover: var(--bk-button-outline-lift-hover);
      --_bk-button-shadow-hover: var(--bk-button-outline-shadow-hover);
    }
    :host([size="sm"]) {
      --_bk-button-h: var(--bk-button-height-sm, var(--bk-control-sm));
      --_bk-button-px: var(--bk-button-padding-sm, var(--bk-space-3));
      --_bk-button-fs: var(--bk-button-font-size-sm, var(--bk-text-sm));
      --_bk-button-gap: var(--bk-button-gap-sm, var(--bk-space-1));
    }
    :host([size="lg"]) {
      --_bk-button-h: var(--bk-button-height-lg, var(--bk-control-lg));
      --_bk-button-px: var(--bk-button-padding-lg, var(--bk-space-5));
      --_bk-button-fs: var(--bk-button-font-size-lg, var(--bk-text-lg));
      --_bk-button-gap: var(--bk-button-gap-lg, var(--bk-space-2));
    }
    :host([block]) { display: flex; }
    :host([block][align="start"]) { --_bk-button-justify: start; --_bk-button-wrap: wrap; }
    /* A block button is a row; with --bk-button-text-wrap: wrap a long label wraps, and the button grows with it. */
    :host([block]) .control {
      height: auto; min-height: var(--_bk-button-h); text-wrap-mode: var(--bk-button-text-wrap, var(--_bk-button-wrap, wrap)); text-align: var(--bk-button-justify, var(--_bk-button-justify, center)); line-height: var(--bk-line-height-tight);
      justify-content: var(--bk-button-justify, var(--_bk-button-justify, center));
      padding-block: var(--bk-button-padding-block, var(--bk-space-1-5));
    }

    :host([tone="accent"]) {
      --_bk-button-solid: var(--bk-button-accent-solid, var(--bk-accent-solid));
      --_bk-button-on: var(--bk-button-accent-on, var(--bk-on-accent));
      --_bk-button-solid-hover: var(--bk-button-accent-hover, var(--bk-accent-hover));
      --_bk-button-soft: var(--bk-button-accent-soft, var(--bk-accent-soft));
      --_bk-button-text: var(--bk-button-accent-text, var(--bk-accent-text));
      --_bk-button-frame: var(--bk-button-accent-border, var(--bk-accent-solid));
      --_bk-button-tint: var(--bk-button-accent-tint, var(--bk-accent-soft));
      --_bk-button-fill: var(--bk-button-accent-fill, linear-gradient(var(--bk-gradient-angle), var(--_bk-button-solid), color-mix(in oklch, var(--_bk-button-solid), var(--bk-button-accent-2-solid, var(--bk-accent-2-solid)) calc(var(--bk-button-gradient, var(--bk-gradient)) * 100%))));
      --_bk-button-fill-hover: var(--bk-button-accent-fill-hover, linear-gradient(var(--bk-gradient-angle), var(--_bk-button-solid-hover), color-mix(in oklch, var(--_bk-button-solid-hover), var(--bk-button-accent-2-hover, var(--bk-accent-2-hover)) calc(var(--bk-button-gradient, var(--bk-gradient)) * 100%))));
    }
    :host([tone="info"]) {
      --_bk-button-solid: var(--bk-button-info-solid, var(--bk-info-solid));
      --_bk-button-on: var(--bk-button-info-on, var(--bk-on-info));
      --_bk-button-solid-hover: var(--bk-button-info-hover, var(--bk-info-hover));
      --_bk-button-soft: var(--bk-button-info-soft, var(--bk-info-soft));
      --_bk-button-text: var(--bk-button-info-text, var(--bk-info-text));
      --_bk-button-frame: var(--bk-button-info-border, var(--bk-info-solid));
      --_bk-button-tint: var(--bk-button-info-tint, var(--bk-info-soft));
    }
    :host([tone="success"]) {
      --_bk-button-solid: var(--bk-button-success-solid, var(--bk-success-solid));
      --_bk-button-on: var(--bk-button-success-on, var(--bk-on-success));
      --_bk-button-solid-hover: var(--bk-button-success-hover, var(--bk-success-hover));
      --_bk-button-soft: var(--bk-button-success-soft, var(--bk-success-soft));
      --_bk-button-text: var(--bk-button-success-text, var(--bk-success-text));
      --_bk-button-frame: var(--bk-button-success-border, var(--bk-success-solid));
      --_bk-button-tint: var(--bk-button-success-tint, var(--bk-success-soft));
    }
    :host([tone="warning"]) {
      --_bk-button-solid: var(--bk-button-warning-solid, var(--bk-warning-solid));
      --_bk-button-on: var(--bk-button-warning-on, var(--bk-on-warning));
      --_bk-button-solid-hover: var(--bk-button-warning-hover, var(--bk-warning-hover));
      --_bk-button-soft: var(--bk-button-warning-soft, var(--bk-warning-soft));
      --_bk-button-text: var(--bk-button-warning-text, var(--bk-warning-text));
      --_bk-button-frame: var(--bk-button-warning-border, var(--bk-warning-solid));
      --_bk-button-tint: var(--bk-button-warning-tint, var(--bk-warning-soft));
    }
    :host([tone="danger"]) {
      --_bk-button-solid: var(--bk-button-danger-solid, var(--bk-danger-solid));
      --_bk-button-on: var(--bk-button-danger-on, var(--bk-on-danger));
      --_bk-button-solid-hover: var(--bk-button-danger-hover, var(--bk-danger-hover));
      --_bk-button-soft: var(--bk-button-danger-soft, var(--bk-danger-soft));
      --_bk-button-text: var(--bk-button-danger-text, var(--bk-danger-text));
      --_bk-button-frame: var(--bk-button-danger-border, var(--bk-danger-solid));
      --_bk-button-tint: var(--bk-button-danger-tint, var(--bk-danger-soft));
    }
    :host([tone="attention"]) {
      --_bk-button-solid: var(--bk-button-attention-solid, var(--bk-attention-solid));
      --_bk-button-on: var(--bk-button-attention-on, var(--bk-on-attention));
      --_bk-button-solid-hover: var(--bk-button-attention-hover, var(--bk-attention-hover));
      --_bk-button-soft: var(--bk-button-attention-soft, var(--bk-attention-soft));
      --_bk-button-text: var(--bk-button-attention-text, var(--bk-attention-text));
      --_bk-button-frame: var(--bk-button-attention-border, var(--bk-attention-solid));
      --_bk-button-tint: var(--bk-button-attention-tint, var(--bk-attention-soft));
    }

    :host([variant="solid"]) {
      --_bk-button-bg: var(--_bk-button-fill, var(--_bk-button-solid)); --_bk-button-fg: var(--_bk-button-on); --_bk-button-bd: transparent; --_bk-button-hover: transparent;
      --_bk-button-shadow: var(--bk-button-solid-shadow, 0 var(--bk-space-1) var(--bk-space-4) calc(-1 * var(--bk-space-1)) oklch(from var(--_bk-button-solid) l c h / calc(0.5 * var(--bk-glow-strength))));
      --_bk-button-lift-hover: var(--bk-button-solid-lift-hover);
      --_bk-button-shadow-hover: var(--bk-button-solid-shadow-hover);
    }
    /* Hover changes the fill through the variable that the control reads, not with its own background shorthand: a
       rule with the shorthand from var() and a longhand after it serialises without values, and a copy of it (the
       pseudo-states tool of Storybook) loses the hover. */
    @media (hover: hover) {
      :host([variant="solid"]:not([disabled], :disabled, [pressed]:not([pressed="false"]))) .control:hover:not([aria-disabled="true"]) { --_bk-button-bg: var(--_bk-button-fill-hover, var(--_bk-button-solid-hover)); }
    }
    :host([variant="soft"]) { --_bk-button-bg: var(--_bk-button-soft); --_bk-button-bd: transparent; --_bk-button-shadow: none; }
    :host([variant="ghost"]) { --_bk-button-bg: var(--bk-button-ghost-bg, transparent); --_bk-button-bd: transparent; --_bk-button-hover: var(--_bk-button-tint); --_bk-button-shadow: none; }
    :host([variant="quiet"]) { --_bk-button-bg: transparent; --_bk-button-bd: transparent; --_bk-button-shadow: none; }
    :host([variant="quiet"]:is([tone="neutral"], :not([tone]))) { --_bk-button-fg: var(--bk-button-quiet-fg, var(--bk-text-muted)); }
    @media (hover: hover) {
      :host([variant="quiet"]:not([disabled], :disabled)) .control:hover:not([aria-disabled="true"]) { color: var(--_bk-button-text); border-color: var(--_bk-button-frame); }
    }
    :host([floating]) { --_bk-button-shadow: var(--bk-button-floating-shadow, var(--bk-layer-overlay-shadow)); }
    :host([floating]:not([variant="solid"])) {
      --_bk-button-bg: var(--bk-button-floating-bg, var(--bk-layer-overlay-bg));
      --_bk-button-fg: var(--bk-button-floating-fg, var(--_bk-button-text));
      --_bk-button-bd: var(--bk-button-floating-border, var(--bk-layer-overlay-border));
    }
    :host([floating]) .control { border-radius: var(--bk-button-floating-radius, var(--bk-radius-full)); }
    /* The pressed look follows the tone: its soft background and its text. Neutral (the default) uses the accent, the colour of a selection. */
    :host { --_bk-button-pressed-bg: var(--bk-accent-soft); --_bk-button-pressed-fg: var(--bk-accent-text); }
    :host([tone]:not([tone="neutral"])) { --_bk-button-pressed-bg: var(--_bk-button-soft); --_bk-button-pressed-fg: var(--_bk-button-text); }
    :host([pressed]:not([pressed="false"])), :host([aria-current]:not([aria-current="false"])) {
      --_bk-button-bg: var(--bk-button-pressed-bg, var(--_bk-button-pressed-bg));
      --_bk-button-fg: var(--bk-button-pressed-fg, var(--_bk-button-pressed-fg));
      --_bk-button-bd: var(--bk-button-pressed-border, transparent);
      --_bk-button-shadow: none;
    }

    .control {
      position: relative; flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: var(--_bk-button-gap);
      min-width: var(--_bk-button-h); height: var(--_bk-button-h); padding: 0 var(--_bk-button-px); margin: 0;
      font: inherit; font-size: var(--_bk-button-fs); font-weight: var(--bk-button-font-weight, var(--bk-control-weight, var(--bk-weight-medium)));
      letter-spacing: var(--bk-button-letter-spacing, normal); text-transform: var(--bk-button-text-transform, none);
      font-family: var(--bk-button-font, inherit);
      line-height: 1; white-space: nowrap;
      color: var(--_bk-button-fg); background: var(--_bk-button-bg); background-origin: border-box; border: var(--bk-button-border-width, var(--bk-border-width)) solid var(--_bk-button-bd);
      border-radius: var(--_bk-button-group-radius, var(--bk-button-radius, var(--bk-radius-control, var(--bk-radius-md)))); box-shadow: var(--bk-button-shadow, var(--_bk-button-shadow));
      text-decoration: none; cursor: pointer; user-select: none; -webkit-tap-highlight-color: transparent;
      transition: background-color var(--bk-duration-fast), border-color var(--bk-duration-fast), color var(--bk-duration-fast), box-shadow var(--bk-duration-fast), translate var(--bk-duration-fast);
    }
    @media (hover: hover) {
      :host(:not(:is([disabled], :disabled:not([href]), [disabled-reason]:not([disabled-reason=""])))) .control:hover:not([aria-disabled="true"]) {
        /* A token of the variant (set in its block) comes first, then the token for all variants. */
        translate: 0 calc(-1 * var(--_bk-button-lift-hover, var(--bk-button-lift-hover, 0px)));
        box-shadow: var(--_bk-button-shadow-hover, var(--bk-button-shadow-hover, var(--bk-button-shadow, var(--_bk-button-shadow))));
      }
    }
    @media (prefers-reduced-motion: reduce) { .control:hover { translate: none !important; } }
    .control::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; transition: background-color var(--bk-duration-fast); }
    @media (hover: hover) { .control:hover::after { background: var(--_bk-button-hover); } }
    .control:active::after { background: var(--bk-button-active, var(--bk-pressed)); }
    .control:focus { outline: none; }
    .control:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-button-focus-offset, var(--bk-focus-offset)); }

    /* :disabled is also a disabled ancestor fieldset. A link button stays a link there. */
    :host(:is([disabled], :disabled:not([href]))) .control, :host([disabled-reason]:not([disabled-reason=""])) .control { opacity: var(--bk-disabled-opacity); cursor: not-allowed; }
    :host(:is([disabled], :disabled:not([href]))) .control::after, :host([disabled-reason]:not([disabled-reason=""])) .control::after { display: none; }
    /* The tooltip that says why the button is off wraps the control and fills the host like it. */
    .reason { display: flex; flex: 1; min-width: 0; }
    .reason::part(anchor) { flex: 1; min-width: 0; }
    /* The tip of an icon-only button (a square of its own width): the wrapper takes that width, it does not shrink below it. */
    .labelled { display: flex; flex: 1; }
    .labelled::part(anchor) { flex: 1; max-width: none; }
    :host([loading]) .control { cursor: progress; }
    /* The content has no box of its own (display: contents), so each part hides. Not visibility: the label stays the accessible name. */
    .spinning .label, .spinning .content bk-icon, .spinning .content ::slotted(*) { opacity: 0; }
    .spinner { position: absolute; inset: 0; display: grid; place-items: center; }
    @media (forced-colors: active) { .control { border-color: ButtonText; } :host([pressed]:not([pressed="false"])) .control, :host([aria-current]:not([aria-current="false"])) .control { outline: 2px solid Highlight; } }

    .content { display: contents; }
    /* An icon's glyph carries its own inner space: the padding on its side gives that back. */
    .control.has-start { padding-inline-start: calc(var(--_bk-button-px) - var(--bk-space-0)); }
    .control.has-end { padding-inline-end: calc(var(--_bk-button-px) - var(--bk-space-0)); }
    .icon-only { padding: 0; width: var(--_bk-button-h); }
    /* Only an icon or an avatar in the default slot: it stands in the middle of the square, like the icon of the icon attribute. */
    .icon-only .label { display: contents; }
    bk-icon, ::slotted(bk-icon) { --bk-icon-size: var(--_bk-control-icon); }
    .icon-only bk-icon, .icon-only ::slotted(*) { --bk-icon-size: var(--bk-button-icon-size, var(--_bk-control-icon)); }
    /* An avatar is the face of the button: it fills the button, whatever its own size says, and a round one makes the button round. */
    /* Computed here: in the avatar, --_bk-button-h is a variable of the avatar's own. */
    .icon-only { --_bk-button-avatar: calc(var(--_bk-button-h) - 2 * var(--bk-button-avatar-inset, var(--bk-space-0))); }
    .icon-only ::slotted(bk-avatar) { --bk-avatar-size: var(--_bk-button-avatar); }
    /* A group of faces fills the height too; the inset is its space on every side. */
    .faces { padding-inline: var(--bk-button-avatar-inset, var(--bk-space-0)); --_bk-button-avatar: calc(var(--_bk-button-h) - 2 * var(--bk-button-avatar-inset, var(--bk-space-0))); }
    .faces ::slotted(bk-avatar-group) { --bk-avatar-size: var(--_bk-button-avatar); }
    /* Count and dot sit at the top end corner of the square, outside it. */
    .count, .dot {
      position: absolute; inset-block-start: calc(-1 * var(--bk-button-count-offset, var(--bk-space-1))); inset-inline-end: calc(-1 * var(--bk-button-count-offset, var(--bk-space-1)));
      box-shadow: 0 0 0 var(--bk-border-width) var(--bk-button-count-ring, var(--bk-surface)); pointer-events: none;
    }
    /* The number is generated content: the description says it, so it must not count as visible text of the name. */
    .count::before { content: attr(data-count); }
    .count { background: var(--bk-button-count-bg, var(--bk-count-bg)); color: var(--bk-button-count-fg, var(--bk-count-fg)); }
    .dot {
      inline-size: var(--bk-button-dot-size, var(--bk-space-2)); block-size: var(--bk-button-dot-size, var(--bk-space-2));
      border-radius: var(--bk-radius-full); background: var(--bk-button-dot-bg, var(--bk-attention-solid));
    }
    @media (forced-colors: active) { .count, .dot { border: var(--bk-border-width) solid CanvasText; } .dot { background: Highlight; } }
    :host(:state(round)) .control { border-radius: var(--bk-radius-full); }

    /* collapse: icon only when the nearest size container is narrow (thresholds can't be tokens). The start icon stays;
       a button with only an end icon keeps the end icon. */
    @container (max-width: 480px) {
      :host([collapse="sm"]) .control { padding: 0; width: var(--_bk-button-h); }
      :host([collapse="sm"]) :is(.label, .has-start slot[name="end"]) { display: none; }
    }
    @container (max-width: 640px) {
      :host([collapse=""]) .control, :host([collapse="md"]) .control { padding: 0; width: var(--_bk-button-h); }
      :host([collapse=""]) :is(.label, .has-start slot[name="end"]), :host([collapse="md"]) :is(.label, .has-start slot[name="end"]) { display: none; }
    }
    @container (max-width: 960px) {
      :host([collapse="lg"]) .control { padding: 0; width: var(--_bk-button-h); }
      :host([collapse="lg"]) :is(.label, .has-start slot[name="end"]) { display: none; }
    }
  `];get collapsible(){return this.collapse!==null&&this.collapse!==void 0}inOverlay=!1;connectedCallback(){super.connectedCallback(),this.inOverlay=!1;for(let e=this;e;){if(e.closest("dialog, bk-dialog, bk-drawer, bk-lightbox, bk-command-palette, [popover]")){this.inOverlay=!0;break}let t=e.getRootNode();e=t instanceof ShadowRoot?t.host:null}this.collapsible&&!this.icon&&!this.iconEnd&&!this.querySelector(":scope > :is([slot=start], [slot=end])")&&console.warn("<bk-button collapse> needs an icon (icon, icon-end, or the start or end slot): it is all that stays visible.",this)}get iconOnly(){return this.iconEnd||this.slots.has("end")?!1:this.slots.has("")?this.visualOnly:!!this.icon||this.slots.has("start")}onDefaultSlot(e){let t=e.target.assignedNodes({flatten:!0}),a=t.filter(d=>d.nodeType===Node.ELEMENT_NODE),i=t.some(d=>d.nodeType===Node.TEXT_NODE&&!!d.textContent?.trim()),o=!i&&a.length>0&&a.every(d=>Np.has(d.localName)),s=a.find(d=>d.localName==="bk-avatar"),l=!i&&a.length===1&&a[0].localName==="bk-avatar-group";this.internals.states[o&&s&&s.getAttribute("shape")!=="square"||l?"add":"delete"]("round"),(o!==this.visualOnly||l!==this.faces||this.collapsible)&&(this.visualOnly=o,this.faces=l,this.requestUpdate())}firstUpdated(){requestAnimationFrame(()=>{this.iconOnly&&!this.label&&!this.querySelector(":scope > bk-avatar[name]:not([decorative])")&&console.warn(`<${this.localName}> shows only an icon and needs a label: it is the accessible name and tooltip.`,this),this.faces&&!this.label&&console.warn(`<${this.localName}> shows only an avatar group and needs a label: it is the accessible name.`,this)})}get countText(){return this.count&&this.count>0?this.count>99?"99+":String(this.count):""}get badgeDescription(){if(this.iconOnly)return this.count&&this.count>0?this.i18n.t("buttonCount",{count:new Intl.NumberFormat(this.i18n.locale).format(this.count)}):this.dot?this.i18n.t("buttonDot"):void 0}willUpdate(e){super.willUpdate(e),e.has("loading")&&this.loader.set(this.loading);let t=this.forwarded,a=t.expanded===null?this.hostExpanded==="true":t.expanded,i=this.internals.states;i&&(a?i.add("expanded"):i.delete("expanded"))}updated(e){super.updated(e),e.has("type")&&this.type==="submit"&&pd()}renderContent(){return n`
      <slot name="start">${this.icon?n`<bk-icon part="icon-start" name=${this.icon}></bk-icon>`:c}</slot>
      <span class="label"><slot @slotchange=${this.onDefaultSlot}></slot></span>
      <slot name="end">${this.iconEnd?n`<bk-icon part="icon-end" name=${this.iconEnd}></bk-icon>`:c}</slot>`}render(){let e=n`<span class="content">${this.renderContent()}</span>
      ${this.loader.visible?n`<span class="spinner"><bk-spinner></bk-spinner></span>`:c}
      ${this.iconOnly?this.countText?n`<span class="count" part="count" aria-hidden="true" data-count=${this.countText}></span>`:this.dot?n`<span class="dot" part="count" aria-hidden="true"></span>`:c:c}`,t=!this.iconOnly&&(!!this.icon||this.slots.has("start")),a=!this.iconOnly&&(!!this.iconEnd||this.slots.has("end")),i=`control${this.loader.visible?" spinning":""}${this.iconOnly?" icon-only":""}${this.faces?" faces":""}${t?" has-start":""}${a?" has-end":""}`,o=this.disabledReason||void 0,s=this.inactive,l=!!o||this.loading,d=this.forwarded,h=this.label??(this.collapsible&&T(this)?.textContent?.replace(/\s+/g," ").trim()||void 0),p=!o&&!d.hideTitle&&!this.hideTooltip&&!this.inOverlay&&(this.iconOnly||this.faces)&&h?h:void 0,u=d.hideTitle||this.hideTooltip||o||p?void 0:h,f=k(d.haspopup??void 0),$=k(d.expanded===null?this.hostExpanded??void 0:String(d.expanded)),_=this.href&&this.target==="_blank"?this.i18n.t("opensInNewTab"):void 0,R=k(o?void 0:[d.description,this.badgeDescription,_].filter(Boolean).join(". ")||void 0),z=k(this.current??void 0),te=Ve(d.controls??this.hostControlled());return this.href?this.withReason(o,h,p,n`<a part="control" class=${i}
        href=${k(s?void 0:this.links.href(this.href))} @click=${this.links.click} target=${k(this.target)}
        rel=${k(this.rel??(this.target==="_blank"?"noopener noreferrer":void 0))}
        download=${k(this.download)} aria-label=${k(h)} title=${k(u)}
        aria-haspopup=${f} aria-expanded=${$} .ariaControlsElements=${te} aria-description=${R} aria-current=${z}
        aria-disabled=${k(s?"true":void 0)} role=${k(s?"link":void 0)}
        tabindex=${k(o?"0":this.isDisabled?"-1":void 0)}>${e}</a>`):this.withReason(o,h,p,n`<button part="control" class=${i} type="button"
      command=${k(this.command)} @click=${this.onControlClick}
      ?disabled=${this.isDisabled&&!o} aria-disabled=${k(l?"true":void 0)}
      aria-busy=${k(this.loading?"true":void 0)}
      aria-pressed=${k(this.pressed===void 0?void 0:String(this.pressed))}
      aria-label=${k(h)} title=${k(u)}
      aria-haspopup=${f} aria-expanded=${$} .ariaControlsElements=${te} aria-description=${R} aria-current=${z}>${e}</button>${this.type==="file"?n`<input type="file" hidden tabindex="-1" aria-hidden="true" accept=${k(this.accept||void 0)} ?multiple=${this.multiple}
          @click=${ud} @input=${ud} @change=${this.onPicked} @cancel=${this.onPickCancel}>`:c}`)}onControlClick=e=>{let t=e.currentTarget;if(!this.commandfor||!("commandForElement"in HTMLButtonElement.prototype))return;let a=this.getRootNode();t.commandForElement=a.getElementById?.(this.commandfor)??null};withReason(e,t,a,i){return a?n`<bk-tooltip class="labelled" content=${a}>${i}</bk-tooltip>`:e?n`<bk-tooltip class="reason" content=${t?`${t}. ${e}`:e}>${i}</bk-tooltip>`:i}};g("bk-button",Eo);function ce(r,e=""){return Array.from(r.childNodes).filter(t=>t.nodeType===Node.TEXT_NODE||t.nodeType===Node.ELEMENT_NODE&&!t.hasAttribute("slot")).map(t=>t.textContent??"").join(e)}var Bp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M480-438 270-228q-9 9-21 9t-21-9q-9-9-9-21t9-21l210-210-210-210q-9-9-9-21t9-21q9-9 21-9t21 9l210 210 210-210q9-9 21-9t21 9q9 9 9 21t-9 21L522-480l210 210q9 9 9 21t-9 21q-9 9-21 9t-21-9L480-438Z"/></svg>';y({close:Bp});S("de","components/bk-alert",{alertAttention:"Erfordert Ihre Aufmerksamkeit",alertDanger:"Fehler",alertInfo:"Information",alertSuccess:"Erfolg",alertWarning:"Warnung",close:"Schlie\xDFen",dismiss:"Ausblenden"});var qo={neutral:"alertInfo",accent:"alertInfo",info:"alertInfo",success:"alertSuccess",warning:"alertWarning",danger:"alertDanger",attention:"alertAttention"},Ro=class extends w{static properties={tone:{reflect:!0,useDefault:!0},variant:{reflect:!0,useDefault:!0},heading:{},level:{type:Number},icon:{},dismissible:{type:Boolean,reflect:!0},banner:{type:Boolean,reflect:!0},live:{type:Boolean,reflect:!0},dismissLabel:{attribute:"dismiss-label"},persistKey:{attribute:"persist-key"}};i18n=new C(this);internals=this.attachInternals();slots=new A(this);dismissed=new X(this,()=>this.persistKey&&`alert:${this.persistKey}`,{onChange:e=>{e&&(this.hidden=!0)}});constructor(){super(),this.tone="info",this.variant="plain",this.heading="",this.dismissible=!1,this.banner=!1,this.live=!1,this.dismissLabel=""}static styles=[x,I,Sl,m`
    :host {
      display: block;
      --_bk-msg-gap: var(--bk-alert-gap, var(--bk-space-3));
      --_bk-msg-content-gap: var(--bk-alert-content-gap, var(--bk-space-1));
      --_bk-msg-icon-color: var(--bk-alert-icon-color, var(--_bk-message-tone-text));
    }
    .box {
      padding: var(--bk-alert-padding, var(--bk-space-3) var(--bk-space-4));
      background: var(--bk-alert-bg, var(--bk-layer-raised-bg)); color: var(--bk-alert-fg, var(--bk-text));
      border: var(--bk-border-width) solid var(--bk-alert-border, var(--bk-layer-border));
      border-radius: var(--bk-alert-radius, var(--bk-radius-container, var(--bk-radius-lg)));
      font-size: var(--bk-type-body); line-height: var(--bk-line-height-body);
    }
    :host([variant="soft"]) .box {
      background: var(--bk-alert-bg, var(--_bk-message-tone-soft));
      border-color: var(--bk-alert-border, color-mix(in oklab, var(--_bk-message-tone-text) 30%, transparent));
    }
    /* A status in the line: no box, the text in the tone. The tokens of the box still apply. */
    :host([variant="inline"]) { display: inline-block; vertical-align: top; --_bk-msg-gap: var(--bk-alert-gap, var(--bk-space-1-5)); }
    :host([variant="inline"]) .box {
      padding: var(--bk-alert-padding, 0); background: var(--bk-alert-bg, none); border: 0; border-radius: 0;
      color: var(--bk-alert-fg, var(--_bk-message-tone-text));
    }
    :host([banner]) .box { border-radius: var(--bk-alert-radius, 0); border-inline: 0; }
    :host(:focus) { outline: none; }
    :host(:focus-visible) { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset); }
    /* The actions are at the end of the text while both fit on one line, else below it. A small button there is centred on
       the first line and does not make the box higher: it is taller than the line by --_bk-alert-rise on each side. */
    .content {
      --_bk-alert-rise: max(0px, calc((var(--bk-control-sm) - 1lh) / 2));
      display: flex; flex-wrap: wrap; align-items: flex-start; column-gap: var(--bk-space-4);
      row-gap: calc(var(--_bk-msg-content-gap) + var(--bk-space-1) + var(--_bk-alert-rise));
    }
    .text { flex: 1 1 auto; }
    .actions { margin-block: calc(-1 * var(--_bk-alert-rise)); }
    .close { margin: calc(-1 * var(--bk-space-1)) calc(-1 * var(--bk-space-1-5)) calc(-1 * var(--bk-space-1)) 0; }
    @media (forced-colors: active) { :host(:not([variant="inline"])) .box { border: var(--bk-border-width) solid CanvasText; } }
  `];mutations;announceTimer=0;lastText="";connectedCallback(){super.connectedCallback(),this.mutations=new MutationObserver(()=>this.queueAnnounce()),this.mutations.observe(this,{childList:!0,characterData:!0,subtree:!0})}disconnectedCallback(){super.disconnectedCallback(),this.mutations?.disconnect(),clearTimeout(this.announceTimer)}queueAnnounce(){this.live&&(clearTimeout(this.announceTimer),this.announceTimer=window.setTimeout(()=>{let e=(this.querySelector("[slot=heading]")?.textContent??"")+" "+ce(this," "),t=[this.heading,e.replace(/\s+/g," ").trim()].filter(Boolean),a=t.length?[this.i18n.t(qo[this.tone]),...t].join(": "):"";a||(this.lastText=""),a!==this.lastText&&(this.lastText=a,K(a,{assertive:this.tone==="danger",source:this}))},100))}firstUpdated(){this.autofocus&&this.takeFocus()}takeFocus(){if(this.hasAttribute("tabindex"))return;let e=this.heading||this.querySelector("[slot=heading]")?.textContent?.replace(/\s+/g," ").trim();this.internals.role="region",this.internals.ariaLabel=e||this.i18n.t(qo[this.tone]),this.setAttribute("tabindex","-1"),this.addEventListener("blur",()=>{this.removeAttribute("tabindex"),this.internals.role=null,this.internals.ariaLabel=null},{once:!0}),this.focus({preventScroll:!0}),this.scrollIntoView({block:"nearest",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}willUpdate(e){super.willUpdate(e),e.has("persistKey")&&this.dismissed.value&&(this.hidden=!0)}updated(e){super.updated(e),this.live&&(e.has("live")||e.has("heading")||e.has("tone"))&&this.queueAnnounce()}dismiss(){xl(this),this.hidden&&this.persistKey&&this.dismissed.set(!0)}render(){return _l({icon:yl(this.tone,this.icon),heading:$l(this.heading,this.level),prefix:this.i18n.t(qo[this.tone]),actions:"below",hasActions:this.slots.has("actions"),close:this.dismissible?n`<bk-button variant="ghost" class="close" part="close" icon="close" size="sm"
        label=${this.dismissLabel||this.i18n.t("dismiss")} @click=${()=>this.dismiss()}></bk-button>`:c})}};g("bk-alert",Ro);var Lo=class extends w{slots=new A(this);gaveWay=new Set;sizes=W(()=>this.scheduleFit());observed=new Set;frame=0;fitComplete;finishFit;content=q(e=>{let t=!1;for(let a of e)(a.target.nodeType===1?a.target:a.target.parentElement)?.closest("bk-bar")===this&&(a.type==="attributes"&&a.attributeName==="hidden"&&this.gaveWay.delete(a.target),t=!0);t&&this.scheduleFit()});onFonts=()=>this.scheduleFit();scheduleFit=()=>{this.frame||!this.isConnected||(this.fitComplete=new Promise(e=>{this.finishFit=e}),this.frame=requestAnimationFrame(()=>{this.frame=0;try{this.fit()}finally{this.content.takeRecords(),this.finishFit?.(),this.finishFit=void 0,this.fitComplete=void 0}}))};connectedCallback(){super.connectedCallback(),this.sizes.observe(this),this.content.observe(this,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["data-bar-priority","data-bar-uncut","slot","hidden"]}),document.fonts?.addEventListener("loadingdone",this.onFonts),this.scheduleFit()}firstUpdated(){this.scheduleFit()}disconnectedCallback(){super.disconnectedCallback(),this.sizes.disconnect(),this.observed.clear(),this.content.disconnect(),cancelAnimationFrame(this.frame),this.frame=0,this.finishFit?.(),this.finishFit=void 0,this.fitComplete=void 0,document.fonts?.removeEventListener("loadingdone",this.onFonts);for(let e of this.gaveWay)e.hidden=!1;this.gaveWay.clear()}get priorityItems(){return[...this.querySelectorAll("[data-bar-priority]")].filter(e=>e.parentElement?.closest("bk-bar")===this).map((e,t)=>({el:e,i:t,p:Number(e.dataset.barPriority)||1})).sort((e,t)=>e.p-t.p||t.i-e.i).map(e=>e.el)}wrapped(){if(this.cut())return!0;let e=[...this.renderRoot.querySelectorAll("slot")].flatMap(a=>a.assignedElements()).filter(a=>getComputedStyle(a).position!=="absolute").map(a=>a.getBoundingClientRect()).filter(a=>a.height>0);if(e.length<2)return!1;let t=Math.min(...e.map(a=>a.bottom));return e.some(a=>a.top>=t)}cut(){return[...this.querySelectorAll("[data-bar-uncut]")].some(e=>e.parentElement?.closest("bk-bar")===this&&e.offsetParent!==null&&e.scrollWidth>e.clientWidth+1)}fit(){let e=this.priorityItems;if(!this.gaveWay.size&&!e.length){for(let a of this.observed)this.sizes.unobserve(a);this.observed.clear();return}let t=new Set([...[...this.renderRoot.querySelectorAll("slot")].flatMap(a=>a.assignedElements()),...this.querySelectorAll("[data-bar-uncut], [data-bar-priority]")].filter(a=>a.parentElement?.closest("bk-bar")===this));for(let a of this.observed)t.has(a)||this.sizes.unobserve(a);for(let a of t)this.observed.has(a)||this.sizes.observe(a);this.observed=t;for(let a of this.gaveWay)a.hidden=!1;this.gaveWay.clear();for(let a of e.filter(i=>!i.hidden)){if(!this.wrapped())break;a.hidden=!0,this.gaveWay.add(a)}}async getUpdateComplete(){let e;do e=await super.getUpdateComplete(),await this.fitComplete;while(this.isUpdatePending);return e}static styles=[Ce,m`
    :host {
      display: flex; flex-wrap: wrap; align-items: center; flex: 1 1 auto; min-width: 0;
      gap: var(--bk-bar-gap, var(--bk-space-cluster));
      /* In a row the bar takes the rest of the line. In a column it keeps the height of its content. */
      max-block-size: max-content;
    }
    :host([hidden]) { display: none; }
    .lead { display: flex; flex: none; flex-wrap: wrap; align-items: center; gap: inherit; min-width: 0; }
    .lead[hidden] { display: none; }
    .start, .end { display: flex; flex-wrap: wrap; align-items: center; gap: inherit; min-width: 0; }
    /* The start shrinks (its text wraps) down to its content or the minimum, whichever is smaller,
       before the end moves to its own line. Without calc-size() it wraps by content width. */
    .start { flex: 1 1 auto; }
    @supports (flex-basis: calc-size(max-content, size)) {
      .start { flex-basis: calc-size(max-content, min(size, var(--bk-bar-start-min, var(--bk-measure-min)))); }
    }
    /* With a start slot the default content fills the space between start and end. */
    .start.filled ::slotted(*) { flex: 1 1 auto; min-width: 0; }
    .end { margin-inline-start: auto; }
  `];render(){return n`<div class="lead" part="start-slot" ?hidden=${!this.slots.has("start")}><slot name="start" @slotchange=${this.scheduleFit}></slot></div>
      <div class=${this.slots.has("start")?"start filled":"start"} part="start" ?hidden=${!this.slots.has("")}><slot @slotchange=${this.scheduleFit}></slot></div>
      <div class="end" part="end" ?hidden=${!this.slots.has("end")}><slot name="end" @slotchange=${this.scheduleFit}></slot></div>`}};g("bk-bar",Lo);var Do=class extends w{static shadowRootOptions={...w.shadowRootOptions,delegatesFocus:!0};static properties={href:{},target:{},rel:{},download:{},collapsed:{type:Boolean}};slots=new A(this);links=new H(this);constructor(){super(),this.collapsed=!1}static styles=[x,I,de,m`
    :host { display: inline-flex; min-width: 0; vertical-align: middle; }
    .brand {
      position: relative; display: flex; align-items: center; gap: var(--bk-brand-gap, var(--bk-space-2)); min-width: 0;
      font-size: var(--bk-brand-font-size, var(--bk-text-md)); font-weight: var(--bk-brand-font-weight, var(--bk-weight-semibold));
      font-family: var(--bk-brand-font, inherit); text-transform: var(--bk-brand-transform, none);
      color: var(--bk-brand-fg, var(--bk-text)); text-decoration: none;
    }
    a.brand {
      padding: var(--bk-brand-padding, var(--bk-space-1)); margin: calc(-1 * var(--bk-brand-padding, var(--bk-space-1)));
      border-radius: var(--bk-brand-radius, var(--bk-radius-sm));
      /* A logo link has no fill under the pointer: the pointer cursor and the focus ring are enough. */
      --_bk-interactive-hover: var(--bk-brand-hover-bg, transparent);
      --_bk-interactive-pressed: var(--bk-brand-active-bg, transparent);
    }
    /* Clip only the inline axis: the ellipsis still works, and a tall display font keeps the tops and bottoms of its glyphs. */
    .name { min-width: 0; overflow-x: clip; overflow-y: visible; text-overflow: ellipsis; white-space: nowrap; }
    .mark { display: grid; place-items: center; flex: none; inline-size: var(--bk-brand-mark-box, auto); }
    /* A logo takes the mark size as its height and keeps its ratio: a wide logo stays wide. */
    ::slotted(img), ::slotted(svg) { inline-size: auto; block-size: var(--bk-brand-mark-size, var(--bk-icon-lg)); }
    ::slotted(bk-icon) {
      inline-size: var(--bk-brand-mark-size, var(--bk-icon-lg)); block-size: var(--bk-brand-mark-size, var(--bk-icon-lg));
      --bk-icon-size: var(--bk-brand-mark-size, var(--bk-icon-lg));
    }
  `];get truncated(){let e=this.renderRoot?.querySelector(".name");return!!e&&!this.collapsed&&e.scrollWidth>e.clientWidth+1}render(){let e=n`<span class="mark" ?hidden=${!this.slots.has("start")}><slot name="start"></slot></span><span class="name ${this.collapsed?"sr-only":""}" ?hidden=${!this.slots.has()}><slot></slot></span>`;return this.href===void 0?n`<span class="brand" part="brand" translate="no">${e}</span>`:n`<a class="brand interactive" part="brand" translate="no" href=${this.links.href(this.href)} @click=${this.links.click} target=${k(this.target)}
      rel=${k(this.rel??(this.target==="_blank"?"noopener noreferrer":void 0))}
      download=${this.download??c}>${e}</a>`}};g("bk-brand",Do);var se=class{parts;loaded=!1;promise;tags;constructor(e,...t){this.parts=e,this.tags=t;for(let a of t)e[a]&&bo.add(a)}start(){if(!this.loaded)return this.promise??=Promise.all(this.tags.map(e=>this.load(e))).then(()=>{this.loaded=!0},e=>{this.loaded=!0,console.error(e)}),this.promise}load(e){if(customElements.get(e))return;let t=this.parts[e];if(t)return t();Ra.has(e)||(Ra.add(e),console.warn(`@bk2k/ui: a feature needs <${e}>, but no code defines it. Add: import "@bk2k/ui/${e}.js";`))}};function md(...r){let e=r.filter(t=>!!t);return e.length?Promise.all(e):void 0}var ue={};S("de","clipboard",{close:"Schlie\xDFen",copy:"Kopieren",copyByHandDone:"Fertig",copyByHandHeading:"Text kopieren",copyByHandKeys:"Der Browser l\xE4sst die Seite nicht kopieren. Dr\xFCcken Sie {keys}, um den markierten Text zu kopieren.",copyByHandLabel:"Zu kopierender Text",copyByHandTouch:"Der Browser l\xE4sst die Seite nicht kopieren. Halten Sie den markierten Text gedr\xFCckt und w\xE4hlen Sie dann Kopieren."});var Up=new se(ue,"bk-dialog","bk-input-text","bk-button");async function Po(r){let e;try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(r);return}}catch(t){e=t}if(!Zp(r))throw e instanceof Error?e:new Error("Cannot copy the text.")}async function Br(r){try{return await Po(r),!0}catch{return!1}}async function fd(r,e={}){return await Br(r)?!0:(await Mo(r,e),!1)}function Wp(r){return typeof matchMedia=="function"&&!matchMedia("(any-pointer: fine)").matches?U(r,"copyByHandTouch"):U(r,"copyByHandKeys",{keys:rd("Mod+C",{locale:r})})}function jp(r){r.currentTarget.select()}function Kp(r,e={}){let t=e.locale??(typeof document>"u"?"en":J(document.body));return n`<bk-input-text multiline readonly autogrow rows="2" max-rows="10" spellcheck="false" .value=${r}
    label=${e.label??U(t,"copyByHandLabel")} hint=${e.instruction??Wp(t)}
    ?autofocus=${e.autofocus} @focusin=${jp}></bk-input-text>`}async function Mo(r,e={}){let t=e.locale??J(document.body);U(t,"copyByHandHeading"),await Promise.all([Up.start(),il()]);let a=document.createElement("div");document.body.append(a),D(n`<bk-dialog size="sm" heading=${e.heading??U(t,"copyByHandHeading")}>
      ${Kp(r,{...e,locale:t,autofocus:!0})}
      <bk-button slot="footer" data-close value="done" variant="solid" tone="accent">${e.doneLabel??U(t,"copyByHandDone")}</bk-button>
    </bk-dialog>`,a);let i=a.firstElementChild,o=a.querySelector("bk-input-text");return new Promise(s=>{i.addEventListener("close",()=>{s(),setTimeout(()=>a.remove(),300)},{once:!0}),i.show(),requestAnimationFrame(()=>o?.select())})}function Zp(r){let e=document.createElement("textarea");e.value=r,e.setAttribute("readonly",""),e.style.position="fixed",e.style.opacity="0",e.style.pointerEvents="none";let t=document.activeElement;document.body.append(e),e.select(),e.setSelectionRange(0,r.length);let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return e.remove(),t?.focus?.({preventScroll:!0}),a}var Ge=class{host;timer;copied=!1;failed=!1;error;onFail;duration;constructor(e,t=2e3,a){this.host=e,this.duration=t,this.onFail=a,e.addController(this)}async copy(e){let t;try{await Po(e)}catch(i){t=i instanceof Error?i:new Error(String(i))}let a=!!t&&this.onFail?.(t,e)!==!1;return clearTimeout(this.timer),this.copied=!t,this.failed=!!t&&!a,this.error=t,this.timer=setTimeout(()=>{this.copied=!1,this.failed=!1,this.host.requestUpdate()},this.duration),this.host.requestUpdate(),a&&Mo(e,{locale:this.host instanceof Element?J(this.host):void 0}),!t}hostDisconnected(){clearTimeout(this.timer),this.copied=!1,this.failed=!1}};var Vp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="m378-332 363-363q9-9 21.5-9t21.5 9q9 9 9 21.5t-9 21.5L399-267q-9 9-21 9t-21-9L175-449q-9-9-8.5-21.5T176-492q9-9 21.5-9t21.5 9l159 160Z"/></svg>';y({check:Vp});var Qp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M300-200q-24 0-42-18t-18-42v-560q0-24 18-42t42-18h440q24 0 42 18t18 42v560q0 24-18 42t-42 18H300Zm0-60h440v-560H300v560ZM180-80q-24 0-42-18t-18-42v-590q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v590h470q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32Q662.75-80 650-80H180Zm120-180v-560 560Z"/></svg>';y({copy:Qp});S("de","components/bk-button-copy",{copied:"Kopiert",copy:"Kopieren",copyFailed:"Kopieren nicht m\xF6glich."});var Oo=class extends w{static shadowRootOptions={...w.shadowRootOptions,delegatesFocus:!0};static properties={value:{},htmlFor:{attribute:"for"},label:{},copiedLabel:{attribute:"copied-label"},failedLabel:{attribute:"failed-label"},variant:{reflect:!0},tone:{reflect:!0,useDefault:!0},size:{reflect:!0,useDefault:!0},disabled:{type:Boolean,reflect:!0},labelText:{state:!0}};i18n=new C(this);observer=q(()=>this.readLabel());clip=new Ge(this,void 0,(e,t)=>M(this,"copyfailed",{error:e,text:t},!0));forwarded={};constructor(){super(),this.size="md",this.tone="neutral",this.disabled=!1,this.labelText=""}connectedCallback(){super.connectedCallback(),this.observer.observe(this,{childList:!0,characterData:!0,subtree:!0}),this.readLabel()}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}readLabel(){let e=(T(this)?.textContent??"").replace(/\s+/g," ").trim();e!==this.labelText&&(this.labelText=e)}static styles=[x,I,m`
    :host { display: inline-flex; vertical-align: middle; }
    /* After a copy the check (and only the check) takes the success colour. */
    bk-button.copied { --bk-button-neutral-text: var(--bk-button-copy-copied-color, var(--bk-success-text)); }
    .copied bk-icon { color: var(--bk-button-copy-copied-color, var(--bk-success-text)); }
    @media (forced-colors: active) { .copied bk-icon { color: ButtonText; } }
  `];get copied(){return this.clip.copied}get failed(){return this.clip.failed}get text(){if(this.value!=null)return this.value;let e=t=>{if(!t)return;let a=t.value;return typeof a=="string"?a:void 0};if(this.htmlFor){let a=this.getRootNode().getElementById?.(this.htmlFor)??null;return a?e(a)??(a.textContent??"").trim():""}return e(this.parentElement)??""}async copy(e=this.text){let t=new DataTransfer,a=new ClipboardEvent("copy",{bubbles:!0,composed:!0,cancelable:!0,clipboardData:t});return!this.dispatchEvent(a)&&(e=(a.clipboardData??t).getData("text/plain"),!e)?!1:this.clip.copy(e)}forwardAria(e){this.forwarded={...this.forwarded,...e},this.updateComplete.then(()=>{let t=this.button;t&&B(t,e)})}get button(){return this.renderRoot?.querySelector("[part=button]")??null}updated(){let e=this.button;e&&Object.keys(this.forwarded).length&&B(e,this.forwarded)}onClick(){this.disabled||this.copy()}render(){let e=this.clip.copied,t=this.clip.failed,a=this.copiedLabel||this.i18n.t("copied"),i=this.failedLabel||this.i18n.t("copyFailed"),o=t?"error":e?"check":"copy",s=t?"danger":this.tone,l=t?"failed":e?"copied":"",d=n`<span class="sr-only" aria-live="polite">${t?i:e?a:""}</span>`;return this.labelText?n`<bk-button part="button" class=${l} variant=${this.variant??"outline"} tone=${s} size=${this.size}
          ?disabled=${this.disabled} @click=${this.onClick}>
          <bk-icon slot="start" name=${o}></bk-icon>
          ${t?i:e?a:this.labelText}
        </bk-button>${d}`:n`<bk-button part="button" class=${l} variant=${this.variant??"ghost"} tone=${s} size=${this.size}
        icon=${o} label=${t?i:e?a:this.label||this.i18n.t("copy")} ?disabled=${this.disabled} @click=${this.onClick}></bk-button>${d}`}};g("bk-button-copy",Oo);var kd=new WeakMap;function ae(r,e){let t=r.shadowRoot;if(!t||typeof CSSStyleSheet>"u")return;let a=kd.get(r);a||kd.set(r,a={vars:new Map});let i=!1;for(let[s,l]of Object.entries(e))a.vars.get(s)!==l&&(a.vars.set(s,l),i=!0);let o=()=>`:host(:not(#_)) { ${[...a.vars].filter(([,s])=>s).map(([s,l])=>`${s}: ${l};`).join(" ")} }`;if(Rt){a.sheet??=new CSSStyleSheet,t.adoptedStyleSheets.includes(a.sheet)||(t.adoptedStyleSheets=[...t.adoptedStyleSheets,a.sheet]),i&&a.sheet.replaceSync(o());return}if(!a.style){a.style=document.createElement("style");let s=globalThis.litNonce;s!==void 0&&a.style.setAttribute("nonce",s)}if(a.style.parentNode!==t){let s=t.firstChild;for(;s instanceof HTMLStyleElement;)s=s.nextSibling;t.insertBefore(a.style,s)}(i||!a.style.textContent)&&(a.style.textContent=o())}var He={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ur=r=>(...e)=>({_$litDirective$:r,values:e}),Zt=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,a){this._$Ct=e,this._$AM=t,this._$Ci=a}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var Io=class extends Zt{previous=new Set;constructor(e){if(super(e),e.type!==He.ATTRIBUTE||e.name!=="style"||(e.strings?.length??0)>2)throw new Error("The `styleMap` directive must be the only part of a `style` attribute.")}render(e){return Object.entries(e).reduce((t,[a,i])=>i==null?t:`${t}${a.includes("-")?a:a.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`,"")}update(e,[t]){let a=e.element.style;for(let i of this.previous)t[i]==null&&(this.previous.delete(i),i.includes("-")?a.removeProperty(i):a[i]="");for(let[i,o]of Object.entries(t)){if(o==null)continue;this.previous.add(i);let s=typeof o=="string"&&o.endsWith(" !important");i.includes("-")||s?a.setProperty(i,s?o.slice(0,-11):String(o),s?"important":""):a[i]=String(o)}return le}},G=Ur(Io);S("de","internal/busy",{loading:"L\xE4dt\u2026"});var Vt=class{host;i18n;internals;loader;wasVisible=!1;ownTabindex=!1;constructor(e,t,a){this.host=e,this.i18n=t,this.internals=a,this.loader=new ze(e),e.addController(this)}get inert(){return this.loader.visible}hostUpdate(){let{host:e}=this;this.loader.set(e.busy),this.internals.ariaBusy=e.busy?"true":null;let t=this.loader.visible;t&&!this.wasVisible&&(e.matches(":focus-within")&&(e.hasAttribute("tabindex")||(e.setAttribute("tabindex","-1"),this.ownTabindex=!0,e.addEventListener("blur",this.release,{once:!0})),e.focus({preventScroll:!0})),K(e.busyLabel||this.i18n.t("loading"))),this.wasVisible=t}hostDisconnected(){this.release()}release=()=>{this.ownTabindex&&(this.ownTabindex=!1,this.host.removeAttribute("tabindex"))};veil(){return this.loader.visible?n`<div class="busy" part="busy" aria-hidden="true"><bk-spinner size="lg"></bk-spinner></div>`:c}},Wr=m`
  .busy {
    position: absolute; inset: 0; z-index: 3; display: grid; place-items: center; border-radius: inherit;
    background: var(--bk-busy-bg, color-mix(in oklab, var(--bk-layer-base-bg) 60%, transparent)); color: var(--bk-busy-fg, var(--bk-text-muted));
    --bk-spinner-color: var(--bk-busy-fg, var(--bk-text-muted));
    cursor: progress; animation: bk-busy-in var(--bk-duration) var(--bk-ease);
  }
  @keyframes bk-busy-in { from { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .busy { animation: none; } }
  @media (forced-colors: active) { .busy { background: Canvas; color: CanvasText; --bk-spinner-color: CanvasText; opacity: 0.8; } }
  :host([aria-busy="true"]:focus-visible) { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset); }
`;function Fo(r){return n`<span class="req"><span aria-hidden="true">*</span><span class="sr-only"> (${r})</span></span>`}function Gp(r){return n`<span class="opt"> (${r})</span>`}function Re(r){let e=n`<div class="hint" part="hint" id="hint" ?hidden=${!r.hint||!!r.error}><slot name="hint">${typeof r.hint=="string"?r.hint:c}</slot></div>`,t=r.error?n`<div class="error" part="error" id="error">${r.error}</div>${e}`:e;return n`<div class="field" part="field">
    ${r.label?n`<div class="label-row"><label class="label" part="label" id="label" for=${r.labelFor}>${r.label}${r.required?Fo(r.requiredText||"required"):r.optional?Gp(r.optionalText||"optional"):c}</label><slot name="label-end"></slot></div>`:c}
    ${r.control}
    ${r.footEnd?n`<div class="foot">${t}<div class="foot-end">${r.footEnd}</div></div>`:t}
  </div>`}var jr=(r,e)=>e?"error":r?"hint":void 0;function No(r){if(!Number.isFinite(r)||r<=0)return 0;let[e,t]=String(r).split("e"),a=(e.split(".")[1]??"").length-Number(t??0);return Math.max(0,a)}S("de","internal/form-control",{checkRequired:"W\xE4hlen Sie diese Option, um fortzufahren.",emailInvalid:"Geben Sie eine E-Mail-Adresse ein, zum Beispiel name@example.com.",fileRequired:"W\xE4hlen Sie eine Datei aus.",invalidValue:"Geben Sie einen g\xFCltigen Wert ein.",optional:"optional",patternInvalid:"Geben Sie den Wert im verlangten Format ein.",required:"Pflichtfeld",selectOption:"W\xE4hlen Sie eine dieser Optionen.",stepInvalid:"Geben Sie einen g\xFCltigen Wert ein, zum Beispiel {low} oder {high}.",textTooLong:{by:"max",one:"Geben Sie h\xF6chstens {max} Zeichen ein.",other:"Geben Sie h\xF6chstens {max} Zeichen ein."},textTooShort:{by:"min",one:"Geben Sie mindestens {min} Zeichen ein.",other:"Geben Sie mindestens {min} Zeichen ein."},urlInvalid:"Geben Sie eine Webadresse ein, zum Beispiel https://example.com.",valueOverflow:"Geben Sie {max} oder weniger ein.",valueRequired:"Geben Sie einen Wert ein.",valueUnderflow:"Geben Sie {min} oder mehr ein."});var Ho=new WeakSet,Bo=0,vd=r=>{Bo++;try{return r()}finally{Bo--}};if(typeof HTMLFormElement<"u"&&!HTMLFormElement.prototype.checkValidity.bkQuiet){let r=HTMLFormElement.prototype.checkValidity,e=function(){return vd(()=>r.call(this))};e.bkQuiet=!0,HTMLFormElement.prototype.checkValidity=e}var Q=class extends w{static formAssociated=!0;static shadowRootOptions={...w.shadowRootOptions,delegatesFocus:!0};static properties={name:{reflect:!0,useDefault:!0},disabled:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0},invalid:{type:Boolean,reflect:!0},validationText:{state:!0},externalLabel:{state:!0}};internals;fieldsetDisabled=!1;customError="";_touched=!1;_dirty=!1;baseline;lastText;userEdit=!1;bkLocale=new C(this);bkHintSlot=new A(this);constructor(){super(),this.internals=this.attachInternals(),this.name="",this.disabled=!1,this.required=!1,this.invalid=!1,this.validationText="",this.externalLabel="",this.addEventListener("input",this.bkTrackEdit,!0),this.addEventListener("change",this.bkTrackEdit,!0),this.addEventListener("focusout",this.bkTrackTouched),this.addEventListener("invalid",e=>{if(e.preventDefault(),Bo)return;this.invalid=!0,this.validationText=this.internals.validationMessage;let t=this.internals.form??this;Ho.has(t)||(Ho.add(t),queueMicrotask(()=>Ho.delete(t)),this.focus())})}get touched(){return this._touched}get dirty(){return this._dirty}bkTrackEdit=()=>{this.userEdit=!0,setTimeout(()=>{this.userEdit=!1},0)};bkTrackTouched=e=>{let t=e.relatedTarget;t&&(this.contains(t)||this.shadowRoot?.contains(t))||this._touched||(this._touched=!0,this._dirty&&!this.internals.validity.valid&&!this.invalid&&(this.invalid=!0,this.validationText=this.internals.validationMessage),this.bkSyncStates())};bkSyncStates(){let e=this.internals.states;if(!e)return;let t=this.internals.validity.valid,a=(i,o)=>o?e.add(i):e.delete(i);a("touched",this._touched),a("dirty",this._dirty),a("user-invalid",!t&&(this._touched||this.invalid)),a("user-valid",t&&(this._touched||this._dirty))}fieldHint(e){return e||this.bkHintSlot.has("hint")}fieldHintText(e){return this.bkHintSlot.has("hint")?[...T(this)?.querySelectorAll(":scope > [slot='hint']")??[]].map(a=>a.textContent??"").join(" ").replace(/\s+/g," ").trim():e??""}formState(e){return typeof e=="string"?e:void 0}computeValidity(){let e=this.control;if(!e?.validity)return{flags:{},message:""};let t={};for(let a of["valueMissing","typeMismatch","patternMismatch","tooLong","tooShort","rangeUnderflow","rangeOverflow","stepMismatch","badInput"])e.validity[a]&&(t[a]=!0);return{flags:t,message:Object.keys(t).length?this.validityText(t,e):""}}validityText(e,t){let a=this.bkLocale.locale,i=(d,h)=>U(a,d,h),o=t.type==="number"||t.type==="range",s=d=>new Intl.NumberFormat(a,{maximumFractionDigits:10}).format(d),l=d=>o&&d!==""&&Number.isFinite(Number(d))?s(Number(d)):d;if(e.valueMissing)return i(t.type==="checkbox"?"checkRequired":t.type==="radio"?"selectOption":t.type==="file"?"fileRequired":"valueRequired");if(e.typeMismatch)return i(t.type==="email"?"emailInvalid":t.type==="url"?"urlInvalid":"invalidValue");if(e.tooShort)return i("textTooShort",{min:t.minLength});if(e.tooLong)return i("textTooLong",{max:t.maxLength});if(e.patternMismatch)return i("patternInvalid");if(e.rangeUnderflow)return i("valueUnderflow",{min:l(t.min)});if(e.rangeOverflow)return i("valueOverflow",{max:l(t.max)});if(e.stepMismatch&&o){let d=Number(t.step)||1,h=t.min!==""&&Number.isFinite(Number(t.min))?Number(t.min):0,p=Math.max(No(d),No(Math.abs(h))),u=Number((h+Math.floor((Number(t.value)-h)/d)*d).toFixed(p));return i("stepInvalid",{low:s(u),high:s(Number((u+d).toFixed(p)))})}return i("invalidValue")}get form(){return this.internals.form}get labels(){return this.internals.labels}get validity(){return this.internals.validity}get validationMessage(){return this.internals.validationMessage}get willValidate(){return this.internals.willValidate}checkValidity(){return vd(()=>this.internals.checkValidity())}reportValidity(){return this.internals.reportValidity()}setCustomValidity(e){this.customError=e,this.syncValidity()}get isDisabled(){return this.disabled||this.fieldsetDisabled}get requiredText(){return U(J(this),"required")}get optionalText(){return U(J(this),"optional")}get forwardedName(){return this.externalLabel||this.getAttribute("aria-label")||void 0}connectedCallback(){super.connectedCallback(),queueMicrotask(()=>{let e=[...this.internals.labels??[]].map(t=>t.textContent?.trim()).filter(Boolean).join(" ");e!==this.externalLabel&&(this.externalLabel=e)})}updated(e){super.updated(e);let t=this.formValue();this.internals.setFormValue(t,this.formState(t));let a=typeof t=="string"?t:t===null?"":void 0;a!==void 0&&(this.userEdit?this._dirty=a!==(this.baseline??""):a!==this.lastText&&(this.baseline=a,this._dirty=!1),this.lastText=a,this.userEdit&&a!==void 0&&(this.userEdit=!1)),this.syncValidity()}syncValidity(){let{flags:e,message:t}=this.computeValidity();this.customError&&(e.customError=!0);let a=this.control??void 0;Object.keys(e).length?(this.internals.setValidity(e,this.customError||t||U(J(this),"invalidValue"),a),this.invalid&&(this.validationText=this.internals.validationMessage)):(this.internals.setValidity({}),this.invalid&&(this.invalid=!1,this.validationText="")),this.bkSyncStates()}formResetCallback(){this.resetValue(),this.invalid=!1,this.validationText="",this._touched=!1,this._dirty=!1;let e=this.formValue();this.baseline=this.lastText=typeof e=="string"?e:"",this.userEdit=!1,this.bkSyncStates()}shouldUpdate(e){return e.has("disabled")&&this.toggleAttribute("disabled",!!this.disabled),super.shouldUpdate(e)}formDisabledCallback(e){this.fieldsetDisabled=e,this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&this.restoreValue(e)}};var Je={sm:m`var(--bk-checkbox-size, var(--bk-checkbox-size-sm, var(--bk-icon-sm)))`,md:m`var(--bk-checkbox-size, var(--bk-checkbox-size-md, calc((var(--bk-icon-sm) + var(--bk-icon-md)) / 2)))`,lg:m`var(--bk-checkbox-size, var(--bk-checkbox-size-lg, var(--bk-icon-md)))`},Qt=class extends Q{static properties={...Q.properties,checked:{type:Boolean,reflect:!0},value:{},label:{},description:{},size:{reflect:!0,useDefault:!0},labelPosition:{attribute:"label-position",reflect:!0,useDefault:!0},variant:{reflect:!0}};defaultChecked=!1;group=null;slots=new A(this);constructor(){super(),this.checked=!1,this.value="on",this.label="",this.description="",this.size="md",this.labelPosition="end"}connectedCallback(){super.connectedCallback(),this.defaultChecked||=this.hasAttribute("checked")}setGroupState(e){this.group=e,this.requestUpdate()}get isDisabled(){return super.isDisabled||!!this.group?.disabled}willUpdate(e){super.willUpdate(e);let t=this.internals.states;this.isDisabled?t.add("disabled"):t.delete("disabled"),this.invalid||this.group?.invalid?t.add("invalid"):t.delete("invalid"),this.variant==="card"||this.variant!=="default"&&this.group?.card?t.add("card"):t.delete("card"),this.group?.readonly?t.add("readonly"):t.delete("readonly")}static toggleStyles=m`
    ${ke}
    /*
     * Whole pixels: the control stands at the top of a line of text (middle gives a fraction of a pixel),
     * and the line of its label is a whole number of pixels high. A track or a box on half a pixel paints
     * its knob or its mark off centre.
     */
    :host { display: inline-flex; vertical-align: top; --_bk-toggle-control-fs: var(--bk-text-md); --_bk-toggle-control-line: var(--bk-field-height-md, var(--bk-control-md)); }
    :host([size="sm"]) { --_bk-toggle-control-fs: var(--bk-type-small); --_bk-toggle-control-line: var(--bk-field-height-sm, var(--bk-control-sm)); }
    :host([size="lg"]) { --_bk-toggle-control-fs: var(--bk-type-lead); --_bk-toggle-control-line: var(--bk-field-height-lg, var(--bk-control-lg)); }
    /*
     * In a row of form controls (bk-form-row sets --_bk-form-row-toggle to 1) the label is as high as a field of
     * the size, and the middle of the control is on its middle line. --_bk-toggle-control-centre is the distance
     * from the top of the label to the middle of the control: a box is centred on the first line, which is 1lh
     * high and starts 1px below the top (the padding of .text). Outside such a row both values are 0.
     */
    :host { --_bk-toggle-control-centre: calc(1lh / 2 + 1px); }
    label {
      min-block-size: calc(var(--_bk-form-row-toggle, 0) * var(--_bk-toggle-control-line));
      padding-block-start: calc(var(--_bk-form-row-toggle, 0) * max(0px, round(down, calc(var(--_bk-toggle-control-line) / 2 - var(--_bk-toggle-control-centre)), 1px)));
    }
    label { position: relative; display: inline-flex; align-items: flex-start; gap: var(--bk-space-inline); cursor: pointer; color: var(--bk-text); font-size: var(--_bk-toggle-control-fs); line-height: var(--bk-line-height-tight); }
    /* Label first: the control goes to the end of the row; the host fills the width it gets. */
    :host([label-position="start"]) label { flex: 1; flex-direction: row-reverse; justify-content: space-between; }
    :host([disabled]) label, :host(:state(disabled)) label { cursor: not-allowed; opacity: var(--bk-disabled-opacity); }
    :host(:state(readonly)) label { cursor: default; }
    .text { display: grid; gap: var(--bk-space-0); padding-top: 1px; }
    /* Without a label there is no text, and no gap before it. */
    .text[hidden] { display: none; }
    /* The pointer target is at least --bk-target-min, also for a small control without a label. */
    .indicator { position: relative; }
    .indicator::before { content: ""; position: absolute; inset: min(0px, calc((100% - var(--bk-target-min)) / 2)); }
    @media (forced-colors: active) { .indicator { border: var(--bk-border-width) solid CanvasText; } }
    /*
     * The native input lies on the indicator: the browser scrolls a focused element into view, and an input
     * at another place moves the page between pointerdown and pointerup. The click then does not toggle.
     * The input is on top of the mark and the thumb: it gets the pointer, so a test tool that clicks the
     * element with the role (getByRole("checkbox")) can reach it.
     */
    input { position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%; opacity: 0; margin: 0; cursor: inherit; }
    .indicator:has(> input:focus-visible) { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset); }
  `;get control(){return this.renderRoot?.querySelector("input")??null}formValue(){return this.checked&&!this.group?this.value:null}computeValidity(){return this.group?{flags:{},message:""}:super.computeValidity()}resetValue(){this.checked=this.defaultChecked}restoreValue(e){this.checked=e===this.value}focus(e){this.control?.focus(e)}toggle(){this.isDisabled||this.group?.readonly||(this.checked=!this.checked,P(this,"input"),P(this,"change"))}onInput(e){this.checked=e.target.checked}onChange(e){this.checked=e.target.checked,P(this,"change")}inputAttrs(){return{}}render(){let e=this.validationText,t=e?"error":this.description?"description":void 0,a=!!this.label||this.slots.has(""),i=n`<input type="checkbox" ?checked=${this.checked} .checked=${this.checked} ?disabled=${this.isDisabled} ?required=${this.required}
        role=${this.inputAttrs().role??c} aria-labelledby=${a?"label":c} aria-describedby=${t??c}
        aria-invalid=${this.invalid?"true":c} aria-label=${a?c:this.forwardedName??c}
        aria-readonly=${this.group?.readonly?"true":c}
        @click=${o=>{this.group?.readonly&&o.preventDefault()}} @input=${this.onInput} @change=${this.onChange} />`;return n`<label part="base">
      ${this.renderIndicator(i)}
      <slot name="start"></slot>
      <span class="text" ?hidden=${!a&&!this.required&&!e&&!this.description}><span part="label" id="label">${Ft(this.slots,this.label)}${this.required?Fo(this.requiredText):c}</span>${e?n`<span class="error" part="error" id="error">${e}</span>`:this.description?n`<span class="hint" part="description" id="description">${this.description}</span>`:c}</span>
      <slot name="end"></slot>
    </label>`}};var Jp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M230-450q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h500q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H230Z"/></svg>';y({remove:Jp});var Gt=class extends Qt{static properties={...Qt.properties,indeterminate:{type:Boolean,reflect:!0}};constructor(){super(),this.indeterminate=!1}static styles=[x,Qt.toggleStyles,m`
    :host { --_bk-checkbox-box: ${Je.md}; }
    :host([size="sm"]) { --_bk-checkbox-box: ${Je.sm}; }
    :host([size="lg"]) { --_bk-checkbox-box: ${Je.lg}; }
    .indicator {
      flex: none; display: grid; place-items: center;
      width: var(--_bk-checkbox-box); height: var(--_bk-checkbox-box); margin-top: round(calc((1lh - var(--_bk-checkbox-box)) / 2 + 1px), 1px);
      border-radius: var(--bk-checkbox-radius, var(--bk-radius-xs));
      background: var(--bk-checkbox-bg, var(--bk-surface)); border: var(--bk-border-width) solid var(--bk-checkbox-border, var(--bk-line-strong)); box-shadow: var(--bk-shadow-control);
      color: var(--bk-checkbox-checked-fg, var(--bk-on-accent));
      transition: background-color var(--bk-duration-fast), border-color var(--bk-duration-fast);
    }
    @media (hover: hover) { :host(:not([disabled]):not(:state(disabled)):not(:state(readonly)):not([checked]):not([indeterminate])) label:hover .indicator { border-color: var(--bk-checkbox-border-hover, var(--bk-line-hover)); } }
    :host(:not([disabled]):not(:state(disabled)):not(:state(readonly))) label:active .indicator { background-color: var(--bk-checkbox-pressed-bg, var(--bk-pressed)); }
    @media (hover: hover) {
      :host(:not([disabled]):not(:state(disabled)):not(:state(readonly))[checked]) label:hover .indicator, :host(:not([disabled]):not(:state(disabled)):not(:state(readonly))[indeterminate]) label:hover .indicator {
        background-color: var(--bk-checkbox-checked-hover-bg, var(--bk-accent-hover)); border-color: var(--bk-checkbox-checked-hover-bg, var(--bk-accent-hover));
      }
    }
    :host(:not([disabled]):not(:state(disabled)):not(:state(readonly))[checked]) label:active .indicator, :host(:not([disabled]):not(:state(disabled)):not(:state(readonly))[indeterminate]) label:active .indicator {
      background-color: var(--bk-checkbox-checked-pressed-bg, var(--bk-accent-active)); border-color: var(--bk-checkbox-checked-pressed-bg, var(--bk-accent-active));
    }
    :host([checked]) .indicator, :host([indeterminate]) .indicator {
      background: var(--bk-checkbox-checked-bg, var(--bk-accent-solid)); border-color: var(--bk-checkbox-checked-bg, var(--bk-accent-solid));
    }
    :host([invalid]) .indicator, :host(:state(invalid)) .indicator { border-color: var(--bk-danger-solid); }
    bk-icon { --bk-icon-size: calc(var(--_bk-checkbox-box) - 2 * var(--bk-border-width)); }

    /* Choice card: the same box as a card radio, the check at the end. */
    :host(:state(card)) { display: flex; min-width: 0; }
    :host(:state(card)) label {
      flex: 1; align-items: center; gap: var(--bk-checkbox-card-gap, var(--bk-space-3)); min-width: 0;
      padding: var(--bk-checkbox-card-padding, var(--bk-space-3));
      background: var(--bk-checkbox-card-bg, var(--bk-surface));
      border: var(--bk-border-width) solid var(--bk-checkbox-card-border, var(--bk-line));
      border-radius: var(--bk-checkbox-card-radius, var(--bk-radius-container, var(--bk-radius-lg)));
      transition: background-color var(--bk-duration-fast), border-color var(--bk-duration-fast);
    }
    :host(:state(card)) .text { flex: 1; min-width: 0; }
    :host(:state(card)) .indicator { order: 1; margin-top: 0; }
    :host(:state(card)) ::slotted([slot="end"]) { order: 2; }
    :host(:state(card)) [part="label"] { font-weight: var(--bk-checkbox-card-label-weight, var(--bk-weight-medium)); }
    @media (hover: hover) {
      :host(:state(card):not([checked]):not([disabled]):not(:state(disabled)):not(:state(readonly))) label:hover { background: var(--bk-checkbox-card-hover, var(--bk-hover)); }
    }
    :host(:state(card):not([checked]):not([disabled]):not(:state(disabled)):not(:state(readonly))) label:active { background: var(--bk-checkbox-card-pressed, var(--bk-pressed)); }
    :host(:state(card)[checked]) label {
      background: var(--bk-checkbox-card-selected-bg, var(--bk-accent-soft));
      border-color: var(--bk-checkbox-card-selected-border, var(--bk-accent-solid));
    }
    :host(:state(card):state(invalid)) label { border-color: var(--bk-danger-solid); }
    /* The card is the focused part: the ring goes around it, not around the box. */
    :host(:state(card)) .indicator:has(> input:focus-visible) { outline: none; }
    :host(:state(card)) label:has(input:focus-visible) { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset); }
    @media (forced-colors: active) {
      :host(:state(card)) label { border-color: CanvasText; }
      :host(:state(card)[checked]) label { border-color: Highlight; }
    }
  `];updated(e){super.updated(e);let t=this.control;t&&(t.indeterminate=this.indeterminate)}onInput(e){this.indeterminate=!1,super.onInput(e)}onChange(e){this.indeterminate=!1,super.onChange(e)}renderIndicator(e){let t=this.indeterminate?"remove":this.checked?"check":"";return n`<span class="indicator" part="box">${e}${t?n`<bk-icon name=${t}></bk-icon>`:c}</span>`}};g("bk-checkbox",Gt);S("de","components/bk-card",{selectItem:"{item} ausw\xE4hlen"});var Uo=class extends w{static properties={padding:{reflect:!0,useDefault:!0},variant:{reflect:!0,useDefault:!0},href:{},label:{},heading:{},description:{},level:{type:Number},tone:{reflect:!0},selected:{type:Boolean,reflect:!0},selectable:{type:Boolean,reflect:!0},selectLabel:{attribute:"select-label"},mediaRatio:{attribute:"media-ratio",reflect:!0},mediaPosition:{attribute:"media-position",reflect:!0,useDefault:!0},busy:{type:Boolean,reflect:!0},busyLabel:{attribute:"busy-label"},startSize:{state:!0}};slots=new A(this);i18n=new C(this);internals=this.attachInternals();busyState=new Vt(this,this.i18n,this.internals);links=new H(this);sizes=W(([e])=>{let t=e.borderBoxSize?.[0]?.inlineSize??0;this.startSize=t>0?t:void 0});observed=null;constructor(){super(),this.padding="md",this.variant="outlined",this.heading="",this.description="",this.level=3,this.selected=!1,this.selectable=!1,this.busy=!1,this.mediaPosition="top"}static styles=[x,zr,Wr,m`
    /* The host has the radius of the card too: a shadow or an outline on the host (a lifted item of bk-sortable) follows the corners. */
    :host { display: block; min-width: 0; border-radius: var(--bk-card-radius, var(--bk-radius-container, var(--bk-radius-lg))); --_bk-card-pad: var(--bk-card-padding, var(--bk-padding-container, var(--bk-space-5))); }
    /*
     * padding="none" frees the body only (a table, a list, a picture runs to the edges). The heading, the eyebrow and the
     * footer keep the padding of the card, so their text does not touch its edge.
     */
    :host([padding="none"]) { --_bk-card-region-pad: var(--_bk-card-pad); --_bk-card-region-gap: var(--bk-card-gap, var(--bk-space-3)); }
    :host([padding="none"]) .inner { padding: 0; gap: 0; }
    :host([padding="none"]) :is(.eyebrow, .header, .footer) { padding-inline: var(--_bk-card-region-pad); }
    :host([padding="none"]) .eyebrow { padding-block-start: var(--_bk-card-region-pad); }
    :host([padding="none"]) .header { padding-block: var(--_bk-card-region-pad) var(--_bk-card-region-gap); }
    :host([padding="none"]) .eyebrow:not([hidden]) + .header { padding-block-start: var(--_bk-card-region-gap); }
    :host([padding="none"]) .footer { padding-block: var(--_bk-card-region-gap) var(--_bk-card-region-pad); }
    /* A table in the free body: its first and its last column line up with the heading and the footer. */
    :host([padding="none"]) .body { --_bk-table-container-edge: var(--_bk-card-region-pad); }
    :host([padding="sm"]) { --_bk-card-pad: var(--bk-card-padding-sm, var(--bk-space-3)); }
    :host([padding="lg"]) { --_bk-card-pad: var(--bk-card-padding-lg, var(--bk-space-6)); }
    :host([tone="neutral"]) { --_bk-card-soft: var(--bk-neutral-soft); --_bk-card-solid: var(--bk-neutral-solid); }
    :host([tone="accent"]) { --_bk-card-soft: var(--bk-accent-soft); --_bk-card-solid: var(--bk-accent-solid); }
    :host([tone="info"]) { --_bk-card-soft: var(--bk-info-soft); --_bk-card-solid: var(--bk-info-solid); }
    :host([tone="success"]) { --_bk-card-soft: var(--bk-success-soft); --_bk-card-solid: var(--bk-success-solid); }
    :host([tone="warning"]) { --_bk-card-soft: var(--bk-warning-soft); --_bk-card-solid: var(--bk-warning-solid); }
    :host([tone="danger"]) { --_bk-card-soft: var(--bk-danger-soft); --_bk-card-solid: var(--bk-danger-solid); }
    :host([tone="attention"]) { --_bk-card-soft: var(--bk-attention-soft); --_bk-card-solid: var(--bk-attention-solid); }
    :host([tone]) { --_bk-card-tint: var(--bk-card-tone-bg, var(--_bk-card-soft)); }
    .card {
      display: var(--_bk-card-grid-display, flex); grid-template-rows: var(--_bk-card-grid-tracks, none); grid-row: var(--_bk-card-grid-span, auto);
      flex-direction: column; height: 100%; overflow: hidden; position: relative;
      background: var(--bk-card-bg, var(--bk-layer-raised-bg)); color: var(--bk-card-fg, var(--bk-text));
      --bk-ground: var(--bk-card-bg, var(--bk-layer-raised-bg)); --bk-ground-tint: transparent;
      border: var(--bk-card-border-width, var(--bk-border-width)) solid var(--bk-card-border, var(--bk-layer-raised-border));
      border-radius: var(--bk-card-radius, var(--bk-radius-container, var(--bk-radius-lg))); box-shadow: var(--_bk-card-shadow);
      text-decoration: none;
      transition: box-shadow var(--bk-duration), border-color var(--bk-duration), translate var(--bk-duration) var(--bk-ease), background-clip 0s var(--bk-duration);
      transition-behavior: allow-discrete;
    }
    /* The rings: a full surface behind the card, in its radius. ::before is the ring at rest, ::after the ring of a card with
       href on hover. The border of the card gets transparent, and its background stops at the inner radius of the border.
       So the ring shows in place of the border. The browser rounds a border to whole device pixels: all sides have the same
       width at a fractional device pixel ratio. */
    :host { position: relative; isolation: isolate; --_bk-card-shadow: var(--bk-card-shadow, var(--bk-layer-raised-shadow)); }
    :host([variant="elevated"]) { --_bk-card-shadow: var(--bk-card-shadow, var(--bk-layer-overlay-shadow)); }
    :host([variant="flat"]) { --_bk-card-shadow: none; }
    :host::before, :host([href])::after {
      content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; border-radius: inherit;
      transition: opacity var(--bk-duration), box-shadow var(--bk-duration), translate var(--bk-duration) var(--bk-ease);
    }
    :host::before { background: var(--bk-card-ring, none); }
    :host([selected])::before { display: none; }
    :host([href])::after { background: var(--bk-card-ring-hover, linear-gradient(135deg, var(--bk-accent-solid), var(--bk-info-solid))); opacity: 0; }
    :host([variant="elevated"]) .card { border-color: transparent; }
    :host([variant="flat"]) .card { border-color: transparent; background: var(--bk-card-bg, var(--bk-layer-sunken-bg)); --bk-ground: var(--bk-card-bg, var(--bk-layer-sunken-bg)); }
    /* Tone: the tint lies over the layer background, so --bk-card-bg stays the base. */
    :host([tone]) .card {
      background: linear-gradient(var(--_bk-card-tint), var(--_bk-card-tint)), var(--bk-card-bg, var(--bk-layer-raised-bg));
      border-color: var(--bk-card-tone-border, color-mix(in oklab, var(--_bk-card-solid) 22%, var(--bk-line)));
      --bk-ground-tint: var(--_bk-card-tint);
    }
    :host([tone][variant="flat"]) .card { background: linear-gradient(var(--_bk-card-tint), var(--_bk-card-tint)), var(--bk-card-bg, var(--bk-layer-sunken-bg)); }
    :host([href]) .card { cursor: pointer; }
    /* The link of a card with href covers it; controls lie above it. */
    .cover { position: absolute; inset: 0; z-index: 1; border-radius: inherit; }
    .cover:focus { outline: none; }
    .cover:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }
    /* The actions and the footer sit above the link, but only their elements take the pointer: the empty area of the
       wrapper and a decorative icon let a click through to the link. */
    :host([href]) :is(.actions, .footer) { position: relative; z-index: 2; pointer-events: none; }
    :host([href]) :is(.actions, .footer) ::slotted(:not(bk-icon)) { pointer-events: auto; cursor: auto; }
    :host([href]) ::slotted([data-card-control]) { position: relative; z-index: 2; cursor: auto; }
    :host([href]) .overlay { z-index: 2; }
    @media (hover: hover) {
      :host([href]) .card:hover { box-shadow: var(--bk-card-shadow-hover, var(--bk-layer-overlay-shadow)); border-color: var(--bk-card-border-hover, var(--bk-line-mid)); }
      :host([href]:not([selected]):hover)::after { opacity: 1; }
      :host([href]:not([selected]):hover) .card, :host([href]:not([selected]):hover)::before, :host([href]:not([selected]):hover)::after {
        /* Whole device pixels: half a pixel blurs the ring and the text. snapLift() sets the size of one. */
        translate: 0 calc(-1 * round(var(--bk-card-lift-hover, var(--bk-space-0)), var(--_bk-card-device-pixel, 1px)));
      }
    }
    /* Where a ring shows, the card uncovers it. A ring of none keeps the border, and so does a card with a transparent
       background: the ring would show through the whole card. After hover the background keeps its inner radius until the
       ring is gone. The ring has the shadow in place of the card: a browser can paint a shadow one pixel below the border,
       and there it darkens the ring. */
    @media (forced-colors: none) {
      @container style(--bk-card-ring) and (not style(--bk-card-ring: none)) and (not style(--bk-card-bg: transparent)) {
        :host(:not([selected])) .card, :host(:not([selected])) .card:hover { border-color: transparent; background-clip: padding-box; box-shadow: none; }
        :host::before { box-shadow: var(--_bk-card-shadow); }
      }
    }
    @media (hover: hover) and (forced-colors: none) {
      @container (not style(--bk-card-ring-hover: none)) and (not style(--bk-card-bg: transparent)) {
        :host([href]:not([selected]):hover) .card { border-color: transparent; background-clip: padding-box; box-shadow: none; transition-delay: 0s; }
        :host([href]:not([selected]):hover)::after { box-shadow: var(--bk-card-shadow-hover, var(--bk-layer-overlay-shadow)); }
        :host([href]:not([selected]):hover)::before { box-shadow: none; }
      }
    }
    @container style(--bk-card-bg: transparent) { :host::before, :host([href])::after { display: none; } }
    @media (prefers-reduced-motion: reduce) {
      :host([href]:not([selected]):hover) .card, :host([href]:not([selected]):hover)::before, :host([href]:not([selected]):hover)::after { translate: none; }
    }
    @media (forced-colors: active) { :host::before, :host([href])::after { display: none; } }
    .card:has(> .cover:active) { box-shadow: var(--bk-card-shadow, var(--bk-layer-raised-shadow)); background-image: linear-gradient(var(--bk-pressed), var(--bk-pressed)); }
    :host([tone]) .card:has(> .cover:active) { background-image: linear-gradient(var(--bk-pressed), var(--bk-pressed)), linear-gradient(var(--_bk-card-tint), var(--_bk-card-tint)); }
    /* Selected after hover: the choice stays visible under the pointer. */
    :host([selected]) .card, :host([selected]) .card:hover {
      border-color: var(--bk-card-selected-border, var(--bk-accent-solid));
      box-shadow: 0 0 0 var(--bk-border-width) var(--bk-card-selected-border, var(--bk-accent-solid)), var(--bk-card-shadow, var(--bk-layer-raised-shadow));
    }
    @media (forced-colors: active) {
      :host([selected]) .card { border-color: Highlight; outline: var(--bk-border-width) solid Highlight; }
      :host([tone]) .card { border-color: CanvasText; }
    }
    .media {
      position: relative; overflow: hidden; aspect-ratio: var(--_bk-card-ratio, var(--bk-card-media-ratio, auto));
      background: var(--bk-card-media-bg, transparent);
    }
    /* In a round corner the border and the picture both cover a pixel in part, and the background of the card shows between
       them as a light line. The picture runs a quarter of a pixel into the border there, so the line is gone. */
    .card:has(> .media:not([hidden])) { overflow: clip; overflow-clip-margin: 0.25px; }
    /* Media beside the content: the card is a size container, so the layout follows the room of the card. */
    :host([media-position="start"]), :host([media-position="end"]) { container-type: inline-size; }
    @container (min-width: 30rem) {
      :host([media-position="start"]) .card, :host([media-position="end"]) .card { flex-direction: row; }
      :host([media-position="start"]) .media, :host([media-position="end"]) .media { flex: 0 0 var(--bk-card-media-size, 33%); align-self: flex-start; }
      :host([media-position="end"]) .media { order: 1; }
    }
    /* Media runs to the edges of the card: a picture or a video in it has no corners of its own. */
    .media { --bk-radius-container: 0px; }
    .pic::slotted(*) { display: block; width: 100%; height: 100%; object-fit: var(--bk-card-media-fit, cover); }
    /* The card has the border. A second one with square corners would show in the round corners of the card. */
    .pic::slotted(bk-surface) { border: 0; box-shadow: none; }
    .overlay {
      position: absolute; inset-block-start: var(--bk-card-overlay-inset, var(--bk-space-2));
      max-inline-size: calc(100% - 2 * var(--bk-card-overlay-inset, var(--bk-space-2)));
      display: flex; flex-wrap: wrap; align-items: center; gap: var(--bk-card-overlay-gap, var(--bk-space-1));
    }
    .start { inset-inline-start: var(--bk-card-overlay-inset, var(--bk-space-2)); }
    .end { inset-inline-end: var(--bk-card-overlay-inset, var(--bk-space-2)); justify-content: flex-end; }
    .overlay.bottom { inset-block: auto var(--bk-card-overlay-inset, var(--bk-space-2)); }
    .strip { position: absolute; inset-inline: 0; inset-block-end: 0; }
    :host([href]) .strip { z-index: 2; }
    /* The checkbox over a picture sits on a small plate, so it reads on any picture. */
    .select { display: inline-flex; }
    .overlay .select {
      padding: var(--bk-space-1); border-radius: var(--bk-radius-sm);
      background: var(--bk-card-select-bg, var(--bk-layer-overlay-bg)); box-shadow: var(--bk-layer-raised-shadow);
    }
    /* No line of text is beside the box, so it needs no offset to the middle of one. */
    .overlay .select::part(box) { margin-top: 0; }
    /* Revealed items: hidden until the card is hovered or holds focus. Touch screens always show them. A hidden item keeps
       its room, so the visible items do not move. Tab reaches it, the card then holds focus and shows it. */
    .overlay ::slotted(*) { transition: opacity var(--bk-duration-fast) var(--bk-ease); }
    /* Written as "hidden, then shown on hover/focus" with positive selectors only: :not(:hover) breaks
       the state simulation in stories. */
    @media (hover: hover) {
      .overlay ::slotted([data-reveal]:not([data-reveal="false"])) { opacity: 0; pointer-events: none; }
      :host(:hover) .overlay ::slotted([data-reveal]:not([data-reveal="false"])),
      :host(:focus-within) .overlay ::slotted([data-reveal]:not([data-reveal="false"])) {
        opacity: 1; pointer-events: auto;
      }
    }
    .inner { display: var(--_bk-card-grid-display, flex); grid-template-rows: var(--_bk-card-grid-tracks, none); grid-row: var(--_bk-card-grid-span, auto);
      flex-direction: column; gap: var(--bk-card-gap, var(--bk-space-3)); padding: var(--_bk-card-pad); flex: 1; min-inline-size: 0; text-align: var(--bk-card-text-align, start);
      /* A card in a centred band keeps its own alignment: its stacks, stats and clusters start with its text. */
      --_bk-page-section-items: initial; --_bk-page-section-justify: initial; }
    /* Shared row tracks stop at the content boundary, including nested cards and grids. */
    slot { --_bk-card-grid-display: initial; --_bk-card-grid-tracks: initial; --_bk-card-grid-span: initial;
      --_bk-card-grid-header-align: initial; --_bk-card-grid-footer-margin: initial; }
    /* A heading of your own in the header slot (with a chip, a link, a second name) reads like the built-in one. */
    .heading, .titles ::slotted(:is(h1, h2, h3, h4, h5, h6, [role="heading"])) {
      margin: 0; font-size: var(--bk-card-heading-size, var(--bk-type-lead)); font-weight: var(--bk-card-heading-weight, var(--bk-weight-heading, var(--bk-weight-semibold))); ${Te}
      line-height: var(--bk-line-height-heading); letter-spacing: var(--bk-tracking-heading); overflow-wrap: anywhere;
    }
    /* The description sits directly under the heading, with the spacing of the titles of a chart. */
    .description {
      margin: 0; margin-block-start: var(--bk-space-0); font-size: var(--bk-card-description-size, var(--bk-type-small)); line-height: var(--bk-line-height-body);
      color: var(--bk-card-description-color, var(--bk-text-muted)); overflow-wrap: anywhere;
    }
    .eyebrow { min-width: 0; display: flex; flex-direction: column; }
    .eyebrow[hidden] { display: none; }
    /* An action with data-reveal (an arrow that says "this card opens") shows only on hover or focus; it keeps its room,
       so the heading does not wrap anew. */
    .actions ::slotted(*) { transition: opacity var(--bk-duration-fast) var(--bk-ease); }
    /* A plain icon there is not a control: a click on it opens the card like anywhere else. */
    .actions ::slotted(bk-icon) { pointer-events: none; }
    @media (hover: hover) {
      .actions ::slotted([data-reveal]:not([data-reveal="false"])) { opacity: 0; }
      :host(:hover) .actions ::slotted([data-reveal]:not([data-reveal="false"])),
      :host(:focus-within) .actions ::slotted([data-reveal]:not([data-reveal="false"])) { opacity: 1; }
    }
    .header {
      position: relative; display: flex; flex-wrap: wrap; align-items: flex-start; gap: var(--bk-space-cluster);
      padding-block-end: var(--bk-card-header-padding-end, 0px);
    }
    /* The divider runs to the edges of the card: the card clips it. It does not depend on the padding value. */
    .header::after {
      content: ""; position: absolute; inset-inline: -100vmax; inset-block-end: 0; pointer-events: none;
      border-block-end: var(--bk-card-header-divider, none);
    }
    .footer::before {
      content: ""; position: absolute; inset-inline: -100vmax; inset-block-start: 0; pointer-events: none;
      border-block-start: var(--bk-card-footer-divider, none);
    }
    /* The heading keeps a minimum of room: before it gets narrower, the actions go under it, at the end. */
    .titles { flex: 1 1 var(--bk-card-header-min, 6rem); min-width: 0; }
    /* The visual sits on the heading's line: centred on its first line. */
    .visual {
      flex: none; display: inline-flex; align-items: center; min-block-size: var(--bk-line-height-heading);
      font-size: var(--bk-card-heading-size, var(--bk-type-lead)); color: var(--bk-card-icon-color, var(--bk-text-muted));
    }
    .visual[hidden] { display: none; }
    /* A heading alone sits on the middle of a start visual that is taller than its line, and so do the actions. A
       skeleton in the header slot stands for such a heading. Rich header content starts at the top, the visual on its
       first line. */
    .header.single { align-items: var(--_bk-card-grid-header-align, center); }
    .actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: var(--bk-space-cluster); max-inline-size: 100%; margin-inline-start: auto; }
    /* The column of the start visual, for the rows in the body. Set on every body, so a card in a card does not take the
       column of the outer card. */
    .body { --_bk-card-start-size: initial; --_bk-card-start-gap: initial; }
    .body { --_bk-table-container-edge: 0px; flex: 1; color: var(--bk-card-body-fg, var(--bk-card-fg, var(--bk-text))); font-size: var(--bk-type-body); line-height: var(--bk-line-height-body); }
    .footer { position: relative; padding-block-start: var(--bk-card-footer-padding-start, 0px); margin-block-start: var(--_bk-card-grid-footer-margin, auto); display: flex; flex-wrap: wrap; align-items: center; justify-content: var(--bk-card-footer-justify, flex-end); gap: var(--bk-space-cluster); }
  `];snapLift(){this.href&&ae(this,{"--_bk-card-device-pixel":`${1/devicePixelRatio}px`})}get alignsRows(){return this.slots.has("start")&&!(this.selectable&&!this.slots.has("media"))&&this.padding!=="none"}updated(e){super.updated(e);let t=this.alignsRows?this.shadowRoot.querySelector(".visual"):null;t!==this.observed&&(this.observed&&this.sizes.unobserve(this.observed),this.observed=t,t?this.sizes.observe(t):this.startSize=void 0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.sizes.disconnect(),this.observed=null}onSelect(e){e.stopPropagation(),this.selected=e.target.checked,P(this,"change")}render(){let e=this.slots,t=e.has("media"),a=this.label||this.heading||(T(this)?.textContent??"").replace(/\s+/g," ").trim(),i=n`<bk-checkbox class="select" part="select" .checked=${this.selected}
      aria-label=${this.selectLabel||this.i18n.t("selectItem",{item:a})} @input=${p=>p.stopPropagation()} @change=${this.onSelect}></bk-checkbox>`,o=this.selectable&&!t,s=e.has("header")||e.has("actions")||e.has("start")||!!this.heading||!!this.description||o,l=!e.has("header")&&!!this.description,d=!e.has("header")&&!l||!!T(this)?.querySelector(':scope > bk-skeleton[slot="header"]'),h=n`
      <div class="media" part="media" ?inert=${this.busyState.inert} ?hidden=${!e.has("media")} style=${G({"--_bk-card-ratio":this.mediaRatio||void 0})}>
        <slot name="media" class="pic"></slot>
        <div class="overlay start" part="media-start" ?hidden=${!e.has("media-start")&&!(this.selectable&&t)}>${this.selectable&&t?i:c}<slot name="media-start"></slot></div>
        <div class="overlay end" part="media-end" ?hidden=${!e.has("media-end")}><slot name="media-end"></slot></div>
        <div class="strip" part="media-bottom" ?hidden=${!e.has("media-bottom")}><slot name="media-bottom"></slot></div>
        <div class="overlay bottom start" part="media-bottom-start" ?hidden=${!e.has("media-bottom-start")}><slot name="media-bottom-start"></slot></div>
        <div class="overlay bottom end" part="media-bottom-end" ?hidden=${!e.has("media-bottom-end")}><slot name="media-bottom-end"></slot></div>
      </div>
      <div class="inner" ?inert=${this.busyState.inert} ?hidden=${!s&&!e.has("")&&!e.has("footer")&&!e.has("eyebrow")}>
        <div class="eyebrow" part="eyebrow" ?hidden=${!e.has("eyebrow")}><slot name="eyebrow"></slot></div>
        <div class="header ${d?"single":""}" part="header" ?hidden=${!s}>
          ${o?i:c}
          <div class="visual" part="start" ?hidden=${!e.has("start")}><slot name="start"></slot></div>
          <div class="titles"><slot name="header">${this.heading?n`<div class="heading" part="heading" role="heading" aria-level=${this.level}>${this.heading}</div>`:c}${l?n`<p class="description" id="description" part="description">${this.description}</p>`:c}</slot></div>
          <div class="actions" part="actions" ?hidden=${!e.has("actions")}><slot name="actions"></slot></div>
        </div>
        <div class="body" part="body" ?hidden=${!e.has("")} style=${G(this.alignsRows&&this.startSize?{"--_bk-card-start-size":`${this.startSize}px`,"--_bk-card-start-gap":"var(--bk-space-cluster)"}:{})}><slot></slot></div>
        <div class="footer" part="footer" ?hidden=${!e.has("footer")}><slot name="footer"></slot></div>
      </div>`;return n`<div class="card" part="base" @pointerenter=${this.snapLift}>${this.href?n`<a class="cover" part="link" ?inert=${this.busyState.inert} href=${this.links.href(this.href)} @click=${this.links.click} aria-label=${a}
        aria-describedby=${l?"description":c}></a>`:c}${h}${this.busyState.veil()}</div>`}};g("bk-card",Uo);var{I:By}=Yn;var gd=r=>r.strings===void 0;var Yp={},wd=(r,e=Yp)=>r._$AH=e;var Jt=Ur(class extends Zt{constructor(r){if(super(r),r.type!==He.PROPERTY&&r.type!==He.ATTRIBUTE&&r.type!==He.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!gd(r))throw Error("`live` bindings can only contain a single expression")}render(r){return r}update(r,[e]){if(e===le||e===c)return e;let t=r.element,a=r.name;if(r.type===He.PROPERTY){if(e===t[a])return le}else if(r.type===He.BOOLEAN_ATTRIBUTE){if(!!e===t.hasAttribute(a))return le}else if(r.type===He.ATTRIBUTE&&t.getAttribute(a)===e+"")return le;return wd(r),e}});S("de","components/bk-checkbox-group",{checkAtLeast:{by:"min",one:"W\xE4hlen Sie mindestens {min} Option.",other:"W\xE4hlen Sie mindestens {min} Optionen."},checkAtLeastOne:"W\xE4hlen Sie mindestens eine Option.",checkAtMost:{by:"max",one:"W\xE4hlen Sie h\xF6chstens {max} Option.",other:"W\xE4hlen Sie h\xF6chstens {max} Optionen."},selectAll:"Alle ausw\xE4hlen"});var Wo=class extends Q{static properties={...Q.properties,optional:{type:Boolean,reflect:!0},value:{attribute:!1},label:{},hint:{},error:{},min:{type:Number},max:{type:Number},orientation:{reflect:!0,useDefault:!0},size:{reflect:!0,useDefault:!0},variant:{reflect:!0},readonly:{type:Boolean,reflect:!0},selectAll:{type:Boolean,reflect:!0,attribute:"select-all"},selectAllLabel:{attribute:"select-all-label"}};defaultValue=[];boxes=[];initialized=!1;observer=q(()=>this.requestUpdate());i18n=new C(this);constructor(){super(),this.optional=!1,this.value=[],this.readonly=!1,this.label="",this.hint="",this.error="",this.orientation="vertical",this.size="md",this.selectAll=!1,this.selectAllLabel="",this.addEventListener("input",this.onBoxEvent),this.addEventListener("change",this.onBoxEvent),this.addEventListener("click",this.onClick)}connectedCallback(){if(super.connectedCallback(),!this.initialized){this.initialized=!0;let e=[...T(this)?.children??[]].filter(t=>t.localName==="bk-checkbox"&&t.hasAttribute("checked")).map(t=>t.getAttribute("value")??"on");this.value.length||(this.value=e),this.defaultValue=[...this.value]}this.observer.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value","disabled"]}),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect();for(let e of this.boxes)e.setGroupState(null)}static styles=[x,ke,m`
    :host { display: block; }
    .group { display: flex; flex-direction: column; align-items: flex-start; gap: var(--bk-checkbox-group-gap, var(--bk-space-2)); }
    :host([orientation="horizontal"]) .group {
      flex-direction: row; flex-wrap: wrap; align-items: center;
      column-gap: var(--bk-checkbox-group-gap-inline, var(--bk-space-4));
    }
    /* Cards fill the column; side by side they share the row, like the cards of a radio group. */
    :host([variant="card"]) .group { align-items: stretch; }
    :host([orientation="horizontal"][variant="card"]) .group { align-items: stretch; column-gap: var(--bk-checkbox-group-gap-inline, var(--bk-space-2)); }
    :host([orientation="horizontal"][variant="card"]) ::slotted(bk-checkbox) { flex: 1 1 0; min-width: min(100%, 7rem); }
    :host([size="sm"]) .label { font-size: var(--bk-field-label-size, var(--bk-type-small)); }
    .all-group { display: flex; flex-direction: column; align-items: flex-start; gap: var(--bk-checkbox-group-gap, var(--bk-space-2)); }
    :host(:not([orientation="horizontal"])) .all-group .group { padding-inline-start: var(--bk-checkbox-group-indent, var(--bk-space-6)); }
    :host([variant="card"]) .all-group { align-items: stretch; }
  `];get allState(){let e=this.boxes.filter(a=>!a.disabled),t=e.filter(a=>this.value.includes(a.value)).length;return e.length&&t===e.length?"all":t?"some":"none"}onAll(e){if(e.stopPropagation(),e.type!=="change")return;let t=this.boxes.filter(i=>!i.disabled),a=this.allState!=="all";this.value=this.boxes.filter(i=>t.includes(i)?a:this.value.includes(i.value)).map(i=>i.value),P(this,"input"),P(this,"change")}get control(){return this.renderRoot?.querySelector(".group")??null}formValue(){if(!this.name||!this.value.length)return null;let e=new FormData;for(let t of this.value)e.append(this.name,t);return e}formState(){return JSON.stringify(this.value)}resetValue(){this.value=[...this.defaultValue]}restoreValue(e){try{let t=JSON.parse(e);Array.isArray(t)&&(this.value=t.map(String))}catch{}}computeValidity(){let e=this.value.length,t=J(this),a=this.min??(this.required?1:0);return e<a?a<=1?{flags:{valueMissing:!0},message:U(t,"checkAtLeastOne")}:{flags:{rangeUnderflow:!0},message:U(t,"checkAtLeast",{min:a})}:this.max!=null&&e>this.max?{flags:{rangeOverflow:!0},message:U(t,"checkAtMost",{max:this.max})}:{flags:{},message:""}}focus(e){this.boxes.find(t=>!t.disabled)?.focus(e)}willUpdate(e){super.willUpdate(e),this.boxes=[...T(this)?.children??[]].filter(a=>a instanceof Gt);let t=this.internals;t.role="group",t.ariaLabel=this.label||null,t.ariaDescription=this.error||this.validationText||this.fieldHintText(this.hint)||null,t.ariaInvalid=this.invalid||this.error?"true":null,t.ariaDisabled=this.isDisabled?"true":null,t.ariaReadOnly=this.readonly?"true":null}updated(e){super.updated(e);for(let a of this.renderRoot.querySelectorAll(".label, .hint, .error"))a.setAttribute("aria-hidden","true");let t={disabled:this.isDisabled,invalid:this.invalid||!!this.error,card:this.variant==="card",readonly:this.readonly};for(let a of this.boxes)a.checked=this.value.includes(a.value),a.size!==this.size&&(a.size=this.size),a.setGroupState(t)}onBoxEvent=e=>{let t=e.target;!(t instanceof Gt)||t.parentElement!==this||(e.stopImmediatePropagation(),e.type==="change"&&(this.value=this.boxes.filter(a=>a===t?t.checked:this.value.includes(a.value)).map(a=>a.value),P(this,"input"),P(this,"change")))};onClick=e=>{let t=e.composedPath()[0];(t===this||t.closest?.(".label"))&&this.focus()};render(){let e=this.error||this.validationText;return Re({label:this.label,hint:this.fieldHint(this.hint),error:e,required:this.required||(this.min??0)>0,requiredText:this.requiredText,optional:this.optional,optionalText:this.optionalText,labelFor:"control",control:this.selectAll?n`<div class="all-group">${this.renderAll()}<div class="group" part="group" id="control"><slot></slot></div></div>`:n`<div class="group" part="group" id="control"><slot></slot></div>`})}renderAll(){let e=this.allState;return n`<bk-checkbox part="select-all" size=${this.size} .checked=${Jt(e==="all")} .indeterminate=${Jt(e==="some")}
      ?disabled=${this.isDisabled||this.readonly} @input=${this.onAll} @change=${this.onAll}>${this.selectAllLabel||this.i18n.t("selectAll")}</bk-checkbox>`}};g("bk-checkbox-group",Wo);S("de","components/bk-chip",{close:"Schlie\xDFen",copied:"Kopiert",copy:"Kopieren",copyFailed:"Kopieren nicht m\xF6glich.",copyItem:"{item} kopieren",copyItemLabel:"{label}: {item}",opensInNewTab:"(\xF6ffnet in neuem Tab)",remove:"Entfernen",removeItem:"{item} entfernen",removed:"Entfernt",restore:"Wiederherstellen",restoreItem:"{item} wiederherstellen"});var Xp='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M289-200q-13 0-21.5-8.5T259-230q0-13 8.5-21.5T289-260h280q70 0 120.5-46.5T740-422q0-69-50.5-115.5T569-584H274l93 93q9 9 9 21t-9 21q-9 9-21 9t-21-9L181-593q-5-5-7-10t-2-11q0-6 2-11t7-10l144-144q9-9 21-9t21 9q9 9 9 21t-9 21l-93 93h294q95 0 163.5 64T800-422q0 94-68.5 158T568-200H289Z"/></svg>';y({undo:Xp});var jo=class extends w{static properties={tone:{reflect:!0,useDefault:!0},hue:{reflect:!0},variant:{reflect:!0,useDefault:!0},size:{reflect:!0,useDefault:!0},icon:{},dot:{type:Boolean,reflect:!0},removable:{type:Boolean,reflect:!0},overflow:{reflect:!0},selected:{type:Boolean,reflect:!0},copy:{type:Boolean,reflect:!0},copyText:{attribute:"copy-text"},copyLabel:{attribute:"copy-label"},count:{},grouped:{state:!0},removeLabel:{attribute:"remove-label"},removed:{type:Boolean,reflect:!0},restoreLabel:{attribute:"restore-label"},href:{},target:{},rel:{},download:{}};slots=new A(this);links=new H(this);clip=new Ge(this,void 0,(e,t)=>M(this,"copyfailed",{error:e,text:t},!0));constructor(){super(),this.tone="neutral",this.variant="soft",this.size="md",this.dot=!1,this.removable=!1,this.selected=!1,this.copy=!1,this.grouped=!1,this.removeLabel="",this.removed=!1,this.restoreLabel=""}connectedCallback(){super.connectedCallback(),this.grouped=!!this.closest("bk-chip-group")}static styles=[x,Rl,I,Ht,m`
    :host {
      --_bk-chip-fill: initial;
      display: inline-flex; vertical-align: middle; max-width: 100%;
      --_bk-chip-bg: var(--bk-chip-neutral-bg, var(--bk-surface-3)); --_bk-chip-fg: var(--bk-chip-neutral-fg, var(--bk-text-muted));
      --_bk-chip-solid: var(--bk-chip-neutral-solid, var(--bk-text-muted));
      --_bk-chip-on: var(--bk-chip-on, var(--bk-on-solid));
      --_bk-chip-h: var(--bk-chip-height-md, calc(var(--bk-control-md) - var(--bk-space-3)));
      --_bk-chip-px: var(--bk-chip-padding-md, var(--bk-space-2));
      --_bk-chip-fs: var(--bk-text-xs);
      --_bk-chip-tt: var(--bk-chip-transform-md, var(--bk-chip-transform, none));
      --_bk-chip-ls: var(--bk-chip-tracking-md, var(--bk-chip-tracking, 0em));
    }
    :host([size="sm"]) {
      --_bk-chip-h: var(--bk-chip-height-sm, calc(var(--bk-control-sm) - var(--bk-space-2)));
      --_bk-chip-px: var(--bk-chip-padding-sm, var(--bk-space-1-5));
      --_bk-chip-fs: var(--bk-text-2xs);
      --_bk-chip-tt: var(--bk-chip-transform-sm, var(--bk-chip-transform, none));
      --_bk-chip-ls: var(--bk-chip-tracking-sm, var(--bk-chip-tracking, 0em));
    }
    :host([size="lg"]) {
      --_bk-chip-h: var(--bk-chip-height-lg, var(--bk-control-sm));
      --_bk-chip-px: var(--bk-chip-padding-lg, var(--bk-space-2-5));
      --_bk-chip-fs: var(--bk-text-sm);
      --_bk-chip-tt: var(--bk-chip-transform-lg, var(--bk-chip-transform, none));
      --_bk-chip-ls: var(--bk-chip-tracking-lg, var(--bk-chip-tracking, 0em));
    }
    :host([tone="accent"]) { --_bk-chip-bg: var(--bk-chip-accent-bg, var(--bk-accent-soft)); --_bk-chip-fg: var(--bk-chip-accent-fg, var(--bk-accent-text)); --_bk-chip-solid: var(--bk-chip-accent-solid, var(--bk-accent-solid)); --_bk-chip-on: var(--bk-chip-accent-on, var(--bk-on-accent));
      --_bk-chip-fill: var(--bk-chip-accent-fill, linear-gradient(var(--bk-gradient-angle), var(--_bk-chip-solid), color-mix(in oklch, var(--_bk-chip-solid), var(--bk-accent-2-solid) calc(var(--bk-chip-gradient, var(--bk-gradient)) * 100%)))); }
    :host([tone="success"]) { --_bk-chip-bg: var(--bk-chip-success-bg, var(--bk-success-soft)); --_bk-chip-fg: var(--bk-chip-success-fg, var(--bk-success-text)); --_bk-chip-solid: var(--bk-chip-success-solid, var(--bk-success-solid)); }
    :host([tone="warning"]) { --_bk-chip-bg: var(--bk-chip-warning-bg, var(--bk-warning-soft)); --_bk-chip-fg: var(--bk-chip-warning-fg, var(--bk-warning-text)); --_bk-chip-solid: var(--bk-chip-warning-solid, var(--bk-warning-solid)); --_bk-chip-on: var(--bk-chip-warning-on, var(--bk-on-warning)); }
    :host([tone="danger"]) { --_bk-chip-bg: var(--bk-chip-danger-bg, var(--bk-danger-soft)); --_bk-chip-fg: var(--bk-chip-danger-fg, var(--bk-danger-text)); --_bk-chip-solid: var(--bk-chip-danger-solid, var(--bk-danger-solid)); }
    :host([tone="info"]) { --_bk-chip-bg: var(--bk-chip-info-bg, var(--bk-info-soft)); --_bk-chip-fg: var(--bk-chip-info-fg, var(--bk-info-text)); --_bk-chip-solid: var(--bk-chip-info-solid, var(--bk-info-solid)); }
    :host([tone="attention"]) { --_bk-chip-bg: var(--bk-chip-attention-bg, var(--bk-attention-soft)); --_bk-chip-fg: var(--bk-chip-attention-fg, var(--bk-attention-text)); --_bk-chip-solid: var(--bk-chip-attention-solid, var(--bk-attention-solid)); }

    ${Bt} { --_bk-chip-bg: var(--_bk-hue-soft); --_bk-chip-fg: var(--_bk-hue-text); --_bk-chip-solid: var(--_bk-hue-solid); --_bk-chip-on: var(--_bk-hue-on); --_bk-chip-fill: initial; }

    .chip {
      display: inline-flex; align-items: center; gap: var(--bk-chip-gap, var(--bk-space-1)); min-width: 0;
      height: var(--bk-chip-height, var(--_bk-chip-h)); padding: 0 var(--_bk-chip-px);
      border-radius: var(--bk-chip-radius, var(--bk-radius-chip, var(--bk-radius-sm))); border: var(--bk-border-width) solid var(--bk-chip-border, transparent);
      background: var(--_bk-chip-bg); color: var(--_bk-chip-fg);
      font-family: var(--bk-chip-font-family, var(--bk-font));
      font-size: var(--bk-chip-font-size, var(--_bk-chip-fs)); font-weight: var(--bk-chip-font-weight, var(--bk-control-weight, var(--bk-weight-medium)));
      text-transform: var(--_bk-chip-tt); letter-spacing: var(--_bk-chip-ls);
      line-height: 1; white-space: nowrap;
    }
    :host([variant="solid"]) .chip { background: var(--_bk-chip-fill, var(--_bk-chip-solid)); background-origin: border-box; color: var(--_bk-chip-on); }
    :host([variant="outline"]) .chip { background: transparent; border-color: var(--bk-chip-border, color-mix(in oklab, var(--_bk-chip-fg) 40%, transparent)); }
    :host([variant="dashed"]) .chip { background: transparent; border-style: dashed; border-color: var(--bk-chip-border, color-mix(in oklab, var(--_bk-chip-fg) 60%, transparent)); }
    :host([variant="text"]) .chip { background: transparent; border-color: transparent; padding-inline: var(--bk-chip-text-padding-inline, 0); }
    :host([variant="text"][selected]) .chip { background: transparent; border-color: transparent; }
    :host([variant="text"]) .remove { margin-inline-end: 0; }
    /* Without padding the visible chip can be narrower than --bk-target-min: the hit area of a link or copy chip grows. */
    :host([variant="text"]) .link::after {
      inset-block: min(calc(-1 * var(--bk-border-width)), calc((100% - var(--bk-target-min)) / 2));
      inset-inline: min(calc(-1 * var(--bk-border-width)), calc((100% - var(--bk-target-min)) / 2));
    }
    .end { display: inline-flex; align-items: center; gap: inherit; min-width: 0; }
    .end[hidden] { display: none; }
    .count { color: var(--bk-chip-count-fg, inherit); font-variant-numeric: tabular-nums; }
    button.link { padding: 0; border: 0; background: none; font: inherit; cursor: pointer; }
    :host([selected]) .chip {
      background: var(--bk-chip-selected-bg, var(--bk-accent-soft)); color: var(--bk-chip-selected-fg, var(--bk-accent-text));
      border-color: var(--bk-chip-selected-border, var(--bk-accent-solid));
    }
    /* removed: a muted chip without fill, text struck through. It comes after the variants, so it wins for all of them. */
    :host([removed]) .chip { background: var(--bk-chip-removed-bg, transparent); color: var(--bk-chip-removed-fg, var(--bk-text-muted)); }
    :host([removed][variant="dashed"]) .chip, :host([removed][variant="outline"]) .chip { border-color: var(--bk-chip-border, color-mix(in oklab, var(--bk-chip-removed-fg, var(--bk-text-muted)) 40%, transparent)); }
    :host([removed][selected]) .chip { border-color: var(--bk-chip-border, transparent); }
    :host([removed]) .label, :host([removed]) .count { text-decoration: var(--bk-chip-removed-decoration, line-through); }
    :host([overflow="ellipsis"]) { min-width: 0; }
    /* href: the link covers the chip; the remove button sits above it. */
    .chip { position: relative; }
    .link { display: inline-flex; align-items: center; gap: inherit; min-width: 0; color: inherit; text-decoration: none; outline: none; }
    .link::after { content: ""; position: absolute; inset: calc(-1 * var(--bk-border-width)); border-radius: inherit; transition: background-color var(--bk-duration-fast); }
    @media (hover: hover) { .link:hover::after { background: var(--bk-chip-hover-bg, var(--bk-hover)); } }
    .link:active::after { background: var(--bk-chip-pressed-bg, var(--bk-pressed)); }
    .chip:has(.link:focus-visible) { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset); }
    .remove { z-index: 1; }
    @media (forced-colors: active) { .chip:has(.link:focus-visible) { outline-color: Highlight; } }
    /* The clip of the ellipsis reaches past the line box (line-height 1), so ascenders and descenders (g, y, É) stay whole. */
    /* Letter spacing also follows the last letter: the label gives it back, so the text stays centred. */
    .label { overflow: hidden; text-overflow: ellipsis; padding-block: 0.25em; margin-block: -0.25em; margin-inline-end: calc(-1 * var(--_bk-chip-ls)); }
    .dot { width: var(--bk-chip-dot-size, var(--bk-space-1-5)); height: var(--bk-chip-dot-size, var(--bk-space-1-5)); border-radius: 50%; background: currentColor; flex: none; }
    bk-icon, ::slotted(bk-icon) { --bk-icon-size: 1.15em; }
    .remove {
      position: relative; display: grid; place-items: center; width: var(--bk-chip-remove-size, var(--bk-icon-sm)); height: var(--bk-chip-remove-size, var(--bk-icon-sm)); margin: 0; margin-inline-end: calc(-1 * var(--bk-space-1)); padding: 0; border: 0;
      border-radius: 50%; background: none; color: inherit; cursor: pointer; color: var(--bk-chip-remove-fg, inherit);
    }
    /* The visible button stays small. The hit area is at least --bk-target-min (WCAG 2.5.8). */
    .remove::before { content: ""; position: absolute; inset: min(calc(-1 * var(--bk-space-1)), calc((100% - var(--bk-target-min)) / 2)); }
    @media (forced-colors: active) { .chip { border-color: CanvasText; } :host([selected]) .chip { border-color: Highlight; } }
    @media (hover: hover) { .remove:hover { background: color-mix(in oklab, currentColor 15%, transparent); } }
    .remove:active { background: color-mix(in oklab, currentColor 25%, transparent); }
    .remove:focus { outline: none; }
    .remove:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset); }
  `];i18n=new C(this);get restoreName(){let e=this.itemText;return this.restoreLabel||(e?this.i18n.t("restoreItem",{item:e}):this.i18n.t("restore"))}get removeName(){let e=this.itemText;return this.removeLabel||(e?this.i18n.t("removeItem",{item:e}):this.i18n.t("remove"))}slotText(e){return[...T(this)?.childNodes??[]].filter(a=>a instanceof Element||a instanceof Text).filter(a=>(a instanceof Element&&a.getAttribute("slot")==="end")===e&&!(!e&&a instanceof Element&&a.hasAttribute("slot"))).map(a=>a.textContent??"").join(" ").replace(/\s+/g," ").trim()}get itemText(){return this.slotText(!1)}async copyToClipboard(e=this.copyText??this.itemText){return this.clip.copy(e)}renderCopy(){let e=[this.itemText,this.count,this.slotText(!0)].filter(Boolean).join(" "),t=s=>s.replace(/\s+/g," ").trim().toLowerCase(),a=this.copyLabel,i=a?t(a).includes(t(this.itemText))?a:this.i18n.t("copyItemLabel",{label:a,item:this.itemText}):this.i18n.t("copyItem",{item:e}),o=this.clip.failed?this.i18n.t("copyFailed"):this.clip.copied?this.i18n.t("copied"):"";return n`<button class="link" part="copy" type="button" aria-label=${i}
      @click=${()=>this.copyToClipboard()}><span class="label"><slot></slot></span></button>${this.count?n`<span class="count" part="count" aria-hidden="true" @click=${()=>this.copyToClipboard()}>${this.count}</span>`:c}${this.renderEnd(!0)}<span class="sr-only" aria-live="polite">${o}</span>`}renderCount(){return this.count?n`<span class="count" part="count">${this.count}</span>`:c}renderEnd(e=!1){return n`<span class="end" part="end" ?hidden=${!this.slots.has("end")} aria-hidden=${k(e?"true":void 0)} @click=${e?()=>this.copyToClipboard():c}><slot name="end"></slot></span>`}renderLink(){return n`<a class="link" part="link" href=${this.links.href(this.href)} @click=${this.links.click} target=${k(this.target)}
      rel=${k(this.rel??(this.target==="_blank"?"noopener noreferrer":void 0))} download=${k(this.download)}><span class="label"><slot></slot></span>${this.target==="_blank"?n`<span class="sr-only">${this.i18n.t("opensInNewTab")}</span>`:c}</a>`}render(){return n`<span class="chip" part="base">
      ${this.dot?n`<span class="dot"></span>`:c}
      ${this.selected?n`<bk-icon class="check" name="check"></bk-icon>`:c}
      <slot name="start">${this.copy&&this.clip.failed?n`<bk-icon name="error"></bk-icon>`:this.copy&&this.clip.copied?n`<bk-icon name="check"></bk-icon>`:this.icon?n`<bk-icon name=${this.icon}></bk-icon>`:c}</slot>
      ${this.copy?this.renderCopy():this.href?n`${this.renderLink()}${this.renderCount()}${this.renderEnd()}`:n`<span class="label"><slot></slot></span>${this.renderCount()}${this.renderEnd()}`}
      ${this.removed?n`<span class="sr-only">${this.i18n.t("removed")}</span>`:c}
      ${this.removable?this.removed?n`<button class="remove focusable" part="remove" type="button" tabindex=${this.grouped?"-1":c} aria-label=${this.restoreName} title=${this.restoreName}
          @click=${()=>P(this,"restore")}><bk-icon name="undo"></bk-icon></button>`:n`<button class="remove focusable" part="remove" type="button" tabindex=${this.grouped?"-1":c} aria-label=${this.removeName} title=${this.removeName}
          @click=${()=>P(this,"remove")}><bk-icon name="close"></bk-icon></button>`:c}
    </span>`}};g("bk-chip",jo);var Ko=class extends w{static properties={align:{reflect:!0},nowrap:{type:Boolean,reflect:!0}};constructor(){super(),this.nowrap=!1}static styles=[Ce,m`
    /* The align attribute is also a legacy HTML presentational hint that aligns text; only !important beats it. inherit = as if it weren't there. */
    :host { display: flex; flex-wrap: wrap; align-items: center; gap: var(--bk-cluster-gap, var(--bk-space-cluster)); min-width: 0;
      /* A centred band (bk-page-section align="center") sets it for the rows in it. */
      justify-content: var(--_bk-page-section-justify, normal); text-align: inherit !important; }
    :host([hidden]) { display: none; }
    :host([nowrap]) { flex-wrap: nowrap; }
    /* One line, and one part gives way: the text that can be cut (truncate) takes the whole loss, the rest keeps its
       width. A text that is cut only last (data-bar-uncut) gives way after the others. */
    /* The ratio is large on purpose: a loss of a fraction of a pixel already shows an ellipsis. The smaller factor
       is 1, not a fraction: factors that add up to less than 1 take only a part of the loss, and the row overflows. */
    :host([nowrap]) ::slotted([overflow="ellipsis"]) { flex-shrink: 10000000; min-width: 0; }
    :host([nowrap]) ::slotted([overflow="ellipsis"][data-bar-uncut]) { flex-shrink: 1; }
    :host([nowrap]:state(cut)) ::slotted(:not([overflow="ellipsis"])) { flex-shrink: 0; }
    :host([align="start"]) { align-items: flex-start; }
    :host([align="end"]) { align-items: flex-end; }
    :host([align="baseline"]) { align-items: baseline; }
    :host([align="stretch"]) { align-items: stretch; }
  `];internals=this.attachInternals();content=q(e=>{e.some(t=>t.target===this||t.target.parentNode===this)&&this.requestUpdate()});connectedCallback(){super.connectedCallback(),this.content.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["overflow","truncate","hidden","slot"]}),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.content.disconnect()}willUpdate(){[...T(this)?.children??[]].some(t=>!t.hasAttribute("hidden")&&!(t.getAttribute("slot")??"")&&(t.hasAttribute("truncate")||t.getAttribute("overflow")==="ellipsis"))?this.internals.states.add("cut"):this.internals.states.delete("cut")}render(){return n`<slot></slot>`}};g("bk-cluster",Ko);var eu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M450-450H230q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h220v-220q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v220h220q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H510v220q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-220Z"/></svg>';y({add:eu});var tu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M469-358q-5-2-10-7L261-563q-9-9-8.5-21.5T262-606q9-9 21.5-9t21.5 9l175 176 176-176q9-9 21-8.5t21 9.5q9 9 9 21.5t-9 21.5L501-365q-5 5-10 7t-11 2q-6 0-11-2Z"/></svg>';y({"chevron-down":tu});var au='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M261-120q-24.75 0-42.37-17.63Q201-155.25 201-180v-570h-11q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h158q0-13 8.63-21.5 8.62-8.5 21.37-8.5h204q12.75 0 21.38 8.62Q612-822.75 612-810h158q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5h-11v570q0 24.75-17.62 42.37Q723.75-120 699-120H261Zm438-630H261v570h438v-570ZM418.5-274.63q8.5-8.62 8.5-21.37v-339q0-12.75-8.68-21.38-8.67-8.62-21.5-8.62-12.82 0-21.32 8.62-8.5 8.63-8.5 21.38v339q0 12.75 8.68 21.37 8.67 8.63 21.5 8.63 12.82 0 21.32-8.63Zm166 0q8.5-8.62 8.5-21.37v-339q0-12.75-8.68-21.38-8.67-8.62-21.5-8.62-12.82 0-21.32 8.62-8.5 8.63-8.5 21.38v339q0 12.75 8.68 21.37 8.67 8.63 21.5 8.63 12.82 0 21.32-8.63ZM261-750v570-570Z"/></svg>';y({delete:au});var ru='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M483-120q-75 0-141-28.5T226.5-226q-49.5-49-78-115T120-482q0-75 28.5-140t78-113.5Q276-784 342-812t141-28q80 0 151.5 35T758-709v-76q0-13 8.5-21.5T788-815q13 0 21.5 8.5T818-785v148q0 13-8.5 21.5T788-607H639q-13 0-21.5-8.5T609-637q0-13 8.5-21.5T639-667h75q-44-51-103.5-82T483-780q-125 0-214 85.5T180-485q0 127 88 216t215 89q117 0 201-78t95-193q2-13 10.5-21.5T810-481q13 0 21.5 9t7.5 21q-11 140-112.5 235.5T483-120Zm28-374 115 113q9 9 9 21.5t-9 21.5q-9 9-21 9t-21-9L460-460q-5-5-7-10.5t-2-11.5v-171q0-13 8.5-21.5T481-683q13 0 21.5 8.5T511-653v159Z"/></svg>';y({update:ru});S("de","components/bk-code-diff",{diffAdded:"hinzugef\xFCgt",diffCounts:{by:"added",one:"{added} Zeile hinzugef\xFCgt, {removed} entfernt",other:"{added} Zeilen hinzugef\xFCgt, {removed} entfernt"},diffDeleted:"gel\xF6scht",diffNew:"neu",diffNoChanges:"Keine Zeilen ge\xE4ndert",diffRemoved:"entfernt",diffRenamed:"umbenannt",diffRetry:"Erneut versuchen",loading:"L\xE4dt\u2026"});var Zo=class extends w{static properties={files:{attribute:!1},collapsed:{type:Boolean,reflect:!0},chosen:{state:!0}};slots=new A(this);i18n=new C(this);constructor(){super(),this.files=[],this.collapsed=!1,this.chosen=new Map}static styles=[x,I,de,m`
    :host { display: grid; gap: var(--bk-space-1-5); min-width: 0; }
    .file {
      min-width: 0; overflow: hidden;
      background: var(--bk-code-diff-bg, var(--bk-layer-sunken-bg));
      border: var(--bk-border-width) solid var(--bk-code-diff-border, var(--bk-line));
      border-radius: var(--bk-code-diff-radius, var(--bk-radius-md));
    }
    .heading {
      display: flex; align-items: center; gap: var(--bk-space-2); inline-size: 100%; min-width: 0; margin: 0;
      padding: var(--bk-space-1-5) var(--bk-space-3); border: 0; background: none; text-align: start; cursor: pointer;
      font-family: var(--bk-font-mono); font-size: var(--bk-text-xs); line-height: var(--bk-line-height-body); color: var(--bk-text-muted);
      --_bk-interactive-focus-offset: var(--bk-focus-offset-inset);
    }
    .file.open .heading { border-block-end: var(--bk-border-width) solid var(--bk-code-diff-border, var(--bk-line)); }
    .chevron { flex: none; --bk-icon-size: var(--bk-icon-xs); transition: rotate var(--bk-duration) var(--bk-ease); }
    .file:not(.open) .chevron { rotate: -90deg; }
    :host(:dir(rtl)) .file:not(.open) .chevron { rotate: 90deg; }
    /* The path is cut at its start: the file name at its end stays. */
    .path { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; direction: rtl; text-align: end; }
    :host(:dir(rtl)) .path { direction: ltr; }
    .kind { flex: none; color: var(--bk-text-muted); }
    .add-n { flex: none; color: var(--bk-code-diff-add-fg, var(--bk-success-text)); }
    .del-n { flex: none; color: var(--bk-code-diff-del-fg, var(--bk-danger-text)); }
    .lines {
      max-block-size: var(--bk-code-diff-max-height, var(--bk-popup-height-md)); overflow: auto; padding-block: var(--bk-space-1-5);
      font-family: var(--bk-font-mono); font-size: var(--bk-code-diff-font-size, var(--bk-text-sm)); line-height: var(--bk-line-height-body);
    }
    .line { display: grid; grid-template-columns: var(--bk-space-6) minmax(0, 1fr); padding-inline-end: var(--bk-code-diff-line-padding-end, var(--bk-space-3)); white-space: pre-wrap; overflow-wrap: anywhere; color: var(--bk-text-muted); }
    .sign { text-align: center; user-select: none; color: var(--bk-text-faint); }
    .line.add { background: var(--bk-code-diff-add-bg, var(--bk-success-soft)); color: var(--bk-text); }
    .line.add .sign { color: var(--bk-code-diff-add-fg, var(--bk-success-text)); }
    .line.del { background: var(--bk-code-diff-del-bg, var(--bk-danger-soft)); color: var(--bk-text); }
    .line.del .sign { color: var(--bk-code-diff-del-fg, var(--bk-danger-text)); }
    .gap { margin-block: var(--bk-space-1); border-block-start: var(--bk-border-width) dashed var(--bk-code-diff-border, var(--bk-line)); }
    .note { margin-block-start: var(--bk-space-1-5); padding: var(--bk-space-1-5) var(--bk-space-3) 0; border-block-start: var(--bk-border-width) solid var(--bk-code-diff-border, var(--bk-line)); font-family: var(--bk-font); font-size: var(--bk-text-xs); color: var(--bk-text-muted); }
    .failed { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--bk-space-2); padding: var(--bk-space-1-5) var(--bk-space-3); font-family: var(--bk-font); color: var(--bk-danger-text); }
    ::slotted(*) { padding-inline: var(--bk-space-3); font-family: var(--bk-font); }
    .empty { padding: var(--bk-space-1-5) var(--bk-space-3); color: var(--bk-text-faint); font-size: var(--bk-text-xs); }
    @media (forced-colors: active) {
      .line.add, .line.del { forced-color-adjust: none; background: Canvas; color: CanvasText; }
      .line.add .sign, .line.del .sign { color: Highlight; }
    }
  `];willUpdate(e){e.has("collapsed")&&this.hasUpdated&&(this.chosen=new Map)}isOpen(e){let t=this.files?.[e];return t?this.chosen.get(t.path)??!(this.collapsed||this.isPending(t,e)):!1}isPending(e,t){return!e.lines&&!this.slots.has(`file-${t}`)}toggle(e){let t=this.files[e],a=!this.isOpen(e);this.chosen=new Map(this.chosen).set(t.path,a),Y(this,a),a&&this.load(e)}load(e){let t=this.files[e];this.isPending(t,e)&&M(this,"loadfile",{file:t,index:e})}counts(e){return{added:e.added??e.lines?.filter(t=>t.type==="add").length,removed:e.removed??e.lines?.filter(t=>t.type==="del").length}}render(){let e=this.i18n.t.bind(this.i18n);return(this.files??[]).map((t,a)=>{let{added:i,removed:o}=this.counts(t),s=this.isOpen(a),l=`lines-${a}`;return n`<div class="file ${s?"open":""}" part="file">
        <button class="heading interactive" part="heading" type="button" aria-expanded=${String(s)} aria-controls=${l} @click=${()=>this.toggle(a)}>
          <bk-icon class="chevron" name="chevron-down"></bk-icon>
          <span class="path" title=${t.path}><bdi>${t.path}</bdi></span>
          ${t.kind&&t.kind!=="update"?n`<span class="kind">${e(t.kind==="add"?"diffNew":t.kind==="delete"?"diffDeleted":"diffRenamed")}</span>`:c}
          ${i===void 0&&o===void 0?c:n`<span class="sr-only">${e("diffCounts",{added:i??0,removed:o??0})}</span>`}
          ${i?n`<span class="add-n" aria-hidden="true">+${i}</span>`:c}
          ${o?n`<span class="del-n" aria-hidden="true">−${o}</span>`:c}
        </button>
        <div class="lines" part="lines" id=${l} ?hidden=${!s} aria-busy=${s&&!t.error&&this.isPending(t,a)?"true":c}>
          <slot name=${`file-${a}`}></slot>${this.slots.has(`file-${a}`)?c:t.lines?t.lines.length?t.lines.map(d=>d.type==="gap"?n`<div class="gap" aria-hidden="true"></div>`:n`<div class="line ${d.type}"><span class="sign" aria-hidden="true">${d.type==="add"?"+":d.type==="del"?"\u2212":""}</span><span>${d.type==="ctx"?c:n`<span class="sr-only">${e(d.type==="add"?"diffAdded":"diffRemoved")}: </span>`}${d.text||" "}</span></div>`):n`<div class="empty">${e("diffNoChanges")}</div>`:this.renderPending(t,a)}
          ${t.note?n`<div class="note" part="note">${t.note}</div>`:c}
        </div>
      </div>`})}renderPending(e,t){let a=this.i18n.t.bind(this.i18n);return e.error?n`<div class="failed"><span role="alert">${e.error}</span><bk-button size="sm" @click=${()=>this.load(t)}>${a("diffRetry")}</bk-button></div>`:n`<div class="empty"><bk-spinner size="sm"></bk-spinner> ${a("loading")}</div>`}};g("bk-code-diff",Zo);S("de","components/bk-code",{codeLineRange:"{from} bis {to}",codeMarkedLines:"Markierte Zeilen: {lines}",copied:"Kopiert",copy:"Kopieren",copyFailed:"Kopieren nicht m\xF6glich."});function iu(r){let e=r.replace(/\r\n?/g,`
`).replace(/^\s*\n/,"").replace(/\s+$/,"").split(`
`),t=e.filter(i=>i.trim()).map(i=>/^[ \t]*/.exec(i)[0].length),a=t.length?Math.min(...t):0;return e.map(i=>i.slice(a)).join(`
`)}function ou(r){let e=[[]];for(let t of r)t.text.split(`
`).forEach((a,i)=>{i&&e.push([]),a&&e[e.length-1].push({cls:t.cls,text:a})});return e}function su(r){let e=new DOMParser().parseFromString(`<body><div>${r}</div>`,"text/html"),t=[],a=(o,s)=>{for(let l of o.childNodes)if(l.nodeType===Node.TEXT_NODE)t.push({cls:s,text:l.nodeValue??""});else if(l.nodeType===Node.ELEMENT_NODE){let d=l,h=d.localName==="span"?(d.getAttribute("class")??"").split(/\s+/).filter(p=>/^[\w-]+$/.test(p)):[];a(d,h.length?[...s,h.join(" ")]:s)}},i=e.body.firstElementChild;return i&&a(i,[]),t}var Kr=["black","red","green","yellow","blue","magenta","cyan","white"];function nu(r){let e=[],t="",a="",i=!1,o=!1,s=!1,l=!1,d=/\x1b\[([\d;?]*)([A-Za-z])|\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)|\x1b[@-Z\\-_]/g,h=0,p=u=>{if(!u)return;let f=[t&&`ansi-fg-${t}`,a&&`ansi-bg-${a}`,i&&"ansi-bold",o&&"ansi-dim",s&&"ansi-italic",l&&"ansi-underline"].filter(Boolean).join(" ");e.push({cls:f?[f]:[],text:u})};for(let u of r.matchAll(d)){if(p(r.slice(h,u.index)),h=u.index+u[0].length,u[2]!=="m")continue;let f=(u[1]||"0").split(";").map($=>Number($||0));for(let $=0;$<f.length;$++){let _=f[$];_===0?(t=a="",i=o=s=l=!1):_===1?i=!0:_===2?o=!0:_===3?s=!0:_===4?l=!0:_===22?i=o=!1:_===23?s=!1:_===24?l=!1:_>=30&&_<=37?t=Kr[_-30]:_>=90&&_<=97?t=Kr[_-90]:_===39?t="":_>=40&&_<=47?a=Kr[_-40]:_>=100&&_<=107?a=Kr[_-100]:_===49?a="":(_===38||_===48)&&($+=f[$+1]===5?2:f[$+1]===2?4:0)}}return p(r.slice(h)),e}function lu(r){let e=new Set;for(let t of(r??"").split(/[\s,]+/)){let a=/^(\d+)(?:[-–](\d+))?$/.exec(t);if(!a)continue;let i=Number(a[1]),o=Number(a[2]??a[1]);for(let s=Math.min(i,o);s<=Math.max(i,o)&&e.size<1e5;s++)e.add(s)}return e}function du(r){let e=[];for(let t of[...r].sort((a,i)=>a-i)){let a=e[e.length-1];a&&t===a[1]+1?a[1]=t:e.push([t,t])}return e}var Vo=class extends w{static properties={variant:{reflect:!0,useDefault:!0},wrap:{type:Boolean,reflect:!0},language:{},heading:{},level:{type:Number},tone:{reflect:!0,useDefault:!0},copyable:{type:Boolean,reflect:!0},live:{type:Boolean,reflect:!0},verbatim:{type:Boolean,reflect:!0},lineNumbers:{type:Boolean,attribute:"line-numbers",reflect:!0},startLine:{type:Number,attribute:"start-line"},highlight:{},ansi:{type:Boolean,reflect:!0},copyLabel:{attribute:"copy-label"},copiedLabel:{attribute:"copied-label"},failedLabel:{attribute:"failed-label"},html:{attribute:!1},text:{state:!0}};marked;lines;marks=new Set;i18n=new C(this);clip=new Ge(this,void 0,(e,t)=>M(this,"copyfailed",{error:e,text:t},!0));slots=new A(this);observer=q(()=>this.readText());constructor(){super(),this.variant="block",this.wrap=!1,this.language="",this.heading="",this.tone="neutral",this.copyable=!1,this.live=!1,this.verbatim=!1,this.lineNumbers=!1,this.startLine=1,this.ansi=!1,this.text=""}connectedCallback(){super.connectedCallback(),this.observer.observe(this,{childList:!0,characterData:!0,subtree:!0}),this.readText()}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}get code(){return this.text}rawText(){let e="";for(let t of this.childNodes)(t.nodeType===Node.TEXT_NODE||t instanceof Element&&!t.slot)&&(e+=t.textContent??"");return e}readText(){if(this.html!==void 0)return;let e=this.verbatim?this.rawText():iu(this.rawText());this.marked=this.ansi?nu(e):void 0;let t=this.marked?this.marked.map(a=>a.text).join(""):e;t!==this.text?this.text=t:this.requestUpdate()}atEnd=!0;willUpdate(e){if(e.has("html")&&(this.marked=this.html===void 0?void 0:su(this.html),this.marked?this.text=this.marked.map(a=>a.text).join(""):this.isConnected&&this.readText()),(e.has("verbatim")||e.has("ansi"))&&this.isConnected&&this.html===void 0&&this.readText(),e.has("highlight")&&(this.marks=lu(this.highlight)),this.lines=this.lineNumbers||this.marks.size||this.ansi?ou(this.marked??[{cls:[],text:this.text}]):void 0,!this.live||!e.has("text"))return;let t=this.renderRoot?.querySelector("pre");t&&(this.atEnd=t.scrollHeight-t.scrollTop-t.clientHeight<2)}updated(e){if(!this.live||!(e.has("text")||e.has("live"))||!this.atEnd)return;let t=this.renderRoot.querySelector("pre");t&&(t.scrollTop=t.scrollHeight)}async copy(){await this.clip.copy(this.text)}static styles=[x,I,m`
    :host {
      display: block; min-width: 0;
      --_bk-code-bg: var(--bk-code-bg, var(--bk-layer-sunken-bg));
      --_bk-code-fg: var(--bk-code-fg, var(--bk-text));
      --_bk-code-border: var(--bk-code-border, var(--bk-line));
      --_bk-code-muted: var(--bk-code-muted, var(--bk-text-muted));
      --_bk-code-pad-b: var(--bk-code-padding-block, var(--bk-space-3));
      --_bk-code-pad-i: var(--bk-code-padding-inline, var(--bk-space-4));
      --_bk-code-mark: var(--bk-code-highlight-bg, var(--bk-selected));
    }
    :host([variant="terminal"]) {
      --_bk-code-bg: var(--bk-code-terminal-bg, var(--bk-media-backdrop));
      --_bk-code-fg: var(--bk-code-terminal-fg, var(--bk-on-media));
      --_bk-code-border: var(--bk-code-terminal-border, var(--bk-media-line));
      --_bk-code-muted: var(--bk-code-terminal-muted, var(--bk-on-media-muted));
      --_bk-code-mark: var(--bk-code-highlight-bg, color-mix(in oklch, var(--bk-on-media) 15%, transparent));
      /* The copy button sits on the dark backdrop in both themes. */
      --bk-button-neutral-text: var(--_bk-code-fg);
      color-scheme: dark;
    }
    :host([variant="plain"]) {
      --_bk-code-bg: transparent; --_bk-code-border: transparent;
      --_bk-code-pad-i: var(--bk-code-padding-inline, 0px); --_bk-code-pad-b: var(--bk-code-padding-block, 0px);
    }
    :host([tone="danger"]) {
      --_bk-code-fg: var(--bk-code-danger-fg, var(--bk-danger-text));
      --_bk-code-border: var(--bk-code-danger-border, var(--bk-danger-solid));
    }
    :host([variant="plain"][tone="danger"]) { --_bk-code-border: transparent; }
    .base {
      position: relative; display: flex; flex-direction: column; min-width: 0;
      background: var(--_bk-code-bg); color: var(--_bk-code-fg);
      border: var(--bk-border-width) solid var(--_bk-code-border);
      border-radius: var(--bk-code-radius, var(--bk-radius-md));
      font-family: var(--bk-font-mono); font-size: var(--bk-code-font-size, var(--bk-text-sm));
    }
    /* Highlighted code (html): the class names of highlight.js, in the text colours of the tones. */
    .hljs-keyword, .hljs-selector-tag, .hljs-literal, .hljs-type { color: var(--bk-code-token-keyword, var(--bk-accent-text)); }
    .hljs-string, .hljs-regexp, .hljs-addition { color: var(--bk-code-token-string, var(--bk-success-text)); }
    .hljs-number, .hljs-symbol, .hljs-bullet, .hljs-attr, .hljs-attribute, .hljs-property { color: var(--bk-code-token-number, var(--bk-warning-text)); }
    .hljs-title, .hljs-section, .hljs-built_in, .hljs-variable, .hljs-template-variable { color: var(--bk-code-token-title, var(--bk-info-text)); }
    .hljs-name, .hljs-selector-id, .hljs-selector-class, .hljs-deletion { color: var(--bk-code-token-name, var(--bk-danger-text)); }
    .hljs-comment, .hljs-quote, .hljs-meta, .hljs-doctag { color: var(--bk-code-token-comment, var(--_bk-code-muted)); }
    .hljs-emphasis { font-style: italic; }
    .hljs-strong { font-weight: var(--bk-weight-semibold); }
    /* ANSI: the colours of a terminal in the text colours of the tones, so they keep their contrast. */
    .ansi-fg-black { color: var(--bk-code-ansi-black, var(--_bk-code-muted)); }
    .ansi-fg-red { color: var(--bk-code-ansi-red, var(--bk-danger-text)); }
    .ansi-fg-green { color: var(--bk-code-ansi-green, var(--bk-success-text)); }
    .ansi-fg-yellow { color: var(--bk-code-ansi-yellow, var(--bk-warning-text)); }
    .ansi-fg-blue { color: var(--bk-code-ansi-blue, var(--bk-info-text)); }
    .ansi-fg-magenta { color: var(--bk-code-ansi-magenta, var(--bk-accent-2-text)); }
    .ansi-fg-cyan { color: var(--bk-code-ansi-cyan, var(--bk-accent-text)); }
    .ansi-fg-white { color: var(--bk-code-ansi-white, var(--_bk-code-fg)); }
    [class*="ansi-bg-"] { background: color-mix(in oklch, var(--_bk-code-ansi-bg) var(--bk-code-ansi-bg-mix, 25%), transparent); }
    .ansi-bg-black { --_bk-code-ansi-bg: var(--bk-code-ansi-black, var(--_bk-code-muted)); }
    .ansi-bg-red { --_bk-code-ansi-bg: var(--bk-code-ansi-red, var(--bk-danger-text)); }
    .ansi-bg-green { --_bk-code-ansi-bg: var(--bk-code-ansi-green, var(--bk-success-text)); }
    .ansi-bg-yellow { --_bk-code-ansi-bg: var(--bk-code-ansi-yellow, var(--bk-warning-text)); }
    .ansi-bg-blue { --_bk-code-ansi-bg: var(--bk-code-ansi-blue, var(--bk-info-text)); }
    .ansi-bg-magenta { --_bk-code-ansi-bg: var(--bk-code-ansi-magenta, var(--bk-accent-2-text)); }
    .ansi-bg-cyan { --_bk-code-ansi-bg: var(--bk-code-ansi-cyan, var(--bk-accent-text)); }
    .ansi-bg-white { --_bk-code-ansi-bg: var(--bk-code-ansi-white, var(--_bk-code-fg)); }
    .ansi-bold { font-weight: var(--bk-weight-semibold); }
    .ansi-dim { color: var(--_bk-code-muted); }
    .ansi-italic { font-style: italic; }
    .ansi-underline { text-decoration: underline; }
    .header {
      display: flex; align-items: center; gap: var(--bk-space-2); min-width: 0;
      padding: var(--_bk-code-pad-b) var(--_bk-code-pad-i) 0;
    }
    /* With a button the row is as high as the button, which sits near the corner. */
    .header.buttons {
      padding: var(--bk-space-1) var(--bk-space-1) 0 var(--_bk-code-pad-i);
      min-block-size: calc(var(--bk-control-sm) + var(--bk-space-1));
    }
    /* A file header: a row of its own, parted from the code by a line. */
    .header.file { padding-block-end: var(--bk-space-1); border-block-end: var(--bk-border-width) solid var(--bk-code-header-border, var(--_bk-code-border)); }
    .header.file:not(.buttons) { padding-block: var(--bk-space-2); }
    .language { flex: 1; min-width: 0; color: var(--_bk-code-muted); font-size: var(--bk-text-xs); }
    .header.file .language { flex: none; }
    .heading {
      flex: 1; min-width: 0; margin: 0; overflow-wrap: anywhere;
      font: inherit; font-size: var(--bk-text-xs); font-weight: var(--bk-weight-medium); color: var(--bk-code-heading-fg, var(--_bk-code-fg));
    }
    .actions { display: flex; align-items: center; gap: var(--bk-space-0); flex: none; }
    pre {
      margin: 0; padding: var(--_bk-code-pad-b) var(--_bk-code-pad-i); overflow: auto; max-block-size: var(--bk-code-max-height, none);
      font: inherit; line-height: var(--bk-code-line-height, var(--bk-line-height-body)); tab-size: 2; white-space: pre;
      border-radius: inherit;
    }
    .header:not([hidden]) + pre { padding-block-start: var(--bk-space-1); }
    .header.file:not([hidden]) + pre { padding-block-start: var(--_bk-code-pad-b); }
    :host([wrap]) pre { white-space: pre-wrap; overflow-wrap: anywhere; }
    pre:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }
    /* Without a header the copy button floats in the top end corner; the text keeps clear of it. */
    .float { position: absolute; inset-block-start: max(var(--bk-space-1), calc(var(--_bk-code-pad-b) + round(calc((var(--bk-code-line-height, var(--bk-line-height-body)) - var(--bk-control-sm)) / 2), 1px))); inset-inline-end: var(--bk-space-1); }
    .float ~ pre { --_bk-code-float: calc(var(--bk-control-sm) + var(--bk-space-2)); min-block-size: calc(var(--bk-control-sm) + 2 * var(--bk-space-1)); }
    /* A block that scrolls ends before the button, so a long line scrolls beside it and not under it. A block that wraps keeps the
       space as padding: the text breaks before the button. */
    :host(:not([wrap])) .float ~ pre { margin-inline-end: var(--_bk-code-float); }
    :host([wrap]) .float ~ pre { padding-inline-end: var(--_bk-code-float); }
    code { font: inherit; }
    /* Lines: each line is a block as wide as the longest line, so a mark reaches the end of a line that scrolls. The
       pre gives its inline padding to the lines, so a mark fills the block from edge to edge. */
    pre.lines { padding-inline: 0; }
    code.lines { display: grid; min-inline-size: 100%; inline-size: max-content; counter-reset: bk-code-line var(--_bk-code-first); }
    :host([wrap]) code.lines { inline-size: auto; }
    .line { display: block; min-block-size: 1lh; padding-inline: var(--_bk-code-pad-i); }
    :host([wrap]) .float ~ pre .line { padding-inline-end: var(--_bk-code-float); }
    .line.mark { background: var(--_bk-code-mark); }
    /* The numbers are generated content: no part of a selection, of the copied text or of what screen readers read. */
    code.numbered .line { counter-increment: bk-code-line; padding-inline-start: calc(var(--_bk-code-pad-i) + var(--_bk-code-digits) * 1ch + var(--bk-code-line-number-gap, var(--bk-space-3))); text-indent: 0; position: relative; }
    code.numbered .line::before {
      content: counter(bk-code-line) / ""; position: absolute; inset-inline-start: var(--_bk-code-pad-i); inline-size: calc(var(--_bk-code-digits) * 1ch);
      text-align: end; color: var(--bk-code-line-number-fg, var(--_bk-code-muted)); user-select: none; font-variant-numeric: tabular-nums;
    }
    @media (forced-colors: active) {
      .base { border-color: CanvasText; }
      .line.mark { background: Mark; color: MarkText; forced-color-adjust: none; }
    }
  `];renderCopy(e){let t=this.clip.failed,a=t?this.failedLabel||this.i18n.t("copyFailed"):this.clip.copied?this.copiedLabel||this.i18n.t("copied"):this.copyLabel||this.i18n.t("copy");return n`<bk-button variant="ghost" tone=${t?"danger":"neutral"} class=${e} part="copy" size="sm" icon=${t?"error":this.clip.copied?"check":"copy"} label=${a}
      @click=${()=>this.copy()}></bk-button>`}renderSegment(e){return e.cls.reduceRight((t,a)=>n`<span class=${a}>${t}</span>`,e.text)}renderHeading(){let e=n`<bdi>${this.heading}</bdi>`;return this.level?n`<div class="heading" part="heading" role="heading" aria-level=${this.level} title=${this.heading}>${e}</div>`:n`<span class="heading" part="heading" title=${this.heading}>${e}</span>`}marksText(){if(!this.marks.size)return"";let e=du(this.marks).map(([t,a])=>t===a?String(t):this.i18n.t("codeLineRange",{from:t,to:a}));return this.i18n.t("codeMarkedLines",{lines:new Intl.ListFormat(this.i18n.locale,{type:"unit"}).format(e)})}render(){let e=this.language,t=this.slots.has("actions"),a=!!e||!!this.heading||t,i=this.copyable||t,o=this.startLine||1,s=this.lines,l=s?o+s.length-1:0,d=this.marksText(),h=s?s.map((p,u)=>n`<span class="line ${this.marks.has(o+u)?"mark":""}" part="line">${p.map(f=>this.renderSegment(f))}</span>`):this.marked?this.marked.map(p=>this.renderSegment(p)):this.text;return n`<div class="base" part="base">
      <div class="header ${i?"buttons":""} ${this.heading?"file":""}" part="header" ?hidden=${!a}>
        ${this.heading?this.renderHeading():c}
        ${e||!this.heading?n`<span class="language" part="language">${e}</span>`:c}
        <span class="actions" ?hidden=${!t}><slot name="actions"></slot></span>
        ${this.copyable&&a?this.renderCopy(""):c}
      </div>
      ${this.copyable&&!a?this.renderCopy("float"):c}
      <pre part="pre" class=${s?"lines":""} translate="no" tabindex=${this.wrap&&!this.live?c:"0"}
        aria-describedby=${d?"marks":c}><code class="${s?"lines":""} ${s&&this.lineNumbers?"numbered":""}"
        style=${G(s?{"--_bk-code-first":String(o-1),"--_bk-code-digits":String(String(Math.max(l,1)).length)}:{})}>${h}</code></pre>
      <slot hidden></slot>
      <span class="sr-only" id="marks">${d}</span>
      <span class="sr-only" aria-live="polite">${this.clip.failed?this.failedLabel||this.i18n.t("copyFailed"):this.clip.copied?this.copiedLabel||this.i18n.t("copied"):""}</span>
    </div>`}};g("bk-code",Vo);function*Qo(r){for(let e of r.children)yield*xd(e)}function*xd(r){if(yield r,!$d(r))if(r instanceof HTMLSlotElement)for(let e of r.assignedElements({flatten:!0}))yield*xd(e);else r.shadowRoot?yield*Qo(r.shadowRoot):yield*Qo(r)}function $d(r){return r instanceof HTMLInputElement?r.type!=="hidden":r instanceof HTMLSelectElement||r instanceof HTMLTextAreaElement?!0:r.constructor.formAssociated===!0&&"validity"in r}function Ia(r){return r.hasAttribute("autofocus")||r.autofocus===!0}function yd(r){return r instanceof HTMLElement&&!r.matches(":disabled")&&!r.closest("[inert]")&&r.checkVisibility()}function _d(r){let e=null;for(let t of Qo(r)){if(Ia(t)&&yd(t))return t;!e&&$d(t)&&yd(t)&&(e=t)}return e}var Sd=!1,cu=()=>typeof window<"u"&&"CommandEvent"in window,Td=new WeakMap;function Zr(){Sd||typeof document>"u"||(Sd=!0,document.addEventListener("click",r=>{if(r.defaultPrevented)return;let e=r.composedPath().find(o=>o instanceof HTMLElement&&!!o.getAttribute("commandfor"));if(!e||e.disabled)return;let t=e.getRootNode().getElementById?.(e.getAttribute("commandfor")??""),a=e.getAttribute("command");if(!t||!a||cu()&&(a.startsWith("--")||!t.localName.includes("-")))return;let i=new Event("command",{cancelable:!0});Object.defineProperties(i,{command:{value:a},source:{value:e}}),Td.set(e,performance.now()),t.dispatchEvent(i)}))}function Vr(r){let{command:e,source:t}=r,a=t instanceof HTMLElement?t:null,i=a&&r.isTrusted?Td.get(a):void 0;return i!==void 0&&performance.now()-i<100?{command:"",source:a}:{command:String(e??""),source:a}}var Qr=class{dialog;pressed=!1;constructor(e){this.dialog=e}outside(e){let t=this.dialog();if(!t||e.target!==t)return!1;let a=t.getBoundingClientRect();return!(e.clientX>=a.left&&e.clientX<=a.right&&e.clientY>=a.top&&e.clientY<=a.bottom)}press(e){this.pressed=this.outside(e)}isBackdropClick(e){let t=this.pressed;return this.pressed=!1,t&&this.outside(e)}};var Go="data-bk-scroll-locked",Gr=new Set;function Cd(r){let e=!Gr.size;if(Gr.add(r),!e)return;let t=document.documentElement,a=window.innerWidth-t.clientWidth>0;t.setAttribute(Go,a?"gutter":"")}function Jo(r){if(!Gr.delete(r)||Gr.size)return;let t=document.documentElement;if(!t.hasAttribute(Go))return;let{scrollX:a,scrollY:i}=window;t.removeAttribute(Go),t.getBoundingClientRect(),(window.scrollX!==a||window.scrollY!==i)&&window.scrollTo({left:a,top:i,behavior:"instant"})}var Jr=":root, [data-theme], [data-bk-scope], :is(:state(bk-scope)) {";function Ad(){let r=kt.indexOf(Jr);if(r<0)return"";let e=0;for(let t=r+Jr.length-1;t<kt.length;t++)if(kt[t]==="{")e++;else if(kt[t]==="}"&&--e===0)return kt.slice(r,t+1);return""}var z1=O(Ad().replace(Jr,":host {"));function hu(){let r=Ad(),t=[...r.slice(Jr.length,r.lastIndexOf("}")).replace(/\/\*[\s\S]*?\*\//g,"").matchAll(/([\w-]+)\s*:([^;]*);/g)].map(i=>[i[1],i[2]]),a=new Set(["--bk-level"]);for(let i=!0;i;){i=!1;for(let[o,s]of t){if(a.has(o))continue;[...s.matchAll(/var\((--[\w-]+)/g)].map(d=>d[1]).some(d=>a.has(d))&&(a.add(o),i=!0)}}return t.filter(([i])=>a.has(i)).map(([i,o])=>`${i}:${o};`).join(`
`)}function zd(r){return O(`${r} {
${hu()}
}`)}var bu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M349-250h262q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5H349q-12.75 0-21.37 8.68-8.63 8.67-8.63 21.5 0 12.82 8.63 21.32 8.62 8.5 21.37 8.5Zm0-170h262q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5H349q-12.75 0-21.37 8.68-8.63 8.67-8.63 21.5 0 12.82 8.63 21.32 8.62 8.5 21.37 8.5ZM220-80q-24 0-42-18t-18-42v-680q0-24 18-42t42-18h336q12.44 0 23.72 5T599-862l183 183q8 8 13 19.28 5 11.28 5 23.72v496q0 24-18 42t-42 18H220Zm331-584v-156H220v680h520v-494H581q-12.75 0-21.37-8.63Q551-651.25 551-664ZM220-820v186-186 680-680Z"/></svg>';y({description:bu});var pu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M349.91-160q-28.91 0-49.41-20.59-20.5-20.59-20.5-49.5t20.59-49.41q20.59-20.5 49.5-20.5t49.41 20.59q20.5 20.59 20.5 49.5t-20.59 49.41q-20.59 20.5-49.5 20.5Zm260 0q-28.91 0-49.41-20.59-20.5-20.59-20.5-49.5t20.59-49.41q20.59-20.5 49.5-20.5t49.41 20.59q20.5 20.59 20.5 49.5t-20.59 49.41q-20.59 20.5-49.5 20.5Zm-260-250q-28.91 0-49.41-20.59-20.5-20.59-20.5-49.5t20.59-49.41q20.59-20.5 49.5-20.5t49.41 20.59q20.5 20.59 20.5 49.5t-20.59 49.41q-20.59 20.5-49.5 20.5Zm260 0q-28.91 0-49.41-20.59-20.5-20.59-20.5-49.5t20.59-49.41q20.59-20.5 49.5-20.5t49.41 20.59q20.5 20.59 20.5 49.5t-20.59 49.41q-20.59 20.5-49.5 20.5Zm-260-250q-28.91 0-49.41-20.59-20.5-20.59-20.5-49.5t20.59-49.41q20.59-20.5 49.5-20.5t49.41 20.59q20.5 20.59 20.5 49.5t-20.59 49.41q-20.59 20.5-49.5 20.5Zm260 0q-28.91 0-49.41-20.59-20.5-20.59-20.5-49.5t20.59-49.41q20.59-20.5 49.5-20.5t49.41 20.59q20.5 20.59 20.5 49.5t-20.59 49.41q-20.59 20.5-49.5 20.5Z"/></svg>';y({"drag-indicator":pu});S("de","components/bk-dialog",{cancel:"Abbrechen",close:"Schlie\xDFen",dialog:"Dialog",moveWindow:"Fenster verschieben",resizeWindow:"Fenstergr\xF6\xDFe \xE4ndern"});Zr();var xt=class r extends w{static properties={open:{type:Boolean,reflect:!0},heading:{},level:{type:Number},description:{},bare:{type:Boolean,reflect:!0},size:{reflect:!0,useDefault:!0},dismissible:{type:Boolean},closedby:{},alert:{type:Boolean,reflect:!0},closeLabel:{attribute:"close-label"},floating:{type:Boolean,reflect:!0},resizable:{type:Boolean,reflect:!0},persistKey:{attribute:"persist-key"},moveLabel:{attribute:"move-label"},resizeLabel:{attribute:"resize-label"},sheet:{reflect:!0,useDefault:!0},placing:{state:!0}};returnValue="";constructor(){super(),this.open=!1,this.heading="",this.level=2,this.bare=!1,this.description="",this.size="md",this.dismissible=!0,this.closedby="any",this.alert=!1,this.closeLabel="",this.floating=!1,this.resizable=!1,this.placing=null,this.sheet="auto",this.addEventListener("command",e=>this.onCommand(e)),this.addEventListener("submit",e=>this.onSubmit(e)),this.addEventListener("click",e=>{if(e.defaultPrevented||!this.ownsEvent(e))return;let t=e.composedPath().find(i=>i instanceof Element&&i.hasAttribute?.("data-close"));if(!t)return;let a=t.getAttribute("value")??"";a==="cancel"&&!Z(this,"cancel",!0)||this.close(a)})}static get observedAttributes(){return[...super.observedAttributes,"role"]}attributeChangedCallback(e,t,a){if(e==="role"){(a==="alert"||a==="alertdialog")&&(this.alert=!0,this.removeAttribute("role"));return}if(e==="dismissible"){this.dismissible=a!=="false"&&a!==null;return}super.attributeChangedCallback(e,t,a)}static styles=[x,zr,zd("dialog, .header, .body, .footer"),m`
    :host { display: contents; }
    /*
     * A modal dialog starts again above the base: the backdrop separates it from the page, so the dialog derives the
     * tokens of level 0 (levelScope) and has the colour of a raised surface. Its content is one level up, on the colour
     * of the dialog. A floating dialog stays on the page level; its content steps up 2 levels (the overlay layer).
     */
    .header, .body, .footer {
      --bk-level: var(--bk-dialog-content-level, var(--_bk-dialog-level));
      --bk-ground: var(--bk-dialog-bg, var(--bk-bg));
    }
    dialog {
      --bk-level: 0;
      --_bk-dialog-level: 1;
      --_bk-dialog-w: var(--bk-dialog-width, var(--bk-dialog-width-md));
      --_bk-dialog-pad: var(--bk-dialog-padding, var(--bk-space-6));
      --_bk-dialog-gap: var(--bk-dialog-gap, var(--bk-space-4));
      --_bk-dialog-clear: min(calc(var(--_bk-dialog-gap) / 2), var(--bk-space-2));
      width: min(var(--_bk-dialog-w), var(--bk-dialog-max-width, calc(100% - 2 * var(--bk-space-4))));
      max-width: none; /* the width above is capped already; the UA cap of a modal dialog (100% - 2em - 6px) would cut it */
      max-height: var(--bk-dialog-max-height, calc(100dvh - 2 * var(--bk-space-8)));
      padding: 0; margin: var(--bk-dialog-margin, auto); display: none; flex-direction: column; overflow: hidden;
      height: var(--bk-dialog-height, fit-content);
      background: var(--bk-dialog-bg, var(--bk-layer-modal-bg)); color: var(--bk-dialog-fg, var(--bk-text));
      --bk-ground: var(--bk-dialog-bg, var(--bk-layer-modal-bg)); --bk-ground-tint: transparent;
      border: var(--bk-dialog-border, var(--bk-border-width) solid var(--bk-layer-modal-border)); border-radius: var(--bk-dialog-radius, var(--bk-radius-xl));
      box-shadow: var(--bk-dialog-shadow, var(--bk-layer-modal-shadow)); font-family: var(--bk-font);
      opacity: 0; translate: 0 var(--bk-space-2); scale: 0.98;
      transition: opacity var(--bk-duration) var(--bk-ease), translate var(--bk-duration) var(--bk-ease), scale var(--bk-duration) var(--bk-ease),
        overlay var(--bk-duration) allow-discrete, display var(--bk-duration) allow-discrete;
    }
    :host([size="sm"]) dialog { --_bk-dialog-w: var(--bk-dialog-width, var(--bk-dialog-width-sm)); }
    :host([size="lg"]) dialog { --_bk-dialog-w: var(--bk-dialog-width, var(--bk-dialog-width-lg)); }
    /* Full: a margin all round, never less than the safe area of the device. */
    :host([size="full"]) dialog {
      --_bk-dialog-full-x: max(var(--bk-space-6), var(--bk-safe-start), var(--bk-safe-end));
      --_bk-dialog-full-y: max(var(--bk-space-6), var(--bk-safe-top), var(--bk-safe-bottom));
      width: calc(100% - 2 * var(--_bk-dialog-full-x)); height: calc(100dvh - 2 * var(--_bk-dialog-full-y)); max-height: none;
    }
    dialog[open] { display: flex; opacity: 1; translate: 0 0; scale: 1; }
    dialog:focus { outline: none; } /* it only takes focus as a fallback target; no UA ring around the whole dialog */
    @starting-style { dialog[open] { opacity: 0; translate: 0 var(--bk-space-2); scale: 0.98; } }
    dialog::backdrop {
      background: var(--bk-dialog-backdrop, var(--bk-scrim)); backdrop-filter: var(--bk-dialog-backdrop-filter, none); opacity: 0;
      transition: opacity var(--bk-duration), overlay var(--bk-duration) allow-discrete, display var(--bk-duration) allow-discrete;
    }
    dialog[open]::backdrop { opacity: 1; }
    @starting-style { dialog[open]::backdrop { opacity: 0; } }

    /* The bottom sheet: the full width on the bottom edge, round corners at the top only. It rises from the bottom
       (with reduced motion every duration is 0). The body scrolls; the header and the footer stay. */
    dialog[data-sheet] {
      --_bk-dialog-sheet-r: var(--bk-dialog-sheet-radius, var(--bk-dialog-radius, var(--bk-radius-xl)));
      inset: 0 0 var(--bk-keyboard-inset, 0px); margin: auto 0 0; width: 100%; max-width: none;
      max-height: min(var(--bk-dialog-sheet-max-height, 90dvh), calc(100dvh - var(--bk-keyboard-inset, 0px) - var(--bk-safe-top) - var(--bk-space-4)));
      padding-inline: var(--bk-safe-start) var(--bk-safe-end); padding-block-end: var(--bk-safe-bottom);
      border-radius: var(--_bk-dialog-sheet-r) var(--_bk-dialog-sheet-r) 0 0; border-block-end-width: 0;
      opacity: 1; scale: 1; translate: 0 100%;
    }
    dialog[data-sheet][open] { translate: 0 0; }
    @starting-style { dialog[data-sheet][open] { opacity: 1; scale: 1; translate: 0 100%; } }
    dialog[data-sheet]:dir(rtl) { padding-inline: var(--bk-safe-end) var(--bk-safe-start); }

    /* floating: a window above the page. Not modal: no backdrop; the overlay layer, not the modal one. */
    :host([floating]) dialog {
      --bk-level: inherit;
      --_bk-dialog-level: calc(var(--bk-level) + 2);
      --_bk-dialog-float: var(--bk-dialog-floating-offset, var(--bk-space-4));
      position: fixed; inset: auto; margin: 0;
      inset-block-end: max(var(--_bk-dialog-float), var(--bk-safe-bottom)); inset-inline-end: max(var(--_bk-dialog-float), var(--bk-safe-end));
      min-width: min(var(--bk-dialog-floating-min-width, var(--bk-popup-width-sm)), 100%);
      max-height: var(--bk-dialog-max-height, calc(100dvh - 2 * var(--_bk-dialog-float)));
      background: var(--bk-dialog-bg, var(--bk-layer-overlay-bg)); --bk-ground: var(--bk-dialog-bg, var(--bk-layer-overlay-bg));
      border: var(--bk-dialog-border, var(--bk-border-width) solid var(--bk-layer-overlay-border));
      box-shadow: var(--bk-dialog-floating-shadow, var(--bk-layer-overlay-shadow));
    }
    /* A window does not slide or scale: its box stays where the pointer and the keys put it. */
    :host([floating]) dialog, :host([floating]) dialog[open] { translate: none; scale: none; z-index: var(--bk-z-dropdown); }
    @starting-style { :host([floating]) dialog[open] { translate: none; scale: none; } }
    :host([floating]) dialog[data-placed] { inset: auto; left: var(--_bk-dialog-fx); top: var(--_bk-dialog-fy); }
    :host([floating]) dialog[data-sized] { width: var(--_bk-dialog-fw); height: var(--_bk-dialog-fh); max-height: none; }
    :host([floating]) .header { cursor: grab; touch-action: none; user-select: none; }
    :host([floating]) .header.dragging { cursor: grabbing; }
    .move { margin-block-start: calc(-1 * var(--bk-space-1-5)); margin-inline-start: calc(-1 * var(--bk-space-2)); }
    .move[aria-pressed="true"], .resize[data-pressed] { background: var(--bk-selected); }
    .resize {
      position: absolute; inset-block-end: 0; inset-inline-end: 0; z-index: 1; inline-size: var(--bk-target-min); block-size: var(--bk-target-min);
      padding: 0; border: 0; background: none; color: var(--bk-text-faint); cursor: nwse-resize; touch-action: none;
      border-end-end-radius: var(--bk-dialog-radius, var(--bk-radius-xl));
    }
    .resize::before { content: ""; position: absolute; inset: auto var(--bk-space-1) var(--bk-space-1) auto; inline-size: var(--bk-space-2); block-size: var(--bk-space-2); border-inline-end: calc(2 * var(--bk-border-width)) solid currentColor; border-block-end: calc(2 * var(--bk-border-width)) solid currentColor; }
    .resize:focus { outline: none; }
    .resize:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }
    @media (hover: hover) { .resize:hover { color: var(--bk-text-muted); } }
    .header { display: flex; align-items: flex-start; gap: var(--bk-space-3); padding: var(--_bk-dialog-pad); padding-bottom: 0; }
    .titles { flex: 1; min-width: 0; display: grid; gap: var(--bk-space-1); }
    ::slotted([slot="start"]) { flex: none; }
    /*
     * A heading alone: the start visual, the heading's first line and the close button share one middle line; a heading
     * that wraps runs on below it. The first row is as high as the taller of the start visual and that line. CSS can't
     * read the start visual's height: the dialog measures it into --_bk-dialog-start. With a description the titles are the
     * taller part: everything starts at the top.
     */
    .lead, .end { display: contents; }
    .header.single {
      --_bk-dialog-lh: round(up, calc(var(--bk-dialog-heading-size, var(--bk-type-h3)) * var(--bk-leading-heading)), 1px);
      --_bk-dialog-row: max(var(--_bk-dialog-start, 0px), var(--_bk-dialog-lh));
    }
    .header.single .lead, .header.single .end { display: flex; align-items: center; flex: none; block-size: var(--_bk-dialog-row); }
    /* An empty start slot takes no space and no gap: the heading starts on the edge of the body. */
    .header .lead[hidden] { display: none; }
    .header.single .titles { padding-block-start: calc((var(--_bk-dialog-row) - var(--_bk-dialog-lh)) / 2); }
    .header.single .close { margin-block-start: 0; }
    .heading {
      margin: 0; font-size: var(--bk-dialog-heading-size, var(--bk-type-h3)); font-weight: var(--bk-weight-heading, var(--bk-weight-semibold)); ${Te}
      line-height: var(--bk-line-height-heading); letter-spacing: var(--bk-tracking-heading); text-wrap-style: var(--bk-heading-wrap);
    }
    .desc { margin: 0; text-wrap-style: var(--bk-body-wrap); color: var(--bk-text-muted); font-size: var(--bk-type-body); line-height: var(--bk-line-height-body); }
    .close { margin: calc(-1 * var(--bk-space-1-5)) calc(-1 * var(--bk-space-2)) 0 0; }
    /* The body takes the height that the header and the footer leave. In a dialog with a height (size="full",
       --bk-dialog-height) that height is definite: content with block-size: 100% fills it, taller content scrolls. */
    .body {
      --_bk-table-container-edge: 0px;
      position: relative; flex: 1; min-block-size: 0; overflow: auto; overscroll-behavior: contain; padding: var(--_bk-dialog-gap) var(--_bk-dialog-pad);
      color: var(--bk-text-muted); font-size: var(--bk-type-body); line-height: var(--bk-line-height-body);
    }
    .footer {
      display: flex; flex-wrap: wrap; justify-content: flex-end; gap: var(--bk-space-cluster);
      padding: calc(var(--_bk-dialog-gap) - var(--_bk-dialog-clear)) var(--_bk-dialog-pad) var(--_bk-dialog-pad);
    }
    /*
     * The space between the body and the footer: the body keeps a part of it (--_bk-dialog-clear), so the shadow of a
     * raised card and a focus ring at the end of the content stay inside the scroll area. The footer keeps the rest: a
     * body that scrolls does not run up to the buttons. The distance from the content to the buttons stays the gap.
     */
    .body.has-footer { padding-block-end: var(--_bk-dialog-clear); }
    .header-empty { padding: 0; }
    :host([bare]) .header, :host([bare]) .footer { display: none; }
    :host([bare]) .body { --_bk-table-container-edge: initial; padding: 0; display: flex; flex-direction: column; color: inherit; overflow: hidden; }
    :host([bare]) ::slotted(:not([slot])) { flex: 1; min-height: 0; }
  `];i18n=new C(this);get dialog(){return this.renderRoot?.querySelector("dialog")??null}slots=new A(this);startSize=W(()=>this.measureStart());measureStart(){let e=this.renderRoot.querySelector('slot[name="start"]')?.assignedElements()[0];this.startSize.disconnect(),e&&this.startSize.observe(e),this.renderRoot.querySelector(".header")?.style.setProperty("--_bk-dialog-start",`${e?.getBoundingClientRect().height??0}px`)}disconnectedCallback(){super.disconnectedCallback(),this.startSize.disconnect(),Jo(this),this.dialog&&Cr(this.dialog,!1),this.stopPlacing(),window.removeEventListener("resize",this.onViewport),window.removeEventListener("resize",this.onSheetViewport)}show(){this.open=!0}get nonModal(){return this.floating}commandSource=null;opener=null;onCommand(e){let{command:t,source:a}=Vr(e);switch(t){case"show-modal":case"--show":this.commandSource=a,this.show();break;case"--toggle":this.commandSource=a,this.open?this.close(a?.getAttribute("value")??""):this.show();break;case"close":case"--hide":this.close(a?.getAttribute("value")??"");break;case"request-close":this.dismiss();break;default:return}this.syncCommandSource()}syncCommandSource(){this.commandSource&&B(this.commandSource,{haspopup:"dialog",expanded:this.open})}close(e=""){this.returnValue=e,this.open=!1}updated(e){let t=this.dialog;if(!(!t||!e.has("open"))){if(this.open&&!t.open)this.nonModal?(this.opener=V(),t.show(),this.restoreFloating(),window.addEventListener("resize",this.onViewport,{passive:!0})):(this.applySheet(),window.addEventListener("resize",this.onSheetViewport,{passive:!0}),t.showModal(),Cd(this),Cr(t,!0)),this.focusFirst(),this.syncCommandSource(),Z(this,"open");else if(!this.open&&e.get("open")===!0){let a=this.nonModal&&t.contains(V());t.open&&t.close(),Jo(this),Cr(t,!1),this.stopPlacing(),window.removeEventListener("resize",this.onViewport),window.removeEventListener("resize",this.onSheetViewport),a&&this.opener instanceof HTMLElement&&this.opener.isConnected&&this.opener.focus({preventScroll:!0}),this.opener=null,this.syncCommandSource(),this.dispatchEvent(new CustomEvent("close",{detail:{returnValue:this.returnValue}}))}}}firstTarget(){let e=this.dialog,t=e&&_d(e);if(t&&Ia(t))return t;if(this.alert){let a=this.querySelector('[data-close][value="cancel"]')??this.querySelector("[data-close]");if(a)return a}return t}focusFirst(){if(this.autofocus){this.dialog?.focus();return}let e=this.firstTarget();e?e.focus():this.dialog?.focus();let t=V();(!e||t!==e)&&this.updateComplete.then(()=>requestAnimationFrame(()=>{if(!this.open||!this.shadowRoot?.activeElement||V()!==t)return;let a=this.firstTarget();a&&V()!==a&&a.focus()}))}get sheetAllowed(){return!this.nonModal}applySheet(){let e=this.dialog;if(!e)return;let t=this.sheetAllowed?this.size==="full"&&this.sheet==="auto"?"never":this.sheet:"never";e.toggleAttribute("data-sheet",Lr(e,t))}onSheetViewport=()=>{this.open&&this.applySheet()};dismiss(){this.dismissible&&Z(this,"cancel",!0)&&this.close("")}ownsEvent(e){return e.composedPath().find(t=>t instanceof r)===this}onKeydown(e){e.key!=="Escape"||e.defaultPrevented||e.isComposing||!this.open||!this.ownsEvent(e)||(e.preventDefault(),this.placing?this.stopPlacing():this.dismiss())}onSubmit(e){let t=e.target;if(e.defaultPrevented||!(t instanceof HTMLFormElement)||!this.open||!this.ownsEvent(e))return;let a=e.submitter;(a?.hasAttribute("formmethod")?a.formMethod:t.method)==="dialog"&&(e.preventDefault(),this.close(a?.value??""))}onCancel(e){e.target===this.dialog&&(e.preventDefault(),this.dismiss())}onNativeClose(e){e.target!==this.dialog||this.dialog?.open||this.open&&this.close("")}backdropPress=new Qr(()=>this.dialog);onBackdropPress(e){this.backdropPress.press(e)}onBackdrop(e){let t=this.backdropPress.isBackdropClick(e);this.alert||this.closedby==="closerequest"||t&&this.dismiss()}floatState=new X(this,()=>this.floating&&this.persistKey&&`dialog:${this.persistKey}`);dragged=!1;stopPlace;onViewport=()=>{let e=this.dialog;e?.hasAttribute("data-placed")&&this.place(e.getBoundingClientRect().left,e.getBoundingClientRect().top)};restoreFloating(){let e=this.floatState.value,t=this.dialog;!e||!t||(e.width&&e.height&&this.applySize(e.width,e.height),this.place(e.x,e.y))}place(e,t){let a=this.dialog;if(!a)return;let i=a.offsetWidth,o=a.offsetHeight,s=Math.round(Math.max(0,Math.min(e,document.documentElement.clientWidth-i))),l=Math.round(Math.max(0,Math.min(t,window.innerHeight-o)));a.style.setProperty("--_bk-dialog-fx",`${s}px`),a.style.setProperty("--_bk-dialog-fy",`${l}px`),a.setAttribute("data-placed","")}applySize(e,t){let a=this.dialog;a&&(a.style.setProperty("--_bk-dialog-fw",`${Math.round(e)}px`),a.style.setProperty("--_bk-dialog-fh",`${Math.round(t)}px`),a.setAttribute("data-sized",""))}saveFloating(){let e=this.dialog;if(!e||!this.persistKey)return;let t=e.getBoundingClientRect();this.floatState.set({x:Math.round(t.left),y:Math.round(t.top),...e.hasAttribute("data-sized")?{width:Math.round(t.width),height:Math.round(t.height)}:{}})}onHeaderDown=e=>{if(!this.nonModal||e.button!==0)return;let a=e.composedPath()[0].closest?.("button, bk-button, a, input, select, textarea");if(a&&!a.matches(".move"))return;let i=this.dialog,o=e.currentTarget,s=i.getBoundingClientRect(),l={x:e.clientX,y:e.clientY};this.dragged=!1;let d=p=>{p.pointerId===e.pointerId&&(!this.dragged&&Math.hypot(p.clientX-l.x,p.clientY-l.y)<4||(this.dragged||(this.dragged=!0,o.classList.add("dragging")),this.place(s.left+p.clientX-l.x,s.top+p.clientY-l.y)))},h=p=>{p.pointerId===e.pointerId&&(window.removeEventListener("pointermove",d),window.removeEventListener("pointerup",h),window.removeEventListener("pointercancel",h),o.classList.remove("dragging"),this.dragged&&this.saveFloating())};window.addEventListener("pointermove",d),window.addEventListener("pointerup",h),window.addEventListener("pointercancel",h)};onResizeDown=e=>{if(e.button!==0)return;let a=this.dialog.getBoundingClientRect();this.dragged=!1;let i=s=>{s.pointerId===e.pointerId&&(this.dragged=!0,this.resizeTo(a.left,a.top,a.width+s.clientX-e.clientX,a.height+s.clientY-e.clientY))},o=s=>{s.pointerId===e.pointerId&&(window.removeEventListener("pointermove",i),window.removeEventListener("pointerup",o),window.removeEventListener("pointercancel",o),this.dragged&&this.saveFloating())};window.addEventListener("pointermove",i),window.addEventListener("pointerup",o),window.addEventListener("pointercancel",o)};resizeTo(e,t,a,i){let o=Math.max(0,Math.min(a,document.documentElement.clientWidth-e)),s=Math.max(0,Math.min(i,window.innerHeight-t));this.place(e,t),this.applySize(o,s)}onMoveKey=e=>{let t=e.shiftKey?10:1,a=parseFloat(getComputedStyle(this).fontSize)||16,i={ArrowLeft:-1,ArrowRight:1}[e.key]??0,o={ArrowUp:-1,ArrowDown:1}[e.key]??0;if(!i&&!o)return;e.preventDefault();let s=this.dialog.getBoundingClientRect();this.place(s.left+i*t*a,s.top+o*t*a),this.saveFloating()};onResizeKey=e=>{let t=e.shiftKey?10:1,a=parseFloat(getComputedStyle(this).fontSize)||16,i={ArrowLeft:-1,ArrowRight:1}[e.key]??0,o={ArrowUp:-1,ArrowDown:1}[e.key]??0;if(!i&&!o)return;e.preventDefault();let s=this.dialog.getBoundingClientRect();this.resizeTo(s.left,s.top,s.width+i*t*a,s.height+o*t*a),this.saveFloating()};onMoveClick=()=>{if(this.dragged)return void(this.dragged=!1);this.startPlacing("move")};onResizeClick=()=>{if(this.dragged)return void(this.dragged=!1);this.startPlacing("resize")};startPlacing(e){if(this.placing===e)return this.stopPlacing();this.stopPlacing(),this.placing=e;let t=a=>{if(a.composedPath().some(d=>d instanceof Element&&d.matches?.(".move, .resize")&&this.renderRoot.contains(d)))return;a.preventDefault(),a.stopPropagation();let o=this.dialog.getBoundingClientRect(),s=this.renderRoot.querySelector(".header")?.offsetHeight??0;e==="move"?this.place(a.clientX-o.width/2,a.clientY-s/2):this.resizeTo(o.left,o.top,a.clientX-o.left,a.clientY-o.top),this.saveFloating(),this.stopPlacing();let l=d=>{d.preventDefault(),d.stopPropagation()};document.addEventListener("click",l,{capture:!0,once:!0}),setTimeout(()=>document.removeEventListener("click",l,{capture:!0}),100)};document.addEventListener("pointerdown",t,{capture:!0}),this.stopPlace=()=>document.removeEventListener("pointerdown",t,{capture:!0})}stopPlacing(){this.stopPlace?.(),this.stopPlace=void 0,this.placing=null}render(){let e=this.heading||this.description||this.dismissible||this.slots.has("start"),t=this.bare&&this.heading||void 0;return n`<dialog part="dialog" tabindex="-1" role=${this.alert?"alertdialog":c} aria-labelledby=${this.heading&&!this.bare?"heading":c}
        aria-label=${t??c}
        aria-describedby=${this.description&&!this.bare?"desc":this.alert&&!this.bare?"body":c} @cancel=${this.onCancel} @close=${this.onNativeClose} @pointerdown=${this.onBackdropPress} @click=${this.onBackdrop} @keydown=${this.onKeydown}>
      <div class="header ${e?"":"header-empty"} ${this.description||this.slots.has("header")?"":"single"}" part="header" @pointerdown=${this.onHeaderDown}>
        ${this.nonModal&&!this.bare?n`<bk-button variant="ghost" class="move" part="move" icon="drag-indicator" size="sm" label=${this.moveLabel||this.i18n.t("moveWindow")}
          aria-pressed=${this.placing==="move"?"true":"false"} @click=${this.onMoveClick} @keydown=${this.onMoveKey}></bk-button>`:c}
        <span class="lead" ?hidden=${!this.slots.has("start")}><slot name="start" @slotchange=${this.measureStart}></slot></span>
        <div class="titles">
          <slot name="header">
            ${this.heading?n`<div class="heading" id="heading" part="heading" role="heading" aria-level=${this.level}>${this.heading}</div>`:c}
            ${this.description?n`<p class="desc" id="desc" part="description">${this.description}</p>`:c}
          </slot>
        </div>
        ${this.dismissible&&!this.bare?n`<span class="end"><bk-button variant="ghost" class="close" part="close" icon="close" size="sm" label=${this.closeLabel||this.i18n.t("close")} @click=${()=>this.dismiss()}></bk-button></span>`:c}
      </div>
      <div class="body ${this.slots.has("footer")?"has-footer":""}" part="body" id="body"><slot></slot></div>
      <div class="footer" part="footer" ?hidden=${!this.slots.has("footer")}><slot name="footer"></slot></div>
      ${this.nonModal&&this.resizable?n`<button class="resize" part="resize" type="button" aria-label=${this.resizeLabel||this.i18n.t("resizeWindow")}
        aria-pressed=${this.placing==="resize"?"true":"false"} ?data-pressed=${this.placing==="resize"}
        @pointerdown=${this.onResizeDown} @click=${this.onResizeClick} @keydown=${this.onResizeKey}></button>`:c}
    </dialog>`}};g("bk-dialog",xt);function qd(r){let e=0;for(let t=0;t<r.length;t++)e=e*31+r.charCodeAt(t)>>>0;return e%360}function uu(r){return{bg:`light-dark(oklch(0.9 0.05 ${r}), oklch(0.36 0.06 ${r}))`,fg:`light-dark(oklch(0.38 0.09 ${r}), oklch(0.9 0.06 ${r}))`}}var Ed=uu("var(--_bk-hue-h)"),Rd=m`
  :host {
    --_bk-hue-bg: ${O(Ed.bg)};
    --_bk-hue-fg: ${O(Ed.fg)};
  }
`;var Yo=class extends w{static properties={tone:{reflect:!0,useDefault:!0},pulse:{type:Boolean,reflect:!0},label:{},icon:{},variant:{reflect:!0,useDefault:!0}};internals;constructor(){super(),this.tone="neutral",this.pulse=!1,this.label="",this.variant="solid",this.internals=this.attachInternals()}static styles=[x,m`
    :host {
      --_bk-status-dot-c: var(--bk-status-dot-color, var(--bk-status-dot-neutral, var(--bk-text-faint)));
      --_bk-status-dot-s: var(--bk-status-dot-size, var(--bk-space-2));
      position: relative; display: inline-block; flex: none; vertical-align: middle;
      width: var(--_bk-status-dot-s); height: var(--_bk-status-dot-s);
    }
    :host { --_bk-status-dot-on: var(--bk-on-neutral); }
    :host([tone="accent"]) { --_bk-status-dot-c: var(--bk-status-dot-color, var(--bk-status-dot-accent, var(--bk-accent-solid))); --_bk-status-dot-on: var(--bk-on-accent); }
    :host([tone="success"]) { --_bk-status-dot-c: var(--bk-status-dot-color, var(--bk-status-dot-success, var(--bk-success-solid))); --_bk-status-dot-on: var(--bk-on-success); }
    :host([tone="warning"]) { --_bk-status-dot-c: var(--bk-status-dot-color, var(--bk-status-dot-warning, var(--bk-warning-solid))); --_bk-status-dot-on: var(--bk-on-warning); }
    :host([tone="danger"]) { --_bk-status-dot-c: var(--bk-status-dot-color, var(--bk-status-dot-danger, var(--bk-danger-solid))); --_bk-status-dot-on: var(--bk-on-danger); }
    :host([tone="info"]) { --_bk-status-dot-c: var(--bk-status-dot-color, var(--bk-status-dot-info, var(--bk-info-solid))); --_bk-status-dot-on: var(--bk-on-info); }
    :host([tone="attention"]) { --_bk-status-dot-c: var(--bk-status-dot-color, var(--bk-status-dot-attention, var(--bk-attention-solid))); --_bk-status-dot-on: var(--bk-on-attention); }
    .dot { position: absolute; inset: 0; display: grid; place-items: center; border-radius: var(--bk-radius-full); background: var(--_bk-status-dot-c); color: var(--_bk-status-dot-on); }
    .dot bk-icon { --bk-icon-size: 100%; }
    /* A gradient draws the ring: its stops are parts of the radius, so the line follows any size, also a percentage. */
    :host([variant="ring"]) .dot {
      --_bk-status-dot-line: var(--bk-status-dot-outline-width, 40%);
      background: radial-gradient(closest-side, var(--bk-status-dot-fill, transparent) calc(100% - var(--_bk-status-dot-line)), var(--_bk-status-dot-c) calc(100% - var(--_bk-status-dot-line) + 1px));
    }
    .ring {
      position: absolute; inset: 0; border-radius: var(--bk-radius-full); pointer-events: none;
      border: var(--bk-status-dot-ring-width, 1.5px) solid var(--_bk-status-dot-c); opacity: 0;
      animation: ping var(--bk-status-dot-pulse-duration, 1.8s) cubic-bezier(0, 0, 0.2, 1) infinite;
    }
    .ring + .ring { animation-delay: calc(var(--bk-status-dot-pulse-duration, 1.8s) / 4); }
    @keyframes ping { 0% { transform: scale(1); opacity: 0.9; } 70%, 100% { transform: scale(2.8); opacity: 0; } }
    @media (prefers-reduced-motion: reduce) { .ring { display: none; } }
    @media (forced-colors: active) {
      .dot { background: CanvasText; color: Canvas; } .ring { display: none; }
      :host([variant="ring"]) .dot { background: radial-gradient(closest-side, Canvas 60%, CanvasText calc(60% + 1px)); }
    }
  `];willUpdate(e){e.has("label")&&(this.internals.role=this.label?"img":null,this.internals.ariaLabel=this.label||null,this.internals.ariaHidden=this.label?null:"true")}render(){return n`<span class="dot" part="dot">${this.icon?n`<bk-icon name=${this.icon}></bk-icon>`:c}</span>${this.pulse?n`<span class="ring"></span><span class="ring"></span>`:c}`}};g("bk-status-dot",Yo);var mu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h600q24 0 42 18t18 42v600q0 24-18 42t-42 18H180Zm0-60h600v-600H180v600Zm0 0v-600 600Zm86-97h429q8.5 0 12.75-8t-.75-16L590-457q-5-6-12-6t-12 6L446-302l-81-111q-5-6-12-6t-12 6l-86 112q-6 8-1.75 16t12.75 8Z"/></svg>';y({image:mu});var fu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M372-523q-42-42-42-108t42-108q42-42 108-42t108 42q42 42 42 108t-42 108q-42 42-108 42t-108-42ZM160-220v-34q0-38 19-65t49-41q67-30 128.5-45T480-420q62 0 123 15.5T731-360q31 14 50 41t19 65v34q0 25-17.5 42.5T740-160H220q-25 0-42.5-17.5T160-220Zm60 0h520v-34q0-16-9.5-30.5T707-306q-64-31-117-42.5T480-360q-57 0-111 11.5T252-306q-14 7-23 21.5t-9 30.5v34Zm324.5-346.5Q570-592 570-631t-25.5-64.5Q519-721 480-721t-64.5 25.5Q390-670 390-631t25.5 64.5Q441-541 480-541t64.5-25.5ZM480-631Zm0 411Z"/></svg>';y({person:fu});var ku='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M513-492v-171q0-13-8.5-21.5T483-693q-13 0-21.5 8.5T453-663v183q0 6 2 11t6 10l144 149q9 10 22.5 9.5T650-310q9-9 9-22t-9-22L513-492ZM480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-82 31.5-155t86-127.5Q252-817 325-848.5T480-880q82 0 155 31.5t127.5 86Q817-708 848.5-635T880-480q0 82-31.5 155t-86 127.5Q708-143 635-111.5T480-80Zm0-400Zm0 340q140 0 240-100t100-240q0-140-100-240T480-820q-140 0-240 100T140-480q0 140 100 240t240 100Z"/></svg>';y({schedule:ku});S("de","components/bk-avatar",{avatar:"Avatar",avatarActive:"aktiv",offline:"Sie sind offline. Die App speichert Ihre \xC4nderungen, sobald die Verbindung wieder da ist.",presence_away:"abwesend",presence_busy:"besch\xE4ftigt",presence_offline:"offline",presence_online:"online",remove:"Entfernen"});var vu={online:"success",away:"warning",busy:"danger",offline:"neutral"},gu={online:"check",away:"schedule",busy:"remove",offline:void 0};function wu(r){let t=r.replace(/@.*/,"").trim().split(/[\s._-]+/).filter(Boolean);return t.length?(t.length===1?t[0].slice(0,1):t[0][0]+t[t.length-1][0]).toUpperCase():""}var Xo=class extends w{static properties={name:{},src:{},size:{reflect:!0,useDefault:!0},hue:{reflect:!0},shape:{reflect:!0,useDefault:!0},status:{reflect:!0},active:{type:Boolean,reflect:!0},decorative:{type:Boolean},failed:{state:!0}};internals=this.attachInternals();slots=new A(this);constructor(){super(),this.name="",this.size="md",this.shape="circle",this.active=!1,this.decorative=!1,this.failed=!1}static styles=[x,Rd,Ht,m`
    :host {
      --_bk-avatar-size: var(--bk-avatar-size, var(--bk-avatar-size-md));
      position: relative; display: inline-grid; place-items: center; flex: none; vertical-align: middle;
      width: var(--_bk-avatar-size); height: var(--_bk-avatar-size); border-radius: var(--bk-avatar-radius, 50%);
      background: var(--bk-avatar-bg, var(--_bk-hue-bg));
      color: var(--bk-avatar-fg, var(--_bk-hue-fg));
      font-size: calc(var(--_bk-avatar-size) * 0.38); font-weight: var(--bk-weight-semibold); letter-spacing: 0.02em; line-height: 1;
      user-select: none;
    }
    .initials::before { content: attr(data-initials); }
    ${Bt} { --_bk-hue-bg: var(--_bk-hue-soft); --_bk-hue-fg: var(--_bk-hue-text); }
    :host([size="xs"]) { --_bk-avatar-size: var(--bk-avatar-size, var(--bk-avatar-size-xs)); --_bk-avatar-status-min: var(--bk-space-2); }
    :host([size="sm"]) { --_bk-avatar-size: var(--bk-avatar-size, var(--bk-avatar-size-sm)); --_bk-avatar-status-min: var(--bk-space-2); }
    :host([size="lg"]) { --_bk-avatar-size: var(--bk-avatar-size, var(--bk-avatar-size-lg)); }
    :host([size="xl"]) { --_bk-avatar-size: var(--bk-avatar-size, var(--bk-avatar-size-xl)); }
    :host([shape="square"]) { border-radius: var(--bk-avatar-radius, var(--bk-radius-md)); }
    img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: inherit; }
    bk-icon { --bk-icon-size: 60%; }
    .status {
      --bk-status-dot-size: max(var(--bk-avatar-status-size, var(--_bk-avatar-status-min, var(--bk-space-3))), 35%);
      --bk-status-dot-fill: var(--bk-avatar-ring, var(--bk-layer-raised-bg));
      /* Offline is a ring: it needs the contrast of muted text to show (the faint neutral of a dot is too weak for a line). */
      --bk-status-dot-neutral: var(--bk-avatar-status-offline, var(--bk-text-muted));
      position: absolute; right: -1px; bottom: -1px; box-sizing: border-box;
      border-radius: var(--bk-radius-full); border: var(--bk-space-0) solid var(--bk-avatar-ring, var(--bk-layer-raised-bg));
    }
    /* The active ring: a gap in the colour of the surface, then a line in the accent colour. A shadow of the avatar
       itself draws it, so it keeps the shape and the pixel grid of the avatar and lies under the status dot.
       A group reads --_bk-avatar-active-shadow for its own rings. */
    :host([active]) {
      --_bk-avatar-active-shadow: 0 0 0 var(--bk-avatar-active-gap, var(--bk-space-0)) var(--bk-avatar-ring, var(--bk-layer-raised-bg)),
        0 0 0 calc(var(--bk-avatar-active-gap, var(--bk-space-0)) + var(--bk-avatar-active-width, var(--bk-space-0))) var(--bk-avatar-active-color, var(--bk-accent-solid));
      box-shadow: var(--_bk-avatar-active-shadow);
    }
    :host { transition: box-shadow var(--bk-duration-fast); }
    /* The place in a <bk-avatar-group> (setGroupPlace): above the next avatar, or hidden beyond max. */
    :host(:state(group-layer)) { z-index: var(--_bk-avatar-layer); }
    :host(:state(group-hidden)) { display: none; }
    @media (prefers-reduced-motion: reduce) { :host { transition: none; } }
    @media (forced-colors: active) { :host { border: var(--bk-border-width) solid CanvasText; } :host([active]) { outline: var(--bk-space-0) solid Highlight; outline-offset: var(--bk-space-0); } }
  `];i18n=new C(this);setGroupPlace(e){let t=this.internals.states;e.hidden?t.add("group-hidden"):t.delete("group-hidden"),t.add("group-layer"),ae(this,{"--_bk-avatar-layer":String(e.layer)}),!!e.inAction!==this.inAction&&(this.inAction=!!e.inAction,this.requestUpdate())}inAction=!1;get groupHidden(){return this.internals.states.has("group-hidden")}willUpdate(e){e.has("src")&&(this.failed=!1),e.has("name")&&ae(this,{"--_bk-hue-h":String(qd(this.name))});let t=this.internals,a=this.decorative||this.inAction;t.ariaHidden=a?"true":null,t.role=a?null:"img";let i=this.status?this.i18n.t(`presence_${this.status}`):"",o=this.active?this.i18n.t("avatarActive"):"";t.ariaLabel=a?null:[this.name||this.i18n.t("avatar"),i,o].filter(Boolean).join(", ")}get small(){return this.size==="xs"||this.size==="sm"}render(){let e=wu(this.name);return n`${Ft(this.slots,e?n`<span class="initials" part="initials" aria-hidden="true" data-initials=${e}></span>`:n`<bk-icon name="person"></bk-icon>`)}
      ${this.src&&!this.failed?n`<img part="image" src=${this.src} alt="" loading="lazy" decoding="async" @error=${()=>this.failed=!0} />`:c}
      ${this.status?n`<bk-status-dot class="status" part="status" tone=${vu[this.status]}
        variant=${this.status==="offline"?"ring":"solid"} icon=${k(this.small?void 0:gu[this.status])}></bk-status-dot>`:c}`}};g("bk-avatar",Xo);var es=class extends w{static properties={variant:{reflect:!0,useDefault:!0},lines:{type:Number,reflect:!0,useDefault:!0},size:{reflect:!0}};internals;loader=new ze(this);constructor(){super(),this.variant="text",this.lines=1,this.internals=this.attachInternals(),this.internals.ariaHidden="true"}willUpdate(){this.loader.set(!0)}static styles=[x,m`
    :host {
      display: block; min-width: 0;
      inline-size: var(--bk-skeleton-width, 100%);
      --_bk-skeleton-bg: var(--bk-skeleton-bg, var(--bk-track));
      --_bk-skeleton-radius: var(--bk-skeleton-radius, var(--bk-radius-xs));
      --_bk-skeleton-line: var(--bk-skeleton-line-height, var(--bk-line-height-body));
    }
    :host(:is([variant="text"], :not([variant]))[size="sm"]) { font-size: var(--bk-text-sm); }
    :host(:is([variant="text"], :not([variant]))[size="md"]) { font-size: var(--bk-text-md); }
    :host(:is([variant="text"], :not([variant]))[size="lg"]) { font-size: var(--bk-text-lg); }
    .lines { display: grid; }
    /* Before the delay it keeps its room and shows nothing. */
    .pending { visibility: hidden; }
    .line {
      position: relative; overflow: hidden;
      background: var(--_bk-skeleton-bg); border-radius: var(--_bk-skeleton-radius);
    }
    /* A text line is one line box tall; the bar sits in its middle like the x-height of text. */
    .lines .line {
      block-size: var(--bk-skeleton-line-thickness, 0.7em);
      margin-block: calc((var(--_bk-skeleton-line) - var(--bk-skeleton-line-thickness, 0.7em)) / 2);
    }
    .lines .line:last-child:not(:first-child) { inline-size: var(--bk-skeleton-last-line-width, 60%); }

    :host([variant="block"]) {
      --_bk-skeleton-radius: var(--bk-skeleton-radius, var(--bk-radius-md));
      --_bk-skeleton-h: calc(2 * var(--bk-space-16));
    }
    :host([variant="block"][size="sm"]) { --_bk-skeleton-h: var(--bk-control-md); }
    :host([variant="block"][size="lg"]) { --_bk-skeleton-h: calc(4 * var(--bk-space-16)); }
    :host([variant="block"]) .line { block-size: var(--bk-skeleton-height, var(--_bk-skeleton-h)); aspect-ratio: var(--bk-skeleton-aspect-ratio, auto); }

    :host([variant="circle"]) {
      --_bk-skeleton-d: var(--bk-skeleton-height, var(--bk-skeleton-width, var(--bk-avatar-size-md)));
      display: inline-block; vertical-align: middle; flex: none; inline-size: var(--_bk-skeleton-d);
    }
    :host([variant="circle"][size="sm"]) { --_bk-skeleton-d: var(--bk-skeleton-height, var(--bk-skeleton-width, var(--bk-avatar-size-sm))); }
    :host([variant="circle"][size="lg"]) { --_bk-skeleton-d: var(--bk-skeleton-height, var(--bk-skeleton-width, var(--bk-avatar-size-lg))); }
    :host([variant="circle"]) .line { inline-size: var(--_bk-skeleton-d); block-size: var(--_bk-skeleton-d); border-radius: var(--bk-radius-full); }

    /* The shimmer: a soft band that moves across. Only transform animates (compositor only). */
    .line::after {
      content: ""; position: absolute; inset: 0;
      background: linear-gradient(90deg, transparent, var(--bk-skeleton-shine, var(--bk-hover)) 50%, transparent);
      transform: translateX(-100%);
      /* --bk-motion 0 gives a 0s animation: the band stays out of sight. */
      animation: shimmer calc(var(--bk-skeleton-duration, 1.6s) * var(--bk-motion, 1)) ease-in-out infinite;
    }
    :host(:dir(rtl)) .line::after { animation-direction: reverse; }
    @keyframes shimmer { to { transform: translateX(100%); } }
    @media (prefers-reduced-motion: reduce) { .line::after { animation: none; display: none; } }
    @media (forced-colors: active) {
      .line { background: GrayText; forced-color-adjust: none; }
      .line::after { display: none; }
    }
  `];render(){if(this.variant==="block"||this.variant==="circle")return n`<div class="line ${this.loader.visible?"":"pending"}" part="line"></div>`;let e=Math.max(1,Math.floor(Number(this.lines)||1));return n`<div class="lines ${this.loader.visible?"":"pending"}">${Array.from({length:e},()=>n`<div class="line" part="line"></div>`)}</div>`}};g("bk-skeleton",es);var Ld=new Map;function yu(r){let e=r||"",t=Ld.get(e);return t||(t=new Intl.Collator(r||void 0,{sensitivity:"base",usage:"search"}),Ld.set(e,t)),t}var xu=new Set(["de"]),$u=new Intl.Collator("en",{sensitivity:"base"}),Dd=r=>r.normalize("NFD").replace(/\p{M}/gu,"");function _u(r,e,t){if(yu(t).compare(r,e)===0)return!0;let a=(t||"").split("-")[0].toLowerCase();return xu.has(a)&&$u.compare(Dd(r),Dd(e))===0}var Pd=r=>r.match(/\P{M}\p{M}*/gu)??[],Su=r=>r.trim().split(/\s+/).filter(Boolean);function Yr(r,e,t){let a=Su(e);if(!a.length)return[];let i=Pd(r),o=[0];for(let d of i)o.push(o[o.length-1]+d.length);let s=[];for(let d of a){let h=Pd(d).length,p=[h,h-1,h+1].filter(f=>f>0),u=null;for(let f=0;f<i.length&&!u;f++)for(let $ of p)if(!(f+$>i.length)&&_u(r.slice(o[f],o[f+$]),d,t)){u=[o[f],o[f+$]];break}if(!u)return null;s.push(u)}s.sort((d,h)=>d[0]-h[0]);let l=[];for(let d of s){let h=l.at(-1);h&&d[0]<=h[1]?h[1]=Math.max(h[1],d[1]):l.push([...d])}return l}function Fa(r,e,t){return Yr(r,e,t)!==null}function Md(r,e,t=!1){return{value:r.value,label:r.label||r.textContent?.trim()||r.value,disabled:r.disabled||t,icon:r.dataset.icon,avatar:r.dataset.avatar,description:r.dataset.description,group:e,meta:r.dataset.meta,badge:r.dataset.badge,status:r.dataset.status}}function $t(r){let e=[];for(let t of r.children)if(t instanceof HTMLOptionElement)e.push(Md(t));else if(t instanceof HTMLOptGroupElement)for(let a of t.querySelectorAll("option"))e.push(Md(a,t.label,t.disabled));return e}function $e(r,e,t,a=1){let i=e,o=e;for(;a>0&&(i+=t,!(i<0||i>=r.length));)r[i].disabled||(o=i,a--);return o}function he(r,e){return $e(r,e===1?-1:r.length,e)}function Na(r){let e=[],t,a=0;return r.forEach((i,o)=>{(o===0||i.group!==t)&&(t=i.group,t!==void 0?e.push({group:t,n:a++}):a++),e.push(o)}),e}function Xr(r,e){if(e<0)return-1;for(let t=Math.min(e,r.length-1);t<r.length;t++)if(r[t]===e)return t;return-1}function Ha(r,e){let t=r.length-(r[0]?.all?1:0),a=r.some(l=>l.description),i=(l,d=!1)=>{let h=r[l],p=!!h.all,u=d&&!p?l+1-(r[0]?.all?1:0):void 0;return n`<div role="option" part="option" id="${e.prefix}-opt-${l}" data-value=${p?c:h.value}
        class="option ${l===e.active?"active":""} ${h.group?"grouped":""} ${p?"all":""}"
        aria-selected=${p?c:e.selected(h)?"true":"false"} aria-checked=${p?e.allState??"false":c}
        aria-disabled=${k(h.disabled?"true":void 0)}
        aria-posinset=${k(u)} aria-setsize=${k(u===void 0?void 0:t)}
        @click=${f=>e.pick(l,f)} @mousemove=${e.hover?()=>e.hover(l):c}>
      ${h.icon?n`<bk-icon class="icon" name=${h.icon}></bk-icon>`:c}
      ${h.avatar!==void 0?n`<bk-avatar class="avatar" size="sm" name=${h.label} src=${k(h.avatar||void 0)} decorative></bk-avatar>`:c}
      ${h.status?n`<span class="status" style=${G({"--_bk-options-status":`var(--bk-${h.status}-solid)`})}></span>`:c}
      <span class="text"><span class="label">${e.label&&!p?e.label(h):h.label}</span>${h.description?n`<span class="description" part="description">${h.description}</span>`:c}</span>
      ${h.meta?n`<span class="meta" part="meta">${h.meta}</span>`:c}
      ${h.badge?n`<span class="badge" part="badge">${h.badge}</span>`:c}
      ${e.check===!1?c:n`<bk-icon class="check" part="check" name=${p&&e.allState==="mixed"?"remove":"check"}></bk-icon>`}
    </div>`},o=e.virtual;if(o?.active){let l=e.rows??Na(r),d=[];for(let h=o.start;h<o.end&&h<l.length;h++){let p=l[h];d.push(typeof p=="number"?i(p,!0):n`<div class="group-label" part="group" id="${e.prefix}-group-${p.n}" role="presentation">${p.group}</div>`)}return n`<div class="vtrack ${a?"described":""}" style=${G({blockSize:`${o.total}px`})}>
      <div class="vwindow" style=${G({transform:`translateY(${o.offset}px)`})}>${d}</div>
    </div>`}let s=[];return r.forEach((l,d)=>{let h=s.at(-1);h&&h.group===l.group?h.items.push(d):s.push({group:l.group,items:[d]})}),n`${s.map((l,d)=>l.group===void 0?l.items.map(h=>i(h)):n`<div role="group" aria-labelledby="${e.prefix}-group-${d}">
        <div class="group-label" part="group" id="${e.prefix}-group-${d}" role="presentation">${l.group}</div>
        ${l.items.map(h=>i(h))}
      </div>`)}`}function ei(r){return n`${r?n`<div class="loading-row" part="loading" aria-hidden="true"><bk-skeleton></bk-skeleton></div>`:c}<div class="sentinel" aria-hidden="true"></div>`}var _t=m`
  ${Nt}
  .group-label { --_bk-group-label-color: var(--bk-listbox-group-color); }
  [role="option"] {
    display: flex; align-items: center; gap: var(--bk-listbox-option-gap, var(--bk-row-gap));
    min-height: var(--_bk-opt-height, var(--bk-row-height));
    padding: var(--_bk-opt-pad-block, var(--bk-space-1)) var(--bk-listbox-option-padding-inline, var(--bk-row-pad-inline));
    border-radius: var(--bk-listbox-option-radius, var(--bk-row-radius));
    font-size: var(--_bk-opt-font, var(--bk-listbox-option-font-size, var(--bk-type-body))); line-height: var(--bk-line-height-tight);
    cursor: pointer; white-space: nowrap; user-select: none; -webkit-tap-highlight-color: transparent;
    transition: background-color var(--bk-duration-fast), color var(--bk-duration-fast);
  }
  [role="option"].grouped { padding-inline-start: var(--bk-space-4); }
  [role="option"] .text { flex: 1; min-width: 0; display: grid; gap: var(--bk-space-0); }
  [role="option"] .label, [role="option"] .description { overflow: hidden; text-overflow: ellipsis; }
  [role="option"] .description {
    font-size: var(--bk-text-xs); font-weight: var(--bk-weight-regular);
    color: var(--bk-listbox-option-description-color, var(--bk-text-muted));
  }
  [role="option"] .check { flex: none; visibility: hidden; color: var(--_bk-opt-selected-fg, var(--bk-accent-text)); --bk-icon-size: var(--bk-icon-sm); }
  [role="option"] .status {
    flex: none; inline-size: var(--bk-listbox-option-status-size, var(--bk-space-2)); aspect-ratio: 1;
    /* The dot stands in the column of an icon, so rows with a dot and rows with an icon share a start edge. */
    margin-inline: calc((var(--bk-icon-sm) - var(--bk-listbox-option-status-size, var(--bk-space-2))) / 2);
    border-radius: var(--bk-radius-full); background: var(--_bk-options-status);
  }
  @media (forced-colors: active) { [role="option"] .status { background: CanvasText; } }
  [role="option"] .meta {
    flex: none; max-inline-size: 40%; overflow: hidden; text-overflow: ellipsis;
    font-size: var(--bk-text-xs); font-weight: var(--bk-weight-regular);
    color: var(--bk-listbox-option-meta-color, var(--bk-text-muted));
  }
  [role="option"] .badge {
    flex: none; padding: 0 var(--bk-space-1-5); line-height: var(--bk-line-height-body);
    font-size: var(--bk-text-xs); font-weight: var(--bk-weight-medium);
    color: var(--bk-listbox-option-badge-fg, var(--bk-text-muted));
    background: var(--bk-listbox-option-badge-bg, var(--bk-neutral-soft));
    border-radius: var(--bk-radius-chip, var(--bk-radius-sm));
  }
  [role="option"] .avatar { flex: none; }
  [role="option"] .icon { flex: none; color: var(--bk-listbox-option-icon-color, var(--bk-text-muted)); --bk-icon-size: var(--bk-icon-sm); }
  [role="option"][aria-selected="true"] {
    color: var(--_bk-opt-selected-fg, var(--bk-accent-text)); font-weight: var(--_bk-opt-selected-weight, var(--bk-weight-medium));
    background: var(--_bk-opt-selected-bg, transparent);
  }
  [role="option"][aria-selected="true"] .check, [role="option"]:is([aria-checked="true"], [aria-checked="mixed"]) .check { visibility: inherit; }
  /* "Select all" stands apart from the options it chooses. */
  [role="option"].all { font-weight: var(--bk-listbox-select-all-font-weight, var(--bk-weight-medium)); }
  @media (hover: hover) {
    [role="option"]:not([aria-disabled="true"]):hover { background: var(--_bk-opt-hover, var(--bk-hover)); }
  }
  [role="option"].active { background: var(--_bk-opt-active, var(--bk-hover)); }
  [role="option"]:not([aria-disabled="true"]):active { background: var(--_bk-opt-pressed, var(--bk-pressed)); }
  [role="option"][aria-disabled="true"] { opacity: var(--bk-disabled-opacity); cursor: not-allowed; }

  /* A virtual list: a track of the full height, the rendered window moved into place. Every row has one height. */
  .vtrack {
    position: relative;
    --_bk-options-vrow: var(--bk-listbox-virtual-row-height, var(--_bk-opt-height, var(--bk-row-height)));
  }
  .vtrack.described {
    --_bk-options-vrow: var(--bk-listbox-virtual-row-height, calc(var(--_bk-opt-height, var(--bk-row-height)) + round(up, calc(var(--bk-text-xs) * var(--bk-leading-tight)), 1px)));
  }
  .vwindow { position: absolute; inset-inline: 0; inset-block-start: 0; display: grid; gap: var(--_bk-options-gap, 0px); }
  .vwindow > [role="option"], .vwindow > .group-label { block-size: var(--_bk-options-vrow); min-block-size: 0; overflow: hidden; }
  .vwindow > .group-label { display: flex; align-items: flex-end; }

  /* The end of a list that loads more. */
  .loading-row {
    display: flex; align-items: center; min-height: var(--_bk-opt-height, var(--bk-row-height));
    padding: var(--_bk-opt-pad-block, var(--bk-space-1)) var(--bk-listbox-option-padding-inline, var(--bk-row-pad-inline));
  }
  .loading-row bk-skeleton { flex: 1; --bk-skeleton-width: var(--bk-listbox-loading-width, 60%); }
  /* It covers the last stretch of the list: the list loads more when that stretch comes into view. */
  .sentinel {
    block-size: var(--_bk-loadmore-distance, var(--bk-space-16)); margin-block-start: calc(-1 * var(--_bk-loadmore-distance, var(--bk-space-16)));
    pointer-events: none;
  }

  @media (forced-colors: active) {
    [role="option"].active { outline: 2px solid Highlight; outline-offset: -2px; }
    [role="option"]:is([aria-selected="true"], [aria-checked="true"], [aria-checked="mixed"]) .check { color: Highlight; }
    [role="option"][aria-disabled="true"] { color: GrayText; opacity: 1; }
  }
`;function Le(r,e){if(r)for(let t=Od(r);t&&t!==e;t=Od(t)){if(!(t instanceof HTMLElement)||!Tu(t))continue;let a=t.getBoundingClientRect(),i=r.getBoundingClientRect(),o=getComputedStyle(t),s=u=>Number.parseFloat(u)||0,l=a.top+t.clientTop+s(o.scrollPaddingTop),d=a.left+t.clientLeft+s(o.scrollPaddingLeft),h=a.top+t.clientTop+t.clientHeight-s(o.scrollPaddingBottom),p=a.left+t.clientLeft+t.clientWidth-s(o.scrollPaddingRight);i.top<l?t.scrollTop-=l-i.top:i.bottom>h&&(t.scrollTop+=Math.min(i.bottom-h,i.top-l)),i.left<d?t.scrollLeft-=d-i.left:i.right>p&&(t.scrollLeft+=Math.min(i.right-p,i.left-d))}}function Od(r){if(r.assignedSlot)return r.assignedSlot;if(r.parentElement)return r.parentElement;let e=r.getRootNode();return e instanceof ShadowRoot?e.host:null}function Tu(r){if(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth)return!1;let e=getComputedStyle(r);return/(auto|scroll)/.test(e.overflowY+e.overflowX)}var Cu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M686-450H190q-13 0-21.5-8.5T160-480q0-13 8.5-21.5T190-510h496L459-737q-9-9-9-21t9-21q9-9 21-9t21 9l278 278q5 5 7 10t2 11q0 6-2 11t-7 10L501-181q-9 9-21 9t-21-9q-9-9-9-21t9-21l227-227Z"/></svg>';y({"arrow-forward":Cu});var Au='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M530-481 353-658q-9-9-8.5-21t9.5-21q9-9 21.5-9t21.5 9l198 198q5 5 7 10t2 11q0 6-2 11t-7 10L396-261q-9 9-21 8.5t-21-9.5q-9-9-9-21.5t9-21.5l176-176Z"/></svg>';y({"chevron-right":Au});var zu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M378-329q-108.16 0-183.08-75Q120-479 120-585t75-181q75-75 181.5-75t181 75Q632-691 632-584.85 632-542 618-502q-14 40-42 75l242 240q9 8.56 9 21.78T818-143q-9 9-22.22 9-13.22 0-21.78-9L533-384q-30 26-69.96 40.5Q423.08-329 378-329Zm-1-60q81.25 0 138.13-57.5Q572-504 572-585t-56.87-138.5Q458.25-781 377-781q-82.08 0-139.54 57.5Q180-666 180-585t57.46 138.5Q294.92-389 377-389Z"/></svg>';y({search:zu});S("de","components/bk-command-menu",{commandNavigate:"zum Navigieren",commandNoResults:"Keine Treffer",commandNoResultsFor:"Keine Treffer f\xFCr \u201E{query}\u201C",commandPlaceholder:"Suchen oder Befehl ausf\xFChren \u2026",commandRecent:"Zuletzt verwendet",commandResultCount:"{count} Treffer",commandResults:"Ergebnisse",commandSelect:"zum Ausw\xE4hlen",loading:"L\xE4dt\u2026"});var Id=5,Eu=0;function Nd(r,e,t){return Fa(`${r.label} ${(r.keywords??[]).join(" ")}`,e,t)}var ts=class extends w{static shadowRootOptions={...w.shadowRootOptions,delegatesFocus:!0};static properties={items:{attribute:!1},search:{attribute:!1},query:{},recentKey:{attribute:"recent-key"},debounce:{type:Number},placeholder:{},emptyText:{attribute:"empty-text"},activeIndex:{state:!0},loading:{state:!0},results:{state:!0},recent:{state:!0}};key=`bk-cm-${++Eu}`;i18n=new C(this);groups=[];flat=[];timer;controller;constructor(){super(),this.items=[],this.query="",this.debounce=150,this.placeholder="",this.emptyText="",this.activeIndex=0,this.loading=!1,this.results=[],this.recent=[]}static styles=[x,I,_t,m`
    :host {
      display: flex; flex-direction: column; min-height: 0; overflow: hidden;
      /* Content role: no surface of its own; the container (bk-surface, the palette's modal surface) provides it. */
      background: var(--bk-command-menu-bg, transparent); color: var(--bk-command-menu-fg, var(--bk-text));
      border: var(--bk-command-menu-border, 0); border-radius: var(--bk-command-menu-radius, inherit);
      box-shadow: var(--bk-command-menu-shadow, none); font-family: var(--bk-font);
      --_bk-command-menu-search-h: var(--bk-command-menu-search-height, calc(var(--bk-space-12) + var(--bk-space-2)));
    }
    .search {
      display: flex; align-items: center; gap: var(--bk-space-3); flex: none;
      padding: 0 var(--bk-space-4); min-block-size: var(--_bk-command-menu-search-h); border-bottom: var(--bk-border-width) solid var(--bk-line);
    }
    .search > bk-icon { flex: none; color: var(--bk-text-muted); --bk-icon-size: var(--bk-icon-md); }
    input {
      flex: 1; min-width: 0; block-size: var(--_bk-command-menu-search-h); border: 0; padding: 0; background: transparent; color: inherit; outline: none;
      font: inherit; font-size: var(--bk-command-menu-input-size, var(--bk-type-lead));
    }
    input::placeholder { color: var(--bk-text-faint); opacity: 1; }
    input::-webkit-search-cancel-button { display: none; }
    .search bk-spinner { flex: none; color: var(--bk-text-muted); }

    .list {
      flex: 1 1 auto; min-height: 0; max-block-size: var(--bk-command-menu-max-height, min(var(--bk-popup-height-lg), 60vh));
      overflow: auto; overscroll-behavior: contain; padding: var(--bk-command-menu-padding, var(--bk-space-2));
      scroll-padding-block: var(--bk-space-8) var(--bk-space-2);
    }
    .list:empty { display: none; }
    [role="group"] { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--bk-listbox-option-spacing, var(--bk-row-spacing)); }
    [role="group"] + [role="group"] { margin-block-start: var(--bk-space-2); }
    /* Listbox rows (optionStyles); the highlighted option (aria-activedescendant, aria-selected) looks like a hovered one: the pointer moves the highlight. */
    .list {
      --_bk-opt-height: var(--bk-listbox-option-height, var(--bk-control-md));
      --_bk-opt-pad-block: var(--bk-listbox-row-pad, var(--bk-row-pad));
      --_bk-opt-hover: var(--bk-command-menu-option-hover-bg, var(--bk-listbox-option-hover-bg, var(--bk-hover)));
      --_bk-opt-active: var(--_bk-opt-hover);
      --_bk-opt-pressed: var(--bk-command-menu-option-pressed-bg, var(--bk-listbox-option-pressed-bg, var(--bk-pressed)));
      --_bk-opt-selected-fg: var(--bk-command-menu-fg, var(--bk-text));
      --_bk-opt-selected-bg: var(--_bk-opt-hover);
      --_bk-opt-selected-weight: var(--bk-weight-regular);
    }
    [role="option"].active .icon { color: currentColor; }
    [role="option"] .text { display: flex; align-items: baseline; gap: var(--bk-space-2); overflow: hidden; }
    [role="option"] .label { flex: none; max-inline-size: 100%; white-space: nowrap; }
    [role="option"] .description { flex: 1; min-width: 0; white-space: nowrap; font-size: var(--bk-type-small); }
    mark { background: none; color: var(--bk-command-menu-match-color, var(--bk-accent-text)); font-weight: var(--bk-weight-semibold); }
    .end { flex: none; display: flex; align-items: center; gap: var(--bk-space-2); color: var(--bk-text-muted); }
    .end bk-icon { --bk-icon-size: var(--bk-icon-sm); visibility: hidden; }
    [role="option"].active .end bk-icon { visibility: inherit; }

    .empty {
      display: flex; flex-direction: column; align-items: center; gap: var(--bk-space-2);
      padding: var(--bk-space-8) var(--bk-space-4); text-align: center; color: var(--bk-text-muted); font-size: var(--bk-type-body);
    }
    .footer {
      display: flex; flex-wrap: wrap; align-items: center; gap: var(--bk-space-2) var(--bk-space-4); flex: none;
      padding: var(--bk-space-2) var(--bk-space-4); border-top: var(--bk-command-menu-footer-border, 0);
      background: var(--bk-command-menu-footer-bg, var(--bk-layer-sunken-bg)); color: var(--bk-text-muted); font-size: var(--bk-text-xs);
    }
    .footer span { display: inline-flex; align-items: center; gap: var(--bk-space-1); }
    @media (forced-colors: active) { mark { color: Highlight; } .footer { border-top: var(--bk-border-width) solid CanvasText; } }
  `];connectedCallback(){super.connectedCallback(),this.loadRecent()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.timer),this.controller?.abort()}focus(e){let t=this.input;if(!t){this.updateComplete.then(()=>this.input&&this.focus(e));return}t.focus(e),t.select()}reset(){this.query="",this.activeIndex=0}get visibleItems(){return[...this.flat]}t(e,t={}){return this.i18n.t(e,t)}stored=new X(this,()=>this.recentKey&&`command-menu:${this.recentKey}`,{onChange:()=>this.loadRecent()});loadRecent(){if(!this.recentKey){this.recent=[];return}let e=this.stored.value;this.recent=Array.isArray(e)?e.filter(t=>t&&typeof t.id=="string"&&typeof t.label=="string").slice(0,Id):[]}remember(e){if(!this.recentKey)return;let{id:t,label:a,group:i,icon:o,description:s,href:l,shortcut:d,keywords:h}=e,p=[{id:t,label:a,group:i,icon:o,description:s,href:l,shortcut:d,keywords:h},...this.recent.filter(u=>u.id!==t)].slice(0,Id);this.recent=p,this.stored.set(p)}willUpdate(e){e.has("recentKey")&&this.loadRecent(),(e.has("query")||e.has("search"))&&this.scheduleSearch(),(e.has("query")||e.has("items")||e.has("results")||e.has("recent"))&&this.compute(e.has("query"))}compute(e){let t=this.query.trim(),a=new Map,i=[],o=new Set,s=(d,h)=>{if(o.has(h.id))return;o.add(h.id);let p=a.get(d);p||a.set(d,p=[]),p.push({item:h,index:-1})};if(!t&&this.recentKey){let d=new Map(this.items.map(h=>[h.id,h]));for(let h of this.recent)s("\0recent",{...d.get(h.id)??h})}for(let d of this.items)Nd(d,t,this.i18n.locale)&&s(d.group??"",d);if(t)for(let d of this.results)s(d.group??"",d);let l=[...a.keys()].sort((d,h)=>Fd(d)-Fd(h));this.groups=l.map(d=>{let h=a.get(d);for(let p of h)p.index=i.length,i.push(p.item);return{label:d==="\0recent"?this.t("commandRecent"):d,rows:h}}),this.flat=i,(e||this.activeIndex>=i.length)&&(this.activeIndex=0)}scheduleSearch(){clearTimeout(this.timer),this.controller?.abort();let e=this.query.trim();if(!this.search||!e){this.results=[],this.loading=!1;return}this.loading=!0,this.timer=setTimeout(()=>this.runSearch(e),Math.max(0,this.debounce))}async runSearch(e){let t=this.controller=new AbortController;try{let a=await this.search(e,t.signal);if(t.signal.aborted)return;this.results=Array.isArray(a)?a:[]}catch{if(t.signal.aborted)return;this.results=[]}this.loading=!1}get input(){return this.renderRoot?.querySelector("input")??null}updated(e){(e.has("activeIndex")||e.has("query")||e.has("results"))&&Le(this.renderRoot.querySelector(`#${this.key}-opt-${this.activeIndex}`),this)}run(e){let t=this.flat[e];t&&M(this,"select",{item:t},!0)&&(this.remember(t),t.href&&location.assign(t.href))}move(e){let t=this.flat.length;t&&(this.activeIndex=(e+t)%t)}onKeydown(e){if(e.isComposing)return;let t=this.flat.length;switch(e.key){case"ArrowDown":this.move(this.activeIndex+1);break;case"ArrowUp":this.move(this.activeIndex-1);break;case"PageDown":this.activeIndex=Math.min(t-1,this.activeIndex+8);break;case"PageUp":this.activeIndex=Math.max(0,this.activeIndex-8);break;case"Home":case"End":if(e.shiftKey||!t)return;this.activeIndex=e.key==="Home"?0:t-1;break;case"Enter":this.run(this.activeIndex);break;default:return}e.preventDefault()}onInput(e){this.query=e.target.value}highlight(e){let t=this.query.trim().split(/\s+/).filter(Boolean);if(!t.length)return e;let a=t.flatMap(l=>Yr(e,l,this.i18n.locale)??[]);if(!a.length)return e;a.sort((l,d)=>l[0]-d[0]);let i=[];for(let l of a){let d=i[i.length-1];d&&l[0]<=d[1]?d[1]=Math.max(d[1],l[1]):i.push([...l])}let o=[],s=0;for(let[l,d]of i)o.push(e.slice(s,l),n`<mark>${e.slice(l,d)}</mark>`),s=d;return o.push(e.slice(s)),o}renderOption(e){let{item:t,index:a}=e,i=a===this.activeIndex;return n`<div role="option" part="option" id="${this.key}-opt-${a}" class=${i?"active":""}
        aria-selected=${i?"true":"false"}
        @click=${()=>this.run(a)} @mousemove=${()=>this.activeIndex!==a&&(this.activeIndex=a)}>
      ${t.icon?n`<bk-icon class="icon" name=${t.icon}></bk-icon>`:c}
      <span class="text"><span class="label">${this.highlight(t.label)}</span>${t.description?n`<span class="description" part="description">${t.description}</span>`:c}</span>
      <span class="end">
        ${t.shortcut?n`<bk-kbd size="sm" keys=${t.shortcut}></bk-kbd>`:c}
        <bk-icon name=${t.href?"arrow-forward":"chevron-right"}></bk-icon>
      </span>
    </div>`}render(){let e=`${this.key}-list`,t=this.flat.length,a=this.query.trim(),i=!t,o=this.emptyText||(a?this.t("commandNoResultsFor",{query:a}):this.t("commandNoResults")),s=this.placeholder||this.t("commandPlaceholder");return n`<div class="search" part="search">
        <bk-icon name="search"></bk-icon>
        <input part="input" type="text" role="combobox" autocomplete="off" spellcheck="false" enterkeyhint="go"
          aria-expanded=${t?"true":"false"} aria-controls=${e} aria-autocomplete="list"
          aria-activedescendant=${t?`${this.key}-opt-${this.activeIndex}`:c}
          aria-label=${s} placeholder=${s}
          .value=${this.query} @input=${this.onInput} @keydown=${this.onKeydown}>
        ${this.loading?n`<bk-spinner size="sm" label=${this.t("loading")}></bk-spinner>`:c}
      </div>
      <div class="list" part="listbox" role="listbox" id=${e} aria-label=${this.t("commandResults")} aria-busy=${this.loading?"true":c} ?hidden=${i}
          @mousedown=${l=>l.preventDefault()}>
        ${this.groups.map((l,d)=>l.label?n`<div role="group" aria-labelledby="${this.key}-g-${d}">
              <div class="group-label" part="group" id="${this.key}-g-${d}" role="presentation">${l.label}</div>
              ${l.rows.map(h=>this.renderOption(h))}
            </div>`:n`<div role="group">${l.rows.map(h=>this.renderOption(h))}</div>`)}
      </div>
      <div class="empty" part="empty" ?hidden=${!i||this.loading&&!t}>
        <slot name="empty">${o}</slot>
      </div>
      <div class="empty" part="empty" ?hidden=${!(i&&this.loading)}>${this.t("loading")}</div>
      <div class="sr-only" role="status">${a&&!this.loading?t?this.t("commandResultCount",{count:t}):o:""}</div>
      <div class="footer" part="footer" aria-hidden="true">
        <slot name="footer">
          <span><bk-kbd size="sm">↑</bk-kbd><bk-kbd size="sm">↓</bk-kbd>${this.t("commandNavigate")}</span>
          <span><bk-kbd size="sm">↵</bk-kbd>${this.t("commandSelect")}</span>
          <slot name="hints"></slot>
        </slot>
      </div>`}};function Fd(r){return r==="\0recent"?0:r===""?1:2}g("bk-command-menu",ts);S("de","components/bk-command-palette",{close:"Schlie\xDFen",commandClose:"zum Schlie\xDFen",commandPalette:"Befehlspalette",dialog:"Dialog",menu:"Men\xFC",openCommandPalette:"Befehlspalette \xF6ffnen"});var qu=0,as=class extends w{static properties={open:{type:Boolean,reflect:!0},items:{attribute:!1},search:{attribute:!1},query:{},shortcut:{},recentKey:{attribute:"recent-key"},debounce:{type:Number},label:{},placeholder:{},emptyText:{attribute:"empty-text"}};shortcutId=`command-palette-${++qu}`;i18n=new C(this);unregister;stopShortcut;children$=q(()=>this.requestUpdate());constructor(){super(),this.open=!1,this.items=[],this.query="",this.shortcut="Mod+K",this.debounce=150,this.label="",this.placeholder="",this.emptyText=""}static styles=[x,m`
    :host {
      display: contents;
      --_bk-command-palette-bg: var(--bk-command-palette-bg, var(--bk-dialog-bg, var(--bk-layer-modal-bg)));
      --_bk-command-palette-border: var(--bk-command-palette-border, var(--bk-dialog-border, var(--bk-border-width) solid var(--bk-layer-modal-border)));
      --_bk-command-palette-radius: var(--bk-command-palette-radius, var(--bk-dialog-radius, var(--bk-radius-xl)));
      --_bk-command-palette-shadow: var(--bk-command-palette-shadow, var(--bk-dialog-shadow, var(--bk-layer-modal-shadow)));
      --_bk-command-palette-backdrop: var(--bk-command-palette-backdrop, var(--bk-dialog-backdrop, var(--bk-scrim)));
    }
    bk-dialog {
      --bk-dialog-width: var(--bk-command-palette-width, 640px);
      --bk-dialog-margin: var(--bk-command-palette-top, 12vh) auto auto;
      --bk-dialog-max-height: calc(100dvh - var(--bk-command-palette-top, 12vh) - var(--bk-space-4));
      --bk-dialog-bg: var(--_bk-command-palette-bg);
      --bk-dialog-fg: var(--bk-command-palette-fg, var(--bk-text));
      --bk-dialog-border: var(--_bk-command-palette-border);
      --bk-dialog-radius: var(--_bk-command-palette-radius);
      --bk-dialog-shadow: var(--_bk-command-palette-shadow);
      --bk-dialog-backdrop: var(--_bk-command-palette-backdrop);
    }
    bk-command-menu {
      --bk-command-menu-bg: transparent;
      --bk-command-menu-border: 0;
      --bk-command-menu-radius: 0;
      --bk-command-menu-shadow: none;
    }
    .hint { display: inline-flex; align-items: center; gap: var(--bk-space-1); }
  `];connectedCallback(){super.connectedCallback(),this.bindShortcut(),this.children$.observe(this,{childList:!0})}disconnectedCallback(){super.disconnectedCallback(),this.unbindShortcut(),this.children$.disconnect()}show(){this.open=!0}close(){this.open=!1}toggle(e){this.open=e??!this.open}get menu(){return this.renderRoot?.querySelector("bk-command-menu")??null}get dialogEl(){return this.renderRoot?.querySelector("bk-dialog")??null}get visibleItems(){return this.menu?.visibleItems??[]}async getUpdateComplete(){let e=await super.getUpdateComplete();return await this.dialogEl?.updateComplete,await this.menu?.updateComplete,e}bindShortcut(){this.unbindShortcut(),!(!this.shortcut||this.shortcut==="none")&&(this.unregister=Wt([{id:this.shortcutId,keys:this.shortcut,label:this.label||this.i18n.t("openCommandPalette"),global:!0}]),this.stopShortcut=jt(this.shortcutId,()=>this.toggle()))}unbindShortcut(){this.stopShortcut?.(),this.unregister?.(),this.stopShortcut=this.unregister=void 0}updated(e){let t=a=>e.has(a)&&e.get(a)!==void 0;(t("shortcut")||t("label"))&&this.bindShortcut()}onDialogOpen(e){e.target===e.currentTarget&&(this.menu?.focus(),Z(this,"open"))}onDialogClose(e){if(e.target!==e.currentTarget)return;this.open&&(this.open=!1);let t=this.menu;t&&(t.reset(),t.query=this.query),Z(this,"close")}onSelect(e){queueMicrotask(()=>{e.defaultPrevented||this.close()})}has(e){return!!T(this)?.querySelector(`:scope > [slot="${e}"]`)}render(){return n`<bk-dialog bare sheet="never" exportparts="dialog" heading=${this.label||this.i18n.t("commandPalette")} .open=${this.open}
        @open=${this.onDialogOpen} @close=${this.onDialogClose}>
      <bk-command-menu part="menu" autofocus exportparts="search, input, listbox, group, option, empty, footer"
          .items=${this.items} .search=${this.search} .query=${this.query} recent-key=${this.recentKey??c}
          .debounce=${this.debounce} .placeholder=${this.placeholder} .emptyText=${this.emptyText} @select=${this.onSelect}>
        ${this.has("empty")?n`<slot name="empty" slot="empty"></slot>`:c}
        ${this.has("footer")?n`<slot name="footer" slot="footer"></slot>`:c}
        <span class="hint" slot="hints"><bk-kbd size="sm" keys="Escape"></bk-kbd>${this.i18n.t("commandClose")}</span>
      </bk-command-menu>
    </bk-dialog>`}};g("bk-command-palette",as);S("de","components/bk-drawer",{cancel:"Abbrechen",dialog:"Dialog",resizeSheet:"Ziehen oder tippen, um die Gr\xF6\xDFe zu \xE4ndern. Nach unten ziehen, um zu schlie\xDFen."});var Ru=8,rs=class extends xt{static properties={...Object.fromEntries(Object.entries(xt.properties).filter(([e])=>!["floating","resizable","persistKey","moveLabel","resizeLabel","sheet"].includes(e))),placement:{reflect:!0,useDefault:!0},swipe:{type:Boolean,reflect:!0}};i18nDrawer=new C(this);handle;detents=[];sheetHeight=0;drag;constructor(){super(),this.placement="end",this.swipe=!1}get nonModal(){return!1}get sheetAllowed(){return!1}get sheetOn(){return this.swipe&&this.placement==="bottom"}static styles=[...xt.styles,m`
    :host { --_bk-drawer-size: var(--bk-drawer-size, var(--bk-drawer-size-md)); --_bk-drawer-r: var(--bk-drawer-radius, var(--bk-radius-xl)); }
    :host([size="sm"]) { --_bk-drawer-size: var(--bk-drawer-size, var(--bk-drawer-size-sm)); }
    :host([size="lg"]) { --_bk-drawer-size: var(--bk-drawer-size, var(--bk-drawer-size-lg)); }
    :host([size="full"]) { --_bk-drawer-size: 100vmax; } /* capped to the viewport below */

    dialog {
      --_bk-drawer-from: 100% 0;
      margin: 0; max-width: none; max-height: none; border-radius: 0;
      opacity: 1; scale: 1; translate: var(--_bk-drawer-from);
      transition: translate var(--bk-duration) var(--bk-ease),
        overlay var(--bk-duration) allow-discrete, display var(--bk-duration) allow-discrete;
    }
    dialog[open] { opacity: 1; scale: 1; translate: 0 0; }
    @starting-style { dialog[open] { opacity: 1; scale: 1; translate: var(--_bk-drawer-from); } }

    :host([placement="start"]) dialog, :host(:is([placement="end"], :not([placement]))) dialog {
      width: min(var(--_bk-drawer-size), 100%); height: 100dvh; inset-block: 0;
    }
    /* Safe areas: the drawer pads itself on the edge it touches, so content never sits under a notch or a home bar. */
    :host(:is([placement="end"], :not([placement]))) dialog { padding-inline-end: var(--bk-safe-end); }
    :host([placement="start"]) dialog { padding-inline-start: var(--bk-safe-start); }
    :host(:is([placement="end"], :not([placement])):dir(rtl)) dialog { padding-inline-end: var(--bk-safe-start); }
    :host([placement="start"]:dir(rtl)) dialog { padding-inline-start: var(--bk-safe-end); }
    :host([placement="top"]) dialog { padding-block-start: var(--bk-safe-top); }
    :host([placement="bottom"]) dialog { padding-block-end: var(--bk-safe-bottom); }
    :host(:is([placement="end"], :not([placement]))) dialog {
      inset-inline: auto 0; border-start-start-radius: var(--_bk-drawer-r); border-end-start-radius: var(--_bk-drawer-r);
    }
    :host([placement="start"]) dialog {
      --_bk-drawer-from: -100% 0;
      inset-inline: 0 auto; border-start-end-radius: var(--_bk-drawer-r); border-end-end-radius: var(--_bk-drawer-r);
    }
    :host(:is([placement="end"], :not([placement])):dir(rtl)) dialog { --_bk-drawer-from: -100% 0; }
    :host([placement="start"]:dir(rtl)) dialog { --_bk-drawer-from: 100% 0; }

    :host([placement="top"]) dialog, :host([placement="bottom"]) dialog {
      width: 100%; height: min(var(--_bk-drawer-size), 100dvh); inset-inline: 0;
    }
    :host([placement="bottom"]) dialog {
      --_bk-drawer-from: 0 100%;
      inset-block: auto 0; border-start-start-radius: var(--_bk-drawer-r); border-start-end-radius: var(--_bk-drawer-r);
    }
    :host([placement="top"]) dialog {
      --_bk-drawer-from: 0 -100%;
      inset-block: 0 auto; border-end-start-radius: var(--_bk-drawer-r); border-end-end-radius: var(--_bk-drawer-r);
    }

    /* The bottom sheet: the handle, and a height that follows the gesture. */
    :host([swipe][placement="bottom"]) dialog {
      transition: translate var(--bk-duration) var(--bk-ease), height var(--bk-duration) var(--bk-ease),
        overlay var(--bk-duration) allow-discrete, display var(--bk-duration) allow-discrete;
    }
    :host([swipe][placement="bottom"]) dialog.dragging { transition: translate var(--bk-duration) var(--bk-ease), overlay var(--bk-duration) allow-discrete, display var(--bk-duration) allow-discrete; }
    .handle {
      flex: none; display: grid; place-items: center; min-block-size: var(--bk-target-min); cursor: grab; touch-action: none; user-select: none;
      -webkit-tap-highlight-color: transparent;
    }
    .handle[hidden] { display: none; }
    .handle::before {
      content: ""; inline-size: var(--bk-drawer-handle-width, var(--bk-space-10)); block-size: var(--bk-drawer-handle-height, var(--bk-space-1));
      border-radius: var(--bk-radius-full); background: var(--bk-drawer-handle-color, var(--bk-line-strong));
    }
    .handle:focus { outline: none; }
    .handle:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }
    dialog.dragging .handle { cursor: grabbing; }
    :host([swipe][placement="bottom"]) .header { touch-action: none; }
    /* Reads --bk-drawer-detents as px: grid tracks resolve lengths and percentages. */
    .probe { position: fixed; inset: 0 auto auto 0; inline-size: 0; block-size: 100dvh; display: grid; visibility: hidden; pointer-events: none; grid-template-rows: var(--bk-drawer-detents, 50% 90%); }
    @media (prefers-reduced-motion: reduce) {
      :host([swipe][placement="bottom"]) dialog { transition: translate var(--bk-duration) var(--bk-ease), overlay var(--bk-duration) allow-discrete, display var(--bk-duration) allow-discrete; }
    }
  `];readDetents(){let e=this.renderRoot.querySelector(".probe"),t=e?getComputedStyle(e).gridTemplateRows.split(" ").map(parseFloat).filter(a=>a>0):[];return this.detents=(t.length?t:[innerHeight/2]).map(a=>Math.min(a,innerHeight)).sort((a,i)=>a-i),this.detents}get sheetDialog(){return this.renderRoot.querySelector("dialog")}setSheet(e){this.sheetHeight=e,this.sheetDialog?.style.setProperty("height",`${e}px`),this.handle?.setAttribute("aria-valuenow",String(Math.round(e/innerHeight*100)))}render(){return n`${super.render()}<div class="probe" aria-hidden="true"></div>`}updated(e){if(super.updated(e),this.handle?.setAttribute("aria-label",this.i18nDrawer.t("resizeSheet")),!(e.has("swipe")||e.has("placement")||e.has("open")))return;let t=this.sheetDialog;if(t){if(!this.handle){let a=document.createElement("div");a.className="handle",a.setAttribute("part","handle"),a.setAttribute("role","separator"),a.setAttribute("aria-orientation","horizontal"),a.setAttribute("aria-valuemin","0"),a.setAttribute("aria-valuemax","100"),a.tabIndex=0,a.addEventListener("pointerdown",i=>this.onDown(i)),a.addEventListener("keydown",i=>this.onHandleKey(i)),this.handle=a,t.prepend(a),t.querySelector(".header")?.addEventListener("pointerdown",i=>this.onDown(i))}if(this.handle.hidden=!this.sheetOn,this.handle.setAttribute("aria-label",this.i18nDrawer.t("resizeSheet")),!this.sheetOn){t.style.removeProperty("height");return}this.open&&(e.has("open")||e.has("swipe")||e.has("placement"))&&this.setSheet(this.readDetents()[0])}}onDown(e){if(!this.sheetOn||e.button!==0||this.drag||e.target.closest?.("button, bk-button, a, input"))return;let t=this.sheetDialog;this.readDetents(),this.drag={id:e.pointerId,y:e.clientY,h:this.sheetHeight||t.offsetHeight,moves:[{t:e.timeStamp,y:e.clientY}],onHandle:e.currentTarget===this.handle},t.classList.add("dragging");let a=o=>{let s=this.drag;if(!s||o.pointerId!==s.id)return;s.moves.push({t:o.timeStamp,y:o.clientY}),s.moves.length>6&&s.moves.shift();let l=this.detents[this.detents.length-1];this.setSheet(Math.max(0,Math.min(l,s.h-(o.clientY-s.y))))},i=o=>{let s=this.drag;!s||o.pointerId!==s.id||(window.removeEventListener("pointermove",a),window.removeEventListener("pointerup",i),window.removeEventListener("pointercancel",i),this.drag=void 0,t.classList.remove("dragging"),s.onHandle&&o.type==="pointerup"&&s.moves.every(l=>Math.abs(l.y-s.y)<Ru)?this.step():this.release(s.moves))};window.addEventListener("pointermove",a),window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i)}step(){let e=this.detents,t=e.reduce((a,i,o)=>Math.abs(i-this.sheetHeight)<Math.abs(e[a]-this.sheetHeight)?o:a,0);this.setSheet(e[(t+1)%e.length])}release(e){let t=e[0],a=e[e.length-1],i=a.t-t.t>=16?(a.y-t.y)/(a.t-t.t):0,o=this.sheetHeight-i*120,s=this.detents[0];if(o<s/2&&this.dismissible&&Z(this,"cancel",!0)){this.close("swipe");return}let l=this.detents.reduce((d,h)=>Math.abs(h-o)<Math.abs(d-o)?h:d);this.setSheet(l)}onHandleKey(e){if(!this.sheetOn)return;let t=this.readDetents(),a=t.reduce((o,s,l)=>Math.abs(s-this.sheetHeight)<Math.abs(t[o]-this.sheetHeight)?l:o,0),i=e.key==="ArrowUp"?Math.min(t.length-1,a+1):e.key==="ArrowDown"?Math.max(0,a-1):e.key==="Home"?0:e.key==="End"?t.length-1:-1;i<0||(e.preventDefault(),this.setSheet(t[i]))}};g("bk-drawer",rs);function Yt(r){let e=T(r);if(e){let t=Array.from(e.children).filter(a=>a.getAttribute("slot")==="heading").map(a=>a.textContent??"").join(" ").replace(/\s+/g," ").trim();if(t)return t}return r.heading}var is=class extends w{static properties={icon:{},tone:{reflect:!0,useDefault:!0},hue:{reflect:!0},variant:{reflect:!0,useDefault:!0},size:{reflect:!0,useDefault:!0},label:{}};internals;slots=new A(this);constructor(){super(),this.tone="neutral",this.variant="soft",this.size="md",this.internals=this.attachInternals()}static styles=[x,Ht,m`
    :host {
      --_bk-icon-tile-s: var(--bk-icon-tile-size, var(--bk-control-md)); --_bk-icon-tile-i: var(--bk-icon-tile-icon-size, var(--bk-icon-md));
      --_bk-icon-tile-soft: var(--bk-accent-soft); --_bk-icon-tile-text: var(--bk-accent-text); --_bk-icon-tile-solid: var(--bk-accent-solid); --_bk-icon-tile-fill: var(--bk-accent-fill); --_bk-icon-tile-on: var(--bk-on-accent);
      display: inline-grid; place-items: center; flex: none; vertical-align: middle;
      inline-size: var(--_bk-icon-tile-s); block-size: var(--_bk-icon-tile-s); border: var(--bk-border-width) solid var(--bk-icon-tile-border, transparent); border-radius: var(--bk-icon-tile-radius, var(--bk-radius-md));
      background: var(--bk-icon-tile-bg, var(--_bk-icon-tile-soft)); color: var(--bk-icon-tile-fg, var(--_bk-icon-tile-text));
      font-weight: var(--bk-weight-semibold); --bk-icon-size: var(--_bk-icon-tile-i);
    }
    :host([size="sm"]) { --_bk-icon-tile-s: var(--bk-icon-tile-size, var(--bk-control-sm)); --_bk-icon-tile-i: var(--bk-icon-tile-icon-size, var(--bk-icon-sm)); }
    :host([size="lg"]) { --_bk-icon-tile-s: var(--bk-icon-tile-size, var(--bk-control-lg)); --_bk-icon-tile-i: var(--bk-icon-tile-icon-size, var(--bk-icon-lg)); }
    :host([variant="solid"]) { background: var(--bk-icon-tile-bg, var(--_bk-icon-tile-fill, var(--_bk-icon-tile-solid))); background-origin: border-box; color: var(--bk-icon-tile-fg, var(--_bk-icon-tile-on)); }
    :host([variant="outline"]) { background: var(--bk-icon-tile-bg, transparent); border-color: var(--bk-icon-tile-border, var(--bk-line)); }
    :host(:is([tone="neutral"], :not([tone]))) { --_bk-icon-tile-fill: initial; --_bk-icon-tile-soft: var(--bk-surface-3); --_bk-icon-tile-text: var(--bk-text-muted); --_bk-icon-tile-solid: var(--bk-neutral-solid); --_bk-icon-tile-on: var(--bk-on-neutral); }
    :host([tone="info"]) { --_bk-icon-tile-fill: initial; --_bk-icon-tile-soft: var(--bk-info-soft); --_bk-icon-tile-text: var(--bk-info-text); --_bk-icon-tile-solid: var(--bk-info-solid); --_bk-icon-tile-on: var(--bk-on-info); }
    :host([tone="success"]) { --_bk-icon-tile-fill: initial; --_bk-icon-tile-soft: var(--bk-success-soft); --_bk-icon-tile-text: var(--bk-success-text); --_bk-icon-tile-solid: var(--bk-success-solid); --_bk-icon-tile-on: var(--bk-on-success); }
    :host([tone="warning"]) { --_bk-icon-tile-fill: initial; --_bk-icon-tile-soft: var(--bk-warning-soft); --_bk-icon-tile-text: var(--bk-warning-text); --_bk-icon-tile-solid: var(--bk-warning-solid); --_bk-icon-tile-on: var(--bk-on-warning); }
    :host([tone="danger"]) { --_bk-icon-tile-fill: initial; --_bk-icon-tile-soft: var(--bk-danger-soft); --_bk-icon-tile-text: var(--bk-danger-text); --_bk-icon-tile-solid: var(--bk-danger-solid); --_bk-icon-tile-on: var(--bk-on-danger); }
    :host([tone="attention"]) { --_bk-icon-tile-fill: initial; --_bk-icon-tile-soft: var(--bk-attention-soft); --_bk-icon-tile-text: var(--bk-attention-text); --_bk-icon-tile-solid: var(--bk-attention-solid); --_bk-icon-tile-on: var(--bk-on-attention); }
    ${Bt} { --_bk-icon-tile-fill: initial; --_bk-icon-tile-soft: var(--_bk-hue-soft); --_bk-icon-tile-text: var(--_bk-hue-text); --_bk-icon-tile-solid: var(--_bk-hue-solid); --_bk-icon-tile-on: var(--_bk-hue-on); }
    @media (forced-colors: active) { :host { border-color: CanvasText; } }
  `];willUpdate(e){e.has("label")&&(this.internals.role=this.label?"img":null,this.internals.ariaLabel=this.label||null,this.internals.ariaHidden=this.label?null:"true")}render(){return Ft(this.slots,this.icon?n`<bk-icon name=${this.icon}></bk-icon>`:c)}};g("bk-icon-tile",is);var os=class extends w{static properties={icon:{},heading:{},level:{type:Number},variant:{reflect:!0,useDefault:!0},size:{reflect:!0,useDefault:!0}};get headingText(){return Yt(this)}constructor(){super(),this.heading="",this.level=2,this.variant="plain",this.size="md"}static styles=[x,m`
    /* In a container with room to spare (a flex column: a pane, a panel body) it sits in the middle. */
    :host {
      display: block; margin-block: auto;
      --_bk-empty-state-pad: var(--bk-space-10); --_bk-empty-state-gap: var(--bk-space-3);
      --_bk-empty-state-icon: var(--bk-icon-lg); --_bk-empty-state-tile: calc(2 * var(--bk-icon-lg));
      --_bk-empty-state-heading: var(--bk-type-lead); --_bk-empty-state-body: var(--bk-type-body);
    }
    :host([size="sm"]) {
      --_bk-empty-state-pad: var(--bk-space-6); --_bk-empty-state-gap: var(--bk-space-2);
      --_bk-empty-state-icon: var(--bk-icon-md); --_bk-empty-state-tile: calc(2 * var(--bk-icon-md));
      --_bk-empty-state-heading: var(--bk-type-body);
    }
    :host([size="lg"]) {
      --_bk-empty-state-pad: var(--bk-space-16) var(--bk-space-6); --_bk-empty-state-gap: var(--bk-space-4);
      --_bk-empty-state-icon: round(calc(1.5 * var(--bk-icon-lg)), 2px); --_bk-empty-state-tile: var(--bk-space-16);
      --_bk-empty-state-heading: var(--bk-type-h2); --_bk-empty-state-body: var(--bk-type-lead);
    }
    .wrap {
      display: flex; flex-direction: column; align-items: center; text-align: center; gap: var(--bk-empty-state-gap, var(--_bk-empty-state-gap));
      padding: var(--bk-empty-state-padding, var(--_bk-empty-state-pad)); color: var(--bk-text);
    }
    :host([variant="dashed"]) .wrap { border: 1.5px dashed var(--bk-empty-state-border, var(--bk-line-mid)); border-radius: var(--bk-empty-state-radius, var(--bk-radius-lg)); }
    /* A neutral icon tile, as a circle */
    .icon {
      margin-bottom: var(--bk-space-1);
      --bk-icon-tile-size: var(--bk-empty-state-icon-size, var(--_bk-empty-state-tile));
      --bk-icon-tile-icon-size: var(--_bk-empty-state-icon);
      --bk-icon-tile-radius: var(--bk-radius-full);
      --bk-icon-tile-bg: var(--bk-empty-state-icon-bg, var(--bk-surface-2));
      --bk-icon-tile-fg: var(--bk-empty-state-icon-color, var(--bk-text-muted));
    }
    .heading, ::slotted([slot="heading"]) { margin: 0; font-size: var(--bk-empty-state-heading-font-size, var(--_bk-empty-state-heading)); font-weight: var(--bk-weight-heading, var(--bk-weight-semibold)); ${Te} line-height: var(--bk-line-height-heading); }
    .body { max-width: var(--bk-empty-state-max-width, 42ch); color: var(--bk-text-muted); font-size: var(--bk-empty-state-body-font-size, var(--_bk-empty-state-body)); line-height: var(--bk-line-height-body); }
    .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--bk-space-cluster); margin-top: var(--bk-space-2); }
  `];slots=new A(this);render(){return n`<div class="wrap" part="base">
      <slot name="icon">${this.icon?n`<bk-icon-tile class="icon" part="icon" tone="neutral" icon=${this.icon}></bk-icon-tile>`:c}</slot>
      <slot name="heading">${this.heading?n`<div class="heading" part="heading" role="heading" aria-level=${this.level}>${this.heading}</div>`:c}</slot>
      <div class="body" part="body" ?hidden=${!this.slots.has()}><slot></slot></div>
      <div class="actions" part="actions" ?hidden=${!this.slots.has("actions")}><slot name="actions"></slot></div>
    </div>`}};g("bk-empty-state",os);var ss=class extends w{static properties={label:{},wide:{type:Boolean,reflect:!0}};constructor(){super(),this.label="",this.wide=!1,this.attachInternals().role="listitem"}static styles=[x,m`
    :host {
      display: grid; align-content: start; min-width: 0;
      row-gap: var(--bk-facts-item-gap, var(--bk-space-1)); grid-column: var(--_bk-facts-span, auto);
      grid-template-columns: var(--_bk-facts-subgrid, none);
      padding-block: var(--_bk-facts-pad, 0px); align-items: baseline;
    }
    /* A long word (a German compound) breaks inside the label column: hyphens in the language of the page, else anywhere. */
    .label { grid-area: var(--_bk-facts-label-area, auto); min-inline-size: 0; padding-inline-end: var(--_bk-facts-col-gap, 0px); hyphens: auto; overflow-wrap: anywhere; }
    .actions { grid-area: var(--_bk-facts-actions-area, auto); display: inline-flex; flex-wrap: wrap; align-items: center; gap: var(--bk-space-cluster); justify-self: start; }
    .actions:not([hidden]) { margin-inline-start: var(--_bk-facts-col-gap, 0px); }
    .actions[hidden] { display: none; }
    :host([data-type="number"]) .value { text-align: end; font-variant-numeric: tabular-nums; }
    :host([wide]) { grid-column: 1 / -1; }
    .label { font-size: var(--bk-facts-item-label-size, var(--bk-label-size, var(--bk-text-xs))); font-weight: var(--bk-label-weight, inherit); text-transform: var(--bk-label-transform, none); letter-spacing: var(--bk-label-tracking, normal); line-height: var(--bk-line-height-heading); font-family: var(--bk-font-label, inherit); color: var(--bk-facts-item-label-fg, var(--bk-label-color, var(--bk-text-muted))); }
    .value { grid-area: var(--_bk-facts-value-area, auto); min-width: 0; font-size: var(--bk-facts-item-value-size, var(--bk-type-body)); line-height: var(--bk-line-height-body); color: var(--bk-facts-item-value-fg, var(--bk-text)); overflow-wrap: break-word; }
  `];slots=new A(this);render(){return n`<div class="label" part="label"><slot name="label">${this.label}</slot></div>
      <div class="value" part="value"><slot></slot></div>
      <div class="actions" part="actions" ?hidden=${!this.slots.has("actions")}><slot name="actions"></slot></div>`}};g("bk-facts-item",ss);var ns=class extends w{static properties={min:{reflect:!0},layout:{reflect:!0,useDefault:!0}};constructor(){super(),this.layout="columns",this.attachInternals().role="list"}static styles=[x,m`
    :host {
      display: grid; min-width: 0;
      gap: var(--bk-facts-gap-block, var(--bk-space-4)) var(--bk-facts-gap-inline, var(--bk-space-5));
      grid-template-columns: repeat(auto-fit, minmax(min(var(--_bk-facts-min, var(--bk-facts-min, 160px)), 100%), 1fr));
    }
    /* One grid for all rows: the label column is as wide as the widest label, up to --bk-facts-label-width, and never
       leaves less than --bk-facts-rows-min for the value. Each item spans the columns as a subgrid: label, value, actions. */
    :host([layout="rows"]) { display: block; container-type: inline-size; }
    .rows { display: contents; }
    :host([layout="rows"]) .rows {
      display: grid;
      grid-template-columns: fit-content(max(min(var(--bk-facts-label-width, 60%), calc(100% - var(--bk-facts-rows-min, var(--bk-measure-min)))), var(--bk-measure-min) / 2)) minmax(0, 1fr) auto;
      column-gap: 0; row-gap: 0;
    }
    /* Private variables inherit into the items; an item reads them to lay out its row. */
    :host([layout="rows"]) ::slotted(bk-facts-item) {
      --_bk-facts-subgrid: subgrid; --_bk-facts-span: 1 / -1;
      --_bk-facts-col-gap: var(--bk-facts-gap-inline, var(--bk-space-5));
      --_bk-facts-pad: var(--bk-facts-row-gap, var(--bk-space-3));
    }
    :host([layout="rows"]) ::slotted(bk-facts-item:not(:first-child)) { border-block-start: var(--bk-border-width) solid var(--bk-facts-row-divider, var(--bk-line)); }
    /* A narrow list: the label and the actions share the first line, the value takes the line below at full width.
       A container query cannot read a token, so the breakpoint is fixed. */
    @container (inline-size < 24rem) {
      .rows { grid-template-columns: minmax(0, 1fr) auto !important; }
      ::slotted(bk-facts-item) { --_bk-facts-label-area: 1 / 1; --_bk-facts-actions-area: 1 / 2; --_bk-facts-value-area: 2 / 1 / 3 / -1; }
    }
  `];updated(){ae(this,{"--_bk-facts-min":Pr(this.min)?`var(--bk-width-${this.min})`:""})}render(){return n`<div class="rows"><slot></slot></div>`}};g("bk-facts",ns);var ls=class extends w{static properties={placement:{reflect:!0,useDefault:!0},contained:{type:Boolean,reflect:!0}};constructor(){super(),this.placement="bottom-end",this.contained=!1}static styles=[x,m`
    :host {
      --_bk-float-top: var(--bk-safe-top);
      --_bk-float-bottom: var(--bk-safe-bottom);
      --_bk-float-start: var(--bk-safe-start);
      --_bk-float-end: var(--bk-safe-end);
      display: block;
      position: fixed;
      z-index: var(--bk-float-z-index, var(--bk-z-dropdown));
      inline-size: max-content;
      max-inline-size: max(0px, calc(100% - 2 * var(--bk-float-inset, var(--bk-space-4)) - var(--_bk-float-start) - var(--_bk-float-end)));
      inset-inline-end: calc(var(--bk-float-inset, var(--bk-space-4)) + var(--_bk-float-end));
      inset-block-end: calc(var(--bk-float-inset, var(--bk-space-4)) + var(--_bk-float-bottom));
    }
    :host(:dir(rtl)) {
      --_bk-float-start: var(--bk-safe-end);
      --_bk-float-end: var(--bk-safe-start);
    }
    :host([contained]) {
      position: absolute;
      --_bk-float-top: 0px;
      --_bk-float-bottom: 0px;
      --_bk-float-start: 0px;
      --_bk-float-end: 0px;
    }
    :host(:is([placement="top-start"], [placement="top-end"], [placement="top-center"])) {
      inset-block-end: auto;
      inset-block-start: calc(var(--bk-float-inset, var(--bk-space-4)) + var(--_bk-float-top));
    }
    :host(:is([placement="top-start"], [placement="bottom-start"], [placement="center-start"])) {
      inset-inline-end: auto;
      inset-inline-start: calc(var(--bk-float-inset, var(--bk-space-4)) + var(--_bk-float-start));
    }
    /* Auto margins centre the intrinsic box without transforms or half-pixel offsets. */
    :host(:is([placement="top-center"], [placement="bottom-center"])) {
      inset-inline-start: calc(var(--bk-float-inset, var(--bk-space-4)) + var(--_bk-float-start));
      margin-inline: auto;
    }
    :host(:is([placement="center-start"], [placement="center-end"])) {
      inset-block-start: calc(var(--bk-float-inset, var(--bk-space-4)) + var(--_bk-float-top));
      block-size: max-content;
      margin-block: auto;
    }
  `];render(){return n`<slot></slot>`}};g("bk-float",ls);var ti=new Set,ds=0;function Lu(){ds=0;let r=[...ti];ti.clear();let e=r.map(t=>t.measure());for(let t of e)t()}var ai=class{host;read;promise;resolve;reject;constructor(e,t){this.host=e,this.read=t,e.addController(this)}get done(){return this.promise??Promise.resolve()}request=()=>{!this.host.isConnected||this.promise||(this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t}),ti.add(this),ds||(ds=requestAnimationFrame(Lu)))};measure(){try{let e=this.host.isConnected?this.read():()=>{};return()=>{try{e(),this.finish()}catch(t){this.finish(t)}}}catch(e){return()=>this.finish(e)}}finish(e){let t=this.resolve,a=this.reject;this.promise=void 0,this.resolve=void 0,this.reject=void 0,e===void 0?t?.():a?.(e)}hostDisconnected(){ti.delete(this)&&this.finish()}};function Du(r){return r==="none"?"0px":Pr(r)?`var(--bk-width-${r})`:"var(--bk-grid-min, var(--_bk-grid-default-min, 240px))"}var cs=class extends w{static properties={min:{reflect:!0},cols:{type:Number,reflect:!0},ratio:{reflect:!0},variant:{reflect:!0},align:{reflect:!0},reversed:{type:Boolean,reflect:!0},fieldGaps:{state:!0}};constructor(){super(),this.fieldGaps=0}static styles=[Ce,m`
    /* The min attribute sets --_bk-grid-min on the host (setHostVars). Without it, the token applies. */
    :host { --_bk-grid-default-min: 240px; --_bk-grid-min: var(--bk-grid-min, var(--_bk-grid-default-min)); --_bk-grid-gap: var(--bk-grid-gap, calc(2.5 * var(--bk-page-space, calc(var(--bk-space-components) / 2.5)))); }
    :host {
      /* The align attribute is also a legacy HTML presentational hint that aligns text; only !important beats it. */
      display: grid; gap: var(--_bk-grid-gap); min-width: 0; text-align: inherit !important;
      grid-template-columns: repeat(auto-fit, minmax(min(var(--_bk-grid-min), 100%), 1fr));
      grid-auto-rows: var(--bk-grid-row, auto);
    }
    /* The gap is the only space between the cells: a margin of an item (the space above a bk-feature in a column) would move it off the lines of its row. */
    ::slotted(*) { margin-block: 0; }
    :host([hidden]) { display: none; }
    /* Comparable cards share three content tracks within each visual row. */
    :host(:state(card-rows)) ::slotted(bk-card) {
      display: grid; grid-template-rows: subgrid; grid-row: span 3;
      row-gap: var(--bk-card-gap, var(--bk-space-3));
      --_bk-card-grid-display: grid; --_bk-card-grid-tracks: subgrid; --_bk-card-grid-span: 1 / -1;
      --_bk-card-grid-header-align: start; --_bk-card-grid-footer-margin: 0px;
    }
    /* The box of the probe is as wide as the grid (onResize sets it), so a percentage minimum is a share of the grid.
       The host does not get a position: that would move absolutely positioned content of the app. */
    .probe-box { position: absolute; inline-size: 100%; block-size: 0; visibility: hidden; pointer-events: none; }
    .probe { position: absolute; inline-size: var(--_bk-grid-min); block-size: 0; visibility: hidden; pointer-events: none; }
    :host([align="start"]) { align-items: start; }
    :host([align="center"]) { align-items: center; }
    :host([align="end"]) { align-items: end; }
    /* cols is the maximum: a column is at least min wide and at least its share of the row for cols columns. */
    :host([cols]) { grid-template-columns: repeat(auto-fill, minmax(max(min(var(--_bk-grid-min), 100%), calc((100% - (var(--_bk-grid-cols) - 1) * var(--_bk-grid-gap)) / var(--_bk-grid-cols))), 1fr)); }
    /* Spans: as many columns or rows as the item asks for, never more columns than the grid has. */
    ::slotted([data-span="2"]) { grid-column: span 2; }
    ::slotted([data-span="3"]) { grid-column: span 3; }
    ::slotted([data-span="4"]) { grid-column: span 4; }
    ::slotted([data-rows="2"]) { grid-row: span 2; }
    ::slotted([data-rows="3"]) { grid-row: span 3; }
    :host(:state(cols-1)) ::slotted(*) { grid-column: auto; grid-row: auto; }
    :host(:state(cols-2)) ::slotted(:is([data-span="3"], [data-span="4"])) { grid-column: span 2; }
    :host(:state(cols-3)) ::slotted([data-span="4"]) { grid-column: span 3; }
    /* Shares: a row that wraps. The basis of every item is its share of the minimum, and it grows by the same share,
       so the widths keep the ratio; without room for the row the items wrap and fill the width. */
    /* Masonry: grid-lanes where it exists, CSS columns elsewhere. */
    :host([variant="masonry"]) { display: block; columns: auto var(--_bk-grid-min); column-gap: var(--bk-grid-gap, calc(2.5 * var(--bk-page-space, calc(var(--bk-space-components) / 2.5)))); }
    :host([variant="masonry"][cols]) { columns: var(--_bk-grid-cols) var(--_bk-grid-min); }
    :host([variant="masonry"]) ::slotted(*) { break-inside: avoid; margin-block-end: var(--bk-grid-gap, calc(2.5 * var(--bk-page-space, calc(var(--bk-space-components) / 2.5)))); }
    @supports (display: grid-lanes) {
      :host([variant="masonry"]) { display: grid-lanes; columns: auto; gap: var(--bk-grid-gap, calc(2.5 * var(--bk-page-space, calc(var(--bk-space-components) / 2.5)))); grid-template-columns: repeat(auto-fill, minmax(min(var(--_bk-grid-min), 100%), 1fr)); }
      :host([variant="masonry"][cols]) { columns: auto; grid-template-columns: repeat(auto-fill, minmax(max(min(var(--_bk-grid-min), 100%), calc((100% - (var(--_bk-grid-cols) - 1) * var(--_bk-grid-gap)) / var(--_bk-grid-cols))), 1fr)); }
      :host([variant="masonry"]) ::slotted(*) { margin-block-end: 0; }
    }
    :host([ratio]) { display: flex; flex-wrap: wrap; column-gap: var(--bk-grid-ratio-gap, var(--bk-grid-gap, calc(4 * var(--bk-page-space, calc(var(--bk-space-components) / 4))))); }
    :host([ratio]) ::slotted(*) { min-width: 0; flex: var(--_bk-grid-share, 1) 1 calc(min(var(--_bk-grid-ratio-min), 100%) * var(--_bk-grid-share, 1)); }
    /* The shares and the minimum go to the items through the slot. A nested grid is an item and has values of its
       own: on its host they would hide the values of its parent from the rules below. */
    slot { --_bk-grid-ratio-min: var(--_bk-grid-min); --_bk-grid-s1: var(--_bk-grid-own-s1); --_bk-grid-s2: var(--_bk-grid-own-s2); --_bk-grid-s3: var(--_bk-grid-own-s3); --_bk-grid-s4: var(--_bk-grid-own-s4); }
    :host([ratio]) ::slotted(:nth-child(1)) { --_bk-grid-share: var(--_bk-grid-s1, 1); }
    :host([ratio]) ::slotted(:nth-child(2)) { --_bk-grid-share: var(--_bk-grid-s2, 1); }
    :host([ratio]) ::slotted(:nth-child(3)) { --_bk-grid-share: var(--_bk-grid-s3, 1); }
    :host([ratio]) ::slotted(:nth-child(4)) { --_bk-grid-share: var(--_bk-grid-s4, 1); }
    /* Reversed: a flex row reverses; wrapped (stacked) items stay in markup order, one on each line. A grid row reverses with the
       direction, and the items keep the direction of the page (the state rtl marks a right to left page). */
    :host([reversed][ratio]) { flex-direction: row-reverse; }
    /*
     * Divided: the gap is one hairline wide, and each cell draws a hairline around it (a shadow outside its box).
     * The lines of two neighbours fall on the same pixel of the gap, so a line between cells is never doubled. An empty
     * cell of the last row draws nothing. The host draws the outer frame and clips the lines of the outer cells
     * under it. Without the frame, the lines would need to know the number of columns.
     */
    :host([variant="divided"]) {
      --_bk-grid-gap: var(--_bk-grid-line-width);
      --_bk-grid-line-width: var(--bk-border-width);
      --_bk-grid-line: var(--bk-grid-line, var(--bk-line));
      gap: var(--_bk-grid-gap); overflow: clip;
      /* A frame reads from the start, as a card does, also in a centred band. */
      text-align: start !important;
      border: var(--_bk-grid-line-width) solid var(--_bk-grid-line);
      border-radius: var(--bk-grid-radius, var(--bk-radius-container, var(--bk-radius-lg)));
      background: var(--bk-grid-bg, var(--bk-layer-base-bg));
    }
    :host([variant="divided"]) ::slotted(*) {
      box-sizing: border-box; min-width: 0;
      padding: var(--bk-grid-cell-padding, var(--bk-padding-container, var(--bk-space-5)));
      box-shadow: 0 0 0 var(--_bk-grid-line-width) var(--_bk-grid-line);
    }
    @media (forced-colors: active) {
      :host([variant="divided"]) { border-color: CanvasText; }
      :host([variant="divided"]) ::slotted(*) { box-shadow: none; outline: var(--_bk-grid-line-width) solid CanvasText; }
    }
    /* The kind of the items selects the minimum; no min or align attributes are needed. */
    :host(:state(card-items)) { --_bk-grid-default-min: var(--bk-grid-card-min, 18rem); }
    :host(:state(feature-items)) { --_bk-grid-default-min: var(--bk-grid-feature-min, 14rem); }
    :host(:state(stat-items)) { --_bk-grid-default-min: var(--bk-grid-stat-min, 12.5rem); }
    :host(:state(media-row)) { --_bk-grid-default-min: var(--bk-grid-media-min, var(--bk-width-panel)); }
    :host(:state(media-row):not([align])) { align-items: center; }
    /* The structure selects the field rhythm; no min, cols or align attributes are needed. */
    :host(:state(fields)) { --_bk-grid-gap: var(--bk-grid-gap, var(--bk-space-flow)); --_bk-grid-default-min: var(--bk-grid-field-min, calc(var(--bk-width-panel) / 2)); }
    :host(:state(field-rows)) { row-gap: 0; }
    /* Explicit inter-row tracks keep the component gap out of the three internal field tracks. */
    .field-gap { grid-column: 1 / -1; block-size: var(--_bk-grid-gap); }
    :host(:state(field-rows)) ::slotted(*) {
      display: grid; grid-template-rows: subgrid; grid-row: span 3; row-gap: 0;
      --_bk-field-root-display: grid; --_bk-field-grid-template: subgrid; --_bk-field-grid-span: 1 / -1;
      --_bk-field-label-align: end; --_bk-field-box-align: start;
      --_bk-field-grid-gap: 0px; --_bk-field-box-row: 2; --_bk-field-message-row: 3;
      --_bk-field-label-pad: var(--bk-field-gap, var(--bk-space-1));
      --_bk-field-message-pad: var(--bk-field-gap, var(--bk-space-1));
    }
    /* A sticky item stays in view beside a long neighbour; stacked in one column it scrolls with the others. */
    :host(:not(:state(one-column))) ::slotted([data-sticky]) {
      position: sticky; align-self: start;
      inset-block-start: calc(var(--bk-shell-app-sticky-top, 0px) + var(--bk-grid-sticky-top, var(--bk-space-4)));
    }
  `];internals=this.attachInternals();layout=new ai(this,()=>this.measureColumns());sizes=W(e=>this.onResize(e));observed=new Set;content=q(()=>this.requestUpdate());waiting=new Set;connectedCallback(){super.connectedCallback(),this.sizes.observe(this),this.content.observe(this,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["label-position","hidden","slot","data-span","data-rows","heading","description","padding","align","media-position"]}),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.sizes.disconnect(),this.observed.clear(),this.content.disconnect()}onResize(e){let t=e.find(i=>i.target===this),a=this.renderRoot.querySelector(".probe-box");t&&a&&(a.style.inlineSize=`${t.contentRect.width}px`),this.layout.request()}measureColumns(){let e=this.renderRoot.querySelector(".probe"),t=0;if(!this.ratio&&this.variant!=="masonry"&&e){let s=parseFloat(getComputedStyle(this).columnGap)||0,l=e.getBoundingClientRect().width,d=this.clientWidth;t=Math.max(1,Math.floor((d+s)/(Math.min(l,d)+s))),this.cols&&(t=Math.min(t,this.cols))}let a=(this.renderRoot.querySelector("slot")?.assignedElements()??[]).filter(s=>!s.hidden&&s.getClientRects().length>0),i=a[0]?.offsetLeft,o=t===1||a.length<2||a.every(s=>Math.abs(s.offsetLeft-i)<1);return()=>{for(let l of[1,2,3])t===l?this.internals.states.add(`cols-${l}`):this.internals.states.delete(`cols-${l}`);let s=this.internals.states.has("fields")&&t>1&&a.length>1;s?this.internals.states.add("field-rows"):this.internals.states.delete("field-rows"),this.internals.states.has("cards")&&t>1&&a.length>1?this.internals.states.add("card-rows"):this.internals.states.delete("card-rows"),this.fieldGaps=s?Math.ceil(a.length/t)-1:0,o?this.internals.states.add("one-column"):this.internals.states.delete("one-column")}}mark(e,t){t?this.internals.states.add(e):this.internals.states.delete(e)}willUpdate(){let e=T(this),t=[...e?.childNodes??[]].some(d=>d.nodeType===3&&!!d.textContent?.trim()),a=[...e?.children??[]].filter(d=>!d.hasAttribute("hidden")&&!(d.getAttribute("slot")??""));!t&&!this.ratio&&!this.variant&&a.length>0&&a.every(d=>d.constructor.fieldLayout&&d.getAttribute("label-position")!=="start"&&!d.hasAttribute("data-span")&&!d.hasAttribute("data-rows"))?this.internals.states.add("fields"):this.internals.states.delete("fields"),!t&&!this.ratio&&!this.variant&&(!this.align||this.align==="stretch")&&a.length>0&&a.every(d=>{if(d.localName!=="bk-card"||d.getAttribute("padding")==="none"||d.hasAttribute("data-span")||d.hasAttribute("data-rows"))return!1;let h=[...d.childNodes].filter(u=>u.nodeType===1?!u.hasAttribute("hidden"):u.nodeType===3&&!!u.textContent?.trim()),p=u=>u.nodeType===1&&u.getAttribute("slot")||"";return h.some(u=>p(u)==="")&&h.some(u=>p(u)==="footer")&&(!!d.getAttribute("heading")||!!d.getAttribute("description")||h.some(u=>["header","actions","start"].includes(p(u))))&&!h.some(u=>p(u)==="eyebrow"||p(u).startsWith("media"))})?this.internals.states.add("cards"):this.internals.states.delete("cards");let s=d=>!t&&!this.ratio&&!this.variant&&a.length>0&&a.every(h=>h.localName===d&&!h.hasAttribute("data-span"));this.mark("card-items",s("bk-card")),this.mark("feature-items",s("bk-feature")),this.mark("stat-items",s("bk-stat"));let l=d=>["bk-picture","img","picture","video"].includes(d.localName);this.mark("media-row",!t&&!!this.ratio&&!this.variant&&a.length===2&&a.filter(l).length===1);for(let d of a){let h=d.localName;!h.includes("-")||customElements.get(h)||this.waiting.has(h)||(this.waiting.add(h),customElements.whenDefined(h).then(()=>{this.waiting.delete(h),this.requestUpdate()}))}}updated(){let e={"--_bk-grid-min":Du(this.min),"--_bk-grid-cols":String(this.cols||1)},t=(this.ratio??"").split(/[:\s]+/).map(Number).filter(s=>s>0),a=Math.min(...t);for(let s=1;s<=4;s++)e[`--_bk-grid-own-s${s}`]=t[s-1]?String(t[s-1]/a):"1";ae(this,e);let i=this.renderRoot.querySelector(".probe"),o=new Set(this.renderRoot.querySelector("slot")?.assignedElements()??[]);i&&o.add(i);for(let s of this.observed)o.has(s)||this.sizes.unobserve(s);for(let s of o)this.observed.has(s)||this.sizes.observe(s);this.observed=o,this.layout.request()}async getUpdateComplete(){let e;do e=await super.getUpdateComplete(),await this.layout.done;while(this.isUpdatePending);return e}render(){return n`<slot @slotchange=${this.layout.request}></slot>
      ${Array.from({length:this.fieldGaps},(e,t)=>n`<span class="field-gap" aria-hidden="true" style=${G({gridRow:String((t+1)*4)})}></span>`)}
      <span class="probe-box" aria-hidden="true"><span class="probe"></span></span>`}};g("bk-grid",cs);S("de","internal/counter",{characterCount:"{count} / {max}",characterCountLabel:({max:r})=>r===""?"{count} Zeichen":"{count} von {max} Zeichen",charactersLeft:"{left} Zeichen \xFCbrig"});var Pu=.9;function Mu(r,e){return e==null||!(e>=0)?0:r>=e?2:r>=Math.ceil(e*Pu)?1:0}var ri=class{labelKey;leftKey;level=0;live="";visible="";label="";constructor(e="characterCountLabel",t="charactersLeft"){this.labelKey=e,this.leftKey=t}update(e,t,a,i=!0){let o=a!=null&&a>=0?a:void 0,s=new Intl.NumberFormat(e.locale),l=s.format(t),d=o===void 0?"":s.format(o),h=Mu(t,o);if(this.visible=o===void 0?l:e.t("characterCount",{count:l,max:d}),this.label=e.t(this.labelKey,{count:l,max:d}),h>this.level&&i){let p=Math.max(0,o-t);this.live=e.t(this.leftKey,{count:p,left:s.format(p)})}else(h<this.level||!i)&&(this.live="");this.level=h}};function Hd(r){return n`<span class=${r.level===2?"limit":r.level===1?"warn":""} part="counter" aria-hidden="true">${r.visible}</span>
    <span class="sr-only" id="counter">${r.label}</span><span class="sr-only" aria-live="polite">${r.live}</span>`}var Bd=m`
  .foot-end { color: var(--bk-input-counter-color, var(--bk-field-hint-color, var(--bk-text-muted))); font-variant-numeric: tabular-nums; }
  .foot-end .warn { color: var(--bk-input-counter-warning-color, var(--bk-warning-text)); }
  .foot-end .limit { color: var(--bk-input-counter-limit-color, var(--bk-danger-text)); }
`;var hs={9:/[0-9]/,a:/\p{L}/u,"*":/\S/u},Ud=new Map;function Ba(r){let e=Ud.get(r);if(e)return e;e=[];for(let t=0;t<r.length;t++){let a=r[t];a==="\\"&&t+1<r.length?e.push({fixed:r[++t]}):hs[a]?e.push({slot:hs[a]}):e.push({fixed:a})}return Ud.set(r,e),e}function Wd(r){return Ba(r).filter(e=>e.slot).length}function jd(r){let e=Ba(r).filter(t=>t.slot);return e.length>0&&e.every(t=>t.slot===hs[9])}function ii(r,e){let t=Ba(e),a=[...r],i="",o=0;for(let s of t){if(o>=a.length)break;if(s.fixed!==void 0){a[o]===s.fixed&&o++;continue}for(;o<a.length&&!s.slot.test(a[o]);)o++;o<a.length&&(i+=a[o++])}return i}function bs(r,e){let t=Ba(e),a=[...r],i="",o="",s=0;for(let l of t){if(s>=a.length)break;if(l.fixed!==void 0){o+=l.fixed;continue}i+=o+a[s++],o=""}return i}function ps(r,e,t){if(t<=0)return 0;let a=Ba(e),i=[...r],o=0,s=0;for(let l of a){if(s>=i.length)break;if(l.fixed!==void 0){i[s]===l.fixed&&s++;continue}if(s++,++o===t)return i.slice(0,s).join("").length}return r.length}S("de","internal/text-field",{clear:"Leeren",close:"Schlie\xDFen"});var Ou=m`
  /* --_bk-text-field-font-size does not inherit from a field around this one: each field sets its own. */
  :host { display: block; --_bk-text-field-font-size: initial; --_bk-text-field-fs: var(--_bk-text-field-font-size, var(--bk-type-body)); }
  :host([size="sm"]) { --_bk-text-field-fs: var(--_bk-text-field-font-size, var(--bk-type-small)); }
  :host([size="lg"]) { --_bk-text-field-fs: var(--_bk-text-field-font-size, var(--bk-type-lead)); }
  input, textarea {
    flex: 1; min-width: 0; width: 100%; padding: 0; margin: 0; border: 0; outline: 0; background: none;
    color: inherit; font: inherit; font-size: max(var(--_bk-text-field-fs), var(--bk-field-font-min, 0px));
  }
  bk-icon.lead, ::slotted(bk-icon) { color: var(--bk-text-muted); --bk-icon-size: var(--_bk-control-icon); }
  .affix {
    flex: none; font-size: max(var(--_bk-text-field-fs), var(--bk-field-font-min, 0px)); color: var(--bk-field-affix-color, var(--bk-text-muted));
    white-space: nowrap; user-select: none; cursor: text;
  }
  .action {
    --_bk-interactive-hover: var(--bk-field-button-hover-bg, var(--bk-hover));
    --_bk-interactive-pressed: var(--bk-field-button-pressed-bg, var(--bk-pressed));
    --_bk-text-field-size: var(--bk-field-button-size, var(--_bk-control-box-button-size));
    flex: none; display: grid; place-items: center; width: var(--_bk-text-field-size); height: var(--_bk-text-field-size); padding: 0; margin: 0; border: 0;
    border-radius: var(--bk-field-button-radius, var(--_bk-control-box-button-radius)); background: transparent;
    color: var(--bk-field-button-fg, var(--bk-text-muted)); font: inherit;
  }
  .action bk-icon { color: inherit; --bk-icon-size: var(--_bk-control-icon); }
  /* The visible button keeps its size. On a coarse pointer the hit area grows up and down only: buttons sit side by side. */
  .action { position: relative; }
  .action::before { content: ""; position: absolute; inset-inline: 0; inset-block: min(0px, calc((100% - var(--bk-target-min)) / 2)); }
  /* Focus shows once: a focused button inside the box rings itself, the box stays calm. */
  .box:has(.action:focus) {
    border-color: var(--bk-field-border, var(--bk-line-strong)); box-shadow: var(--bk-field-shadow, var(--bk-shadow-control));
  }
  @media (forced-colors: active) { .action { color: ButtonText; } .action:disabled { color: GrayText; } }
`,De=class extends Q{static fieldLayout=!0;static properties={...Q.properties,optional:{type:Boolean,reflect:!0},label:{},hint:{},error:{},icon:{},size:{reflect:!0,useDefault:!0},prefixText:{attribute:"prefix"},suffixText:{attribute:"suffix"},clearable:{type:Boolean,reflect:!0},clearLabel:{attribute:"clear-label"},labelPosition:{attribute:"label-position",reflect:!0,useDefault:!0}};static styles=[x,ke,Dl,Pl,Er,de,Ou];get leadIcon(){return this.icon}i18n=new C(this);constructor(){super(),this.optional=!1,this.label="",this.hint="",this.error="",this.size="md",this.clearable=!1,this.labelPosition="top"}get changeable(){return!this.isDisabled}get errorText(){return this.error||this.validationText}get showInvalid(){return this.invalid||!!this.error}get boxClass(){return this.showInvalid?"box has-error":"box"}get showAffixes(){return!0}descriptionIds(...e){let t=this.showAffixes;return[t&&this.prefixText?"prefix":void 0,t&&this.suffixText?"suffix":void 0,jr(this.fieldHint(this.hint),this.errorText),...e].filter(Boolean).join(" ")||void 0}clear(){if(!this.filled||!this.changeable)return;let e=this.emptyValue()!==!1;this.focus(),e&&(P(this,"input"),P(this,"change"))}keepFocus(e){e.preventDefault()}onAffixPointerdown=e=>{e.preventDefault(),this.focus()};onClear=()=>this.clear();get hasLead(){if(this.leadIcon||this.showAffixes&&this.prefixText)return!0;let e=T(this);return!!e&&[...e.children].some(t=>t.slot==="start")}renderStart(){let e=this.leadIcon;return n`<slot name="start">${e?n`<bk-icon class="lead" name=${e}></bk-icon>`:c}</slot>`}renderEnd(){return n`<slot name="end"></slot>`}renderPrefix(){return this.showAffixes&&this.prefixText?n`<span class="affix" part="prefix" id="prefix" aria-hidden="true" @pointerdown=${this.onAffixPointerdown}>${this.prefixText}</span>`:c}renderSuffix(){return this.showAffixes&&this.suffixText?n`<span class="affix" part="suffix" id="suffix" aria-hidden="true" @pointerdown=${this.onAffixPointerdown}>${this.suffixText}</span>`:c}get hasClear(){return this.clearable}get clearTabbable(){return!1}renderClear(){return this.hasClear&&this.filled&&this.changeable?n`<button class="action interactive clear" part="clear-button" type="button" tabindex=${this.clearTabbable?"0":"-1"}
          aria-label=${this.clearLabel||this.i18n.t("clear")} @pointerdown=${this.keepFocus} @click=${this.onClear}><bk-icon name="close"></bk-icon></button>`:c}renderField(e,t={}){return Re({label:this.label,hint:this.fieldHint(this.hint),error:this.errorText,required:this.required,requiredText:this.requiredText,optional:this.optional,optionalText:this.optionalText,labelFor:t.labelFor??"control",control:e,footEnd:t.footEnd})}};var Iu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M600.5-379.62q49.5-49.62 49.5-120.5T600.38-620.5Q550.76-670 479.88-670T359.5-620.38Q310-570.76 310-499.88t49.62 120.38q49.62 49.5 120.5 49.5t120.38-49.62Zm-200-41.12q-32.5-32.73-32.5-79.5 0-46.76 32.74-79.26 32.73-32.5 79.5-32.5 46.76 0 79.26 32.74 32.5 32.73 32.5 79.5 0 46.76-32.74 79.26-32.73 32.5-79.5 32.5-46.76 0-79.26-32.74ZM234.5-276Q124-352 57-470q-4-7.13-6-14.65-2-7.52-2-15.43 0-7.92 2-15.38 2-7.47 6-14.54 67-118 177.5-194T480-800q135 0 245.5 76T903-530q4 7.12 6 14.65 2 7.52 2 15.43 0 7.92-2 15.38-2 7.47-6 14.54-67 118-177.5 194T480-200q-135 0-245.5-76ZM480-500Zm222.5 174.5Q804-391 857-500q-53-109-154.33-174.5Q601.34-740 480.17-740T257.5-674.5Q156-609 102-500q54 109 155.33 174.5Q358.66-260 479.83-260t222.67-65.5Z"/></svg>';y({visibility:Iu});var Fu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M600-620q29 29 42.5 71.5T647-464q0 13-8.5 21.5T617-434q-13 0-21.5-8.5T587-464q11-34 2.5-64.5T559-580q-21-22-52-30t-64 3q-13 0-21.5-8.5T413-637q0-13 8.5-21.5T443-667q42-9 85 4.5t72 42.5ZM490-740q-32 0-64 3t-63 13q-12 4-24-1t-17-16q-5-11 0-22.5t16-15.5q35-11 72-16t75-5q137 0 249.5 75.5T907-526q3 6 5 12.5t2 13.5q0 7-1.5 13.5T908-474q-23 49-55 90.5T779-307q-9 8-20 5.5T741-313q-7-9-5.5-20t10.5-19q36-30 65-66.5t46-81.5q-49-109-148-174.5T490-740Zm-10 540q-136 0-247.5-76T55-472q-4-7-5.5-13.5T48-500q0-8 2-14.5t5-13.5q24-48 55.5-90.5T182-696L77-801q-9-9-8.5-21t8.5-21q9-9 21.5-9t21.5 9l716 716q8 8 8 19.5T836-87q-8 10-20.5 10T794-86L648-229q-41 15-83 22t-85 7ZM223-654q-41 29-72 68t-49 86q52 112 156.5 176T488-260q29 0 58-1.5t55-14.5l-64-64q-14 6-28.5 8t-28.5 2q-71 0-120.5-49.5T310-500q0-14 2.5-28.5T320-557l-97-97Zm305 142Zm-116 58Z"/></svg>';y({"visibility-off":Fu});S("de","components/bk-input-text",{content:"Inhalt",maskIncomplete:"Geben Sie den vollst\xE4ndigen Wert ein.",showPassword:"Passwort anzeigen"});var Nu=0,us=new Set(["text","email","password","search","url","tel"]),Hu={number:"<bk-input-number>",date:"<bk-input-date>",time:"<bk-input-time>","datetime-local":"<bk-input-date> and <bk-input-time>",month:"<bk-input-date>",week:"<bk-input-date>",color:"<bk-input-color>",range:"<bk-input-slider>",file:"<bk-input-file>",checkbox:"<bk-checkbox>",radio:"<bk-radio-group>"},Kd=new Set,ms=class r extends De{static properties={...De.properties,value:{},type:{reflect:!0,useDefault:!0},placeholder:{},readonly:{type:Boolean,reflect:!0},multiline:{type:Boolean,reflect:!0},mono:{type:Boolean,reflect:!0},rows:{type:Number},autocomplete:{},inputmode:{},minlength:{type:Number},maxlength:{type:Number},pattern:{},mask:{},enterKeyHint:{attribute:"enterkeyhint"},shortcut:{},autofocus:{type:Boolean},revealLabel:{attribute:"reveal-label"},counter:{type:Boolean,reflect:!0},autogrow:{type:Boolean,reflect:!0},maxRows:{type:Number,attribute:"max-rows"},revealed:{state:!0}};get leadIcon(){return this.icon??(this.type==="search"?"search":void 0)}defaultValue="";constructor(){super(),this.value="",this.type="text",this.readonly=!1,this.multiline=!1,this.mono=!1,this.autofocus=!1,this.enterKeyHint="",this.counter=!1,this.autogrow=!1,this.revealed=!1}static get observedAttributes(){return[...super.observedAttributes,"spellcheck"]}attributeChangedCallback(e,t,a){super.attributeChangedCallback(e,t,a),e==="spellcheck"&&this.requestUpdate()}get spellcheckAttr(){let e=this.getAttribute?.("spellcheck");return e!=null?e==="false"?"false":"true":this.mono?"false":void 0}unsubscribeShortcuts;connectedCallback(){super.connectedCallback(),this.defaultValue||(this.defaultValue=this.getAttribute("value")??""),this.unsubscribeShortcuts=Fr(()=>{this.shortcut&&(this.bindShortcut(),this.requestUpdate())}),this.bindShortcut()}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribeShortcuts?.(),this.bindShortcut()}updated(e){super.updated(e),e.has("shortcut")&&this.bindShortcut()}boundShortcut="";unbindShortcut;ownShortcutId=`bk-input-text-shortcut-${++Nu}`;bindShortcut(){let e=this.isConnected?this.shortcut?.trim()??"":"",t=!!e&&!!Nr(e),a=e?`${t?"id":"keys"}:${e}`:"";if(a===this.boundShortcut||(this.unbindShortcut?.(),this.unbindShortcut=void 0,this.boundShortcut=a,!e))return;let i=t?e:this.ownShortcutId,o=t?void 0:Wt([{id:i,keys:e,label:this.label||e,hidden:!0}]),s=jt(i,this.onShortcut);this.unbindShortcut=()=>{s(),o?.()}}onShortcut=()=>{if(this.disabled||!this.checkVisibility())return!1;this.focus()};static styles=[De.styles,Bd,m`
    :host { --_bk-text-field-font-size: var(--bk-input-font-size); }
    :host([mono]) :is(input, textarea) { font-family: var(--bk-input-mono-font, var(--bk-font-mono)); font-variant-numeric: tabular-nums; }
    /* Round controls stay round in one line only: a text box with several lines caps its corners. */
    :host([multiline]) .box {
      align-items: flex-start; padding-block: var(--bk-space-2);
      border-radius: var(--bk-field-multiline-radius, min(var(--bk-field-radius, var(--bk-radius-control, var(--bk-radius-md))), var(--bk-radius-lg)));
    }
    textarea { resize: vertical; min-height: var(--bk-input-textarea-min-height, 5lh); line-height: var(--bk-line-height-body); }
    /* Unstyled browser UI: the clear and reveal buttons replace it. */
    input::-webkit-search-cancel-button, input::-webkit-search-decoration { appearance: none; display: none; }
    input::-ms-clear, input::-ms-reveal { display: none; }
    :host([autogrow]) textarea {
      field-sizing: content; resize: none; overflow-y: auto;
      min-height: var(--bk-input-textarea-min-height, calc(var(--_bk-input-text-rows) * 1lh)); max-height: calc(var(--_bk-input-text-max-rows) * 1lh);
    }
    .affix { color: var(--bk-input-affix-color, var(--bk-field-affix-color, var(--bk-text-muted))); }
    .action {
      --_bk-interactive-hover: var(--bk-input-button-hover-bg, var(--bk-field-button-hover-bg, var(--bk-hover)));
      --_bk-interactive-pressed: var(--bk-input-button-pressed-bg, var(--bk-field-button-pressed-bg, var(--bk-pressed)));
      --_bk-text-field-size: var(--bk-input-button-size, var(--bk-field-button-size, var(--_bk-control-box-button-size)));
      border-radius: var(--bk-input-button-radius, var(--bk-field-button-radius, var(--_bk-control-box-button-radius)));
      color: var(--bk-input-button-fg, var(--bk-field-button-fg, var(--bk-text-muted)));
    }
    :host(:not([multiline])) .box:has(.action) { padding-inline-end: var(--_bk-control-box-inset); }
    /* A button in the end slot sits as close to the edge as the clear and reveal buttons. */
    :host { --_bk-input-text-end-pad: var(--bk-field-padding-md, var(--bk-space-3)); }
    :host([size="sm"]) { --_bk-input-text-end-pad: var(--bk-field-padding-sm, var(--bk-space-2)); }
    :host([size="lg"]) { --_bk-input-text-end-pad: var(--bk-field-padding-lg, var(--bk-space-4)); }
    :host(:not([multiline])) .box:not(:has(.action)) ::slotted(bk-button[slot="end"]),
    :host(:not([multiline])) .box:not(:has(.action)) ::slotted(bk-button-copy[slot="end"]) { margin-inline-end: calc(var(--_bk-control-box-inset) - var(--_bk-input-text-end-pad)); }
    @media (forced-colors: active) { .action { color: ButtonText; } .action:disabled { color: GrayText; } }
  `];get control(){return this.renderRoot?.querySelector("input, textarea")??null}formValue(){return this.value}get formattedValue(){return this.mask?bs(this.value,this.mask):this.value}get maskInputmode(){return this.mask&&jd(this.mask)?"numeric":void 0}computeValidity(){let e=super.computeValidity();return this.mask&&this.value&&[...this.value].length<Wd(this.mask)&&!e.flags.patternMismatch?{flags:{...e.flags,patternMismatch:!0},message:this.i18n.t("maskIncomplete")}:e}resetValue(){this.value=this.defaultValue,this.revealed=!1}restoreValue(e){this.value=e}get filled(){return!!this.value}get changeable(){return super.changeable&&!this.readonly}get showAffixes(){return!this.multiline}emptyValue(){this.value="";let e=this.native;e&&(e.value=""),this.growFallback()}get nativeType(){return us.has(this.type)?this.type:"text"}counterState=new ri;willUpdate(e){if(super.willUpdate(e),this.counter&&this.counterState.update(this.i18n,this.value.length,this.maxlength,this.hasUpdated),this.mask&&(e.has("value")||e.has("mask"))){let t=ii(this.value,this.mask);t!==this.value&&(this.value=t)}if(e.has("type")&&!us.has(this.type)&&!Kd.has(this.type)){Kd.add(this.type);let t=Hu[this.type];console.warn(`<bk-input-text type="${this.type}"> renders as type="text": bk-input-text takes only text types (${[...us].join(", ")}).${t?` Use ${t} instead.`:""}`,this)}}get native(){return this.control}focus(e){this.native?.focus(e)}blur(){this.native?.blur()}select(){this.native?.select()}get selectionStart(){return this.native?.selectionStart??null}get selectionEnd(){return this.native?.selectionEnd??null}setSelectionRange(e,t,a){this.native?.setSelectionRange(e,t,a)}setRangeText(e,t,a,i){let o=this.native;o&&(t===void 0?o.setRangeText(e):o.setRangeText(e,t,a??t,i),this.value=o.value)}onInput(e){let t=e.target;this.mask?this.applyMask(t):this.value=t.value,this.growFallback()}applyMask(e){let t=this.mask,a=e.selectionStart??e.value.length,i=[...ii(e.value.slice(0,a),t)].length;this.value=ii(e.value,t);let o=bs(this.value,t);if(e.value!==o){e.value=o;try{e.setSelectionRange(ps(o,t,i),ps(o,t,i))}catch{}}}growFallback(){if(!this.autogrow||!this.multiline||r.fieldSizing)return;let e=this.native;e&&(e.style.height="auto",e.style.height=`${e.scrollHeight}px`)}static fieldSizing=typeof CSS<"u"&&CSS.supports("field-sizing","content");firstUpdated(){this.growFallback()}toggleReveal(){let e=this.native,t=e?.selectionStart??null,a=e?.selectionEnd??null,i=e?.selectionDirection??void 0;this.revealed=!this.revealed,this.updateComplete.then(()=>{e&&t!==null&&a!==null&&e.setSelectionRange(t,a,i)})}onKeydown(e){if(e.key==="Escape"&&this.type==="search"&&this.value&&!this.readonly&&!e.isComposing&&!e.defaultPrevented){e.preventDefault(),e.stopPropagation(),this.clear();return}if(e.key!=="Enter"||this.multiline||e.isComposing||e.defaultPrevented)return;let t=this.internals.form;t&&setTimeout(()=>bd(t))}onChange(){P(this,"change")}render(){let e=this.counter?this.counterState:void 0,t=this.descriptionIds(e?"counter":void 0),a=this.label?void 0:this.forwardedName,i=this.type==="password"&&!this.multiline,o=i&&this.revealed?"text":this.nativeType,s=this.autogrow?{"--_bk-input-text-rows":String(this.rows??2),"--_bk-input-text-max-rows":this.maxRows?String(this.maxRows):"none"}:{},l=this.isDisabled,d=this.showInvalid?"true":"false",h=this.shortcut&&Kt(this.shortcut)||void 0,p=this.multiline?n`<textarea part="input" id="control" .value=${Jt(this.value)} name=${k(this.name||void 0)}
          placeholder=${k(this.placeholder)} rows=${k(this.rows)} style=${G(s)} ?disabled=${l}
          ?readonly=${this.readonly} ?required=${this.required} ?autofocus=${this.autofocus}
          minlength=${k(this.minlength)} maxlength=${k(this.maxlength)}
          autocomplete=${k(this.autocomplete)} aria-invalid=${d} spellcheck=${k(this.spellcheckAttr)}
          aria-describedby=${k(t)} aria-label=${k(a)} enterkeyhint=${k(this.enterKeyHint||void 0)}
          aria-keyshortcuts=${k(h)} @input=${this.onInput} @change=${this.onChange}></textarea>`:n`<input part="input" id="control" .value=${Jt(this.formattedValue)} type=${o}
          placeholder=${k(this.placeholder)} ?disabled=${l} ?readonly=${this.readonly}
          ?required=${this.required} ?autofocus=${this.autofocus} minlength=${k(this.minlength)}
          maxlength=${k(this.mask?void 0:this.maxlength)} pattern=${k(this.pattern)} autocomplete=${k(this.autocomplete)}
          inputmode=${k(this.inputmode??this.maskInputmode)} enterkeyhint=${k(this.enterKeyHint||void 0)} aria-invalid=${d}
          spellcheck=${k(this.spellcheckAttr)} aria-describedby=${k(t)} aria-label=${k(a)} aria-keyshortcuts=${k(h)}
          @input=${this.onInput} @change=${this.onChange} @keydown=${this.onKeydown} />`;return this.renderField(n`<div class=${this.boxClass} part="box">
        ${this.renderStart()}
        ${this.renderPrefix()}
        ${p}
        ${this.renderSuffix()}
        ${this.renderClear()}
        ${i?n`<button class="action interactive reveal" part="reveal-button" type="button"
          aria-label=${this.revealLabel||this.i18n.t("showPassword")} aria-pressed=${this.revealed?"true":"false"} ?disabled=${l}
          @pointerdown=${this.keepFocus} @click=${this.toggleReveal}><bk-icon name=${this.revealed?"visibility-off":"visibility"}></bk-icon></button>`:c}
        ${this.renderEnd()}
      </div>`,{footEnd:e?Hd(e):void 0})}};g("bk-input-text",ms);var Zd=new WeakMap,Vd=new WeakMap,Bu=()=>"__STORYBOOK_PREVIEW__"in globalThis;function Xt(r,e){let t=r.getRootNode();if(!(t instanceof Document||t instanceof ShadowRoot))return;if(Bu()){let i=Vd.get(e);i||Vd.set(e,i=new WeakSet);let o=t instanceof Document?t.head:t;if(i.has(t)&&[...o.querySelectorAll("style[data-bk-light]")].some(l=>l.textContent===e.cssText))return;let s=document.createElement("style");s.dataset.bkLight="",s.textContent=e.cssText,o.prepend(s),i.add(t);return}let a=Zd.get(e);a||(a=new CSSStyleSheet,a.replaceSync(e.cssText),Zd.set(e,a)),!t.adoptedStyleSheets.includes(a)&&(t.adoptedStyleSheets=[a,...t.adoptedStyleSheets])}S("de","components/bk-item",{unread:"Ungelesen"});var Qd=new Set(["bk-stack","bk-lines"]),fs=!1,Ua=class extends w{static properties={icon:{},description:{},href:{},overflow:{reflect:!0},align:{reflect:!0},target:{},rel:{},download:{},value:{},unread:{type:Boolean,reflect:!0},swipe:{state:!0},editing:{state:!0},selectable:{state:!0},selected:{state:!0}};slots=new A(this);i18n=new C(this);internals=this.attachInternals();links=new H(this);constructor(){super(),this.unread=!1,this.swipe=null,this.editing=!1,this.description="",this.selectable=!1,this.selected=!1}connectedCallback(){super.connectedCallback(),this.selectable||(this.internals.role=this.parentElement?.localName==="bk-item-group"?"listitem":null),this.warnSpaced()}warnSpaced(){fs||!Qd.has(this.parentElement?.localName??"")||requestAnimationFrame(()=>{let e=this.parentElement;fs||!e||!Qd.has(e.localName)||[...e.children].filter(t=>t.localName==="bk-item").length<2||(fs=!0,console.warn(`<bk-item>: rows in a <${e.localName}> get its gap in addition to their own padding. Put the rows in a <bk-item-group>.`,e))})}get itemValue(){return this.value??ce(this).trim()}setSelectState(e){let t=this.internals;this.selectable=!!e,this.selected=!!e?.selected,t.role=e?"row":this.parentElement?.localName==="bk-item-group"?"listitem":null,t.ariaSelected=e?String(this.selected):null,e?(t.states.add("selectable"),this.selected?t.states.add("selected"):t.states.delete("selected")):(t.states.delete("selectable"),t.states.delete("selected"))}openSwipe(e="end"){let t=this.shadowRoot?.querySelector(".swipe"),a=this.shadowRoot?.querySelector(`.swipe-${e}`);if(!t||!a)return;let i=this.matches(":dir(rtl)")?-1:1;t.scrollTo({left:i*(e==="end"?a.offsetWidth+this.startWidth():0),behavior:"instant"})}closeSwipe(){let e=this.shadowRoot?.querySelector(".swipe");e&&e.scrollTo({left:(this.matches(":dir(rtl)")?-1:1)*this.startWidth(),behavior:"instant"})}startWidth(){return this.shadowRoot?.querySelector(".swipe-start")?.offsetWidth??0}onSwipeScroll=e=>{let t=e.currentTarget,a=Math.abs(t.scrollLeft)-this.startWidth(),i=this.shadowRoot.querySelector(".swipe-end")?.offsetWidth??0,o=a>i/2?"end":a<-this.startWidth()/2&&this.startWidth()?"start":null;o!==this.swipe&&(this.swipe=o,this.dispatchEvent(new ToggleEvent("toggle",{oldState:o?"closed":"open",newState:o?"open":"closed"})))};onSwipeKey=e=>{e.key==="Escape"&&this.swipe&&(e.stopPropagation(),this.closeSwipe())};updated(e){super.updated(e),this.slots.has("swipe-start")&&!this.swipeReady&&(this.swipeReady=!0,this.closeSwipe())}swipeReady=!1;setEditing(e){this.editing=e,e?this.internals.states.add("editing"):this.internals.states.delete("editing")}static styles=[x,I,m`
    /* The align attribute is also a legacy HTML presentational hint that aligns text; only !important beats it. */
    :host { display: block; text-align: inherit !important; }
    .swipe { display: contents; }
    .swipe.on { display: flex; overflow-x: hidden; overscroll-behavior-x: contain; scrollbar-width: none; scroll-snap-type: x mandatory; }
    .swipe.on::-webkit-scrollbar { display: none; }
    /* Only a finger scrolls the row sideways: with a mouse or the keyboard the row stays closed. */
    @media (pointer: coarse) { .swipe.on { overflow-x: auto; } }
    @media (prefers-reduced-motion: no-preference) { .swipe.on { scroll-behavior: smooth; } }
    .swipe.on > .row { flex: 0 0 100%; min-inline-size: 0; scroll-snap-align: start; }
    .swipe-start, .swipe-end { flex: none; display: flex; align-items: stretch; }
    .swipe-start[hidden], .swipe-end[hidden] { display: none; }
    .swipe-start { scroll-snap-align: start; }
    .swipe-end { scroll-snap-align: end; }
    .swipe-start ::slotted(*), .swipe-end ::slotted(*) { inline-size: var(--bk-item-swipe-action-width, calc(var(--bk-control-lg) * 2)); }
    .row {
      /* Set here, not inherited: a private padding of a container around the item must not reach it. */
      --_bk-item-pad-inline: 0px;
      position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: var(--bk-item-gap, var(--bk-space-3));
      /* --_bk-item-inset: the inset that a group with a surface gives to all its rows (see bk-item-group). */
      padding: var(--bk-item-pad-block, var(--bk-row-pad)) var(--bk-item-pad-inline, var(--_bk-item-inset, var(--_bk-item-pad-inline)));
      border-radius: var(--bk-item-radius, var(--_bk-item-link-radius, var(--bk-radius-md)));
      transition: background-color var(--bk-duration-fast);
    }
    /* Under the start visual of a card (--_bk-card-start-size), the visual takes the width of that column and centres in
       it, and the text starts where the heading of the card starts. */
    .start { flex: none; display: inline-flex; justify-content: center; min-inline-size: var(--_bk-card-start-size, 0px); color: var(--bk-item-icon-color, var(--bk-text-muted)); --bk-icon-size: var(--bk-icon-md); }
    /* An image in start is a thumbnail of a fixed box: the token sets its height, the ratio its width; the image covers the box. */
    ::slotted(img[slot="start"]) {
      display: block; block-size: var(--bk-item-media-size, var(--bk-control-md)); inline-size: auto;
      aspect-ratio: var(--bk-item-media-ratio, 1); object-fit: cover;
      border-radius: var(--bk-item-media-radius, var(--bk-radius-md)); background: var(--bk-item-media-bg, var(--bk-layer-sunken-bg));
    }
    ::slotted(bk-picture[slot="start"]) {
      --bk-picture-width: calc(var(--bk-item-media-size, var(--bk-control-md)) * var(--bk-item-media-ratio, 1));
      --bk-picture-ratio: var(--bk-item-media-ratio, 1);
      --bk-picture-radius: var(--bk-item-media-radius, var(--bk-radius-md));
      --bk-picture-bg: var(--bk-item-media-bg, var(--bk-layer-sunken-bg));
    }
    /* Start and text stay on one line. With too little room, only the end moves to a line of its own. */
    .lead {
      flex: 1 1 var(--bk-item-text-min, var(--bk-measure-min)); min-inline-size: 0;
      display: flex; align-items: center; gap: var(--bk-item-gap, var(--_bk-card-start-gap, var(--bk-space-3)));
    }
    /* One column that never grows past the row: a description with a truncated text in it (a long prompt) cuts the text
       instead of running under the end. */
    .text { flex: 1; min-inline-size: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--bk-item-text-gap, var(--bk-space-0)); }
    .title {
      color: var(--bk-item-fg, var(--bk-text)); font-size: var(--bk-item-font-size, var(--bk-type-body));
      font-weight: var(--bk-item-font-weight, var(--bk-weight-medium)); line-height: var(--bk-line-height-heading);
      text-decoration: none; overflow-wrap: anywhere;
    }
    .desc {
      color: var(--bk-item-description-fg, var(--bk-text-muted)); font-size: var(--bk-item-description-font-size, var(--bk-type-small));
      line-height: var(--bk-line-height-body); overflow-wrap: anywhere;
    }
    /* align="start": the visual and the end line up with the title, not with the middle of a long text. */
    :host([align="start"]) .row, :host([align="start"]) .lead { align-items: flex-start; }
    :host([align="start"]) .start, :host([align="start"]) .end {
      margin-block-start: max(0px, round(calc((var(--bk-line-height-heading) - var(--bk-icon-md)) / 2), 1px));
    }
    /* overflow="ellipsis": one line each. The row does not wrap: the text gives way with an ellipsis. */
    :host([overflow="ellipsis"]) .row { flex-wrap: nowrap; }
    :host([overflow="ellipsis"]) .lead { flex-basis: 0; }
    :host([overflow="ellipsis"]) .title, :host([overflow="ellipsis"]) .desc { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; overflow-wrap: normal; }
    /* The end content, the handle and the check are one unit at the end of the row: with too little room they move below the
       text together. Content as wide as the row puts the handle below it, also at the end. */
    .tail { flex: none; max-inline-size: 100%; margin-inline-start: auto; display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: inherit; }
    :host([align="start"]) .tail { align-items: flex-start; }
    :host([overflow="ellipsis"]) .tail { flex-wrap: nowrap; }
    .end { flex: none; display: inline-flex; align-items: center; gap: var(--bk-space-cluster); color: var(--bk-text-muted); font-size: var(--bk-type-small); }

    /* href: the title link covers the row; end controls sit above it */
    .link { outline: none; }
    .link::after { content: ""; position: absolute; inset: 0; border-radius: inherit; }
    /* A press on the title text lands on the link, so the row drags like a link (Chromium starts no drag from text slotted into a link). */
    .link slot { pointer-events: none; }
    .end { position: relative; z-index: 1; }
    :host([href]) .row { --_bk-item-pad-inline: var(--_bk-item-link-pad, var(--bk-space-3)); }
    :host([unread]) .row { --_bk-item-pad-inline: var(--bk-space-3); }
    :host([unread]) .row { background: var(--bk-item-unread-bg, var(--bk-accent-soft)); }
    /* In a group with unread rows, a read row keeps the dot's room, so its title starts where the others start. */
    :host(:not([unread])) .row { padding-inline-start: calc(var(--bk-item-pad-inline, var(--_bk-item-inset, var(--_bk-item-pad-inline))) + var(--_bk-item-dot-reserve, 0px)); }
    .dot { flex: none; inline-size: var(--bk-item-unread-dot-size, var(--bk-space-2)); block-size: var(--bk-item-unread-dot-size, var(--bk-space-2)); border-radius: 50%; background: var(--bk-item-unread-dot, var(--bk-accent-solid)); }
    @media (forced-colors: active) { .dot { background: Highlight; } }
    @media (hover: hover) { :host([href]) .row:hover { background: var(--bk-item-hover-bg, var(--bk-hover)); } }
    :host([href]) .row:active { background: var(--bk-item-pressed-bg, var(--bk-pressed)); }
    .row:has(.link:focus-visible) { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }

    /* A row of a selectable group: the host takes focus, the ring sits on the row. */
    :host(:state(selectable)) { outline: none; }
    :host(:state(selectable)) .row { --_bk-item-pad-inline: var(--bk-space-3); cursor: pointer; user-select: none; -webkit-tap-highlight-color: transparent; }
    @media (hover: hover) { :host(:state(selectable)) .row:hover { background: var(--bk-item-hover-bg, var(--bk-hover)); } }
    :host(:state(selectable)) .row:active { background: var(--bk-item-pressed-bg, var(--bk-pressed)); }
    :host(:state(selected)) .row { background: var(--bk-item-selected-bg, var(--bk-selected)); }
    :host(:state(selected)) .title { color: var(--bk-item-selected-fg, var(--bk-accent-text)); }
    :host(:state(selectable):focus-visible) .row { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }
    /* Edit mode: a checkbox at the start (the selection), the handle at the end. */
    .box {
      flex: none; display: inline-grid; place-items: center; inline-size: var(--bk-item-edit-box-size, var(--bk-icon-md)); block-size: var(--bk-item-edit-box-size, var(--bk-icon-md));
      border: var(--bk-border-width) solid var(--bk-item-edit-box-border, var(--bk-line-strong)); border-radius: var(--bk-radius-sm); color: transparent; --bk-icon-size: var(--bk-icon-sm);
    }
    :host(:state(selected)) .box { background: var(--bk-item-edit-box-checked-bg, var(--bk-accent-solid)); border-color: var(--bk-item-edit-box-checked-bg, var(--bk-accent-solid)); color: var(--bk-item-edit-box-checked-fg, var(--bk-on-accent)); }
    :host(:state(editing)) .check { display: none; }
    :host(:state(editing)) .row { gap: var(--bk-item-edit-gap, var(--bk-space-3)); }
    .handle { flex: none; display: inline-flex; align-items: center; }
    .check { flex: none; display: inline-flex; visibility: hidden; color: var(--bk-item-selected-fg, var(--bk-accent-text)); --bk-icon-size: var(--bk-icon-sm); }
    :host(:state(selected)) .check { visibility: inherit; }
    @media (forced-colors: active) {
      .row:has(.link:focus-visible), :host(:state(selectable):focus-visible) .row { outline-color: Highlight; }
      :host(:state(selected)) .row { outline: var(--bk-border-width) solid Highlight; }
      :host(:state(selected)) .check { color: Highlight; }
      :host(:state(selected)) .box { background: Highlight; border-color: Highlight; color: HighlightText; }
    }
  `];render(){let e=!!this.icon||this.slots.has("start"),t=!!this.description||this.slots.has("description"),a=this.unread?n`<span class="sr-only">${this.i18n.t("unread")}, </span>`:c,i=this.slots.has("swipe-start"),o=this.slots.has("swipe-end"),s=this.href?n`<a class="title link" part="title" href=${this.links.href(this.href)} @click=${this.links.click} target=${k(this.target)}
          rel=${k(this.rel??(this.target==="_blank"?"noopener noreferrer":void 0))}
          download=${k(this.download)}>${a}<slot></slot></a>`:n`<span class="title" part="title">${a}<slot></slot></span>`,l=this.selectable?"gridcell":c,d=n`<div class="row" part="base">
      ${this.editing&&this.selectable?n`<span class="box" part="box" aria-hidden="true"><bk-icon name="check"></bk-icon></span>`:c}
      ${this.unread?n`<span class="dot" aria-hidden="true"></span>`:c}
      <span class="lead" role=${l}><span class="start" part="start" ?hidden=${!e}><slot name="start">${this.icon?n`<bk-icon name=${this.icon}></bk-icon>`:c}</slot></span>
      <span class="text">
        ${s}
        <span class="desc" part="description" ?hidden=${!t}><slot name="description">${this.description}</slot></span>
      </span></span>
      <span class="tail" ?hidden=${!this.slots.has("end")&&!this.editing&&!this.selectable}><span class="end" part="end" role=${l} ?hidden=${!this.slots.has("end")}><slot name="end"></slot></span>
      ${this.editing?n`<span class="handle" part="handle"><slot name="handle"></slot></span>`:c}
      ${this.selectable?n`<span class="check" part="check" aria-hidden="true"><bk-icon name="check"></bk-icon></span>`:c}</span>
    </div>`;return n`<div class=${i||o?"swipe on":"swipe"} @scroll=${this.onSwipeScroll} @keydown=${this.onSwipeKey}>
      <div class="swipe-start" part="swipe-start" ?hidden=${!i} ?inert=${this.swipe!=="start"}><slot name="swipe-start"></slot></div>
      ${d}
      <div class="swipe-end" part="swipe-end" ?hidden=${!o} ?inert=${this.swipe!=="end"}><slot name="swipe-end"></slot></div>
    </div>`}};g("bk-item",Ua);var vs="input, textarea, select, [contenteditable]:not([contenteditable='false'])",H$=`a[href], button, summary, label, ${vs}, [role=button], [role=link], [role=menuitem], [role=checkbox], [role=switch], [role=tab], [role=slider], [role=textbox]`;function Wa(r){r.preventDefault()}function ks(r){r.preventDefault(),r.stopPropagation(),window.removeEventListener("click",ks,!0)}function Gd(){window.addEventListener("click",ks,!0),setTimeout(()=>window.removeEventListener("click",ks,!0),0)}function Jd(r){let e=[],t=r;for(;t&&(t=t.assignedSlot??t.parentNode??null,t instanceof ShadowRoot&&(t=t.host),!(!(t instanceof Element)||t===document.documentElement||t===document.body));){let a=getComputedStyle(t);/(auto|scroll|overlay)/.test(a.overflowY+a.overflowX)&&e.push(t)}return document.scrollingElement&&e.push(document.scrollingElement),e}function Yd(r,e,t){for(let a of r){let i=a===document.scrollingElement,o=i?{top:0,left:0,bottom:innerHeight,right:innerWidth}:a.getBoundingClientRect();if(!i&&(e<o.left||e>o.right||t<o.top||t>o.bottom))continue;let s=u=>u<48?Math.ceil(18*(1-Math.max(u,0)/48)):0,l=s(o.bottom-t)-s(t-o.top),d=s(o.right-e)-s(e-o.left),h=l>0&&a.scrollTop+a.clientHeight<a.scrollHeight||l<0&&a.scrollTop>0,p=d>0&&a.scrollLeft+a.clientWidth<a.scrollWidth||d<0&&a.scrollLeft>0;if(h||p){a.scrollBy(p?d:0,h?l:0);return}}}var Uu=new se(ue,"bk-menu-context","bk-menu-item","bk-menu-divider");function oi(){return Uu.start()}function ea(r,e){let t=a=>{a.stopPropagation(),e.find(i=>i.key===a.detail.value)?.run()};return oi(),n`<bk-menu-context class="handle-menu" label=${r} @select=${t}>${e.map(a=>n`${a.divider?n`<bk-menu-divider></bk-menu-divider>`:c}<bk-menu-item value=${a.key} ?disabled=${a.disabled}>${a.label}</bk-menu-item>`)}</bk-menu-context>`}var ta=m`
  .handle-menu { position: absolute; inset: 0 auto auto 0; inline-size: 0; block-size: 0; overflow: visible; }
  /* The menu loads late: until then its items stay out of view. */
  .handle-menu:not(:defined) { display: none; }
`;async function aa(r,e,t){await oi(),await r.updateComplete;let a=r.renderRoot.querySelector(".handle-menu");if(!a)return;await a.updateComplete;let i=e.getBoundingClientRect();await a.showAt(t?.x??i.left,t?.y??i.bottom,e)}var si=m`
  [popover][data-sheet] {
    --_bk-popup-shift: 0 100%;
    position: fixed; inset: auto 0 var(--bk-keyboard-inset, 0px) 0; width: auto; min-width: 0 !important; max-width: none; margin: 0;
    max-height: min(var(--bk-popover-sheet-max-height, 90dvh), calc(100dvh - var(--bk-safe-top) - var(--bk-space-4)));
    padding-inline: max(var(--_bk-popup-padding, var(--bk-space-3)), var(--bk-safe-start), var(--bk-safe-end));
    padding-block-end: max(var(--_bk-popup-padding, var(--bk-space-3)), var(--bk-safe-bottom));
    border-radius: var(--bk-popover-sheet-radius, var(--bk-radius-xl)) var(--bk-popover-sheet-radius, var(--bk-radius-xl)) 0 0;
    border-block-end-width: 0;
  }
  [popover][data-sheet]::backdrop {
    background: var(--bk-popover-sheet-backdrop, var(--bk-scrim)); opacity: 0;
    transition: opacity var(--bk-duration-fast) var(--bk-ease), overlay var(--bk-duration-fast) allow-discrete, display var(--bk-duration-fast) allow-discrete;
  }
  [popover][data-sheet]:popover-open::backdrop { opacity: 1; }
  @starting-style { [popover][data-sheet]:popover-open::backdrop { opacity: 0; } }
`;function ni(r,e){let t=Lr(r,e);if(r.toggleAttribute("data-sheet",t),t){for(let a of["position","inset","margin","left","top","min-width","position-anchor","position-area","position-try-fallbacks"])r.style.removeProperty(a);delete r.dataset.side}return t}S("de","internal/popover-base",{close:"Schlie\xDFen",content:"Inhalt",dialog:"Dialog",menu:"Men\xFC"});Zr();var ra=class extends w{static properties={open:{type:Boolean,reflect:!0},placement:{reflect:!0,useDefault:!0},label:{},htmlFor:{attribute:"for"},sheet:{reflect:!0,useDefault:!0}};i18n=new C(this);fallbackNameKey="dialog";trigger=null;popupRole="dialog";openFocus="content";stopAnchor;forTarget=null;openAtPointerDown=!1;restoreFocus=!1;skipFocusRestore=!1;get defaultSheet(){return"auto"}constructor(){super(),this.open=!1,this.placement="bottom-start",this.sheet=this.defaultSheet,this.addEventListener("command",e=>this.onCommand(e))}static styles=[x,Ze,Ke,si,m`
    :host { display: inline-block; vertical-align: middle; }
    /* A container can let the trigger fill its row: bk-nav sets grid for a menu among its items. */
    .anchor { display: var(--_bk-popover-anchor-display, inline-flex); vertical-align: middle; max-width: 100%; }
    .panel {
      --_bk-popup-bg: var(--bk-popover-bg);
      --_bk-popup-fg: var(--bk-popover-fg);
      --_bk-popup-border: var(--bk-popover-border);
      --_bk-popup-radius: var(--bk-popover-radius);
      --_bk-popup-shadow: var(--bk-popover-shadow);
      --_bk-popup-padding: var(--bk-popover-padding, var(--bk-space-3));
      --_bk-popup-offset: var(--bk-popover-offset);
      --_bk-popup-max-width: var(--bk-popover-max-width, var(--bk-popup-width-lg));
      --_bk-popup-max-height: var(--bk-popover-max-height, var(--bk-popup-height-lg));
      width: max-content;
      font-size: var(--bk-popover-font-size, var(--bk-text-md)); line-height: var(--bk-line-height-body);
    }
    .panel:focus { outline: none; }
    /* The bottom sheet: below --bk-sheet-below the panel rises from the bottom edge over a scrim. */
    .sheet-handle { display: none; }
    .panel[data-sheet]:popover-open { display: flex; flex-direction: column; }
    .panel[data-sheet] > :not(.sheet-handle) { min-block-size: 0; }
    .panel[data-sheet] .sheet-handle {
      flex: none; display: grid; place-items: center; min-block-size: var(--bk-target-min); margin-block-start: calc(-1 * var(--bk-space-2));
      cursor: grab; touch-action: none; user-select: none;
    }
    .sheet-handle::before {
      content: ""; inline-size: var(--bk-space-10); block-size: var(--bk-space-1); border-radius: var(--bk-radius-full);
      background: var(--bk-popover-sheet-handle-color, var(--bk-line-strong));
    }
    .panel[data-sheet].dragging { transition: none; }
  `];get panel(){return this.renderRoot?.querySelector(".panel")??null}get anchorEl(){return this.renderRoot?.querySelector(".anchor")??null}show(){this.open=!0}hide(){this.open=!1}toggle(e){this.open=e??!this.open}resolveFor(){let e=this.htmlFor?this.getRootNode().getElementById?.(this.htmlFor)??null:null;e!==this.forTarget&&(this.unlistenFor(),this.forTarget=e,e?(e.addEventListener("pointerdown",this.onForPointerDown),e.addEventListener("click",this.onForClick),e.addEventListener("keydown",this.onForKeydown),e.addEventListener("pointerenter",this.onForEnter),e.addEventListener("pointerleave",this.onForLeave),this.trigger=e):this.trigger&&!this.trigger.assignedSlot&&(this.trigger=null),this.syncTrigger())}unlistenFor(){let e=this.forTarget;e&&(e.removeEventListener("pointerdown",this.onForPointerDown),e.removeEventListener("click",this.onForClick),e.removeEventListener("keydown",this.onForKeydown),e.removeEventListener("pointerenter",this.onForEnter),e.removeEventListener("pointerleave",this.onForLeave),B(e,{haspopup:null,expanded:null,controls:null}),this.forTarget=null)}onForPointerDown=()=>this.onTriggerPointerDown();onForClick=e=>this.onTriggerClick(e);onForKeydown=e=>{this.onTriggerKeydown(e),this.escape(e)};onForEnter=e=>this.onHoverPointer("trigger",!0,e);onForLeave=e=>this.onHoverPointer("trigger",!1,e);connectedCallback(){super.connectedCallback(),this.htmlFor&&this.resolveFor()}disconnectedCallback(){super.disconnectedCallback(),this.unlistenFor(),this.onClosed(),this.stopAnchor?.(),this.stopAnchor=void 0}onSheetDown(e){let t=this.panel;if(!t||e.button!==0)return;let a=e.clientY,i=e.timeStamp;t.classList.add("dragging");let o=0,s=d=>{d.pointerId===e.pointerId&&(o=Math.max(0,d.clientY-a),t.style.translate=`0 ${o}px`)},l=d=>{if(d.pointerId!==e.pointerId)return;window.removeEventListener("pointermove",s),window.removeEventListener("pointerup",l),window.removeEventListener("pointercancel",l),t.classList.remove("dragging");let h=o>24&&o/Math.max(1,d.timeStamp-i)>.5,p=o>t.offsetHeight/3;d.type==="pointerup"&&(h||p)&&this.hide(),t.style.translate=""};window.addEventListener("pointermove",s),window.addEventListener("pointerup",l),window.addEventListener("pointercancel",l)}commandSource=null;commandPointerOpen;onCommandPointerDown=()=>this.commandPointerOpen=this.open;onCommand(e){let{command:t,source:a}=Vr(e),i={"--show":"show","show-popover":"show","--hide":"hide","hide-popover":"hide","--toggle":"toggle","toggle-popover":"toggle"}[t];if(!i)return;a&&(!this.trigger||this.trigger===this.commandSource)&&a!==this.forTarget&&this.adoptCommandSource(a);let o=this.commandPointerOpen??this.open,s=this.commandPointerOpen===void 0;if(this.commandPointerOpen=void 0,i==="hide"||i==="toggle"&&o)return this.hide();this.commandSource&&Da(this.commandSource)||(this.openFocus=s?"first":"panel",this.show())}adoptCommandSource(e){this.commandSource!==e&&(this.commandSource?.removeEventListener("pointerdown",this.onCommandPointerDown),this.commandSource&&B(this.commandSource,{haspopup:null,expanded:null,controls:null}),this.commandSource=e,this.trigger=e,e.addEventListener("pointerdown",this.onCommandPointerDown))}updated(e){if(super.updated(e),(e.has("htmlFor")||e.has("open")&&this.open&&this.htmlFor)&&this.resolveFor(),!e.has("open"))return;let t=this.panel;if(!(!t||!this.isConnected)){if(this.open&&!t.matches(":popover-open")){this.skipFocusRestore=!1;let a=!this.manual&&ni(t,this.sheet);this.manual&&t.removeAttribute("data-sheet"),a&&(t.style.marginTop="");try{t.showPopover(this.trigger?{source:this.trigger}:void 0)}catch{t.showPopover()}if(this.stopAnchor?.(),this.stopAnchor=void 0,!a){let i=this.forTarget??this.virtualAnchor()??this.commandSource??this.anchorEl;this.stopAnchor=Ee(t,i,{placement:this.placement,offset:Qe(t)})}this.syncTrigger(),this.onOpened(),this.manual||this.focusOnOpen(this.openFocus),this.openFocus="content"}else!this.open&&t.matches(":popover-open")&&(t.hidePopover(),this.syncTrigger());this.open||this.onClosed()}}get manual(){return!1}get triggerPassive(){return!1}virtualAnchor(){return null}onHoverPointer(e,t,a){}onOpened(){}onClosed(){}focusOnOpen(e){let t=[...this.querySelectorAll("*")].filter(a=>!this.trigger?.contains(a));for(let a of[...t.filter(Ia),...t])if(!(a.getAttribute("tabindex")==="-1"||a.disabled)&&(a.focus({preventScroll:!0}),pe(a,V())))return}syncTrigger(){let e=this.trigger;if(!e)return;let t=this.panel?.querySelector("slot:not([name])")?.assignedElements()??null;this.triggerPassive?B(e,{haspopup:null,expanded:null,controls:null,details:t}):B(e,{haspopup:this.popupRole,expanded:this.open,controls:t,details:null});let a=this.panel;a&&"ariaLabelledByElements"in a&&(a.ariaLabelledByElements=this.label?null:[e])}async onTriggerSlot(e){let t=e.target.assignedElements()[0]??null;this.forTarget||t===this.trigger||(this.trigger&&B(this.trigger,{haspopup:null,expanded:null,controls:null}),this.trigger=t,this.requestUpdate(),await Dr(t),this.trigger===t&&this.syncTrigger())}onTriggerPointerDown(){this.openAtPointerDown=this.open}onTriggerClick(e){if(this.triggerPassive||!this.trigger||!e.composedPath().includes(this.trigger))return;let t=e.detail>0?this.openAtPointerDown:this.open;if(this.openAtPointerDown=!1,t){this.hide();return}Da(this.trigger)||(this.openFocus=e.detail===0?"first":"panel",this.show())}get focusReturn(){return this.trigger}focusInPanel(){let e=V();return pe(this,e)&&!pe(this.trigger,e)}onTriggerKeydown(e){}onPanelKeydown(e){}escape(e){e.key!=="Escape"||e.defaultPrevented||e.isComposing||!this.open||this.manual||(e.preventDefault(),this.hide())}onBeforeToggle(e){e.newState==="closed"&&(this.restoreFocus=!this.skipFocusRestore&&this.focusInPanel(),this.skipFocusRestore=!1)}onToggle(e){if(e.newState==="open"){Z(this,"open"),Y(this,!0);return}this.stopAnchor?.(),this.stopAnchor=void 0,this.open&&(this.open=!1),this.syncTrigger();let t=this.focusReturn;this.restoreFocus&&!pe(t,V())&&t?.focus(),this.restoreFocus=!1,Z(this,"close"),Y(this,!1)}get panelPart(){return"panel"}renderAnchor(){return n`<span class="anchor" part="anchor" @pointerdown=${this.onTriggerPointerDown} @click=${this.onTriggerClick}
        @pointerenter=${e=>this.onHoverPointer("trigger",!0,e)} @pointerleave=${e=>this.onHoverPointer("trigger",!1,e)}
        @keydown=${e=>{this.onTriggerKeydown(e),this.escape(e)}}><slot name="trigger" @slotchange=${this.onTriggerSlot}></slot></span>`}render(){return n`${this.renderAnchor()}
      <div class="panel" part=${this.panelPart} popover=${this.manual?"manual":"auto"} role=${this.popupRole} tabindex="-1"
          aria-label=${k(this.label||(this.trigger?void 0:this.i18n.t(this.fallbackNameKey)))} aria-orientation=${this.popupRole==="menu"?"vertical":c}
          @beforetoggle=${this.onBeforeToggle} @toggle=${this.onToggle} @keydown=${e=>{this.onPanelKeydown(e),this.escape(e)}}
          @pointerenter=${e=>this.onHoverPointer("panel",!0,e)} @pointerleave=${e=>this.onHoverPointer("panel",!1,e)}
          @mousedown=${e=>this.onPanelMouseDown(e)}>
        <div class="sheet-handle" aria-hidden="true" @pointerdown=${this.onSheetDown}></div>
        ${this.renderPanel()}
      </div>
      ${this.renderExtra()}`}onPanelMouseDown(e){}renderExtra(){return c}renderPanel(){return n`<slot></slot>`}};var Wu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h249q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H180v600h600v-249q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v249q0 24-18 42t-42 18H180Zm600-617L403-360q-9 9-21 8.5t-21-9.5q-9-9-9-21t9-21l377-377H549q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h261q12.75 0 21.38 8.62Q840-822.75 840-810v261q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-188Z"/></svg>';y({external:Wu});var ju='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M150-240q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h660q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H150Zm0-210q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h660q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H150Zm0-210q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h660q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H150Z"/></svg>';y({menu:ju});S("de","components/bk-menu-item",{close:"Schlie\xDFen",menu:"Men\xFC",menuItemRemove:"{item} entfernen",menuItemRemoveHint:"Mit Entf entfernen",opensInNewTab:"(\xF6ffnet in neuem Tab)",remove:"Entfernen"});var gs=new Set,Xd=150,Ku=300,ws=(r,e,t)=>(r.x-t.x)*(e.y-t.y)-(e.x-t.x)*(r.y-t.y);function Zu(r,e,t,a){let i=ws(r,e,t),o=ws(r,t,a),s=ws(r,a,e);return!((i<0||o<0||s<0)&&(i>0||o>0||s>0))}var Pe=class extends w{static shadowRootOptions={...w.shadowRootOptions,delegatesFocus:!0};static properties={value:{},icon:{},tone:{reflect:!0,useDefault:!0},type:{reflect:!0,useDefault:!0},checked:{type:Boolean,reflect:!0},current:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},name:{},href:{},target:{},rel:{},download:{},shortcut:{},description:{},tile:{type:Boolean,reflect:!0},removable:{type:Boolean,reflect:!0},removeLabel:{attribute:"remove-label"},tabStop:{attribute:!1},expanded:{state:!0}};internals;slots=new A(this);stopAnchor;openTimer=0;closeTimer=0;lastPoint=null;edge=null;owner=null;links=new H(this);i18n=new C(this);constructor(){super(),this.value="",this.tone="neutral",this.type="item",this.checked=!1,this.current=!1,this.disabled=!1,this.name="",this.tile=!1,this.removable=!1,this.tabStop=!1,this.expanded=!1,this.internals=this.attachInternals(),this.internals.role="none",this.addEventListener("click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}),this.addEventListener("keydown",this.onKeydown),this.addEventListener("focusout",this.onFocusout)}disconnectedCallback(){super.disconnectedCallback(),this.closeSubmenu()}get hasSubmenu(){return this.slots.has("submenu")}get submenuOpen(){return this.expanded}get submenuPanel(){return this.renderRoot?.querySelector(".submenu")??null}get submenuList(){return this.querySelector(':scope > [slot="submenu"]')}openSubmenu(e="first"){if(!(!this.hasSubmenu||this.disabled)){if(clearTimeout(this.openTimer),clearTimeout(this.closeTimer),!this.expanded){let t=this.submenuPanel,a=this.control;if(!t||!a)return;this.expanded=!0,t.showPopover(),this.stopAnchor=Ee(t,a,{placement:"end-start",offset:Qe(t)}),gs.add(this),document.addEventListener("pointermove",this.onDocumentPointerMove,{passive:!0}),this.owner=this.parentElement?.closest("bk-menu, bk-popover")??null,this.owner?.addEventListener("close",this.onOwnerClose)}e!=="none"&&this.submenuList?.focusItem(e)}}closeSubmenu(e=!1){if(clearTimeout(this.openTimer),clearTimeout(this.closeTimer),this.lastPoint=this.edge=null,this.expanded){this.expanded=!1,this.stopAnchor?.(),this.stopAnchor=void 0;let t=this.submenuPanel;t?.matches(":popover-open")&&t.hidePopover(),gs.delete(this),document.removeEventListener("pointermove",this.onDocumentPointerMove),this.owner?.removeEventListener("close",this.onOwnerClose),this.owner=null;for(let a of this.querySelectorAll("bk-menu-item"))a.closeSubmenu()}e&&this.focus()}onOwnerClose=()=>this.closeSubmenu();transit(e){if(!this.lastPoint||!this.expanded)return!1;if(!this.edge){let t=this.submenuPanel.getBoundingClientRect(),a=getComputedStyle(this).direction==="rtl"?t.right:t.left;this.edge=[{x:a,y:t.top},{x:a,y:t.bottom}]}return Zu(e,this.lastPoint,this.edge[0],this.edge[1])}static pointerInTransit(e){for(let t of gs)if(!e.composedPath().includes(t)&&t.transit({x:e.clientX,y:e.clientY}))return!0;return!1}onDocumentPointerMove=e=>{let t={x:e.clientX,y:e.clientY};if(e.composedPath().includes(this)){clearTimeout(this.closeTimer),this.edge=null,e.composedPath().includes(this.control)&&(this.lastPoint=t);return}clearTimeout(this.closeTimer),this.closeTimer=window.setTimeout(()=>this.closeSubmenu(),this.transit(t)?Ku:Xd/3)};onRowPointerEnter=e=>{e.pointerType!=="mouse"||!this.hasSubmenu||this.disabled||this.expanded||(clearTimeout(this.openTimer),this.openTimer=window.setTimeout(()=>this.openSubmenu("none"),Xd))};onRowPointerLeave=()=>clearTimeout(this.openTimer);onKeydown=e=>{if(e.key==="Delete"&&this.removable&&!this.disabled&&!e.defaultPrevented&&this.control&&e.composedPath()[0]===this.control){e.preventDefault(),this.requestRemove();return}if(!this.hasSubmenu||this.disabled||e.defaultPrevented)return;let t=this.matches(":dir(rtl)"),a=t?"ArrowLeft":"ArrowRight",i=t?"ArrowRight":"ArrowLeft";!!this.control&&e.composedPath().includes(this.control)?e.key===a?(e.preventDefault(),e.stopPropagation(),this.openSubmenu("first")):e.key===i&&this.expanded&&(e.preventDefault(),e.stopPropagation(),this.closeSubmenu()):this.expanded&&(e.key===i||e.key==="Escape")&&(e.preventDefault(),e.key!=="Escape"&&e.stopPropagation(),this.closeSubmenu(!0))};onFocusout=e=>{let t=e.relatedTarget;!this.expanded||!t||this.contains(t)||this.closeSubmenu()};get text(){return ce(this).replace(/\s+/g," ").trim()}get descriptionText(){let e=T(this)?.querySelector(':scope > [slot="description"]');return(this.description||e?.textContent||"").replace(/\s+/g," ").trim()}get effectiveValue(){return this.value||this.text}get control(){return this.renderRoot?.querySelector(".item")??null}focus(e){let t=this.control;t?t.focus(e):super.focus(e)}requestRemove(){!this.removable||this.disabled||M(this,"remove",{value:this.effectiveValue,item:this})}onRemoveClick=e=>{e.preventDefault(),e.stopPropagation(),this.requestRemove()};click(){let e=this.control;e?e.click():super.click()}static styles=[x,I,Ze,Ke,m`
    :host {
      display: block;
      --_bk-menu-item-fg: var(--bk-menu-item-fg, var(--bk-text));
      --_bk-menu-item-icon: var(--bk-menu-item-icon-color, var(--bk-text-muted));
      --_bk-menu-item-highlight: var(--bk-menu-item-hover-bg, var(--bk-hover));
    }
    :host([tone="danger"]) {
      --_bk-menu-item-fg: var(--bk-menu-item-danger-fg, var(--bk-danger-text));
      --_bk-menu-item-icon: var(--bk-menu-item-danger-fg, var(--bk-danger-text));
      --_bk-menu-item-highlight: var(--bk-menu-item-danger-hover-bg, var(--bk-danger-soft));
    }
    /* A containing block: the text for a screen reader (sr-only) does not escape it and scroll the menu. */
    .item {
      position: relative; display: flex; align-items: center; gap: var(--bk-menu-item-gap, var(--bk-row-gap));
      min-height: var(--bk-menu-item-height, var(--bk-row-height)); padding: var(--bk-menu-item-padding, var(--_bk-menu-row-pad, var(--bk-row-pad)) var(--bk-row-pad-inline));
      padding-inline-end: var(--bk-menu-item-padding-end, var(--bk-row-pad-inline));
      border-radius: var(--bk-menu-item-radius, var(--bk-row-radius));
      font-size: var(--bk-menu-item-font-size, var(--bk-text-md)); line-height: var(--bk-line-height-tight);
      color: var(--_bk-menu-item-fg); text-decoration: none; white-space: nowrap; cursor: pointer; user-select: none;
      -webkit-tap-highlight-color: transparent; outline: none;
      transition: background-color var(--bk-duration-fast);
    }
    :host([current]) .item { background: var(--bk-menu-item-current-bg, var(--bk-selected)); }
    /* Focus follows the pointer in a menu, so the focused item and the hovered one look the same. */
    .item:focus { background: var(--_bk-menu-item-highlight); }
    @media (hover: hover) { :host(:not([disabled])) .item:hover { background: var(--_bk-menu-item-highlight); } }
    :host(:not([disabled])) .item:active { background: var(--bk-menu-item-pressed-bg, var(--bk-pressed)); } /* as specific as hover: a press is always over the item */
    /* Keyboard focus also gets the ring, inside the item because the menu panel clips. */
    .item:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }
    .text { flex: 1; min-width: 0; display: grid; }
    .label, .description { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
    /* A description is a sentence: it wraps instead of being cut off; the label stays on one line. */
    .description {
      display: flex; align-items: center; gap: var(--bk-space-1); white-space: normal; text-wrap: pretty;
      font-size: var(--bk-menu-item-description-font-size, var(--bk-text-sm)); color: var(--bk-menu-item-description-color, var(--bk-text-muted));
    }
    .description[hidden], .preview[hidden] { display: none; }
    .new-tab { flex: none; --bk-icon-size: var(--bk-menu-item-new-tab-size, var(--bk-icon-xs)); color: var(--_bk-menu-item-icon); }
    :host(:dir(rtl)) .new-tab { scale: -1 1; }
    /* Tile: the preview above the label as its caption. */
    :host([tile]) .item {
      flex-direction: column; justify-content: start; gap: var(--bk-space-1); padding: var(--bk-menu-item-tile-padding, var(--bk-space-1-5));
      white-space: normal; text-align: center; font-size: var(--bk-menu-item-font-size, var(--bk-text-sm));
    }
    :host([tile]) .text { flex: none; }
    .preview { display: grid; place-items: center; }
    bk-icon, ::slotted(bk-icon) { flex: none; color: var(--_bk-menu-item-icon); --bk-icon-size: var(--bk-icon-sm); }
    /* Start content sits in the icon column: something smaller than an icon (a status dot) is centred in it. */
    /* The start column centres what it holds; the slotted element keeps its own box (a status dot stays a dot). */
    .start {
      flex: none; display: inline-flex; align-items: center; justify-content: center;
      min-inline-size: var(--bk-menu-item-start-size, var(--bk-icon-sm));
    }
    .start[hidden] { display: none; }
    /* A checkbox or radio item reserves its check column at the start, empty while unchecked: the end mirrors it, so
       the text sits as far from the right edge as the first thing in the row from the left. */
    :host([type="checkbox"]) .item, :host([type="radio"]) .item {
      padding-inline-end: var(--bk-menu-item-padding-end,
        calc(var(--bk-row-pad-inline) + var(--bk-icon-sm) + var(--bk-menu-item-gap, var(--bk-row-gap))));
    }
    .check { color: var(--bk-menu-item-check-color, var(--bk-accent-text)); visibility: hidden; }
    :host([checked]) .check { visibility: inherit; }
    :host([tone="danger"]) .check { color: inherit; }
    .shortcut {
      margin-inline-start: var(--bk-space-4); color: var(--bk-menu-item-shortcut-color, var(--bk-text-muted));
      font-size: var(--bk-text-xs);
    }
    /* Keycaps stay inside the text line, so rows with and without a shortcut are equally tall. */
    bk-kbd.shortcut { --bk-kbd-fg: var(--bk-menu-item-shortcut-color, var(--bk-text-muted)); margin-block: calc(-1 * var(--bk-space-0)); }
    .chevron { flex: none; margin-inline-start: var(--bk-space-2); color: var(--bk-menu-item-chevron-color, var(--bk-text-muted)); --bk-icon-size: var(--bk-icon-sm); }
    :host(:dir(rtl)) .chevron { scale: -1 1; }
    /* The remove button: a pointer target at the end of the row. The row keeps its height. */
    .remove {
      flex: none; display: inline-grid; place-items: center; position: relative;
      inline-size: var(--bk-menu-item-remove-size, var(--bk-space-6)); block-size: var(--bk-menu-item-remove-size, var(--bk-space-6));
      margin-block: calc(-1 * var(--bk-space-1)); border-radius: var(--bk-radius-sm);
      color: var(--bk-menu-item-remove-fg, var(--bk-text-muted)); cursor: pointer;
      transition: background-color var(--bk-duration-fast), color var(--bk-duration-fast);
    }
    .remove bk-icon { color: inherit; --bk-icon-size: var(--bk-icon-xs); }
    .remove::before { content: ""; position: absolute; inset-inline: 0; inset-block: min(0px, calc((100% - var(--bk-target-min)) / 2)); }
    @media (hover: hover) { .remove:hover { background: var(--bk-menu-item-remove-hover-bg, var(--bk-hover)); color: var(--bk-text); } }
    .remove:active { background: var(--bk-menu-item-pressed-bg, var(--bk-pressed)); }
    /* The parent of an open submenu keeps its highlight while focus is in the submenu. */
    .item.open { background: var(--_bk-menu-item-highlight); }
    .submenu {
      --_bk-popup-bg: var(--bk-menu-submenu-bg, var(--bk-menu-bg));
      --_bk-popup-fg: var(--bk-menu-fg);
      --_bk-popup-border: var(--bk-menu-submenu-border, var(--bk-menu-border));
      --_bk-popup-radius: var(--bk-menu-submenu-radius, var(--bk-menu-radius, var(--_bk-popup-row-radius)));
      --_bk-popup-shadow: var(--bk-menu-submenu-shadow, var(--bk-menu-shadow));
      --_bk-popup-padding: var(--bk-menu-submenu-padding, var(--bk-menu-padding));
      --_bk-popup-offset: var(--bk-menu-submenu-offset);
      --_bk-popup-max-width: var(--bk-popup-width-md);
      --_bk-popup-max-height: var(--bk-menu-submenu-max-height, var(--bk-popup-height-md));
      min-width: var(--bk-menu-submenu-min-width, var(--bk-popup-min-width));
      /* The items of the submenu are rows of a list: the panel itself takes no focus ring. */
      outline: none;
    }
    :host([disabled]) .item { opacity: var(--bk-disabled-opacity); cursor: not-allowed; }
    :host([disabled]) .item:focus, :host([disabled]) .item:active { background: none; }
    @media (forced-colors: active) {
      .item:focus { outline: 2px solid Highlight; outline-offset: -2px; }
      :host([disabled]) .item { color: GrayText; opacity: 1; }
      :host([current]) .item { outline: var(--bk-border-width) solid Highlight; outline-offset: calc(-1 * var(--bk-border-width)); }
    }
  `];get hasStart(){return!!T(this)?.querySelector(':scope > [slot="start"]')}get hasDescription(){return!!this.description||!!T(this)?.querySelector(':scope > [slot="description"]')}render(){let e=this.type==="checkbox"||this.type==="radio",t=this.type==="checkbox"?"menuitemcheckbox":this.type==="radio"?"menuitemradio":"menuitem",a=od(this.shortcut),i=this.removable&&!this.disabled,s=[a?Kt(this.shortcut):"",i?"Delete":""].filter(Boolean).join(" ")||c,l=i?this.i18n.t("menuItemRemoveHint"):c,d=i?n`<span class="remove" part="remove" aria-hidden="true" title=${this.removeLabel||this.i18n.t("menuItemRemove",{item:this.text})}
          @click=${this.onRemoveClick}><bk-icon name="close"></bk-icon></span>`:c,h=n`
      ${e?n`<bk-icon class="check" part="check" name="check"></bk-icon>`:c}
      <span class="preview" part="preview" ?hidden=${!this.tile}><slot name="preview"></slot></span>
      <span class="start" ?hidden=${!this.icon&&!this.hasStart}><slot name="start" @slotchange=${()=>this.requestUpdate()}>${this.icon?n`<bk-icon name=${this.icon}></bk-icon>`:c}</slot></span>
      <span class="text"><span class="label"><slot></slot></span><span class="description" part="description" ?hidden=${!this.hasDescription}><slot name="description" @slotchange=${()=>this.requestUpdate()}>${this.description}</slot></span></span>
      ${this.href&&this.target==="_blank"&&!this.disabled?n`<bk-icon class="new-tab" part="new-tab" name="external"></bk-icon><span class="sr-only">${this.i18n.t("opensInNewTab")}</span>`:c}
      <slot name="end">${this.shortcut?a?n`<bk-kbd class="shortcut" part="shortcut" size="sm" keys=${this.shortcut} aria-hidden="true"></bk-kbd>`:n`<span class="shortcut" part="shortcut">${this.shortcut}</span>`:c}</slot>`,p=this.tabStop&&!this.disabled?"0":"-1",u=this.hasSubmenu,f=u?n`<bk-icon class="chevron" part="chevron" name="chevron-right"></bk-icon>`:c,$=u?"menu":c,_=u?String(this.expanded):c,R=`item${this.expanded?" open":""}`,z=n`<div class="submenu" part="submenu" popover="manual"><slot name="submenu"></slot></div>`;return this.href&&!this.disabled?n`<a class=${R} part="item" role=${t} tabindex=${p} href=${this.links.href(this.href)} @click=${this.links.click} target=${k(this.target)}
        rel=${k(this.rel??(this.target==="_blank"?"noopener noreferrer":void 0))} download=${k(this.download)}
        aria-checked=${e?String(this.checked):c} aria-current=${this.current?"true":c} aria-keyshortcuts=${s}
        aria-description=${l}>${h}${d}</a>${z}`:n`<div class=${R} part="item" role=${t} tabindex=${p}
      aria-checked=${e?String(this.checked):c} aria-disabled=${this.disabled?"true":c}
      aria-haspopup=${$} aria-expanded=${_}
      aria-current=${this.current?"true":c} aria-keyshortcuts=${s} aria-description=${l}
      @pointerenter=${this.onRowPointerEnter} @pointerleave=${this.onRowPointerLeave}>${h}${d}${f}</div>${z}`}};g("bk-menu-item",Pe);var ja=class extends w{constructor(){super();let e=this.attachInternals();e.role="presentation"}get text(){return ce(this).replace(/\s+/g," ").trim()}static styles=[x,Nt,m`
    /* In a grid of tiles a heading spans the whole row; in a list it is a row anyway. */
    :host { display: block; grid-column: 1 / -1; }
    .group-label {
      display: flex; align-items: center; gap: var(--bk-menu-label-gap, var(--bk-menu-item-gap, var(--bk-row-gap)));
      --_bk-group-label-padding: var(--bk-menu-label-padding);
      --_bk-group-label-size: var(--bk-menu-label-size);
      --_bk-group-label-weight: var(--bk-menu-label-weight);
      --_bk-group-label-color: var(--bk-menu-label-color);
    }
    .name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    ::slotted([slot="start"]) {
      flex: none; display: inline-flex; align-items: center; justify-content: center;
      inline-size: var(--bk-menu-label-start-size, var(--bk-icon-sm)); --bk-icon-size: var(--bk-icon-sm);
    }
    ::slotted([slot="end"]) {
      flex: none; display: inline-flex; align-items: center; gap: var(--bk-space-1);
      color: var(--bk-menu-label-note-color, var(--bk-text-muted)); font-size: var(--bk-menu-label-note-size, var(--bk-text-xs));
      font-weight: var(--bk-weight-regular); text-transform: none; letter-spacing: normal; --bk-icon-size: var(--bk-icon-sm);
    }
  `];render(){return n`<div class="group-label"><slot name="start"></slot><span class="name"><slot></slot></span><slot name="end"></slot></div>`}};g("bk-menu-label",ja);var ve=class{buffer="";timer;static accepts(e){return e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey}get active(){return this.buffer.length>0}find(e,t,a,i=()=>!0){clearTimeout(this.timer),this.timer=setTimeout(()=>this.buffer="",500),this.buffer+=e.toLowerCase();let o=[...this.buffer].every(d=>d===this.buffer[0]),s=o?this.buffer[0]:this.buffer,l=t.length;for(let d=1;d<=l;d++){let h=(a+(o?d:d-1)+l)%l;if(i(h)&&t[h].trim().toLowerCase().startsWith(s))return h}return-1}reset(){clearTimeout(this.timer),this.buffer=""}};var ys=class extends w{constructor(){super();let e=this.attachInternals();e.role="separator"}static styles=[x,m`
    :host {
      display: block; grid-column: 1 / -1; /* spans a grid of tiles */
      height: var(--bk-border-width); margin-block: var(--bk-menu-divider-margin, var(--bk-space-1));
      margin-inline: calc(-1 * var(--_bk-menu-bleed, 0px));
      background: var(--bk-menu-divider-color, var(--bk-line));
    }
    @media (forced-colors: active) { :host { background: CanvasText; } }
  `]};g("bk-menu-divider",ys);S("de","components/bk-menu-list",{menu:"Men\xFC",remove:"Entfernen"});function Vu(r,e){if(r instanceof Pe){e.push(r);return}let t=r.parentElement?.closest("bk-menu, bk-menu-list")??null;for(let a of r.querySelectorAll("bk-menu-item"))(a.parentElement?.closest("bk-menu, bk-menu-list")??null)===t&&e.push(a)}var xs=class extends w{static properties={label:{},variant:{reflect:!0,useDefault:!0}};internals;i18n=new C(this);typeahead=new ve;current=null;itemsObserver=q(()=>this.requestUpdate());connectedCallback(){super.connectedCallback(),this.itemsObserver.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["disabled","hidden"]}),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.itemsObserver.disconnect()}constructor(){super(),this.label="",this.variant="list",this.internals=this.attachInternals(),this.internals.role="menu",this.internals.ariaOrientation="vertical",this.addEventListener("keydown",e=>this.handleKeydown(e)),this.addEventListener("click",e=>this.onClick(e)),this.addEventListener("focusin",e=>{let t=this.itemFromEvent(e);t&&this.setTabStop(t)}),this.addEventListener("remove",e=>this.onRemove(e),!0)}onRemove(e){let t=this.itemFromEvent(e);if(!t||!t.matches(":focus-within"))return;let a=this.enabledItems,i=a.indexOf(t);(a[i+1]??a[i-1])?.focus()}static styles=[x,m`
    :host {
      display: grid; gap: var(--bk-menu-list-gap, var(--bk-row-spacing)); min-width: 0;
      --_bk-menu-row-pad: var(--bk-menu-row-pad, var(--bk-row-pad));
    }
    :host([variant="tiles"]) { grid-template-columns: repeat(var(--bk-menu-tile-columns, 4), max-content); justify-content: start; }
  `];get items(){let e=this.renderRoot?.querySelector("slot"),t=e?e.assignedElements({flatten:!0}):[...this.children],a=[];for(let i of t)Vu(i,a);return a}get enabledItems(){return this.items.filter(e=>!e.disabled&&!e.hidden)}focusItem(e,t){let a=this.enabledItems,i=e==="first"?a[0]:e==="last"?a.at(-1):a[e];return i?.focus(t),!!i}willUpdate(){this.internals.ariaLabel=this.label||this.i18n.t("menu"),this.internals.ariaOrientation=this.variant==="tiles"?null:"vertical"}updated(){this.syncTiles(),this.syncTabStop(),this.itemsObserver.disconnect(),this.itemsObserver.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["disabled","hidden"]});for(let e of this.items)this.itemsObserver.observe(e,{attributes:!0,attributeFilter:["disabled","hidden"]})}syncTiles(){let e=this.variant==="tiles";for(let t of this.items)t.tile=e}firstUpdated(){this.syncTabStop()}itemFromEvent(e){let t=e.composedPath().find(a=>a instanceof Pe);return t&&this.items.includes(t)?t:void 0}setTabStop(e){this.current=e;for(let t of this.items)t.tabStop=t===e}syncTabStop(){let e=this.enabledItems;this.setTabStop(this.current&&e.includes(this.current)?this.current:e[0]??null)}handleKeydown(e){if(e.defaultPrevented)return;let t=this.enabledItems,a=t.length;if(!a)return;let i=this.itemFromEvent(e),o=i?t.indexOf(i):-1,s=l=>t[l]?.focus();if(this.variant==="tiles"&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)){e.preventDefault();let l=Math.max(1,getComputedStyle(this).gridTemplateColumns.split(" ").length),d=getComputedStyle(this).direction==="rtl",h={ArrowRight:d?-1:1,ArrowLeft:d?1:-1,ArrowDown:l,ArrowUp:-l}[e.key];s(o<0?0:Math.min(a-1,Math.max(0,o+h)));return}switch(e.key){case"ArrowDown":e.preventDefault(),s(o<0?0:(o+1)%a);break;case"ArrowUp":e.preventDefault(),s(o<0?a-1:(o-1+a)%a);break;case"Home":case"PageUp":e.preventDefault(),s(0);break;case"End":case"PageDown":e.preventDefault(),s(a-1);break;case"Enter":case" ":if(e.key===" "&&this.typeahead.active){e.preventDefault(),this.jumpTo(" ",t,o);break}if(!i||o<0)return;e.preventDefault(),i.click();break;default:ve.accepts(e)&&(e.preventDefault(),this.jumpTo(e.key,t,o))}}jumpTo(e,t,a){let i=this.typeahead.find(e,t.map(o=>o.text),a);i>=0&&t[i].focus()}onClick(e){let t=this.itemFromEvent(e);if(!(!t||t.disabled)){if(t.hasSubmenu){t.openSubmenu(e.detail===0?"first":"none");return}if(t.type==="checkbox")t.checked=!t.checked;else if(t.type==="radio")for(let a of this.items)a.type==="radio"&&a.name===t.name&&(a.checked=a===t);M(this,"select",{value:t.effectiveValue,item:t},!0)}}render(){return n`<slot @slotchange=${()=>{this.syncTabStop(),this.syncTiles(),this.requestUpdate()}}></slot>`}};g("bk-menu-list",xs);S("de","components/bk-menu",{close:"Schlie\xDFen",content:"Inhalt",dialog:"Dialog",menu:"Men\xFC",menuFilter:"Filtern",menuNoMatches:"Keine Treffer"});var ec="bk-menu, bk-menu-context",St=class extends ra{static properties={...ra.properties,variant:{reflect:!0,useDefault:!0},filter:{type:Boolean,reflect:!0},filterLabel:{attribute:"filter-label"},query:{state:!0}};slots=new A(this);internals=this.attachInternals();filtered=new Set;constructor(){super(),this.variant="list",this.filter=!1,this.query="",this.popupRole="menu",this.fallbackNameKey="menu",this.addEventListener("close",this.clearFilter),this.addEventListener("select",e=>{!this.list||!e.composedPath().includes(this.list)||queueMicrotask(()=>{e.defaultPrevented||this.close(!0)})})}static styles=[...ra.styles,m`
    .panel {
      --_bk-popup-bg: var(--bk-menu-bg);
      --_bk-popup-fg: var(--bk-menu-fg);
      --_bk-popup-border: var(--bk-menu-border);
      --_bk-popup-radius: var(--bk-menu-radius, var(--_bk-popup-row-radius));
      --_bk-popup-shadow: var(--bk-menu-shadow);
      --_bk-popup-padding: var(--bk-menu-padding);
      --_bk-popup-offset: var(--bk-menu-offset);
      --_bk-popup-max-width: var(--bk-menu-max-width, var(--bk-popup-width-md));
      /* As tall as the room in the window: within its anchor area (position-area) 100% is the room on the side it
         opens to, less the gap to the trigger and a margin to the edge; it opens on the side with more room. */
      --_bk-popup-max-height: var(--bk-menu-max-height, calc(100% - var(--_bk-popup-offset, var(--bk-space-1)) - var(--bk-space-2)));
      position-try-order: most-height;
      min-width: var(--bk-menu-min-width, var(--bk-popup-min-width));
      /* Dividers run from panel edge to panel edge. */
      --_bk-menu-bleed: var(--bk-menu-padding, var(--bk-space-1));
    }
    /* Items with a second line can grow wider before they wrap (the panel stays as wide as its content). */
    :host(:state(described)) .panel {
      --_bk-popup-max-width: var(--bk-menu-max-width, var(--bk-popup-width-xl));
    }
    /* Tiles take the width their row needs; the viewport still bounds it. */
    :host([variant="tiles"]) .panel { --_bk-popup-max-width: var(--bk-menu-max-width, 100vw); }
    /* The panel is a column: header, filter, the items (they scroll), footer. */
    .panel:popover-open { display: flex; flex-direction: column; overflow: hidden; }
    /* The list scrolls from panel edge to panel edge, so a bleeding divider stays inside it and
       never makes it scroll sideways. */
    bk-menu-list {
      flex: 1 1 auto; min-height: 0; overflow: auto; overscroll-behavior: contain;
      margin-inline: calc(-1 * var(--_bk-menu-bleed)); padding-inline: var(--_bk-menu-bleed);
    }
    /* A section heading stays in view while its items scroll under it, on the panel's background. */
    ::slotted(bk-menu-label) {
      position: sticky; inset-block-start: 0; z-index: 1;
      background: var(--bk-menu-bg, var(--bk-layer-overlay-bg));
    }
    .filter { flex: none; padding-block-end: var(--bk-space-1); }
    .filter bk-input-text { inline-size: 100%; }
    .empty { padding: var(--bk-space-2) var(--bk-row-pad-inline); color: var(--bk-text-muted); font-size: var(--bk-text-sm); }
    .footer {
      flex: none; margin: var(--bk-space-1) calc(-1 * var(--_bk-menu-bleed)) calc(-1 * var(--_bk-menu-bleed));
      /* The footer's content starts where the labels and the items of the list start. */
      padding: var(--bk-space-2) calc(var(--bk-row-pad-inline) + var(--_bk-menu-bleed)); border-top: var(--bk-border-width) solid var(--bk-menu-footer-border, var(--bk-line));
      /* The label of a field in the footer reads like the section labels of the list. */
      --bk-field-label-size: var(--bk-menu-label-size, var(--bk-group-label-size, var(--bk-text-xs)));
      --bk-field-label-weight: var(--bk-menu-label-weight, var(--bk-group-label-weight, var(--bk-label-weight, var(--bk-weight-medium))));
      --bk-field-label-color: var(--bk-menu-label-color, var(--bk-group-label-color, var(--bk-text-muted)));
    }
    .footer[hidden] { display: none; }
    .header {
      flex: none; min-width: 0; margin: calc(-1 * var(--_bk-menu-bleed)) calc(-1 * var(--_bk-menu-bleed)) var(--bk-space-1);
      /* The header's content starts where the labels and the items of the list start. */
      padding: var(--bk-space-2) calc(var(--bk-row-pad-inline) + var(--_bk-menu-bleed));
      border-bottom: var(--bk-border-width) solid var(--bk-menu-header-border, var(--bk-line));
    }
    .header[hidden] { display: none; }
  `];get panelPart(){return"menu"}get list(){return this.renderRoot?.querySelector("bk-menu-list")??null}get items(){return[...T(this)?.querySelectorAll("bk-menu-item")??[]].filter(e=>e.closest(ec)===this&&!e.parentElement?.closest("bk-menu-item"))}itemFromEvent(e){let t=e.composedPath().find(a=>a instanceof Pe);return t&&t.closest(ec)===this?t:void 0}focusOnOpen(e){let t=this.filterField;if(t&&e!=="last"){t.focus({preventScroll:!0});return}let a=this.items.filter(s=>!s.disabled&&!s.hidden);if(a.some(s=>!s.hasUpdated)){Promise.all(a.map(s=>s.updateComplete)).then(()=>this.open&&this.focusOnOpen(e));return}let i=a.find(s=>s.type==="radio"&&s.checked),o=e==="first"||e==="content"?i??a[0]:e==="last"?a.at(-1):void 0;o?(o.focus({preventScroll:!0}),o===i&&Le(i,this)):this.panel?.focus({preventScroll:!0})}onTriggerKeydown(e){if(e.key!=="ArrowDown"&&e.key!=="ArrowUp"||!this.trigger||!e.composedPath().includes(this.trigger)||!this.open&&Da(this.trigger))return;e.preventDefault();let t=e.key==="ArrowDown"?"first":"last";if(this.open){this.focusOnOpen(t);return}this.openFocus=t,this.show()}get filterField(){return this.filter?this.renderRoot?.querySelector(".filter bk-input-text")??null:null}visibleItems(){return this.items.filter(e=>!e.disabled&&!e.hidden)}applyFilter(e){this.query=e;for(let l of this.filtered)l.hidden=!1;if(this.filtered.clear(),!e.trim())return;let t=this.i18n.locale,a=l=>Fa(l,e,t),i=l=>{l.hidden||(l.hidden=!0,this.filtered.add(l))},o=[...this.children].filter(l=>!l.slot),s="";for(let l of o)l instanceof ja?s=l.text:l.localName==="bk-menu-divider"?s="":l instanceof Pe&&!a(`${l.text} ${l.descriptionText} ${s}`)&&i(l);for(let l of this.items)!o.includes(l)&&!a(`${l.text} ${l.descriptionText}`)&&i(l);o.forEach((l,d)=>{if(l.localName!=="bk-menu-label"&&l.localName!=="bk-menu-divider")return;let h=o.slice(d+1),p=h.findIndex($=>$.localName==="bk-menu-label"||$.localName==="bk-menu-divider");(!(p<0?h:h.slice(0,p)).some($=>!$.hidden)||l.localName==="bk-menu-divider")&&i(l)})}onFilterInput=e=>this.applyFilter(e.target.value??"");onFilterKeydown=e=>{e.key==="ArrowDown"?(e.preventDefault(),e.stopPropagation(),this.visibleItems()[0]?.focus()):e.key==="Enter"&&(e.preventDefault(),e.stopPropagation(),this.visibleItems()[0]?.click())};clearFilter=()=>{if(!this.filter)return;this.applyFilter("");let e=this.filterField;e&&(e.value="")};willUpdate(e){super.willUpdate(e),e.has("filter")&&(this.popupRole=this.filter?"dialog":"menu"),this.items.some(a=>!!a.description||!!a.querySelector(':scope > [slot="description"]'))?this.internals.states.add("described"):this.internals.states.delete("described")}onPanelKeydown(e){if(!(this.filterField&&e.composedPath().includes(this.filterField)&&e.key!=="Escape"&&e.key!=="Tab")){if(this.filter&&e.key==="ArrowUp"&&this.itemFromEvent(e)===this.visibleItems()[0]){e.preventDefault(),this.filterField?.focus();return}switch(e.key){case"Escape":if(e.defaultPrevented||e.isComposing)break;e.preventDefault(),this.close(!0);break;case"Tab":this.skipFocusRestore=!0,this.hide();break;default:this.list?.handleKeydown(e)}}}close(e){this.skipFocusRestore=!0,this.hide(),e&&this.focusReturn?.focus()}onPointerMove(e){if(Pe.pointerInTransit(e))return;let t=this.itemFromEvent(e);t&&!t.disabled&&!pe(t,V())&&t.focus({preventScroll:!0})}onPointerLeave(){this.focusInPanel()&&this.panel?.focus({preventScroll:!0})}firstUpdated(){let e=this.panel;e.addEventListener("pointermove",t=>this.onPointerMove(t),{passive:!0}),e.addEventListener("pointerleave",()=>this.onPointerLeave(),{passive:!0})}renderPanel(){let e=this.filterLabel||this.i18n.t("menuFilter"),t=this.filter&&this.query.trim()&&!this.visibleItems().length;return n`<div class="header" part="header" ?hidden=${!this.slots.has("header")}><slot name="header"></slot></div>
      ${this.filter?n`<div class="filter" part="filter">
        <bk-input-text type="search" size="sm" aria-label=${e} placeholder=${e} autocomplete="off"
          @input=${this.onFilterInput} @keydown=${this.onFilterKeydown}><bk-icon slot="start" name="search"></bk-icon></bk-input-text></div>`:c}
      <bk-menu-list part="list" role=${k(this.filter?void 0:"none")} label=${k(this.filter&&this.label||void 0)} variant=${k(this.variant==="tiles"?"tiles":void 0)}><slot></slot></bk-menu-list>
      ${t?n`<div class="empty" role="status">${this.i18n.t("menuNoMatches")}</div>`:c}
      <div class="footer" part="footer" ?hidden=${!this.slots.has("footer")}><slot name="footer"></slot></div>`}};g("bk-menu",St);var Qu='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M140-200q-24 0-42-18.5T80-260v-440q0-24 18-42t42-18h680q24 0 42 18t18 42v440q0 23-18 41.5T820-200H140Zm0-60h680v-440H140v440Zm190-65h300q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5H330q-12.75 0-21.37 8.68-8.63 8.67-8.63 21.5 0 12.82 8.63 21.32 8.62 8.5 21.37 8.5Zm-190 65v-440 440Zm114.5-323.68q8.5-8.67 8.5-21.5 0-12.82-8.68-21.32-8.67-8.5-21.5-8.5-12.82 0-21.32 8.68-8.5 8.67-8.5 21.5 0 12.82 8.68 21.32 8.67 8.5 21.5 8.5 12.82 0 21.32-8.68Zm124 0q8.5-8.67 8.5-21.5 0-12.82-8.68-21.32-8.67-8.5-21.5-8.5-12.82 0-21.32 8.68-8.5 8.67-8.5 21.5 0 12.82 8.68 21.32 8.67 8.5 21.5 8.5 12.82 0 21.32-8.68Zm123 0q8.5-8.67 8.5-21.5 0-12.82-8.68-21.32-8.67-8.5-21.5-8.5-12.82 0-21.32 8.68-8.5 8.67-8.5 21.5 0 12.82 8.68 21.32 8.67 8.5 21.5 8.5 12.82 0 21.32-8.68Zm124 0q8.5-8.67 8.5-21.5 0-12.82-8.68-21.32-8.67-8.5-21.5-8.5-12.82 0-21.32 8.68-8.5 8.67-8.5 21.5 0 12.82 8.68 21.32 8.67 8.5 21.5 8.5 12.82 0 21.32-8.68Zm123 0q8.5-8.67 8.5-21.5 0-12.82-8.68-21.32-8.67-8.5-21.5-8.5-12.82 0-21.32 8.68-8.5 8.67-8.5 21.5 0 12.82 8.68 21.32 8.67 8.5 21.5 8.5 12.82 0 21.32-8.68Zm-494 125q8.5-8.67 8.5-21.5 0-12.82-8.68-21.32-8.67-8.5-21.5-8.5-12.82 0-21.32 8.68-8.5 8.67-8.5 21.5 0 12.82 8.68 21.32 8.67 8.5 21.5 8.5 12.82 0 21.32-8.68Zm124 0q8.5-8.67 8.5-21.5 0-12.82-8.68-21.32-8.67-8.5-21.5-8.5-12.82 0-21.32 8.68-8.5 8.67-8.5 21.5 0 12.82 8.68 21.32 8.67 8.5 21.5 8.5 12.82 0 21.32-8.68Zm123 0q8.5-8.67 8.5-21.5 0-12.82-8.68-21.32-8.67-8.5-21.5-8.5-12.82 0-21.32 8.68-8.5 8.67-8.5 21.5 0 12.82 8.68 21.32 8.67 8.5 21.5 8.5 12.82 0 21.32-8.68Zm124 0q8.5-8.67 8.5-21.5 0-12.82-8.68-21.32-8.67-8.5-21.5-8.5-12.82 0-21.32 8.68-8.5 8.67-8.5 21.5 0 12.82 8.68 21.32 8.67 8.5 21.5 8.5 12.82 0 21.32-8.68Zm123 0q8.5-8.67 8.5-21.5 0-12.82-8.68-21.32-8.67-8.5-21.5-8.5-12.82 0-21.32 8.68-8.5 8.67-8.5 21.5 0 12.82 8.68 21.32 8.67 8.5 21.5 8.5 12.82 0 21.32-8.68Z"/></svg>';y({keyboard:Qu});S("de","components/bk-menu-context",{close:"Schlie\xDFen",contextMenu:"Kontextmen\xFC"});var Gu=500,Ju=10,tc=new WeakSet,$s=class r extends St{static properties={...St.properties,disabled:{type:Boolean,reflect:!0}};contextTarget=null;returnTo=null;placed=!1;keyOpenedAt=-1/0;press;suppressClickUntil=0;get defaultSheet(){return"never"}constructor(){super(),this.disabled=!1,this.fallbackNameKey="contextMenu",this.addEventListener("click",e=>{performance.now()>this.suppressClickUntil||(this.suppressClickUntil=0,e.preventDefault(),e.stopImmediatePropagation())},{capture:!0}),this.addEventListener("contextmenu",e=>{this.panel&&e.composedPath().includes(this.panel)&&e.preventDefault()})}static styles=[...St.styles,m`
    :host { display: block; position: relative; vertical-align: baseline; }
    :host(:not([disabled])) { -webkit-touch-callout: none; }
    .target { display: block; }
    /* The point or box the menu opens at, placed by showAt() and the keyboard. */
    .anchor { position: absolute; display: block; inset-block-start: 0; inset-inline-start: 0; inline-size: 0; block-size: 0; pointer-events: none; }
    .panel[data-at="pointer"] { --_bk-popup-offset: var(--bk-menu-context-offset, 0); }
  `];get items(){return super.items.filter(e=>{let t=e;for(;t.parentElement&&t.parentElement!==this;)t=t.parentElement;return t.slot!=="target"})}get point(){return this.renderRoot?.querySelector(".anchor")??null}async showAt(e,t,a=null){let i=this.getBoundingClientRect();await this.openAt({x:e-i.left,y:t-i.top,width:0,height:0},a,"pointer")}async openAt(e,t,a){if(this.disabled)return;let i=V();if(this.open){this.skipFocusRestore=!0;let l=new Promise(d=>this.addEventListener("close",d,{once:!0}));this.hide(),await l}else this.returnTo=i instanceof HTMLElement&&i!==document.body?i:null;await this.updateComplete;let s=this.point.style;s.insetInlineStart="auto",s.left=`${e.x}px`,s.top=`${e.y}px`,s.width=`${e.width}px`,s.height=`${e.height}px`,this.panel.dataset.at=a,this.contextTarget=t,this.placed=!0,this.openFocus=a==="keyboard"?"first":"panel",this.show()}updated(e){if(e.has("open")&&this.open&&!this.placed){let t=this.point?.style;if(t)for(let a of["left","top","width","height","inset-inline-start"])t.removeProperty(a);this.panel&&(this.panel.dataset.at="keyboard")}e.has("open")&&this.open&&(this.placed=!1),e.has("disabled")&&this.disabled&&this.open&&this.hide(),super.updated(e)}get focusReturn(){return this.returnTo}focusInPanel(){let e=V();return pe(this,e)&&!this.inTarget(e)}inTarget(e){let t=this.renderRoot?.querySelector(".target");for(let a of t?.querySelector("slot")?.assignedElements({flatten:!0})??[])if(pe(a,e))return!0;return!1}static eventTarget(e){return e.target instanceof Element?e.target:null}onContextMenu(e){if(this.disabled||e.defaultPrevented||(e.preventDefault(),performance.now()-this.keyOpenedAt<1e3))return;let t=r.eventTarget(e);if(this.press){this.press.long=!0;return}this.showAt(e.clientX,e.clientY,t)}onKeydown(e){if(this.disabled||e.defaultPrevented||!(e.key==="ContextMenu"||e.key==="F10"&&e.shiftKey&&!e.ctrlKey&&!e.altKey&&!e.metaKey))return;let t=r.eventTarget(e);if(!t)return;e.preventDefault(),e.stopPropagation(),this.keyOpenedAt=performance.now();let a=t.getBoundingClientRect(),i=this.getBoundingClientRect();this.openAt({x:a.left-i.left,y:a.top-i.top,width:a.width,height:a.height},t,"keyboard")}onPressStart(e){if(this.cancelPress(),this.disabled||e.pointerType!=="touch"||!e.isPrimary||tc.has(e))return;tc.add(e);let t=r.eventTarget(e);if(!t)return;let a={id:e.pointerId,x:e.clientX,y:e.clientY,target:t,long:!1,timer:setTimeout(()=>a.long=!0,Gu)};this.press=a}onPressMove(e){let t=this.press;!t||t.id!==e.pointerId||t.long||Math.hypot(e.clientX-t.x,e.clientY-t.y)>Ju&&this.cancelPress()}onPressEnd(e){let t=this.press;!t||t.id!==e.pointerId||(this.cancelPress(),t.long&&(this.suppressClickUntil=performance.now()+600,setTimeout(()=>this.showAt(t.x,t.y,t.target))))}cancelPress(){this.press&&clearTimeout(this.press.timer),this.press=void 0}disconnectedCallback(){super.disconnectedCallback(),this.cancelPress()}renderAnchor(){return n`<div class="target" part="target" @contextmenu=${this.onContextMenu} @keydown=${this.onKeydown}
        @pointerdown=${this.onPressStart} @pointermove=${this.onPressMove} @pointerup=${this.onPressEnd} @pointercancel=${this.onPressEnd}>
        <slot name="target"></slot>
      </div><span class="anchor" aria-hidden="true"></span>`}};g("bk-menu-context",$s);S("de","components/bk-sortable",{menu:"Men\xFC",sortableCancelled:"Verschieben abgebrochen. {item} ist wieder an Position {position} von {total}.",sortableDropped:"{item} abgelegt. Position {position} von {total}.",sortableDroppedList:"{item} in {list} abgelegt. Position {position} von {total}.",sortableHandle:"{item} verschieben",sortableInstructions:"Dr\xFCcken Sie die Leertaste oder die Eingabetaste, um das Element aufzunehmen. Verschieben Sie es mit den Pfeiltasten. Dr\xFCcken Sie die Leertaste oder die Eingabetaste zum Ablegen oder Escape zum Abbrechen.",sortableListN:"Liste {n}",sortableMoveBottom:"Ans Ende",sortableMoveDown:"Nach unten",sortableMoveToList:"In {list} verschieben",sortableMoveTop:"An den Anfang",sortableMoveUp:"Nach oben",sortableMoved:"{item}, Position {position} von {total}.",sortableMovedList:"{item}, in {list}, Position {position} von {total}.",sortablePickedUp:"{item} aufgenommen. Position {position} von {total}."});var E=null,li=new Set,Ye=new WeakSet,tm="a[href], button, input, select, textarea, [tabindex]",am=m`
  @layer bk.components {
    :is(bk-sortable, bk-item-group):not([disabled]) [data-sortable-grip] { cursor: var(--bk-sortable-cursor, grab); }
    :is(bk-sortable, bk-item-group):not([disabled]) [data-sortable-grip="handle"] { touch-action: none; }
    :is(bk-sortable, bk-item-group) [data-sortable-grip]:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset); }
    /* The lifted item leaves the flow at its own size, also when the app positions it (!important): the placeholder fills its place. */
    :is(bk-sortable, bk-item-group) > [data-sortable-dragging] {
      position: absolute !important; z-index: 2; margin: 0;
      inline-size: var(--_bk-sortable-w); block-size: var(--_bk-sortable-h);
      translate: var(--_bk-sortable-x, 0px) var(--_bk-sortable-y, 0px);
      box-shadow: var(--bk-sortable-lifted-shadow, var(--bk-layer-overlay-shadow));
      opacity: var(--bk-sortable-lifted-opacity, 0.92);
      cursor: var(--bk-sortable-dragging-cursor, grabbing);
    }
    :is(bk-sortable, bk-item-group) > [data-sortable-dragging] [data-sortable-grip], :is(bk-sortable, bk-item-group) > [data-sortable-dragging][data-sortable-grip] {
      cursor: var(--bk-sortable-dragging-cursor, grabbing);
    }
    /* swap: the item that changes places with the lifted one. */
    :is(bk-sortable, bk-item-group) > [data-sortable-target] {
      outline: calc(2 * var(--bk-border-width)) dashed var(--bk-sortable-placeholder-border, var(--bk-line-strong)); outline-offset: var(--bk-focus-offset);
    }
    @media (forced-colors: active) {
      :is(bk-sortable, bk-item-group) > [data-sortable-dragging] { outline: var(--bk-border-width) solid Highlight; }
    }
  }
`,Tt=class extends w{static properties={orientation:{reflect:!0,useDefault:!0},group:{reflect:!0,useDefault:!0},handle:{reflect:!0,useDefault:!0},label:{},uncontrolled:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},swap:{type:Boolean,reflect:!0},message:{state:!0},moves:{state:!0}};menuName="";i18n=new C(this);pending=null;restoreFocus=0;get defaultHandle(){return""}constructor(){super(),this.orientation="vertical",this.group="",this.handle=this.defaultHandle,this.label="",this.uncontrolled=!1,this.disabled=!1,this.swap=!1,this.message="",this.moves=[],this.addEventListener("pointerdown",this.onPointerDown),this.addEventListener("keydown",this.onKeyDown),this.addEventListener("click",this.onClick),this.addEventListener("focusout",this.onFocusOut),this.addEventListener("dragstart",this.onNativeDrag)}static styles=[x,I,ta,m`
    :host {
      position: relative; display: grid; grid-template-columns: minmax(0, 1fr); min-width: 0;
      gap: var(--bk-sortable-gap, var(--bk-space-flow));
      min-block-size: var(--bk-sortable-min-block-size, auto);
    }
    :host([orientation="horizontal"]) {
      display: flex; flex-wrap: wrap; align-items: center;
      gap: var(--bk-sortable-gap, var(--bk-space-cluster));
    }
    :host([orientation="grid"]) {
      grid-template-columns: repeat(auto-fill, minmax(min(var(--bk-sortable-min, 160px), 100%), 1fr));
      gap: var(--bk-sortable-gap, var(--bk-space-components));
    }
    /* The placeholder is a sibling of the slot: with \`order\` it stands between the slotted items. */
    .placeholder {
      pointer-events: none; min-inline-size: 0; block-size: var(--_bk-sortable-h);
      background: var(--bk-sortable-placeholder-bg, var(--bk-neutral-soft));
      border: var(--bk-border-width) dashed var(--bk-sortable-placeholder-border, var(--bk-line-strong));
      border-radius: var(--bk-sortable-placeholder-radius, var(--_bk-sortable-r));
    }
    .placeholder[hidden] { display: none; }
    :host([orientation="horizontal"]) .placeholder { inline-size: var(--_bk-sortable-w); }
    @media (forced-colors: active) { .placeholder { border-color: Highlight; } }
  `];connectedCallback(){super.connectedCallback(),li.add(this),Xt(this,am)}disconnectedCallback(){super.disconnectedCallback(),li.delete(this),this.clearPending(),E&&(E.origin===this||E.target===this)&&this.end(!1)}get items(){return[...this.children].filter(e=>e instanceof HTMLElement&&!e.hidden&&!["TEMPLATE","SCRIPT","STYLE"].includes(e.tagName))}updated(e){super.updated(e),this.syncItems()}get placeholder(){return this.renderRoot.querySelector(".placeholder")}handleOf(e){let t=this.handle||"[data-sortable-handle]";return e.matches(t)?null:e.querySelector(t)}gripOf(e){return this.handleOf(e)??e}canDrag(e){return!this.disabled&&!e.hasAttribute("data-sortable-disabled")&&!e.hasAttribute("data-sortable-empty")}itemOf(e){let t=e;for(;t&&t.parentNode!==this;)t=t.parentNode;return t instanceof HTMLElement&&this.items.includes(t)?t:null}nameOf(e){return(e.dataset.sortableLabel||e.getAttribute("aria-label")||e.textContent||"").replace(/\s+/g," ").trim().slice(0,80)}syncItems(){let e=this.disabled?null:this.i18n.t("sortableInstructions");for(let t of this.items){let a=this.handleOf(t),i=a??t;if(!this.canDrag(t)){i.removeAttribute("data-sortable-grip"),B(i,{description:null,haspopup:null});continue}i.setAttribute("data-sortable-grip",a?"handle":"item");let o=i.matches(tm)||!!i.shadowRoot?.delegatesFocus;o||(i.tabIndex=0),a&&!o&&!a.hasAttribute("role")&&a.setAttribute("role","button"),a&&!a.hasAttribute("aria-label")&&!a.hasAttribute("label")&&!a.textContent?.trim()&&a.setAttribute("aria-label",this.i18n.t("sortableHandle",{item:this.nameOf(t)})),B(i,{description:e,haspopup:a?"menu":null})}}get rtl(){return getComputedStyle(this).direction==="rtl"}rest(e){return this.items.filter(t=>t!==e.item)}allowed(e,t){let a=this.items;if(this.swap)return!a[t]?.hasAttribute("data-sortable-disabled");let i=a.filter(o=>o!==e.item);return i.splice(t,0,e.item),a.every((o,s)=>!o.hasAttribute("data-sortable-disabled")||i.indexOf(o)===s)}nearestAllowed(e,t,a=0){let i=this.rest(e).length;if(t<0||t>i)return null;if(this.allowed(e,t))return t;for(let o=1;o<=i;o++){let s=a<0?[t-o]:a>0?[t+o]:[t-o,t+o];for(let l of s)if(l>=0&&l<=i&&this.allowed(e,l))return l}return null}indexAt(e,t,a){if(this.swap)return this.placeAt(e,t,a);let i=this.rest(e),o=this.rtl,s=l=>o?t>l.left+l.width/2:t<l.left+l.width/2;for(let l=0;l<i.length;l++){let d=i[l].getBoundingClientRect();if(this.orientation==="vertical"?a<d.top+d.height/2:this.orientation==="horizontal"?s(d):a<d.top||a<=d.bottom&&s(d))return l}return i.length}boxOf(e,t){let a=this.items[t];return(a===e.item?this.placeholder:a)?.getBoundingClientRect()}placeAt(e,t,a){let i=e.from,o=1/0;for(let s=0;s<this.items.length;s++){let l=this.boxOf(e,s),d=l?(l.left+l.width/2-t)**2+(l.top+l.height/2-a)**2:1/0;d<o&&([i,o]=[s,d])}return i}showPlaceholder(e,t){let a=this.placeholder,i=e?this.rest(e):this.items;if(this.toggleAttribute("data-sortable-at-start",!!e&&t===0),this.swap&&(this.items.forEach((o,s)=>o.toggleAttribute("data-sortable-target",!!e&&s===t&&o!==e.item)),e&&t!==null&&(t=e.from)),!e||t===null){a&&(a.hidden=!0);for(let o of i)o.style.removeProperty("order");for(let o of["--_bk-sortable-w","--_bk-sortable-h","--_bk-sortable-r"])this!==e?.origin&&this.style.removeProperty(o);return}this.style.setProperty("--_bk-sortable-w",`${e.w}px`),this.style.setProperty("--_bk-sortable-h",`${e.h}px`),this.style.setProperty("--_bk-sortable-r",e.r),i.forEach((o,s)=>o.style.setProperty("order",String(2*s+2))),a&&(a.style.order=String(2*t+1),a.toggleAttribute("data-first",t===0),a.hidden=!1)}onPlaceholder(e,t){let a=this.placeholder;if(!a||a.hidden)return!1;let i=a.getBoundingClientRect();return e>=i.left&&e<=i.right&&t>=i.top&&t<=i.bottom}coverPlaceholder(e){let t=(e.target??e.origin).placeholder;if(!t||t.hidden)return;let a=this.swap&&this.boxOf(e,e.to)||t.getBoundingClientRect(),i=e.item.getBoundingClientRect();e.tx=a.left-(i.left-e.tx),e.ty=a.top-(i.top-e.ty),e.origin.style.setProperty("--_bk-sortable-x",`${e.tx}px`),e.origin.style.setProperty("--_bk-sortable-y",`${e.ty}px`)}begin(e,t,a=0,i=0,o=!1){let s=this.items.indexOf(t),l=t.getBoundingClientRect();if(E={mode:e,item:t,origin:this,from:s,target:this,to:s,x:a,y:i,offX:a-l.left,offY:i-l.top,tx:0,ty:0,raf:0,scrollers:[],w:l.width,h:l.height,r:getComputedStyle(t).borderRadius},this.showPlaceholder(E,s),t.setAttribute("data-sortable-dragging",""),e==="pointer"){E.scrollers=Jd(this),getSelection()?.removeAllRanges(),document.addEventListener("selectstart",Wa,!0),window.addEventListener("touchmove",Wa,{passive:!1}),window.addEventListener("keydown",this.onDragKey,!0);let d=()=>{!E||E.mode!=="pointer"||(this.frame(E),E.raf=requestAnimationFrame(d))};this.frame(E),E.raf=requestAnimationFrame(d)}else this.coverPlaceholder(E),o||this.announce("sortablePickedUp",t,s,this.items.length)}frame(e){Yd(e.scrollers,e.x,e.y);let t=e.item.getBoundingClientRect();e.tx=e.x-e.offX-(t.left-e.tx),e.ty=e.y-e.offY-(t.top-e.ty),this.style.setProperty("--_bk-sortable-x",`${e.tx}px`),this.style.setProperty("--_bk-sortable-y",`${e.ty}px`);let a=this.listAt(e.x,e.y);if(!this.swap&&a===e.target&&a.onPlaceholder(e.x,e.y))return;let i=a.nearestAllowed(e,a.indexAt(e,e.x,e.y));a===e.target&&i===e.to||(e.target&&e.target!==a&&e.target.showPlaceholder(null,null),e.target=i===null?null:a,e.to=i??e.from,a.showPlaceholder(e,i))}peers(){return!this.group||this.swap?[this]:[...li].filter(e=>e===this||e.group===this.group&&!e.disabled&&!e.swap&&e.isConnected).sort((e,t)=>e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1)}listAt(e,t){let a=this,i=1/0;for(let o of this.peers()){let s=o.getBoundingClientRect(),l=Math.max(s.left-e,0,e-s.right),d=Math.max(s.top-t,0,t-s.bottom),h=l*l+d*d;(h<i||h===0&&i===0&&a.contains(o))&&(a=o,i=h)}return a}end(e){let t=E;if(!t)return;E=null,cancelAnimationFrame(t.raf),document.removeEventListener("selectstart",Wa,!0),window.removeEventListener("touchmove",Wa),window.removeEventListener("keydown",this.onDragKey,!0),t.item.removeAttribute("data-sortable-dragging"),t.origin.style.removeProperty("--_bk-sortable-x"),t.origin.style.removeProperty("--_bk-sortable-y");for(let p of li)p.showPlaceholder(null,null);for(let p of["--_bk-sortable-w","--_bk-sortable-h","--_bk-sortable-r"])t.origin.style.removeProperty(p);let a=t.target,i=t.mode==="keyboard",o=()=>t.origin.getRootNode().activeElement,s=t.item.contains(o());if(!e||!a||a===t.origin&&t.to===t.from){i&&this.announce(e?"sortableDropped":"sortableCancelled",t.item,t.from,t.origin.items.length);return}let l={item:t.item,from:t.from,to:t.to,fromList:t.origin,toList:a};if(!M(t.origin,"reorder",l,!0)){this.announce("sortableCancelled",t.item,t.from,t.origin.items.length);return}let d=a===t.origin?a.items.length:a.items.length+1,h=a!==t.origin&&a.label;if(this.announce(h?"sortableDroppedList":"sortableDropped",t.item,t.to,d,a.label),t.origin.uncontrolled&&t.origin.swap){let p=a.items[t.to],u=p.nextSibling;u===t.item?a.insertBefore(t.item,p):(a.insertBefore(p,t.item),a.insertBefore(t.item,u)),a.syncItems()}else if(t.origin.uncontrolled){let p=a.items.filter(f=>f!==t.item),u=p[t.to]??(p.length?p[p.length-1].nextSibling:null);a.insertBefore(t.item,u),a.syncItems()}(i||s)&&(cancelAnimationFrame(this.restoreFocus),this.restoreFocus=requestAnimationFrame(()=>{let p=a.items[t.to];!p||p.contains(o())||a.gripOf(p).focus(i?{preventScroll:!1}:{preventScroll:!0,focusVisible:!1})}))}announce(e,t,a,i,o=""){this.message=this.i18n.t(e,{item:this.nameOf(t),position:a+1,total:i,list:o})}moveItem(e,t,a,i){if(E||!this.canDrag(e))return;this.begin("keyboard",e,0,0,!0);let o=E,s=t.nearestAllowed(o,a,i);if(s===null||t===this&&s===o.from){this.end(!1);return}o.target=t,o.to=s,this.end(!0)}movesOf(e){let t=this.items.indexOf(e),a={item:e},i=this.rest(a).length,o=(p,u)=>{let f=this.nearestAllowed(a,p,u);return f!==null&&f!==t},s=p=>this.i18n.t(p),l=(p,u,f,$)=>({key:p,label:u,disabled:!o(f,$),run:()=>this.moveItem(e,this,f,$)}),d=[l("up",s("sortableMoveUp"),t-1,-1),l("down",s("sortableMoveDown"),t+1,1),l("top",s("sortableMoveTop"),0,1),l("bottom",s("sortableMoveBottom"),i,-1)];return this.peers().filter(p=>p!==this).forEach((p,u)=>{let f=p.label||this.i18n.t("sortableListN",{n:this.peers().indexOf(p)+1}),$=p.items.length;d.push({key:`list-${u}`,label:this.i18n.t("sortableMoveToList",{list:f}),divider:u===0,disabled:p.nearestAllowed(a,$,-1)===null,run:()=>this.moveItem(e,p,$,-1)})}),d}openMenu(e,t,a){E||!this.canDrag(e)||(this.menuName=this.i18n.t("sortableHandle",{item:this.nameOf(e)}),this.moves=this.movesOf(e),aa(this,t,a))}onClick=e=>{if(this.disabled||E||e.detail===0||Ye.has(e)||e.button!==0)return;let t=this.itemOf(e.target),a=t&&this.handleOf(t);!t||!a||!a.contains(e.target)||(Ye.add(e),this.openMenu(t,a,{x:e.clientX,y:a.getBoundingClientRect().bottom}))};onPointerDown=e=>{if(E||this.disabled||e.button!==0||!e.isPrimary||Ye.has(e))return;let t=this.itemOf(e.target);if(!t||!this.canDrag(t))return;let a=this.handleOf(t);if(a&&!a.contains(e.target))return;if(!a)for(let o of e.composedPath()){if(o===t)break;if(o instanceof Element&&o.matches(vs))return}Ye.add(e);let i=e.pointerType==="touch"&&!a;this.pending={item:t,x:e.clientX,y:e.clientY,id:e.pointerId,longPress:i,timer:0},i&&(this.pending.timer=window.setTimeout(()=>this.startPending(),300)),window.addEventListener("pointermove",this.onPointerMove,!0),window.addEventListener("pointerup",this.onPointerUp,!0),window.addEventListener("pointercancel",this.onPointerCancel,!0),window.addEventListener("contextmenu",this.onContextMenu,!0)};startPending(){let e=this.pending;!e||E||(window.clearTimeout(e.timer),e.timer=0,this.begin("pointer",e.item,e.x,e.y))}onPointerMove=e=>{let t=this.pending;if(!t||e.pointerId!==t.id)return;if(E?.mode==="pointer"&&E.origin===this){E.x=e.clientX,E.y=e.clientY,e.preventDefault();return}let a=Math.hypot(e.clientX-t.x,e.clientY-t.y);if(t.longPress){a>8&&this.clearPending();return}a<4||(this.begin("pointer",t.item,t.x,t.y),E.x=e.clientX,E.y=e.clientY)};onPointerUp=e=>{if(!this.pending||e.pointerId!==this.pending.id)return;let t=E?.mode==="pointer"&&E.origin===this;t&&(E.x=e.clientX,E.y=e.clientY,this.frame(E),Gd()),this.clearPending(),t&&this.end(!0)};onPointerCancel=e=>{!this.pending||e.pointerId!==this.pending.id||(this.clearPending(),E?.mode==="pointer"&&E.origin===this&&this.end(!1))};onContextMenu=e=>{(this.pending?.longPress||E?.mode==="pointer")&&e.preventDefault()};clearPending(){this.pending?.timer&&window.clearTimeout(this.pending.timer),this.pending=null,window.removeEventListener("pointermove",this.onPointerMove,!0),window.removeEventListener("pointerup",this.onPointerUp,!0),window.removeEventListener("pointercancel",this.onPointerCancel,!0),window.removeEventListener("contextmenu",this.onContextMenu,!0)}onDragKey=e=>{e.key!=="Escape"||E?.mode!=="pointer"||(e.preventDefault(),e.stopPropagation(),this.clearPending(),this.end(!1))};onNativeDrag=e=>{(this.pending||E)&&e.preventDefault()};onKeyDown=e=>{if(E?.mode==="keyboard"){E.origin===this&&this.keyboardStep(e,E);return}if(!E&&!this.disabled&&!Ye.has(e)&&(e.key==="ContextMenu"||e.key==="F10"&&e.shiftKey)){let i=this.itemOf(e.target),o=i&&this.handleOf(i);i&&o?.contains(e.target)&&(e.preventDefault(),Ye.add(e),this.openMenu(i,o));return}if(E||this.disabled||Ye.has(e)||e.key!==" "&&e.key!=="Enter"||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let t=this.itemOf(e.target);if(!t||!this.canDrag(t))return;let a=this.gripOf(t);(a===t?e.target!==t:!a.contains(e.target))||(e.preventDefault(),Ye.add(e),this.begin("keyboard",t))};keyboardStep(e,t){let a=e.key;if(a==="Tab"){this.end(!1);return}if(a==="Escape"){e.preventDefault(),e.stopPropagation(),this.end(!1);return}if(a===" "||a==="Enter"){e.preventDefault(),e.stopPropagation(),this.end(!0);return}let i=t.target??this,o=i.orientation,s=i.rtl,l=s?"ArrowRight":"ArrowLeft",d=s?"ArrowLeft":"ArrowRight",h=i.rest(t).length,p=0,u=null,f=0;if(a==="Home"?u=0:a==="End"?u=h:o==="vertical"?a==="ArrowUp"?p=-1:a==="ArrowDown"?p=1:a===l?f=-1:a===d&&(f=1):o==="horizontal"?a===l?p=-1:a===d?p=1:a==="ArrowUp"?f=-1:a==="ArrowDown"&&(f=1):a===l?p=-1:a===d?p=1:(a==="ArrowUp"||a==="ArrowDown")&&(p=(a==="ArrowUp"?-1:1)*i.columns()),!p&&u===null&&!f)return;e.preventDefault(),e.stopPropagation();let $=i,_;if(f){let z=this.peers(),te=z[z.indexOf(i)+f];if(!te)return;$=te,_=te.nearestAllowed(t,Math.min(t.to,te.rest(t).length))}else if(u!==null)_=i.nearestAllowed(t,u,u===0?1:-1);else if(_=i.nearestAllowed(t,Math.max(0,Math.min(h,t.to+p)),Math.sign(p)),_===t.to)return;if(_===null)return;t.target&&t.target!==$&&t.target.showPlaceholder(null,null),t.target=$,t.to=_,$.showPlaceholder(t,_),this.coverPlaceholder(t),($.swap?$.items[_]:$.placeholder)?.scrollIntoView({block:"nearest",inline:"nearest"});let R=$===this?$.items.length:$.items.length+1;this.announce($!==this&&$.label?"sortableMovedList":"sortableMoved",t.item,_,R,$.label)}columns(){let e=this.placeholder,t=[...this.items.filter(i=>!i.hasAttribute("data-sortable-dragging")),...e&&!e.hidden?[e]:[]].map(i=>i.getBoundingClientRect().top);if(!t.length)return 1;let a=Math.min(...t);return Math.max(1,t.filter(i=>Math.abs(i-a)<1).length)}onFocusOut=e=>{let t=E;if(t?.mode!=="keyboard"||t.origin!==this)return;let a=e.relatedTarget;a&&t.item.contains(a)||this.end(!1)};renderPlaceholder(){return n`<div class="placeholder" part="placeholder" aria-hidden="true" hidden></div>`}renderSortable(){return n`<span class="sr-only" aria-live="polite" aria-atomic="true">${this.message}</span>
      ${this.moves.length?ea(this.menuName,this.moves):c}`}render(){return n`<slot @slotchange=${()=>this.syncItems()}></slot>${this.renderPlaceholder()}${this.renderSortable()}`}};g("bk-sortable",Tt);S("de","components/bk-item-group",{editModeOff:"Bearbeitungsmodus aus",editModeOn:"Bearbeitungsmodus an",unread:"Ungelesen"});var rm="button, a[href], input, select, textarea, [tabindex]:not(slot), [contenteditable]:not([contenteditable=false])",im=m`
  @layer bk.components {
    bk-item-group:not([data-sortable-at-start]) > [data-sortable-dragging]:first-child + * { margin-block-start: 0; border-block-start: none; }
    :is(bk-item-group:not([divided]), bk-item-group:state(surfaced))[data-sortable-at-start] > :first-child:not([data-sortable-dragging]) {
      margin-block-start: var(--bk-item-group-gap, var(--bk-space-1));
    }
  }
`,ac=r=>r instanceof HTMLElement&&!r.hidden&&(!!r.shadowRoot?.delegatesFocus||r.matches(rm))&&!r.matches(":disabled")&&r.disabled!==!0,_s=class extends Tt{static properties={...Tt.properties,divided:{type:Boolean,reflect:!0},surface:{type:Boolean,reflect:!0,useDefault:!0},label:{},heading:{},level:{type:Number},selection:{reflect:!0},editing:{type:Boolean,reflect:!0},values:{attribute:!1}};internals=this.attachInternals();returnFocus=null;active=null;observer=q(()=>this.syncRows());get defaultHandle(){return"[slot=handle]"}constructor(){super(),this.divided=!1,this.surface=!1,this.editing=!1,this.level=4,this.values=[],this.addEventListener("keydown",this.onKeydown),this.addEventListener("click",this.onRowClick),this.addEventListener("focusin",this.onFocusIn)}connectedCallback(){super.connectedCallback(),Xt(this,im),this.observer.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["unread"]})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}get items(){return[...this.children].filter(e=>e instanceof Ua&&!e.hidden)}focus(e){if(!this.selection)return super.focus(e);this.syncRows(),this.active?.focus(e)}canDrag(e){return this.editing&&!!this.handleOf(e)&&super.canDrag(e)}static styles=[...Tt.styles,Nt,m`
    /* A flex column: the placeholder of a move stands between the rows by its \`order\`. The rows set their own space
       (a divider or --bk-item-group-gap), so the column has no gap of the sortable base. */
    :host, [part="list"] { display: flex; flex-direction: column; gap: 0; }
    /* Only a group with a surface gives its rows an inset. A group inside it does not pass it on. */
    :host { --_bk-item-inset: initial; }
    /*
     * surface: the group draws its own surface. The text of every row starts --bk-space-3 from the border. Rows with a
     * tint (rounded) keep the padding of the group from the border, the gap between the rows. Between divider lines the
     * rows fill the width, as the rows of a bk-table with a surface: the group has no inline padding and clips the
     * square hover of the first and the last row at its corners.
     */
    :host([surface]) {
      --_bk-item-group-pad: var(--bk-item-group-gap, var(--bk-space-1));
      --_bk-item-inset: max(0px, calc(var(--bk-space-3) - var(--bk-item-group-padding-inline, var(--_bk-item-group-pad))));
      background: var(--bk-item-group-bg, var(--bk-layer-raised-bg));
      --bk-ground: var(--bk-item-group-bg, var(--bk-layer-raised-bg)); --bk-ground-tint: transparent;
      border: var(--bk-border-width) solid var(--bk-item-group-border, var(--bk-layer-raised-border));
      border-radius: var(--bk-item-group-radius, var(--bk-radius-container, var(--bk-radius-lg)));
      box-shadow: var(--bk-item-group-shadow, var(--bk-layer-raised-shadow));
      padding: var(--bk-item-group-padding-block, var(--_bk-item-group-pad)) var(--bk-item-group-padding-inline, var(--_bk-item-group-pad));
      overflow: clip;
    }
    :host([surface][divided]:not(:state(surfaced))) { --_bk-item-group-pad: 0px; }
    :host([surface]) .group-label { --_bk-group-label-padding: var(--bk-space-2) var(--bk-item-pad-inline, var(--_bk-item-inset)) var(--bk-space-1); }
    /* The heading lines up with the items' text: no inset of its own, unless the items have one. */
    .group-label { --_bk-group-label-padding: var(--bk-space-2) var(--bk-item-pad-inline, 0px) var(--bk-space-1); }
    /* Lines separate rows that have no surface of their own. Rows with a surface (links and selectable rows, which
       tint on hover; unread rows) are separated by a small gap instead: a line would run into their tint. So
       \`divided\` draws lines only while no row has a surface. */
    :host([divided]:not(:state(surfaced))) ::slotted(:not(:first-child)) { border-block-start: var(--bk-border-width) solid var(--bk-item-group-divider, var(--bk-line)); }
    /* Link rows tint only on hover. Between lines they have no inline padding (their ends line up with the edge of the
       group, like plain rows) and square corners: the hover fills the row between the lines. */
    :host([divided]:not(:state(surfaced))) ::slotted([href]) { --_bk-item-link-pad: 0px; --_bk-item-link-radius: 0px; }
    :host(:not([divided])) ::slotted(:not(:first-child)), :host(:state(surfaced)) ::slotted(:not(:first-child)) { margin-block-start: var(--bk-item-group-gap, var(--bk-space-1)); }
    :host(:not([divided])) .placeholder:not([data-first]), :host(:state(surfaced)) .placeholder:not([data-first]) { margin-block-start: var(--bk-item-group-gap, var(--bk-space-1)); }
    /* With an unread row in the group, every row keeps room for the dot, so all titles start on one line. */
    :host(:state(unread)) { --_bk-item-dot-reserve: calc(var(--bk-item-unread-dot-size, var(--bk-space-2)) + var(--bk-item-gap, var(--bk-space-3))); }
  `];willUpdate(e){(e.has("label")||e.has("heading")||e.has("selection"))&&(this.internals.role=this.heading?null:this.selection?"grid":"list",this.internals.ariaLabel=this.heading?null:this.label||null,this.internals.ariaMultiSelectable=!this.heading&&this.selection?String(this.selection==="multiple"):null)}updated(e){super.updated(e),(e.has("selection")||e.has("values")||e.has("editing"))&&this.syncRows(),e.has("editing")&&e.get("editing")!==void 0&&this.onEditingChange()}onEditingChange(){if(K(this.i18n.t(this.editing?"editModeOn":"editModeOff")),this.editing){let e=document.activeElement;this.returnFocus=e instanceof HTMLElement&&!this.contains(e)?e:null,this.selection?this.focus():this.items[0]?.focus()}else this.returnFocus?.isConnected&&(this.returnFocus.focus(),this.returnFocus=null)}syncRows(){let e=this.items;e.some(i=>i.unread)?this.internals.states.add("unread"):this.internals.states.delete("unread"),this.selection||e.some(i=>i.unread)?this.internals.states.add("surfaced"):this.internals.states.delete("surfaced");for(let i of e)i.setEditing(this.editing);if(!this.selection){for(let i of e)i.setSelectState(null);return}let t=new Set(this.values);this.active&&!e.includes(this.active)&&(this.active=null);let a=this.active??e.find(i=>t.has(i.itemValue))??e[0]??null;this.active=a;for(let i of e){i.setSelectState({selected:t.has(i.itemValue)});let o=i===a?0:-1;i.getAttribute("tabindex")!==String(o)&&(i.tabIndex=o);for(let s of this.controlsOf(i))s.tabIndex!==-1&&(s.tabIndex=-1)}}controlsOf(e){let t=[],a=i=>{for(let o of i.children)ac(o)?t.push(o):a(o)};for(let i of e.children)i.slot==="end"&&(ac(i)?t.push(i):a(i));return t}rowOf(e){let t=this.items;return e.composedPath().find(a=>t.includes(a))??null}pick(e){let t=e.itemValue,a=this.selection==="multiple"?this.values.includes(t)?this.values.filter(i=>i!==t):this.items.map(i=>i.itemValue).filter(i=>i===t||this.values.includes(i)):[t];M(this,"select",{values:a,item:e},!0)&&a.join("\0")!==this.values.join("\0")&&(this.values=a)}onFocusIn=e=>{if(!this.selection)return;let t=this.rowOf(e);t&&t!==this.active&&(this.active=t,this.syncRows())};onRowClick=e=>{if(!this.selection&&!this.editing)return;let t=this.rowOf(e);!t||e.composedPath().some(i=>i instanceof Element&&i.slot==="handle")||(this.editing&&e.composedPath().some(i=>i instanceof HTMLAnchorElement&&i.classList.contains("link"))&&e.preventDefault(),!this.selection)||e.composedPath().some(i=>i instanceof Element&&(i.classList.contains("end")||i.parentElement===t&&i.slot==="end"))||(this.pick(t),this.moveTo(t),t.focus())};onKeydown=e=>{if(!this.selection||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented||e.composedPath().some(p=>p instanceof Element&&p.slot==="handle"))return;let t=this.rowOf(e);if(!t)return;let a=this.items,i=e.composedPath()[0]===t||e.target===t,o=this.controlsOf(t),s=i?-1:o.findIndex(p=>e.composedPath().includes(p)),l=this.matches(":dir(rtl)"),d=e.key==="ArrowRight"?l?"Left":"Right":e.key==="ArrowLeft"?l?"Right":"Left":e.key,h=p=>{p&&(e.preventDefault(),p.focus())};switch(d){case"ArrowDown":case"ArrowUp":{let p=a[a.indexOf(t)+(d==="ArrowDown"?1:-1)];p&&this.moveTo(p),h(p);return}case"Home":case"End":if(!i)return;this.moveTo(d==="Home"?a[0]:a[a.length-1]),h(this.active??void 0);return;case"Right":h(o[s+1]);return;case"Left":s>0?h(o[s-1]):s===0&&h(t);return;case" ":case"Enter":if(!i)return;e.preventDefault(),this.pick(t);return}};moveTo(e){this.active=e,this.syncRows()}render(){let e=n`<slot @slotchange=${()=>this.syncItems()}></slot>`;return this.heading?n`<div class="group-label" part="heading" id="heading" role="heading" aria-level=${this.level}>${this.heading}</div>
      <div part="list" role=${this.selection?"grid":"list"} aria-label=${this.label||c} aria-labelledby=${this.label?c:"heading"}
        aria-multiselectable=${this.selection?String(this.selection==="multiple"):c}>${e}${this.renderPlaceholder()}</div>${this.renderSortable()}`:n`${e}${this.renderPlaceholder()}${this.renderSortable()}`}};g("bk-item-group",_s);var Ss=class extends w{static properties={align:{reflect:!0}};static styles=[Ce,m`
    /* The align attribute is also a legacy HTML presentational hint that aligns text; only !important beats it. inherit = as if it weren't there. */
    :host { display: flex; flex-direction: column; gap: var(--bk-lines-gap, var(--bk-space-lines)); min-width: 0; text-align: inherit !important; }
    :host([hidden]) { display: none; }
    :host([align="start"]) { align-items: flex-start; }
    :host([align="center"]) { align-items: center; }
    :host([align="end"]) { align-items: flex-end; }
  `];render(){return n`<slot></slot>`}};g("bk-lines",Ss);S("de","components/bk-link",{opensInNewTab:"(\xF6ffnet in neuem Tab)"});var Ts=class extends w{static shadowRootOptions={...w.shadowRootOptions,delegatesFocus:!0};static properties={href:{},variant:{reflect:!0,useDefault:!0},target:{},rel:{},download:{}};forwarded={haspopup:null,expanded:null,description:null};links=new H(this);i18n=new C(this);constructor(){super(),this.variant="standalone"}forwardAria(e){let t=this.forwarded;this.forwarded={haspopup:e.haspopup===void 0?t.haspopup:e.haspopup,expanded:e.expanded===void 0?t.expanded:e.expanded,controls:e.controls===void 0?t.controls:e.controls,description:e.description===void 0?t.description:e.description},this.requestUpdate()}static styles=[x,I,m`
    :host { display: inline; white-space: nowrap; }
    a {${O(ro)}
    }
    @media (hover: hover) {
      a:hover { ${O(io)} }
    }
    :host([variant="inline"]) a { color: var(--bk-link-inline-fg, inherit); text-decoration-color: currentColor; }
    /* A quiet link stands in a list of links: each one is a target of the smallest size (WCAG 2.5.8). */
    :host([variant="quiet"]) a {
      position: relative; display: inline-flex; align-items: center; min-block-size: var(--bk-space-6);
      color: var(--bk-link-quiet-fg, var(--bk-text-muted)); text-decoration-color: transparent;
    }
    :host([variant="quiet"]) a::before { content: ""; position: absolute; inset-inline: 0; inset-block: min(0px, max(calc(-1 * var(--bk-space-1)), calc((100% - var(--bk-target-min)) / 2))); }
    @media (hover: hover) {
      :host([variant="quiet"]) a:hover { color: var(--bk-link-quiet-hover-fg, var(--bk-text)); text-decoration-color: currentColor; }
    }
    /* A title link is the text of a heading: its colour, and it wraps like the heading. */
    :host([variant="title"]) { white-space: normal; }
    :host([variant="title"]) a { color: var(--bk-link-title-fg, inherit); text-decoration-color: transparent; }
    @media (hover: hover) {
      :host([variant="title"]) a:hover { color: var(--bk-link-title-hover-fg, inherit); text-decoration-color: currentColor; }
    }
    /* A link that opens a new tab: the icon after the text, on the baseline side of the line, without an underline. */
    .new-tab {
      display: inline-block; vertical-align: baseline; margin-inline-start: var(--bk-link-new-tab-gap, var(--bk-space-1));
      --bk-icon-size: var(--bk-link-new-tab-size, var(--bk-icon-xs)); color: inherit;
    }
    :host(:dir(rtl)) .new-tab { scale: -1 1; }
    a:focus-visible { ${O(oo)} }
    @media (forced-colors: active) { a { color: LinkText; } a:focus-visible { outline-color: Highlight; } }
  `];render(){let e=this.forwarded;return n`<a part="link" href=${k(this.links.href(this.href))} @click=${this.links.click} target=${k(this.target)}
      rel=${k(this.rel??(this.target==="_blank"?"noopener noreferrer":void 0))}
      download=${k(this.download)} aria-haspopup=${k(e.haspopup??void 0)}
      aria-expanded=${k(e.expanded===null?void 0:String(e.expanded))}
      .ariaControlsElements=${Ve(e.controls)} aria-description=${k(e.description??void 0)}><slot></slot>${this.target==="_blank"?n`<bk-icon class="new-tab" part="new-tab" name="external"></bk-icon><span class="sr-only">${this.i18n.t("opensInNewTab")}</span>`:c}</a>`}};g("bk-link",Ts);var om=32,sm=12,Xe=class{host;options;count=0;start=0;end=0;pitch=om;extras=[];extraTotal=0;gapPx=0;measured=!1;viewport=0;trackTop=0;scrollTop=0;attached=null;resize=W(()=>this.measure(!0));threshold;overscan;constructor(e,t){this.host=e,this.options=t,this.threshold=t.threshold??100,this.overscan=t.overscan??8,e.addController(this)}get active(){return this.count>this.threshold}get total(){return Math.max(0,this.count*this.pitch-this.gapPx+this.extraTotal)}get offset(){return this.top(this.start)}top(e){let t=0;for(let[a,i]of this.extras){if(a>=e)break;t+=i}return e*this.pitch+t}setExtras(e){let t=[...e].filter(([,i])=>i>0).sort((i,o)=>i[0]-o[0]);return t.length===this.extras.length&&t.every(([i,o],s)=>this.extras[s][0]===i&&this.extras[s][1]===o)?!1:(this.extras=t,this.extraTotal=t.reduce((i,[,o])=>i+o,0),!0)}indexAt(e){let t=0;for(let[a,i]of this.extras){let o=(a+1)*this.pitch+t;if(e<o)break;if(e<o+i)return a;t+=i}return Math.floor((e-t)/this.pitch)}setCount(e){if(this.count=e,!this.active){this.start=0,this.end=e;return}this.frame(!1)}reveal(e){if(!this.active||e<0||e>=this.start&&e<this.end)return;let t=this.rowsInView();this.scrollTop=Math.max(0,this.trackTop+this.top(e)-(e<this.start?0:(t-1)*this.pitch)),this.frame(!0)}hostConnected(){this.attach()}hostDisconnected(){this.detach()}hostUpdated(){if(!this.active){this.detach();return}this.attach(),this.measured||this.measure(!1,!0)}rowsInView(){return this.viewport>0?Math.ceil(this.viewport/this.pitch):sm}frame(e){let t=this.indexAt(Math.max(0,this.scrollTop-this.trackTop)),a=Math.min(this.count,t+this.rowsInView()+1);return!e&&t>=this.start&&a<=this.end&&this.end<=this.count&&this.end>this.start?!1:(this.start=Math.max(0,Math.min(t,this.count-1)-this.overscan),this.end=Math.min(this.count,a+this.overscan),!0)}attach(){let e=this.active?this.options.scroller():null;e!==this.attached&&(this.detach(),e&&(this.attached=e,e.addEventListener("scroll",this.onScroll,{passive:!0}),this.resize.observe(e)))}detach(){this.attached&&(this.attached.removeEventListener("scroll",this.onScroll),this.resize.disconnect(),this.attached=null,this.measured=!1)}onScroll=()=>{this.attached&&(this.scrollTop=this.attached.scrollTop,this.frame(!1)&&this.host.requestUpdate())};measure(e,t=!1){let a=this.attached,i=this.options.track();if(!a||!i)return;let o=document.createElement("div");o.setAttribute("aria-hidden","true"),o.style.cssText=`position: absolute; visibility: hidden; pointer-events: none; block-size: 0;
      margin-block-start: ${this.options.rowHeight}; margin-inline-start: ${this.options.gap??"0px"}`,i.appendChild(o);let s=getComputedStyle(o),l=parseFloat(s.marginBlockStart),d=parseFloat(s.marginInlineStart);o.remove();let h=this.pitch;Number.isFinite(l)&&l>0&&(this.gapPx=Number.isFinite(d)&&d>0?d:0,this.pitch=l+this.gapPx,this.measured=!0),this.viewport=a.clientHeight,this.trackTop=i.getBoundingClientRect().top-a.getBoundingClientRect().top+a.scrollTop-a.clientTop,this.scrollTop=a.scrollTop,(this.frame(!1)||h!==this.pitch||e)&&(t?Promise.resolve().then(()=>this.host.requestUpdate()):this.host.requestUpdate())}},et=class{host;options;observer;observed=null;root=null;armed=!0;lastCount=-1;wasLoading=!1;done=!1;constructor(e,t){this.host=e,this.options=t,e.addController(this)}hostDisconnected(){this.observer?.disconnect(),this.observer=void 0,this.observed=null}hostUpdated(){let e=this.options.count(),t=this.options.loading(),a=this.options.root?.()??null,i=this.options.sentinel(),o=!1;e!==this.lastCount&&(this.lastCount=e,this.armed=!0,this.done=!1,o=!0),this.wasLoading&&!t&&!this.done&&(this.armed=!0),this.wasLoading=t,(!this.observer||a!==this.root)&&(this.observer?.disconnect(),this.root=a,this.observer=new IntersectionObserver(this.onIntersect,{root:a,rootMargin:"0px 0px 50% 0px"}),this.observed=null),(i!==this.observed||o)&&(this.observed&&this.observer.unobserve(this.observed),this.observed=i,i&&this.observer.observe(i))}onIntersect=e=>{let t=e.at(-1);t&&(!t.isIntersecting||!this.armed||this.options.loading()||(this.armed=!1,this.done=!M(this.host,"loadmore",{count:this.lastCount},!0)))}};S("de","components/bk-listbox",{loadingMore:"Weitere werden geladen \u2026",options:"Optionen",selectAll:"Alle ausw\xE4hlen",selectRequired:"W\xE4hlen Sie einen Eintrag aus der Liste."});var nm=0,Cs=class extends Q{static properties={...Q.properties,optional:{type:Boolean,reflect:!0},value:{noAccessor:!0},values:{attribute:!1,noAccessor:!0},multiple:{type:Boolean,reflect:!0},options:{attribute:!1},label:{},hint:{},error:{},size:{reflect:!0,useDefault:!0},selectAll:{type:Boolean,reflect:!0,attribute:"select-all"},selectAllLabel:{attribute:"select-all-label"},loading:{type:Boolean,reflect:!0},renderOption:{attribute:!1},childOptions:{state:!0},activeIndex:{state:!0},hasFocus:{state:!0}};defaultValues=[];selection=[];anchor=-1;key=`bk-listbox-${++nm}`;observer=q(()=>this.childOptions=$t(this));typeahead=new ve;i18n=new C(this);virtual=new Xe(this,{scroller:()=>this.control,track:()=>this.renderRoot?.querySelector(".vtrack")??null,rowHeight:"var(--_bk-options-vrow)",gap:"var(--_bk-options-gap)"});layout=[];rowCache;chosenCache;constructor(){super(),new et(this,{sentinel:()=>this.renderRoot?.querySelector(".sentinel")??null,loading:()=>this.loading,count:()=>this.allOptions.length}),this.optional=!1,this.multiple=!1,this.options=[],this.label="",this.hint="",this.error="",this.size="md",this.selectAll=!1,this.selectAllLabel="",this.loading=!1,this.childOptions=[],this.activeIndex=-1,this.hasFocus=!1}get value(){return this.selection[0]??""}set value(e){let t=this.value;this.selection=e==null||e===""?[]:[String(e)],this.requestUpdate("value",t)}get values(){let e=new Map;this.allOptions.forEach((a,i)=>e.has(a.value)||e.set(a.value,i));let t=a=>e.get(a)??Number.MAX_SAFE_INTEGER;return[...this.selection].sort((a,i)=>t(a)-t(i))}set values(e){let t=this.values,a=[...new Set((e??[]).map(String))];this.selection=this.multiple?a:a.slice(0,1),this.requestUpdate("values",t)}get activeValue(){let e=this.hasFocus&&this.activeIndex>=0?this.rows[this.activeIndex]:void 0;return e&&!e.all?e.value:void 0}get allOptions(){return this.childOptions.length?this.childOptions:this.options}get selectedIndex(){let e=this.chosen;return this.allOptions.findIndex(t=>e.has(t.value))}get rows(){let e=this.allOptions,t=this.multiple&&this.selectAll,a=this.selectAllLabel||this.i18n.t("selectAll"),i=this.rowCache;if(i&&i.opts===e&&i.all===t&&i.label===a)return i.rows;let o=t?[{value:"",label:a,all:!0},...e]:e;return this.rowCache={opts:e,all:t,label:a,rows:o},o}get chosen(){return this.chosenCache?.from!==this.selection&&(this.chosenCache={from:this.selection,set:new Set(this.selection)}),this.chosenCache.set}get allState(){let e=this.chosen,t=!1,a=!0;for(let i of this.allOptions)i.disabled||(e.has(i.value)?t=!0:a=!1);return t&&a?"true":t?"mixed":"false"}connectedCallback(){if(super.connectedCallback(),this.childOptions=$t(this),!this.selection.length){let e=[...this.querySelectorAll("option")].filter(t=>t.hasAttribute("selected")).map(t=>t.value);e.length&&(this.selection=this.multiple?e:e.slice(0,1))}this.defaultValues.length||(this.defaultValues=[...this.selection]),this.observer.observe(this,{childList:!0,subtree:!0,attributes:!0,characterData:!0})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}static styles=[x,ke,_t,m`
    :host {
      display: block;
      --_bk-opt-height: var(--bk-listbox-option-height, var(--bk-row-height));
      --_bk-opt-pad-block: var(--bk-listbox-row-pad, var(--bk-row-pad));
      --_bk-opt-font: var(--bk-listbox-option-font-size, var(--bk-type-body));
      --_bk-opt-hover: var(--bk-listbox-option-hover-bg, var(--bk-hover));
      --_bk-opt-active: var(--bk-listbox-option-hover-bg, var(--bk-hover));
      --_bk-opt-pressed: var(--bk-listbox-option-pressed-bg, var(--bk-pressed));
      --_bk-opt-selected-fg: var(--bk-listbox-option-selected-fg, var(--bk-accent-text));
      --_bk-opt-selected-bg: var(--bk-listbox-option-selected-bg, var(--bk-selected));
      --_bk-options-gap: var(--bk-listbox-option-spacing, var(--bk-row-spacing));
      --_bk-loadmore-distance: var(--bk-listbox-loadmore-distance);
    }
    /* A size wins over the default height. */
    :host([size="sm"]) { --_bk-opt-height: var(--bk-listbox-option-height, var(--bk-control-sm)); --_bk-opt-font: var(--bk-listbox-option-font-size, var(--bk-type-small)); }
    :host([size="lg"]) { --_bk-opt-height: var(--bk-listbox-option-height, var(--bk-control-lg)); --_bk-opt-font: var(--bk-listbox-option-font-size, var(--bk-type-lead)); }
    slot:not([name]) { display: none; }
    .listbox {
      display: grid; gap: var(--bk-listbox-option-spacing, var(--bk-row-spacing)); max-height: var(--bk-listbox-max-height, none); overflow: auto; overscroll-behavior: contain;
      border-radius: var(--bk-listbox-option-radius, var(--bk-row-radius)); color: var(--bk-text);
    }
    /* The list has no box: label, hint and error line up with the option content, not the row edge. */
    .field > .label-row, .field > .hint, .field > .error { padding-inline: var(--bk-listbox-option-padding-inline, var(--bk-row-pad-inline)); }
    .listbox.virtual { max-height: var(--bk-listbox-max-height, var(--bk-popup-height-md)); }
    .listbox:focus { outline: none; }
    /* Keyboard focus: the ring sits on the highlighted option (inset, the list can scroll), or on the list while none is. */
    .listbox:focus-visible .active { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }
    .listbox:focus-visible:not(.has-active) { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset); }
    :host([disabled]) .listbox { opacity: var(--bk-disabled-opacity); cursor: not-allowed; }
    :host([disabled]) [role="option"] { pointer-events: none; }
    @media (forced-colors: active) { .listbox:focus-visible .active { outline: 2px solid Highlight; } }
  `];get control(){return this.renderRoot?.querySelector(".listbox")??null}formValue(){if(!this.multiple)return this.value||null;if(!this.name||!this.selection.length)return null;let e=new FormData;for(let t of this.values)e.append(this.name,t);return e}resetValue(){this.selection=this.multiple?[...this.defaultValues]:this.defaultValues.slice(0,1),this.requestUpdate()}restoreValue(e){this.value=e}computeValidity(){return this.required&&!this.selection.length?{flags:{valueMissing:!0},message:this.i18n.t("selectRequired")}:{flags:{},message:""}}focus(e){this.control?.focus(e)}blur(){this.control?.blur()}willUpdate(e){super.willUpdate(e);let t=this.rows;this.layout=t.length>100?Na(t):[],this.virtual.setCount(this.layout.length||t.length),(e.has("activeIndex")||e.has("hasFocus"))&&this.virtual.reveal(this.layout.length?Xr(this.layout,this.activeIndex):this.activeIndex)}updated(e){super.updated(e),(e.has("activeIndex")||e.has("hasFocus"))&&this.activeIndex>=0&&this.hasFocus&&Le(this.renderRoot.querySelector(`#${this.key}-opt-${this.activeIndex}`),this)}isSelected=e=>this.chosen.has(e.value);get optionLabel(){let e=this.renderOption;return e?t=>e(t,t.label):void 0}commit(e){let t=this.values.join("\0");this.selection=e,this.requestUpdate(),this.values.join("\0")!==t&&(P(this,"input"),P(this,"change"))}choose(e){let t=this.rows[e];!t||t.disabled||t.all||(this.anchor=e,this.commit([t.value]))}toggle(e){let t=this.rows[e];if(!(!t||t.disabled)){if(t.all){this.toggleAll();return}this.anchor=e,this.commit(this.chosen.has(t.value)?this.selection.filter(a=>a!==t.value):[...this.selection,t.value])}}toggleAll(){let e=this.allOptions.filter(t=>!t.disabled).map(t=>t.value);if(this.allState==="true"){let t=new Set(e);this.commit(this.selection.filter(a=>!t.has(a)))}else this.commit([...new Set([...this.selection,...e])])}selectRange(e,t){let a=this.rows,i=this.anchor>=0?this.anchor:e,[o,s]=i<e?[i,e]:[e,i],l=a.slice(o,s+1).filter(d=>!d.disabled&&!d.all).map(d=>d.value);this.commit(t?[...new Set([...this.selection,...l])]:l)}pick=(e,t)=>{this.isDisabled||this.rows[e]?.disabled||(this.activeIndex=e,this.multiple?t.shiftKey&&!this.rows[e]?.all?this.selectRange(e,t.ctrlKey||t.metaKey):this.toggle(e):this.choose(e))};onFocus(){this.hasFocus=!0;let e=this.rows;if(this.activeIndex<0||e[this.activeIndex]?.disabled){let t=this.chosen,a=e.findIndex(i=>!i.all&&t.has(i.value));this.activeIndex=a>=0?a:he(e,1)}}onKeydown(e){if(this.isDisabled)return;let t=this.rows;if(!t.length)return;let a=e.key,i=e.ctrlKey||e.metaKey,o=this.activeIndex,s;switch(a){case"ArrowDown":s=o<0?he(t,1):$e(t,o,1);break;case"ArrowUp":s=o<0?he(t,-1):$e(t,o,-1);break;case"PageDown":s=$e(t,o,1,10);break;case"PageUp":s=$e(t,Math.max(o,0),-1,10);break;case"Home":s=he(t,1);break;case"End":s=he(t,-1);break;case" ":case"Enter":if(a===" "&&this.typeahead.active){e.preventDefault();let l=this.findTyped(" ");l>=0&&(this.activeIndex=l);return}if(o<0)return;e.preventDefault(),this.multiple?e.shiftKey&&!t[o]?.all?this.selectRange(o,i):this.toggle(o):this.choose(o);return;default:if(this.multiple&&i&&a.toLowerCase()==="a"){e.preventDefault(),this.toggleAll();return}if(ve.accepts(e)){let l=this.findTyped(a);l>=0&&(e.preventDefault(),this.activeIndex=l)}return}e.preventDefault(),!(s<0)&&(this.activeIndex=s,this.multiple&&e.shiftKey&&!t[s].all&&((this.anchor<0||t[this.anchor]?.all)&&(this.anchor=o>=0&&!t[o]?.all?o:s),this.selectRange(s,i)))}findTyped(e){let t=this.rows;return this.typeahead.find(e,t.map(a=>a.label),this.activeIndex,a=>!t[a].disabled)}onLabelClick(){this.control?.focus()}render(){let e=this.error||this.validationText,t=jr(this.fieldHint(this.hint),e),a=this.label?void 0:this.forwardedName??this.i18n.t("options"),i=this.hasFocus?this.activeIndex:-1,o=this.invalid||!!this.error,s=this.rows,l=this.virtual.active;return n`<div @click=${d=>d.target.matches?.("label")&&this.onLabelClick()}>
      ${Re({label:this.label,hint:this.fieldHint(this.hint),error:e,required:this.required,requiredText:this.requiredText,optional:this.optional,optionalText:this.optionalText,labelFor:"control",control:n`<div class="listbox ${i>=0?"has-active":""} ${l?"virtual":""}" part="listbox" id="control"
            role="listbox" tabindex=${this.isDisabled?"-1":"0"}
            aria-multiselectable=${this.multiple?"true":c}
            aria-activedescendant=${k(i>=0?`${this.key}-opt-${i}`:void 0)}
            aria-labelledby=${k(this.label?"label":void 0)} aria-label=${k(a)}
            aria-describedby=${k(t)} aria-required=${this.required?"true":c}
            aria-invalid=${o?"true":c} aria-disabled=${this.isDisabled?"true":c}
            aria-busy=${this.loading?"true":c}
            @keydown=${this.onKeydown} @focus=${this.onFocus} @blur=${()=>this.hasFocus=!1}>
          ${Ha(s,{prefix:this.key,active:i,selected:this.isSelected,pick:this.pick,allState:s[0]?.all?this.allState:void 0,label:this.optionLabel,virtual:l?this.virtual:void 0,rows:this.layout})}
          ${ei(this.loading)}
        </div>`})}
      <div class="sr-only" role="status">${this.loading?this.i18n.t("loadingMore"):""}</div>
      <slot></slot>
    </div>`}};g("bk-listbox",Cs);S("de","components/bk-nav-item",{content:"Inhalt",opensInNewTab:"(\xF6ffnet in neuem Tab)",opensInNewTabNamed:"{label} (\xF6ffnet in neuem Tab)"});var lm="bk-avatar, bk-logo, bk-badge, bk-icon-tile, bk-picture, img";function dm(r,e){let t=typeof Intl.Segmenter=="function"?new Intl.Segmenter(e,{granularity:"grapheme"}).segment(r)[Symbol.iterator]().next().value?.segment??"":[...r][0]??"";try{return t.toLocaleUpperCase(e)}catch{return t.toUpperCase()}}var zs=m`
  :host([drop]) { position: relative; }
  :host([drop="into"]) {
    outline: var(--bk-nav-drop-width, var(--bk-indicator-width)) dashed var(--bk-nav-drop-color, var(--bk-accent-solid));
    outline-offset: calc(-1 * var(--bk-nav-drop-width, var(--bk-indicator-width)));
    border-radius: var(--bk-nav-item-radius, var(--bk-row-radius));
  }
  :host([drop="before"])::before, :host([drop="after"])::after {
    content: ""; position: absolute; inset-inline: var(--bk-space-2); z-index: 1; pointer-events: none;
    block-size: var(--bk-nav-drop-width, var(--bk-indicator-width)); border-radius: var(--bk-nav-drop-width, var(--bk-indicator-width));
    background: var(--bk-nav-drop-color, var(--bk-accent-solid));
  }
  :host([drop="before"])::before { inset-block-start: calc(-0.5 * var(--bk-nav-drop-width, var(--bk-indicator-width))); }
  :host([drop="after"])::after { inset-block-end: calc(-0.5 * var(--bk-nav-drop-width, var(--bk-indicator-width))); }
  @media (forced-colors: active) {
    :host([drop="into"]) { outline-color: Highlight; }
    :host([drop="before"])::before, :host([drop="after"])::after { background: Highlight; }
  }
`;function ia(r){let e=r.closest("bk-nav"),t=r.parentElement?.closest("bk-nav-group"),a=!!r.parentElement?.closest("bk-nav-group[icon]");return{collapsed:!!e?.rail&&!a,horizontal:!!e?.horizontal&&!t}}var As=class extends w{static shadowRootOptions={...w.shadowRootOptions,delegatesFocus:!0};static properties={forwarded:{state:!0},truncated:{state:!0},href:{},target:{},rel:{},icon:{},count:{},total:{},description:{},hint:{},current:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},collapsed:{type:Boolean},horizontal:{type:Boolean},drop:{reflect:!0}};text="";hasStart=!1;initial="";hasEnd=!1;hasActions=!1;hasDescription=!1;labelEl;labelSize=W(()=>this.measure());startSize=W(()=>this.alignStart());startEl;links=new H(this);i18n=new C(this);internals=this.attachInternals();constructor(){super(),this.current=!1,this.disabled=!1,this.collapsed=!1,this.horizontal=!1,this.forwarded={},this.truncated=!1}disconnectedCallback(){super.disconnectedCallback(),this.labelSize.disconnect(),this.labelEl=void 0}updated(e){super.updated?.(e);let t=this.renderRoot.querySelector(".link > .icon")??void 0;t!==this.startEl&&(this.startEl&&this.startSize.unobserve(this.startEl),this.startEl=t,t&&this.startSize.observe(t)),(e.has("collapsed")||e.has("horizontal"))&&this.alignStart();let a=this.collapsed||this.horizontal?void 0:this.renderRoot.querySelector(".link > .label")??void 0;a!==this.labelEl&&(this.labelEl&&this.labelSize.unobserve(this.labelEl),this.labelEl=a,a?this.labelSize.observe(a):this.truncated=!1)}alignStart(){let e=this.startEl,t=0;if(e&&!e.hidden&&!this.collapsed&&!this.horizontal){let a=parseFloat(getComputedStyle(e).minInlineSize)||0;t=Math.min(0,Math.round((a-e.getBoundingClientRect().width)/2))}ae(this,{"--_bk-nav-item-start-shift":t?`${t}px`:""})}measure(){let e=this.labelEl;this.truncated=!!e&&e.scrollWidth>e.clientWidth+1}forwardAria(e){this.forwarded={...this.forwarded,...e}}listed=!1;connectedCallback(){super.connectedCallback(),Object.assign(this,ia(this));let e=!!this.parentElement?.closest("bk-nav, bk-nav-group");e!==this.listed&&(this.listed=e,this.requestUpdate())}static styles=[x,I,Ae,de,zs,m`
    /* The tooltip of a nav item keeps a little more distance from the row. */
    bk-tooltip { --bk-tooltip-offset: var(--bk-space-2); }
    :host {
      display: block; -webkit-tap-highlight-color: transparent;
      /* Icon plus 1.5 × the row padding. */
      --_bk-nav-item-h: var(--bk-nav-item-height, calc(var(--bk-icon-md) + 1.5 * var(--bk-row-pad)));
    }
    .link {
      position: relative; display: flex; align-items: center; gap: var(--bk-nav-item-gap, var(--bk-row-gap));
      min-height: var(--_bk-nav-item-h); padding: 0 var(--bk-nav-item-padding, var(--bk-row-pad-inline));
      padding-inline-start: calc(var(--bk-nav-item-padding, var(--bk-row-pad-inline)) + var(--_bk-nav-indent, 0px));
      border-radius: var(--bk-nav-item-radius, var(--bk-row-radius));
      font: inherit; font-size: var(--bk-nav-item-font-size, var(--bk-text-sm));
      font-weight: var(--_bk-nav-tree-item-weight, var(--bk-nav-item-font-weight, var(--bk-weight-medium))); line-height: var(--bk-line-height-tight);
      color: var(--bk-nav-item-fg, var(--bk-text-muted)); text-decoration: none; user-select: none;
      /* Shared interaction states (interactive) with the nav tokens; inside the clipping sidebar / rail the ring goes inside the item */
      --_bk-interactive-hover: var(--bk-nav-item-hover-bg, var(--bk-hover));
      --_bk-interactive-pressed: var(--bk-nav-item-pressed-bg, var(--bk-pressed));
      --_bk-interactive-focus-offset: var(--bk-focus-offset-inset);
    }
    button.link { box-sizing: border-box; inline-size: 100%; border: 0; background: transparent; text-align: start; cursor: pointer; }
    /* The row tells its content the colour under it (a badge cuts its ring in it): the tint of hover or current over the
       ground of the nav. */
    .link { --bk-ground-tint: transparent; }
    @media (hover: hover) {
      :host(:not([disabled])) .link:hover { color: var(--bk-nav-item-hover-fg, var(--bk-text)); --bk-ground-tint: var(--_bk-interactive-hover); }
    }
    :host([current]) .link {
      --bk-ground-tint: var(--bk-nav-item-current-bg, var(--bk-current-bg));
      background: var(--bk-nav-item-current-bg, var(--bk-current-bg));
      box-shadow: var(--bk-nav-item-current-shadow, none);
      color: var(--bk-nav-item-current-fg, var(--bk-current-fg));
    }
    /* Current indicator: a short bar on the inline-start edge (transparent by default) */
    .link::before {
      content: ""; position: absolute; inset-inline-start: calc(-1 * var(--bk-space-0)); top: 25%; bottom: 25%;
      width: var(--bk-nav-item-current-indicator-width, var(--bk-indicator-width)); border-radius: var(--bk-radius-full);
      background: var(--bk-nav-item-current-indicator, transparent); opacity: 0;
      transition: opacity var(--bk-duration-fast);
    }
    :host([current]) .link::before { opacity: 1; }
    :host([disabled]) .link { background: transparent; }

    /* The icon column is at least one icon wide: a smaller mark (a status dot) sits centred in it, so names line up. */
    .icon {
      display: inline-flex; flex: none; position: relative; justify-content: center;
      min-inline-size: var(--bk-nav-item-icon-size, var(--bk-icon-sm)); color: var(--bk-nav-item-icon-color, var(--bk-text-muted));
    }
    :host(:not(:state(collapsed)):not(:state(horizontal))) .icon { margin-inline-start: var(--_bk-nav-item-start-shift, 0px); }
    :host([current]) .icon { color: var(--bk-nav-item-current-icon-color, var(--bk-accent-text)); }
    bk-icon, ::slotted(bk-icon) { --bk-icon-size: var(--bk-nav-item-icon-size, var(--bk-icon-sm)); }
    /* The ellipsis cuts the end of the label only: an accent above a capital is never cut off at the top. */
    .label { text-transform: var(--bk-nav-item-transform, none); letter-spacing: var(--bk-nav-item-tracking, normal); font-family: var(--bk-nav-item-font, inherit);
      flex: 1; min-width: 0; overflow-x: clip; overflow-y: visible; text-overflow: ellipsis; white-space: nowrap; }
    /*
     * The row's content is not hit by the pointer: a press on it lands on the link. Chromium starts no link drag from
     * text that is slotted into a link in a shadow root, so a row that an app drags (a session into a group) would only
     * drag from its empty parts. Interactive content belongs in the actions slot, outside the link.
     */
    .link :is(.icon, .label, .text) { pointer-events: none; }
    /* Two lines: the label on the first, the description cut on the second. */
    .text { flex: 1; min-width: 0; display: grid; padding-block: var(--bk-space-1); }
    .text .label { white-space: normal; overflow-wrap: anywhere; }
    .description {
      display: block; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis;
      font-size: var(--bk-nav-item-description-font-size, var(--bk-text-sm)); font-weight: var(--bk-weight-regular);
      color: var(--bk-nav-item-description-color, var(--bk-text-muted));
    }
    /* The lead mark stands at the first line. */
    .link.two { align-items: flex-start; }
    /* Its box is as tall as the first line and centres what it holds: an icon, a small dot or a pulse all sit on the line. */
    .link.two .icon { margin-block-start: var(--bk-space-1); block-size: 1lh; align-items: center; }
    .end { display: inline-flex; align-items: center; flex: none; }
    .new-tab { flex: none; --bk-icon-size: var(--bk-nav-item-new-tab-size, var(--bk-icon-xs)); color: inherit; }
    :host(:dir(rtl)) .new-tab { scale: -1 1; }
    .link.two .new-tab { align-self: flex-start; margin-block-start: calc(var(--bk-space-1) + round(calc((1lh - var(--bk-nav-item-new-tab-size, var(--bk-icon-xs))) / 2), 1px)); }
    .tip-hint { display: block; font-weight: var(--bk-weight-regular); }
    /* The first letter of an item without an icon (rail): a box of one icon, the glyph centred on whole pixels, in the icon colour. */
    .initial {
      display: grid; place-items: center;
      inline-size: var(--bk-nav-item-icon-size, var(--bk-icon-sm)); block-size: var(--bk-nav-item-icon-size, var(--bk-icon-sm));
      font-size: var(--bk-nav-item-initial-font-size, var(--bk-text-md));
      line-height: var(--bk-nav-item-icon-size, var(--bk-icon-sm));
    }
    /* The end marks and the actions that take their place stand at the first line too. */
    .link.two .end { margin-block-start: var(--bk-space-1); block-size: 1lh; }
    /* A visual (avatar, logo, badge, picture) is as tall as the text: it is centred over both lines, not pushed up. */
    :host(:state(media-start)) .link.two .icon, :host(:state(media-end)) .link.two .end { align-self: center; margin-block-start: 0; block-size: auto; }

    /* With actions: the link and the actions share one row, which takes hover and current as a whole. */
    .row { display: flex; align-items: center; border-radius: var(--bk-nav-item-radius, var(--bk-row-radius)); }
    .row > .link { flex: 1; min-width: 0; }
    .row.has-actions > .link { --_bk-interactive-hover: transparent; --_bk-interactive-pressed: transparent; }
    @media (hover: hover) {
      :host(:not([disabled])) .row.has-actions:hover { background: var(--bk-nav-item-hover-bg, var(--bk-hover)); }
      :host(:not([disabled])) .row.has-actions:hover > .link { color: var(--bk-nav-item-hover-fg, var(--bk-text)); }
    }
    :host([current]) .row.has-actions { background: var(--bk-nav-item-current-bg, var(--bk-current-bg)); box-shadow: var(--bk-nav-item-current-shadow, none); }
    :host([current]) .row.has-actions > .link { background: transparent; box-shadow: none; }
    .actions { display: none; flex: none; align-items: center; gap: var(--bk-space-0); padding-inline-end: var(--bk-space-1); }
    .row.two { align-items: flex-start; }
    .row.two .actions {
      block-size: calc(1lh + 2 * var(--bk-space-1));
      font-size: var(--bk-nav-item-font-size, var(--bk-text-sm)); line-height: var(--bk-line-height-tight);
    }
    .row.has-actions:focus-within .actions { display: flex; }
    .row.has-actions:focus-within .end { display: none; }
    @media (hover: hover) {
      .row.has-actions:hover .actions { display: flex; }
      .row.has-actions:hover .end { display: none; }
    }
    @media (hover: none) { .row.has-actions .actions { display: flex; } .row.has-actions .end { display: none; } }
    /* An end mark and the actions that take its place share one spot: the end box is as wide as a small icon button and
       stands where the actions stand, so a dot swaps for the button in place and the label doesn't move. */
    .row.has-actions > .link { padding-inline-end: var(--bk-space-1); }
    .row.has-actions .end { min-inline-size: var(--bk-control-sm); justify-content: center; }
    .row.has-actions .actions { min-inline-size: var(--bk-control-sm); justify-content: center; }

    /* Shared count badge (countBadge) with the nav tokens on top */
    .count { background: var(--bk-nav-count-bg, var(--bk-count-bg)); color: var(--bk-nav-count-fg, var(--bk-count-fg)); }
    :host([current]) .count { background: var(--bk-nav-count-current-bg, var(--bk-surface)); color: var(--bk-nav-count-current-fg, var(--bk-text)); }
    .total {
      font-size: var(--bk-nav-total-font-size, var(--bk-text-sm)); font-weight: var(--bk-weight-regular); font-variant-numeric: tabular-nums;
      color: var(--bk-nav-total-fg, var(--bk-text-muted));
    }
    .dot {
      position: absolute; top: calc(-1 * var(--bk-space-0)); inset-inline-end: calc(-1 * var(--bk-space-0));
      width: var(--bk-nav-count-dot-size, var(--bk-space-2)); height: var(--bk-nav-count-dot-size, var(--bk-space-2)); border-radius: var(--bk-radius-full);
      background: var(--bk-nav-count-dot, var(--bk-accent-solid));
      box-shadow: 0 0 0 var(--bk-space-0) var(--bk-nav-count-dot-ring, var(--bk-app-sidebar-bg, transparent)), var(--bk-ring-separator);
    }

    /* Collapsed rail: a square icon button, label visually hidden but still the accessible name */
    :host(:state(collapsed)) bk-tooltip { display: flex; justify-content: center; }
    :host(:state(collapsed)) .link {
      justify-content: center; padding: 0; width: var(--_bk-nav-item-h);
      min-height: var(--_bk-nav-item-h);
    }
    .count.tip-count {
      margin-inline-start: var(--bk-space-1);
      background: var(--bk-nav-tooltip-count-bg, var(--bk-surface)); color: var(--bk-nav-tooltip-count-fg, var(--bk-text));
    }
    /* Horizontal (tab row): the variant of the nav sets the mark of the current item (an underline by default) */
    /* A horizontal nav has its own height and padding: an item in a header row is taller and roomier than a row of a
       vertical nav, and the tokens of the vertical nav (in the drawer) do not change it. */
    :host(:state(horizontal)) { --_bk-nav-item-h: var(--bk-nav-horizontal-item-height, var(--bk-control-md)); }
    :host(:state(horizontal)) .link {
      white-space: nowrap; border-radius: var(--_bk-nav-mark-radius, var(--bk-nav-item-radius, var(--bk-row-radius)));
      padding: 0 var(--bk-nav-horizontal-item-padding, var(--bk-space-3));
    }
    :host(:state(horizontal)) .link::before {
      inset: auto var(--bk-nav-horizontal-item-padding, var(--bk-space-3)) calc(-1 * var(--bk-nav-horizontal-indicator-offset, var(--_bk-nav-indicator-offset, var(--bk-space-3))));
      width: auto; height: var(--bk-nav-horizontal-indicator-width, var(--bk-indicator-width)); top: auto;
      background: var(--bk-nav-horizontal-indicator, var(--bk-accent-solid)); display: var(--_bk-nav-mark-bar, block);
    }
    :host(:state(horizontal)[current]) .link {
      background: var(--_bk-nav-mark-bg, var(--bk-nav-horizontal-current-bg, transparent));
      color: var(--_bk-nav-mark-fg, var(--bk-nav-item-current-fg, var(--bk-current-fg)));
      /* A filled mark stays under the pointer. */
      --_bk-interactive-hover: var(--_bk-nav-mark-bg, var(--bk-nav-item-hover-bg, var(--bk-hover)));
      --_bk-interactive-pressed: var(--_bk-nav-mark-bg, var(--bk-nav-item-pressed-bg, var(--bk-pressed)));
    }
    :host(:state(horizontal)[current]) .icon { color: var(--_bk-nav-mark-fg, var(--bk-nav-item-current-icon-color, var(--bk-accent-text))); }
    @media (hover: hover) { :host(:state(horizontal)[current]) .link:hover { background: var(--_bk-nav-mark-bg, var(--bk-nav-item-hover-bg, var(--bk-hover))); color: var(--_bk-nav-mark-fg, var(--bk-nav-item-current-fg, var(--bk-current-fg))); } }
    :host(:state(horizontal)) .label { overflow: visible; }
    @media (forced-colors: active) {
      :host(:state(horizontal)) .link::before { background: Highlight; }
      :host([current]) .link { outline: 2px solid Highlight; outline-offset: -2px; }
      .count, .tip-count { border: var(--bk-border-width) solid CanvasText; }
      .dot { background: Highlight; }
    }
  `];get hasCount(){return this.count!==void 0&&this.count!==null&&this.count!==""}get totalText(){let e=this.total;if(e==null||e==="")return"";let t=typeof e=="number"?e:Number(e);return Number.isFinite(t)&&String(e).trim()!==""?new Intl.NumberFormat(this.i18n.locale).format(t):String(e)}willUpdate(e){super.willUpdate(e);for(let a of["collapsed","horizontal"])this[a]?this.internals.states.add(a):this.internals.states.delete(a);let t=T(this);this.text=t?ce(t).replace(/\s+/g," ").trim():"",this.hasDescription=!!this.description||!!T(this)?.querySelector(':scope > [slot="description"]'),this.hasStart=!!this.icon||!!T(this)?.querySelector(':scope > [slot="start"]'),this.initial=this.collapsed&&!this.hasStart&&this.text?dm(this.text,J(this)):"",this.hasEnd=this.hasCount||!!this.totalText||!!T(this)?.querySelector(':scope > [slot="end"]'),this.hasActions=!!T(this)?.querySelector(':scope > [slot="actions"]');for(let[a,i]of[["start","media-start"],["end","media-end"]])!!T(this)?.querySelector(`:scope > [slot="${a}"]:is(${lm})`)?this.internals.states.add(i):this.internals.states.delete(i)}onLabelSlot=()=>{this.requestUpdate(),requestAnimationFrame(()=>this.measure())};render(){return n`<div role=${this.listed?"listitem":c}>${this.renderContent()}</div>`}renderContent(){let e=this.hasCount,t=this.collapsed,a=this.totalText,i=t&&this.text?[this.text,a,e?this.count:""].filter(Boolean).join(" "):this.truncated&&this.text?this.text:void 0,o=this.href!==void 0&&this.target==="_blank",s=o?this.i18n.t("opensInNewTab"):"",l=i&&o?this.i18n.t("opensInNewTabNamed",{label:i}):i,d=this.hint?.trim()||"",h=n`
      <span class="icon" ?hidden=${!this.hasStart&&!(t&&(e||this.initial))}><slot name="start" @slotchange=${this.onLabelSlot}>${this.icon?n`<bk-icon name=${this.icon}></bk-icon>`:c}</slot>${this.initial?n`<span class="initial" part="initial" aria-hidden="true">${this.initial}</span>`:c}${t&&e?n`<span class="dot" aria-hidden="true"></span>`:c}</span>
      ${this.hasDescription&&!t?n`<span class="text"><span class="label"><slot @slotchange=${this.onLabelSlot}></slot></span><span class="description"><slot name="description" @slotchange=${this.onLabelSlot}>${this.description}</slot></span></span>`:n`<span class="label ${t?"sr-only":""}"><slot @slotchange=${this.onLabelSlot}></slot></span><slot name="description" hidden @slotchange=${this.onLabelSlot}></slot>`}
      ${o?n`<bk-icon class="new-tab" part="new-tab" name="external" ?hidden=${t}></bk-icon><span class="sr-only">${s}</span>`:c}
      <span class="end ${t?"sr-only":""}" ?hidden=${!this.hasEnd}><slot name="end" @slotchange=${this.onLabelSlot}>${a?n`<span class="total" part="total">${a}</span>`:c}${e?n`<span class="count" part="count">${this.count}</span>`:c}</slot></span>
    `,p=this.forwarded,u=k(p.haspopup??void 0),f=Ve(p.controls),$=k(p.expanded===void 0||p.expanded===null?void 0:String(p.expanded)),_=this.href===void 0?n`<button type="button" id="link" class="link interactive ${this.hasDescription&&!t?"two":""}" part="link" ?disabled=${this.disabled}
          aria-current=${k(this.current?"page":void 0)} aria-label=${k(l)} aria-haspopup=${u} aria-expanded=${$} .ariaControlsElements=${f}>${h}</button>`:n`<a id="link" class="link interactive ${this.hasDescription&&!t?"two":""}" part="link"
        href=${k(this.disabled?void 0:this.links.href(this.href))} @click=${this.links.click} target=${k(this.target)}
        rel=${k(this.rel??(this.target==="_blank"?"noopener noreferrer":void 0))}
        role=${k(this.disabled?"link":void 0)} aria-disabled=${k(this.disabled?"true":void 0)}
        aria-current=${k(this.current?"page":void 0)} aria-label=${k(l)} aria-haspopup=${u} aria-expanded=${$} .ariaControlsElements=${f}>${h}</a>`;if(!t){let R=this.hasActions&&!this.disabled,z=this.horizontal?"bottom":"end",te=this.truncated&&this.text?n`<bk-tooltip for="link" placement=${z} delay="500"><span slot="content"><span aria-hidden="true">${this.text}</span>${d?n` <span class="tip-hint" part="hint">${d}</span>`:c}</span></bk-tooltip>`:d?n`<bk-tooltip for="link" placement=${z} delay="500" content=${d}></bk-tooltip>`:c;return n`<div class="row ${R?"has-actions":""} ${this.hasDescription?"two":""}">${_}<span class="actions" ?hidden=${!R}><slot name="actions" @slotchange=${this.onLabelSlot}></slot></span></div>${te}`}return this.text?n`<bk-tooltip placement="end" delay="250">${_}<span slot="content"><span aria-hidden="true">${this.text}${e?n` <span class="count tip-count">${this.count}</span>`:c}</span>${d?n` <span class="tip-hint" part="hint">${d}</span>`:c}</span></bk-tooltip>`:_}};g("bk-nav-item",As);var di=m`
  .bk-edges { timeline-scope: --bk-edges-block, --bk-edges-inline; }
  .bk-edges-viewport {
    --_bk-scroll-edges-s: var(--_bk-scroll-edges-size, var(--bk-space-8));
    --_bk-scroll-edges-si: calc(var(--_bk-scroll-edges-s) * var(--_bk-scroll-edges-inline, 1));
    --_bk-scroll-edges-sb: calc(var(--_bk-scroll-edges-s) * var(--_bk-scroll-edges-block, 0));
    --_bk-scroll-edges-p0: var(--_bk-scroll-edges-start, 0px);
    --_bk-scroll-edges-p1: var(--_bk-scroll-edges-end, 0px);
    scroll-timeline: --bk-edges-block block, --bk-edges-inline inline;
    /* A focused item that the row scrolls into view stops outside the fade. */
    scroll-padding-inline: calc(var(--_bk-scroll-edges-p0) + var(--_bk-scroll-edges-si)) calc(var(--_bk-scroll-edges-p1) + var(--_bk-scroll-edges-si));
    scroll-padding-block: var(--_bk-scroll-edges-sb);
  }
  .bk-edge { position: absolute; pointer-events: none; opacity: 0; z-index: 3; }
  .bk-edge.b { inset-inline: 0; block-size: 0; }
  .bk-edge.i { inset-block: 0; inline-size: 0; }
  .bk-edge.b.start { inset-block-start: 0; }
  .bk-edge.b.end { inset-block-end: 0; }
  .bk-edge.i.start { inset-inline-start: var(--_bk-scroll-edges-start, 0px); }
  .bk-edge.i.end { inset-inline-end: var(--_bk-scroll-edges-end, 0px); }
  @keyframes bk-edge-show { to { opacity: 1; } }
  @keyframes bk-edge-hide { from { opacity: 1; } to { opacity: 0; } }
  @keyframes bk-edges-is { from { --_bk-scroll-edges-is: 0px; } to { --_bk-scroll-edges-is: var(--_bk-scroll-edges-si); } }
  @keyframes bk-edges-ie { from { --_bk-scroll-edges-ie: var(--_bk-scroll-edges-si); } to { --_bk-scroll-edges-ie: 0px; } }
  @keyframes bk-edges-bs { from { --_bk-scroll-edges-bs: 0px; } to { --_bk-scroll-edges-bs: var(--_bk-scroll-edges-sb); } }
  @keyframes bk-edges-be { from { --_bk-scroll-edges-be: var(--_bk-scroll-edges-sb); } to { --_bk-scroll-edges-be: 0px; } }
  @supports (animation-timeline: scroll()) {
    .bk-edge.start { animation: bk-edge-show linear both; animation-range: 0px var(--_bk-scroll-edges-s, var(--bk-space-8)); }
    .bk-edge.end { animation: bk-edge-hide linear both; animation-range: calc(100% - var(--_bk-scroll-edges-s, var(--bk-space-8))) 100%; }
    .bk-edge.b { animation-timeline: --bk-edges-block; }
    .bk-edge.i { animation-timeline: --bk-edges-inline; }
    .bk-edge { --_bk-scroll-edges-s: var(--_bk-scroll-edges-size, var(--bk-space-8)); }
    /* The fade lengths (registered lengths, 0px without a scroll range) follow the scroll position. Each gradient is
       opaque between the fades, and transparent at an edge that hides content. */
    .bk-edges-viewport {
      animation: bk-edges-is linear both, bk-edges-ie linear both, bk-edges-bs linear both, bk-edges-be linear both;
      animation-timeline: --bk-edges-inline, --bk-edges-inline, --bk-edges-block, --bk-edges-block;
      animation-range: 0px var(--_bk-scroll-edges-s), calc(100% - var(--_bk-scroll-edges-s)) 100%, 0px var(--_bk-scroll-edges-s), calc(100% - var(--_bk-scroll-edges-s)) 100%;
      --_bk-scroll-edges-dir: to right;
      mask-image:
        linear-gradient(var(--_bk-scroll-edges-dir),
          #000 var(--_bk-scroll-edges-p0), transparent var(--_bk-scroll-edges-p0),
          #000 calc(var(--_bk-scroll-edges-p0) + var(--_bk-scroll-edges-is)),
          #000 calc(100% - var(--_bk-scroll-edges-p1) - var(--_bk-scroll-edges-ie)),
          transparent calc(100% - var(--_bk-scroll-edges-p1)), #000 calc(100% - var(--_bk-scroll-edges-p1))),
        linear-gradient(to bottom, transparent, #000 var(--_bk-scroll-edges-bs), #000 calc(100% - var(--_bk-scroll-edges-be)), transparent);
      mask-composite: intersect;
    }
    .bk-edges-viewport:dir(rtl) { --_bk-scroll-edges-dir: to left; }
  }
  @media (forced-colors: active) {
    .bk-edges-viewport { mask-image: none; }
    .bk-edge.b.start { border-block-start: var(--bk-border-width) solid CanvasText; }
    .bk-edge.b.end { border-block-end: var(--bk-border-width) solid CanvasText; }
    .bk-edge.i.start { border-inline-start: var(--bk-border-width) solid CanvasText; }
    .bk-edge.i.end { border-inline-end: var(--bk-border-width) solid CanvasText; }
  }
`;function cm(){if(!(typeof CSS>"u"||!("registerProperty"in CSS)))for(let r of["is","ie","bs","be"])try{CSS.registerProperty({name:`--_bk-scroll-edges-${r}`,syntax:"<length>",inherits:!1,initialValue:"0px"})}catch{}}cm();function ci(r){return r==="inline"?n`<span class="bk-edge i start"></span><span class="bk-edge i end"></span>`:n`<span class="bk-edge b start"></span><span class="bk-edge b end"></span>`}var hm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M38-254q0-35 18-63.5t50-42.5q73-32 131.5-46T358-420q62 0 120 14t131 46q32 14 50.5 42.5T678-254v34q0 25-17.5 42.5T618-160H98q-25 0-42.5-17.5T38-220v-34Zm824 94H724q5-15 9.5-29.5T738-220v-34q0-63-29-101.5T622-420q69 8 130 22t99 34q33 19 52 47t19 63v34q0 25-17.5 42.5T862-160ZM250-523q-42-42-42-108t42-108q42-42 108-42t108 42q42 42 42 108t-42 108q-42 42-108 42t-108-42Zm426 0q-42 42-108 42-11 0-24.5-1.5T519-488q24-25 36.5-61.5T568-631q0-45-12.5-79.5T519-774q11-3 24.5-5t24.5-2q66 0 108 42t42 108q0 66-42 108ZM98-220h520v-34q0-16-9.5-31T585-306q-72-32-121-43t-106-11q-57 0-106.5 11T130-306q-14 6-23 21t-9 31v34Zm324.5-346.5Q448-592 448-631t-25.5-64.5Q397-721 358-721t-64.5 25.5Q268-670 268-631t25.5 64.5Q319-541 358-541t64.5-25.5ZM358-220Zm0-411Z"/></svg>';y({group:hm});S("de","components/bk-nav-group",{navGroupToggle:"Eintr\xE4ge in {label}"});var bm=0,Ct,pm=200,um=150,Es=class extends w{static properties={label:{},icon:{reflect:!0},collapsible:{type:Boolean,reflect:!0},open:{type:Boolean,reflect:!0},collapsed:{type:Boolean},horizontal:{type:Boolean},nested:{type:Boolean},persistKey:{attribute:"persist-key"},href:{},target:{},rel:{},current:{type:Boolean,reflect:!0},count:{},toggleLabel:{attribute:"toggle-label"},editing:{type:Boolean,reflect:!0},drop:{reflect:!0},flyout:{state:!0}};key=`bk-nav-group-${++bm}`;timer;held=!1;keyboard=!1;hasCurrent=!1;hasEnd=!1;hasActions=!1;hasPanel=!1;hasItems=!0;hoverOpened=!1;i18n=new C(this);stopAnchor;observer=q(()=>this.requestUpdate());authored;stored=new X(this,()=>this.persistKey&&`nav-group:${this.persistKey}`,{onChange:e=>{this.authored??=this.open,this.open=typeof e=="boolean"?e:this.authored}});links=new H(this);internals=this.attachInternals();constructor(){super(),this.internals.role="listitem",this.editing=!1,this.label="",this.collapsible=!1,this.open=!1,this.collapsed=!1,this.horizontal=!1,this.current=!1,this.nested=!1,this.flyout=!1}connectedCallback(){super.connectedCallback(),this.nested=!!this.parentElement?.closest("bk-nav-group"),this.closest("bk-nav")&&Object.assign(this,ia(this)),this.observer.observe(this,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["current","slot"]})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),clearTimeout(this.timer),this.stopAnchor?.(),this.stopAnchor=void 0,document.removeEventListener("pointerdown",this.onDocPointerDown,!0)}static styles=[x,de,Ae,Ze,Ke,zs,m`
    :host {
      display: block; --_bk-nav-item-h: var(--bk-nav-item-height, calc(var(--bk-icon-md) + 1.5 * var(--bk-row-pad)));
      /* The indent this group gets from the groups around it; its own items go one level deeper. */
      --_bk-nav-group-base-indent: var(--_bk-nav-indent, 0px);
    }
    :host(:not(:first-child)) { margin-block-start: var(--bk-nav-group-gap, var(--bk-space-4)); }
    /* A nested group is a row of its parent's tree: no section gap. */
    :host(:state(nested)[icon]), :host(:state(nested)[href]), :host(:state(nested)[collapsible]) { margin-block-start: 0; }
    .heading {
      display: flex; align-items: center; gap: var(--bk-space-1); width: 100%;
      min-height: var(--bk-nav-group-label-height, var(--bk-control-sm)); margin: 0;
      padding: 0 var(--bk-nav-item-padding, var(--bk-row-pad-inline));
      padding-inline-start: calc(var(--bk-nav-item-padding, var(--bk-row-pad-inline)) + var(--_bk-nav-group-base-indent));
      font: inherit; font-size: var(--bk-nav-group-label-font-size, var(--bk-group-label-size, var(--bk-text-xs)));
      font-weight: var(--bk-nav-group-label-font-weight, var(--bk-group-label-weight, var(--bk-label-weight, var(--bk-weight-medium))));
      letter-spacing: var(--bk-nav-group-label-letter-spacing, var(--bk-group-label-tracking, var(--bk-label-tracking, normal))); text-transform: var(--bk-nav-group-label-transform, var(--bk-group-label-transform, var(--bk-label-transform, none))); font-family: var(--bk-font-label, inherit);
      color: var(--bk-nav-group-label-color, var(--bk-group-label-color, var(--bk-text-muted))); background: none; border: 0;
      border-radius: var(--bk-nav-item-radius, var(--bk-row-radius)); text-align: start;
    }
    /* Shared interaction states (interactive) with the nav tokens; the ring goes inside (clipping sidebar) */
    .interactive {
      --_bk-interactive-hover: var(--bk-nav-item-hover-bg, var(--bk-hover));
      --_bk-interactive-pressed: var(--bk-nav-item-pressed-bg, var(--bk-pressed));
      --_bk-interactive-focus-offset: var(--bk-focus-offset-inset);
    }
    @media (hover: hover) { .interactive:hover { color: var(--bk-nav-item-hover-fg, var(--bk-text)); } }
    /* The ellipsis cuts the end of the label only: an accent above a capital (Ü in UPPERCASE) is never cut off at the top. */
    .text { min-width: 0; overflow-x: clip; overflow-y: visible; text-overflow: ellipsis; white-space: nowrap; }
    /* While renaming, the label is a field whose frame reaches out from the text: the text box does not clip it. */
    .heading.editing .text { overflow: visible; }
    .chevron { flex: none; --bk-icon-size: var(--bk-icon-sm); transition: rotate var(--bk-duration) var(--bk-ease); }
    :host(:not([open])) .chevron { rotate: -90deg; }
    :host(:not([open]):dir(rtl)) .chevron { rotate: 90deg; }

    /* Icon or link heading: looks like a nav item, items indented under it */
    :host([icon]) .heading, :host([href]) .heading, :host(:state(nested)[collapsible]) .heading {
      gap: var(--bk-nav-item-gap, var(--bk-row-gap)); min-height: var(--_bk-nav-item-h);
      font-size: var(--bk-nav-item-font-size, var(--bk-text-sm)); color: var(--bk-nav-item-fg, var(--bk-text-muted));
    }
    :host([icon]) .heading .text, :host([href]) .heading .text, :host(:state(nested)[collapsible]) .heading .text { flex: 1; }
    .icon { --bk-icon-size: var(--bk-nav-item-icon-size, var(--bk-icon-sm)); color: var(--bk-nav-item-icon-color, var(--bk-text-muted)); }

    /* The heading row: the heading, its actions and (with href) the chevron button. */
    .head { position: relative; display: flex; align-items: center; border-radius: var(--bk-nav-item-radius, var(--bk-row-radius)); }
    .head > .heading { flex: 1; min-width: 0; }
    .end { display: inline-flex; align-items: center; flex: none; }
    .count { background: var(--bk-nav-count-bg, var(--bk-count-bg)); color: var(--bk-nav-count-fg, var(--bk-count-fg)); }
    /* A row with more than the heading (a link with a chevron, actions) takes hover and current as a whole. */
    .head.row > .heading { --_bk-interactive-hover: transparent; --_bk-interactive-pressed: transparent; }
    @media (hover: hover) {
      .head.row:hover { background: var(--bk-nav-item-hover-bg, var(--bk-hover)); }
      .head.row:hover > .heading { color: var(--bk-nav-item-hover-fg, var(--bk-text)); }
    }
    a.heading { text-decoration: none; cursor: pointer; }
    :host([current]) .head { background: var(--bk-nav-item-current-bg, var(--bk-current-bg)); }
    :host([current]) .head > .heading { color: var(--bk-nav-item-current-fg, var(--bk-current-fg)); }
    :host([current]) .head .icon { color: var(--bk-nav-item-current-icon-color, var(--bk-accent-text)); }
    :host([current]) .count { background: var(--bk-nav-count-current-bg, var(--bk-surface)); color: var(--bk-nav-count-current-fg, var(--bk-text)); }
    .toggle {
      flex: none; display: grid; place-items: center; align-self: stretch; inline-size: var(--bk-control-sm); padding: 0; margin: 0;
      border: 0; background: none; font: inherit; color: var(--bk-nav-item-icon-color, var(--bk-text-muted));
      border-radius: var(--bk-nav-item-radius, var(--bk-row-radius)); cursor: pointer;
    }
    .toggle .chevron { --bk-icon-size: var(--bk-nav-item-icon-size, var(--bk-icon-sm)); }
    /* The toggle stays above the content of the row: a field in the label slot (rename in place) can reach over it with
       its frame, and the toggle must still take the pointer. */
    .toggle { position: relative; z-index: 1; }
    /* Without an icon the chevron is the lead: it takes the icon column, the name starts where item names start. */
    .toggle.lead {
      place-items: center start; inline-size: calc(var(--bk-nav-item-padding, var(--bk-row-pad-inline)) + var(--_bk-nav-group-base-indent) + var(--bk-nav-item-icon-size, var(--bk-icon-sm)) + var(--bk-nav-item-gap, var(--bk-row-gap)));
      padding-inline-start: calc(var(--bk-nav-item-padding, var(--bk-row-pad-inline)) + var(--_bk-nav-group-base-indent));
    }
    .head.lead > .heading { padding-inline-start: 0; }
    .actions { display: none; flex: none; align-items: center; gap: var(--bk-space-0); padding-inline-end: var(--bk-space-1); }
    .head:focus-within .actions { display: flex; }
    .head.swap:focus-within .end { display: none; }
    @media (hover: hover) {
      .head:hover .actions { display: flex; }
      .head.swap:hover .end { display: none; }
    }
    @media (hover: none) { .actions { display: flex; } .head.swap .end { display: none; } }
    /* As in a nav item: the end mark stands in a box as wide as a small icon button, at the end padding of the actions,
       so heading marks line up with the items' marks and give way to the actions in place. */
    .head.swap > .heading { padding-inline-end: var(--bk-space-1); }
    .head.swap .end { min-inline-size: var(--bk-control-sm); justify-content: center; }
    .actions[hidden] { display: none; }

    /* Rail button: a count shows as a dot */
    .dot {
      position: absolute; top: var(--bk-space-1); inset-inline-end: var(--bk-space-1);
      width: var(--bk-nav-count-dot-size, var(--bk-space-2)); height: var(--bk-nav-count-dot-size, var(--bk-space-2)); border-radius: var(--bk-radius-full);
      background: var(--bk-nav-count-dot, var(--bk-accent-solid));
      box-shadow: 0 0 0 var(--bk-space-0) var(--bk-nav-count-dot-ring, var(--bk-app-sidebar-bg, transparent)), var(--bk-ring-separator);
    }
    .flyout-title a { color: inherit; text-decoration: none; }
    @media (hover: hover) { .flyout-title a:hover { text-decoration: underline; } }
    .items { display: flex; flex-direction: column; gap: var(--bk-nav-gap, var(--bk-row-spacing)); margin: 0; padding: 0; }
    :host([icon]) .tree, :host([href]) .tree, :host(:state(nested)[collapsible]) .tree {
      position: relative; padding-block-start: var(--bk-nav-gap, var(--bk-row-spacing));
      --_bk-nav-indent: calc(var(--_bk-nav-group-base-indent) + var(--bk-nav-group-indent, calc(var(--bk-nav-item-icon-size, var(--bk-icon-sm)) + var(--bk-nav-item-gap, var(--bk-row-gap)))));
    }
    :host([icon]) .tree::before, :host([href]) .tree::before, :host(:state(nested)[collapsible]) .tree::before {
      content: ""; position: absolute; top: var(--bk-space-1); bottom: var(--bk-space-1); width: var(--bk-border-width);
      inset-inline-start: calc(var(--bk-nav-item-padding, var(--bk-row-pad-inline)) + var(--_bk-nav-group-base-indent) + var(--bk-nav-item-icon-size, var(--bk-icon-sm)) / 2);
      background: var(--bk-nav-group-guide, var(--bk-line));
    }

    /* A group whose chevron leads (nested, collapsible, no icon): the chevron is the icon column of its
       items, so they line up under the heading, without a guide line. Sub-groups still go one level deeper. */
    :host(:state(nested)[collapsible]:not([icon])) .tree {
      --_bk-nav-indent: calc(var(--_bk-nav-group-base-indent) + var(--bk-nav-item-icon-size, var(--bk-icon-sm)) + var(--bk-nav-item-gap, var(--bk-row-gap)));
      --_bk-nav-sub-indent: calc(var(--_bk-nav-group-base-indent) + var(--bk-nav-group-indent, calc(var(--bk-nav-item-icon-size, var(--bk-icon-sm)) + var(--bk-nav-item-gap, var(--bk-row-gap)))));
    }
    :host(:state(nested)[collapsible]:not([icon])) .tree::before { content: none; }
    :host(:state(nested)[collapsible]:not([icon])) .tree ::slotted(bk-nav-group) { --_bk-nav-indent: var(--_bk-nav-sub-indent); }

    /* A group of a tree (nested, collapsible) is a menu group: its name in full text and semibold over its items in
       regular weight, the items' marks under its name. By default it has no surface. An app can give it one with the
       tokens --bk-nav-group-bg, -shadow, -padding, -inset and -spacing; its padding and inset come off its rows' indent,
       so its rows' text stays on the lines of the rows around it. A group inside such a group is a plain row of it. */
    :host(:state(nested)[collapsible]) .heading { color: var(--bk-text); font-weight: var(--bk-weight-semibold); }
    :host(:state(nested)[collapsible]) .tree { --_bk-nav-tree-item-weight: var(--bk-weight-regular); }
    :host(:state(nested)[collapsible]:not(:state(collapsed))) {
      /* A list of tinted rows: the inset of the card equals the gap between its rows. */
      --_bk-nav-group-card-pad: var(--_bk-nav-card-pad, var(--bk-nav-group-padding, 0px));
      --_bk-nav-group-card-inset: var(--_bk-nav-card-inset, var(--bk-nav-group-inset, 0px));
      --_bk-nav-group-base-indent: calc(var(--_bk-nav-indent, 0px) - var(--_bk-nav-group-card-inset) - var(--_bk-nav-group-card-pad));
      margin-inline-start: var(--_bk-nav-group-card-inset); margin-block-end: var(--_bk-nav-card-gap, var(--bk-nav-group-spacing, 0px)); padding: var(--_bk-nav-group-card-pad);
      background: var(--_bk-nav-card-bg, var(--bk-nav-group-bg, transparent)); box-shadow: var(--_bk-nav-card-shadow, var(--bk-nav-group-shadow, none));
      border-radius: var(--bk-nav-item-radius, var(--bk-row-radius));
    }
    :host(:state(nested)[collapsible]) .tree { --_bk-nav-card-pad: 0px; --_bk-nav-card-inset: 0px; --_bk-nav-card-gap: 0px; --_bk-nav-card-bg: transparent; --_bk-nav-card-shadow: none; }

    /* Rail, section group: a divider instead of the heading, items always visible */
    .divider { display: none; height: var(--bk-border-width); margin: var(--bk-space-2) var(--bk-space-1); background: var(--bk-nav-group-guide, var(--bk-line)); }
    :host(:state(collapsed)) { margin-block-start: 0; }
    :host(:state(collapsed):not([icon])) .divider { display: block; }
    :host(:state(collapsed):first-child) .divider { display: none; }
    :host(:state(collapsed):not([icon])) .heading { display: none; }

    /* Rail, icon group: one square button and a flyout */
    .rail-button {
      position: relative; display: grid; place-items: center; width: var(--_bk-nav-item-h); height: var(--_bk-nav-item-h); padding: 0; margin: 0;
      border: 0; border-radius: var(--bk-nav-item-radius, var(--bk-row-radius)); background: none; font: inherit;
      color: var(--bk-nav-item-fg, var(--bk-text-muted));
    }
    .rail-button[aria-expanded="true"] { background: var(--bk-nav-item-hover-bg, var(--bk-hover)); }
    .rail-button.current { background: var(--bk-nav-item-current-bg, var(--bk-surface-3)); }
    .rail-button.current .icon { color: var(--bk-nav-item-current-icon-color, var(--bk-accent-text)); }
    /* The rail flyout and the horizontal dropdown: the shared popup surface with the --bk-nav-flyout-* tokens. */
    .flyout {
      --_bk-popup-bg: var(--bk-nav-flyout-bg);
      --_bk-popup-fg: initial;
      --_bk-popup-border: var(--bk-nav-flyout-border);
      --_bk-popup-radius: var(--bk-nav-flyout-radius, var(--_bk-popup-row-radius));
      --_bk-popup-shadow: var(--bk-nav-flyout-shadow);
      --_bk-popup-padding: var(--bk-nav-flyout-padding);
      --_bk-popup-offset: var(--bk-nav-flyout-offset, var(--bk-space-2));
      --_bk-popup-max-width: var(--bk-width-sidebar);
      --_bk-popup-max-height: initial;
      min-width: var(--bk-nav-flyout-width, var(--bk-popup-min-width));
    }
    .panel { padding: var(--bk-nav-panel-padding, var(--bk-space-4)); }
    .panel[hidden], .items[hidden] { display: none; }
    .flyout.has-panel { --_bk-popup-max-width: var(--bk-nav-panel-width, var(--bk-width-narrow)); min-width: min(var(--bk-nav-panel-width, var(--bk-width-narrow)), 100vw); }
    :host(:state(horizontal)) .flyout { --_bk-popup-offset: var(--bk-nav-flyout-offset, var(--bk-space-1-5)); }
    /* Horizontal: a tab-row button opening a dropdown */
    /* The button of a group in a horizontal nav: the height and padding of a horizontal item. */
    :host(:state(horizontal)) { margin: 0; display: flex; --_bk-nav-item-h: var(--bk-nav-horizontal-item-height, var(--bk-control-md)); --_bk-nav-group-h-pad: var(--bk-nav-horizontal-item-padding, var(--bk-space-3)); }
    :host(:state(horizontal)) .popup { display: flex; }
    .drop-button {
      position: relative; display: inline-flex; align-items: center; gap: var(--bk-space-1); height: var(--_bk-nav-item-h); margin: 0;
      padding: 0 var(--_bk-nav-group-h-pad, var(--bk-nav-item-padding, var(--bk-row-pad-inline))); border: 0; background: none; white-space: nowrap;
      border-radius: var(--_bk-nav-mark-radius, var(--bk-nav-item-radius, var(--bk-row-radius))); font: inherit;
      font-size: var(--bk-nav-item-font-size, var(--bk-text-sm)); font-weight: var(--bk-nav-item-font-weight, var(--bk-weight-medium));
      color: var(--bk-nav-item-fg, var(--bk-text-muted));
    }
    .drop-button[aria-expanded="true"] { background: var(--bk-nav-item-hover-bg, var(--bk-hover)); color: var(--bk-nav-item-hover-fg, var(--bk-text)); }
    /* The variant of the nav sets the mark of a group that holds the current page, as on an item. */
    .drop-button.current:not([aria-expanded="true"]) { background: var(--_bk-nav-mark-bg, none); }
    .drop-button.current {
      color: var(--_bk-nav-mark-fg, var(--bk-nav-item-current-fg, var(--bk-text)));
      --_bk-interactive-hover: var(--_bk-nav-mark-bg, var(--bk-nav-item-hover-bg, var(--bk-hover)));
      --_bk-interactive-pressed: var(--_bk-nav-mark-bg, var(--bk-nav-item-pressed-bg, var(--bk-pressed)));
    }
    .drop-button.current::after {
      display: var(--_bk-nav-mark-bar, block);
      content: ""; position: absolute; left: var(--_bk-nav-group-h-pad, var(--bk-nav-item-padding, var(--bk-row-pad-inline))); right: var(--_bk-nav-group-h-pad, var(--bk-nav-item-padding, var(--bk-row-pad-inline)));
      bottom: calc(-1 * var(--bk-nav-horizontal-indicator-offset, var(--_bk-nav-indicator-offset, var(--bk-space-3))));
      height: var(--bk-nav-horizontal-indicator-width, var(--bk-indicator-width)); border-radius: var(--bk-radius-full);
      background: var(--bk-nav-horizontal-indicator, var(--bk-accent-solid));
    }
    .popup .drop-button .chevron, .popup .drop-toggle .chevron { rotate: 0deg; }
    .popup .drop-button[aria-expanded="true"] .chevron, .popup .drop-toggle[aria-expanded="true"] .chevron { rotate: 180deg; }
    /* A group with href: the name is a link, the chevron a separate button. The row takes hover, the expanded
       state and the current mark as a whole; each part shows its own focus ring. The chevron button is a
       target of --bk-target-min, and the end padding of the row keeps its ink where the chevron of a plain group ends. */
    .drop-row {
      position: relative; display: inline-flex; align-items: stretch; height: var(--_bk-nav-item-h); white-space: nowrap;
      padding-inline-end: max(0px, calc(var(--_bk-nav-group-h-pad, var(--bk-nav-item-padding, var(--bk-row-pad-inline))) - (var(--bk-target-min) - var(--bk-icon-sm)) / 2));
      border-radius: var(--_bk-nav-mark-radius, var(--bk-nav-item-radius, var(--bk-row-radius)));
      font-size: var(--bk-nav-item-font-size, var(--bk-text-sm)); font-weight: var(--bk-nav-item-font-weight, var(--bk-weight-medium));
      color: var(--bk-nav-item-fg, var(--bk-text-muted));
      --_bk-nav-group-row-hover: var(--bk-nav-item-hover-bg, var(--bk-hover));
    }
    .drop-row > .interactive { --_bk-interactive-hover: transparent; --_bk-interactive-pressed: transparent; }
    .drop-link {
      display: inline-flex; align-items: center; gap: var(--bk-space-1); margin: 0; color: inherit; text-decoration: none; cursor: pointer;
      padding-inline: var(--_bk-nav-group-h-pad, var(--bk-nav-item-padding, var(--bk-row-pad-inline))) var(--bk-space-1);
      border-radius: inherit;
    }
    .drop-toggle {
      display: grid; place-items: center; min-inline-size: var(--bk-target-min); padding: 0; margin: 0; border: 0; background: none;
      font: inherit; color: inherit; border-radius: inherit; cursor: pointer;
    }
    .drop-toggle .chevron { --bk-icon-size: var(--bk-icon-sm); }
    @media (hover: hover) {
      .drop-row:hover { background: var(--_bk-nav-group-row-hover); }
      .drop-row:not(.current):hover { color: var(--bk-nav-item-hover-fg, var(--bk-text)); }
    }
    .drop-row.expanded { background: var(--bk-nav-item-hover-bg, var(--bk-hover)); color: var(--bk-nav-item-hover-fg, var(--bk-text)); }
    .drop-row.current:not(.expanded) { background: var(--_bk-nav-mark-bg, none); }
    .drop-row.current {
      color: var(--_bk-nav-mark-fg, var(--bk-nav-item-current-fg, var(--bk-text)));
      --_bk-nav-group-row-hover: var(--_bk-nav-mark-bg, var(--bk-nav-item-hover-bg, var(--bk-hover)));
    }
    .drop-row.current::after {
      display: var(--_bk-nav-mark-bar, block);
      content: ""; position: absolute; inset-inline: var(--_bk-nav-group-h-pad, var(--bk-nav-item-padding, var(--bk-row-pad-inline)));
      bottom: calc(-1 * var(--bk-nav-horizontal-indicator-offset, var(--_bk-nav-indicator-offset, var(--bk-space-3))));
      height: var(--bk-nav-horizontal-indicator-width, var(--bk-indicator-width)); border-radius: var(--bk-radius-full);
      background: var(--bk-nav-horizontal-indicator, var(--bk-accent-solid));
    }
    .flyout .items { --_bk-nav-indent: 0px; --_bk-nav-card-shadow: none; }
    .flyout-title {
      display: flex; align-items: center; min-height: var(--bk-control-sm); padding: 0 var(--bk-nav-item-padding, var(--bk-row-pad-inline));
      font-size: var(--bk-nav-group-label-font-size, var(--bk-group-label-size, var(--bk-text-xs))); font-weight: var(--bk-weight-semibold);
      color: var(--bk-nav-group-label-color, var(--bk-group-label-color, var(--bk-text-muted)));
    }
    @media (forced-colors: active) {
      .divider, :host([icon]) .tree::before { background: CanvasText; }
      .rail-button.current, :host([current]) .head { outline: 2px solid Highlight; outline-offset: -2px; }
      .count { border: var(--bk-border-width) solid CanvasText; }
      .dot { background: Highlight; }
    }
  `];get rail(){return this.collapsed&&!!this.icon&&!this.horizontal}get popup(){return this.rail||this.horizontal}get hasCount(){return this.count!==void 0&&this.count!==null&&this.count!==""}get labelText(){return this.label||(T(this)?.querySelector('[slot="label"]')?.textContent??"").replace(/\s+/g," ").trim()}willUpdate(e){super.willUpdate(e);for(let t of["collapsed","horizontal","nested"])this[t]?this.internals.states.add(t):this.internals.states.delete(t);(e.has("collapsed")||e.has("icon")||e.has("horizontal"))&&!this.popup&&(this.flyout=!1),this.hasCurrent=this.current||!!T(this)?.querySelector("bk-nav-item[current], bk-nav-group[current]"),this.hasEnd=this.hasCount||!!T(this)?.querySelector(':scope > [slot="end"]'),this.hasActions=!!T(this)?.querySelector(':scope > [slot="actions"]'),this.hasPanel=!!T(this)?.querySelector(':scope > [slot="panel"]'),this.hasItems=!this.hasPanel||!!T(this)?.querySelector(":scope > :not([slot])")}updated(e){if(super.updated(e),e.has("collapsed")||e.has("icon")||e.has("horizontal"))for(let i of this.querySelectorAll("bk-nav-item, bk-nav-group"))Object.assign(i,ia(i));let t=this.renderRoot.querySelector(".flyout"),a=this.renderRoot.querySelector(".popup-button");t&&a&&this.flyout&&!t.matches(":popover-open")?(t.showPopover(),this.horizontal&&(Ct&&Ct!==this&&Ct.closeDropdown(),Ct=this),this.stopAnchor?.(),this.stopAnchor=Ee(t,this.renderRoot.querySelector(".popup-anchor")??a,{placement:this.horizontal?"bottom-start":"end-start",offset:Qe(t)}),document.addEventListener("pointerdown",this.onDocPointerDown,!0)):this.flyout||(Ct===this&&(Ct=void 0),this.hoverOpened=!1,t?.matches(":popover-open")&&t.hidePopover(),this.stopAnchor?.(),this.stopAnchor=void 0,document.removeEventListener("pointerdown",this.onDocPointerDown,!0))}closeDropdown(){clearTimeout(this.timer),this.flyout=!1}onToggle(){this.open=!this.open,this.stored.set(this.open),Y(this,this.open)}later(e,t){clearTimeout(this.timer),this.timer=setTimeout(()=>{e&&!this.flyout&&(this.hoverOpened=!0),this.flyout=e},t)}onDocPointerDown=e=>{e.composedPath().includes(this)||(this.flyout=!1)};get hovers(){return this.rail||this.horizontal}onEnter=e=>{e.pointerType==="touch"||!this.hovers||(this.flyout?clearTimeout(this.timer):this.held||this.later(!0,this.horizontal&&Ct?0:pm))};onLeave=e=>{if(!(e.pointerType==="touch"||!this.hovers)){if(this.held=!1,this.keyboard&&this.matches(":focus-within")){clearTimeout(this.timer);return}this.later(!1,um)}};onFocusIn=e=>{let t=e.composedPath()[0];this.keyboard=t.matches?.(":focus-visible")??!1,this.keyboard&&!this.held&&this.rail&&(clearTimeout(this.timer),this.flyout=!0)};onFocusOut=e=>{let t=e.relatedTarget;if(t&&(this.contains(t)||this.renderRoot.contains(t)))return;this.keyboard=!1,this.held=!1;let a=this.renderRoot.querySelector(".flyout");(this.horizontal||!a?.matches(":hover"))&&(clearTimeout(this.timer),this.flyout=!1)};onRailClick=e=>{e.composedPath().some(t=>t instanceof HTMLAnchorElement&&t.hasAttribute("href"))&&(clearTimeout(this.timer),this.flyout=!1,this.held=!0)};onButtonClick=e=>{clearTimeout(this.timer),this.held=!1;let t=this.hoverOpened&&this.flyout&&e.detail>0;this.hoverOpened=!1,t||(this.flyout=!this.flyout)};firstFocusable(){let e='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',t=a=>{if(a instanceof HTMLElement&&a.matches(e)&&!a.closest("[hidden]"))return a;let i=a.shadowRoot;if(i)for(let o of i.children){let s=t(o);if(s)return s}for(let o of a.children){let s=t(o);if(s)return s}};for(let a of["","panel"]){let i=this.renderRoot.querySelector(a?`slot[name="${a}"]`:"slot:not([name])");if(!i?.closest("[hidden]"))for(let o of i?.assignedElements()??[]){let s=t(o);if(s)return s}}}onKeydown=async e=>{if(e.key==="ArrowDown"&&this.horizontal&&e.composedPath()[0].classList?.contains("popup-button")){e.preventDefault(),clearTimeout(this.timer),this.held=!1,this.hoverOpened=!1,this.flyout=!0,await this.updateComplete,this.firstFocusable()?.focus();return}e.key!=="Escape"||!this.flyout||e.defaultPrevented||(e.preventDefault(),clearTimeout(this.timer),this.flyout=!1,this.held=!0,this.renderRoot.querySelector(".popup-button")?.focus())};renderPopup(){let e=`${this.key}-title`,t=`${this.key}-button`,a=`${this.key}-flyout`,i=this.horizontal&&this.href!==void 0,o=n`${this.icon?n`<bk-icon class="icon" name=${this.icon}></bk-icon>`:c}<span class="text">${this.labelText}</span>`,s=n`<bk-icon class="chevron" name="chevron-down"></bk-icon>`,l=i?n`<div class="popup-anchor drop-row ${this.hasCurrent?"current":""} ${this.flyout?"expanded":""}">
          <a class="drop-link interactive" id=${t} part="heading" href=${this.links.href(this.href)} @click=${this.links.click}
            target=${k(this.target)} rel=${k(this.relValue)} aria-current=${k(this.current?"page":void 0)}>${o}</a><button
            class="popup-button drop-toggle interactive" part="toggle" type="button" aria-expanded=${String(this.flyout)} aria-controls=${a}
            aria-label=${this.toggleLabel||this.i18n.t("navGroupToggle",{label:this.labelText})} @click=${this.onButtonClick}>${s}</button>
        </div>`:this.horizontal?n`<button class="popup-anchor popup-button drop-button interactive ${this.hasCurrent?"current":""}" id=${t} part="heading" type="button"
          aria-expanded=${String(this.flyout)} aria-controls=${a} @click=${this.onButtonClick}>${o}${s}</button>`:n`<button class="popup-button rail-button interactive ${this.hasCurrent?"current":""}" part="heading" type="button"
          aria-label=${this.hasCount?`${this.labelText} ${this.count}`:this.labelText}
          aria-expanded=${String(this.flyout)} @click=${this.onButtonClick}><bk-icon class="icon" name=${this.icon}></bk-icon>${this.hasCount?n`<span class="dot" aria-hidden="true"></span>`:c}</button>`;return n`<div class="popup" @pointerenter=${this.onEnter} @pointerleave=${this.onLeave} @focusin=${this.onFocusIn}
        @focusout=${this.onFocusOut} @click=${this.onRailClick} @keydown=${this.onKeydown}>
      ${l}
      <div class="flyout ${this.hasPanel?"has-panel":""}" id=${a} part="flyout" popover="manual" role="group" aria-labelledby=${this.horizontal?t:e}>
        ${this.horizontal?c:n`<div class="flyout-title" id=${e}>${this.href!==void 0?n`<a href=${this.links.href(this.href)} @click=${this.links.click} target=${k(this.target)} rel=${k(this.relValue)} aria-current=${k(this.current?"page":void 0)}><slot name="label">${this.label}</slot></a>`:n`<slot name="label">${this.label}</slot>`}</div>`}
        <div class="items" part="items" role="list" ?hidden=${!this.hasItems}><slot></slot></div>
        <div class="panel" part="panel" ?hidden=${!this.hasPanel}><slot name="panel"></slot></div>
      </div>
    </div>`}get relValue(){return this.rel??(this.target==="_blank"?"noopener noreferrer":void 0)}render(){if(this.popup)return this.renderPopup();let e=`${this.key}-label`,t=this.href!==void 0,a=n`<span class="end" ?hidden=${!this.hasEnd}><slot name="end" @slotchange=${this.onSlot}>${this.hasCount?n`<span class="count" part="count">${this.count}</span>`:c}</slot></span>`,i=this.collapsible&&!t&&this.nested&&!this.icon,o=n`<bk-icon class="chevron ${i?"icon":""}" name="chevron-down"></bk-icon>`,s=n`${this.icon?n`<bk-icon class="icon" name=${this.icon}></bk-icon>`:i?o:c}
      <span class="text" id=${e}><slot name="label">${this.label}</slot></span>${a}
      ${this.collapsible&&!t&&!i?o:c}`,l=this.editing?n`<div class="heading editing" part="heading">${s}</div>`:t?n`<a class="heading interactive" part="heading" href=${this.links.href(this.href)} @click=${this.links.click} target=${k(this.target)} rel=${k(this.relValue)}
          aria-current=${k(this.current?"page":void 0)}>${s}</a>`:this.collapsible?n`<button class="heading interactive" part="heading" type="button" aria-expanded=${String(this.open)} @click=${this.onToggle}>${s}</button>`:n`<div class="heading" part="heading">${s}</div>`,d=t&&this.collapsible?n`<button class="toggle interactive ${this.icon?"":"lead"}" part="toggle" type="button" aria-expanded=${String(this.open)}
          aria-label=${this.toggleLabel||this.i18n.t("navGroupToggle",{label:this.labelText})} @click=${this.onToggle}><bk-icon class="chevron" name="chevron-down"></bk-icon></button>`:c,h=t||this.hasActions,p=d!==c&&!this.icon;return n`<div class="divider" role="presentation"></div>
      <div class="head ${h?"row":""} ${this.hasActions?"swap":""} ${p?"lead":""}">${p?d:c}${l}<span class="actions" ?hidden=${!this.hasActions||this.collapsed}><slot name="actions" @slotchange=${this.onSlot}></slot></span>${p?c:d}</div>
      <div class="items tree" part="items" role="list" aria-labelledby=${e} ?hidden=${this.collapsible&&!this.open&&!this.collapsed}><slot></slot><slot name="panel"></slot></div>`}onSlot=()=>this.requestUpdate()};g("bk-nav-group",Es);var qs=class extends w{static properties={horizontal:{type:Boolean}};internals=this.attachInternals();constructor(){super(),this.internals.role="none",this.internals.ariaHidden="true",this.horizontal=!1}connectedCallback(){super.connectedCallback();let e=this.closest("bk-nav");this.horizontal=!!e?.horizontal}willUpdate(e){super.willUpdate(e),this.horizontal?this.internals.states.add("horizontal"):this.internals.states.delete("horizontal")}static styles=[x,m`
    :host {
      display: block; flex: none; align-self: stretch; block-size: var(--bk-border-width);
      margin-block: calc(var(--bk-nav-divider-spacing, var(--bk-space-2)) - var(--bk-nav-gap, var(--bk-row-spacing)));
      margin-inline: var(--bk-nav-divider-inset, var(--bk-space-1));
      background: var(--bk-nav-divider-color, var(--bk-nav-group-guide, var(--bk-line)));
    }
    :host(:state(horizontal)) {
      inline-size: var(--bk-border-width); block-size: var(--bk-nav-divider-length, var(--bk-icon-md)); align-self: center;
      margin-block: 0;
      margin-inline: calc(var(--bk-nav-divider-spacing, var(--bk-space-2)) - var(--bk-nav-horizontal-gap, var(--bk-space-1)));
    }
    @media (forced-colors: active) { :host { background: CanvasText; } }
  `]};g("bk-nav-divider",qs);S("de","components/bk-nav",{mainNavigation:"Hauptnavigation"});var Rs=class extends w{static properties={label:{},orientation:{reflect:!0,useDefault:!0},variant:{reflect:!0,useDefault:!0},collapsed:{type:Boolean},drawer:{type:Boolean,attribute:!1}};get horizontal(){return this.orientation==="horizontal"&&!this.drawer}get rail(){return this.collapsed&&!this.horizontal&&!this.drawer}i18n=new C(this);internals=this.attachInternals();checkTimer;iconTimer;iconsWarned=!1;sizes=W(()=>this.measure());scrolls=!1;get landmarkName(){return this.label||this.i18n.t("mainNavigation")}constructor(){super(),this.label="",this.collapsed=!1,this.orientation="vertical",this.variant="underline",this.drawer=!1}static styles=[x,di,m`
    :host {
      display: block;
      --_bk-scroll-edges-size: var(--bk-nav-scroll-fade-size, var(--bk-space-8));
    }
    nav { position: relative; }
    .list { display: flex; flex-direction: column; gap: var(--bk-nav-gap, var(--bk-row-spacing)); margin: 0; padding: 0; }
    /* A menu among the items (an appearance menu) is one row: its bk-nav-item trigger fills the row like the items. */
    ::slotted(bk-menu) { display: block; --_bk-popover-anchor-display: grid; }
    /* A fixed box (from bk-shell-app): the nav centres the items in it from the first frame, so they stay put while the rail animates. */
    :host(:state(collapsed):not([orientation="horizontal"]):not(:state(drawer))) .list { align-items: center; inline-size: var(--bk-nav-rail-size, 100%); }
    :host([orientation="horizontal"]:not(:state(drawer))) .list {
      flex-direction: row; align-items: center; gap: var(--bk-nav-horizontal-gap, var(--bk-space-2));
    }
    /* A row wider than its container scrolls sideways. The padding below keeps the underline of the current item in the
       scroll box; the negative margin keeps the height of the row. */
    :host(:state(scrolls)) .list {
      --_bk-nav-room: calc(var(--bk-nav-horizontal-indicator-offset, var(--_bk-nav-indicator-offset, var(--bk-space-3))) + var(--bk-nav-horizontal-indicator-width, var(--bk-indicator-width)));
      overflow-x: auto; overflow-y: hidden; scrollbar-width: none; overscroll-behavior-inline: contain;
      padding-block-end: var(--_bk-nav-room); margin-block-end: calc(-1 * var(--_bk-nav-room));
    }
    :host(:state(scrolls)) .list::-webkit-scrollbar { display: none; }
    /* A row that does not scroll has no fade: the mask would clip the focus ring of an item at the edge. */
    :host(:not(:state(scrolls))) .list { mask-image: none; }
    /* The variants hand the mark of the current item to the items and groups of the row (they read it only when horizontal). */
    :host([variant="pills"]), :host([variant="solid"]), :host([variant="text"]) { --_bk-nav-mark-bar: none; }
    :host([variant="pills"]) {
      --_bk-nav-mark-bg: var(--bk-nav-pill-bg, var(--bk-accent-soft)); --_bk-nav-mark-fg: var(--bk-nav-pill-fg, var(--bk-accent-text));
      --_bk-nav-mark-radius: var(--bk-nav-pill-radius, var(--bk-radius-full));
    }
    :host([variant="solid"]) {
      --_bk-nav-mark-bg: var(--bk-nav-solid-bg, var(--bk-accent-solid)); --_bk-nav-mark-fg: var(--bk-nav-solid-fg, var(--bk-on-accent));
    }
    :host([variant="text"]) { --_bk-nav-mark-fg: var(--bk-nav-text-fg, var(--bk-accent-text)); }
  `];willUpdate(e){super.willUpdate(e);for(let t of["collapsed","drawer"])this[t]?this.internals.states.add(t):this.internals.states.delete(t)}firstUpdated(){let e=this.renderRoot.querySelector(".list");e&&this.sizes.observe(e)}connectedCallback(){super.connectedCallback();let e=this.renderRoot?.querySelector(".list");e&&this.sizes.observe(e)}measure(){let e=this.renderRoot.querySelector(".list"),t=!!e&&this.horizontal&&e.scrollWidth>e.clientWidth+1;if(t===this.scrolls)return;this.scrolls=t,t?this.internals.states.add("scrolls"):this.internals.states.delete("scrolls");let a=t?this.querySelector(":scope > [current], :scope > bk-nav-group:has([current])"):null;a&&Le(a,this)}updated(e){super.updated(e),(e.has("orientation")||e.has("drawer"))&&this.measure(),(e.has("collapsed")||e.has("orientation")||e.has("drawer"))&&this.syncLook(),e.has("label")&&this.checkName(),e.has("collapsed")&&this.checkIcons()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.checkTimer),clearTimeout(this.iconTimer),this.sizes.disconnect()}checkIcons(){this.iconsWarned||(clearTimeout(this.iconTimer),this.iconTimer=setTimeout(()=>{if(!this.isConnected||this.iconsWarned||this.horizontal)return;let e=this.closest("bk-shell-app > [slot]")?.getAttribute("slot")??"";if(!this.collapsed&&!["sidebar-header","sidebar","sidebar-footer"].includes(e))return;let t=[...this.querySelectorAll("bk-nav-item")].filter(s=>!s.icon&&!s.querySelector(':scope > [slot="start"]')&&!s.parentElement?.closest("bk-nav-group[icon]"));if(!t.length)return;this.iconsWarned=!0;let[a,i,o]=t.length===1?["item has","it shows","its"]:["items have","they show","their"];console.warn(`<bk-nav>: ${t.length} ${a} no icon; in the rail ${i} the first letter of ${o} label. Give each item an icon.`,t)},100))}checkName(){clearTimeout(this.checkTimer),this.checkTimer=setTimeout(()=>{if(!this.isConnected)return;let e=this.landmarkName,t=[...document.querySelectorAll("bk-nav")].filter(a=>a.landmarkName===e);t.length<2||t[0]!==this||rc.has(e)||(rc.add(e),console.warn(`bk-nav: ${t.length} navigation landmarks are named "${e}". Give each <bk-nav> its own label.`,t))},100)}syncLook(){for(let e of this.querySelectorAll("bk-nav-item, bk-nav-group, bk-nav-divider"))e.localName==="bk-nav-divider"?Object.assign(e,{horizontal:this.horizontal}):Object.assign(e,ia(e))}onSlot=()=>{this.syncLook(),this.checkIcons(),this.measure()};render(){return n`<nav part="nav" class="bk-edges" aria-label=${this.label||this.i18n.t("mainNavigation")}>
      <div class="list bk-edges-viewport" part="list" role="list"><slot @slotchange=${this.onSlot}></slot></div>
      ${this.horizontal?ci("inline"):c}
    </nav>`}},rc=new Set;g("bk-nav",Rs);S("de","components/bk-page-footer",{footerLegal:"Rechtliches"});var Ls=class extends w{static properties={width:{reflect:!0,useDefault:!0},layer:{reflect:!0},legalLabel:{attribute:"legal-label"}};i18n=new C(this);slots=new A(this);constructor(){super(),this.width="default",this.legalLabel=""}static styles=[x,m`
    :host {
      display: block; --_bk-page-footer-w: var(--bk-page-section-width-default, var(--bk-width-page));
      background: var(--bk-page-footer-bg, var(--_bk-page-footer-bg, transparent));
      border-block-start: var(--bk-page-footer-border, var(--bk-page-section-border, none));
      color: var(--bk-page-footer-fg, var(--bk-text-muted));
      font-size: var(--bk-page-footer-font-size, var(--bk-type-small)); line-height: var(--bk-line-height-body);
      /* The ground around the footer: a footer without a background keeps it. */
      --_bk-page-footer-ground: var(--bk-ground);
    }
    :host([width="narrow"]) { --_bk-page-footer-w: var(--bk-page-section-width-narrow, var(--bk-width-narrow)); }
    :host([width="wide"]) { --_bk-page-footer-w: var(--bk-page-section-width-wide, var(--bk-width-wide)); }
    :host([width="full"]) { --_bk-page-footer-w: none; }
    :host([layer="base"]) { --_bk-page-footer-bg: var(--bk-layer-base-bg); }
    :host([layer="sunken"]) { --_bk-page-footer-bg: var(--bk-layer-sunken-band-bg); }
    :host([layer="raised"]) { --_bk-page-footer-bg: var(--bk-layer-raised-bg); }
    .band { --bk-ground: var(--bk-page-footer-bg, var(--_bk-page-footer-bg, var(--_bk-page-footer-ground))); --bk-ground-tint: transparent; }
    /* The width of a bk-page-section: the padding comes on top of the width, so the content lines up with the sections. */
    .inner {
      --_bk-page-footer-pi: var(--bk-page-section-padding-inline, var(--bk-space-6));
      max-width: calc(var(--_bk-page-footer-w) + 2 * var(--_bk-page-footer-pi)); margin-inline: auto; padding-inline: var(--_bk-page-footer-pi);
      container: bk-page-footer / inline-size;
    }
    .top {
      display: grid; align-items: start;
      grid-template-columns: minmax(0, var(--bk-page-footer-brand-width, 2fr)) minmax(0, 3fr);
      gap: var(--bk-page-footer-gap, var(--bk-space-12));
      padding-block: var(--bk-page-footer-padding-block, var(--bk-space-12));
    }
    .top.single { grid-template-columns: minmax(0, 1fr); }
    .brand { display: flex; flex-direction: column; gap: var(--bk-page-footer-brand-gap, var(--bk-space-flow)); min-inline-size: 0; }
    .brand ::slotted(bk-brand) { align-self: flex-start; }
    .columns {
      display: grid; align-items: start;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--bk-page-footer-column-min, 8rem)), 1fr));
      column-gap: var(--bk-page-footer-columns-gap, var(--bk-space-components));
      row-gap: var(--bk-page-footer-columns-row-gap, var(--bk-space-8));
    }
    .legal {
      display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center;
      column-gap: var(--bk-page-footer-legal-gap, var(--bk-space-components));
      padding-block: var(--bk-page-footer-legal-padding-block, var(--bk-space-6));
      border-block-start: var(--bk-border-width) solid var(--bk-page-footer-line, var(--bk-app-footer-border, var(--bk-line)));
    }
    /* Without the row above it, the legal row is the whole footer: no hairline of its own. */
    .legal.alone { border-block-start: none; }
    .notes, .legal-end nav {
      display: flex; flex-wrap: wrap; align-items: center;
      column-gap: var(--bk-page-footer-legal-links-gap, var(--bk-space-4)); row-gap: var(--bk-space-1);
    }
    .legal-end { grid-column: 3; }
    @container bk-page-footer (max-width: 40rem) {
      .top { grid-template-columns: minmax(0, 1fr); gap: var(--bk-page-footer-gap, var(--bk-space-8)); }
      .legal { grid-template-columns: minmax(0, 1fr); row-gap: var(--bk-page-footer-legal-gap, var(--bk-space-2)); }
      .legal-end { grid-column: auto; }
    }
    @media (forced-colors: active) { :host, .legal { border-color: CanvasText; } }
  `];render(){let e=this.slots,t=e.has("brand"),a=e.has(""),i=t||a,o=e.has("legal")||e.has("notes")||e.has("legal-end");return n`<div class="band"><div class="inner" part="inner">
      <div class="top ${t&&a?"":"single"}" part="top" ?hidden=${!i}>
        <div class="brand" part="brand" ?hidden=${!t}><slot name="brand"></slot></div>
        <div class="columns" part="columns" ?hidden=${!a}><slot></slot></div>
      </div>
      <div class="legal ${i?"":"alone"}" part="legal" ?hidden=${!o}>
        <div class="copyright" ?hidden=${!e.has("legal")}><slot name="legal"></slot></div>
        <div class="notes" part="notes" ?hidden=${!e.has("notes")}><slot name="notes"></slot></div>
        <div class="legal-end" ?hidden=${!e.has("legal-end")}>
          <nav part="legal-end" aria-label=${this.legalLabel||this.i18n.t("footerLegal")}><slot name="legal-end"></slot></nav>
        </div>
      </div>
    </div></div>`}};g("bk-page-footer",Ls);var Ds=class extends w{static properties={heading:{},description:{},eyebrow:{},level:{type:Number,reflect:!0,useDefault:!0},divider:{type:Boolean,reflect:!0},snap:{type:Boolean,reflect:!0},collapsed:{type:Boolean,reflect:!0}};slots=new A(this);watcher;constructor(){super(),this.heading="",this.description="",this.eyebrow="",this.level=1,this.divider=!1,this.snap=!1,this.collapsed=!1}get headingText(){return Yt(this)}watch(){if(this.watcher?.disconnect(),this.watcher=void 0,!this.snap||typeof IntersectionObserver>"u"){this.collapsed&&(this.collapsed=!1);return}this.watcher=new IntersectionObserver(([e])=>{let t=!e.isIntersecting&&e.boundingClientRect.bottom<=(e.rootBounds?.top??0)+1;t!==this.collapsed&&(this.collapsed=t,Y(this,!t))}),this.watcher.observe(this)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.watch()}disconnectedCallback(){super.disconnectedCallback(),this.watcher?.disconnect(),this.watcher=void 0}updated(e){super.updated(e),e.has("snap")&&(this.snap||e.get("snap")!==void 0)?this.watch():!this.watcher&&this.snap&&this.watch()}static styles=[x,m`
    /* Level 1 is the start of a page: the tokens with the suffix -page set it alone. Levels 2 to 6 read the plain tokens. */
    :host {
      display: block; container-type: inline-size;
      --_bk-page-header-size: var(--bk-page-header-heading-size-page, var(--bk-page-header-heading-size, var(--bk-type-page)));
      --_bk-page-header-weight: var(--bk-page-header-heading-weight-page, var(--bk-page-header-heading-weight, var(--bk-weight-heading, var(--bk-weight-semibold))));
      --_bk-page-header-desc-size: var(--bk-page-header-description-size-page, var(--bk-page-header-description-size, var(--bk-type-body)));
      --_bk-page-header-title-gap: var(--bk-page-header-title-gap-page, var(--bk-page-header-title-gap, var(--bk-space-1)));
      --_bk-page-header-pad: var(--bk-page-header-padding-page, var(--bk-page-header-padding, 0));
    }
    .wrap {
      display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--bk-page-header-gap, var(--bk-space-2)); padding: var(--_bk-page-header-pad);
      border-bottom: var(--bk-page-header-border, none);
    }
    :host([divider]) .wrap { border-bottom: var(--bk-page-header-border, var(--bk-border-width) solid var(--bk-line)); padding-bottom: var(--bk-page-header-divider-gap, var(--bk-space-5)); }
    /* The breadcrumbs region is a row: a control before the trail (a toggle of the navigation) keeps its width, the trail takes the rest. */
    .crumbs { display: flex; align-items: center; gap: var(--bk-space-cluster); min-width: 0; font-size: var(--bk-text-sm); color: var(--bk-text-muted); }
    .crumbs ::slotted(*) { flex: none; }
    .crumbs ::slotted(:is(bk-breadcrumbs, nav)) { flex: 1 1 auto; min-width: 0; }
    .main { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: var(--bk-space-3) var(--bk-space-6); }
    /* A heading alone: the actions sit on its middle, not on its top edge. */
    .main:has(> .lead:not(.stacked)) { align-items: center; }
    /* The start visual stands in the row of the heading and sits on its middle; eyebrow, description and meta
       line up with the heading in the column beside it. */
    .lead {
      display: grid; grid-template-columns: minmax(0, 1fr); align-items: start; min-width: 0; flex: 1 1 320px;
      column-gap: var(--bk-page-header-start-gap, var(--bk-space-3)); row-gap: var(--_bk-page-header-title-gap);
    }
    .lead.with-start { grid-template-columns: auto minmax(0, 1fr); }
    .lead.with-start .titles > * { grid-column: 2; }
    .lead.with-start .titles > .row { align-self: center; }
    .start { display: inline-flex; grid-column: 1; grid-row: 1; align-self: center; }
    .lead.eyebrowed .start { grid-row: 2; }
    /* A description keeps lines of a readable length: when the actions leave it less than about 40 characters
       (or less than a shorter description needs on one line), they move below the titles. */
    .lead.described {
      flex-basis: min(100%, var(--bk-page-header-min-measure, 40ch));
      flex-basis: calc-size(max-content, min(size, 100%, var(--bk-page-header-min-measure, 40ch)));
    }
    .titles { display: contents; }
    .eyebrow { font-family: var(--bk-font-label, inherit); font-size: var(--bk-page-header-eyebrow-size, var(--bk-type-eyebrow)); font-weight: var(--bk-weight-semibold); letter-spacing: var(--bk-tracking-label); text-transform: uppercase; color: var(--bk-page-header-eyebrow-color, var(--bk-text-muted)); }
    .row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--bk-space-2) var(--bk-space-3); min-width: 0; }
    :host([level="2"]), :host([level="3"]), :host([level="4"]), :host([level="5"]), :host([level="6"]) {
      --_bk-page-header-size: var(--bk-page-header-heading-size, var(--bk-type-h3));
      --_bk-page-header-weight: var(--bk-page-header-heading-weight, var(--bk-weight-heading, var(--bk-weight-semibold)));
      --_bk-page-header-desc-size: var(--bk-page-header-description-size, var(--bk-type-body));
      --_bk-page-header-title-gap: var(--bk-page-header-title-gap, var(--bk-space-1));
      --_bk-page-header-pad: var(--bk-page-header-padding, 0);
    }
    .heading, ::slotted([slot="heading"]) {
      margin: 0; font-size: var(--_bk-page-header-size);
      font-weight: var(--_bk-page-header-weight); ${Te} line-height: var(--bk-line-height-heading);
      letter-spacing: var(--bk-tracking-heading); color: var(--bk-text-heading); overflow-wrap: anywhere;
    }
    .desc { margin: 0; max-width: var(--bk-page-header-measure, var(--bk-measure-subtitle)); color: var(--bk-page-header-description-color, var(--bk-text-muted)); font-size: var(--_bk-page-header-desc-size); line-height: var(--bk-line-height-body); }
    .meta { display: flex; flex-wrap: wrap; gap: var(--bk-space-2) var(--bk-space-4); font-size: var(--bk-text-sm); color: var(--bk-text-muted); }
    /* The actions are never wider than the header: a row that adapts (bk-overflow) gets the width to measure. */
    .actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--bk-space-cluster); min-width: 0; max-width: 100%; }
    @container (max-width: 520px) { .actions { width: 100%; } }
  `];render(){let e=this.slots;return n`<div class="wrap" part="base">
      <div class="crumbs" ?hidden=${!e.has("breadcrumbs")}><slot name="breadcrumbs"></slot></div>
      <div class="main">
        <div class="lead ${this.eyebrow||this.description||e.has("")||e.has("meta")?"stacked":""} ${this.description||e.has("")?"described":""} ${e.has("start")?"with-start":""} ${this.eyebrow?"eyebrowed":""}">
        <div class="start" ?hidden=${!e.has("start")}><slot name="start"></slot></div>
        <div class="titles">
          ${this.eyebrow?n`<div class="eyebrow">${this.eyebrow}</div>`:c}
          <div class="row">
            <slot name="heading">${this.heading?n`<div class="heading" part="heading" role="heading" aria-level=${this.level}>${this.heading}</div>`:c}</slot>
            <span class="row" ?hidden=${!e.has("badges")}><slot name="badges"></slot></span>
          </div>
          ${this.description?n`<p class="desc" part="description">${this.description}</p>`:c}
          <div class="desc" ?hidden=${!e.has("")}><slot></slot></div>
          <div class="meta" ?hidden=${!e.has("meta")}><slot name="meta"></slot></div>
        </div>
        </div>
        <div class="actions" part="actions" ?hidden=${!e.has("actions")}><slot name="actions"></slot></div>
      </div>
    </div>`}};g("bk-page-header",Ds);function ic(r){let e=t=>O(`--bk-${r}-${t}`);return m`
    :host { display: block; --_bk-bar-h: var(${e("height")}, var(--bk-space-1-5)); }
    :host([size="sm"]) { --_bk-bar-h: var(${e("height")}, var(--bk-space-1)); }
    :host([size="lg"]) { --_bk-bar-h: var(${e("height")}, var(--bk-space-2-5)); }
    .wrap { display: grid; gap: var(--bk-space-1); }
    .head {
      display: flex; justify-content: space-between; gap: var(--bk-space-2);
      font-size: var(--bk-type-small); color: var(${e("label-color")}, var(--bk-text));
    }
    .value { color: var(${e("value-color")}, var(--bk-text-muted)); font-variant-numeric: tabular-nums; }
    .track {
      position: relative; height: var(--_bk-bar-h); overflow: hidden;
      border-radius: var(${e("radius")}, var(--bk-radius-full)); background: var(${e("track")}, var(--bk-track));
    }
    .bar {
      position: absolute; inset: 0; border-radius: inherit; background: var(${e("fill")}, var(--_bk-bar-fill));
      transform-origin: left; transform: scaleX(var(--_bk-bar-p, 0));
      transition: transform var(--bk-duration) var(--bk-ease), background-color var(--bk-duration);
    }
    :host(:dir(rtl)) .bar { transform-origin: right; }
    /* A bar in parts: the track is a row of small tracks, each with its own fill. */
    .track.parts { display: flex; gap: var(${e("segment-gap")}, var(--bk-space-1)); overflow: visible; border-radius: 0; background: none; }
    .part {
      position: relative; flex: 1; min-inline-size: 0; block-size: 100%; overflow: hidden;
      border-radius: var(${e("radius")}, var(--bk-radius-full)); background: var(${e("track")}, var(--bk-track));
    }
    .neutral { --_bk-bar-fill: var(${e("neutral")}, var(--bk-text-muted)); }
    .accent { --_bk-bar-fill: var(${e("accent")}, var(--bk-accent-fill)); }
    .info { --_bk-bar-fill: var(${e("info")}, var(--bk-info-solid)); }
    .success { --_bk-bar-fill: var(${e("success")}, var(--bk-success-solid)); }
    .warning { --_bk-bar-fill: var(${e("warning")}, var(--bk-warning-solid)); }
    .danger { --_bk-bar-fill: var(${e("danger")}, var(--bk-danger-solid)); }
    .attention { --_bk-bar-fill: var(${e("attention")}, var(--bk-attention-solid)); }
    .extra { font-size: var(--bk-text-xs); color: var(--bk-text-muted); }
    @media (forced-colors: active) { .track:not(.parts), .part { border: var(--bk-border-width) solid CanvasText; } .bar { background: Highlight; } }
  `}function oc(r){return n`<div class="wrap">
    ${r.label||r.shown?n`<div class="head" part="label">
      <span id="label">${r.label}</span>${r.shown?n`<span class="value" aria-hidden="true">${r.shown}</span>`:c}
    </div>`:c}
    <div class="track ${r.tone} ${r.trackClass??""} ${r.parts?"parts":""}" part="track" role=${r.role}
      aria-labelledby=${r.label?"label":c} aria-label=${r.label?c:r.fallbackName}
      aria-valuemin=${r.min??c} aria-valuemax=${r.max??c} aria-valuenow=${r.now??c}
      aria-valuetext=${r.valueText??c}>
      ${r.parts?r.parts.map(e=>n`<div class="part" part="segment"><div class="bar" part="indicator" style=${G({"--_bk-bar-p":String(e)})}></div></div>`):n`<div class="bar" part="indicator"></div>`}
    </div>
    <div class="extra" ?hidden=${!r.hasExtra}><slot></slot></div>
  </div>`}var sc=new Map;function Ka(r,e){let t=sc.get(r);return t||sc.set(r,t=e()),t}function Ps(r,e){return Ka(`n|${r}|${JSON.stringify(e)}`,()=>{try{return new Intl.NumberFormat(r,e)}catch{return new Intl.NumberFormat("en",e)}})}function tt(r,e){return Ka(`d|${r}|${JSON.stringify(e)}`,()=>{try{return new Intl.DateTimeFormat(r,e)}catch{return new Intl.DateTimeFormat("en",e)}})}function nc(r,e,t=0){return Ps(r,{style:"percent",maximumFractionDigits:t}).format(Number.isFinite(e)?e:0)}var Ms=/^\d{4}-\d{2}-\d{2}$/;S("de","components/bk-progress",{progress:"Fortschritt",progressAmount:"{value} von {max}",progressEta:"Noch etwa {time}"});var Os=class extends w{static properties={value:{type:Number},max:{type:Number},label:{},showValue:{type:Boolean,attribute:"show-value"},hideLabel:{type:Boolean,attribute:"hide-label",reflect:!0},tone:{reflect:!0,useDefault:!0},size:{reflect:!0,useDefault:!0},variant:{reflect:!0,useDefault:!0},unit:{},eta:{type:Boolean},segments:{type:Number}};constructor(){super(),this.max=100,this.label="",this.showValue=!1,this.hideLabel=!1,this.tone="accent",this.size="md",this.variant="bar",this.eta=!1}static styles=[x,ic("progress"),m`
    .indeterminate .bar { width: 40%; transform: none; animation: slide 1.4s var(--bk-ease) infinite; }
    @keyframes slide { from { translate: -100% 0; } to { translate: 250% 0; } }
    @media (prefers-reduced-motion: reduce) { .indeterminate .bar { animation-duration: 3s; } }

    /* Ring: an SVG circle drawn with pathLength 100, so the fill is a dash of --_bk-bar-p * 100. */
    :host([variant="ring"]) { display: inline-block; --_bk-progress-ring: var(--bk-progress-ring-size, var(--bk-control-md)); }
    :host([variant="ring"][size="sm"]) { --_bk-progress-ring: var(--bk-progress-ring-size, var(--bk-control-sm)); }
    :host([variant="ring"][size="lg"]) { --_bk-progress-ring: var(--bk-progress-ring-size, var(--bk-control-lg)); }
    .ringrow { display: flex; align-items: center; gap: var(--bk-space-2); }
    .ring { position: relative; flex: none; display: grid; place-items: center; inline-size: var(--_bk-progress-ring); block-size: var(--_bk-progress-ring); }
    .ring svg { position: absolute; inset: 0; inline-size: 100%; block-size: 100%; transform: rotate(-90deg); overflow: visible; }
    /* The accent fill of the bar is a gradient. A stroke takes only a colour. */
    .ring.accent { --_bk-bar-fill: var(--bk-progress-accent, var(--bk-accent-solid)); }
    .ring circle { fill: none; stroke-width: var(--bk-progress-ring-width, 3); }
    .rtrack { stroke: var(--bk-progress-ring-track, var(--bk-progress-track, var(--bk-track))); }
    .rfill {
      stroke: var(--bk-progress-fill, var(--_bk-bar-fill)); stroke-linecap: round;
      stroke-dasharray: calc(var(--_bk-bar-p, 0) * 100) 100; transition: stroke-dasharray var(--bk-duration) var(--bk-ease);
    }
    .ring.indeterminate svg { animation: spin 1.2s linear infinite; }
    .ring.indeterminate .rfill { stroke-dasharray: 25 75; transition: none; }
    @keyframes spin { to { transform: rotate(270deg); } }
    @media (prefers-reduced-motion: reduce) { .ring.indeterminate svg { animation-duration: 4s; } }
    .rvalue { position: relative; font-size: var(--bk-progress-ring-value-size, clamp(0.5rem, calc(var(--_bk-progress-ring) * 0.24), var(--bk-text-xs))); color: var(--bk-progress-value-color, var(--bk-text-muted)); font-variant-numeric: tabular-nums; }
    .reta { color: var(--bk-progress-value-color, var(--bk-text-muted)); }
    .rlabel { display: grid; gap: var(--bk-space-0); min-width: 0; font-size: var(--bk-type-small); color: var(--bk-progress-label-color, var(--bk-text)); }
    @media (forced-colors: active) { .rtrack { stroke: GrayText; } .rfill { stroke: Highlight; } }
  `];i18n=new C(this);slots=new A(this);get pct(){if(!(this.value===void 0||this.value===null||Number.isNaN(this.value)))return Math.min(1,Math.max(0,this.value/(this.max||100)))}get parts(){let e=Math.floor(this.segments??0),t=this.pct;if(!(!(e>=2)||t===void 0))return Array.from({length:e},(a,i)=>Math.min(1,Math.max(0,t*e-i)))}start;willUpdate(e){if((e.has("value")||e.has("max"))&&ae(this,{"--_bk-bar-p":String(this.pct??0)}),e.has("value")){let t=this.pct;(t===void 0||this.start&&t<this.start.v)&&(this.start=void 0),t!==void 0&&!this.start&&(this.start={t:performance.now(),v:t})}}timeLeft(){let e=this.pct,t=this.start;if(!this.eta||e===void 0||!t||e>=1||e-t.v<.0099)return;let a=performance.now()-t.t;if(a<1e3)return;let i=a/(e-t.v)*(1-e)/1e3,[o,s,l]=i<60?[Math.max(1,Math.round(i)),"second",0]:i<3600?[Math.round(i/60),"minute",0]:[i/3600,"hour",1],d=new Intl.NumberFormat(this.i18n.locale,{style:"unit",unit:s,unitDisplay:"long",maximumFractionDigits:l}).format(o);return this.i18n.t("progressEta",{time:d})}amount(){if(this.unit)try{let e=new Intl.NumberFormat(this.i18n.locale,{style:"unit",unit:this.unit,unitDisplay:"short"}).format(this.max||100);return this.i18n.t("progressAmount",{value:new Intl.NumberFormat(this.i18n.locale).format(this.value??0),max:e})}catch{return}}renderRing(e,t,a,i){let o=this.hideLabel?"":this.label;return n`<div class="ringrow">
      <div class="ring ${this.tone} ${e===void 0?"indeterminate":""}" part="track" role="progressbar"
        aria-labelledby=${o?"label":c} aria-label=${o?c:this.hideLabel&&this.label||this.i18n.t("progress")}
        aria-valuemin="0" aria-valuemax=${e===void 0?c:this.max} aria-valuenow=${e===void 0?c:this.value??c}
        aria-valuetext=${a===void 0?c:i?`${a}, ${i}`:a}>
        ${Sr`<svg viewBox="0 0 24 24" aria-hidden="true"><circle class="rtrack" cx="12" cy="12" r="10.5"></circle><circle class="rfill" part="indicator" cx="12" cy="12" r="10.5" pathLength="100"></circle></svg>`}
        ${this.showValue&&t?n`<span class="rvalue" aria-hidden="true">${t}</span>`:c}
      </div>
      ${o||i||this.slots.has()?n`<div class="rlabel"><span id="label" part="label">${o}</span>${i?n`<span class="reta" aria-hidden="true">${i}</span>`:c}<span class="extra" ?hidden=${!this.slots.has()}><slot></slot></span></div>`:c}
    </div>`}render(){let e=this.pct,t=e===void 0?void 0:nc(this.i18n.locale,e),a=e===void 0?void 0:this.amount()??t,i=this.timeLeft();if(this.variant==="ring")return this.renderRing(e,t,a,i);let o=[this.showValue?a:void 0,i].filter(Boolean).join(" \xB7 ")||void 0;return oc({role:"progressbar",label:this.hideLabel?"":this.label,fallbackName:this.hideLabel&&this.label||this.i18n.t("progress"),shown:o,tone:this.tone,trackClass:e===void 0?"indeterminate":"",min:0,max:e===void 0?void 0:this.max,now:e===void 0?void 0:this.value,valueText:a&&i?`${a}, ${i}`:a,hasExtra:this.slots.has(),parts:this.parts})}};g("bk-progress",Os);var oa=class extends w{static properties={value:{reflect:!0,useDefault:!0},description:{},disabled:{type:Boolean,reflect:!0},checked:{type:Boolean,reflect:!0},variant:{reflect:!0}};internals;slots=new A(this);constructor(){super(),this.internals=this.attachInternals(),this.internals.role="radio",this.value="",this.description="",this.disabled=!1,this.checked=!1}setGroupState(e){let t=this.internals.states;e.readonly?t.add("readonly"):t.delete("readonly"),e.card?t.add("card"):t.delete("card"),e.invalid?t.add("invalid"):t.delete("invalid"),e.groupDisabled?t.add("disabled"):t.delete("disabled");for(let a of["sm","lg"])a===e.size?t.add(a):t.delete(a);this.internals.ariaDisabled=e.groupDisabled||this.disabled?"true":null}static styles=[x,m`
    :host {
      --_bk-radio-size: var(--bk-radio-size, ${Je.md});
      --_bk-toggle-control-fs: var(--bk-text-md);
      --_bk-radio-card-pad: var(--bk-radio-card-padding-md, var(--bk-space-3));
      --_bk-radio-line: var(--bk-field-height-md, var(--bk-control-md));
      display: flex; min-width: 0; outline: none; cursor: pointer; -webkit-tap-highlight-color: transparent;
    }
    :host(:state(sm)) { --_bk-radio-size: var(--bk-radio-size, ${Je.sm}); --_bk-toggle-control-fs: var(--bk-type-small); --_bk-radio-card-pad: var(--bk-radio-card-padding-sm, var(--bk-space-2)); --_bk-radio-line: var(--bk-field-height-sm, var(--bk-control-sm)); }
    :host(:state(lg)) { --_bk-radio-size: var(--bk-radio-size, ${Je.lg}); --_bk-toggle-control-fs: var(--bk-type-lead); --_bk-radio-card-pad: var(--bk-radio-card-padding-lg, var(--bk-space-4)); --_bk-radio-line: var(--bk-field-height-lg, var(--bk-control-lg)); }
    :host([disabled]), :host(:state(disabled)) { cursor: not-allowed; }
    :host(:state(readonly)) { cursor: default; }
    .base {
      flex: 1; display: flex; align-items: flex-start; gap: var(--bk-radio-gap, var(--bk-space-inline)); min-width: 0;
      position: relative; min-height: var(--bk-space-6); padding-block: var(--bk-space-0);
      color: var(--bk-radio-fg, var(--bk-text)); font-size: var(--_bk-toggle-control-fs);
      /* Whole pixels, so the circle does not stand on half a pixel (see toggle-control.ts). */
      line-height: var(--bk-line-height-tight);
      user-select: none;
    }
    /* In a row of form controls (bk-form-row) the radio is as high as a field, with the circle on its middle line (see toggle-control.ts). */
    .base {
      min-height: max(var(--bk-space-6), calc(var(--_bk-form-row-toggle, 0) * var(--_bk-radio-line)));
      padding-block-start: max(var(--bk-space-0), calc(var(--_bk-form-row-toggle, 0) * round(down, calc((var(--_bk-radio-line) - 1lh) / 2 - 1px), 1px)));
    }
    .base::before { content: ""; position: absolute; inset-inline: 0; inset-block: min(0px, max(calc(-1 * var(--bk-space-1)), calc((100% - var(--bk-target-min)) / 2))); }
    :host([disabled]) .base, :host(:state(disabled)) .base { opacity: var(--bk-disabled-opacity); }
    .control {
      flex: none; display: grid; place-items: center; width: var(--_bk-radio-size); height: var(--_bk-radio-size);
      /* The circle centres on the first line of the label (the 1px is the padding of .text). */
      margin-top: round(calc((round(up, calc(var(--_bk-toggle-control-fs) * var(--bk-leading-tight)), 1px) - var(--_bk-radio-size)) / 2 + 1px), 1px);
      border-radius: var(--bk-radius-full);
      background: var(--bk-radio-bg, var(--bk-surface)); border: var(--bk-border-width) solid var(--bk-radio-border, var(--bk-line-strong)); box-shadow: var(--bk-shadow-control);
      transition: background-color var(--bk-duration-fast), border-color var(--bk-duration-fast);
    }
    .control::after {
      content: ""; width: var(--bk-radio-dot-size, calc(var(--_bk-radio-size) * 0.4)); height: var(--bk-radio-dot-size, calc(var(--_bk-radio-size) * 0.4));
      border-radius: var(--bk-radius-full); background: var(--bk-radio-checked-fg, var(--bk-on-accent)); scale: 0;
      transition: scale var(--bk-duration-fast) var(--bk-ease);
    }
    @media (hover: hover) {
      :host(:not([disabled]):not(:state(disabled)):not(:state(readonly)):not([checked]):hover) .control { border-color: var(--bk-radio-border-hover, var(--bk-line-hover)); }
    }
    :host(:not([disabled]):not(:state(disabled)):not(:state(readonly)):active) .control { background-color: var(--bk-radio-pressed-bg, var(--bk-pressed)); }
    :host([checked]) .control { background: var(--bk-radio-checked-bg, var(--bk-accent-solid)); border-color: var(--bk-radio-checked-bg, var(--bk-accent-solid)); }
    :host([checked]) .control::after { scale: 1; }
    @media (hover: hover) {
      :host([checked]:not([disabled]):not(:state(disabled)):not(:state(readonly)):hover) .control {
        background-color: var(--bk-radio-checked-hover-bg, var(--bk-accent-hover)); border-color: var(--bk-radio-checked-hover-bg, var(--bk-accent-hover));
      }
    }
    :host([checked]:not([disabled]):not(:state(disabled)):not(:state(readonly)):active) .control {
      background-color: var(--bk-radio-checked-pressed-bg, var(--bk-accent-active)); border-color: var(--bk-radio-checked-pressed-bg, var(--bk-accent-active));
    }
    :host(:state(invalid)) .control { border-color: var(--bk-danger-solid); }
    :host(:focus-visible) .control { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset); }
    .text { flex: 1; display: grid; gap: var(--bk-space-0); min-width: 0; padding-top: 1px; }
    .description { font-size: var(--bk-text-xs); color: var(--bk-radio-description-fg, var(--bk-text-muted)); }
    .start, .end { display: flex; align-items: center; flex: none; }

    /* Choice card */
    :host(:state(card)) .base {
      align-items: center; gap: var(--bk-radio-card-gap, var(--bk-space-3)); padding: var(--_bk-radio-card-pad);
      background: var(--bk-radio-card-bg, var(--bk-surface));
      border: var(--bk-border-width) solid var(--bk-radio-card-border, var(--bk-line));
      border-radius: var(--bk-radio-card-radius, var(--bk-radius-container, var(--bk-radius-lg)));
      transition: background-color var(--bk-duration-fast), border-color var(--bk-duration-fast);
    }
    :host(:state(card)) .control { order: 1; margin-top: 0; }
    :host(:state(card)) .end { order: 2; }
    :host(:state(card)) [part="label"] { font-weight: var(--bk-radio-card-label-weight, var(--bk-weight-medium)); }
    :host(:state(card)) .description { font-size: var(--bk-type-small); }
    @media (hover: hover) {
      :host(:state(card):not([checked]):not([disabled]):not(:state(disabled)):not(:state(readonly)):hover) .base { background: var(--bk-radio-card-hover, var(--bk-hover)); }
    }
    :host(:state(card):not([checked]):not([disabled]):not(:state(disabled)):not(:state(readonly)):active) .base { background: var(--bk-radio-card-pressed, var(--bk-pressed)); }
    :host(:state(card)[checked]) .base {
      background: var(--bk-radio-card-selected-bg, var(--bk-accent-soft));
      border-color: var(--bk-radio-card-selected-border, var(--bk-accent-solid));
    }
    :host(:state(card):state(invalid)) .base { border-color: var(--bk-danger-solid); }
    /* The card is the focused part: the ring goes around it, not around the circle. */
    :host(:state(card):focus-visible) .control { outline: none; }
    :host(:state(card):focus-visible) .base { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset); }

    @media (forced-colors: active) {
      .control { border-color: CanvasText; }
      :host([checked]) .control { forced-color-adjust: none; background: Highlight; border-color: Highlight; }
      :host([checked]) .control::after { background: HighlightText; }
      :host(:state(card)) .base { border-color: CanvasText; }
      :host(:state(card)[checked]) .base { border-color: Highlight; }
    }
  `];willUpdate(e){e.has("checked")&&(this.internals.ariaChecked=String(this.checked)),e.has("disabled")&&this.disabled&&(this.internals.ariaDisabled="true"),e.has("description")&&(this.internals.ariaDescription=this.description||null)}render(){return n`<span class="base" part="base">
      <span class="control" part="control"></span>
      <span class="start" ?hidden=${!this.slots.has("start")}><slot name="start"></slot></span>
      <span class="text">
        <span part="label"><slot></slot></span>
        ${this.description?n`<span class="description" part="description" aria-hidden="true">${this.description}</span>`:c}
      </span>
      <span class="end" ?hidden=${!this.slots.has("end")}><slot name="end"></slot></span>
    </span>`}};g("bk-radio",oa);S("de","components/bk-radio-group",{selectOption:"W\xE4hlen Sie eine dieser Optionen."});var Is=class extends Q{static properties={...Q.properties,optional:{type:Boolean,reflect:!0},value:{},label:{},hint:{},error:{},orientation:{reflect:!0,useDefault:!0},size:{reflect:!0,useDefault:!0},variant:{reflect:!0,useDefault:!0},readonly:{type:Boolean,reflect:!0}};defaultValue="";radios=[];observer=q(()=>this.requestUpdate());constructor(){super(),this.optional=!1,this.value="",this.label="",this.hint="",this.error="",this.orientation="vertical",this.size="md",this.variant="default",this.readonly=!1,this.addEventListener("click",this.onClick),this.addEventListener("keydown",this.onKeydown)}connectedCallback(){if(super.connectedCallback(),this.defaultValue||(this.defaultValue=this.getAttribute("value")??this.value),!this.defaultValue){let e=[...T(this)?.children??[]].find(t=>t.localName==="bk-radio"&&t.hasAttribute("checked"));e&&(this.value=this.defaultValue=e.getAttribute("value")??"")}this.observer.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value","disabled","variant"]}),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}static styles=[x,ke,m`
    :host { display: block; }
    .group {
      display: flex; flex-direction: column; gap: var(--bk-radio-group-gap, var(--bk-space-1));
    }
    :host([variant="card"]) .group { gap: var(--bk-radio-group-gap, var(--bk-space-2)); }
    :host([orientation="horizontal"]) .group {
      flex-direction: row; flex-wrap: wrap; column-gap: var(--bk-radio-group-gap-inline, var(--bk-space-4));
    }
    /* Cards side by side share the row. When they wrap, they keep the columns of a grid, so many short cards (time slots) line up. */
    :host([orientation="horizontal"][variant="card"]) .group {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--bk-radio-group-card-min-width, 7rem)), 1fr));
      column-gap: var(--bk-radio-group-gap-inline, var(--bk-space-2));
    }
    :host([orientation="horizontal"][variant="card"]) ::slotted(bk-radio) { min-width: 0; }
    :host([size="sm"]) .label { font-size: var(--bk-field-label-size, var(--bk-type-small)); }
  `];get control(){return this.renderRoot?.querySelector(".group")??null}formValue(){return this.selected?this.value:null}resetValue(){this.value=this.defaultValue}restoreValue(e){this.value=e}computeValidity(){return this.required&&!this.selected?{flags:{valueMissing:!0},message:U(J(this),"selectOption")}:{flags:{},message:""}}get selected(){return this.radios.find(e=>e.value===this.value)}focus(e){let t=this.selected;(t&&!t.disabled?t:this.radios.find(a=>!a.disabled))?.focus(e)}willUpdate(e){super.willUpdate(e),this.radios=[...T(this)?.children??[]].filter(a=>a instanceof oa);let t=this.internals;t.role="radiogroup",t.ariaLabel=this.label||null,t.ariaDescription=this.error||this.validationText||this.fieldHintText(this.hint)||null,t.ariaRequired=this.required?"true":null,t.ariaInvalid=this.invalid||this.error?"true":null,t.ariaDisabled=this.isDisabled?"true":null,t.ariaReadOnly=this.readonly?"true":null,t.ariaOrientation=this.orientation==="horizontal"?"horizontal":null}updated(e){super.updated(e);for(let s of this.renderRoot.querySelectorAll(".label, .hint, .error"))s.setAttribute("aria-hidden","true");let t=this.isDisabled,a=this.selected,i=a&&!a.disabled?a:this.radios.find(s=>!s.disabled),o=this.invalid||!!this.error;for(let s of this.radios)s.checked=s===a,s.tabIndex=!t&&s===i?0:-1,s.setGroupState({card:(s.variant||this.variant)==="card",invalid:o,groupDisabled:t,size:this.size,readonly:this.readonly})}radioFrom(e){let t=e.target?.closest?.("bk-radio");return t instanceof oa&&t.parentElement===this?t:null}pick(e){this.isDisabled||this.readonly||e.disabled||e.value===this.value||(this.value=e.value,P(this,"input"),P(this,"change"))}onClick=e=>{if(e.target===this){this.focus();return}let t=this.radioFrom(e);!t||t.disabled||this.isDisabled||e.target.closest("a, button")&&e.target!==t||(t.focus(),this.pick(t))};onKeydown=e=>{let t=this.radioFrom(e);if(!t||e.target!==t||this.isDisabled)return;if(e.key===" "){e.preventDefault(),this.pick(t);return}let a=this.matches(":dir(rtl)"),i=e.key==="ArrowDown"||e.key===(a?"ArrowLeft":"ArrowRight")?1:e.key==="ArrowUp"||e.key===(a?"ArrowRight":"ArrowLeft")?-1:0;if(!i)return;e.preventDefault();let o=this.radios.filter(d=>!d.disabled);if(!o.length)return;let s=o.indexOf(t),l=o[(s+i+o.length)%o.length];for(let d of this.radios)d.tabIndex=d===l?0:-1;l.focus(),this.pick(l)};render(){let e=this.error||this.validationText;return n`<div @click=${t=>t.target.matches?.("label")&&this.focus()}>${Re({label:this.label,hint:this.fieldHint(this.hint),error:e,required:this.required,requiredText:this.requiredText,optional:this.optional,optionalText:this.optionalText,labelFor:"control",control:n`<div class="group" part="group" id="control"><slot></slot></div>`})}</div>`}};g("bk-radio-group",Is);var mm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M280-280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h140q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H280q-58.33 0-99.17 40.76-40.83 40.77-40.83 99Q140-422 180.83-381q40.84 41 99.17 41h140q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H280Zm75-170q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h250q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H355Zm185 170q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h140q58.33 0 99.17-40.76 40.83-40.77 40.83-99Q820-538 779.17-579q-40.84-41-99.17-41H540q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h140q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H540Z"/></svg>';y({link:mm});var lc=[x,Ae,m`
  :host { display: flex; position: relative; outline: none; -webkit-tap-highlight-color: transparent; }
  .item {
    position: relative; flex: 1; display: inline-flex; align-items: center; justify-content: var(--_bk-ci-justify, center);
    gap: var(--_bk-ci-gap); min-block-size: var(--_bk-ci-height); min-inline-size: var(--_bk-ci-min-width);
    padding: 0 var(--_bk-ci-padding);
    font: inherit; font-size: var(--_bk-ci-font-size); font-weight: var(--_bk-ci-font-weight); line-height: 1; white-space: nowrap;
    color: var(--_bk-ci-fg); background: transparent; border-radius: var(--_bk-ci-radius);
    text-decoration: none; cursor: pointer; user-select: none;
    transition: color var(--bk-duration-fast), background-color var(--bk-duration-fast);
  }
  .item.current { color: var(--_bk-ci-selected-fg); background: var(--_bk-ci-selected-bg, transparent); }
  @media (hover: hover) {
    :host(:not([disabled])) .item:hover { color: var(--_bk-ci-hover-fg); background: var(--_bk-ci-hover-bg); }
  }
  :host(:not([disabled])) .item:active { color: var(--_bk-ci-hover-fg); background: var(--_bk-ci-pressed-bg); }
  /* The link or the inner box takes the focus: the ring only for keyboard focus, inside the item (the row clips). */
  .item:focus { outline: none; }
  :host(:focus-visible) .item, .item:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }
  :host([disabled]) .item { opacity: var(--bk-disabled-opacity); cursor: not-allowed; background: transparent; }
  .icon-only { padding: 0; }
  .icon-only .label { display: none; }
  bk-icon, ::slotted(bk-icon) { --bk-icon-size: var(--_bk-ci-icon-size); color: var(--_bk-ci-icon-color, currentColor); }
  .count { background: var(--_bk-ci-count-bg, var(--bk-count-bg)); color: var(--_bk-ci-count-fg, var(--bk-count-fg)); }
  .count.selected {
    background: var(--_bk-ci-count-selected-bg, var(--bk-count-selected-bg));
    color: var(--_bk-ci-count-selected-fg, var(--bk-count-selected-fg));
  }
  @media (forced-colors: active) {
    .count { border: var(--bk-border-width) solid CanvasText; }
  }
`],Za=class extends w{static properties={value:{reflect:!0,useDefault:!0},icon:{},count:{},label:{},href:{reflect:!0},target:{},rel:{},download:{},disabled:{type:Boolean,reflect:!0}};ownLabel=!1;links=new H(this);constructor(){super(),this.value="",this.disabled=!1}get labelOnHost(){return!0}willUpdate(e){super.willUpdate(e),!(!e.has("label")&&!e.has("href"))&&(this.label&&!this.href&&this.labelOnHost?(this.setAttribute("aria-label",this.label),this.ownLabel=!0):this.ownLabel&&(this.removeAttribute("aria-label"),this.ownLabel=!1))}focus(e){let t=this.href?this.renderRoot?.querySelector("a"):this.labelOnHost?null:this.renderRoot?.querySelector("span.item");t?t.focus(e):super.focus(e)}get tip(){return this.label}renderBox(e,t){return n`<span class=${e} part="base" title=${k(this.tip)}>${t}</span>`}renderMark(){return c}render(){let e=this.current,t=this.count!==void 0&&this.count!==null&&this.count!=="",a=`item${e?" current":""}${this.icon&&!this.textContent?.trim()?" icon-only":""}`,i=n`<slot name="start">${this.icon?n`<bk-icon name=${this.icon}></bk-icon>`:c}</slot>
      <span class="label"><slot></slot></span>
      <slot name="end">${this.renderMark()}${t?n`<span class="count${e?" selected":""}" part="count">${this.count}</span>`:c}</slot>`;return this.href?n`<a class=${a} part="base" href=${k(this.disabled?void 0:this.links.href(this.href))} target=${k(this.target)}
        rel=${k(this.rel??(this.target==="_blank"?"noopener noreferrer":void 0))} download=${k(this.download)}
        role=${k(this.disabled?"link":void 0)} aria-disabled=${k(this.disabled?"true":void 0)}
        aria-current=${k(e?"page":void 0)}
        aria-label=${k(this.label)} title=${k(this.tip)}>${i}</a>`:this.renderBox(a,i)}};var sa=class extends Za{static properties={...Za.properties,checked:{type:Boolean,attribute:!1},collapse:{reflect:!0}};internals=this.attachInternals();group={radio:!1,tabStop:!1,disabled:!1};constructor(){super(),this.checked=!1}setGroupState(e){let t=this.group;t.radio===e.radio&&t.tabStop===e.tabStop&&t.disabled===e.disabled||(this.group={...e},this.requestUpdate())}get current(){return this.checked}get labelOnHost(){return!1}renderBox(e,t){let a=this.group;return!a.radio||this.href?super.renderBox(e,t):n`<span class=${e} part="base" title=${k(this.tip)} role="radio" aria-checked=${this.checked?"true":"false"}
      aria-disabled=${k(this.disabled||a.disabled?"true":void 0)} aria-label=${k(this.label||void 0)}
      tabindex=${a.tabStop?"0":"-1"}>${t}</span>`}willUpdate(e){super.willUpdate(e),e.has("checked")&&(this.checked?this.internals.states.add("checked"):this.internals.states.delete("checked"))}get tip(){return this.label||this.collapse==null?this.label:ce(this).trim()||void 0}static styles=[...lc,m`
    :host {
      flex: 1 1 auto; z-index: 1; min-width: 0;
      --_bk-ci-height: var(--_bk-seg-h, var(--bk-control-md));
      --_bk-ci-min-width: var(--_bk-ci-height);
      --_bk-ci-padding: var(--_bk-seg-px, var(--bk-space-3));
      --_bk-ci-gap: var(--bk-segmented-gap, var(--bk-space-2));
      --_bk-ci-radius: var(--_bk-seg-radius, var(--bk-radius-sm));
      --_bk-ci-font-size: var(--_bk-seg-fs, var(--bk-type-body));
      --_bk-ci-font-weight: var(--bk-segmented-font-weight, var(--bk-control-weight, var(--bk-weight-medium)));
      --_bk-ci-icon-size: var(--_bk-seg-icon, var(--bk-control-icon-md));
      --_bk-ci-icon-color: var(--bk-segmented-icon-color, currentColor);
      --_bk-ci-fg: var(--bk-segmented-fg, var(--bk-text-muted));
      --_bk-ci-hover-fg: var(--bk-segmented-hover-fg, var(--bk-text));
      --_bk-ci-hover-bg: var(--bk-segmented-hover-bg, var(--bk-hover));
      --_bk-ci-pressed-bg: var(--bk-segmented-pressed-bg, var(--bk-pressed));
      --_bk-ci-selected-fg: var(--bk-segmented-selected-fg, var(--bk-current-fg));
      --_bk-ci-count-bg: var(--bk-segmented-count-bg, var(--bk-count-bg));
      --_bk-ci-count-fg: var(--bk-segmented-count-fg, var(--bk-count-fg));
      --_bk-ci-count-selected-bg: var(--bk-segmented-count-selected-bg, var(--bk-count-selected-bg));
      --_bk-ci-count-selected-fg: var(--bk-segmented-count-selected-fg, var(--bk-count-selected-fg));
    }
    /* The thumb behind the chosen segment is its surface: no hover or pressed fill on top. */
    :host(:state(checked)) { --_bk-ci-hover-fg: var(--_bk-ci-selected-fg); --_bk-ci-hover-bg: transparent; --_bk-ci-pressed-bg: transparent; }
    .item { block-size: var(--_bk-ci-height); }
    /* Keep the hit area at least 24px tall in the small size (WCAG 2.5.8) */
    .item::before { content: ""; position: absolute; inset: calc(-1 * var(--_bk-seg-pad, var(--bk-space-0))) 0; }
    @media (forced-colors: active) {
      :host(:state(checked)) .item { forced-color-adjust: none; background: Highlight; color: HighlightText; }
    }
  `,qr(e=>`${e} .label { ${Rr} }`)]};g("bk-segmented-item",sa);S("de","components/bk-segmented",{selectOption:"W\xE4hlen Sie eine dieser Optionen."});var Fs=class extends Q{static properties={...Q.properties,optional:{type:Boolean,reflect:!0},value:{},label:{},hint:{},size:{reflect:!0,useDefault:!0},block:{type:Boolean,reflect:!0},wrap:{type:Boolean,reflect:!0}};defaultValue="";segments=[];placed=!1;observer=q(e=>{e.some(t=>t.type==="childList"||t.target.parentElement===this)&&this.requestUpdate()});resizer=W(()=>this.placeThumb());constructor(){super(),this.optional=!1,this.value="",this.label="",this.hint="",this.size="md",this.block=!1,this.wrap=!1,this.addEventListener("click",this.onClick),this.addEventListener("keydown",this.onKeydown)}connectedCallback(){super.connectedCallback(),this.defaultValue||(this.defaultValue=this.getAttribute("value")??this.value),this.observer.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["value","disabled","href"]}),this.resizer.observe(this),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),this.resizer.disconnect()}static styles=[x,ke,m`
    :host {
      display: inline-block; vertical-align: middle; max-width: 100%;
      --_bk-segmented-pad: var(--bk-segmented-padding, var(--bk-field-button-inset, var(--bk-space-1)));
      --_bk-segmented-h: var(--bk-segmented-height-md, var(--bk-control-md));
      --_bk-seg-px: var(--bk-segmented-segment-padding-md, var(--bk-space-3));
      --_bk-seg-fs: var(--bk-segmented-font-size-md, var(--bk-type-body));
      --_bk-seg-icon: var(--bk-control-icon-md);
      --_bk-seg-h: calc(var(--_bk-segmented-h) - 2 * var(--_bk-segmented-pad) - 2 * var(--bk-border-width));
      --_bk-seg-pad: var(--_bk-segmented-pad);
      --_bk-seg-radius: max(0px, calc(var(--bk-segmented-radius, var(--bk-radius-control, var(--bk-radius-md))) - var(--_bk-segmented-pad) - var(--bk-border-width)));
    }
    :host([size="sm"]) {
      --_bk-segmented-pad: var(--bk-segmented-padding, var(--bk-field-button-inset, var(--bk-space-0)));
      --_bk-segmented-h: var(--bk-segmented-height-sm, var(--bk-control-sm));
      --_bk-seg-px: var(--bk-segmented-segment-padding-sm, var(--bk-space-2));
      --_bk-seg-fs: var(--bk-segmented-font-size-sm, var(--bk-type-small));
      --_bk-seg-icon: var(--bk-control-icon-sm);
    }
    :host([size="lg"]) {
      --_bk-segmented-pad: var(--bk-segmented-padding, var(--bk-field-button-inset, var(--bk-space-1-5)));
      --_bk-segmented-h: var(--bk-segmented-height-lg, var(--bk-control-lg));
      --_bk-seg-px: var(--bk-segmented-segment-padding-lg, var(--bk-space-4));
      --_bk-seg-fs: var(--bk-segmented-font-size-lg, var(--bk-type-lead));
      --_bk-seg-icon: var(--bk-control-icon-lg);
    }
    :host([block]) { display: block; }
    .group {
      position: relative; display: flex; gap: var(--_bk-segmented-pad); width: fit-content; max-width: 100%; padding: var(--_bk-segmented-pad);
      /* Light: the track takes the third surface step, so the white thumb stands out from it.
         Dark: the track takes the page colour, so it lies below the thumb (the sunken layer is lighter than the page there). */
      background: var(--bk-segmented-bg, light-dark(var(--bk-surface-3), var(--bk-bg)));
      border: var(--bk-border-width) solid var(--bk-segmented-border, var(--bk-line-strong));
      border-radius: var(--bk-segmented-radius, var(--bk-radius-control, var(--bk-radius-md)));
      transition: border-color var(--bk-duration-fast);
    }
    :host([block]) .group { width: auto; }
    :host([wrap]) { display: block; }
    :host([wrap]) .group { width: auto; flex-wrap: wrap; }
    .thumb {
      position: absolute; top: 0; left: 0; width: 0; height: var(--_bk-seg-h); opacity: 0; pointer-events: none;
      /* The tint lies over the opaque surface: --bk-accent-soft can be translucent, and the track must not show through. */
      background: var(--bk-segmented-thumb-bg,
        linear-gradient(var(--_bk-segmented-tint), var(--_bk-segmented-tint)) light-dark(var(--bk-layer-raised-bg), var(--bk-surface-3)));
      --_bk-segmented-tint: color-mix(in oklch, transparent, var(--bk-accent-soft) calc(var(--bk-current-tint) * 100%));
      box-shadow: 0 0 0 var(--bk-border-width) var(--bk-segmented-thumb-border, color-mix(in oklch, var(--bk-layer-raised-border), var(--bk-accent-solid) calc(var(--bk-current-tint) * 100%))), var(--bk-segmented-thumb-shadow, var(--bk-layer-raised-shadow));
      border-radius: var(--_bk-seg-radius);
    }
    .thumb.on { opacity: 1; }
    .thumb.animate { transition: translate var(--bk-duration) var(--bk-ease), width var(--bk-duration) var(--bk-ease), height var(--bk-duration) var(--bk-ease), opacity var(--bk-duration-fast); }
    :host([disabled]) .group, .group[aria-disabled="true"] { opacity: var(--bk-disabled-opacity); cursor: not-allowed; }
    .group.has-error { border-color: var(--bk-danger-solid); }
    @media (forced-colors: active) {
      .group { border-color: CanvasText; }
      .thumb { display: none; }
    }
  `];get control(){return this.renderRoot?.querySelector(".group")??null}formValue(){return this.value||null}resetValue(){this.value=this.defaultValue}restoreValue(e){this.value=e}computeValidity(){return this.required&&!this.selected?{flags:{valueMissing:!0},message:U(J(this),"selectOption")}:{flags:{},message:""}}get selected(){return!this.value&&this.linkMode?void 0:this.segments.find(t=>t.value===this.value)}get linkMode(){return this.segments.some(e=>!!e.href)}focus(e){(this.selected??this.segments.find(t=>!t.disabled))?.focus(e)}willUpdate(e){super.willUpdate(e),this.segments=[...T(this)?.children??[]].filter(a=>a instanceof sa);for(let a of this.segments)this.resizer.observe(a);let t=this.internals;t.role=this.linkMode?"navigation":"radiogroup",t.ariaLabel=this.label||null,t.ariaDescription=this.validationText||this.fieldHintText(this.hint)||null,t.ariaRequired=this.required?"true":null,t.ariaInvalid=this.invalid?"true":null,t.ariaDisabled=this.isDisabled?"true":null}updated(e){super.updated(e);for(let s of this.renderRoot.querySelectorAll(".label, .hint, .error"))s.setAttribute("aria-hidden","true");let t=this.isDisabled,a=this.selected,i=a&&!a.disabled?a:this.segments.find(s=>!s.disabled),o=this.linkMode;for(let s of this.segments)s.checked=s===a,s.setGroupState({radio:!o,tabStop:!t&&s===i,disabled:t});Promise.all(this.segments.map(s=>s.updateComplete)).then(()=>this.placeThumb())}placeThumb(){let e=this.renderRoot?.querySelector(".thumb"),t=this.control,a=this.selected;if(!e||!t)return;if(!a||!a.isConnected){e.classList.remove("on");return}let i=t.getBoundingClientRect(),o=a.getBoundingClientRect();if(!o.width)return;let s=i.width/t.offsetWidth||1,l=i.height/t.offsetHeight||1;e.style.translate=`${(o.left-i.left)/s-t.clientLeft}px ${(o.top-i.top)/l-t.clientTop}px`,e.style.width=`${o.width/s}px`,e.style.height=`${o.height/l}px`,e.classList.add("on"),this.placed||(this.placed=!0,requestAnimationFrame(()=>e.classList.add("animate")))}segmentFrom(e){let t=e.target?.closest?.("bk-segmented-item");return t instanceof sa&&t.parentElement===this?t:null}pick(e){this.isDisabled||e.disabled||e.value===this.value||(this.value=e.value,P(this,"input"),P(this,"change"))}onClick=e=>{if(e.target.matches?.("label"))return;let t=this.segmentFrom(e);if(!t||t.disabled||this.isDisabled){t?.href&&e.preventDefault();return}if(t.href){if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;this.pick(t),wo(t,e);return}t.focus(),this.pick(t)};onKeydown=e=>{let t=this.segmentFrom(e);if(!t||this.isDisabled||this.linkMode)return;if(e.key===" "){e.preventDefault(),this.pick(t);return}let a=this.matches(":dir(rtl)"),i=e.key==="ArrowDown"||e.key===(a?"ArrowLeft":"ArrowRight")?1:e.key==="ArrowUp"||e.key===(a?"ArrowRight":"ArrowLeft")?-1:0;if(!i)return;e.preventDefault();let o=this.segments.filter(d=>!d.disabled);if(!o.length)return;let s=o.indexOf(t),l=o[(s+i+o.length)%o.length];for(let d of this.segments)d.setGroupState({radio:!0,tabStop:d===l,disabled:!1});l.focus(),this.pick(l)};render(){let e=this.validationText;return n`<div @click=${t=>t.target.matches?.("label")&&this.focus()}>${Re({label:this.label,hint:this.fieldHint(this.hint),error:e,required:this.required,requiredText:this.requiredText,optional:this.optional,optionalText:this.optionalText,labelFor:"control",control:n`<div class="group ${this.invalid?"has-error":""}" part="group" id="control">
        <span class="thumb" part="thumb"></span>
        <slot></slot>
      </div>`})}</div>`}};g("bk-segmented",Fs);S("de","internal/choice-field",{selectRequired:"W\xE4hlen Sie einen Eintrag aus der Liste."});var fm=0;function dc(r){let e=O(`--bk-${r}`);return[De.styles,_t,Ze,Ke,si,m`
    :host {
      display: block;
      /* The popup rows keep the compact look of a dropdown and read the shared listbox tokens. */
      --_bk-opt-height: var(--bk-listbox-option-height, var(--bk-row-height));
      --_bk-opt-pad-block: var(--bk-listbox-row-pad, var(--bk-space-1));
      --_bk-opt-hover: var(--bk-listbox-option-hover-bg, var(--bk-hover));
      --_bk-opt-active: var(--bk-listbox-option-hover-bg, var(--bk-hover));
      --_bk-opt-pressed: var(--bk-listbox-option-pressed-bg, var(--bk-pressed));
      --_bk-opt-selected-fg: var(--bk-listbox-option-selected-fg, var(--bk-accent-text));
      --_bk-opt-selected-bg: var(--bk-listbox-option-selected-bg, transparent);
    }
    .box { padding-inline-end: var(--bk-space-2); }
    :host([disabled]) .box { cursor: not-allowed; }
    .chevron {
      flex: none; cursor: pointer; color: var(${e}-chevron-color, var(--bk-text-muted)); --bk-icon-size: var(--_bk-control-icon);
      transition: rotate var(--bk-duration-fast) var(--bk-ease);
    }
    .box.open .chevron { rotate: 180deg; }
    [popover] { --_bk-loadmore-distance: var(${e}-loadmore-distance); }
    :host([disabled]) .chevron, :host([readonly]) .chevron { cursor: inherit; }
    slot:not([name]) { display: none; }
    [popover] {
      --_bk-popup-bg: var(${e}-popup-bg);
      --_bk-popup-fg: initial;
      --_bk-popup-border: var(${e}-popup-border);
      --_bk-popup-radius: var(${e}-popup-radius, var(--_bk-popup-row-radius));
      --_bk-popup-shadow: var(${e}-popup-shadow);
      --_bk-popup-padding: var(${e}-popup-padding);
      --_bk-popup-offset: var(${e}-popup-offset);
      --_bk-popup-max-width: initial;
      --_bk-popup-max-height: min(var(${e}-popup-max-height, var(--bk-popup-height-sm)), 50vh);
    }
  `]}var Va=class extends De{static properties={...De.properties,value:{noAccessor:!0},values:{attribute:!1,noAccessor:!0},options:{attribute:!1},placeholder:{},multiple:{type:Boolean,reflect:!0},loading:{type:Boolean,reflect:!0},renderOption:{attribute:!1},expanded:{state:!0},activeIndex:{state:!0},childOptions:{state:!0}};defaultValues=[];get optionLabel(){let e=this.renderOption;return e?t=>e(t,t.label):void 0}requested=[];key=`${this.localName}-${++fm}`;observer=q(()=>this.childOptions=$t(this));stopAnchor;virtual=new Xe(this,{scroller:()=>this.popup,track:()=>this.renderRoot?.querySelector(".vtrack")??null,rowHeight:"var(--_bk-options-vrow)"});rowLayout=[];constructor(){super(),new et(this,{sentinel:()=>this.renderRoot?.querySelector("[popover] .sentinel")??null,loading:()=>this.loading,count:()=>this.allOptions.length}),this.options=[],this.multiple=!1,this.loading=!1,this.expanded=!1,this.activeIndex=-1,this.childOptions=[]}get selection(){return this.knownValues(this.requested)}set selection(e){this.requested=e}knownValues(e){return e}get value(){return this.selection[0]??""}set value(e){let t=this.value;this.selection=e==null||e===""?[]:[String(e)],this.requestUpdate("value",t)}get values(){return[...this.selection]}set values(e){let t=this.values,a=[...new Set((e??[]).map(String))];this.selection=this.multiple?a:a.slice(0,1),this.requestUpdate("values",t),this.requestUpdate("value",t[0]??"")}get allOptions(){return this.childOptions.length?this.childOptions:this.options}get filled(){return this.selection.length>0}emptyValue(){this.values=[]}initialSelection(){let e=[...this.querySelectorAll("option")].filter(t=>t.hasAttribute("selected")).map(t=>t.value);return this.multiple?e:e.slice(0,1)}connectedCallback(){super.connectedCallback(),this.childOptions=$t(this),this.requested.length||(this.selection=this.initialSelection()),this.defaultValues.length||(this.defaultValues=[...this.selection]),this.observer.observe(this,{childList:!0,subtree:!0,attributes:!0,characterData:!0})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),this.stopAnchoring()}formValue(){if(!this.multiple)return this.value||null;if(!this.name||!this.selection.length)return null;let e=new FormData;for(let t of this.selection)e.append(this.name,t);return e}formState(e){return this.multiple?JSON.stringify(this.selection):typeof e=="string"?e:void 0}resetValue(){this.values=[...this.defaultValues]}restoreValue(e){if(!this.multiple){this.value=e;return}try{let t=JSON.parse(e);Array.isArray(t)&&(this.values=t)}catch{this.value=e}}get requiredMessage(){return this.i18n.t("selectRequired")}computeValidity(){return this.required&&!this.selection.length?{flags:{valueMissing:!0},message:this.requiredMessage}:{flags:{},message:""}}focus(e){this.control?.focus(e)}blur(){this.control?.blur()}isChosen(e){return this.selection.includes(e)||e===""&&!this.multiple&&!this.selection.length}labelOf(e){return this.allOptions.find(t=>t.value===e)?.label??e}commit(e){let t=this.selection.join("\0"),a=this.values;this.selection=e,this.requestUpdate("values",a),this.requestUpdate("value",a[0]??""),e.join("\0")!==t&&(P(this,"input"),P(this,"change"))}toggleValue(e){this.commit(this.selection.includes(e)?this.selection.filter(t=>t!==e):[...this.selection,e])}get popup(){return this.renderRoot?.querySelector("[popover]")??null}get popupShown(){return this.expanded}get activeId(){return this.popupShown&&this.activeIndex>=0?`${this.key}-opt-${this.activeIndex}`:void 0}close(){this.expanded=!1,this.activeIndex=-1}willUpdate(e){super.willUpdate(e),this.frameRows(e.has("activeIndex")||e.has("expanded"))}frameRows(e){let t=this.rows;this.rowLayout=t.length>100?Na(t):[],this.virtual.setCount(this.rowLayout.length||t.length),e&&this.virtual.reveal(this.rowLayout.length?Xr(this.rowLayout,this.activeIndex):this.activeIndex)}updated(e){super.updated(e);let t=this.popup;if(t){let a=this.popupShown,i=t.matches(":popover-open");a&&!i?this.openPopup(t):!a&&i&&(t.hidePopover(),this.stopAnchoring())}(e.has("activeIndex")||e.has("expanded"))&&this.expanded&&this.activeIndex>=0&&Le(this.renderRoot.querySelector(`#${this.key}-opt-${this.activeIndex}`),this)}openPopup(e){let t=this.renderRoot.querySelector(".box"),a=ni(e,this.popupSheet);a||(e.style.minWidth=`${t.getBoundingClientRect().width}px`),e.showPopover(),this.stopAnchoring(),a||(this.stopAnchor=Ee(e,t,{placement:"bottom-start",offset:Qe(e)}))}get popupSheet(){return"never"}stopAnchoring(){this.stopAnchor?.(),this.stopAnchor=void 0}onPopupToggle=e=>{this.popupToggled(e.newState==="open"),e.newState==="closed"&&(this.stopAnchoring(),this.expanded&&e.target.popover==="auto"&&this.close())};popupToggled(e){}focusLeft(e){let t=e.relatedTarget;return!(t&&(this.renderRoot.contains(t)||this.contains(t)))}listKey(e,t){if(!this.expanded||e.altKey)return!1;let a=this.rows,i=this.activeIndex,o;switch(e.key){case"ArrowDown":case"ArrowUp":{let s=e.key==="ArrowDown"?1:-1;o=i<0?he(a,s):$e(a,i,s);break}case"PageDown":case"PageUp":{let s=e.key==="PageDown"?1:-1;o=i<0?$e(a,he(a,s),s,9):$e(a,i,s,10);break}case"Home":case"End":if(!t)return!1;o=he(a,e.key==="Home"?1:-1);break;default:return!1}return e.preventDefault(),this.activeIndex=o,!0}escape(e){return this.expanded?(e.preventDefault(),this.close(),!0):!1}onRowClick(e){this.rows[e]?.disabled||(this.pickRow(e),this.control?.focus())}get allState(){let e=new Set(this.selection),t=!1,a=!0;for(let i of this.allOptions)i.disabled||(e.has(i.value)?t=!0:a=!1);return t&&a?"true":t?"mixed":"false"}toggleAll(){let e=this.allOptions.filter(t=>!t.disabled).map(t=>t.value);if(this.allState==="true"){let t=new Set(e);this.commit(this.selection.filter(a=>!t.has(a)))}else this.commit([...new Set([...this.selection,...e])])}get rowCheck(){return!0}renderRows(e=this.optionLabel,t=this.loading){let a=this.rows,i=new Set(this.selection),o=!this.multiple&&!this.selection.length;return n`${Ha(a,{prefix:this.key,active:this.popupShown?this.activeIndex:-1,selected:s=>i.has(s.value)||o&&s.value==="",pick:s=>this.onRowClick(s),hover:s=>!a[s]?.disabled&&this.activeIndex!==s&&(this.activeIndex=s),label:e,check:this.rowCheck,allState:a[0]?.all?this.allState:void 0,virtual:this.virtual.active?this.virtual:void 0,rows:this.rowLayout})}${ei(t)}`}};S("de","components/bk-select",{options:"Optionen",selectAll:"Alle ausw\xE4hlen"});var Ns=class extends Va{static properties={...Va.properties,collapse:{reflect:!0},sheet:{reflect:!0,useDefault:!0},selectAll:{type:Boolean,reflect:!0,attribute:"select-all"},selectAllLabel:{attribute:"select-all-label"},fit:{type:Boolean,reflect:!0},open:{type:Boolean,reflect:!0},renderValue:{attribute:!1}};typeahead=new ve;known;rowCache;constructor(){super(),this.selectAll=!1,this.sheet="auto",this.selectAllLabel="",this.fit=!1,this.open=!1}willUpdate(e){e.has("open")&&this.open!==this.expanded&&(this.open?this.showPicker():this.close()),super.willUpdate(e),this.open=this.expanded}popupToggled(e){Y(this,e)}knownValues(e){if(!e.length)return e;let t=this.allOptions;this.known?.opts!==t&&(this.known={opts:t,values:new Set(t.map(i=>i.value))});let a=this.known.values;return e.every(i=>a.has(i))?e:e.filter(i=>a.has(i))}get defaultValue(){return this.defaultValues[0]??""}set defaultValue(e){this.defaultValues=e?[e]:[]}get popupSheet(){return this.sheet}get rows(){let e=this.allOptions,t=this.multiple&&this.selectAll,a=this.selectAllLabel||this.i18n.t("selectAll"),i=this.rowCache;if(i&&i.opts===e&&i.all===t&&i.label===a)return i.rows;let o=t?[{value:"",label:a,all:!0},...e]:e;return this.rowCache={opts:e,all:t,label:a,rows:o},o}get selectedOption(){return this.allOptions.find(e=>e.value===this.value)}rowOfValue(){return this.rows.findIndex(e=>!e.all&&e.value===this.value)}get selectedIndex(){return this.allOptions.findIndex(e=>e.value===this.value)}initialSelection(){let e=super.initialSelection();if(e.length||this.multiple||this.placeholder!==void 0)return e;let t=this.allOptions.find(a=>!a.disabled);return t?[t.value]:[]}static styles=[...dc("select"),m`
    .box { position: relative; cursor: pointer; user-select: none; }
    /* fit: the box takes the width of the longest option; the hidden labels share one grid cell with the shown one. */
    /* max-content, not fit-content: in an auto table cell fit-content is the min-content width, and the chevron covers the text. */
    :host([fit]) { inline-size: var(--bk-field-width, max-content); max-inline-size: 100%; }
    :host([fit]) .value { flex: none; min-width: max-content; }
    .fit { display: grid; }
    .fit > * { grid-area: 1 / 1; display: flex; align-items: center; gap: var(--bk-space-inline); white-space: nowrap; }
    .sizer { visibility: hidden; }
    /* The trigger fills the box: its ::before covers the whole box, so a click anywhere opens the list. */
    .trigger {
      flex: 1; min-width: 0; align-self: stretch; display: flex; align-items: center; gap: inherit;
      outline: none; cursor: inherit; -webkit-tap-highlight-color: transparent;
    }
    .trigger::before { content: ""; position: absolute; inset: 0; border-radius: inherit; }
    /* What follows the trigger stays clickable above its cover; the chevron is part of the trigger's area. */
    .action, ::slotted([slot="end"]) { position: relative; }
    .affix { cursor: inherit; }
    .value { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: var(--_bk-text-field-fs); display: flex; align-items: center; gap: var(--bk-space-inline); }
    .value-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
    .placeholder { color: var(--bk-field-placeholder, var(--bk-text-faint)); }
  `,qr(e=>`${e} .value-text, ${e} .placeholder { ${Rr} } ${e} .value { flex: none; }`)];get control(){return this.renderRoot?.querySelector(".trigger")??null}showPicker(){if(this.isDisabled||this.expanded)return;let e=this.rows,t=this.rowOfValue();this.activeIndex=t>=0?t:he(e,1),this.expanded=!0}choose(e){let t=this.rows[e];!t||t.disabled||(t.all?this.toggleAll():this.multiple?this.toggleValue(t.value):this.commit([t.value]))}pickRow(e){this.choose(e),this.multiple||this.close()}findTyped(e){let t=this.rows,a=this.expanded?this.activeIndex:this.rowOfValue();return this.typeahead.find(e,t.map(i=>i.label),a,i=>!t[i].disabled)}onKeydown(e){if(this.isDisabled)return;let t=e.key;if(!this.expanded){if(["ArrowDown","ArrowUp","Enter"," "].includes(t))e.preventDefault(),this.showPicker();else if(t==="Home"||t==="End")e.preventDefault(),this.showPicker(),this.activeIndex=he(this.rows,t==="Home"?1:-1);else if(ve.accepts(e)){e.preventDefault();let a=this.findTyped(t);this.showPicker(),a>=0&&(this.activeIndex=a)}return}if(t==="ArrowUp"&&e.altKey){e.preventDefault(),this.multiple||this.choose(this.activeIndex),this.close();return}if(!(this.listKey(e,!0)||t==="Escape"&&this.escape(e)))switch(t){case"Enter":case" ":e.preventDefault(),t===" "&&this.typeahead.active?this.activeIndex=Math.max(this.findTyped(" "),this.activeIndex):this.pickRow(this.activeIndex);break;case"Tab":this.multiple||this.choose(this.activeIndex),this.close();break;default:if(ve.accepts(e)){let a=this.findTyped(t);a>=0&&(this.activeIndex=a)}}}onBoxClick(){this.isDisabled||(this.expanded?this.close():this.showPicker())}renderBoxValue(){if(!this.fit)return this.renderShown();let e=this.multiple?void 0:this.renderValue,t=a=>n`<span class="sizer" aria-hidden="true">${a.icon?n`<bk-icon class="lead" name=${a.icon}></bk-icon>`:c}<span>${e?e(a):a.label}</span></span>`;return n`<span class="fit"><span class="shown">${this.renderShown()}</span>${this.allOptions.map(t)}${this.placeholder?n`<span class="sizer" aria-hidden="true">${this.placeholder}</span>`:c}</span>`}renderShown(){if(this.multiple&&this.selection.length){let t=new Intl.ListFormat(this.i18n.locale,{type:"unit",style:"short"}).format(this.selection.map(a=>this.labelOf(a)));return n`<span class="value-text">${t}</span>`}let e=this.multiple?void 0:this.selectedOption;return e?n`${e.icon?n`<bk-icon class="lead" name=${e.icon}></bk-icon>`:c}<span class="value-text">${this.renderValue?this.renderValue(e):e.label}</span>`:n`<span class="placeholder">${this.placeholder??" "}</span>`}render(){let e=this.showInvalid,t=`${this.key}-list`,a=this.label?void 0:this.forwardedName;return n`<div class="field-root" @click=${i=>i.target.matches?.("label")&&this.control?.focus()}
        @focusout=${i=>this.expanded&&this.focusLeft(i)&&this.close()}>
      ${this.renderField(n`<div class="${this.boxClass}${this.expanded?" open":""}" part="box">
          <div class="trigger" part="trigger" id="control" role="combobox" tabindex=${this.isDisabled?"-1":"0"}
              aria-haspopup="listbox" aria-expanded=${this.expanded?"true":"false"} aria-controls=${t}
              aria-activedescendant=${k(this.activeId)}
              aria-labelledby=${k(this.label?"label value":void 0)} aria-label=${k(a)}
              aria-describedby=${k(this.descriptionIds())} aria-required=${this.required?"true":"false"}
              aria-invalid=${e?"true":"false"} aria-disabled=${this.isDisabled?"true":"false"}
              title=${k(this.collapse!=null?this.selectedOption?.label:void 0)}
              @click=${this.onBoxClick} @keydown=${this.onKeydown}>
            ${this.renderStart()}
            ${this.renderPrefix()}
            <span class="value" part="value" id="value">${this.renderBoxValue()}</span>
            ${this.renderSuffix()}
          </div>
          ${this.renderClear()}
          ${this.renderEnd()}
          <bk-icon class="chevron" part="chevron" name="chevron-down"></bk-icon>
        </div>`)}
      <div popover="auto" part="listbox" role="listbox" id=${t} tabindex="-1" aria-label=${this.label||a||this.i18n.t("options")}
          aria-multiselectable=${this.multiple?"true":c}
          @toggle=${this.onPopupToggle} @mousedown=${i=>i.preventDefault()}>
        ${this.renderRows()}
      </div>
      <slot></slot>
    </div>`}};g("bk-select",Ns);S("de","components/bk-shell-app",{cancel:"Abbrechen",close:"Schlie\xDFen",closeNavigation:"Navigation schlie\xDFen",closePanel:"Bereich schlie\xDFen",collapseSidebar:"Seitenleiste einklappen",content:"Inhalt",dialog:"Dialog",expandSidebar:"Seitenleiste ausklappen",hideNavPanel:"Navigationsbereich ausblenden",loading:"L\xE4dt\u2026",mainNavigation:"Hauptnavigation",menu:"Men\xFC",navPanel:"Navigationsbereich",openNavigation:"Navigation \xF6ffnen",openSearch:"Suchen",resizeNavPanel:"Gr\xF6\xDFe des Navigationsbereichs \xE4ndern",resizePanel:"Gr\xF6\xDFe des Seitenbereichs \xE4ndern",searchShortcut:"Zur Suche",showNavPanel:"Navigationsbereich einblenden",sidePanel:"Seitenbereich",sizeNarrower:"Schmaler",sizeReset:"Gr\xF6\xDFe zur\xFCcksetzen",sizeWider:"Breiter",skipToContent:"Zum Inhalt springen"});var km='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M663-380v-200q0-9.92-9.5-13.46Q644-597 637-590l-89 89q-9 9-9 21t9 21l89 89q7 7 16.5 3.46T663-380ZM180-120q-24.75 0-42.37-17.63Q120-155.25 120-180v-600q0-24.75 17.63-42.38Q155.25-840 180-840h600q24.75 0 42.38 17.62Q840-804.75 840-780v600q0 24.75-17.62 42.37Q804.75-120 780-120H180Zm147-60v-600H180v600h147Zm60 0h393v-600H387v600Zm-60 0H180h147Z"/></svg>';y({"sidebar-collapse":km});var vm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M527-580v200q0 9.92 9.5 13.46Q546-363 553-370l89-89q9-9 9-21t-9-21l-89-89q-7-7-16.5-3.46T527-580ZM180-120q-24.75 0-42.37-17.63Q120-155.25 120-180v-600q0-24.75 17.63-42.38Q155.25-840 180-840h600q24.75 0 42.38 17.62Q840-804.75 840-780v600q0 24.75-17.62 42.37Q804.75-120 780-120H180Zm147-60v-600H180v600h147Zm60 0h393v-600H387v600Zm-60 0H180h147Z"/></svg>';y({"sidebar-expand":vm});var cc=new se(ue,"bk-drawer"),gm=ToggleEvent,Hs=class extends gm{region;constructor(e,t){super("toggle",{oldState:t?"closed":"open",newState:t?"open":"closed"}),this.region=e}get detail(){return{region:this.region}}},hc=["sidebar-header","nav","sidebar","sidebar-footer","drawer"],bc=["sidebar-header","sidebar","sidebar-footer"],wm=new Set(["bk-pane","bk-split","bk-columns"]),ym=new Set(["bk-page-section","bk-page-hero"]),xm=new Set(["style","script","template","link","meta","bk-toast-group","bk-dialog","bk-drawer","bk-command-palette","bk-lightbox"]),Qa='bk-input-search, bk-input-text[type="search"], bk-combobox[type="search"], [data-header-search]',Ga="var(--bk-height-header, calc(var(--bk-control-md) + var(--bk-space-5)))",pc=`var(--bk-height-header-nav, ${Ga})`,uc=["header","header-end"];function $m(r){if((r?.localName==="bk-menu"||r?.localName==="bk-popover")&&(r=r.querySelector(":scope > [slot='trigger']")??void 0),r?.localName!=="bk-button"||r.getAttribute("variant")!=="ghost")return"";let e=["sm","lg"].includes(r.getAttribute("size")??"")?r.getAttribute("size"):"md",t={sm:3,md:4,lg:5}[e];return r.textContent?.trim()?`var(--bk-button-padding-${e}, var(--bk-space-${t}))`:`round(calc((var(--bk-button-height-${e}, var(--bk-control-${e})) - var(--bk-button-icon-size, var(--bk-control-icon-${e}))) / 2), 1px)`}var hi="bk-input-search, bk-input-text, bk-combobox, input",mc="header-search",Bs=class extends w{static properties={sidebarCollapsed:{type:Boolean,reflect:!0,attribute:"sidebar-collapsed"},navPanelCollapsed:{type:Boolean,reflect:!0,attribute:"nav-panel-collapsed"},navPanelLabel:{attribute:"nav-panel-label"},navPanelDrawerOpen:{state:!0},persistKey:{attribute:"persist-key"},breakpoint:{},asideBreakpoint:{attribute:"aside-breakpoint"},asideOpen:{type:Boolean,reflect:!0,attribute:"aside-open"},asideResizable:{type:Boolean,reflect:!0,attribute:"aside-resizable"},asideWidth:{type:Number,attribute:"aside-width"},navigationOpen:{type:Boolean,reflect:!0,attribute:"navigation-open"},narrow:{type:Boolean,attribute:!1},workspace:{type:Boolean,attribute:!1},asideOverlay:{type:Boolean,attribute:!1},skipLabel:{attribute:"skip-label"},asideLabel:{attribute:"aside-label"},asideResizeLabel:{attribute:"aside-resize-label"},navPlacement:{attribute:"nav-placement",reflect:!0,useDefault:!0},headerPlacement:{attribute:"header-placement",reflect:!0,useDefault:!0},transitions:{type:Boolean,reflect:!0},searchOpen:{type:Boolean,reflect:!0,attribute:"search-open"},searchShortcut:{attribute:"search-shortcut"},busy:{type:Boolean,reflect:!0},busyLabel:{attribute:"busy-label"},snapTitle:{state:!0},snapCollapsed:{state:!0},asideDrawerOpen:{state:!0},statusbarHeight:{state:!0},navPanelWidth:{type:Number,attribute:"nav-panel-width"},edgeMoves:{state:!0},bottomNavHeight:{state:!0}};get sections(){return this.internals.states.has("sections")}internals=this.attachInternals();edgeMenuLabel="";pressAt={x:0,y:0};paddingSheet;i18n=new C(this);loader=new ze(this);busyShown=!1;links=new H(this);used=new Set;authored;fromState=new Set;persisted={sidebarCollapsed:this.persistedFlag("sidebarCollapsed",""),asideOpen:this.persistedFlag("asideOpen",".aside"),navPanelCollapsed:this.persistedFlag("navPanelCollapsed",".nav-panel")};authoredWidth;storedWidth=new X(this,()=>this.persistKey&&`app-shell:${this.persistKey}.aside-width`,{onChange:e=>{this.authoredWidth??=this.asideWidth??null,this.asideWidth=typeof e=="number"?e:this.authoredWidth??void 0}});authoredNavPanelWidth;storedNavPanelWidth=new X(this,()=>this.persistKey&&`app-shell:${this.persistKey}.nav-panel-width`,{onChange:e=>{this.authoredNavPanelWidth??=this.navPanelWidth??null,this.navPanelWidth=typeof e=="number"?e:this.authoredNavPanelWidth??void 0}});dragging=null;resizeObserver;children$=q(()=>this.requestUpdate());childAttrs$=q(()=>this.requestUpdate());asideTriggers=[];sidebarTriggers=[];navPanelTriggers=[];persistedFlag(e,t){return new X(this,()=>this.persistKey&&`app-shell:${this.persistKey}${t}`,{onChange:a=>{this.authored??={sidebarCollapsed:this.sidebarCollapsed,asideOpen:this.asideOpen,navPanelCollapsed:this.navPanelCollapsed};let i=typeof a=="boolean"?a:this.authored[e];i!==this[e]&&this.fromState.add(e),this[e]=i}})}constructor(){super(),this.sidebarCollapsed=!1,this.navPanelCollapsed=!1,this.navPanelDrawerOpen=!1,this.asideOpen=!1,this.asideResizable=!1,this.navigationOpen=!1,this.narrow=!1,this.asideOverlay=!1,this.workspace=!1,this.asideDrawerOpen=!1,this.transitions=!1,this.searchOpen=!1,this.searchShortcut="Mod+K",this.busy=!1,this.snapTitle="",this.snapCollapsed=!1,this.statusbarHeight=0,this.bottomNavHeight=0,this.edgeMoves=[],this.navPlacement="top",this.headerPlacement="top",this.addEventListener("click",this.onHostClick),this.addEventListener("toggle",this.onPageToggle,!0)}onPageToggle=e=>{let t=e.target;t?.localName!=="bk-page-header"||!t.hasAttribute("snap")||(this.snapCollapsed=e.newState==="closed")};connectedCallback(){super.connectedCallback(),this.children$.observe(this,{childList:!0}),typeof ResizeObserver<"u"&&(this.resizeObserver??=new ResizeObserver(this.onResize),this.resizeObserver.observe(this),this.hasUpdated&&this.observeStatusbar()),this.hasUpdated&&(this.observeNav(),this.syncScrollPadding(),this.bindSearchShortcut())}disconnectedCallback(){super.disconnectedCallback(),this.children$.disconnect(),this.childAttrs$.disconnect(),this.headerContent.disconnect(),this.watched=[],this.bottomItems.disconnect(),this.resizeObserver?.disconnect(),cancelAnimationFrame(this.fitFrame),this.bindSearchShortcut(),this.paddingSheet&&(document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>e!==this.paddingSheet))}headerHeight(){return this.narrow?`var(--bk-height-header-narrow, ${Ga})`:this.navRow?`calc(${Ga} + ${pc})`:Ga}syncScrollPadding(){if(!this.isConnected)return;let e=this.paddingSheet??=new CSSStyleSheet;document.adoptedStyleSheets.includes(e)||(document.adoptedStyleSheets=[...document.adoptedStyleSheets,e]);let t=this.showHeader?`scroll-padding-top: calc(${this.headerHeight()} + var(--bk-safe-top));`:"",a=this.statusbarHeight+this.bottomNavHeight;e.replaceSync(`:root { ${t} ${a?`scroll-padding-bottom: ${a}px;`:""} }`)}static styles=[x,Ae,ql,de,ta,m`
    :host {
      font-weight: var(--bk-weight-body, var(--bk-weight-regular)); font-feature-settings: var(--bk-features, normal);
      --_bk-shell-app-vh: var(--bk-app-viewport-height); /* the screen the shell fills: the viewport, or a frame that sets the token */
      /* The defaults of the optional app tokens. The shell sets no public token: a value of the app (in :root, on a scope
         root or on the shell) reaches it through inheritance. */
      --_bk-shell-app-header-height: ${O(Ga)};
      --_bk-shell-app-bar-font-size: var(--bk-app-bar-font-size, var(--bk-type-small));
      --_bk-shell-app-region-padding: var(--bk-app-region-padding, var(--bk-space-4));
      --_bk-shell-app-header-gap: var(--bk-app-header-gap, var(--bk-space-3));
      --_bk-shell-app-header-end-gap: var(--bk-app-header-end-gap, var(--bk-space-cluster));
      --_bk-shell-app-nav-offset: var(--bk-app-nav-offset, var(--bk-space-4));
      --_bk-shell-app-bar-padding-block: var(--bk-app-bar-padding-block, var(--bk-space-2));
      --_bk-shell-app-statusbar-padding-inline: var(--bk-app-statusbar-padding-inline, var(--_bk-shell-app-region-padding));
      --_bk-shell-app-statusbar-gap: var(--bk-app-statusbar-gap, var(--bk-space-4));
      --_bk-shell-app-footer-padding-block: var(--bk-app-footer-padding-block, var(--bk-space-4));
      --_bk-shell-app-drawer-width: var(--bk-app-drawer-width, calc(var(--bk-width-sidebar) + var(--bk-space-8)));
      --_bk-shell-app-drawer-gap: var(--bk-app-drawer-gap, var(--bk-space-4));
      --_bk-shell-app-aside-padding: var(--bk-app-aside-padding, var(--bk-space-5));
      --_bk-shell-app-aside-min: var(--bk-app-aside-min, 240px);
      --_bk-shell-app-aside-max: var(--bk-app-aside-max, 640px);
      --_bk-shell-app-page-padding-block-start: var(--bk-app-page-padding-block-start, var(--bk-space-8));
      --_bk-shell-app-page-padding-block-end: var(--bk-app-page-padding-block-end, var(--bk-space-8));
      --_bk-shell-app-page-padding-inline: var(--bk-app-page-padding-inline, var(--bk-space-8));
      --_bk-shell-app-page-padding-narrow: var(--bk-app-page-padding-narrow, var(--bk-space-4));
      --_bk-shell-app-page-gap: var(--bk-app-page-gap, var(--bk-space-components));
      --_bk-shell-app-bg: var(--bk-app-bg, var(--bk-layer-base-bg));
      --_bk-shell-app-header-border: var(--bk-app-header-border, var(--bk-line));
      --_bk-shell-app-sidebar-border: var(--bk-app-sidebar-border, var(--bk-line));
      --_bk-shell-app-statusbar-border: var(--bk-app-statusbar-border, var(--bk-line));
      --_bk-shell-app-hh: var(--_bk-shell-app-header-height);
      --_bk-shell-app-pad: var(--_bk-shell-app-region-padding);
      --_bk-shell-app-main-start: var(--_bk-shell-app-page-padding-block-start);
      --_bk-shell-app-main-end: var(--_bk-shell-app-page-padding-block-end);
      --_bk-shell-app-main-inline: var(--_bk-shell-app-page-padding-inline);
      /* Beside a sidebar with a line, the page padding starts at the line, as on the other side at the window edge. */
      --_bk-shell-app-main-inline-start: var(--_bk-shell-app-main-inline);
      /* Block padding of the brand rows: a control-high first row sits centred in the header band, however many rows follow. */
      --_bk-shell-app-band-pad: max(0px, calc((var(--_bk-shell-app-hh) - var(--bk-control-md)) / 2));
      /* Rail icons sit exactly where they sit in the expanded nav, under the toggle button */
      --_bk-shell-app-sw-rail: var(--bk-app-rail-width,
        calc(2 * (var(--_bk-shell-app-pad) + var(--bk-nav-item-padding, var(--bk-row-pad-inline))) + var(--bk-nav-item-icon-size, var(--bk-icon-sm))));
      /* The box in the rail that icons and marks are centred in. It is fixed, so they don't move while the sidebar changes width. */
      --_bk-shell-app-rail-box: calc(var(--_bk-shell-app-sw-rail) - 2 * var(--_bk-shell-app-pad));
      --_bk-shell-app-sw: calc(var(--bk-width-sidebar) + var(--bk-safe-start));
      display: block; min-height: var(--_bk-shell-app-vh);
      background: var(--_bk-shell-app-bg); color: var(--bk-text);
    }
    :host([sidebar-collapsed]:not(:state(narrow))) { --_bk-shell-app-sw: calc(var(--_bk-shell-app-sw-rail) + var(--bk-safe-start)); }
    :host(:state(narrow)) {
      --_bk-shell-app-main-start: var(--_bk-shell-app-page-padding-narrow); --_bk-shell-app-main-end: var(--_bk-shell-app-page-padding-narrow); --_bk-shell-app-main-inline: var(--_bk-shell-app-page-padding-narrow);
      --_bk-shell-app-main-inline-start: var(--_bk-shell-app-main-inline);
      --_bk-shell-app-pad: var(--bk-app-region-padding-narrow, var(--_bk-shell-app-region-padding));
      --_bk-shell-app-hh: var(--bk-height-header-narrow, var(--_bk-shell-app-header-height));
    }
    .shell { display: contents; }

    .skip {
      position: absolute; z-index: calc(var(--bk-z-sticky) + 1); inset-inline-start: var(--bk-space-2); top: var(--bk-space-2);
      padding: var(--bk-space-2) var(--bk-space-3); border-radius: var(--bk-radius-md);
      background: var(--bk-accent-solid); color: var(--bk-on-accent); box-shadow: var(--bk-layer-overlay-shadow);
      font-size: var(--bk-text-sm); font-weight: var(--bk-weight-medium); text-decoration: none;
      opacity: 0; pointer-events: none; translate: 0 calc(-100% - var(--bk-space-4));
      transition: translate var(--bk-duration-fast) var(--bk-ease), opacity var(--bk-duration-fast);
    }
    .skip:focus { opacity: 1; pointer-events: auto; translate: 0 0; outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset); }

    /* The banner element brings its own look (bk-alert banner); the shell only places it. */
    .banner { display: block; }

    /* Regions: all on the app background, a line between neighbours. */
    .header {
      position: sticky; top: 0; z-index: var(--bk-z-sticky); height: calc(var(--_bk-shell-app-hh) + var(--bk-safe-top));
      /* The header draws its background under the notch and pads its content clear of it. */
      padding-block-start: var(--bk-safe-top);
      background: var(--bk-app-header-bg, var(--_bk-shell-app-bg));
      backdrop-filter: var(--bk-app-header-backdrop, none); -webkit-backdrop-filter: var(--bk-app-header-backdrop, none);
      border-block-end: var(--bk-border-width) solid var(--_bk-shell-app-header-border);
      box-shadow: var(--bk-app-header-shadow, none);
      /* The size container of the header content: a button with collapse follows the width of the header. */
      container-type: inline-size;
    }
    .header-inner {
      display: flex; align-items: center; gap: var(--_bk-shell-app-header-gap); height: 100%;
      max-width: var(--bk-app-frame-width); margin-inline: auto;
      --_bk-shell-header-pad: var(--_bk-shell-app-pad);
    }
    /* --bk-app-header-width: the content keeps that width in the middle, in line with the page sections.
       Not with a sidebar: there the header lines up with the sidebar at the start.
       A page without a sidebar has the page width by default: the header ends where the content ends.
       A workspace fills the window, and so does its header. */
    .page-width { --_bk-shell-header-width: var(--bk-app-header-width, 100%); }
    .page-width.page { --_bk-shell-header-width: var(--bk-app-header-width, var(--bk-width-page)); }
    .header-inner.page-width { --_bk-shell-header-pad: max(var(--_bk-shell-app-pad), calc((100% - var(--_bk-shell-header-width)) / 2)); }
    /* In an installed app whose window controls sit over the page (window controls overlay: a PWA,
       Electron's titleBarOverlay) the header is the title bar: it drags the window, is as tall as the
       title bar area at least, and keeps clear of the controls. Elsewhere the env() values are unset,
       so nothing changes. What sits in the header stays clickable. */
    .header {
      -webkit-app-region: drag; app-region: drag;
      height: calc(max(var(--_bk-shell-app-hh), env(titlebar-area-height, 0px)) + var(--_bk-shell-app-nav-row, 0px) + var(--bk-safe-top));
    }
    .header-inner, .nav-row {
      padding-inline-start: max(calc(var(--_bk-shell-header-pad) - var(--_bk-shell-app-pull-start, 0px)), env(titlebar-area-x, 0px), var(--bk-safe-start));
      padding-inline-end: max(calc(var(--_bk-shell-header-pad) - var(--_bk-shell-app-pull-end, 0px)), calc(100vw - env(titlebar-area-x, 0px) - env(titlebar-area-width, 100vw)), var(--bk-safe-end));
    }
    /* nav-placement="below": the nav is a second row of the header (--bk-height-header-nav, unset as high as the header band), in the width of the first row.
       The line of the header is under the second row: the nav and the underline of its current item sit as in a header of one row. */
    .header.has-row .header-inner { height: calc(100% - var(--_bk-shell-app-nav-row) + var(--bk-border-width)); }
    .nav-row {
      display: flex; align-items: center; height: calc(var(--_bk-shell-app-nav-row) - var(--bk-border-width));
      max-width: var(--bk-app-frame-width); margin-inline: auto;
      --_bk-shell-header-pad: var(--_bk-shell-app-pad);
    }
    .nav-row.page-width { --_bk-shell-header-pad: max(var(--_bk-shell-app-pad), calc((100% - var(--_bk-shell-header-width)) / 2)); }
    .nav-row ::slotted(*) { -webkit-app-region: no-drag; app-region: no-drag; }
    /* The heading of a collapsed page header (snap): the shell keeps its room, so nothing moves when it fades in. It gives way first. */
    .title {
      flex: 0 100 auto; min-inline-size: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; pointer-events: none; user-select: none;
      font-size: var(--bk-type-body); font-weight: var(--bk-weight-semibold); color: var(--bk-text);
      opacity: 0; transition: opacity var(--bk-duration) var(--bk-ease);
    }
    .title.shown { opacity: 1; }
    /* A search field in the header takes the width of a panel and gives way down to the minimum measure. */
    :is(.header-start, .header-end) ::slotted(:is(bk-input-search, bk-input-text[type="search"], bk-combobox[type="search"], [data-header-search])) { flex: 0 1 var(--bk-width-panel); min-inline-size: var(--bk-measure-min); }
    /* A search at the end of the header: on a wide screen the end region gives way first (the field gets narrower),
       and the start region keeps its content. */
    :host(:not(:state(narrow))) .header-end.search { flex: 1 1 auto; min-width: 0; justify-content: flex-end; }
    :host(:not(:state(narrow))) .header-end.search ::slotted(:not(bk-input-search, bk-input-text[type="search"], bk-combobox[type="search"], [data-header-search])) { flex-shrink: 0; }
    :host(:not(:state(narrow))) .header.end-search .header-start { flex: 0 0 auto; }
    /* While the shell measures the header (class fit), the content of the start region keeps its width: a brand is cut
       only when no item can give way any more. */
    .header-inner.fit .header-start ::slotted(:not(bk-input-search, bk-input-text[type="search"], bk-combobox[type="search"], [data-header-search])) { flex-shrink: 0; }
    /* Search in the header: a narrow header swaps the field for an icon; the open search takes the whole row. */
    :host(:state(narrow)) .search ::slotted([data-header-search]) { display: none; }
    :host(:state(narrow)[search-open]) .search ::slotted([data-header-search]) { display: block; flex: 1 1 auto; min-inline-size: 0; }
    :host(:state(narrow)[search-open]) .search ::slotted(:not([data-header-search])), :host([search-open]) .title,
    :host([search-open]) .toggle, :host([search-open]) .nav, :host([search-open]) :is(.header-start, .header-end):not(.search) { display: none; }
    :host([search-open]) .header-end.search { flex: 1 1 auto; min-width: 0; }
    .search-toggle, .search-cancel { flex: none; }
    .search-scopes {
      position: absolute; inset-inline: 0; inset-block-start: 100%; display: flex; flex-wrap: wrap; align-items: center; gap: var(--bk-space-cluster);
      padding: var(--bk-space-2) max(var(--_bk-shell-app-pad), var(--bk-safe-start)) var(--bk-space-2) max(var(--_bk-shell-app-pad), var(--bk-safe-end));
      background: var(--bk-app-header-bg, var(--_bk-shell-app-bg)); border-block-end: var(--bk-border-width) solid var(--_bk-shell-app-header-border);
    }
    .header-inner ::slotted(*), .header-inner button { -webkit-app-region: no-drag; app-region: no-drag; }
    .header-start { display: flex; align-items: center; gap: var(--_bk-shell-app-header-gap); min-width: 0; flex: 1; }
    /* Beside a nav the start region keeps its content, but a search field gives way down to its minimum. The nav keeps
       its width: the header measures what does not fit and moves the nav into the drawer, before a brand is cut. */
    .header.has-nav .header-start { flex: 0 1 auto; }
    .header.has-nav .header-start ::slotted(:not(bk-input-search, bk-input-text[type="search"], bk-combobox[type="search"], [data-header-search])) { flex-shrink: 0; }
    .nav {
      display: flex; align-items: center; flex: 1 0 auto; min-width: 0; margin-inline-start: var(--_bk-shell-app-nav-offset);
      /* In the header row: the line under the current item ends on the bottom edge of the header. */
      --_bk-nav-indicator-offset: calc((var(--_bk-shell-app-hh) - var(--bk-border-width) - var(--bk-nav-horizontal-item-height, var(--bk-control-md))) / 2 + var(--bk-border-width));
    }
    /* The first label of the row stands on the edge of the brand: the row gives back the inner padding of the items. */
    .nav-row .nav {
      flex: 1 1 auto; margin-inline-start: calc(-1 * var(--bk-nav-horizontal-item-padding, var(--bk-space-3)));
      /* The line under the current item ends on the bottom edge of the header: half the free room of the row
         (without the border) below the item, plus the border. */
      --_bk-nav-indicator-offset: calc((var(--_bk-shell-app-nav-row) - var(--bk-border-width) - var(--bk-nav-horizontal-item-height, var(--bk-control-md))) / 2 + var(--bk-border-width));
    }
    /* --bk-app-nav-align: center (the state nav-center): the outer regions have the same width, so the nav stands in the middle. */
    :host(:state(nav-center)) .header.has-nav .header-start, :host(:state(nav-center)) .header.has-nav .header-end { flex: 1 1 0; min-width: 0; }
    :host(:state(nav-center)) .header.has-nav .header-end { justify-content: flex-end; }
    :host(:state(nav-center)) .header.has-nav .header-end ::slotted(*) { flex-shrink: 0; }
    :host(:state(nav-center)) .header.has-nav .nav { flex: none; margin-inline-start: 0; }
    /* Without header-end content an empty track of the same width keeps the nav in the middle. */
    :host(:state(nav-center)) .header.has-nav .header-inner.no-end::after { content: ""; flex: 1 1 0; }
    :host(:state(nav-center)) .nav-row .nav { justify-content: safe center; }
    .header-end { display: flex; align-items: center; gap: var(--_bk-shell-app-header-end-gap); flex: none; }
    /* A text with an ellipsis in the end region takes the free room, at most its own width. The region never gets
       narrower than its other items. So the text gives way first, and then the start region. */
    .header.end-text .header-end { flex: 1 1 auto; justify-content: flex-end; }
    .header.end-text .header-end ::slotted(*) { flex-shrink: 0; }
    .header.end-text .header-end ::slotted([overflow="ellipsis"]:not([data-header-priority])) { flex: 1 1 0; inline-size: 0; max-inline-size: max-content; }
    .header.end-text .header-start { flex: 0 1 auto; }
    .header.end-text .nav { flex-grow: 0; }
    /* Frameless buttons at the edges of the header: their icon or text lines up with the content of the page, not their
       box. The header has less padding on that side (not a negative margin: the header then does not overflow). */
    .header-inner { --_bk-shell-app-pull-end: var(--_bk-shell-app-end-pull, 0px); --_bk-shell-app-pull-start: 0px; }
    :host([search-open]) .header-inner { --_bk-shell-app-pull-end: var(--bk-button-padding-md, var(--bk-space-4)); }
    :host(:state(narrow)) .header-inner.has-toggle {
      --_bk-shell-app-pull-start: round(calc((var(--bk-button-height-md, var(--bk-control-md)) - var(--bk-control-icon-md)) / 2), 1px);
    }
    .toggle { flex: none; }

    .body {
      display: grid; grid-template-columns: var(--_bk-shell-app-sw) minmax(0, 1fr) auto; align-items: start;
      max-width: var(--bk-app-frame-width); width: 100%; margin-inline: auto;
      /* The screen without header and status bar: what sidebar and aside fill, and the least the content takes. */
      --_bk-shell-app-area: calc(var(--_bk-shell-app-vh) - var(--_bk-shell-app-top) - var(--_bk-shell-app-bottom));
      transition: grid-template-columns var(--bk-duration) var(--bk-ease);
      position: relative; isolation: isolate;
    }
    /*
     * The frame (header, sidebar and the ground under the content) in its own colour scheme: --bk-app-frame-scheme
     * (dark or light; unset: the scheme of the page). The tokens resolve light-dark() where an element uses them, so
     * the regions and everything in their slots follow the scheme of the region. The regions set the text colour again,
     * because an inherited colour is already resolved. The ground lies under the corner of a raised content region.
     */
    .header, .sidebar, .body::before, bk-drawer.start:not(.nav-panel-drawer) { color-scheme: var(--bk-app-frame-scheme, inherit); }
    .header, .sidebar { color: var(--bk-text); }
    .body::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: var(--_bk-shell-app-bg); }
    /* Without a sidebar the body runs edge to edge: sections and the page width hold the content. */
    .body.no-sidebar { grid-template-columns: minmax(0, 1fr) auto; max-width: none; --_bk-shell-app-main-inline-start: var(--_bk-shell-app-main-inline); }
    /* The navigation panel is one more column between the sidebar and the content. */
    .body.has-nav-panel { grid-template-columns: var(--_bk-shell-app-sw) auto minmax(0, 1fr) auto; }
    .body.no-sidebar.has-nav-panel { grid-template-columns: auto minmax(0, 1fr) auto; }
    .nav-panel {
      position: sticky; top: var(--_bk-shell-app-top); height: var(--_bk-shell-app-area); overflow: hidden;
      display: flex; flex-direction: column; width: var(--_bk-shell-app-npw);
      min-width: var(--bk-app-nav-panel-min, 200px); max-width: var(--bk-app-nav-panel-max, 480px);
      background: var(--bk-app-nav-panel-bg, var(--bk-app-content-bg, var(--_bk-shell-app-bg)));
      border-start-start-radius: var(--bk-app-content-radius, 0px);
      /* The line after the panel is its drag edge: it stays visible, also where the sidebar has no line. */
      border-inline-end: var(--bk-border-width) solid var(--bk-app-nav-panel-border, var(--bk-line));
    }
    /* The panel is a part of the work area: the corner of the content moves to the panel. */
    .body.has-nav-panel .content { border-start-start-radius: 0; }
    /* The panel in it (a bk-panel with a tree) fills the column and scrolls its own body. */
    .nav-panel ::slotted(*), .nav-panel-body ::slotted(*) { flex: 1; min-height: 0; }
    .nav-panel-body { display: flex; flex-direction: column; }

    .sidebar, .aside, .resize {
      position: sticky; top: var(--_bk-shell-app-top); height: var(--_bk-shell-app-area);
      overflow-x: hidden; overscroll-behavior: contain;
    }
    /* A brand lines up with the nav below it: the mark sits over the icons. */
    .sidebar, bk-drawer.start {
      --bk-nav-rail-size: var(--_bk-shell-app-rail-box);
      --bk-brand-mark-box: var(--_bk-shell-app-rail-box);
    }
    .sidebar {
      display: flex; flex-direction: column; padding-inline-start: var(--bk-safe-start);
      /* The ground of the frame under the background of the sidebar: it follows the scheme of the frame. */
      background: linear-gradient(var(--bk-app-sidebar-bg), var(--bk-app-sidebar-bg)), var(--_bk-shell-app-bg);
      border-inline-end: var(--bk-border-width) solid var(--_bk-shell-app-sidebar-border);
    }
    .sidebar-header { flex: none; display: flex; align-items: center; min-height: var(--_bk-shell-app-hh); padding: var(--_bk-shell-app-band-pad) var(--_bk-shell-app-pad); }
    /* header-placement="sidebar": the header content at the top of the sidebar. The brand and header-end form the first row,
       the search a row of its own in the full width. The rail hides the field and header-end and shows a search icon. */
    .drawer-head.head { flex-wrap: wrap; column-gap: var(--_bk-shell-app-header-gap); row-gap: var(--_bk-shell-app-band-pad); }
    .sidebar-header.head { flex-wrap: wrap; column-gap: var(--_bk-shell-app-header-gap); row-gap: var(--_bk-shell-app-band-pad); }
    .head ::slotted(:is(${O(Qa)})) { order: 1; flex: 1 1 100%; min-inline-size: 0; }
    .head ::slotted([slot="header-end"]:not(${O(Qa)})) { flex: none; }
    .head ::slotted([slot="header-end"][overflow="ellipsis"]) { flex: 0 1 auto; min-inline-size: 0; }
    .head-gap { flex: 1 0 0; }
    /* The search icon of the rail is a row under the brand row: it starts where the field starts in the expanded sidebar. */
    .rail-search-row { flex: none; display: flex; padding: 0 var(--_bk-shell-app-pad) var(--_bk-shell-app-band-pad); }
    .rail-search { flex: none; inline-size: var(--_bk-shell-app-rail-box); }
    :host([sidebar-collapsed]:not(:state(narrow))) .head ::slotted(:is(${O(Qa)})),
    :host([sidebar-collapsed]:not(:state(narrow))) .head :is(slot[name="header-end"], .head-gap) { display: none; }
    .sidebar-scroll { position: relative; flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; padding: var(--_bk-shell-app-pad); display: flex; flex-direction: column; }
    /* Expanded, the scroll bar's room is always kept and taken from the end padding: the items don't move when the list
       starts to scroll, and stand as far from the sidebar's end as from its start. (--_bk-shell-app-sbw is measured.) */
    :host(:not([sidebar-collapsed])) .sidebar-scroll, :host(:state(narrow)) .sidebar-scroll {
      scrollbar-gutter: stable; padding-inline-end: max(0px, calc(var(--_bk-shell-app-pad) - var(--_bk-shell-app-sbw, 0px)));
    }
    /* It stands in the gutter beside the page, so it shows while the pointer or the focus is in the sidebar. */
    @media (hover: hover) {
      :host(:not([sidebar-collapsed])) .sidebar-scroll:not(:hover):not(:focus-within) { scrollbar-color: transparent transparent; }
    }
    .sidebar-header:not([hidden]) + .sidebar-scroll, .rail-search-row + .sidebar-scroll { padding-top: 0; }
    .sidebar-footer { flex: none; padding: var(--_bk-shell-app-bar-padding-block) var(--_bk-shell-app-pad); border-block-start: var(--bk-border-width) solid var(--_bk-shell-app-sidebar-border); }
    .sidebar-toggle { flex: none; display: flex; padding: var(--_bk-shell-app-bar-padding-block) var(--_bk-shell-app-pad); }
    /* The own toggle is one more row of the footer: the gap of the nav items above it, no pad between them. */
    .sidebar-footer.joined { padding-block-end: 0; }
    .sidebar-footer:not([hidden]) + .sidebar-toggle { padding-block-start: var(--bk-nav-gap, var(--bk-row-spacing)); }
    .sidebar-footer ::slotted(bk-button[data-sidebar-toggle]) { margin-block-start: var(--_bk-shell-app-bar-padding-block); }
    .sidebar-toggle-button { flex: 1; min-width: 0; }
    :host([sidebar-collapsed]) .sidebar-toggle-button { flex: none; inline-size: var(--_bk-shell-app-rail-box); }

    .aside {
      width: calc(var(--_bk-shell-app-aw) + var(--bk-safe-end)); overflow-y: auto; padding: var(--_bk-shell-app-aside-padding); padding-inline-end: calc(var(--_bk-shell-app-aside-padding) + var(--bk-safe-end));
      background: var(--bk-app-aside-bg, var(--_bk-shell-app-bg));
      border-inline-start: var(--bk-border-width) solid var(--bk-app-aside-border, var(--bk-line));
    }
    :host([aside-resizable]) .aside { min-width: var(--_bk-shell-app-aside-min); max-width: var(--_bk-shell-app-aside-max); }
    /* The aside and its drag edge share the last column; the edge sits on the line, over the aside. */
    .aside, .aside-resize { grid-row: 1; grid-column: -2 / -1; }
    /* The navigation panel and its drag edge share the column after the sidebar; the edge sits on the line after the panel. */
    .nav-panel, .nav-panel-resize { grid-row: 1; grid-column: 2; }
    .no-sidebar :is(.nav-panel, .nav-panel-resize) { grid-column: 1; }
    /* Over the sticky parts of the content, which can touch the edge (the header of a pane, a band). The body is a
       stacking context, so the edge stays below the header of the app. */
    .resize {
      z-index: calc(var(--bk-z-sticky) + 1); width: var(--bk-space-2);
      overflow: visible; cursor: col-resize; touch-action: none; outline: none;
    }
    .aside-resize { justify-self: start; translate: -50% 0; }
    .aside-resize:dir(rtl) { translate: 50% 0; }
    .nav-panel-resize { justify-self: end; translate: 50% 0; }
    .nav-panel-resize:dir(rtl) { translate: -50% 0; }
    /* The line lights up over the aside's border: after a short delay on hover, at once while dragging or focused. */
    .resize::after {
      content: ""; position: absolute; inset-block: 0; left: 50%; width: var(--bk-border-width); translate: -50% 0;
      transition: background-color var(--bk-duration-fast) var(--bk-ease), width var(--bk-duration-fast) var(--bk-ease);
    }
    @media (hover: hover) {
      .resize:hover::after { transition-delay: 150ms; background: var(--bk-accent-solid); width: calc(3 * var(--bk-border-width)); }
    }
    .resize:focus-visible::after, :host([resizing]) .resize::after { background: var(--bk-accent-solid); width: calc(3 * var(--bk-border-width)); }
    :host([resizing]) { cursor: col-resize; user-select: none; -webkit-user-select: none; }
    :host([resizing]) ::slotted(*) { pointer-events: none; }

    /* Flat by default; an app that sets its work area apart (the backend of a CMS) gives it a background and a corner. */
    .content {
      min-width: 0; min-height: var(--_bk-shell-app-area); display: flex; flex-direction: column;
      --bk-ground: var(--bk-app-content-bg, var(--_bk-shell-app-bg));
      background: var(--bk-app-content-bg, var(--_bk-shell-app-bg)); border-start-start-radius: var(--bk-app-content-radius, 0px);
    }
    main { flex: 1; padding: var(--_bk-shell-app-main-start) var(--_bk-shell-app-main-inline) var(--_bk-shell-app-main-end); padding-inline-start: var(--_bk-shell-app-main-inline-start); scroll-margin-top: var(--bk-shell-app-sticky-top); outline: none; min-width: 0; }
    .main-inner { max-width: var(--bk-width-page); margin-inline: auto; }
    /* Where the page touches a screen edge it keeps clear of the notch (landscape) and the home bar. */
    .body:not(.has-aside) main { padding-inline-end: max(var(--_bk-shell-app-main-inline), var(--bk-safe-end)); }
    .body.no-header { padding-block-start: var(--bk-safe-top); }
    .body.no-sidebar main { padding-inline-start: max(var(--_bk-shell-app-main-inline-start), var(--bk-safe-start)); }
    .content.edge { padding-block-end: var(--bk-safe-bottom); }
    :host([transitions]) main { view-transition-name: bk-content; }
    /* The page's own stack separates page parts (header, toolbar, cards) as components; stacks inside it keep the flow. */
    :host(:not(:state(workspace))) .main-inner ::slotted(bk-stack) { gap: var(--_bk-shell-app-page-gap); }
    /* A page of sections: each section runs edge to edge and holds its content in its width, with the
       page padding beside it (like the footer). <main> adds no padding and no page width. */
    :host(:state(sections)) main { padding: 0; }
    /* Columns that flow in the document have their own padding: <main> adds no padding and no page width. */
    :host(:state(flow)) main { padding: 0; }
    :host(:state(flow)) .main-inner { max-width: none; }
    :host(:state(sections)) .main-inner { max-width: none; }
    :host(:state(sections)) .main-inner ::slotted(bk-page-section) { --bk-page-section-padding-inline: max(var(--_bk-shell-app-main-inline), var(--bk-safe-start), var(--bk-safe-end)); }
    :host(:state(sections)) .main-inner ::slotted(bk-page-hero) { --bk-page-hero-padding-inline: max(var(--_bk-shell-app-main-inline), var(--bk-safe-start), var(--bk-safe-end)); }
    /* The footer is a bk-page-footer or sections (bk-page-section), each a band of its own with the footer's line and spacing.
       Other content gets the same as one band in the page padding. */
    .footer-inner {
      display: flex; flex-direction: column;
      --bk-page-section-border: var(--bk-border-width) solid var(--bk-app-footer-border, var(--bk-line));
      --bk-page-section-padding-inline: max(var(--bk-app-footer-padding-inline, var(--_bk-shell-app-main-inline)), var(--bk-safe-start), var(--bk-safe-end));
    }
    .footer-inner ::slotted(:not(bk-page-section, bk-page-footer)) {
      padding: var(--_bk-shell-app-footer-padding-block) max(var(--bk-app-footer-padding-inline, var(--_bk-shell-app-main-inline)), var(--bk-safe-end)) var(--_bk-shell-app-footer-padding-block) max(var(--bk-app-footer-padding-inline, var(--_bk-shell-app-main-inline)), var(--bk-safe-start));
      border-block-start: var(--bk-page-section-border);
    }
    :host(:state(workspace)) .footer { flex: none; }
    .footer.edge { padding-block-end: var(--bk-safe-bottom); }
    .footer {
      background: var(--bk-app-footer-bg, transparent);
      font-size: var(--_bk-shell-app-bar-font-size); color: var(--bk-app-bar-fg, var(--bk-text-muted));
    }
    .statusbar {
      position: sticky; bottom: calc(var(--_bk-shell-app-bottom-nav, 0px) + var(--bk-keyboard-inset)); z-index: var(--bk-z-sticky); display: flex; align-items: center; gap: var(--_bk-shell-app-statusbar-gap);
      padding: var(--_bk-shell-app-bar-padding-block) max(var(--_bk-shell-app-statusbar-padding-inline), var(--bk-safe-end)) var(--_bk-shell-app-bar-padding-block) max(var(--_bk-shell-app-statusbar-padding-inline), var(--bk-safe-start));
      background: var(--bk-app-statusbar-bg, var(--_bk-shell-app-bg)); border-block-start: var(--bk-border-width) solid var(--_bk-shell-app-statusbar-border);
      font-size: var(--_bk-shell-app-bar-font-size); color: var(--bk-app-bar-fg, var(--bk-text-muted));
      /* A bk-bar in the status bar keeps its facts as far apart as the bar keeps its items. */
      --bk-bar-gap: var(--_bk-shell-app-statusbar-gap);
    }

    /* Bottom navigation: the items of the nav as a bar at the foot of the screen, icon over label, as wide as each other. It sits below
       the status bar, which stands above it while both stick to the viewport. It keeps clear of the home bar of a phone. */
    .bottom-nav {
      position: sticky; bottom: var(--bk-keyboard-inset); z-index: var(--bk-z-sticky);
      padding-block-end: var(--bk-safe-bottom); padding-inline: var(--bk-safe-start) var(--bk-safe-end);
      background: var(--bk-app-bottom-nav-bg, var(--bk-app-statusbar-bg, var(--_bk-shell-app-bg)));
      border-block-start: var(--bk-border-width) solid var(--bk-app-bottom-nav-border, var(--_bk-shell-app-statusbar-border));
    }
    .statusbar.edge { padding-block-end: calc(var(--_bk-shell-app-bar-padding-block) + var(--bk-safe-bottom)); }
    .bottom-list { display: flex; margin: 0; padding: 0; list-style: none; }
    .bottom-list li { flex: 1 1 0; min-width: 0; display: flex; }
    .bn-item {
      --_bk-interactive-hover: var(--bk-app-bottom-nav-hover, var(--bk-hover)); --_bk-interactive-pressed: var(--bk-app-bottom-nav-pressed, var(--bk-pressed)); --_bk-interactive-focus-offset: var(--bk-focus-offset-inset);
      flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--bk-app-bottom-nav-gap, var(--bk-space-0));
      min-block-size: var(--bk-app-bottom-nav-height, calc(var(--bk-icon-lg) + 1.4 * var(--bk-text-xs) + 2 * var(--bk-space-2)));
      padding: var(--bk-space-1) var(--bk-space-1); border: 0; border-radius: 0; background: transparent; font: inherit; text-decoration: none;
      color: var(--bk-app-bottom-nav-fg, var(--bk-nav-item-fg, var(--bk-text-muted)));
    }
    .bn-icon { position: relative; display: inline-flex; --bk-icon-size: var(--bk-app-bottom-nav-icon-size, var(--bk-icon-md)); }
    .bn-label {
      max-inline-size: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; line-height: 1.4;
      font-size: var(--bk-app-bottom-nav-font-size, var(--bk-text-xs)); font-weight: var(--bk-weight-medium);
    }
    .bn-count { position: absolute; inset-block-start: calc(-1 * var(--bk-space-1)); inset-inline-start: 60%; }
    .bn-item[aria-current="page"] { color: var(--bk-app-bottom-nav-current-fg, var(--bk-nav-item-current-icon-color, var(--bk-accent-text))); }
    .bn-item[aria-current="page"] .bn-label { font-weight: var(--bk-weight-semibold); }
    .bn-item:disabled, .bn-item[aria-disabled="true"] { opacity: var(--bk-disabled-opacity); }
    @media (forced-colors: active) { .bottom-nav { border-color: CanvasText; } .bn-item[aria-current="page"] { color: Highlight; } }

    /* Workspace: the shell is the viewport, content scrolls inside */
    :host(:state(workspace)) { display: flex; flex-direction: column; height: var(--_bk-shell-app-vh); min-height: 0; overflow: hidden; }
    :host(:state(workspace)) .banner, :host(:state(workspace)) .header, :host(:state(workspace)) .statusbar, :host(:state(workspace)) .bottom-nav { flex: none; position: relative; }
    :host(:state(workspace)) .body { flex: 1; min-height: 0; align-items: stretch; grid-template-rows: minmax(0, 1fr); }
    :host(:state(workspace)) .sidebar, :host(:state(workspace)) .nav-panel, :host(:state(workspace)) .aside, :host(:state(workspace)) .resize { position: relative; top: 0; height: auto; min-height: 0; }
    :host(:state(workspace)) .content { min-height: 0; overflow: hidden; }
    /* Scroll containers are also containing blocks: absolute content (sr-only text) must not escape them and scroll the page. */
    :host(:state(workspace)) main { position: relative; padding: 0; min-height: 0; display: flex; flex-direction: column; overflow: auto; }
    :host(:state(workspace)) .main-inner { max-width: none; margin: 0; flex: 1; min-height: 0; display: flex; flex-direction: column; }
    /* A bk-pane directly in the main content is the page: it fills <main> with the page padding and gap, its content scrolls inside. */
    /* Through the pane's tokens, so a pane may still set its own (a tool view edge to edge: --bk-pane-padding: 0). */
    :host(:state(workspace)) .main-inner ::slotted(bk-pane) { flex: 1; min-height: 0; --bk-pane-padding: var(--_bk-shell-app-main-start) var(--_bk-shell-app-main-inline) var(--_bk-shell-app-main-end) var(--_bk-shell-app-main-inline-start); --bk-pane-gap: var(--_bk-shell-app-page-gap); --bk-pane-content-width: var(--bk-width-page); --bk-pane-stack-gap: var(--_bk-shell-app-page-gap); }
    /* Split and columns fill <main> edge to edge. */
    :host(:state(workspace)) .main-inner ::slotted(bk-split), :host(:state(workspace)) .main-inner ::slotted(bk-columns) { flex: 1; min-height: 0; }
    /* A workspace is one flat surface: <main> has no page padding (also without a sidebar or an aside), and the panels
       of its split lie on the content ground, divided by the lines of the split. --bk-app-content-bg raises the whole
       content region; a panel of the app can still set its own --bk-panel-bg. */
    :host(:state(workspace)) .body main { padding: 0; }
    :host(:state(workspace)) .main-inner ::slotted(bk-split), :host(:state(workspace)) .main-inner ::slotted(bk-columns) {
      --bk-panel-bg: var(--bk-app-content-bg, var(--_bk-shell-app-bg));
    }

    /* Drawers: bk-drawer gives surface, motion and modality; here they have square corners and a line only towards the page. */
    /* A drawer loads late (narrow shell, aside overlay): until then its content stays out of view. */
    bk-drawer:not(:defined) { display: none; }
    bk-drawer { --bk-drawer-radius: 0px; --bk-drawer-size: min(var(--_bk-shell-app-drawer-width), calc(100vw - var(--bk-space-12))); }
    bk-drawer.end { --bk-drawer-size: min(var(--_bk-shell-app-aw), calc(100vw - var(--bk-space-12))); }
    bk-drawer::part(dialog) { border-width: 0; }
    bk-drawer.start::part(dialog) { border-inline-end-width: var(--bk-border-width); }
    bk-drawer.end::part(dialog) { border-inline-start-width: var(--bk-border-width); }
    .drawer-content { flex: 1; min-height: 0; display: flex; flex-direction: column; }
    .drawer-head { display: flex; align-items: center; gap: var(--bk-space-2); flex: none; min-height: var(--_bk-shell-app-hh); padding: var(--_bk-shell-app-band-pad) var(--_bk-shell-app-pad); }
    .drawer-head .grow { flex: 1; min-width: 0; display: flex; align-items: center; }
    .drawer-body { position: relative; flex: 1; overflow-y: auto; padding: 0 var(--_bk-shell-app-pad) var(--_bk-shell-app-pad); display: flex; flex-direction: column; gap: var(--_bk-shell-app-drawer-gap); }
    bk-drawer.end .drawer-head { padding-inline: var(--_bk-shell-app-aside-padding); }
    bk-drawer.end .drawer-body { padding: 0 var(--_bk-shell-app-aside-padding) var(--_bk-shell-app-aside-padding); }
    .drawer-footer { flex: none; padding: var(--_bk-shell-app-bar-padding-block) var(--_bk-shell-app-pad); border-block-start: var(--bk-border-width) solid var(--bk-layer-modal-border); }
    /* The rail and drawers clip: keyboard rings of their own buttons go inside */
    .sidebar bk-button, bk-drawer bk-button { --bk-button-focus-offset: var(--bk-focus-offset-inset); }
    /* busy: a bar along the top edge of the screen, above the header. It sticks like the header and takes no space
       (the negative margin). A stripe moves across it. */
    .busy {
      --_bk-shell-app-busy-h: var(--bk-progress-height, var(--bk-space-1));
      position: sticky; top: var(--bk-safe-top); z-index: calc(var(--bk-z-sticky) + 2);
      block-size: var(--_bk-shell-app-busy-h); margin-block-end: calc(-1 * var(--_bk-shell-app-busy-h));
      overflow: hidden; pointer-events: none;
    }
    .busy::before {
      content: ""; position: absolute; inset-block: 0; inset-inline-start: 0; inline-size: 40%;
      background: var(--bk-accent-solid); animation: bk-shell-app-busy 1.4s var(--bk-ease) infinite;
    }
    :host(:dir(rtl)) .busy::before { animation-name: bk-shell-app-busy-rtl; }
    @keyframes bk-shell-app-busy { from { translate: -100% 0; } to { translate: 250% 0; } }
    @keyframes bk-shell-app-busy-rtl { from { translate: 100% 0; } to { translate: -250% 0; } }
    @keyframes bk-shell-app-busy-fade { from { opacity: 0.35; } to { opacity: 1; } }
    @media (prefers-reduced-motion: reduce) {
      .busy::before, :host(:dir(rtl)) .busy::before { inline-size: 100%; translate: none; animation: bk-shell-app-busy-fade 1.2s var(--bk-ease) infinite alternate; }
    }
    @media (forced-colors: active) {
      .header, .sidebar, .sidebar-footer, .nav-panel, .aside, .statusbar, .footer-inner ::slotted(:not(bk-page-section, bk-page-footer)) { border-color: CanvasText; }
      .skip { border: var(--bk-border-width) solid CanvasText; }
      .busy::before { background: Highlight; }
    }

    /* Print: only the page itself. The frame (banner, header, sidebar, aside, status bar, bottom navigation) stays on screen. */
    @media print {
      :is([part="skip-link"], [part="busy"], [part="banner"], [part="header"], [part="sidebar"], [part="nav-panel"], [part="aside"], [part="aside-resize"], [part="nav-panel-resize"], [part="statusbar"], [part="bottom-nav"]) { display: none; }
      .shell, .body, .content, main { display: block; block-size: auto; min-block-size: 0; max-block-size: none; overflow: visible; }
    }
  `];t(e){return this.i18n.t(e)}has(e){return this.used.has(e)}get hasSidebar(){return bc.some(e=>this.has(e))}get hasDrawer(){return["nav","sidebar","sidebar-footer","drawer"].some(e=>this.has(e)&&!(e==="nav"&&this.navMoved))}get bottomNav(){return this.navPlacement==="bottom"&&this.narrow&&(this.has("nav")||this.has("sidebar"))}get bottomSource(){return this.has("nav")?"nav":"sidebar"}get navMoved(){return this.bottomNav&&this.has("nav")}get navRow(){return this.navPlacement==="below"&&!this.narrow&&this.has("nav")}get hasHeaderContent(){return(this.headerInSidebar?["nav"]:["header","nav","header-end"]).some(e=>this.has(e)&&!(e==="nav"&&this.navMoved))}get showHeader(){return this.hasHeaderContent||this.narrow&&this.hasDrawer}slotOf(e){return[...this.children].find(t=>t.contains(e))?.getAttribute("slot")??""}get placedToggles(){let e=[...T(this)?.querySelectorAll("[data-sidebar-toggle]")??[]];return{all:e,inHeader:e.some(t=>["header","nav","header-end"].includes(this.slotOf(t)))}}get searchElement(){return[...T(this)?.querySelectorAll("[data-header-search]")??[]].find(e=>uc.includes(this.slotOf(e)))??null}get hasSearch(){return!!this.searchElement}get searchSlot(){let e=this.searchElement;return e?this.slotOf(e):""}get searchField(){let e=this.searchElement;return e?e.matches(hi)?e:e.querySelector(hi):null}openSearch(){this.searchOpen=!0,this.updateComplete.then(()=>this.searchField?.focus())}onSearchShortcut=()=>{let e=this.searchField;if(!e||!this.isConnected)return!1;this.headerInSidebar&&this.sidebarCollapsed?this.searchFromRail():this.headerInDrawer?this.searchInDrawer():this.narrow?this.searchOpen?e.focus():this.openSearch():e.focus()};get headerInDrawer(){return this.headerPlacement==="sidebar"&&this.narrow&&this.hasSidebar}drawerSearch=!1;searchInDrawer=()=>{if(this.navigationOpen){this.searchField?.focus();return}this.drawerSearch=!0,this.showNavigation()};get headerInSidebar(){return this.headerPlacement==="sidebar"&&!this.narrow&&this.hasSidebar}get headSearch(){return this.searchElement??[...T(this)?.children??[]].find(e=>uc.includes(e.slot)&&e.matches(Qa))??null}searchFromRail=()=>{this.toggleSidebar(!1),this.updateComplete.then(()=>{let e=this.headSearch;(e?.matches(hi)?e:e?.querySelector(hi))?.focus()})};boundSearchKeys="";unbindSearch;bindSearchShortcut(){let e=this.isConnected&&this.hasSearch&&this.searchShortcut!=="none"?this.searchShortcut.trim():"";if(e===this.boundSearchKeys||(this.unbindSearch?.(),this.unbindSearch=void 0,this.boundSearchKeys=e,!e))return;let t=Wt([{id:mc,keys:e,label:this.t("searchShortcut"),global:!0}]),a=jt(mc,this.onSearchShortcut);this.unbindSearch=()=>{a(),t()}}closeSearch(e){let t=this.searchField;e&&t&&t.value&&(t.value="",t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))),this.searchOpen=!1,this.updateComplete.then(()=>this.renderRoot.querySelector(".search-toggle")?.focus())}onHeaderKeydown=e=>{e.key!=="Escape"||e.defaultPrevented||!this.searchOpen||(e.preventDefault(),this.closeSearch(!0))};get asideVisible(){return this.asideOverlay?this.asideDrawerOpen:this.asideOpen}onResize=e=>{for(let t of e){if(t.target===this){let i=t.contentBoxSize?.[0]?.inlineSize??t.contentRect.width;if(i<=0)continue;this.width=i,this.applyWidth();continue}if(t.target.classList.contains("bottom-nav")){let i=Math.round(t.borderBoxSize?.[0]?.blockSize??t.contentRect.height);cancelAnimationFrame(this.barFrame),this.barFrame=requestAnimationFrame(()=>this.bottomNavHeight=i);continue}if(!t.target.classList.contains("statusbar")){let i=this.fitSizes.get(t.target),o=t.borderBoxSize?.[0]?.inlineSize??t.contentRect.width;i!==void 0&&o<i-1&&!this.gaveWay.has(t.target)&&this.resetFit(),cancelAnimationFrame(this.fitFrame),this.fitFrame=requestAnimationFrame(()=>this.applyWidth());continue}let a=Math.round(t.borderBoxSize?.[0]?.blockSize??t.contentRect.height);cancelAnimationFrame(this.sizeFrame),this.sizeFrame=requestAnimationFrame(()=>this.statusbarHeight=a)}};sizeFrame=0;barFrame=0;fitFrame=0;width=0;navFitsFrom=0;centerFitsFrom=0;fitSizes=new WeakMap;watched=[];resets={count:0,since:0};gaveWay=new Set;get headerSlots(){return this.headerInSidebar?["nav"]:this.brandInHeader?["sidebar-header","nav","header-end"]:["header","nav","header-end"]}get optionalItems(){let e=this.headerSlots;return[...T(this)?.querySelectorAll("[data-header-priority]")??[]].filter(t=>e.includes(this.slotOf(t))).map((t,a)=>({el:t,i:a,p:Number(t.dataset.headerPriority)||1})).sort((t,a)=>t.p-a.p||a.i-t.i).map(t=>t.el)}regionOverflow(e){if(!e||e.hidden)return 0;let t=[...e.querySelectorAll("slot")].flatMap(s=>s.assignedElements()),a=t.map(s=>s.getBoundingClientRect().width).filter(s=>s>0),i=parseFloat(getComputedStyle(e).columnGap)||0,o=a.reduce((s,l)=>s+l,0)+i*Math.max(0,a.length-1)-e.clientWidth;return t.some(s=>s.truncated===!0)&&(o=Math.max(o,2)),o}headerOverflow(){let e=this.renderRoot.querySelector(".header-inner");if(!e)return 0;let t=this.regionOverflow(e.querySelector(".header-start")),a=e.querySelector(".nav"),i=a?a.scrollWidth-a.clientWidth:0,o=[...e.children].filter(f=>!f.hidden).at(-1)?.getBoundingClientRect(),s=e.getBoundingClientRect(),l=getComputedStyle(e),d=parseFloat(l.paddingInlineEnd)||0,h=o?l.direction==="rtl"?s.left+d-o.left:o.right-(s.right-d):0,p=e.querySelector(".header-end.search"),u=p&&!this.narrow?this.regionOverflow(p):0;return Math.max(h,Math.max(0,t)+Math.max(0,i)+Math.max(0,u))}navRowOverflow(){let e=this.renderRoot.querySelector(".nav-row .nav");return e?e.scrollWidth-e.clientWidth:0}centerOverflow(){let e=this.renderRoot.querySelector(".header-inner");return e?Math.max(this.regionOverflow(e.querySelector(".header-start")),this.regionOverflow(e.querySelector(".header-end"))):0}isContentChange(e){return e.some(t=>!(t.target instanceof Element?t.target:t.target.parentElement)?.closest("[data-sidebar-toggle]"))}resetFit(){let e=performance.now();e-this.resets.since>1e3&&(this.resets={count:0,since:e}),!(++this.resets.count>8)&&(this.navFitsFrom=0,this.centerFitsFrom=0,this.fitSizes=new WeakMap)}recordFit(){let e=this.searchElement;for(let t of this.children)!["header","header-end"].includes(t.getAttribute("slot")??"")||t===e||t.matches(Qa)||this.fitSizes.set(t,t.getBoundingClientRect().width)}showGaveWay(){for(let e of this.gaveWay)e.hidden=!1;this.gaveWay.clear(),this.headerContent.takeRecords()}fitHeader(){this.isContentChange(this.headerContent.takeRecords())&&this.resetFit(),this.showGaveWay();let e=!!this.renderRoot.querySelector(".nav-row"),t=this.optionalItems.filter(i=>!i.hidden),a=this.renderRoot.querySelector(".header-inner");t.length&&a?.classList.add("fit");for(let i of t)(e&&this.slotOf(i)==="nav"?this.navRowOverflow():this.headerOverflow())<=1||(i.hidden=!0,this.gaveWay.add(i));a?.classList.remove("fit"),this.headerContent.takeRecords()}applyWidth(){if(!this.width)return;this.isContentChange(this.headerContent.takeRecords())&&this.resetFit();let e=this.renderRoot.querySelector(".header-inner"),t=this.renderRoot.querySelector(".header .nav"),a=!!this.renderRoot.querySelector(".nav-row"),i=!!e&&e.getBoundingClientRect().width<this.width-1,s=(this.has("nav")?getComputedStyle(this).getPropertyValue("--bk-app-nav-align").trim():"")==="center"&&(a||this.width>=this.centerFitsFrom);if(this.setState("nav-center",s),s&&t&&!a){this.showGaveWay();let p=this.centerOverflow();p>1&&(this.centerFitsFrom=i?1/0:Math.ceil(this.width+2*p),this.recordFit(),s=!1,this.setState("nav-center",!1))}s&&t&&!a||this.fitHeader();let l=t?a?this.navRowOverflow():this.headerOverflow():0;t&&l>1&&(this.navFitsFrom=i?1/0:Math.ceil(this.width+l),this.recordFit()),this.readBreakpoints();let d=this.width<Math.max(this.breakpointPx,this.navFitsFrom),h=this.width<this.asidePx;d!==this.narrow&&(this.narrow=d),h!==this.asideOverlay&&(this.asideOverlay=h)}toggleSidebar(e){let t=e??!this.sidebarCollapsed;t!==this.sidebarCollapsed&&(this.sidebarCollapsed=t,this.fireToggle("sidebar"))}toggleAside(e){if(this.asideOverlay){let t=e??!this.asideDrawerOpen;if(t===this.asideDrawerOpen)return;this.asideDrawerOpen=t}else{let t=e??!this.asideOpen;if(t===this.asideOpen)return;this.asideOpen=t}this.fireToggle("aside")}toggleNavPanel(e){if(this.narrow){let t=e??!this.navPanelDrawerOpen;if(t===this.navPanelDrawerOpen)return;this.navPanelDrawerOpen=t}else{let t=!(e??this.navPanelCollapsed);if(t===this.navPanelCollapsed)return;this.navPanelCollapsed=t}this.fireToggle("nav-panel")}showNavigation(){this.narrow&&(this.navigationOpen=!0)}hideNavigation(){this.navigationOpen=!1}fireToggle(e){let t=e==="sidebar"?!this.sidebarCollapsed:e==="nav-panel"?this.narrow?this.navPanelDrawerOpen:!this.navPanelCollapsed:this.asideVisible;this.dispatchEvent(new Hs(e,t))}get drawers(){return this.narrow||this.asideOverlay}breakpointPx=900;asidePx=1200;readBreakpoints(){let e=(t,a,i)=>t==="none"?0:Mr(this,Zl(t)?`--bk-breakpoint-${t}`:`var(${a}, ${i}px)`,i);this.breakpointPx=e(this.breakpoint,"--bk-app-breakpoint",900),this.asidePx=e(this.asideBreakpoint,"--bk-app-aside-breakpoint",1200)}willUpdate(e){if(super.willUpdate(e),!this.hasUpdated&&!!1&&this.isConnected){let u=this.clientWidth;u>0&&(this.width=u,this.readBreakpoints(),this.narrow=u<this.breakpointPx,this.asideOverlay=u<this.asidePx)}this.loader.set(this.busy),this.loader.visible&&!this.busyShown&&K(this.busyLabel||this.t("loading")),this.busyShown=this.loader.visible,this.drawers&&cc.start();let t=new Set,a=!1,i=!1,o=0,s=!1,l;for(let u of T(this)?.childNodes??[])if(u instanceof Element){this.childAttrs$.observe(u,{attributes:!0,attributeFilter:["slot","mode","variant","size"]});let f=u.getAttribute("slot")||"default";if(t.add(f),f==="header-end"&&!u.hasAttribute("hidden")&&(l=u),f!=="default"||xm.has(u.localName))continue;u.localName==="bk-columns"&&!["split","stack"].includes(u.getAttribute("mode")??"")?i=!0:wm.has(u.localName)&&(a=!0),ym.has(u.localName)?o++:s=!0}else u.nodeType===Node.TEXT_NODE&&u.textContent?.trim()&&(t.add("default"),s=!0);this.used=t,ae(this,{"--_bk-shell-app-end-pull":$m(l)}),a!==this.workspace&&(this.workspace=a),this.setState("sections",!a&&!s&&o>0),this.setState("flow",!a&&i),(e.has("breakpoint")||e.has("asideBreakpoint"))&&this.applyWidth(),!this.narrow&&this.navigationOpen&&(this.navigationOpen=!1),(!this.narrow||!this.hasSearch)&&this.searchOpen&&(this.searchOpen=!1);let d=T(this)?.querySelector("bk-page-header[snap]"),h=d?.headingText??"";h!==this.snapTitle&&(this.snapTitle=h);let p=!!d?.collapsed;p!==this.snapCollapsed&&(this.snapCollapsed=p),!this.asideOverlay&&this.asideDrawerOpen&&(this.asideDrawerOpen=!1),!this.narrow&&this.navPanelDrawerOpen&&(this.navPanelDrawerOpen=!1),this.setState("narrow",this.narrow),this.setState("aside-overlay",this.asideOverlay),this.setState("workspace",this.workspace)}setState(e,t){t?this.internals.states.add(e):this.internals.states.delete(e)}checkFlatSidebar(){let e=this.renderRoot.querySelector(".sidebar");if(!e)return;let t=getComputedStyle(e),a=parseFloat(t.borderInlineEndWidth)||0,i=t.borderInlineEndColor,o=a===0||i==="transparent"||/\/\s*0\)$|,\s*0\)$/.test(i);this.setState("flat-sidebar",o)}updated(e){this.checkFlatSidebar(),super.updated(e),this.measureScrollbar();for(let a of["sidebarCollapsed","asideOpen","navPanelCollapsed"])e.has(a)&&e.get(a)!==void 0&&!this.fromState.has(a)&&this.persisted[a].set(this[a]);this.fromState.clear(),this.syncNavs(),this.bindSearchShortcut(),e.has("narrow")&&e.get("narrow")!==void 0&&(this.fitHeader(),requestAnimationFrame(()=>this.applyWidth())),e.has("navPlacement")&&e.get("navPlacement")!==void 0&&this.refit(),e.has("headerPlacement")&&e.get("headerPlacement")!==void 0&&this.refit(),this.observeNav(),this.watchBottomItems(),this.observeStatusbar();let t=this.renderRoot.querySelector(".header .toggle");t&&B(t,this.narrow?{haspopup:"dialog",expanded:this.navigationOpen}:{haspopup:null,expanded:null}),this.asideTriggers=this.syncTriggers("data-aside-toggle",this.asideTriggers,this.has("aside")?{expanded:this.asideVisible,haspopup:this.asideOverlay?"dialog":null}:void 0),this.sidebarTriggers=this.syncTriggers("data-sidebar-toggle",this.sidebarTriggers,this.narrow?{expanded:this.navigationOpen,haspopup:"dialog"}:{expanded:!this.sidebarCollapsed,haspopup:null}),this.navPanelTriggers=this.syncTriggers("data-nav-panel-toggle",this.navPanelTriggers,this.has("nav-panel")?this.narrow?{expanded:this.navPanelDrawerOpen,haspopup:"dialog"}:{expanded:!this.navPanelCollapsed,haspopup:null}:void 0),this.syncToggleLook(),this.syncScrollPadding(),this.syncResize()}syncToggleLook(){let e=this.navPanelLook;for(let i of this.navPanelTriggers)i.localName==="bk-button"&&Object.assign(i,e),i.hidden=!this.has("nav-panel");let{icon:t,label:a}=this.toggleLook;for(let i of this.sidebarTriggers)i.localName==="bk-button"&&Object.assign(i,{icon:t,label:a}),i.localName==="bk-nav-item"&&(i.icon=t,i.textContent!==a&&(i.textContent=a)),i.hidden=this.narrow&&this.slotOf(i)==="sidebar-footer"}async getUpdateComplete(){let e=await super.getUpdateComplete();return this.drawers&&await cc.start(),this.edgeMoves.length&&await oi(),await Promise.all([...this.renderRoot.querySelectorAll("bk-drawer")].map(t=>t.updateComplete)),e}measureScrollbar(){let e=this.renderRoot.querySelector(".sidebar-scroll");if(!e||this.sidebarCollapsed&&!this.narrow)return;let t=e.offsetWidth-e.clientWidth;t>=0&&`${t}px`!==e.style.getPropertyValue("--_bk-shell-app-sbw")&&e.style.setProperty("--_bk-shell-app-sbw",`${t}px`)}firstUpdated(){this.observeStatusbar()}observeNav(){let e=this.renderRoot.querySelector(".header .nav");e&&this.resizeObserver?.observe(e);let t=this.headerSlots,a=[];for(let o of this.children){let s=o.getAttribute("slot")??"";s==="nav"?e?this.resizeObserver?.observe(o):this.resizeObserver?.unobserve(o):t.includes(s)?this.resizeObserver?.observe(o):this.resizeObserver?.unobserve(o),["header","nav","header-end"].includes(s)&&a.push(o)}if(a.length===this.watched.length&&a.every((o,s)=>o===this.watched[s]))return;let i=this.headerContent.takeRecords();this.headerContent.disconnect();for(let o of a)this.headerContent.observe(o,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["hidden"]});(this.watched.length||i.length)&&this.refit(),this.watched=a}headerContent=q(e=>{this.isContentChange(e)&&this.refit()});refit(){this.resetFit(),cancelAnimationFrame(this.fitFrame),this.fitFrame=requestAnimationFrame(()=>this.applyWidth())}observeStatusbar(){let e=this.renderRoot.querySelector(".statusbar");e&&this.resizeObserver?.observe(e);let t=this.renderRoot.querySelector(".bottom-nav");t?this.resizeObserver?.observe(t):this.bottomNavHeight&&(this.bottomNavHeight=0)}bottomItems=q(()=>this.requestUpdate());watchBottomItems(){if(this.bottomItems.disconnect(),!!this.bottomNav)for(let e of this.children)e.getAttribute("slot")===this.bottomSource&&this.bottomItems.observe(e,{subtree:!0,attributes:!0,childList:!0,characterData:!0})}bottomNavItems(){let e=[];for(let t of this.children){if(t.getAttribute("slot")!==this.bottomSource)continue;let a=t.matches("bk-nav-item")?[t]:[...t.querySelectorAll("bk-nav-item:not(bk-nav-group bk-nav-item)")];for(let i of a){let o=ce(i).replace(/\s+/g," ").trim();o&&e.push({el:i,label:o,icon:i.icon,href:i.href,target:i.target,rel:i.rel,count:i.count,current:i.current,disabled:i.disabled})}}return e.slice(0,5)}onBottomItem(e,t){t.href!==void 0&&(e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0||t.target==="_blank")||(e.preventDefault(),t.el.shadowRoot?.querySelector("[part=link]")?.click())}renderBottomNav(){let e=this.bottomNavItems();return n`<nav class="bottom-nav" part="bottom-nav" aria-label=${this.t("mainNavigation")}>
      <ul class="bottom-list">${e.map(t=>{let a=n`<span class="bn-icon">${t.icon?n`<bk-icon name=${t.icon}></bk-icon>`:c}${t.count!==void 0&&t.count!==""&&t.count!==0?n`<span class="count bn-count" part="bottom-nav-count">${t.count}</span>`:c}</span><span class="bn-label">${t.label}</span>`,i=t.current?"page":void 0;return n`<li>${t.href===void 0?n`<button type="button" class="bn-item interactive" part="bottom-nav-item" ?disabled=${t.disabled} aria-current=${k(i)} @click=${o=>this.onBottomItem(o,t)}>${a}</button>`:n`<a class="bn-item interactive" part="bottom-nav-item" href=${k(t.disabled?void 0:this.links.href(t.href))} target=${k(t.target)}
              rel=${k(t.rel??(t.target==="_blank"?"noopener noreferrer":void 0))} aria-disabled=${k(t.disabled?"true":void 0)}
              aria-current=${k(i)} @click=${o=>this.onBottomItem(o,t)}>${a}</a>`}</li>`})}</ul>
    </nav>`}syncNavs(){let e=this.sidebarCollapsed&&!this.narrow,t=this.renderRoot.querySelector(".sidebar-toggle-button");t&&(t.collapsed=e,B(t,{expanded:!this.sidebarCollapsed}));let a=this.renderRoot.querySelector(".rail-search");a&&(a.collapsed=!0);let i=this.headerPlacement==="sidebar";for(let o of this.children){let s=o.getAttribute("slot")??"",l=i&&s==="header";if(!hc.includes(s)&&!l)continue;let d=[...o.matches("bk-nav, bk-brand")?[o]:[],...o.querySelectorAll("bk-nav, bk-brand")];for(let h of d){if(l){h.localName==="bk-brand"&&(h.collapsed=e&&this.headerInSidebar);continue}h.localName==="bk-nav"&&(h.drawer=this.narrow),h.collapsed=e&&bc.includes(s)}}for(let o of this.children)o.localName==="bk-columns"&&!o.slot&&(o.narrow=this.narrow)}syncTriggers(e,t,a){let i=[...T(this)?.querySelectorAll(`[${e}]`)??[]];for(let o of t)i.includes(o)||B(o,{expanded:null,haspopup:null});if(a)for(let o of i)B(o,a);return i}onNavDrawerOpen(e){this.focusDrawer(e.currentTarget,()=>{if(this.drawerSearch)return this.drawerSearch=!1,this.searchField;for(let t of this.children){if(!hc.includes(t.getAttribute("slot")??""))continue;let a=t.matches("[current]")?t:t.querySelector("[current]");if(a instanceof HTMLElement)return a}return null}),Z(this,"open")}focusDrawer(e,t=()=>null){(t()??e.querySelector(".drawer-head bk-button"))?.focus()}onHostClick=e=>{let t=e.composedPath(),a=t.find(s=>s instanceof Element&&s.hasAttribute?.("data-aside-toggle"));a&&this.contains(a)&&this.toggleAside();let i=t.find(s=>s instanceof Element&&s.hasAttribute?.("data-nav-panel-toggle"));i&&this.contains(i)&&this.toggleNavPanel();let o=t.find(s=>s instanceof Element&&s.hasAttribute?.("data-sidebar-toggle"));!o||!this.contains(o)||(this.narrow?this.navigationOpen?this.hideNavigation():this.showNavigation():this.toggleSidebar())};onSkip(e){e.preventDefault(),this.renderRoot.querySelector("main")?.focus()}onHeaderToggle(){this.narrow?this.showNavigation():this.toggleSidebar()}onNavDrawerClick(e){e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0||e.composedPath().some(t=>t instanceof HTMLAnchorElement&&t.hasAttribute("href"))&&this.hideNavigation()}onNavDrawerClose(){this.drawerSearch=!1,this.navigationOpen&&(this.navigationOpen=!1),Z(this,"close")}onAsideDrawerClose(){this.asideDrawerOpen&&(this.asideDrawerOpen=!1,this.fireToggle("aside"))}get toggleLook(){return this.narrow?{icon:"menu",label:this.t("openNavigation")}:this.sidebarCollapsed?{icon:"sidebar-expand",label:this.t("expandSidebar")}:{icon:"sidebar-collapse",label:this.t("collapseSidebar")}}get navPanelLook(){return(this.narrow?this.navPanelDrawerOpen:!this.navPanelCollapsed)?{icon:"sidebar-collapse",label:this.t("hideNavPanel")}:{icon:"sidebar-expand",label:this.t("showNavPanel")}}get brandInHeader(){return this.narrow&&!this.has("header")&&this.has("sidebar-header")}get headerWidth(){return this.hasSidebar?"":this.workspace?"page-width":"page-width page"}renderHeader(){let e=this.placedToggles,t=this.narrow?this.hasDrawer&&!e.inHeader:this.hasSidebar&&!e.all.length,{icon:a,label:i}=this.toggleLook,o=!this.narrow&&this.has("nav"),s=this.navRow,l=this.narrow&&this.hasSearch,d=this.headerInDrawer,h=!this.headerInSidebar&&!(d&&this.navigationOpen),p=h?this.searchSlot:"",u=h&&this.has("header-end"),f=u&&[...T(this)?.children??[]].some(ht=>ht.matches('[slot="header-end"][overflow="ellipsis"]:not([data-header-priority])')),$=this.headerWidth,_=n`<div class="nav"><slot name="nav"></slot></div>`,R=l&&!this.searchOpen?n`<bk-button variant="ghost" class="search-toggle" part="search-toggle" icon="search" label=${this.t("openSearch")}
      aria-expanded="false" @click=${d?this.searchInDrawer:this.openSearch}></bk-button>`:c,z=l&&this.searchOpen?n`<bk-button variant="ghost" class="search-cancel" part="search-cancel" @click=${()=>this.closeSearch(!0)}>${this.t("cancel")}</bk-button>`:c,te=p!=="header-end";return n`<header class="header ${o&&!s?"has-nav":""} ${s?"has-row":""} ${p==="header-end"?"end-search":""} ${f?"end-text":""}" part="header" role="banner" @keydown=${this.onHeaderKeydown}>
      <div class="header-inner ${$} ${u?"":"no-end"} ${t?"has-toggle":""}">
        ${t?n`<bk-button variant="ghost" class="toggle" part="toggle" icon=${a} label=${i} @click=${this.onHeaderToggle}></bk-button>`:c}
        <div class="header-start ${p==="header"?"search":""}">${this.brandInHeader?n`<slot name="sidebar-header"></slot>`:h?n`<slot name="header"></slot>`:c}${this.snapTitle?n`<span class="title ${this.snapCollapsed?"shown":""}" part="title" aria-hidden="true">${this.snapTitle}</span>`:c}</div>
        ${te?R:c}
        ${te?z:c}
        ${o&&!s?_:c}
        <div class="header-end ${p==="header-end"?"search":""}" ?hidden=${!u}>${te?c:R}${h?n`<slot name="header-end"></slot>`:c}${te?c:z}</div>
      </div>
      ${s?n`<div class="nav-row ${$}">${_}</div>`:c}
      <div class="search-scopes" part="search-scopes" ?hidden=${!(l&&this.searchOpen&&this.has("search-scopes"))}><slot name="search-scopes"></slot></div>
    </header>`}renderSidebar(){let e=!this.hasHeaderContent&&!this.placedToggles.all.length,{icon:t,label:a}=this.toggleLook,i=this.headerInSidebar,o=this.has("sidebar-header")||i&&(this.has("header")||this.has("header-end")),s=i&&this.sidebarCollapsed&&!!this.headSearch;return n`<div class="sidebar" part="sidebar">
      <div class="sidebar-header ${i?"head":""}" role=${k(i&&!this.showHeader?"banner":void 0)} ?hidden=${!o}><slot name="sidebar-header"></slot>${i?n`<slot name="header"></slot>${this.has("header-end")?n`<span class="head-gap"></span>`:c}<slot name="header-end"></slot>`:c}</div>
      ${s?n`<div class="rail-search-row"><bk-nav-item class="rail-search" part="search-toggle" role="none" icon="search" @click=${this.searchFromRail}>${this.t("openSearch")}</bk-nav-item></div>`:c}
      <div class="sidebar-scroll"><slot name="sidebar"></slot></div>
      <div class="sidebar-footer ${e?"joined":""}" ?hidden=${!this.has("sidebar-footer")}><slot name="sidebar-footer"></slot></div>
      ${e?n`<div class="sidebar-toggle"><bk-nav-item class="sidebar-toggle-button" part="sidebar-toggle" role="none" icon=${t} @click=${()=>this.toggleSidebar()}>${a}</bk-nav-item></div>`:c}
    </div>`}renderNavDrawer(){let e=this.narrow,t=this.headerInDrawer&&this.navigationOpen;return n`<bk-drawer class="start" placement="start" bare exportparts="dialog:drawer" heading=${this.t("mainNavigation")} .open=${this.navigationOpen}
        @click=${this.onNavDrawerClick} @open=${this.onNavDrawerOpen} @close=${this.onNavDrawerClose}>
      <div class="drawer-content">
        ${t?n`<div class="drawer-head head"><slot name="sidebar-header"></slot><slot name="header"></slot><span class="head-gap"></span><slot name="header-end"></slot>
          <bk-button variant="ghost" icon="close" label=${this.t("closeNavigation")} @click=${()=>this.hideNavigation()}></bk-button>
        </div>`:n`<div class="drawer-head">
          <div class="grow">${e&&!this.brandInHeader?n`<slot name="sidebar-header"></slot>`:c}</div>
          <bk-button variant="ghost" icon="close" label=${this.t("closeNavigation")} @click=${()=>this.hideNavigation()}></bk-button>
        </div>`}
        <div class="drawer-body">${e?n`${this.navMoved?c:n`<slot name="nav"></slot>`}<slot name="sidebar"></slot><slot name="drawer"></slot>`:c}</div>
        <div class="drawer-footer" ?hidden=${!this.has("sidebar-footer")}>${e?n`<slot name="sidebar-footer"></slot>`:c}</div>
      </div>
    </bk-drawer>`}renderNavPanelDrawer(){return n`<bk-drawer class="start nav-panel-drawer" placement="start" bare exportparts="dialog:nav-panel-drawer" heading=${this.navPanelLabel||this.t("navPanel")}
        .open=${this.navPanelDrawerOpen} @click=${this.onNavPanelDrawerClick}
        @open=${e=>this.focusDrawer(e.currentTarget)} @close=${this.onNavPanelDrawerClose}>
      <div class="drawer-content">
        <div class="drawer-head"><div class="grow"></div>
          <bk-button variant="ghost" icon="close" label=${this.t("closePanel")} @click=${()=>this.toggleNavPanel(!1)}></bk-button>
        </div>
        <div class="drawer-body nav-panel-body">${this.narrow?n`<slot name="nav-panel"></slot>`:c}</div>
      </div>
    </bk-drawer>`}onNavPanelDrawerClick(e){e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0||e.composedPath().some(t=>t instanceof HTMLAnchorElement&&t.hasAttribute("href"))&&this.toggleNavPanel(!1)}onNavPanelDrawerClose(){this.navPanelDrawerOpen&&(this.navPanelDrawerOpen=!1,this.fireToggle("nav-panel"))}renderAsideDrawer(e){return n`<bk-drawer class="end" placement="end" bare exportparts="dialog:aside-drawer" heading=${e} .open=${this.asideDrawerOpen}
        @open=${t=>this.focusDrawer(t.currentTarget)} @close=${this.onAsideDrawerClose}>
      <div class="drawer-content">
        <div class="drawer-head"><div class="grow"></div>
          <bk-button variant="ghost" icon="close" label=${this.t("closePanel")} @click=${()=>this.toggleAside(!1)}></bk-button>
        </div>
        <div class="drawer-body">${this.asideOverlay?n`<slot name="aside"></slot>`:c}</div>
      </div>
    </bk-drawer>`}renderResize(e){let t=e==="aside"?this.asideResizeLabel||this.t("resizePanel"):this.t("resizeNavPanel");return n`<div class="resize ${e}-resize" part="${e}-resize" data-edge=${e} role="separator" tabindex="0" aria-orientation="vertical"
        aria-controls=${e} aria-label=${t}
        @pointerdown=${this.onResizeStart} @keydown=${this.onResizeKey} @click=${this.onResizeClick} @dblclick=${this.onResizeReset}><span class="bk-grip" aria-hidden="true"></span></div>`}edgeOf(e){return e.dataset.edge==="nav-panel"?"nav-panel":"aside"}widthOf(e){return e==="aside"?this.asideWidth:this.navPanelWidth}setWidthOf(e,t){e==="aside"?this.asideWidth=t:this.navPanelWidth=t}storeWidth(e){(e==="aside"?this.storedWidth:this.storedNavPanelWidth).set(this.widthOf(e))}limitsOf(e){let t=this.renderRoot.querySelector(e==="aside"?".aside":".nav-panel");if(!t)return null;let a=getComputedStyle(t),i=parseFloat(a.minWidth)||0,o=Math.max(i,parseFloat(a.maxWidth)||1/0);return{min:i,max:o,now:t.getBoundingClientRect().width}}emitResize(e,t){let a=l=>this.renderRoot.querySelector(l)?.getBoundingClientRect().width??0,i=this.getBoundingClientRect().width-a(".sidebar")-(e==="nav-panel"?a(".aside"):0),o=Math.max(i,t,1),s=Math.min(Math.max(t/o,0),1);M(this,"resize",{region:e,sizes:e==="aside"?[1-s,s]:[s,1-s]})}setWidth(e,t,a){let i=Math.round(Math.min(a.max,Math.max(a.min,t)));return i===this.widthOf(e)?!1:(this.setWidthOf(e,i),this.emitResize(e,i),!0)}onResizeStart(e){if(e.button!==0||this.dragging)return;let t=e.currentTarget,a=this.edgeOf(t),i=this.limitsOf(a);if(!i)return;e.preventDefault(),this.pressAt={x:e.clientX,y:e.clientY};let o=this.matches(":dir(rtl)"),s=(a==="aside"?-1:1)*(o?-1:1),l=this.widthOf(a),d=i.now,h=!0;try{t.setPointerCapture(e.pointerId)}catch{h=!1}let p=h?t:window;this.dragging=a,this.toggleAttribute("resizing",!0);let u=null,f=0,$=!1,_=()=>{f=0,!(u===null||$)&&(this.setWidth(a,d+s*(u-e.clientX),i),u=null)},R=ht=>{let Mn=ht;Mn.pointerId===e.pointerId&&(u=Mn.clientX,f||(f=requestAnimationFrame(_)))},z=()=>{this.dragging&&(p.removeEventListener("pointermove",R),p.removeEventListener("pointerup",z),p.removeEventListener("pointercancel",z),t.removeEventListener("lostpointercapture",z),window.removeEventListener("keydown",te,!0),f&&cancelAnimationFrame(f),$||_(),this.dragging=null,this.toggleAttribute("resizing",!1),!$&&this.widthOf(a)!==l&&this.storeWidth(a))},te=ht=>{ht.key==="Escape"&&(ht.preventDefault(),ht.stopPropagation(),$=!0,this.setWidthOf(a,l),this.emitResize(a,l??d),z(),h&&t.hasPointerCapture(e.pointerId)&&t.releasePointerCapture(e.pointerId))};p.addEventListener("pointermove",R,{passive:!0}),p.addEventListener("pointerup",z,{passive:!0}),p.addEventListener("pointercancel",z,{passive:!0}),h&&t.addEventListener("lostpointercapture",z,{once:!0}),window.addEventListener("keydown",te,!0)}stepsOf(e){let t=this.limitsOf(e),a=i=>()=>{let o=this.limitsOf(e);o&&this.setWidth(e,o.now+i*64,o)&&this.storeWidth(e)};return[{key:"wider",label:this.t("sizeWider"),disabled:!t||t.now>=t.max-.5,run:a(1)},{key:"narrower",label:this.t("sizeNarrower"),disabled:!t||t.now<=t.min+.5,run:a(-1)},{key:"reset",label:this.t("sizeReset"),divider:!0,disabled:this.widthOf(e)===void 0,run:()=>this.resetWidth(e)}]}openEdgeMenu(e,t){this.dragging||(this.edgeMenuLabel=e.getAttribute("aria-label")??"",this.edgeMoves=this.stepsOf(this.edgeOf(e)),aa(this,e,t))}onResizeClick(e){e.detail!==1||e.button!==0||this.dragging||Math.hypot(e.clientX-this.pressAt.x,e.clientY-this.pressAt.y)>4||this.openEdgeMenu(e.currentTarget,{x:e.clientX,y:e.clientY})}onResizeReset(e){this.resetWidth(this.edgeOf(e.currentTarget))}onResizeKey(e){if(this.dragging)return;let t=e.currentTarget,a=this.edgeOf(t);if(e.key==="ContextMenu"||e.key==="F10"&&e.shiftKey){e.preventDefault(),this.openEdgeMenu(t);return}if(e.key==="Enter"){e.preventDefault(),this.resetWidth(a);return}let i=this.limitsOf(a);if(!i)return;let o=this.matches(":dir(rtl)")?"ArrowRight":"ArrowLeft",s=o==="ArrowLeft"?"ArrowRight":"ArrowLeft",l=a==="aside"?o:s,d=a==="aside"?s:o,h=e.shiftKey?64:16,p;switch(e.key){case l:p=i.now+h;break;case d:p=i.now-h;break;case"Home":p=i.min;break;case"End":p=i.max;break;default:return}e.preventDefault(),this.setWidth(a,p,i)&&this.storeWidth(a)}resetWidth(e){this.widthOf(e)!==void 0&&(this.setWidthOf(e,void 0),this.storeWidth(e),this.updateComplete.then(()=>{let t=this.limitsOf(e)?.now;t&&this.emitResize(e,Math.round(t))}))}syncResize(){for(let e of this.renderRoot.querySelectorAll(".resize")){let t=this.edgeOf(e),a=this.widthOf(t);if(this.dragging===t&&a){e.setAttribute("aria-valuenow",String(a));continue}let i=this.limitsOf(t);i&&(e.setAttribute("aria-valuenow",String(Math.round(i.now))),e.setAttribute("aria-valuemin",String(Math.round(i.min))),e.setAttribute("aria-valuemax",String(Math.round(Math.min(i.max,1e6)))))}}render(){let e=!this.narrow&&this.hasSidebar,t=this.showHeader,a=this.asideLabel||this.t("sidePanel"),i=this.has("aside")&&!this.asideOverlay&&this.asideOpen,o=this.has("nav-panel")&&!this.narrow&&!this.navPanelCollapsed,s=t&&this.navRow?pc:"0px",l=t?"calc(var(--_bk-shell-app-hh) + var(--_bk-shell-app-nav-row) + var(--bk-safe-top))":"var(--bk-safe-top)",d=this.bottomNav?"":this.has("statusbar")?"statusbar":this.has("footer")?"footer":"content",h=n`<footer class="footer ${d==="footer"?"edge":""}" part="footer" role="contentinfo" ?hidden=${!this.has("footer")}><div class="footer-inner"><slot name="footer"></slot></div></footer>`,p={"--_bk-shell-app-nav-row":s,"--_bk-shell-app-top":l,"--_bk-shell-app-bottom":`${this.statusbarHeight+this.bottomNavHeight}px`,"--_bk-shell-app-bottom-nav":`${this.bottomNavHeight}px`,"--bk-shell-app-sticky-top":l,"--_bk-shell-app-aw":this.asideWidth?`${this.asideWidth}px`:"var(--bk-width-panel)","--_bk-shell-app-npw":this.navPanelWidth?`${this.navPanelWidth}px`:"var(--bk-app-nav-panel-width, var(--bk-width-sidebar))"};return n`<div class="shell" style=${G(p)}>
      <a class="skip" part="skip-link" href="#main" @click=${this.onSkip}>${this.skipLabel||this.t("skipToContent")}</a>
      ${this.loader.visible?n`<div class="busy" part="busy" aria-hidden="true"></div>`:c}
      <div class="banner ${this.headerWidth}" part="banner" ?hidden=${!this.has("banner")}><slot name="banner"></slot></div>
      ${t?this.renderHeader():c}
      <div class="body ${e?"":"no-sidebar"} ${o?"has-nav-panel":""} ${i?"has-aside":""} ${t||this.has("banner")?"":"no-header"}">
        ${e?this.renderSidebar():c}
        ${o?n`<div class="nav-panel" part="nav-panel" id="nav-panel"><slot name="nav-panel"></slot></div>${this.renderResize("nav-panel")}`:c}
        <div class="content ${d==="content"?"edge":""}" part="content">
          <main id="main" part="main" tabindex="-1" aria-busy=${this.busy?"true":c}><div class="main-inner"><slot></slot></div></main>
          ${h}
        </div>
        ${i?n`<aside class="aside" part="aside" id="aside" aria-label=${a}><slot name="aside"></slot></aside>`:c}
        ${i&&this.asideResizable?this.renderResize("aside"):c}
      </div>
      <div class="statusbar ${d==="statusbar"?"edge":""}" part="statusbar" ?hidden=${!this.has("statusbar")}><slot name="statusbar"></slot></div>
      ${this.bottomNav?this.renderBottomNav():c}
      ${this.renderNavDrawer()}
      ${this.has("aside")?this.renderAsideDrawer(a):c}
      ${this.has("nav-panel")?this.renderNavPanelDrawer():c}
      ${this.edgeMoves.length?ea(this.edgeMenuLabel,this.edgeMoves):c}
    </div>`}};g("bk-shell-app",Bs);var _m=new Set(["bk-card","bk-surface","bk-panel"]),Us=class extends w{static properties={align:{reflect:!0}};internals=this.attachInternals();content=q(()=>this.requestUpdate());connectedCallback(){super.connectedCallback(),this.content.observe(this,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:["hidden","slot"]})}disconnectedCallback(){super.disconnectedCallback(),this.content.disconnect()}willUpdate(){let e=[...T(this)?.children??[]].filter(a=>!a.hasAttribute("hidden")&&!(a.getAttribute("slot")??""));![...T(this)?.childNodes??[]].some(a=>a.nodeType===3&&!!a.textContent?.trim())&&e.length>0&&e.every(a=>_m.has(a.localName))?this.internals.states.add("containers"):this.internals.states.delete("containers")}static styles=[Ce,m`
    /* The align attribute is also a legacy HTML presentational hint that aligns text; only !important beats it. inherit = as if it weren't there. */
    :host { display: flex; flex-direction: column; gap: var(--bk-stack-gap, var(--bk-space-flow)); min-width: 0; text-align: inherit !important; align-items: var(--_bk-page-section-items, normal); }
    :host(:state(containers)) { gap: var(--bk-stack-gap, calc(2.5 * var(--bk-page-space, calc(var(--bk-space-components) / 2.5)))); }
    :host([hidden]) { display: none; }
    :host([align="start"]) { align-items: flex-start; }
    :host([align="center"]) { align-items: center; }
    :host([align="end"]) { align-items: flex-end; }
    /* A grid counts its columns from its width: it takes the whole width, also in a centred stack (a centred band). */
    ::slotted(bk-grid) { align-self: stretch; }
  `];render(){return n`<slot></slot>`}};g("bk-stack",Us);var Ws=class extends w{static properties={layer:{reflect:!0,useDefault:!0},padding:{reflect:!0,useDefault:!0},radius:{reflect:!0,useDefault:!0},bordered:{type:Boolean,reflect:!0},tone:{reflect:!0},layered:{type:Boolean,reflect:!0},selected:{type:Boolean,reflect:!0}};internals=this.attachInternals();constructor(){super(),this.layer="raised",this.padding="md",this.radius="lg",this.bordered=!1,this.layered=!1,this.selected=!1}static styles=[x,El,m`
    :host {
      display: block; min-width: 0; --_bk-table-container-edge: 0px;
      --_bk-surface-bg: var(--bk-layer-raised-bg); --_bk-surface-bd: var(--bk-layer-raised-border); --_bk-surface-sh: var(--bk-layer-raised-shadow);
      background: var(--bk-surface-bg, var(--_bk-surface-bg)); color: var(--bk-text);
      --bk-ground: var(--bk-surface-bg, var(--_bk-surface-bg)); --bk-ground-tint: transparent;
      border: var(--bk-border-width) solid var(--bk-surface-border, var(--_bk-surface-bd));
      box-shadow: var(--bk-surface-shadow, var(--_bk-surface-sh));
      border-radius: var(--bk-surface-radius, var(--_bk-surface-radius, var(--bk-radius-container, var(--bk-radius-lg))));
      /* The default padding comes from here, not from the parent: a private variable inherits into a nested surface. */
      --_bk-surface-pad: var(--bk-padding-container, var(--bk-space-4));
      padding: var(--bk-surface-padding, var(--_bk-surface-pad));
    }
    :host([padding="none"]) { --_bk-surface-pad: 0px; }
    :host([padding="sm"]) { --_bk-surface-pad: var(--bk-surface-padding-sm, var(--bk-space-3)); }
    :host([padding="lg"]) { --_bk-surface-pad: var(--bk-surface-padding-lg, var(--bk-space-6)); }
    :host([layer="base"]) { --_bk-surface-bg: var(--bk-layer-base-bg); --_bk-surface-bd: transparent; --_bk-surface-sh: none; }
    :host([layer="sunken"]) { --_bk-surface-bg: var(--bk-layer-sunken-bg); --_bk-surface-bd: transparent; --_bk-surface-sh: none; }
    :host([layer="sticky"]) { --_bk-surface-bg: var(--bk-layer-sticky-bg); --_bk-surface-bd: var(--bk-layer-sticky-border); --_bk-surface-sh: none; }
    :host([layer="overlay"]) { --_bk-surface-bg: var(--bk-layer-overlay-bg); --_bk-surface-bd: var(--bk-layer-overlay-border); --_bk-surface-sh: var(--bk-layer-overlay-shadow); }
    :host([layer="modal"]) { --_bk-surface-bg: var(--bk-layer-modal-bg); --_bk-surface-bd: var(--bk-layer-modal-border); --_bk-surface-sh: var(--bk-layer-modal-shadow); }
    :host([bordered]) { --_bk-surface-bd: var(--bk-layer-border); }
    /* One level up: the tokens re-derive on the host (scope root), so its own background is the new base. */
    :host([layered]) { --bk-level: 1; --_bk-surface-bg: var(--bk-layer-base-bg); }
    :host([tone="neutral"]) { --_bk-surface-soft: var(--bk-neutral-soft); --_bk-surface-solid: var(--bk-neutral-solid); }
    :host([tone="accent"]) { --_bk-surface-soft: var(--bk-accent-soft); --_bk-surface-solid: var(--bk-accent-solid); }
    :host([tone="info"]) { --_bk-surface-soft: var(--bk-info-soft); --_bk-surface-solid: var(--bk-info-solid); }
    :host([tone="success"]) { --_bk-surface-soft: var(--bk-success-soft); --_bk-surface-solid: var(--bk-success-solid); }
    :host([tone="warning"]) { --_bk-surface-soft: var(--bk-warning-soft); --_bk-surface-solid: var(--bk-warning-solid); }
    :host([tone="danger"]) { --_bk-surface-soft: var(--bk-danger-soft); --_bk-surface-solid: var(--bk-danger-solid); }
    :host([tone="attention"]) { --_bk-surface-soft: var(--bk-attention-soft); --_bk-surface-solid: var(--bk-attention-solid); }
    /* Tone: the tint lies over the layer background, so --bk-surface-bg stays the base. */
    :host([tone]) {
      background: linear-gradient(var(--bk-surface-tone-bg, var(--_bk-surface-soft)), var(--bk-surface-tone-bg, var(--_bk-surface-soft))), var(--bk-surface-bg, var(--_bk-surface-bg));
      border-color: var(--bk-surface-tone-border, color-mix(in oklab, var(--_bk-surface-solid) 22%, var(--bk-line)));
    }
    :host([selected]) {
      border-color: var(--bk-surface-selected-border, var(--bk-line-hover));
      box-shadow: var(--bk-surface-selected-ring, var(--bk-ring-focus)), var(--bk-surface-shadow, var(--_bk-surface-sh));
      transition: border-color var(--bk-duration-fast) var(--bk-ease), box-shadow var(--bk-duration-fast) var(--bk-ease);
    }
    :host([radius="none"]) { --_bk-surface-radius: 0; }
    :host([radius="sm"]) { --_bk-surface-radius: var(--bk-radius-sm); }
    :host([radius="md"]) { --_bk-surface-radius: var(--bk-radius-md); }
    :host([radius="xl"]) { --_bk-surface-radius: var(--bk-radius-xl); }
    :host([radius="full"]) { --_bk-surface-radius: var(--bk-radius-full); }
    @media (forced-colors: active) { :host { border-color: CanvasText; } :host([selected]) { border-color: Highlight; outline: var(--bk-border-width) solid Highlight; } }
    @media (prefers-reduced-motion: reduce) { :host { transition: none; } }
  `];willUpdate(e){e.has("layered")&&(this.layered?this.internals.states.add("bk-scope"):this.internals.states.delete("bk-scope"))}render(){return n`<slot></slot>`}};g("bk-surface",Ws);var na=1e3,bi=60*na,pi=60*bi,At=24*pi,Sm=7*At,fc=30.44*At,Tm=365.25*At;function Ks(){return globalThis.document?.documentElement.lang||"en"}function at(r){if(r==null||r==="")return;let e=r instanceof Date?r:new Date(typeof r=="string"&&/^\d+$/.test(r)?Number(r):r);return Number.isNaN(e.getTime())?void 0:e}var Cm=(r,e,t)=>Ka(`rtf|${r}|${e}|${t}`,()=>new Intl.RelativeTimeFormat(r,{numeric:e,style:t}));function Zs(r){let e=Math.abs(r),t=(a,i)=>({value:Math.round(r/a)||0,unit:i});return e<45*na?{value:Math.round(r/na)||0,unit:"second"}:e<45*bi?t(bi,"minute"):e<22*pi?t(pi,"hour"):e<6.5*At?t(At,"day"):e<26*At?t(Sm,"week"):e<11*fc?t(fc,"month"):t(Tm,"year")}function kc(r,e={}){let t=at(r);if(!t)return"";let a=e.numeric??"auto",i=t.getTime()-(e.now??Date.now()),{value:o,unit:s}=Zs(i);return s==="second"&&a==="auto"&&(o=0),Cm(e.locale??Ks(),a,e.style??"long").format(o,s)}var js=[["days",At],["hours",pi],["minutes",bi],["seconds",na]];function vc(r,e={}){if(!Number.isFinite(r))return"";let t=e.locale??Ks(),a=e.style??"short",i=Math.round(Math.abs(r)/na)*na,o={};if(a==="digital")for(let[h,p]of js.slice(1))o[h]=Math.floor(i/p),i-=o[h]*p;else{let h=Math.max(1,e.units??2),p=js.findIndex(([,u])=>i>=u);if(p<0)o.seconds=0;else for(let[u,f]of js.slice(p,p+h)){let $=Math.floor(i/f);i-=$*f,$&&(o[u]=$)}}let s=Intl.DurationFormat,l=a!=="digital"&&o.seconds===0&&Object.keys(o).length===1;if(s&&!l)return Ka(`df|${t}|${a}`,()=>new s(t,{style:a})).format(o);if(a==="digital"){let h=(p=0)=>String(p).padStart(2,"0");return`${o.hours??0}:${h(o.minutes)}:${h(o.seconds)}`}let d=a==="long"?"long":a==="narrow"?"narrow":"short";return Object.entries(o).map(([h,p])=>Ps(t,{style:"unit",unit:h.slice(0,-1),unitDisplay:d}).format(p)).join(a==="narrow"?" ":", ")}function la(r,e={}){let t=at(r);if(!t)return"";let{locale:a=Ks(),...i}=e;return i.timeZoneName&&(i.dateStyle||i.timeStyle)?Am(t,a,i):tt(a,Object.keys(i).length?i:{dateStyle:"medium",timeStyle:"short"}).format(t)}function Am(r,e,t){let{dateStyle:a,timeStyle:i,timeZoneName:o,...s}=t,l=tt(e,{...s,timeZoneName:o}).formatToParts(r).find($=>$.type==="timeZoneName")?.value??"";if(!i)return`${tt(e,{...s,dateStyle:a}).format(r)} ${l}`;let d=i==="short"?"short":"medium",h=tt(e,{...s,timeStyle:d}).format(r),p=tt(e,{...s,timeStyle:"medium"}).format(r),u=tt(e,{...s,timeStyle:"long"}).formatToParts(r).map($=>$.type==="timeZoneName"?l:$.value).join(""),f=u.includes(p)?u.replace(p,()=>h):`${h} ${l}`;return a?tt(e,{...s,dateStyle:a,timeStyle:d}).format(r).replace(h,()=>f):f}S("de","components/bk-table",{copied:"Kopiert",dialog:"Dialog",edit:"Bearbeiten",filtersActive:{"=0":"Keine Filter aktiv",other:"{count} Filter aktiv"},menu:"Men\xFC",remove:"Entfernen",selectedCount:"{count} ausgew\xE4hlt",sortableCancelled:"Verschieben abgebrochen. {item} ist wieder an Position {position} von {total}.",sortableDropped:"{item} abgelegt. Position {position} von {total}.",sortableHandle:"{item} verschieben",sortableInstructions:"Dr\xFCcken Sie die Leertaste oder die Eingabetaste, um das Element aufzunehmen. Verschieben Sie es mit den Pfeiltasten. Dr\xFCcken Sie die Leertaste oder die Eingabetaste zum Ablegen oder Escape zum Abbrechen.",sortableMoveBottom:"Ans Ende",sortableMoveDown:"Nach unten",sortableMoveTop:"An den Anfang",sortableMoveUp:"Nach oben",sortableMoved:"{item}, Position {position} von {total}.",sortablePickedUp:"{item} aufgenommen. Position {position} von {total}.",table:"Tabelle",tableCellChanged:"{column} auf {value} ge\xE4ndert",tableCollapseGroup:"{group} zuklappen",tableCollapseRow:"Zeile zuklappen",tableColumnHidden:"{column} ausgeblendet",tableColumnMenu:"Optionen f\xFCr {column}",tableColumnNarrower:"Schmaler",tableColumnPinned:"{column} fixiert",tableColumnReset:"Breite zur\xFCcksetzen",tableColumnShown:"{column} eingeblendet",tableColumnUnpinned:"{column} nicht mehr fixiert",tableColumnWider:"Breiter",tableColumnWidth:"{width} Pixel",tableColumns:"Spalten",tableColumnsReset:"Spalten zur\xFCckgesetzt",tableCopiedRows:{one:"{count} Zeile kopiert",other:"{count} Zeilen kopiert"},tableExpandGroup:"{group} aufklappen",tableExpandRow:"Zeile aufklappen",tableFilterApply:"Anwenden",tableFilterClear:"Filter entfernen",tableFilterColumn:"{column} filtern",tableFilterColumnActive:"{column} filtern (aktiv)",tableHideColumn:"Spalte ausblenden",tableMoveLeft:"Nach links verschieben",tableMoveRight:"Nach rechts verschieben",tableNo:"Nein",tableOrder:"Reihenfolge",tablePinEnd:"Am Ende fixieren",tablePinStart:"Am Anfang fixieren",tableRecommended:"Empfohlen",tableResetColumns:"Spalten zur\xFCcksetzen",tableResizeColumn:"Breite von Spalte {column} \xE4ndern",tableSelectAll:"Alle Zeilen ausw\xE4hlen",tableSelectRow:"{row} ausw\xE4hlen",tableSelection:"Auswahl",tableSortAscending:"Aufsteigend sortieren",tableSortBy:"Sortieren nach",tableSortDescending:"Absteigend sortieren",tableSortedAscending:"Sortiert nach {column}, aufsteigend",tableSortedDescending:"Sortiert nach {column}, absteigend",tableUnpin:"Nicht mehr fixieren",tableYes:"Ja"});var zm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="m274-450 227 227q9 9 9 21t-9 21q-9 9-21 9t-21-9L181-459q-5-5-7-10t-2-11q0-6 2-11t7-10l278-278q9-9 21-9t21 9q9 9 9 21t-9 21L274-510h496q13 0 21.5 8.5T800-480q0 13-8.5 21.5T770-450H274Z"/></svg>';y({"arrow-back":zm});var Em='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M450-274v-496q0-13 8.5-21.5T480-800q13 0 21.5 8.5T510-770v496l227-227q9-9 21-9t21 9q9 9 9 21t-9 21L501-181q-5 5-10 7t-11 2q-6 0-11-2t-10-7L181-459q-9-9-9-21t9-21q9-9 21-9t21 9l227 227Z"/></svg>';y({"arrow-down":Em});var qm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M450-686 223-459q-9 9-21 9t-21-9q-9-9-9-21t9-21l278-278q5-5 10-7t11-2q6 0 11 2t10 7l278 278q9 9 9 21t-9 21q-9 9-21 9t-21-9L510-686v496q0 13-8.5 21.5T480-160q-13 0-21.5-8.5T450-190v-496Z"/></svg>';y({"arrow-up":qm});var Rm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M430-240q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h100q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H430ZM270-450q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h420q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H270ZM150-660q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h660q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H150Z"/></svg>';y({filter:Rm});var Lm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M479.86-160Q460-160 446-174.14t-14-34Q432-228 446.14-242t34-14Q500-256 514-241.86t14 34Q528-188 513.86-174t-34 14Zm0-272Q460-432 446-446.14t-14-34Q432-500 446.14-514t34-14Q500-528 514-513.86t14 34Q528-460 513.86-446t-34 14Zm0-272Q460-704 446-718.14t-14-34Q432-772 446.14-786t34-14Q500-800 514-785.86t14 34Q528-732 513.86-718t-34 14Z"/></svg>';y({"more-vert":Lm});var Dm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M480-160q-133 0-226.5-93.5T160-480q0-133 93.5-226.5T480-800q85 0 149 34.5T740-671v-99q0-13 8.5-21.5T770-800q13 0 21.5 8.5T800-770v194q0 13-8.5 21.5T770-546H576q-13 0-21.5-8.5T546-576q0-13 8.5-21.5T576-606h138q-38-60-97-97t-137-37q-109 0-184.5 75.5T220-480q0 109 75.5 184.5T480-220q75 0 140-39.5T717-366q5-11 16.5-16.5t22.5-.5q12 5 16 16.5t-1 23.5q-39 84-117.5 133.5T480-160Z"/></svg>';y({refresh:Dm});var Pm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="m480-208 114-114q9.13-9 22.07-9 12.93 0 21.93 9.1 9 9.11 9 22 0 12.9-9 21.9L501-141q-5 5-10.13 7-5.14 2-11 2-5.87 0-10.87-2-5-2-10-7L322-278q-9-9.13-9-22.07 0-12.93 9.1-21.93 9.11-9 22-9 12.9 0 21.9 9l114 114Zm0-540L366-634q-9.13 9-22.07 9-12.93 0-21.93-9.1-9-9.11-9-22 0-12.9 9-21.9l137-137q5-5 10.13-7 5.14-2 11-2 5.87 0 10.87 2 5 2 10 7l137 137q9 9.13 9 22.07 0 12.93-9.1 21.93-9.11 9-22 9-12.9 0-21.9-9L480-748Z"/></svg>';y({"unfold-more":Pm});var Mm=new se(ue,"bk-checkbox"),gc=new se(ue,"bk-filter-bar","bk-popover"),wc=new se(ue,"bk-menu-context","bk-menu-item","bk-menu-divider","bk-menu-label"),yc=new se(ue,"bk-input-number","bk-input-text"),Om=new se(ue,"bk-skeleton"),xc=new se(ue,"bk-select"),Vs=48,Qs=16,Im=64,$c=3,Fm=10,ui="[data-bk-select], [data-bk-handle]",Nm="bk-time, bk-time-relative, bk-number",Hm="button, a[href], input, select, textarea, bk-checkbox, bk-button, bk-switch, bk-link, bk-select, .bk-table-resize, [tabindex]:not(td, th, tr)",Sc="button, a[href], input, select, textarea, label, summary, [contenteditable], [role='button'], [tabindex]:not(td, th, tr), [data-row-action], bk-button, bk-button-copy, bk-button-share, bk-checkbox, bk-switch, bk-link, bk-select, bk-menu, bk-input-inline, bk-input-rating",_c=":scope > table > :is(thead, tbody:not([data-bk-state]), tfoot) > tr:not([data-bk-spacer])",Bm=(r,e)=>n`${r}${e}`,Ja=r=>(r??"").replace(/\s+/g," ").trim(),Um=new Set(["true","yes"]),Wm=new Set(["false","no",""]),Gs=r=>r==null||r===""||r===!1||Array.isArray(r)&&r.length===0,jm=(r,e)=>r.includes(e)||/["\r\n]/.test(r)?`"${r.replace(/"/g,'""')}"`:r,Km=m`
  @layer bk.components {
    bk-table > table {
      inline-size: 100%; border-collapse: separate; border-spacing: 0;
      font-family: var(--bk-font); font-size: var(--bk-table-font-size, var(--bk-type-small));
      line-height: var(--bk-line-height-body); color: var(--bk-table-fg, var(--bk-text));
    }
    bk-table > table > caption {
      caption-side: top; text-align: start; padding-block-end: var(--bk-table-caption-gap, var(--bk-space-2));
      color: var(--bk-table-caption-fg, var(--bk-text-muted)); font-size: var(--bk-table-caption-size, var(--bk-type-small));
    }
    /* On the surface of the table, the caption keeps the edge padding of the cells and a gap to the top border. */
    bk-table[surface]:not(:state(cards)) > table > caption {
      padding-block-start: var(--bk-table-caption-gap, var(--bk-space-2));
      padding-inline: var(--bk-table-edge, var(--_bk-table-container-edge, var(--bk-table-cell-pad-inline, var(--bk-space-3))));
    }
    bk-table > table > * > tr > :is(th, td) {
      padding: var(--_bk-table-pad) var(--bk-table-cell-pad-inline, var(--bk-space-3));
      text-align: start; vertical-align: middle; box-sizing: border-box;
      border-block-end: var(--bk-border-width) solid var(--bk-table-border, var(--bk-line));
    }
    bk-table > table > * > tr > :is(th, td):first-child { padding-inline-start: var(--bk-table-edge, var(--_bk-table-container-edge, var(--bk-table-cell-pad-inline, var(--bk-space-3)))); }
    bk-table > table > * > tr > :is(th, td):last-child { padding-inline-end: var(--bk-table-edge, var(--_bk-table-container-edge, var(--bk-table-cell-pad-inline, var(--bk-space-3)))); }
    bk-table[flush] { --bk-table-edge: 0px; }
    bk-table > table > thead > tr > th {
      font-weight: var(--bk-table-head-weight, var(--bk-group-label-weight, var(--bk-label-weight, var(--bk-weight-medium)))); color: var(--bk-table-head-fg, var(--bk-group-label-color, var(--bk-text-muted)));
      font-size: var(--bk-table-head-size, var(--bk-group-label-size, 1em));
      line-height: var(--bk-table-head-leading, var(--bk-line-height-heading));
      text-transform: var(--bk-table-head-transform, var(--bk-group-label-transform, var(--bk-label-transform, none))); letter-spacing: var(--bk-table-head-tracking, var(--bk-group-label-tracking, var(--bk-label-tracking, normal))); font-family: var(--bk-font-label, inherit);
      background: var(--bk-table-head-bg, transparent); white-space: nowrap;
    }
    bk-table > table > tbody > tr > th { font-weight: var(--bk-table-row-head-weight, var(--bk-weight-medium)); }
    bk-table > table > tbody:last-child > tr:last-child > :is(th, td) { border-block-end: 0; }
    bk-table > table > tfoot > tr > :is(th, td) {
      font-weight: var(--bk-table-foot-weight, var(--bk-weight-medium)); border-block-start: var(--bk-border-width) solid var(--bk-table-border-strong, var(--bk-line-strong)); border-block-end: 0;
      background: var(--bk-table-foot-bg, transparent);
    }
    /* A number keeps its unit on its line ("12 ms"). */
    bk-table > table > * > tr > [data-type="number"] { text-align: end; font-variant-numeric: tabular-nums; white-space: nowrap; }
    /* A short value (a time, "3 s ago") keeps to one line. The column grows for it. */
    bk-table > table > * > tr > [data-overflow="nowrap"] { white-space: nowrap; }
    /* A long text keeps to one line with an ellipsis, in the font of the row, so each row has the same height. */
    bk-table > table > * > tr > [data-overflow="ellipsis"] {
      max-inline-size: var(--bk-table-ellipsis-width, var(--bk-width-lg));
      overflow: hidden; white-space: nowrap; text-overflow: ellipsis;
    }
    /* Yes/no cells: a mark in place of the value, centred in the column. A text value of the column ("Unlimited") centres too. */
    bk-table > table > * > tr > :is([data-bk-check], [data-bk-check-column], th[data-type="check"]) { text-align: center; }
    bk-table > table > * > tr > [data-bk-check] > .bk-table-check {
      display: inline-flex; align-items: center; justify-content: center; vertical-align: top;
      block-size: var(--bk-line-height-body); color: var(--bk-table-check-yes-fg, var(--bk-success-text));
    }
    bk-table > table > * > tr > [data-bk-check="no"] > .bk-table-check { color: var(--bk-table-check-no-fg, var(--bk-text-faint)); }
    bk-table > table > * > tr > [data-bk-check] > .bk-table-check > bk-icon { --bk-icon-size: var(--bk-table-check-size, var(--bk-icon-sm)); }
    /* The highlighted column: a tint and a frame from the header to the last row. Inset shadows, so the layout stays. */
    bk-table > table > * > tr > [data-bk-highlight] {
      --_bk-table-hl-w: var(--bk-table-highlight-border-width, var(--bk-border-width));
      --_bk-table-hl-c: var(--bk-table-highlight-border, var(--bk-accent-solid));
      background-color: var(--bk-table-highlight-bg, var(--bk-accent-soft));
      box-shadow: inset var(--_bk-table-hl-w) 0 0 0 var(--_bk-table-hl-c), inset calc(-1 * var(--_bk-table-hl-w)) 0 0 0 var(--_bk-table-hl-c);
    }
    bk-table > table > * > tr > [data-bk-highlight="first"] {
      box-shadow: inset var(--_bk-table-hl-w) 0 0 0 var(--_bk-table-hl-c), inset calc(-1 * var(--_bk-table-hl-w)) 0 0 0 var(--_bk-table-hl-c), inset 0 var(--_bk-table-hl-w) 0 0 var(--_bk-table-hl-c);
    }
    bk-table > table > * > tr > [data-bk-highlight="last"] {
      box-shadow: inset var(--_bk-table-hl-w) 0 0 0 var(--_bk-table-hl-c), inset calc(-1 * var(--_bk-table-hl-w)) 0 0 0 var(--_bk-table-hl-c), inset 0 calc(-1 * var(--_bk-table-hl-w)) 0 0 var(--_bk-table-hl-c);
    }
    bk-table > table > thead > tr > th[data-bk-highlight] { color: var(--bk-table-highlight-head-fg, var(--bk-accent-text)); }
    /* Stripes count the data rows only: a detail row and a subtotal do not count. In a row group the head row is the first row. */
    bk-table[variant="striped"] > table > tbody:not(:has(> tr:first-child > th[scope="rowgroup"])) > tr:nth-child(even of :not([data-detail], [data-subtotal])) > :is(th, td),
    bk-table[variant="striped"] > table > tbody:has(> tr:first-child > th[scope="rowgroup"]) > tr:not(:first-child):nth-child(odd of :not([data-detail], [data-subtotal])) > :is(th, td) {
      background: var(--bk-table-stripe, var(--bk-hover));
    }
    /* Stripes are the divider: no hairline runs into the edge of a tinted row. */
    bk-table[variant="striped"] > table > tbody > tr > :is(th, td) { border-block-end-color: transparent; }
    bk-table[variant="grid"] > table > * > tr > :is(th, td):not(:last-child) { border-inline-end: var(--bk-border-width) solid var(--bk-table-border, var(--bk-line)); }
    bk-table > table > tbody > tr:is([data-selected], [aria-selected="true"]) > :is(th, td) { background: var(--bk-table-selected, var(--bk-selected)); }
    /* A tinted row has a surface: no divider line runs into its edges (above, below). */
    bk-table:not([variant="striped"]) > table > tbody > tr:is([data-selected], [aria-selected="true"], [data-group]) > :is(th, td),
    bk-table:not([variant="striped"]) > table > tbody > tr:has(+ tr:is([data-selected], [aria-selected="true"], [data-group])) > :is(th, td) {
      border-block-end-color: transparent;
    }
    /* Row links: the hit area of the link covers the row; the controls of the row stay on top of it. The row is a
       stacking context, so its controls never paint over a sticky header. */
    bk-table > table > tbody > tr:has(a[data-row-link][href]) { position: relative; z-index: 0; cursor: pointer; }
    bk-table > table > tbody > tr > * a[data-row-link][href] { color: var(--bk-table-row-link-fg, inherit); font-weight: var(--bk-table-row-link-weight, inherit); text-decoration: none; }
    bk-table > table > tbody > tr > * a[data-row-link][href]::after { content: ""; position: absolute; inset: 0; }
    bk-table > table > tbody > tr:has(a[data-row-link][href]) :is(${O(Sc)}):not([data-row-link]) { position: relative; z-index: 1; }
    bk-table > table > tbody > tr > * a[data-row-link][href]:focus { outline: none; }
    bk-table > table > tbody > tr > * a[data-row-link][href]:focus-visible::after { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }
    @media (hover: hover) {
      bk-table > table > tbody > tr:hover > * a[data-row-link][href] { text-decoration: underline; }
      /* An overlay, so the hover shows on stripes and selected rows too. */
      bk-table[hover-rows] > table > tbody > tr:hover > :is(th, td) {
        background-image: linear-gradient(var(--bk-table-row-hover, var(--bk-hover)), var(--bk-table-row-hover, var(--bk-hover)));
      }
    }
    /* The sort button fills the header cell beside its tools: a click anywhere in the cell sorts. */
    bk-table > table > thead > tr > th > .bk-table-sort {
      display: inline-flex; align-items: center; gap: var(--bk-table-sort-gap, var(--bk-space-1)); box-sizing: border-box;
      inline-size: calc(100% + 2 * var(--bk-table-sort-pad, var(--bk-space-1)) - var(--_bk-table-sort-tools, 0px));
      position: relative; min-block-size: var(--bk-space-6); margin: 0 calc(-1 * var(--bk-table-sort-pad, var(--bk-space-1)));
      padding: 0 var(--bk-table-sort-pad, var(--bk-space-1)); border: 0; border-radius: var(--bk-table-sort-radius, var(--bk-radius-xs));
      background: none; color: inherit; font: inherit; letter-spacing: inherit; text-transform: inherit; text-align: inherit;
      cursor: pointer; -webkit-tap-highlight-color: transparent; transition: background-color var(--bk-duration-fast), color var(--bk-duration-fast);
    }
    bk-table > table > thead > tr > th > .bk-table-sort::before { content: ""; position: absolute; inset-inline: 0; inset-block: min(0px, calc((100% - var(--bk-target-min)) / 2)); }
    @media (hover: hover) {
      bk-table > table > thead > tr > th > .bk-table-sort:hover { background: var(--bk-table-sort-hover, var(--bk-hover)); color: var(--bk-table-sort-active-fg, var(--bk-text)); }
    }
    bk-table > table > thead > tr > th > .bk-table-sort:active { background: var(--bk-pressed); }
    bk-table > table > thead > tr > th > .bk-table-sort:focus { outline: none; }
    bk-table > table > thead > tr > th > .bk-table-sort:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }
    bk-table > table > thead > tr > th[aria-sort] > .bk-table-sort { color: var(--bk-table-sort-active-fg, var(--bk-text)); }
    bk-table > table > thead > tr > th:has(> .bk-table-tool) > .bk-table-sort {
      --_bk-table-sort-tools: calc(var(--bk-table-tool-size, var(--bk-space-6)) + var(--bk-table-tool-gap, var(--bk-space-1)));
    }
    bk-table > table > thead > tr > th:has(> .bk-table-tool ~ .bk-table-tool) > .bk-table-sort {
      --_bk-table-sort-tools: calc(2 * (var(--bk-table-tool-size, var(--bk-space-6)) + var(--bk-table-tool-gap, var(--bk-space-1))));
    }
    /* Numbers align to the end: the icon goes first, so the labels line up with the figures. In the reversed row the
       start of the content is the end of the cell. */
    bk-table > table > thead > tr > th[data-type="number"] > .bk-table-sort { flex-direction: row-reverse; }
    bk-table > table > thead > tr > th > .bk-table-sort > .bk-table-sort-icon {
      --bk-icon-size: var(--bk-table-sort-icon-size, var(--bk-icon-sm)); color: var(--bk-table-sort-icon-fg, var(--bk-text-faint));
    }
    bk-table > table > thead > tr > th[aria-sort] > .bk-table-sort > .bk-table-sort-icon { color: inherit; }
    bk-table[sticky-header] > table > thead > tr > th {
      position: sticky; inset-block-start: 0; z-index: 1;
      background: var(--bk-table-head-bg, var(--bk-layer-sticky-bg));
    }
    bk-table[sticky-footer] > table > tfoot > tr > :is(th, td) {
      position: sticky; inset-block-end: 0; z-index: 1;
      background: var(--bk-table-foot-bg, var(--bk-layer-sticky-bg));
    }
    bk-table > table > * > tr > * > .bk-table-sr, bk-table > table > * > tr > * > .bk-table-check > .bk-table-sr { ${vt} }
    /* Header tools: the filter button and the column menu button, ghost icon buttons after the label. */
    bk-table > table > thead > tr > th > .bk-table-tool,
    bk-table > table > tbody > tr > [data-bk-handle] > .bk-table-handle {
      display: inline-flex; align-items: center; justify-content: center; vertical-align: middle; position: relative;
      inline-size: var(--bk-table-tool-size, var(--bk-space-6)); block-size: var(--bk-table-tool-size, var(--bk-space-6));
      margin-block: calc(-1 * var(--bk-space-1)); padding: 0; border: 0;
      border-radius: var(--bk-table-tool-radius, var(--bk-radius-xs)); background: none;
      color: var(--bk-table-tool-fg, var(--bk-text-muted)); cursor: pointer; -webkit-tap-highlight-color: transparent;
    }
    bk-table > table > thead > tr > th > .bk-table-tool { margin-inline-start: var(--bk-table-tool-gap, var(--bk-space-1)); }
    bk-table > table > thead > tr > th > .bk-table-tool::before,
    bk-table > table > tbody > tr > [data-bk-handle] > .bk-table-handle::before { content: ""; position: absolute; inset: min(0px, calc((100% - var(--bk-target-min)) / 2)); }
    bk-table > table > thead > tr > th > .bk-table-tool > bk-icon,
    bk-table > table > tbody > tr > [data-bk-handle] > .bk-table-handle > bk-icon { --bk-icon-size: var(--bk-table-tool-icon-size, var(--bk-icon-sm)); }
    @media (hover: hover) {
      bk-table > table > thead > tr > th > .bk-table-tool:hover,
      bk-table > table > tbody > tr > [data-bk-handle] > .bk-table-handle:hover { background: var(--bk-table-tool-hover, var(--bk-hover)); color: var(--bk-text); }
      /* The menu button shows where the pointer or the focus is; on touch it always shows. */
      bk-table > table > thead > tr > th > .bk-table-menu { opacity: 0; }
      bk-table > table > thead > tr > th:is(:hover, :focus-within) > .bk-table-menu,
      bk-table > table > thead > tr > th > .bk-table-menu[aria-expanded="true"] { opacity: 1; }
    }
    bk-table > table > thead > tr > th > .bk-table-tool:active,
    bk-table > table > tbody > tr > [data-bk-handle] > .bk-table-handle:active { background: var(--bk-pressed); }
    bk-table > table > thead > tr > th > .bk-table-tool:focus,
    bk-table > table > tbody > tr > [data-bk-handle] > .bk-table-handle:focus { outline: none; }
    bk-table > table > thead > tr > th > .bk-table-tool:focus-visible,
    bk-table > table > tbody > tr > [data-bk-handle] > .bk-table-handle:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }
    bk-table > table > thead > tr > th > .bk-table-filter[data-active] { color: var(--bk-table-filter-active-fg, var(--bk-accent-text)); }
    /* Selection and handle columns: narrow. */
    bk-table > table > * > tr > :is([data-bk-select], [data-bk-handle]) { inline-size: 1px; white-space: nowrap; }
    bk-table > table > * > tr > [data-bk-handle] { padding-inline-end: 0; }
    bk-table > table > tbody > tr > [data-bk-handle] > .bk-table-handle { cursor: grab; touch-action: none; }
    bk-table > table > tbody > tr[data-bk-lifted] > :is(th, td) { background: var(--bk-table-lifted-bg, var(--bk-layer-raised-bg)); }
    bk-table > table > tbody > tr[data-bk-lifted] > [data-bk-handle] > .bk-table-handle { cursor: grabbing; color: var(--bk-text); }
    bk-table > table > tbody > tr[data-bk-drop="before"] > :is(th, td) { box-shadow: inset 0 calc(var(--bk-border-width) * 2) 0 0 var(--bk-table-drop-line, var(--bk-accent-solid)); }
    bk-table > table > tbody > tr[data-bk-drop="after"] > :is(th, td) { box-shadow: inset 0 calc(var(--bk-border-width) * -2) 0 0 var(--bk-table-drop-line, var(--bk-accent-solid)); }
    /* Expandable rows: a disclosure button in the first cell. */
    bk-table > table > tbody > tr > * > .bk-table-disclosure {
      display: inline-flex; align-items: center; justify-content: center; vertical-align: middle;
      position: relative; inline-size: var(--bk-space-6); block-size: var(--bk-space-6); margin: calc(-1 * var(--bk-space-1)) var(--bk-space-1) calc(-1 * var(--bk-space-1)) calc(-1 * var(--bk-space-1));
      padding: 0; border: 0; border-radius: var(--bk-table-disclosure-radius, var(--bk-radius-xs));
      background: none; color: var(--bk-table-disclosure-fg, var(--bk-text-muted)); cursor: pointer; -webkit-tap-highlight-color: transparent;
    }
    bk-table > table > tbody > tr > * > .bk-table-disclosure::before { content: ""; position: absolute; inset-inline: 0; inset-block: min(0px, calc((100% - var(--bk-target-min)) / 2)); }
    bk-table > table > tbody > tr > * > .bk-table-disclosure > bk-icon {
      --bk-icon-size: var(--bk-table-disclosure-icon-size, var(--bk-icon-sm));
      transition: rotate var(--bk-duration-fast);
    }
    bk-table > table > tbody > tr > * > .bk-table-disclosure[aria-expanded="true"] > bk-icon,
    bk-table > table > tbody > tr[aria-expanded="true"] > * > .bk-table-disclosure > bk-icon { rotate: 90deg; }
    bk-table > table > tbody > tr > * > .bk-table-disclosure:dir(rtl) > bk-icon { scale: -1 1; }
    @media (hover: hover) {
      bk-table > table > tbody > tr > * > .bk-table-disclosure:hover { background: var(--bk-table-disclosure-hover, var(--bk-hover)); color: var(--bk-text); }
    }
    bk-table > table > tbody > tr > * > .bk-table-disclosure:active { background: var(--bk-pressed); }
    bk-table > table > tbody > tr > * > .bk-table-disclosure:focus { outline: none; }
    bk-table > table > tbody > tr > * > .bk-table-disclosure:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }
    bk-table > table > tbody > tr[data-detail] > td { background: var(--bk-table-detail-bg, transparent); }
    /* Tree rows: the first cell moves in by the level; a leaf keeps the place of the disclosure button. */
    bk-table > table > tbody > tr[data-bk-tree] > [data-bk-indent] {
      padding-inline-start: calc(var(--bk-table-edge, var(--_bk-table-container-edge, var(--bk-table-cell-pad-inline, var(--bk-space-3)))) + var(--_bk-table-level, 0) * var(--bk-table-indent, var(--bk-space-4)));
    }
    bk-table > table > tbody > tr[data-bk-tree]:not([data-bk-parent]) > [data-bk-indent] {
      padding-inline-start: calc(var(--bk-table-edge, var(--_bk-table-container-edge, var(--bk-table-cell-pad-inline, var(--bk-space-3)))) + var(--_bk-table-level, 0) * var(--bk-table-indent, var(--bk-space-4)) + var(--bk-space-6));
    }
    bk-table > table > tbody > tr:is([data-group], :has(> th[scope="rowgroup"])) > :is(th, td) {
      background: var(--bk-table-group-bg, var(--bk-layer-sunken-bg)); font-weight: var(--bk-table-group-weight, var(--bk-weight-medium));
    }
    /* Row groups: the head row of a group is a tinted band, so no divider runs into its edges. */
    bk-table:not([variant="striped"]) > table > tbody > tr:has(> th[scope="rowgroup"]) > :is(th, td),
    bk-table:not([variant="striped"]) > table > tbody:has(+ tbody > tr:first-child > th[scope="rowgroup"]) > tr:last-child > :is(th, td) {
      border-block-end-color: transparent;
    }
    bk-table > table > tbody > tr > th[scope="rowgroup"] { text-align: start; }
    /* The subtotal of a group: the values of the app, in the weight of the footer. */
    bk-table > table > tbody > tr[data-subtotal] > :is(th, td) {
      font-weight: var(--bk-table-subtotal-weight, var(--bk-table-foot-weight, var(--bk-weight-medium)));
      background: var(--bk-table-subtotal-bg, transparent);
    }
    bk-table > table > tbody > tr[data-bk-tree]:focus { outline: none; }
    bk-table > table > tbody > tr[data-bk-tree]:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }
    /* Cell navigation: one cell (or the one control in it) has the focus. */
    bk-table[navigation="cell"] > table > * > tr > :is(th, td):focus { outline: none; }
    bk-table[navigation="cell"] > table > * > tr > :is(th, td):focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }
    bk-table > table > * > tr > td[data-bk-editing] { position: relative; }
    bk-table > table > * > tr > td > .bk-table-editor {
      position: absolute; inset: 0; z-index: 2; display: grid; align-content: center;
      padding-inline: var(--bk-table-edit-pad, var(--bk-space-1)); background: var(--bk-table-edit-bg, var(--bk-layer-base-bg));
      text-align: start; font-weight: var(--bk-weight-regular, normal);
    }
    /* Resizable columns: a separator handle on the end edge of the header cell. */
    :where(bk-table > table > thead > tr > th[data-resizable]) { position: relative; }
    bk-table > table > thead > tr > th > .bk-table-resize {
      position: absolute; inset-block: 0; inset-inline-end: calc(var(--bk-target-min) / -2); z-index: 3;
      inline-size: var(--bk-target-min); cursor: col-resize; touch-action: none; -webkit-tap-highlight-color: transparent;
      --_bk-grip-color: var(--bk-table-resize-active-fg, var(--bk-accent-solid));
    }
    ${mo}
    bk-table > table > thead > tr > th > .bk-table-resize::after {
      content: ""; position: absolute; inset-block: var(--bk-space-1); inset-inline-start: calc(50% - var(--bk-border-width) / 2);
      inline-size: var(--bk-border-width); background: var(--bk-table-resize-fg, var(--bk-line-strong));
    }
    @media (hover: hover) {
      bk-table > table > thead > tr > th > .bk-table-resize:hover::after { background: var(--bk-table-resize-active-fg, var(--bk-accent-solid)); inline-size: var(--bk-table-resize-active-size, calc(var(--bk-border-width) * 2)); }
    }
    bk-table > table > thead > tr > th > .bk-table-resize:focus { outline: none; }
    bk-table > table > thead > tr > th > .bk-table-resize:focus-visible::after,
    bk-table > table > thead > tr > th > .bk-table-resize[data-dragging]::after { background: var(--bk-table-resize-active-fg, var(--bk-accent-solid)); }
    /*
     * Pinned columns stay at the inline start or end. While the table scrolls sideways they are opaque, in the colour
     * of the ground below the table (a card, the page), so the scrolled cells pass beneath. A table that fits its
     * width shows no pinned look: the cells have the background of their row.
     */
    bk-table > table > * > tr > :is(th, td)[data-pin] { white-space: nowrap; }
    bk-table > table > * > tr > :is(th, td)[data-pin="start"] { position: sticky; inset-inline-start: var(--_bk-table-pin, 0); z-index: 1; }
    bk-table > table > * > tr > :is(th, td)[data-pin="end"] { position: sticky; inset-inline-end: var(--_bk-table-pin, 0); z-index: 1; }
    bk-table > table > thead > tr > th[data-pin] { z-index: 2; }
    bk-table[sticky-footer] > table > tfoot > tr > [data-pin] { z-index: 2; }
    bk-table:state(scrolls-inline) > table > * > tr > :is(th, td)[data-pin] { background-color: var(--bk-table-pin-bg, var(--bk-ground)); }
    bk-table:state(scrolls-inline)[sticky-header] > table > thead > tr > th[data-pin],
    bk-table:state(scrolls-inline)[sticky-footer] > table > tfoot > tr > [data-pin] { background-color: var(--bk-table-pin-bg, var(--bk-layer-sticky-bg)); }
    /* A stripe is a tint: on a pinned cell it lies over the ground, so the scrolled cells do not show through it. */
    bk-table:state(scrolls-inline)[variant="striped"] > table > tbody:not(:has(> tr:first-child > th[scope="rowgroup"])) > tr:nth-child(even of :not([data-detail], [data-subtotal])) > :is(th, td)[data-pin],
    bk-table:state(scrolls-inline)[variant="striped"] > table > tbody:has(> tr:first-child > th[scope="rowgroup"]) > tr:not(:first-child):nth-child(odd of :not([data-detail], [data-subtotal])) > :is(th, td)[data-pin] {
      background: linear-gradient(var(--bk-table-stripe, var(--bk-hover)), var(--bk-table-stripe, var(--bk-hover))), var(--bk-table-pin-bg, var(--bk-ground));
    }
    bk-table:state(scrolls-inline) > table > tbody > tr:is([data-selected], [aria-selected="true"]) > :is(th, td)[data-pin] {
      background: linear-gradient(var(--bk-table-selected, var(--bk-selected)), var(--bk-table-selected, var(--bk-selected))), var(--bk-table-pin-bg, var(--bk-ground));
    }
    /* The line at the inner edge of the pinned columns shows only while the table scrolls sideways. */
    bk-table:state(scrolls-inline) > table > * > tr > :is(th, td)[data-pin="start"][data-pin-edge] { border-inline-end: var(--bk-border-width) solid var(--bk-table-pin-border, var(--bk-line-strong)); }
    bk-table:state(scrolls-inline) > table > * > tr > :is(th, td)[data-pin="end"][data-pin-edge] { border-inline-start: var(--bk-border-width) solid var(--bk-table-pin-border, var(--bk-line-strong)); }
    /* Hidden columns (column menu). */
    bk-table > table > * > tr > [data-bk-hidden] { display: none; }
    /* Loading: the old rows fade under the veil; the first load shows skeleton rows. */
    bk-table[busy] > table > tbody:not([data-bk-state]) > tr > :is(th, td) { opacity: var(--bk-table-busy-opacity, 1); }
    bk-table > table > tbody[data-bk-state] > tr > td { border-block-end: var(--bk-border-width) solid var(--bk-table-border, var(--bk-line)); }
    bk-table > table > tbody[data-bk-state] > tr > td > bk-skeleton { --bk-skeleton-width: var(--bk-table-skeleton-width, 70%); }
    /* An error replaces the rows: they are out of date. */
    bk-table:has(> [slot="error"]) > table > tbody { display: none; }
    /* Virtual rows: one fixed height, so the table can compute the window. */
    bk-table[virtual] > table > tbody > tr:not([data-bk-spacer], [data-detail]) { block-size: var(--bk-table-row-height, var(--bk-control-lg)); }
    bk-table[virtual] > table > tbody > tr:not([data-bk-spacer], [data-detail]) > :is(th, td) { white-space: nowrap; padding-block: 0; }
    bk-table > table > tbody > tr[data-bk-spacer] > td { padding: 0; border: 0; }
    /* Cards on a narrow screen: every row is a card of label and value pairs; the header row keeps its controls. */
    bk-table:state(cards) > table,
    bk-table:state(cards) > table > :is(thead, tbody, tfoot),
    bk-table:state(cards) > table > * > tr { display: block; }
    bk-table:state(cards) > table > caption { display: block; }
    bk-table:state(cards) > table > thead > tr {
      display: flex; flex-wrap: wrap; align-items: center; gap: var(--bk-table-card-gap, var(--bk-space-2));
      padding-block-end: var(--bk-table-card-gap, var(--bk-space-2));
    }
    bk-table:state(cards) > table > thead > tr > th { display: block; position: static; padding: 0; border: 0; background: none; inline-size: auto; }
    bk-table:state(cards) > table > thead > tr > th:not(:has(> .bk-table-tool, > bk-checkbox)) { ${vt} }
    /* The select above the table sorts the cards: the sort buttons of the header cells do not show. */
    bk-table:state(cards) > table > thead > tr > th > .bk-table-sort { ${vt} }
    bk-table:state(cards) > table > thead > tr:not(:has(> th > :is(.bk-table-tool, bk-checkbox))) { padding-block-end: 0; }
    bk-table:state(cards) > table > thead > tr > th > .bk-table-resize { display: none; }
    /*
     * The card is the surface of the row: a selected row and the row under the pointer tint the whole card, not the
     * cells inside its padding. The cells have no background of their own in card mode (no stripes, no pin surface).
     */
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr:not([data-bk-spacer]) > :is(th, td):not([data-bk-handle]) { background: none; }
    bk-table:state(cards) > table > tbody > tr:is([data-selected], [aria-selected="true"]) {
      background-image: linear-gradient(var(--bk-table-selected, var(--bk-selected)), var(--bk-table-selected, var(--bk-selected)));
    }
    @media (hover: hover) {
      bk-table:state(cards)[hover-rows] > table > tbody > tr:hover {
        background-image: linear-gradient(var(--bk-table-row-hover, var(--bk-hover)), var(--bk-table-row-hover, var(--bk-hover)));
      }
      bk-table:state(cards)[hover-rows] > table > tbody > tr:is([data-selected], [aria-selected="true"]):hover {
        background-image: linear-gradient(var(--bk-table-row-hover, var(--bk-hover)), var(--bk-table-row-hover, var(--bk-hover))),
          linear-gradient(var(--bk-table-selected, var(--bk-selected)), var(--bk-table-selected, var(--bk-selected)));
      }
    }
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr {
      margin-block-end: var(--bk-table-card-gap, var(--bk-space-2)); padding: var(--bk-table-card-padding, var(--bk-space-3));
      border: var(--bk-border-width) solid var(--bk-table-card-border, var(--bk-layer-raised-border));
      border-radius: var(--bk-table-card-radius, var(--bk-radius-container, var(--bk-radius-md)));
      background: var(--bk-table-card-bg, var(--bk-layer-raised-bg));
    }
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr > :is(th, td) {
      display: flex; justify-content: space-between; align-items: baseline; gap: var(--bk-table-card-label-gap, var(--bk-space-3));
      position: static; padding: var(--bk-table-card-row-pad, var(--bk-space-1)) 0; border: 0; text-align: end; inline-size: auto;
    }
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr > [data-bk-label]::before {
      content: attr(data-bk-label) / ""; text-align: start; color: var(--bk-table-head-fg, var(--bk-text-muted));
      font-weight: var(--bk-table-head-weight, var(--bk-weight-medium));
    }
    /*
     * A text value stands at the end beside its label while it fits on the line. A longer value wraps as a whole under
     * the label: it starts at the start edge and takes the full width. A number stays at the end beside its label.
     */
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr > [data-bk-label]:not([data-bk-number], [data-type="number"], [data-bk-check]) {
      flex-wrap: wrap; row-gap: var(--bk-table-card-block-gap, var(--bk-space-1)); text-align: start;
    }
    /* A label without a value says nothing. The comments of a template library (Lit) do not count as content. */
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr > [data-bk-label]:empty { display: none; }
    /* A card has room for the whole long text: it wraps. */
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr > [data-overflow="ellipsis"] {
      max-inline-size: none; overflow: visible; white-space: normal; overflow-wrap: anywhere;
    }
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr > [data-overflow="nowrap"] { white-space: normal; }
    /* th[data-card="block"]: the value always stands under its label. */
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr > [data-bk-card="block"] { display: block; text-align: start; }
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr > [data-bk-card="block"][data-bk-label]::before {
      display: block; margin-block-end: var(--bk-table-card-block-gap, var(--bk-space-1));
    }
    /* A row header in the body is the title of the card, unless its column gives it another place (data-card). */
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr > [data-bk-card="title"],
    bk-table:state(cards) > table > tbody > tr > th:not([data-bk-card], ${O(ui)}) {
      justify-content: start; text-align: start; font-size: var(--bk-table-card-title-size, var(--bk-type-body, 1em));
      font-weight: var(--bk-table-card-title-weight, var(--bk-weight-semibold, var(--bk-weight-medium)));
    }
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr > :is([data-bk-card="hidden"], [data-bk-handle]) { display: none; }
    /*
     * th[data-card="meta"]: a short value without its label (a position, a change) is in the head of the card,
     * in the order of the row, next to the title and the checkbox. The other cells follow in full rows.
     */
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr:has(> [data-bk-card="meta"]) {
      display: flex; flex-wrap: wrap; align-items: center; column-gap: var(--bk-table-card-meta-gap, var(--bk-space-2));
    }
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr:has(> [data-bk-card="meta"]) > * { flex: 1 0 100%; order: 1; }
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr:has(> [data-bk-card="meta"]) > :is([data-bk-card="meta"], [data-bk-select]) {
      flex: none; order: 0;
    }
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr:has(> [data-bk-card="meta"]) > :is([data-bk-card="title"], th:not([data-bk-card], ${O(ui)})) {
      /* The title keeps the width of its longest word (at most the card): a meta value that does not fit then wraps under it. */
      flex: 1 1 0; min-inline-size: min(min-content, 100%); order: 0;
    }
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr > [data-bk-card="meta"] {
      justify-content: start; align-items: center; gap: var(--bk-table-card-meta-gap, var(--bk-space-2)); max-inline-size: 100%;
      text-align: start; color: var(--bk-table-card-meta-fg, var(--bk-text-muted));
    }
    /* An open row and its detail form one card. The text of the detail starts at the start edge. */
    bk-table:state(cards) > table > tbody > tr:has(+ tr[data-detail]:not([hidden])) {
      margin-block-end: 0; border-end-start-radius: 0; border-end-end-radius: 0;
    }
    bk-table:state(cards) > table > tbody > tr[data-detail] {
      border-block-start-style: dashed; border-start-start-radius: 0; border-start-end-radius: 0;
    }
    bk-table:state(cards) > table > tbody > tr[data-detail] > td { display: block; text-align: start; }
    /* The head row of a group is a heading above its cards, not a card. */
    bk-table:state(cards) > table > tbody > tr:has(> th[scope="rowgroup"]) {
      padding: 0 0 var(--bk-table-card-gap, var(--bk-space-2)); border: 0; border-radius: 0; background: none;
    }
    bk-table:state(cards) > table > tbody > tr:has(> th[scope="rowgroup"]) > th[scope="rowgroup"] {
      justify-content: start; align-items: center; text-align: start; padding-inline: 0;
      font-size: var(--bk-table-card-title-size, var(--bk-type-body, 1em)); font-weight: var(--bk-table-group-weight, var(--bk-weight-medium));
    }
    bk-table:state(cards) > table > tbody > tr:has(> th[scope="rowgroup"]) > :is([data-bk-select], [data-bk-handle]) { display: none; }
    bk-table:state(cards) > table > tbody + tbody > tr:first-child:has(> th[scope="rowgroup"]) { margin-block-start: var(--bk-table-card-group-gap, var(--bk-space-4)); }
    /* A closed detail row and the hidden rows of a closed tree stay hidden in card mode too. */
    bk-table:state(cards) > table > :is(thead, tbody, tfoot) > tr[hidden] { display: none; }
    bk-table:state(cards) > table > :is(tbody, tfoot) > tr > [data-bk-select] { justify-content: start; }
    @media (forced-colors: active) {
      bk-table > table > * > tr > [data-bk-highlight] { --_bk-table-hl-c: Highlight; forced-color-adjust: none; background-color: Canvas; color: CanvasText; }
      bk-table > table > * > tr > [data-bk-check] > .bk-table-check { color: CanvasText; }
      bk-table > table > tbody > tr[data-bk-drop] { outline: calc(var(--bk-border-width) * 2) solid Highlight; }
      bk-table > table > thead > tr > th > .bk-table-filter[data-active] { color: Highlight; }
    }
    @media (prefers-reduced-motion: reduce) {
      bk-table > table > tbody > tr > * > .bk-table-disclosure > bk-icon { transition: none; }
    }
  }
`,Js=class extends w{static properties={variant:{reflect:!0,useDefault:!0},stickyHeader:{type:Boolean,reflect:!0,useDefault:!0,attribute:"sticky-header"},stickyFooter:{type:Boolean,reflect:!0,useDefault:!0,attribute:"sticky-footer"},hoverRows:{type:Boolean,reflect:!0,useDefault:!0,attribute:"hover-rows"},surface:{type:Boolean,reflect:!0,useDefault:!0},flush:{type:Boolean,reflect:!0,useDefault:!0},sortable:{type:Boolean,reflect:!0,useDefault:!0},sortKey:{reflect:!0,attribute:"sort-key"},sortDir:{reflect:!0,useDefault:!0,attribute:"sort-dir"},selection:{reflect:!0},navigation:{reflect:!0},columnMenu:{type:Boolean,reflect:!0,useDefault:!0,attribute:"column-menu"},reorderable:{type:Boolean,reflect:!0,useDefault:!0},responsive:{reflect:!0},busy:{type:Boolean,reflect:!0,useDefault:!0},busyLabel:{attribute:"busy-label"},skeletonRows:{type:Number,attribute:"skeleton-rows"},virtual:{type:Boolean,reflect:!0,useDefault:!0},rows:{attribute:!1},renderRow:{attribute:!1},rowKey:{attribute:!1},renderDetail:{attribute:!1},filters:{attribute:!1},hiddenColumns:{attribute:!1},persistKey:{attribute:"persist-key"},label:{},scrolling:{state:!0},resizable:{state:!0},empty:{state:!0},filterKey:{state:!0}};menuColumn=null;menuKind="resize";i18n=new C(this);internals=this.attachInternals();busyState=new Vt(this,this.i18n,this.internals);slots=new A(this);keys=new Set;anchor;shift=!1;shiftDown=!1;widths=new X(this,()=>this.persistKey&&`table:${this.persistKey}:widths`);columnState=new X(this,()=>this.persistKey&&`table:${this.persistKey}:columns`);openRows=new X(this,()=>this.persistKey&&`table:${this.persistKey}:expanded`);sizes=W(()=>this.measure());observedTable=null;heads=q(()=>this.syncAll());rowLinks=q(()=>this.resolveRowLinks());vc=new Xe(this,{scroller:()=>this.scroller,track:()=>this.virtual?this.body:null,rowHeight:"var(--bk-table-row-height, var(--bk-control-lg))"});loadMore=new et(this,{sentinel:()=>this.virtual?this.renderRoot.querySelector(".sentinel"):null,root:()=>this.scroller,loading:()=>this.busy,count:()=>this.rows?.length??0});tree=!1;stop=null;lift=null;handleRow=null;editing=null;filterButton=null;filterable=!1;syncing=!1;openKeys=new Set;openPending=!1;detailHeights=new Map;extrasDirty=!1;detailSizes=W(e=>{let t=!1;for(let a of e){let i=a.target.parentElement,o=i?.getAttribute("data-bk-detail");if(!i?.isConnected||o===null||o===void 0)continue;let s=Math.round(a.borderBoxSize[0]?.blockSize??0);this.detailHeights.get(o)!==s&&(this.detailHeights.set(o,s),t=!0)}t&&(this.extrasDirty=!0,this.requestUpdate())});constructor(){super(),new H(this),this.variant="line",this.stickyHeader=!1,this.stickyFooter=!1,this.hoverRows=!1,this.surface=!1,this.flush=!1,this.sortable=!1,this.sortDir="asc",this.columnMenu=!1,this.reorderable=!1,this.busy=!1,this.skeletonRows=5,this.virtual=!1,this.filters={},this.hiddenColumns=[],this.scrolling=!1,this.resizable=!1,this.empty=!1,this.addEventListener("click",this.onClick),this.addEventListener("click",this.onRowLink),this.addEventListener("auxclick",this.onRowLink),this.addEventListener("click",this.onRowLinkNavigate),this.addEventListener("dblclick",this.onDoubleClick),this.addEventListener("click",e=>{this.shift=e.shiftKey||this.shiftDown,setTimeout(()=>this.shift=!1)},!0),this.addEventListener("keydown",e=>this.shiftDown=e.shiftKey,!0),this.addEventListener("keyup",e=>this.shiftDown=e.shiftKey,!0),this.addEventListener("focusout",this.onFocusOut),this.addEventListener("focusin",this.onFocusIn),this.addEventListener("change",this.onChange),this.addEventListener("keydown",this.onKeydown),this.addEventListener("pointerdown",this.onPointerDown)}get selectedKeys(){return[...this.keys]}set selectedKeys(e){this.keys=new Set(e??[]),this.requestUpdate("selectedKeys")}get expandedKeys(){return this.virtualDetails||this.openPending||!this.table?[...this.openSet]:this.expandables.filter(e=>e.hasAttribute("data-expanded")&&e.dataset.key!==void 0).map(e=>e.dataset.key)}set expandedKeys(e){this.setOpenKeys(new Set(e??[])),this.openPending=!0,this.requestUpdate("expandedKeys")}expandAll(){this.setAllOpen(!0)}collapseAll(){this.setAllOpen(!1)}get columnOrder(){let e=this.headRow,t=e?this.appCells(e).map(i=>this.columnKey(i)):[],a=this.columnState.value?.order;return a?.length?[...a,...t.filter(i=>!a.includes(i))]:t}static styles=[x,Wr,ta,di,m`
    :host {
      display: block; min-inline-size: 0;
      --_bk-table-pad: var(--bk-table-cell-pad-block, var(--bk-row-pad));
      --_bk-scroll-edges-size: var(--bk-table-scroll-fade-size, var(--bk-space-8));
    }
    /* A table with its own frame starts a new inset context. Layout wrappers otherwise pass the container's inset. */
    :host([surface]) { --_bk-table-container-edge: initial; }
    .frame { position: relative; max-block-size: inherit; block-size: inherit; display: flex; flex-direction: column; }
    :host([surface]:not(:state(cards))) .frame {
      background: var(--bk-table-surface-bg, var(--bk-layer-raised-bg));
      --bk-ground: var(--bk-table-surface-bg, var(--bk-layer-raised-bg));
      border: var(--bk-border-width) solid var(--bk-table-surface-border, var(--bk-layer-raised-border));
      border-radius: var(--bk-table-surface-radius, var(--bk-radius-container, var(--bk-radius-md)));
      box-shadow: var(--bk-table-surface-shadow, var(--bk-layer-raised-shadow));
      overflow: hidden;
    }
    .scroller { overflow: auto; flex: 1 1 auto; min-block-size: 0; max-block-size: inherit; overscroll-behavior-inline: contain; }
    .scroller:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset-inset); }
    .filter-bar { margin-block-end: var(--bk-table-filter-bar-gap, var(--bk-space-2)); }
    /* Card mode: the sort of the cards is one select and a button for the direction, above the table. */
    .card-sort { display: flex; align-items: end; gap: var(--bk-table-card-gap, var(--bk-space-2)); margin-block-end: var(--bk-table-card-gap, var(--bk-space-2)); }
    .card-sort bk-select { flex: 1 1 auto; min-inline-size: 0; --bk-field-label-width: max-content; }
    /* Until the select loads, its options do not show as text. The direction button keeps the height of the row. */
    .card-sort bk-select:not(:defined) > * { display: none; }
    .state { padding: var(--bk-table-state-padding, var(--bk-space-4)); }
    .sentinel { block-size: var(--bk-border-width); }
    .probe { position: absolute; visibility: hidden; pointer-events: none; inline-size: 0; block-size: 0; margin-inline-start: var(--bk-table-cards-below, calc(var(--bk-width-panel) * 1.5)); }
    .filter-anchor { position: absolute; left: 0; top: 0; inline-size: 0; block-size: 0; }
    .filter-anchor > bk-popover { position: absolute; left: 0; top: 0; }
    .filter-body { display: flex; flex-direction: column; gap: var(--bk-table-filter-gap, var(--bk-space-3)); }
    .filter-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: var(--bk-space-cluster); }
  `];connectedCallback(){super.connectedCallback(),Xt(this,Km),this.hasUpdated&&this.observe()}disconnectedCallback(){super.disconnectedCallback(),this.sizes.disconnect(),this.heads.disconnect(),this.rowLinks.disconnect(),this.detailSizes.disconnect(),this.observedTable=null}scheduleUpdate(){let e=this.lateParts();return e?e.then(()=>super.scheduleUpdate()):super.scheduleUpdate()}async getUpdateComplete(){let e=await super.getUpdateComplete();return this.cards&&this.sortable&&await xc.start(),e}lateParts(){this.busy&&Om.start(),this.navigation==="cell"&&yc.start();let e=gc.loaded&&wc.loaded?null:this.headRow,t=this.filterable||Object.keys(this.filters??{}).length>0||!!e?.querySelector(":scope > [data-filter]"),a=this.columnMenu||this.resizable||this.reorderable||!!e?.querySelector(":scope > [data-resizable]");return md(this.selection&&Mm.start(),t&&gc.start(),a&&wc.start())}willUpdate(e){if(super.willUpdate(e),["rows","rowKey","renderDetail","virtual","expandedKeys","persistKey"].some(t=>e.has(t))&&(this.extrasDirty=!0),this.extrasDirty&&(this.extrasDirty=!1,this.vc.setExtras(this.virtualDetails?this.detailExtras():new Map)),this.virtual&&this.renderRow?this.vc.setCount(this.rows?.length??0):this.vc.count&&this.vc.setCount(0),T(this)){this.empty=this.isEmpty;let t=this.headRow;this.resizable=this.columnMenu||!!t&&this.appCells(t).some(a=>a.hasAttribute("data-resizable"))}}get isEmpty(){return this.virtual&&this.renderRow?!this.rows?.length:this.dataRows.length===0}updated(e){super.updated(e),this.virtual&&this.renderRow?this.renderWindow():e.has("virtual")&&e.get("virtual")&&this.clearWindow(),this.isConnected&&!this.observedTable&&this.observe(),this.resolveRowLinks(),["sortable","sortKey","sortDir","selection","selectedKeys","expandedKeys","persistKey","navigation","columnMenu","reorderable","responsive","busy","skeletonRows","virtual","rows","renderRow","renderDetail","filters","hiddenColumns"].some(a=>e.has(a))?this.syncAll():(this.persistKey&&this.syncColumns(),this.table&&(this.syncMarks(),this.syncSelection(),this.syncGroups(),this.syncExpand(),this.heads.takeRecords())),(e.has("stickyHeader")||e.has("stickyFooter")||e.has("responsive"))&&this.measure()}resolveRowLinks(){if(!this.table)return;let e=[...this.table.querySelectorAll("a[data-row-link]")].filter(t=>t.closest("bk-table")===this);Wl(e),this.rowLinks.takeRecords()}observe(){let e=this.scroller,t=this.table;e&&t!==this.observedTable&&(this.sizes.disconnect(),this.heads.disconnect(),this.rowLinks.disconnect(),this.sizes.observe(e),t&&(this.sizes.observe(t),this.heads.observe(t,{childList:!0,subtree:!0}),this.rowLinks.observe(t,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["href"]})),this.observedTable=t,this.syncAll())}syncAll(){if(!(this.syncing||!this.table)){this.syncing=!0;try{this.applyOpen(),this.syncHandles(),this.syncSelection(),this.syncTree(),this.syncGroups(),this.syncExpand(),this.syncSort(),this.syncTools(),this.syncColumns(),this.syncDetailSpans(),this.syncCards(),this.syncMarks(),this.syncRoles(),this.syncFocus(),this.syncState()}finally{this.syncing=!1,this.heads.takeRecords()}}}get scroller(){return this.renderRoot?.querySelector(".scroller")??null}get table(){return T(this)?.querySelector(":scope > table")??null}get body(){return T(this)?.querySelector(":scope > table > tbody:not([data-bk-state])")??null}get headRow(){return T(this)?.querySelector(":scope > table > thead > tr")??null}get headRows(){return[...T(this)?.querySelectorAll(":scope > table > thead > tr")??[]]}get footRows(){return[...T(this)?.querySelectorAll(":scope > table > tfoot > tr")??[]]}get bodyRows(){return[...this.querySelectorAll(":scope > table > tbody:not([data-bk-state]) > tr:not([data-bk-spacer])")]}get dataRows(){return this.bodyRows.filter(e=>!e.hasAttribute("data-detail"))}get keyedRows(){return this.dataRows.filter(e=>e.dataset.key!==void 0)}get columnRows(){return[...T(this)?.querySelectorAll(_c)??[]].filter(e=>!e.hasAttribute("data-detail"))}appCells(e){return[...e.cells].filter(t=>!t.matches(ui))}get number(){return new Intl.NumberFormat(this.i18n.locale)}text(e){let t=e.querySelector(":scope > .bk-table-check");if(t)return Ja(t.textContent);let a=e.querySelector(":scope > .bk-table-sort");if(a)return Ja(a.textContent);let i=e.querySelector(":scope > [data-bk-note]")?.textContent??"",o=e.textContent??"";return Ja(i&&o.endsWith(i)?o.slice(0,-i.length):o)}cellValue(e){if(e.dataset.value!==void 0)return e.dataset.value;let t=this.text(e),a=e.querySelector(Nm);if(!a||t!==Ja(a.textContent))return t;let i=a.datetime??a.value??a.getAttribute("datetime")??a.getAttribute("value");return i instanceof Date?at(i)?.toISOString()??t:String(i??"")||t}rowName(e){let t=this.appCells(e).find(a=>a.textContent?.trim());return t?this.text(t):e.dataset.key??""}columnKey(e){return e.dataset.key??e.dataset.sort??e.dataset.filter??String(this.appCells(e.parentElement).indexOf(e))}headOf(e){return this.headRow?.cells[e.cellIndex]??null}leadCell(e,t,a){let i=e.querySelector(`:scope > [data-bk-${t}]`);if(i)return i;i=document.createElement(a),i.setAttribute(`data-bk-${t}`,""),a==="th"&&e.parentElement?.localName==="thead"&&i.setAttribute("scope","col");let o=t==="select"?e.querySelector(":scope > [data-bk-handle]"):null;return o?o.after(i):e.prepend(i),i}srText(e,t){let a=e.querySelector(":scope > .bk-table-sr");return a||(a=document.createElement("span"),a.className="bk-table-sr",e.append(a)),a.textContent!==t&&(a.textContent=t),a}get sortHeaders(){return[...T(this)?.querySelectorAll(":scope > table > thead > tr > th[data-sort]")??[]]}syncSort(){for(let e of this.sortHeaders){let t=e.querySelector(":scope > button:not(.bk-table-tool)");if(!this.sortable){if(!t?.classList.contains("bk-table-sort"))continue;e.removeAttribute("aria-sort"),t.querySelector(":scope > .bk-table-sort-icon")?.remove(),t.classList.remove("bk-table-sort"),t.hasAttribute("data-bk-sort")&&t.replaceWith(...t.childNodes);continue}t||(t=document.createElement("button"),t.type="button",t.setAttribute("data-bk-sort",""),t.append(...[...e.childNodes].filter(l=>!(l instanceof Element&&l.matches(".bk-table-tool, .bk-table-resize, .bk-table-sr")))),e.prepend(t)),t.classList.add("bk-table-sort");let a=t.querySelector(":scope > .bk-table-sort-icon");a||(a=document.createElement("bk-icon"),a.className="bk-table-sort-icon",t.append(a)),this.cards?t.getAttribute("tabindex")!=="-1"&&t.setAttribute("tabindex","-1"):t.getAttribute("tabindex")==="-1"&&t.removeAttribute("tabindex");let i=e.dataset.sort===this.sortKey,o=i?this.sortDir==="desc"?"arrow-down":"arrow-up":"unfold-more";a.getAttribute("name")!==o&&a.setAttribute("name",o);let s=i?this.sortDir==="desc"?"descending":"ascending":null;s===null?e.removeAttribute("aria-sort"):e.getAttribute("aria-sort")!==s&&e.setAttribute("aria-sort",s)}}onCardSort=e=>{e.stopPropagation();let t=e.target.value,a=this.headRow&&this.appCells(this.headRow).find(i=>i.dataset.sort===t);a&&t!==this.sortKey&&this.requestSort(a)};onCardSortDir=()=>{let e=this.headRow&&this.appCells(this.headRow).find(t=>t.dataset.sort===this.sortKey);e&&this.requestSort(e,this.sortDir==="desc"?"asc":"desc")};requestSort(e,t){let a=e.dataset.sort,i=t??(a===this.sortKey?this.sortDir==="desc"?"asc":"desc":e.dataset.sortDir==="desc"?"desc":"asc");M(this,"sort",{key:a,dir:i},!0)&&(this.sortKey=a,this.sortDir=i,K(this.i18n.t(i==="desc"?"tableSortedDescending":"tableSortedAscending",{column:this.text(e)||a})))}onRowLink=e=>{if(e.defaultPrevented||e.type==="auxclick"&&e.button!==1)return;let t=e.composedPath(),a=t.find(o=>o instanceof HTMLTableRowElement);if(!a||a.parentElement?.localName!=="tbody"||a.closest("bk-table")!==this)return;let i=a.querySelector("a[data-row-link][href]");if(!(!i||i.closest("tr")!==a)){for(let o of t){if(o===a)break;if(o===i||o instanceof Element&&o.matches(Sc))return}getSelection()?.toString()||i.dispatchEvent(new MouseEvent(e.type,{bubbles:!0,cancelable:!0,composed:!0,view:window,detail:e.detail,button:e.button,buttons:e.buttons,clientX:e.clientX,clientY:e.clientY,ctrlKey:e.ctrlKey,metaKey:e.metaKey,shiftKey:e.shiftKey,altKey:e.altKey}))}};onRowLinkNavigate=e=>{let t=go(e);t?.hasAttribute("data-row-link")&&t.closest("bk-table")===this&&vo(t,e)};onClick=e=>{let t=e.target;if(!t?.closest)return;let a=d=>!!d&&d.closest("bk-table")===this,i=t.closest(".bk-table-disclosure");if(i&&a(i))return this.onDisclosure(i);let o=t.closest("button.bk-table-tool");if(o&&a(o)){let d=o.parentElement;o.classList.contains("bk-table-filter")?this.openFilter(d,o):this.openColumnMenu(d,"column",o);return}if(!this.sortable)return;let l=t.closest("button.bk-table-sort")?.parentElement;!l||!this.sortHeaders.includes(l)||this.requestSort(l)};box(e){let t=e.querySelector(":scope > bk-checkbox");return t||(t=document.createElement("bk-checkbox"),t.setAttribute("data-bk-select",""),e.append(t)),t}get allKeys(){return this.virtual&&this.rowKey&&this.rows?this.rows.map((e,t)=>this.rowKey(e,t)):this.keyedRows.map(e=>e.dataset.key)}syncSelection(){let e=this.selection==="single"||this.selection==="multiple",t=this.headRows,a=this.bodyRows,i=this.footRows;if(!e){for(let l of[...t,...a,...i])l.querySelector(":scope > [data-bk-select]")?.remove(),l.hasAttribute("data-bk-selectable")&&(l.removeAttribute("data-selected"),l.removeAttribute("data-bk-selectable"));return}let o=this.allKeys,s=o.filter(l=>this.keys.has(l)).length;t.forEach((l,d)=>{let h=this.leadCell(l,"select","th");if(d>0||this.selection!=="multiple"){h.querySelector("bk-checkbox")?.remove(),d===0&&this.srText(h,this.i18n.t("tableSelection"));return}h.querySelector(".bk-table-sr")?.remove();let p=this.box(h);p.setAttribute("aria-label",this.i18n.t("tableSelectAll")),p.setAttribute("data-bk-all",""),p.checked=o.length>0&&s===o.length,p.indeterminate=s>0&&s<o.length});for(let l of i)this.leadCell(l,"select","td");for(let l of a){if(l.hasAttribute("data-detail"))continue;let d=this.leadCell(l,"select","td"),h=l.dataset.key;if(h===void 0)continue;let p=this.keys.has(h);l.setAttribute("data-bk-selectable",""),l.toggleAttribute("data-selected",p);let u=this.box(d),f=this.i18n.t("tableSelectRow",{row:this.rowName(l)});u.getAttribute("aria-label")!==f&&u.setAttribute("aria-label",f),u.checked!==p&&(u.checked=p)}}choose(e){let t=[...e];if(!M(this,"select",{keys:t},!0)){this.syncSelection();return}this.keys=e,this.syncSelection(),K(this.i18n.t("selectedCount",{count:this.number.format(this.keys.size)}))}toggleRow(e,t,a){let i=new Set(this.selection==="single"?[]:this.keys),o=this.allKeys,s=a&&this.anchor!==void 0&&o.includes(this.anchor)&&this.selection==="multiple"?o.slice(Math.min(o.indexOf(this.anchor),o.indexOf(e)),Math.max(o.indexOf(this.anchor),o.indexOf(e))+1):[e];for(let l of s)t?i.add(l):i.delete(l);this.anchor=e,this.choose(i)}onChange=e=>{let t=e.target;if(!t?.hasAttribute?.("data-bk-select")||t.parentElement?.closest("bk-table")!==this)return;if(e.stopPropagation(),t.hasAttribute("data-bk-all")){let i=new Set(this.keys);for(let o of this.allKeys)t.checked?i.add(o):i.delete(o);this.choose(i);return}let a=t.closest("tr");a?.dataset.key!==void 0&&this.toggleRow(a.dataset.key,t.checked,this.shift)};serialize(e,t,a){let i=this.headRow,o=new Set,s=i?this.appCells(i):[];s.forEach((h,p)=>h.hasAttribute("data-bk-hidden")&&o.add(p));let l=h=>h.filter((p,u)=>!o.has(u)).map(p=>jm(this.cellValue(p),t)).join(t),d=e.map(h=>l(this.appCells(h)));return a&&s.length&&d.unshift(l(s)),d.join(`\r
`)}exportRows(e){if(this.virtual&&this.renderRow&&this.rows){let a=document.createElement("tbody"),i=this.rows.map((s,l)=>({r:s,i:l})).filter(({r:s,i:l})=>!e||(this.rowKey?this.keys.has(this.rowKey(s,l)):!1));D(n`${i.map(({r:s,i:l})=>this.renderRow(s,l))}`,a);let o=[...a.rows];return e&&!this.rowKey?o.filter(s=>s.dataset.key!==void 0&&this.keys.has(s.dataset.key)):o}let t=this.dataRows;return e?t.filter(a=>a.dataset.key!==void 0&&this.keys.has(a.dataset.key)):t}toCSV(e={}){return this.serialize(this.exportRows(!!e.selectedOnly),e.delimiter??",",e.header??!0)}async copySelection(){let e=this.selection?this.exportRows(!0):[],t="",a="";if(e.length)t=this.serialize(e,"	",!1),a=this.i18n.t("tableCopiedRows",{count:e.length});else{let o=V()?.closest?.("td, th");if(!o||o.closest("bk-table")!==this||this.navigation!=="cell")return!1;t=this.cellValue(o),a=this.i18n.t("copied")}let i=await Br(t);return i&&K(a),i}get virtualDetails(){return this.virtual&&!!this.renderRow&&!!this.renderDetail}get openSet(){let e=this.persistKey?this.openRows.value:void 0;return e?new Set(e):this.openKeys}setOpenKeys(e){this.openKeys=e,this.persistKey&&this.openRows.set([...e]),this.extrasDirty=!0}get groupBodies(){return[...T(this)?.querySelectorAll(":scope > table > tbody:not([data-bk-state])")??[]].filter(e=>this.groupHead(e))}groupHead(e){let t=e.rows[0];return t?.querySelector(':scope > th[scope="rowgroup"]')?t:null}isGroupRow(e){return e.hasAttribute("data-subtotal")||!!e.querySelector(':scope > th[scope="rowgroup"]')}detailOf(e){let t=e.nextElementSibling;return t instanceof HTMLTableRowElement&&t.hasAttribute("data-detail")?t:null}get expandables(){let e=this.groupBodies.filter(a=>a.hasAttribute("data-expandable")),t=this.dataRows.filter(a=>a.hasAttribute("data-expandable")&&(this.virtualDetails||!!this.detailOf(a))||a.hasAttribute("data-bk-parent"));return[...e,...t]}applyOpen(){if(!this.openPending||this.virtualDetails){this.openPending=!1;return}this.openPending=!1;let e=this.openKeys,t=[...this.groupBodies,...this.dataRows];for(let a of t){let i=a.dataset.key;i!==void 0&&a.hasAttribute("data-expanded")!==e.has(i)&&a.toggleAttribute("data-expanded",e.has(i))}}setAllOpen(e){if(!this.table)return;let t=this.expandables.filter(a=>a.hasAttribute("data-expanded")!==e);for(let a of t)a.toggleAttribute("data-expanded",e);if(this.virtualDetails)this.setOpenKeys(new Set(e?this.allKeys:[])),e||this.detailHeights.clear(),this.requestUpdate();else{let a=this.expandables.filter(i=>i.hasAttribute("data-expanded")&&i.dataset.key!==void 0).map(i=>i.dataset.key);this.openKeys=new Set(a),this.persistKey&&this.openRows.set(a)}this.syncAll();for(let a of t)Y(a,e)}restoreOpen(e){let t=this.openRows.value;!t||e.dataset.key===void 0||e.toggleAttribute("data-expanded",t.includes(e.dataset.key))}saveOpen(e){if(!this.persistKey||e.dataset.key===void 0)return;let t=new Set(this.openRows.value??[]);e.hasAttribute("data-expanded")?t.add(e.dataset.key):t.delete(e.dataset.key),this.openRows.set([...t])}disclosure(e){let t=e.querySelector(":scope > button.bk-table-disclosure");if(!t){t=document.createElement("button"),t.type="button",t.className="bk-table-disclosure";let a=document.createElement("bk-icon");a.setAttribute("name","chevron-right"),t.append(a),e.prepend(t)}return t}syncExpand(){let e=0,t=this.virtualDetails;for(let a of this.querySelectorAll(":scope > table > tbody > tr[data-expandable]")){let i=this.detailOf(a),o=this.appCells(a)[0];if(!o||!i&&!t)continue;t||this.restoreOpen(a);let s=this.disclosure(o),l=a.hasAttribute("data-expanded");if(i){i.id||(i.id=`bk-table-detail-${++e}-${Math.random().toString(36).slice(2,7)}`),s.getAttribute("aria-controls")!==i.id&&s.setAttribute("aria-controls",i.id);let h=!l||a.hidden;i.hidden!==h&&(i.hidden=h)}else s.removeAttribute("aria-controls");s.getAttribute("aria-expanded")!==String(l)&&s.setAttribute("aria-expanded",String(l));let d=this.i18n.t(l?"tableCollapseRow":"tableExpandRow");s.getAttribute("aria-label")!==d&&s.setAttribute("aria-label",d)}}syncGroups(){let e=0;for(let t of this.groupBodies){let i=this.groupHead(t).querySelector(':scope > th[scope="rowgroup"]'),o=[...t.rows].slice(1);if(!t.hasAttribute("data-expandable")){let h=i.querySelector(":scope > button.bk-table-disclosure");if(!h)continue;h.remove();for(let p of o)p.hidden&&!p.hasAttribute("data-detail")&&(p.hidden=!1);continue}this.restoreOpen(t);let s=t.hasAttribute("data-expanded"),l=this.disclosure(i);t.id||(t.id=`bk-table-group-${++e}-${Math.random().toString(36).slice(2,7)}`),l.getAttribute("aria-controls")!==t.id&&l.setAttribute("aria-controls",t.id),l.getAttribute("aria-expanded")!==String(s)&&l.setAttribute("aria-expanded",String(s));let d=this.i18n.t(s?"tableCollapseGroup":"tableExpandGroup",{group:this.text(i)});l.getAttribute("aria-label")!==d&&l.setAttribute("aria-label",d);for(let h of o){if(h.hasAttribute("data-detail"))continue;let p=!s&&!h.hasAttribute("data-subtotal");h.hidden!==p&&(h.hidden=p)}}}syncDetailSpans(){let e=this.columnCount;for(let t of this.bodyRows)!t.hasAttribute("data-detail")||t.cells.length!==1||t.cells[0].colSpan!==e&&(t.cells[0].colSpan=e)}detailExtras(){let e=new Map,t=this.rowKey;if(!t||!this.detailHeights.size)return e;let a=this.openSet;return(this.rows??[]).forEach((i,o)=>{let s=t(i,o),l=a.has(s)?this.detailHeights.get(s):void 0;l&&e.set(o,l)}),e}level(e){return Math.max(0,Number(e.dataset.level)||0)}syncTree(){let e=this.dataRows;if(!e.some(d=>d.hasAttribute("data-level")||d.hasAttribute("data-group"))){if(this.tree)for(let d of this.querySelectorAll(":scope > table > tbody > tr[data-bk-tree]")){for(let h of["data-bk-tree","data-bk-parent","aria-level","aria-setsize","aria-posinset","aria-expanded"])d.removeAttribute(h);d.hidden=!1,d.querySelector(":scope > * > span.bk-table-disclosure")?.remove(),d.querySelector(":scope > [data-bk-indent]")?.removeAttribute("data-bk-indent")}this.tree=!1;return}this.tree=!0;let a=e.map(d=>this.level(d)),i=[],o=new Map,s=[];e.forEach((d,h)=>{for(;i.length&&a[i.at(-1)]>=a[h];)i.pop();let p=i.at(-1)??-1;s[h]=p,o.has(p)||o.set(p,[]),o.get(p).push(h),i.push(h)});let l=1/0;e.forEach((d,h)=>{let p=a[h],u=h+1<e.length&&a[h+1]>p;p<=l&&(l=1/0),d.hidden=p>l,d.setAttribute("data-bk-tree",""),d.toggleAttribute("data-bk-parent",u),d.setAttribute("aria-level",String(p+1));let f=o.get(s[h]);d.setAttribute("aria-setsize",String(f.length)),d.setAttribute("aria-posinset",String(f.indexOf(h)+1)),d.style.setProperty("--_bk-table-level",String(p));let $=this.appCells(d)[0];$&&!$.hasAttribute("data-bk-indent")&&$.setAttribute("data-bk-indent","");let _=$?.querySelector(":scope > span.bk-table-disclosure")??null;if(u){this.restoreOpen(d);let R=d.hasAttribute("data-expanded");if(d.setAttribute("aria-expanded",String(R)),!R&&l===1/0&&(l=p),!_&&$){_=document.createElement("span"),_.className="bk-table-disclosure",_.setAttribute("aria-hidden","true");let z=document.createElement("bk-icon");z.setAttribute("name","chevron-right"),_.append(z),$.prepend(_)}}else d.removeAttribute("aria-expanded"),_?.remove()})}toggleOpen(e,t=!e.hasAttribute("data-expanded")){if(t===e.hasAttribute("data-expanded"))return;e.toggleAttribute("data-expanded",t);let a=e.dataset.key;if(this.virtualDetails&&e.dataset.bkIndex!==void 0&&a!==void 0){let i=new Set(this.openSet);t?i.add(a):i.delete(a),t||this.detailHeights.delete(a),this.setOpenKeys(i),this.requestUpdate()}else a!==void 0&&(t?this.openKeys.add(a):this.openKeys.delete(a)),this.saveOpen(e);this.syncAll(),Y(e,t)}onDisclosure(e){let t=e.parentElement,i=(t?.localName==="th"&&t.getAttribute("scope")==="rowgroup"?t.closest("tbody"):null)??e.closest("tr");i&&this.toggleOpen(i)}tool(e,t,a){let i=e.querySelector(`:scope > .bk-table-${t}`);if(!a)return i?.remove(),null;if(!i){i=document.createElement("button"),i.type="button",i.className=`bk-table-tool bk-table-${t}`;let o=document.createElement("bk-icon");o.setAttribute("name",t==="filter"?"filter":"more-vert"),i.append(o);let s=e.querySelector(t==="filter"?":scope > .bk-table-menu, :scope > .bk-table-resize":":scope > .bk-table-resize");s?s.before(i):e.append(i)}return i}syncTools(){let e=this.headRow,t=!!e?.querySelector(":scope > th[data-filter]");if(t!==this.filterable&&(this.filterable=t,this.requestUpdate()),!!e)for(let a of this.appCells(e)){let i=this.text(a),o=this.tool(a,"filter",a.hasAttribute("data-filter"));if(o){let l=!Gs(this.filters?.[a.dataset.filter]);o.toggleAttribute("data-active",l);let d=this.i18n.t(l?"tableFilterColumnActive":"tableFilterColumn",{column:i});o.getAttribute("aria-label")!==d&&o.setAttribute("aria-label",d),B(o,{haspopup:"dialog",expanded:this.filterKey===a.dataset.filter&&o===this.filterButton})}let s=this.tool(a,"menu",this.columnMenu);if(s){let l=this.i18n.t("tableColumnMenu",{column:i});s.getAttribute("aria-label")!==l&&s.setAttribute("aria-label",l),s.hasAttribute("aria-haspopup")||B(s,{haspopup:"menu",expanded:!1})}}}filterField(e){let t=[...this.children].find(i=>i.getAttribute("slot")===`filter-${e}`);if(!t)return null;let a=i=>"value"in i&&("checkValidity"in i||i instanceof HTMLInputElement||i instanceof HTMLSelectElement);return a(t)?t:[...t.querySelectorAll("*")].find(a)??null}readField(e){return Array.isArray(e.values)&&(e.multiple||e.hasAttribute("multiple")||e.getAttribute("selection")==="multiple")?[...e.values]:e.value}clearField(e){let t=this.filterField(e);t&&(Array.isArray(t.values)&&(t.values=[]),t.value="")}filterText(e,t){let a=this.filterField(e),i=o=>{let s=String(o),l=a?.querySelector(`[value="${CSS.escape(s)}"]`);return Ja(l?.textContent)||s};return Array.isArray(t)?t.map(i).join(", "):i(t)}get filterItems(){let e=this.headRow;return e?this.appCells(e).filter(t=>t.dataset.filter&&!Gs(this.filters?.[t.dataset.filter])).map(t=>({key:t.dataset.filter,label:`${this.text(t)}: ${this.filterText(t.dataset.filter,this.filters[t.dataset.filter])}`})):[]}applyFilters(e){for(let[t,a]of Object.entries(e))Gs(a)&&delete e[t];return M(this,"filter",{filters:e},!0)?(this.filters=e,K(this.i18n.t("filtersActive",{count:Object.keys(e).length})),!0):!1}get filterPopover(){return this.renderRoot.querySelector(".filter-popover")}async openFilter(e,t){let a=e.dataset.filter,i=this.filterPopover;if(i?.open&&this.filterKey===a){i.hide();return}this.filterKey=a,this.filterButton=t,await this.updateComplete;let o=this.renderRoot.querySelector(".filter-anchor"),s=this.filterPopover;if(!o||!s)return;o.style.left=o.style.top="0px";let l=o.getBoundingClientRect(),d=e.getBoundingClientRect(),h=this.matches(":dir(rtl)");o.style.left=`${(h?d.right:d.left)-l.left}px`,o.style.top=`${d.bottom-l.top}px`,s.show(),B(t,{haspopup:"dialog",expanded:!0})}onFilterClose=()=>{let e=this.filterButton;e&&B(e,{haspopup:"dialog",expanded:!1});let t=V(),a=[...this.children].find(i=>i.getAttribute("slot")===`filter-${this.filterKey}`);e?.isConnected&&(!t||t===document.body||pe(a,t)||pe(this.renderRoot,t))&&e.focus(),this.filterKey=void 0};onFilterApply=e=>{let t=this.filterKey;if(!t)return;let a=this.filterField(t);e&&this.clearField(t);let i=e||!a?void 0:this.readField(a);this.applyFilters({...this.filters,[t]:i})&&this.filterPopover?.hide()};onFilterRemove=e=>{e.stopPropagation();let t={...this.filters};delete t[e.detail.key],this.applyFilters(t)?this.clearField(e.detail.key):e.preventDefault()};onFilterClear=e=>{e.stopPropagation();let t=Object.keys(this.filters);this.applyFilters({})&&(t.forEach(a=>this.clearField(a)),this.updateComplete.then(()=>T(this)?.querySelector(":scope > table > thead > tr > th > .bk-table-filter")?.focus()))};get hiddenSet(){return new Set(this.columnState.value?.hidden??this.hiddenColumns??[])}get pinned(){let e=this.headRow,t={};if(e)for(let a of this.appCells(e)){let i=a.getAttribute("data-pin");(i==="start"||i==="end")&&(t[this.columnKey(a)]=i)}return t}changeColumns(e,t,a){let i=this.headRow;if(!i)return!1;let o=this.pinned;for(let[s,l]of Object.entries(t))l==="none"?delete o[s]:o[s]=l;if(!M(this,"columns",{hidden:e,pinned:o,widths:this.columnWidths()},!0))return!1;if(this.hiddenColumns=e,this.persistKey){let s=this.columnState.value??{};this.columnState.set({...s,hidden:e,pinned:{...s.pinned,...t}})}for(let s of this.appCells(i)){let l=t[this.columnKey(s)];l&&this.setPin(s,l)}return this.syncColumns(),K(a),!0}setPin(e,t){e.hasAttribute("data-bk-pin-default")||e.setAttribute("data-bk-pin-default",e.getAttribute("data-pin")??"none"),t==="none"?e.removeAttribute("data-pin"):e.setAttribute("data-pin",t)}toggleColumn(e,t){let a=this.columnKey(e),i=new Set(this.hiddenSet);return t?i.delete(a):i.add(a),this.changeColumns([...i],{},this.i18n.t(t?"tableColumnShown":"tableColumnHidden",{column:this.text(e)}))}resetColumns(){let e=this.headRow;if(!e)return;let t={};for(let a of this.appCells(e)){let i=a.getAttribute("data-bk-pin-default");i&&(t[this.columnKey(a)]=i)}if(this.changeColumns([],t,this.i18n.t("tableColumnsReset"))){this.persistKey&&this.columnState.set(void 0);for(let a of this.appCells(e))a.removeAttribute("data-bk-pin-default")}}moveColumn(e,t){let a=this.headRow;if(!a)return;let i=this.appCells(a),o=i.indexOf(e),s=o+t;if(!this.canMove(i,o,s))return;let l=i.map(h=>this.columnKey(h)),[d]=l.splice(o,1);l.splice(s,0,d),M(this,"reorder",{type:"column",key:d,from:o,to:s,order:l},!0)&&(this.persistKey&&this.columnState.set({...this.columnState.value,order:l}),K(this.i18n.t("sortableMoved",{item:this.text(e),position:s+1,total:i.length})))}canMove(e,t,a){if(a<0||a>=e.length||a===t)return!1;let i=o=>o.getAttribute("data-pin")??"";return i(e[a])===i(e[t])}maxWidth(){return Math.max(Vs*2,this.clientWidth)}clampWidth(e,t=this.maxWidth()){return Math.round(Math.min(t,Math.max(Vs,e)))}setValue(e,t,a=this.maxWidth()){let i=e.querySelector(":scope > .bk-table-resize");if(!i)return;let o=Math.round(t);i.setAttribute("aria-valuenow",String(o)),i.setAttribute("aria-valuemin",String(Vs)),i.setAttribute("aria-valuemax",String(Math.max(o,Math.round(a)))),i.setAttribute("aria-valuetext",this.i18n.t("tableColumnWidth",{width:this.number.format(o)}))}setWidth(e,t,a){e.style.inlineSize=e.style.minInlineSize=`${t}px`,this.setValue(e,t,a)}columnWidths(){let e={},t=this.headRow;if(t)for(let a of this.appCells(t)){let i=a.style.inlineSize.endsWith("px")?parseFloat(a.style.inlineSize):NaN;Number.isFinite(i)&&(e[this.columnKey(a)]=Math.round(i))}return e}emitColumns(){M(this,"columns",{hidden:[...this.hiddenSet],pinned:this.pinned,widths:this.columnWidths()})}saveWidth(e,t){this.emitColumns(),this.persistKey&&this.widths.set({...this.widths.value,[this.columnKey(e)]:Math.round(t)})}resizeTo(e,t){let a=this.clampWidth(t);this.setWidth(e,a),this.saveWidth(e,a),this.syncPins(e.parentElement)}resetWidth(e){if(e.style.removeProperty("inline-size"),e.style.removeProperty("min-inline-size"),this.persistKey&&this.widths.value&&this.columnKey(e)in this.widths.value){let{[this.columnKey(e)]:t,...a}=this.widths.value;this.widths.set(a)}this.setValue(e,e.offsetWidth),this.syncPins(e.parentElement),this.emitColumns()}syncColumns(){let e=this.headRow;if(!e)return;let t=this.widths.value,a=this.columnState.value?.pinned,i=this.hiddenSet,o=this.columnMenu,s=new Set;for(let l of this.appCells(e)){let d=this.columnKey(l);a?.[d]&&(l.hasAttribute("data-bk-pin-default")?(l.getAttribute("data-pin")??"none")!==a[d]&&this.setPin(l,a[d]):this.setPin(l,a[d])),i.has(d)&&s.add(l.cellIndex);let h=l.querySelector(":scope > .bk-table-resize");if(!l.hasAttribute("data-resizable")){h?.remove();continue}o=!0;let p=t?.[d];h||(h=document.createElement("span"),h.className="bk-table-resize",h.setAttribute("role","separator"),h.setAttribute("aria-orientation","vertical"),h.tabIndex=0,h.innerHTML='<span class="bk-grip" aria-hidden="true"></span>',h.addEventListener("pointerdown",f=>this.onHandleDown(f,l,h)),l.append(h),p||this.setValue(l,l.offsetWidth)),p&&l.style.inlineSize!==`${p}px`&&this.setWidth(l,p),l.id||(l.id=`bk-table-col-${Math.random().toString(36).slice(2,9)}`),h.setAttribute("aria-controls",l.id);let u=this.i18n.t("tableResizeColumn",{column:this.text(l)});h.getAttribute("aria-label")!==u&&h.setAttribute("aria-label",u)}for(let l of this.columnRows)for(let d of l.cells){let h=s.has(d.cellIndex)&&!d.matches(ui);d.hasAttribute("data-bk-hidden")!==h&&d.toggleAttribute("data-bk-hidden",h)}o!==this.resizable&&(this.resizable=o),this.syncPins(e)}syncPins(e){let t=[...e.cells],a=l=>!l.hasAttribute("data-bk-hidden"),i=t.filter(l=>l.getAttribute("data-pin")==="start"&&a(l)),o=t.filter(l=>l.getAttribute("data-pin")==="end"&&a(l)).reverse(),s=this.columnRows;for(let l of s)if(l!==e)for(let d of l.cells){let h=e.cells[d.cellIndex]?.getAttribute("data-pin");d.hasAttribute("data-pin")&&h!==d.getAttribute("data-pin")&&(d.removeAttribute("data-pin"),d.removeAttribute("data-pin-edge"),d.style.removeProperty("--_bk-table-pin"))}for(let l of t)!l.hasAttribute("data-pin")&&l.hasAttribute("data-pin-edge")&&(l.removeAttribute("data-pin-edge"),l.style.removeProperty("--_bk-table-pin"));for(let[l,d]of[[i,"start"],[o,"end"]]){let h=0;l.forEach((p,u)=>{let f=p.cellIndex;for(let $ of s){if($.cells.length<=f)continue;let _=$.cells[f];_.getAttribute("data-pin")!==d&&_.setAttribute("data-pin",d),_.toggleAttribute("data-pin-edge",u===l.length-1),_.style.setProperty("--_bk-table-pin",`${h}px`)}h+=p.offsetWidth})}this.syncEdges()}syncEdges(){let e=this.renderRoot?.querySelector(".frame"),t=this.headRow;if(!e)return;let a=i=>t?[...t.cells].filter(o=>o.getAttribute("data-pin")===i).reduce((o,s)=>o+s.offsetWidth,0):0;for(let[i,o]of[["--_bk-scroll-edges-start","start"],["--_bk-scroll-edges-end","end"]]){let s=a(o),l=s?`${s}px`:"";e.style.getPropertyValue(i)!==l&&e.style.setProperty(i,l)}}onHandleDown(e,t,a){if(e.button!==0)return;e.preventDefault(),a.focus(),a.setPointerCapture(e.pointerId);let i=t.offsetWidth,o=e.clientX,s=this.maxWidth(),l=this.matches(":dir(rtl)")?-1:1,d=!1,h=u=>{!d&&Math.abs(u.clientX-o)<$c||(d||a.setAttribute("data-dragging",""),d=!0,this.setWidth(t,this.clampWidth(i+l*(u.clientX-o),s),s),this.syncPins(t.parentElement))},p=u=>{a.removeEventListener("pointermove",h),a.removeEventListener("pointerup",p),a.removeEventListener("pointercancel",p),a.removeAttribute("data-dragging"),d?this.saveWidth(t,t.offsetWidth):u.type==="pointerup"&&this.openColumnMenu(t,"resize",null,u.clientX,u.clientY)};a.addEventListener("pointermove",h),a.addEventListener("pointerup",p),a.addEventListener("pointercancel",p)}onHandleKey(e,t){let a=t.parentElement;if(!a)return;if(e.key==="Home"){e.preventDefault(),this.resetWidth(a);return}if(!["ArrowLeft","ArrowRight"].includes(e.key))return;e.preventDefault(),e.stopPropagation();let i=e.key==="ArrowRight"!==this.matches(":dir(rtl)"),o=e.shiftKey?Im:Qs;this.resizeTo(a,a.offsetWidth+(i?o:-o))}get columnMenuEl(){return this.renderRoot.querySelector(".column-menu")}async openColumnMenu(e,t,a,i,o){if(this.menuColumn=e,this.menuKind=t,this.requestUpdate(),await this.updateComplete,a){let s=a.getBoundingClientRect();i=this.matches(":dir(rtl)")?s.right:s.left,o=s.bottom,B(a,{haspopup:"menu",expanded:!0})}setTimeout(()=>this.columnMenuEl?.showAt(i??0,o??0,a??e))}onColumnMenuClose=()=>{let e=this.menuColumn?.querySelector(":scope > .bk-table-menu");e&&B(e,{haspopup:"menu",expanded:!1})};onColumnMenu(e){e.stopPropagation();let t=this.menuColumn;if(!t?.isConnected)return;let a=e.detail.value,i=this.headRow,o=this.matches(":dir(rtl)");if(a==="reset")return this.resetWidth(t);if(a==="wider"||a==="narrower"){e.preventDefault(),this.resizeTo(t,t.offsetWidth+(a==="wider"?Qs:-Qs));return}if(a==="sort-asc"||a==="sort-desc")return this.requestSort(t,a==="sort-asc"?"asc":"desc");if(a==="pin-start"||a==="pin-end"||a==="unpin"){let s=a==="unpin"?"none":a==="pin-start"?"start":"end";this.changeColumns([...this.hiddenSet],{[this.columnKey(t)]:s},this.i18n.t(s==="none"?"tableColumnUnpinned":"tableColumnPinned",{column:this.text(t)}));return}if(a==="move-left"||a==="move-right")return this.moveColumn(t,a==="move-right"!==o?1:-1);if(a==="hide")return void this.toggleColumn(t,!1);if(a==="reset-columns")return this.resetColumns();if(a.startsWith("col:")){e.preventDefault();let s=this.appCells(i).find(l=>this.columnKey(l)===a.slice(4));s&&!this.toggleColumn(s,s.hasAttribute("data-bk-hidden"))?this.requestUpdate():this.requestUpdate()}}columnItems(e){let t=this.i18n.t.bind(this.i18n),a=this.headRow,i=this.appCells(a),o=i.indexOf(e),s=i.filter(u=>!u.hasAttribute("data-bk-hidden")),l=i.filter(u=>u.hasAttribute("data-hideable")),d=e.getAttribute("data-pin"),h=this.matches(":dir(rtl)"),p=[];return this.sortable&&e.dataset.sort&&p.push([n`<bk-menu-item value="sort-asc" icon="arrow-up">${t("tableSortAscending")}</bk-menu-item>`,n`<bk-menu-item value="sort-desc" icon="arrow-down">${t("tableSortDescending")}</bk-menu-item>`]),p.push([...d!=="start"?[n`<bk-menu-item value="pin-start">${t("tablePinStart")}</bk-menu-item>`]:[],...d!=="end"?[n`<bk-menu-item value="pin-end">${t("tablePinEnd")}</bk-menu-item>`]:[],...d?[n`<bk-menu-item value="unpin">${t("tableUnpin")}</bk-menu-item>`]:[]]),e.hasAttribute("data-reorderable")&&p.push([n`<bk-menu-item value="move-left" icon="arrow-back" ?disabled=${!this.canMove(i,o,o+(h?1:-1))}>${t("tableMoveLeft")}</bk-menu-item>`,n`<bk-menu-item value="move-right" icon="arrow-forward" ?disabled=${!this.canMove(i,o,o+(h?-1:1))}>${t("tableMoveRight")}</bk-menu-item>`]),e.hasAttribute("data-hideable")&&p.push([n`<bk-menu-item value="hide" icon="visibility-off" ?disabled=${s.length<=1}>${t("tableHideColumn")}</bk-menu-item>`]),l.length&&p.push([n`<bk-menu-label>${t("tableColumns")}</bk-menu-label>`,...l.map(u=>{let f=!u.hasAttribute("data-bk-hidden");return n`<bk-menu-item type="checkbox" value=${`col:${this.columnKey(u)}`} ?checked=${f} ?disabled=${f&&s.length<=1}>${this.text(u)}</bk-menu-item>`}),n`<bk-menu-item value="reset-columns" icon="refresh">${t("tableResetColumns")}</bk-menu-item>`]),e.hasAttribute("data-resizable")&&p.push(this.resizeItems()),p.filter(u=>u.length).map((u,f)=>n`${f?n`<bk-menu-divider></bk-menu-divider>`:c}${u}`)}resizeItems(){return[n`<bk-menu-item value="wider" icon="add">${this.i18n.t("tableColumnWider")}</bk-menu-item>`,n`<bk-menu-item value="narrower" icon="remove">${this.i18n.t("tableColumnNarrower")}</bk-menu-item>`,n`<bk-menu-item value="reset" icon="refresh">${this.i18n.t("tableColumnReset")}</bk-menu-item>`]}syncHandles(){let e=[...this.headRows,...this.bodyRows,...this.footRows];if(!this.reorderable){for(let a of e)a.querySelector(":scope > [data-bk-handle]")?.remove();return}this.headRows.forEach((a,i)=>{let o=this.leadCell(a,"handle","th");if(i===0){let s=this.srText(o,this.i18n.t("tableOrder"));s.id||(s.id=`bk-table-order-${Math.random().toString(36).slice(2,9)}`)}});for(let a of this.footRows)this.leadCell(a,"handle","td");let t=this.instructions();for(let a of this.bodyRows){if(a.hasAttribute("data-detail"))continue;let i=this.leadCell(a,"handle","td");if(this.isGroupRow(a)){i.querySelector(":scope > .bk-table-handle")?.remove();continue}let o=i.querySelector(":scope > .bk-table-handle");if(!o){o=document.createElement("button"),o.type="button",o.className="bk-table-handle";let l=document.createElement("bk-icon");l.setAttribute("name","drag-indicator"),o.append(l),i.append(o)}let s=this.i18n.t("sortableHandle",{item:this.rowName(a)});o.getAttribute("aria-label")!==s&&o.setAttribute("aria-label",s),t&&o.getAttribute("aria-describedby")!==t.id&&o.setAttribute("aria-describedby",t.id)}}instructions(){let e=this.headRow?.querySelector(":scope > [data-bk-handle]");if(!e)return null;let t=e.querySelector(":scope > .bk-table-help");t||(t=document.createElement("span"),t.className="bk-table-sr bk-table-help",t.hidden=!0,t.id=`bk-table-help-${Math.random().toString(36).slice(2,9)}`,e.append(t));let a=this.i18n.t("sortableInstructions");return t.textContent!==a&&(t.textContent=a),t}get movableRows(){return this.dataRows.filter(e=>!e.hidden&&!this.isGroupRow(e))}startLift(e,t){let a=this.movableRows,i=a.indexOf(e);return i<0?null:(this.lift={row:e,rows:a,from:i,to:i,mode:t},e.setAttribute("data-bk-lifted",""),t==="keyboard"&&K(this.i18n.t("sortablePickedUp",{item:this.rowName(e),position:i+1,total:a.length})),this.lift)}moveLift(e){let t=this.lift;if(t){t.to=Math.max(0,Math.min(t.rows.length-1,e));for(let a of t.rows)a.removeAttribute("data-bk-drop");t.to!==t.from&&t.rows[t.to].setAttribute("data-bk-drop",t.to<t.from?"before":"after"),t.mode==="keyboard"&&K(this.i18n.t("sortableMoved",{item:this.rowName(t.row),position:t.to+1,total:t.rows.length}))}}endLift(e){let t=this.lift;if(!t)return;this.lift=null,t.row.removeAttribute("data-bk-lifted");for(let i of t.rows)i.removeAttribute("data-bk-drop");let a=this.rowName(t.row);if(!e||t.to===t.from){t.mode==="keyboard"&&K(this.i18n.t("sortableCancelled",{item:a,position:t.from+1,total:t.rows.length}));return}this.requestMove(t.row,t.from,t.to,t.rows.length)}requestMove(e,t,a,i){let o=e.dataset.key;M(this,"reorder",{type:"row",key:o,from:t,to:a},!0)&&(K(this.i18n.t("sortableDropped",{item:this.rowName(e),position:a+1,total:i})),o!==void 0&&requestAnimationFrame(()=>{let l=this.keyedRows.find(d=>d.dataset.key===o)?.querySelector(":scope > [data-bk-handle] > .bk-table-handle");l&&!l.matches(":focus")&&l.focus()}))}onLiftKey(e,t){let a=this.lift;if(!a)return e.key!==" "&&e.key!=="Enter"?!1:(e.preventDefault(),this.startLift(t,"keyboard"),!0);let i={ArrowUp:a.to-1,ArrowDown:a.to+1,Home:0,End:a.rows.length-1};return e.key in i?(e.preventDefault(),this.moveLift(i[e.key])):e.key===" "||e.key==="Enter"?(e.preventDefault(),this.endLift(!0)):e.key==="Escape"?(e.preventDefault(),e.stopPropagation(),this.endLift(!1)):e.key!=="Tab"&&e.key!=="Shift"&&e.preventDefault(),!0}onPointerDown=e=>{let t=e.target?.closest?.(".bk-table-handle");if(!t||t.closest("bk-table")!==this||e.button!==0||this.lift)return;let a=t.closest("tr");e.preventDefault(),t.focus(),t.setPointerCapture(e.pointerId);let i=e.clientY,o=!1,s=[],l=h=>{if(!o){if(Math.abs(h.clientY-i)<$c)return;let f=this.startLift(a,"pointer");if(!f)return;o=!0,s=f.rows.map($=>{let _=$.getBoundingClientRect();return _.top+_.height/2})}let p=this.lift,u=s.findIndex(f=>h.clientY<f);u<0?u=s.length-1:u>p.from&&(u-=1),this.moveLift(u)},d=h=>{t.removeEventListener("pointermove",l),t.removeEventListener("pointerup",d),t.removeEventListener("pointercancel",d),o?this.endLift(h.type==="pointerup"):h.type==="pointerup"&&this.openRowMenu(a,t)};t.addEventListener("pointermove",l),t.addEventListener("pointerup",d),t.addEventListener("pointercancel",d)};openRowMenu(e,t){this.handleRow=e,this.requestUpdate(),aa(this,t)}get rowActions(){let e=this.handleRow;if(!e?.isConnected)return[];let t=this.movableRows,a=t.indexOf(e),i=s=>()=>this.requestMove(e,a,s,t.length),o=this.i18n.t.bind(this.i18n);return[{key:"up",label:o("sortableMoveUp"),disabled:a<=0,run:i(a-1)},{key:"down",label:o("sortableMoveDown"),disabled:a>=t.length-1,run:i(a+1)},{key:"top",label:o("sortableMoveTop"),disabled:a<=0,divider:!0,run:i(0)},{key:"bottom",label:o("sortableMoveBottom"),disabled:a>=t.length-1,run:i(t.length-1)}]}get cards(){return this.internals.states.has("cards")}setRole(e,t){let a=e.hasAttribute("data-bk-role");if(!t){a&&(e.removeAttribute("role"),e.removeAttribute("data-bk-role"));return}!a&&e.hasAttribute("role")||(e.getAttribute("role")!==t&&e.setAttribute("role",t),a||e.setAttribute("data-bk-role",""))}syncRoles(){let e=this.table,t=this.navigation==="cell",a=this.cards;this.setRole(e,this.tree?"treegrid":t?"grid":a?"table":null);for(let i of e.querySelectorAll(":scope > :is(thead, tbody, tfoot)"))this.setRole(i,a?"rowgroup":null);for(let i of this.querySelectorAll(_c)){this.setRole(i,a?"row":null);let o=i.parentElement?.localName==="thead";for(let s of i.cells)s.localName==="td"?this.setRole(s,t||this.tree?"gridcell":a?"cell":null):this.setRole(s,a?o||s.getAttribute("scope")==="col"?"columnheader":"rowheader":null)}if(this.virtual&&this.renderRow){let i=this.headRows.length;e.setAttribute("aria-rowcount",String(i+(this.rows?.length??0)+this.footRows.length)),this.headRows.forEach((o,s)=>o.setAttribute("aria-rowindex",String(s+1))),this.footRows.forEach((o,s)=>o.setAttribute("aria-rowindex",String(i+(this.rows?.length??0)+s+1)))}else e.hasAttribute("aria-rowcount")&&e.removeAttribute("aria-rowcount")}setTab(e,t){if(t===null){if(!e.hasAttribute("data-bk-tabindex"))return;let a=e.getAttribute("data-bk-tabindex");a?e.setAttribute("tabindex",a):e.removeAttribute("tabindex"),e.removeAttribute("data-bk-tabindex");return}e.hasAttribute("data-bk-tabindex")||e.setAttribute("data-bk-tabindex",e.getAttribute("tabindex")??""),e.getAttribute("tabindex")!==String(t)&&e.setAttribute("tabindex",String(t))}widgets(e){return[...e.querySelectorAll(Hm)].filter(t=>!t.closest(".bk-table-editor")&&!t.closest(".bk-table-sr")&&t.closest("td, th")===e)}target(e){let t=this.widgets(e);return t.length===1?t[0]:e}get gridRows(){return[...this.headRows,...this.bodyRows.filter(e=>!e.hidden),...this.footRows]}visibleCells(e){return[...e.cells].filter(t=>!t.hasAttribute("data-bk-hidden"))}syncFocus(){let e=this.table,t=this.navigation==="cell",a=[...e.querySelectorAll("[data-bk-tabindex]")].filter(d=>d.closest("bk-table")===this);if(!t&&!this.tree){for(let d of a)this.setTab(d,null);this.stop=null;return}let i=this.gridRows,o=[];if(this.tree&&o.push(...this.dataRows),t)for(let d of i)for(let h of d.cells)o.push(h,...this.widgets(h));let s=new Set(o);for(let d of a)s.has(d)||this.setTab(d,null);if(!(d=>!!d&&d.isConnected&&s.has(d)&&!d.closest("[hidden], [data-bk-hidden]"))(this.stop)){let d=this.tree?this.dataRows.find(h=>!h.hidden):i[0]&&this.visibleCells(i[0])[0];this.stop=d?this.tree?d:this.target(d):null}for(let d of o)this.setTab(d,d===this.stop?0:-1)}focusStop(e){e&&(this.stop&&this.stop!==e&&this.stop.isConnected&&this.setTab(this.stop,-1),this.stop=e,this.setTab(e,0),e.focus())}onFocusIn=e=>{let t=e.target;if(t.closest?.("bk-table")!==this||t.closest(".bk-table-editor")||this.navigation!=="cell"&&!this.tree)return;let a=t.closest("td, th"),i=this.navigation==="cell"&&a?t:this.tree?t.closest("tr"):null;!i||i===this.stop||!i.hasAttribute("data-bk-tabindex")||(this.stop?.isConnected&&this.setTab(this.stop,-1),this.stop=i,this.setTab(this.stop,0))};onFocusOut=e=>{this.shiftDown=!1;let t=e.target;this.lift?.mode==="keyboard"&&t.classList?.contains("bk-table-handle")&&this.endLift(!1),this.editing&&t.closest?.(".bk-table-editor")&&!this.editing.field.contains(e.relatedTarget)&&setTimeout(()=>this.editing&&!this.editing.field.matches(":focus-within")&&this.commitEdit(!1,!1))};async rowAt(e){let t=this.headRows;if(e<t.length)return t[e]??null;if(this.virtual&&this.renderRow){let a=this.rows?.length??0;if(e<t.length+a){let i=e-t.length;return this.vc.reveal(i),this.requestUpdate(),await this.updateComplete,T(this)?.querySelector(`:scope > table > tbody > tr[data-bk-index="${i}"]`)??null}return this.footRows[e-t.length-a]??null}return this.gridRows[e]??null}rowIndex(e){let t=this.headRows;if(this.virtual&&this.renderRow){let i=this.rows?.length??0,o=t.length+i+this.footRows.length;if(t.includes(e))return[t.indexOf(e),o];let s=e.hasAttribute("data-detail")?e.previousElementSibling:e;return s?.dataset.bkIndex!==void 0?[t.length+Number(s.dataset.bkIndex),o]:[t.length+i+this.footRows.indexOf(e),o]}let a=this.gridRows;return[a.indexOf(e),a.length]}pageRows(){let e=this.scroller,t=this.dataRows[0];return!e||!t||e.scrollHeight<=e.clientHeight?Fm:Math.max(1,Math.floor(e.clientHeight/Math.max(1,t.offsetHeight))-1)}async onGridKey(e,t){let a=t.parentElement,i=this.matches(":dir(rtl)"),o=e.ctrlKey||e.metaKey,l=this.visibleCells(a).indexOf(t),[d,h]=this.rowIndex(a),p=d,u=l;switch(e.key){case"ArrowRight":u=l+(i?-1:1);break;case"ArrowLeft":if(this.tree&&l===0&&a.hasAttribute("data-bk-tree")){e.preventDefault(),this.focusStop(a);return}u=l+(i?1:-1);break;case"ArrowDown":p=d+1;break;case"ArrowUp":p=d-1;break;case"Home":u=0,o&&(p=0);break;case"End":u=1/0,o&&(p=h-1);break;case"PageDown":p=d+this.pageRows();break;case"PageUp":p=d-this.pageRows();break;default:return}e.preventDefault(),p=Math.max(0,Math.min(h-1,p));let f=p===d?a:await this.rowAt(p);if(!f)return;let $=this.visibleCells(f),_=$[Math.max(0,Math.min($.length-1,u))];_&&this.focusStop(this.target(_))}onTreeKey(e,t){let a=this.dataRows.filter(h=>!h.hidden),i=a.indexOf(t),o=t.hasAttribute("data-bk-parent"),s=t.hasAttribute("data-expanded"),l=this.matches(":dir(rtl)");switch(l&&e.key==="ArrowRight"?"ArrowLeft":l&&e.key==="ArrowLeft"?"ArrowRight":e.key){case"ArrowDown":this.focusStop(a[i+1]);break;case"ArrowUp":this.focusStop(a[i-1]);break;case"Home":this.focusStop(a[0]);break;case"End":this.focusStop(a.at(-1));break;case"ArrowRight":o&&!s?this.toggleOpen(t,!0):this.navigation==="cell"&&this.focusStop(this.target(this.visibleCells(t)[0]));break;case"ArrowLeft":if(o&&s)this.toggleOpen(t,!1);else{let h=this.level(t);this.focusStop(a.slice(0,i).reverse().find(p=>this.level(p)<h))}break;case"Enter":if(!o)return;this.toggleOpen(t);break;case" ":{let h=t.querySelector(":scope > [data-bk-select] > bk-checkbox");if(!h)return;h.click();break}default:return}e.preventDefault()}async startEdit(e){if(this.editing||!e.hasAttribute("data-editable")||this.navigation!=="cell")return;let t=yc.start();if(t&&(await t,this.editing))return;let a=this.headOf(e),i=this.cellValue(e),o=document.createElement(e.dataset.field==="number"?"bk-input-number":"bk-input-text");o.className="bk-table-editor",o.setAttribute("size","sm"),o.setAttribute("aria-label",a?this.text(a):""),o.value=i,e.setAttribute("data-bk-editing",""),e.append(o),this.editing={cell:e,field:o,old:i},await o.updateComplete,o.focus(),o.shadowRoot?.querySelector("input")?.select?.()}commitEdit(e,t=!0){let a=this.editing;if(!a)return;let{cell:i,field:o,old:s}=a,l=String(o.value??"");if(!e&&o.checkValidity&&!o.checkValidity()){o.reportValidity?.();return}if(this.editing=null,o.remove(),i.removeAttribute("data-bk-editing"),t&&this.focusStop(i),e||l===s)return;let d=this.headOf(i),h=i.parentElement;M(this,"edit",{key:h.dataset.key,column:d?this.columnKey(d):String(i.cellIndex),value:l,oldValue:s},!0)&&K(this.i18n.t("tableCellChanged",{column:d?this.text(d):"",value:l}))}onDoubleClick=e=>{let t=e.target?.closest?.("td[data-editable]");t&&t.closest("bk-table")===this&&this.startEdit(t)};onKeydown=e=>{let t=e.target;if(e.defaultPrevented||!t?.closest||t.closest("bk-table")!==this)return;if(this.editing&&t.closest(".bk-table-editor")){e.key==="Enter"?(e.preventDefault(),this.commitEdit(!1)):e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.commitEdit(!0));return}if(!this.table?.contains(t))return;if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==="c"){if(t.closest("input, textarea, [contenteditable]")||!document.getSelection()?.isCollapsed)return;(this.selection&&this.keys.size||this.navigation==="cell")&&(e.preventDefault(),this.copySelection());return}if(e.altKey)return;let a=t.closest(".bk-table-resize");if(a&&!e.ctrlKey&&!e.metaKey&&["ArrowLeft","ArrowRight","Home"].includes(e.key))return this.onHandleKey(e,a);let i=t.closest(".bk-table-handle");if(i&&this.onLiftKey(e,i.closest("tr")))return;let o=t.closest("td, th");if(this.tree&&t.localName==="tr"&&t.hasAttribute("data-bk-tree"))return this.onTreeKey(e,t);if(this.navigation==="cell"&&o){if(t===o&&(e.key==="Enter"||e.key==="F2")){if(o.hasAttribute("data-editable")){e.preventDefault(),this.startEdit(o);return}let d=this.widgets(o);if(d.length>1){e.preventDefault(),d[0].focus();return}}if(t!==o&&e.key==="Escape"&&this.widgets(o).length>1){e.preventDefault(),this.focusStop(o);return}if(["ArrowRight","ArrowLeft","ArrowDown","ArrowUp","Home","End","PageDown","PageUp"].includes(e.key)){if(t!==o&&t.closest("input, textarea, select, [contenteditable]"))return;this.onGridKey(e,o)}return}if(e.ctrlKey||e.metaKey||this.selection!=="single"&&this.selection!=="multiple")return;let s=t.closest("tr[data-bk-selectable]");if(!s)return;let l=s.querySelector(":scope > [data-bk-select] > bk-checkbox");(e.key==="ArrowDown"||e.key==="ArrowUp")&&t===l&&(e.preventDefault(),this.moveSelectionFocus(s,e.key==="ArrowDown"?1:-1))};async moveSelectionFocus(e,t){let a;if(this.virtual&&this.renderRow&&e.dataset.bkIndex!==void 0){let i=Number(e.dataset.bkIndex)+t;if(i<0||i>=(this.rows?.length??0))return;a=await this.rowAt(this.headRows.length+i)}else{let i=this.keyedRows.filter(o=>!o.hidden);a=i[i.indexOf(e)+t]}a?.querySelector(":scope > [data-bk-select] > bk-checkbox")?.focus()}syncCards(){let e=this.headRow,t=this.cards;for(let a of this.querySelectorAll(":scope > table > :is(tbody, tfoot) > tr")){if(a.hasAttribute("data-bk-spacer")||a.hasAttribute("data-detail"))continue;let i=!!a.querySelector(':scope > th[scope="rowgroup"]');for(let o of this.appCells(a)){let s=t&&e&&!i?e.cells[o.cellIndex]:null,l=s?.dataset.card,d=l==="title"||!l&&o.localName==="th"&&a.parentElement?.localName==="tbody",h=s&&!d&&l!=="meta"?this.text(s):null;h?o.getAttribute("data-bk-label")!==h&&o.setAttribute("data-bk-label",h):o.removeAttribute("data-bk-label"),l?o.getAttribute("data-bk-card")!==l&&o.setAttribute("data-bk-card",l):o.removeAttribute("data-bk-card");let p=t&&o.dataset.type!=="number"&&s?.dataset.type==="number";o.hasAttribute("data-bk-number")!==p&&o.toggleAttribute("data-bk-number",p)}}}syncMarks(){let e=this.headRow,t=this.columnRows.filter(o=>!o.hasAttribute("data-bk-spacer")),a=new Set,i=new Set;if(e)for(let o of this.appCells(e)){let s=o.hasAttribute("data-highlight");s&&a.add(o.cellIndex),o.dataset.type==="check"&&i.add(o.cellIndex);let l=o.querySelector(":scope > [data-bk-note]");if(!s){l?.remove();continue}l||(l=document.createElement("span"),l.className="bk-table-sr",l.setAttribute("data-bk-note",""),o.append(l));let d=` ${o.getAttribute("data-highlight")?.trim()||this.i18n.t("tableRecommended")}`;l.textContent!==d&&(l.textContent=d)}t.forEach((o,s)=>{let l=o.parentElement?.localName==="thead";for(let d of this.appCells(o)){let h=s===0?"first":s===t.length-1?"last":"";a.has(d.cellIndex)?d.getAttribute("data-bk-highlight")!==h&&d.setAttribute("data-bk-highlight",h):d.removeAttribute("data-bk-highlight");let p=!l&&(d.dataset.type??(i.has(d.cellIndex)?"check":""))==="check";d.hasAttribute("data-bk-check-column")!==p&&d.toggleAttribute("data-bk-check-column",p),this.syncCheck(d,p)}})}syncCheck(e,t){let a=e.querySelector(":scope > .bk-table-check"),i=e.querySelector(":scope > [data-bk-check-value]"),s=(t?e.dataset.value??[...e.childNodes].filter(z=>z!==a&&z.nodeType!==Node.COMMENT_NODE).map(z=>z.textContent).join(""):"").trim().toLowerCase(),l=[this.i18n.t("tableYes"),this.i18n.t("tableNo")].map(z=>z.toLowerCase()),d=Um.has(s)||s===l[0];if(!(t&&(d||Wm.has(s)||s===l[1]))){if(!a)return;a.remove(),i?.replaceWith(...i.childNodes),e.removeAttribute("data-bk-check");return}i||(i=document.createElement("span"),i.setAttribute("data-bk-check-value",""),i.hidden=!0,e.append(i));let p=[...e.childNodes].filter(z=>z!==a&&z!==i);p.length&&i.append(...p);let u=d?"yes":"no";a||(a=document.createElement("span"),a.className="bk-table-check",a.append(document.createElement("bk-icon"),Object.assign(document.createElement("span"),{className:"bk-table-sr"})),e.prepend(a));let f=a.querySelector("bk-icon"),$=d?"check":"remove";f.getAttribute("name")!==$&&f.setAttribute("name",$);let _=this.i18n.t(d?"tableYes":"tableNo"),R=a.querySelector(".bk-table-sr");R.textContent!==_&&(R.textContent=_),e.getAttribute("data-bk-check")!==u&&e.setAttribute("data-bk-check",u)}get columnCount(){let e=this.headRow;return e?this.visibleCells(e).length:1}syncState(){let e=this.table,t=this.isEmpty;t!==this.empty&&(this.empty=t);let a=e.querySelector(":scope > tbody[data-bk-state]"),i=this.busy&&t?Math.max(1,this.skeletonRows||0):0;if(!i){a?.remove();return}a||(a=document.createElement("tbody"),a.setAttribute("data-bk-state",""),a.setAttribute("aria-hidden","true"),e.append(a));let o=this.columnCount;a.rows.length===i&&a.rows[0]?.cells.length===o||a.replaceChildren(...Array.from({length:i},()=>{let s=document.createElement("tr");s.setAttribute("data-bk-skeleton","");for(let l=0;l<o;l++)s.append(Object.assign(document.createElement("td"),{innerHTML:"<bk-skeleton></bk-skeleton>"}));return s}))}renderWindow(){let e=this.body;if(!e||!this.renderRow)return;let t=this.rows??[],a=this.vc,i=a.offset,o=Math.max(0,a.total-a.top(a.end)),s=this.columnCount,l=f=>n`<tr data-bk-spacer aria-hidden="true"><td colspan=${s} style=${G({blockSize:`${f}px`})}></td></tr>`,d=this.virtualDetails&&this.rowKey?this.openSet:null,h=(f,$)=>{let _=d?this.rowKey(f,$):void 0,R=_!==void 0&&d.has(_)?this.renderDetail(f,$):c,z=R===c||R===null||R===void 0||R===""?c:n`<tr data-detail data-bk-detail=${_}><td colspan=${s}>${R}</td></tr>`;return Bm(this.renderRow(f,$),z)};D(n`${i>0?l(i):c}${t.slice(a.start,a.end).map((f,$)=>h(f,a.start+$))}${o>0?l(o):c}`,e);let p=this.headRows.length,u=a.start;for(let f of e.rows)f.hasAttribute("data-bk-spacer")||f.hasAttribute("data-detail")||(f.setAttribute("data-bk-index",String(u)),f.setAttribute("aria-rowindex",String(p+u+1)),d&&f.dataset.key!==void 0&&f.toggleAttribute("data-expanded",d.has(f.dataset.key)),u++);this.detailSizes.disconnect();for(let f of e.querySelectorAll(":scope > tr[data-bk-detail]"))f.cells[0]&&this.detailSizes.observe(f.cells[0]);this.syncAll()}clearWindow(){let e=this.body;e&&D(c,e)}measure(){let e=this.scroller,t=!!e&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1);t!==this.scrolling&&(this.scrolling=t),e&&e.scrollWidth>e.clientWidth+1?this.internals.states.add("scrolls-inline"):this.internals.states.delete("scrolls-inline");let a=T(this)?.querySelector(":scope > table > thead"),i=T(this)?.querySelector(":scope > table > tfoot"),o=this.stickyHeader&&a?`${a.offsetHeight}px`:"",s=this.stickyFooter&&i?`${i.offsetHeight}px`:"";e&&e.style.scrollPaddingBlockStart!==o&&(e.style.scrollPaddingBlockStart=o),e&&e.style.scrollPaddingBlockEnd!==s&&(e.style.scrollPaddingBlockEnd=s),this.syncEdges();let l=this.renderRoot.querySelector(".probe"),d=this.responsive==="cards"&&!!l&&this.clientWidth>0&&this.clientWidth<parseFloat(getComputedStyle(l).marginInlineStart);d!==this.cards&&(d?this.internals.states.add("cards"):this.internals.states.delete("cards"),this.syncAll(),this.requestUpdate(),d&&this.sortable&&xc.start());let h=this.headRow;h&&h.querySelector("[data-pin]")&&this.syncPins(h)}get regionName(){let e=T(this)?.querySelector(":scope > table > caption")?.textContent?.replace(/\s+/g," ").trim();return this.label||e||this.i18n.t("table")}render(){let e=this.menuColumn?this.text(this.menuColumn):"",t=this.filterItems,a=this.slots.has("error"),i=this.empty&&!this.busy&&!a&&this.slots.has("empty"),o=this.filterKey?this.headRow&&this.appCells(this.headRow).find(h=>h.dataset.filter===this.filterKey):null,s=this.i18n.t("tableFilterColumn",{column:o?this.text(o):""}),l=this.sortable&&this.cards&&this.headRow?this.appCells(this.headRow).filter(h=>h.dataset.sort).map(h=>({key:h.dataset.sort,text:this.text(h)||h.dataset.sort})):[],d=this.sortDir==="desc";return n`${l.length?n`<div class="card-sort" part="card-sort">
      <bk-select size="sm" label-position="start" label=${this.i18n.t("tableSortBy")} placeholder=${this.sortKey?c:this.i18n.t("tableSortBy")}
        .value=${this.sortKey??""} @input=${h=>h.stopPropagation()} @change=${this.onCardSort}>
        ${l.map(h=>n`<option value=${h.key}>${h.text}</option>`)}
      </bk-select>
      <bk-button size="sm" variant="outline" icon=${d?"arrow-down":"arrow-up"} ?disabled=${!this.sortKey}
        label=${this.i18n.t(d?"tableSortAscending":"tableSortDescending")} @click=${this.onCardSortDir}></bk-button>
    </div>`:c}
    ${t.length?n`<bk-filter-bar class="filter-bar" part="filter-bar" .items=${t}
        @remove=${this.onFilterRemove} @clear=${this.onFilterClear}></bk-filter-bar>`:c}
    <div class="frame bk-edges">
      <div class="scroller bk-edges-viewport" part="scroller" tabindex=${this.scrolling?"0":c} ?inert=${this.busyState.inert&&!this.empty}
        role=${this.scrolling?"region":c} aria-label=${this.scrolling?this.regionName:c}>
        <slot @slotchange=${()=>{this.observedTable=null,this.observe()}}></slot>
        <div class="state" part="state" ?hidden=${!a&&!i}>
          <div role="alert" ?hidden=${!a}><slot name="error"></slot></div>
          <div ?hidden=${!i}><slot name="empty"></slot></div>
        </div>
        ${this.virtual?n`<div class="sentinel"></div>`:c}
      </div>
      ${this.cards?c:ci("inline")}
      ${this.empty?c:this.busyState.veil()}
    </div>
    ${this.responsive==="cards"?n`<div class="probe" aria-hidden="true"></div>`:c}
    ${this.resizable?n`<bk-menu-context class="column-menu" exportparts="menu: column-menu"
        label=${this.i18n.t(this.menuKind==="resize"?"tableResizeColumn":"tableColumnMenu",{column:e})}
        @select=${this.onColumnMenu} @close=${this.onColumnMenuClose}>
      ${this.menuColumn?this.menuKind==="resize"?this.resizeItems():this.columnItems(this.menuColumn):this.resizeItems()}
    </bk-menu-context>`:c}
    ${this.filterable?n`<div class="filter-anchor"><bk-popover class="filter-popover" part="filter-popover" label=${s} @close=${this.onFilterClose}>
      <div class="filter-body">
        ${this.filterKey?n`<slot name=${`filter-${this.filterKey}`}></slot>`:c}
        <div class="filter-actions">
          <bk-button variant="ghost" size="sm" @click=${()=>this.onFilterApply(!0)}>${this.i18n.t("tableFilterClear")}</bk-button>
          <bk-button variant="solid" size="sm" @click=${()=>this.onFilterApply(!1)}>${this.i18n.t("tableFilterApply")}</bk-button>
        </div>
      </div>
    </bk-popover></div>`:c}
    ${this.reorderable?ea(this.handleRow?this.i18n.t("sortableHandle",{item:this.rowName(this.handleRow)}):"",this.rowActions):c}`}};g("bk-table",Js);var Zm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M324-111.5Q251-143 197-197t-85.5-127Q80-397 80-480t31.5-156Q143-709 197-763t127-85.5Q397-880 480-880t156 31.5Q709-817 763-763t85.5 127Q880-563 880-480t-31.5 156Q817-251 763-197t-127 85.5Q563-80 480-80t-156-31.5ZM480-140q61.01 0 117.51-20.5Q654-181 699-220L220-699q-38 46-59 102.17T140-480q0 142.37 98.81 241.19Q337.63-140 480-140Zm259-121q37-45 59-101.49 22-56.5 22-117.51 0-142.38-98.81-241.19T480-820q-60.66 0-116.83 21T261-739l478 478ZM480-480Z"/></svg>';y({block:Zm});var Vm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M310-453h340q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5H310q-12.75 0-21.37 8.68-8.63 8.67-8.63 21.5 0 12.82 8.63 21.32 8.62 8.5 21.37 8.5ZM480.27-80q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Zm.23-60Q622-140 721-239.5t99-241Q820-622 721.19-721T480-820q-141 0-240.5 98.81T140-480q0 141 99.5 240.5t241 99.5Zm-.5-340Z"/></svg>';y({"do-not-disturb-on":Vm});var Qm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M544.5-911.38q8.5 8.63 8.5 21.38v370q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-370q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62Zm-167 40q8.5 8.63 8.5 21.38v330q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-330q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62ZM495.06-40q-139.94 0-237.5-97T160-374v-396q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v396q0 114.87 79.8 194.43Q379.59-100 494.8-100 610-100 691-180.5 772-261 780-376v-154h-10q-21.25 0-35.62 14.37Q720-501.25 720-480v120q0 12.75-8.62 21.37Q702.75-330 690-330h-80q-38 0-64 26t-26 64v30q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-30q0-63 43.5-106.5T610-390h50v-420q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v232q11-6 24-9t26-3h40q12.75 0 21.38 8.62Q840-572.75 840-560v184q-8 141-106.5 238.5T495.06-40ZM530-345Z"/></svg>';y({"front-hand":Qm});var Gm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-156t86-127Q252-817 325-848.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 82-31.5 155T763-197.5q-54 54.5-127 86T480-80Zm0-60q142 0 241-99.5T820-480q0-142-99-241t-241-99q-141 0-240.5 99T140-480q0 141 99.5 240.5T480-140Z"/></svg>';y({"radio-button-unchecked":Gm});S("de","components/bk-tasks-item",{content:"Inhalt",taskCancelled:"abgebrochen",taskDone:"erledigt",taskError:"fehlgeschlagen",taskPending:"in der Warteschlange",taskRunning:"l\xE4uft",taskSkipped:"\xFCbersprungen",taskWaiting:"wartet auf Sie"});var Tc={pending:"radio-button-unchecked",running:"",waiting:"front-hand",done:"check-circle",error:"error",skipped:"do-not-disturb-on",cancelled:"block"},Cc={pending:"taskPending",running:"taskRunning",waiting:"taskWaiting",done:"taskDone",error:"taskError",skipped:"taskSkipped",cancelled:"taskCancelled"},Ya=class extends w{static shadowRootOptions={...w.shadowRootOptions,delegatesFocus:!0};static properties={state:{reflect:!0,useDefault:!0},heading:{},description:{},level:{type:Number},open:{type:Boolean,reflect:!0},stateText:{attribute:"state-text"}};i18n=new C(this);slots=new A(this);internals=this.attachInternals();constructor(){super(),this.state="pending",this.heading="",this.description="",this.open=!1,this.stateText=""}static styles=[x,I,de,m`
    :host {
      display: block;
      --_bk-tasks-item-pad-i: var(--bk-tasks-item-padding-inline, var(--bk-space-2));
      --_bk-tasks-item-gap: var(--bk-tasks-item-gap, var(--bk-space-2-5));
      --_bk-tasks-item-sym: var(--bk-tasks-item-symbol-size, var(--bk-icon-md));
      --_bk-tasks-nest: 0px;
      /* In a divided list the tint of the row keeps off the hairlines: the item has an inset (bk-tasks sets it). */
      padding-block: var(--_bk-tasks-inset, 0px);
    }
    .row {
      display: flex; align-items: flex-start; gap: var(--_bk-tasks-item-gap); inline-size: 100%; margin: 0; border: 0; background: none;
      padding: var(--bk-tasks-item-padding-block, var(--bk-row-pad)) var(--_bk-tasks-item-pad-i);
      border-radius: var(--bk-tasks-item-radius, var(--bk-radius-md));
      font: inherit; text-align: start; color: var(--bk-tasks-item-fg, var(--bk-text));
      --_bk-interactive-hover: var(--bk-tasks-item-hover-bg, var(--bk-hover));
      --_bk-interactive-pressed: var(--bk-tasks-item-pressed-bg, var(--bk-pressed));
      --_bk-interactive-focus-offset: var(--bk-focus-offset-inset);
    }
    :host([open]:state(expandable)) .row { background: var(--bk-tasks-item-open-bg, var(--bk-selected)); }
    .heading { margin: 0; font: inherit; }
    /* The symbol and the chevron stand on the first line of the title. */
    .symbol, .chevron { flex: none; display: grid; place-items: center; block-size: 1lh; line-height: var(--bk-line-height-heading); }
    .symbol { inline-size: var(--_bk-tasks-item-sym); --bk-icon-size: var(--_bk-tasks-item-sym); --bk-spinner-size: var(--_bk-tasks-item-sym); color: var(--bk-tasks-item-muted-fg, var(--bk-text-muted)); }
    :host([state="done"]) .symbol { color: var(--bk-tasks-item-done-fg, var(--bk-success-text)); }
    :host([state="running"]) .symbol { color: var(--bk-tasks-item-running-fg, var(--bk-accent-text)); }
    :host([state="waiting"]) .symbol { color: var(--bk-tasks-item-waiting-fg, var(--bk-attention-text)); }
    :host([state="error"]) .symbol { color: var(--bk-tasks-item-error-fg, var(--bk-danger-text)); }
    .text { flex: 1 1 auto; min-inline-size: 0; display: flex; flex-direction: column; }
    .title {
      overflow-wrap: anywhere; font-size: var(--bk-type-body); line-height: var(--bk-line-height-heading);
      font-weight: var(--bk-tasks-item-title-weight, var(--bk-weight-regular));
    }
    .description {
      color: var(--bk-tasks-item-description-fg, var(--bk-text-muted)); font-size: var(--bk-type-small); line-height: var(--bk-line-height-body);
    }
    .end {
      flex: none; display: inline-flex; align-items: center; gap: var(--bk-space-cluster); block-size: 1lh;
      line-height: var(--bk-line-height-heading); color: var(--bk-tasks-item-end-fg, var(--bk-text-muted));
      font-size: var(--bk-type-small); font-variant-numeric: tabular-nums;
    }
    .chevron { inline-size: var(--bk-icon-md); color: var(--bk-text-muted); --bk-icon-size: var(--bk-icon-md); }
    .chevron bk-icon { transition: rotate var(--bk-duration-fast) var(--bk-ease); }
    :host([open]) .chevron bk-icon { rotate: 180deg; }
    .content {
      display: block; min-inline-size: 0;
      padding-block: var(--bk-tasks-item-content-gap, var(--bk-space-2));
      padding-inline: calc(var(--_bk-tasks-item-pad-i) + var(--_bk-tasks-item-sym) + var(--_bk-tasks-item-gap)) var(--_bk-tasks-item-pad-i);
    }
    /* A list of steps in the content, also inside a wrapper: its symbols stand under the title, its ends and chevrons
       under the row's. The list reads this inset (bk-tasks); the rest of the item has none. */
    .content { --_bk-tasks-nest: var(--_bk-tasks-item-pad-i); }
    @media (prefers-reduced-motion: reduce) { .chevron bk-icon { transition: none; } }
    @media (forced-colors: active) {
      .row:focus-visible { outline-color: Highlight; }
      :host([open]:state(expandable)) .row { border: var(--bk-border-width) solid CanvasText; }
    }
  `];willUpdate(e){super.willUpdate(e),this.internals.role=this.parentElement?.localName==="bk-tasks"?"listitem":null,this.slots.has()?this.internals.states.add("expandable"):this.internals.states.delete("expandable")}toggle(e=!this.open){e!==this.open&&(this.open=e,Y(this,e))}symbol(){return this.state==="running"?n`<bk-spinner></bk-spinner>`:n`<bk-icon name=${Tc[this.state]??Tc.pending}></bk-icon>`}render(){let e=this.slots.has(),t=this.stateText||this.i18n.t(Cc[this.state]??Cc.pending),a=!!this.description||this.slots.has("description"),i=n`<span class="symbol" part="symbol" aria-hidden="true">${this.symbol()}</span>
      <span class="text">
        <span class="title" part="title">${this.heading}<span class="sr-only">, ${t}</span></span>
        <span class="description" part="description" ?hidden=${!a}><slot name="description">${this.description}</slot></span>
      </span>
      <span class="end" part="end" ?hidden=${!this.slots.has("end")}><slot name="end"></slot></span>
      <span class="chevron" aria-hidden="true">${e?n`<bk-icon name="chevron-down"></bk-icon>`:c}</span>`,o=e?n`<button class="row interactive" part="row" type="button" aria-expanded=${String(this.open)} aria-controls="content"
          @click=${()=>this.toggle()}>${i}</button>`:n`<div class="row" part="row">${i}</div>`;return n`${this.level?n`<div class="heading" role="heading" aria-level=${this.level}>${o}</div>`:o}
      <div class="content" part="content" id="content" role=${e?"region":c} aria-label=${e?this.heading:c}
        ?hidden=${!e||!this.open}><slot></slot></div>`}};g("bk-tasks-item",Ya);var Ys=class extends w{static properties={label:{},divided:{type:Boolean,reflect:!0}};internals=this.attachInternals();constructor(){super(),this.label="",this.divided=!1,this.internals.role="list",this.addEventListener("keydown",e=>this.onKeydown(e))}static styles=[x,m`
    /* In the content of a task the list gives back the inset of the content, so its rows line up with the task's. */
    :host { display: block; margin-inline: calc(-1 * var(--_bk-tasks-nest, 0px)); }
    /* With hairlines the rows keep a small inset, so the tint of an open row does not touch a line. */
    :host { --_bk-tasks-inset: 0px; }
    :host([divided]) { --_bk-tasks-inset: var(--bk-tasks-inset, var(--bk-space-1)); }
    :host([divided]) ::slotted(bk-tasks-item:not(:first-child)) {
      border-block-start: var(--bk-border-width) solid var(--bk-tasks-divider, var(--bk-line));
    }
  `];willUpdate(e){super.willUpdate(e),this.internals.ariaLabel=this.label||null}get rows(){return[...this.children].filter(e=>e instanceof Ya&&!e.hidden&&!!e.shadowRoot?.querySelector("button.row"))}onKeydown(e){let t=e.composedPath()[0];if(!(t instanceof HTMLElement)||!t.matches("button.row"))return;let a=this.rows,i=a.findIndex(l=>l.shadowRoot===t.getRootNode());if(i<0)return;let o=a.length-1,s={ArrowDown:Math.min(i+1,o),ArrowUp:Math.max(i-1,0),Home:0,End:o}[e.key];s!==void 0&&(e.preventDefault(),e.stopPropagation(),a[s].focus())}render(){return n`<slot></slot>`}};g("bk-tasks",Ys);S("de","components/bk-text",{showLess:"Weniger anzeigen",showMore:"Mehr anzeigen"});var Xs=class extends w{static properties={variant:{reflect:!0,useDefault:!0},tone:{reflect:!0,useDefault:!0},muted:{type:Boolean,reflect:!0},faint:{type:Boolean,reflect:!0},strong:{type:Boolean,reflect:!0},mono:{type:Boolean,reflect:!0},tabular:{type:Boolean,reflect:!0},gradient:{type:Boolean,reflect:!0},shimmer:{type:Boolean,reflect:!0},overflow:{reflect:!0},ellipsis:{reflect:!0,useDefault:!0},lines:{type:Number,reflect:!0},expandable:{type:Boolean,reflect:!0},expanded:{type:Boolean,reflect:!0},highlight:{},showMoreLabel:{attribute:"show-more-label"},showLessLabel:{attribute:"show-less-label"},cut:{state:!0},level:{type:Number,reflect:!0}};internals;i18n=new C(this);slots=new A(this);hang=!1;constructor(){super(),this.variant="body",this.tone="neutral",this.muted=!1,this.faint=!1,this.strong=!1,this.mono=!1,this.tabular=!1,this.gradient=!1,this.shimmer=!1,this.ellipsis="end",this.expandable=!1,this.expanded=!1,this.cut=!1,this.internals=this.attachInternals(),this.addEventListener("pointerenter",this.offerFullText)}autoTitle=!1;offerFullText=()=>{if(this.overflow!=="ellipsis"&&this.overflow!=="lines"||this.expandable||this.hasAttribute("title")&&!this.autoTitle)return;let e=this.overflow==="lines"?this.scrollHeight>this.clientHeight:this.scrollWidth>this.clientWidth,t=T(this)?.textContent?.replace(/\s+/g," ").trim();e&&t?(this.setAttribute("title",t),this.autoTitle=!0):this.autoTitle&&(this.removeAttribute("title"),this.autoTitle=!1)};static styles=[x,m`
    :host {
      --_bk-text-c: var(--bk-text); --_bk-text-w: var(--bk-weight-body, var(--bk-weight-regular));
      font-feature-settings: var(--bk-features, normal);
      display: inline; min-width: 0;
      font-size: var(--bk-type-body); line-height: var(--bk-line-height-body); letter-spacing: var(--bk-tracking-body); text-wrap-style: var(--bk-body-wrap);
      font-weight: var(--bk-text-font-weight, var(--_bk-text-w)); color: var(--bk-text-color, var(--_bk-text-c));
    }
    :host([level]), :host([overflow="ellipsis"]), :host([overflow="lines"]), :host([overflow="pre"]), :host([variant="eyebrow"]) { display: block; }
    :host([variant="small"]) { font-size: var(--bk-type-small); }
    :host([variant="caption"]) { font-size: var(--bk-text-xs); --_bk-text-c: var(--bk-text-muted); }
    :host([variant="lead"]) { font-size: var(--bk-type-lead); }
    :host([variant="eyebrow"]) {
      font-size: var(--bk-type-eyebrow); letter-spacing: var(--bk-tracking-label); text-transform: uppercase; font-family: var(--bk-font-label, inherit);
      line-height: var(--bk-line-height-heading); --_bk-text-w: var(--bk-weight-semibold); --_bk-text-c: var(--bk-text-muted);
    }
    :host([variant="h3"]), :host([variant="h2"]), :host([variant="h1"]), :host([variant="page"]), :host([variant="display"]) {
      line-height: var(--bk-line-height-heading); letter-spacing: var(--bk-tracking-heading); --_bk-text-w: var(--bk-weight-heading, var(--bk-weight-semibold));
      ${Te} text-wrap-style: var(--bk-heading-wrap);
      /* The colour stays with the colour chain of bk-text (muted, tone, color token): headings start from --bk-text-heading. */
      --_bk-text-c: var(--bk-text-heading); color: var(--bk-text-color, var(--_bk-text-c));
    }
    :host([level]) { text-wrap-style: var(--bk-heading-wrap); }
    :host([variant="h3"]) { font-size: var(--bk-type-h3); }
    :host([variant="h2"]) { font-size: var(--bk-type-h2); }
    :host([variant="h1"]) { font-size: var(--bk-type-h1); }
    :host([variant="page"]) { font-size: var(--bk-type-page); }
    :host([variant="display"]) { ${zl} color: var(--bk-text-color, var(--_bk-text-c)); --_bk-text-w: var(--bk-weight-display, var(--bk-weight-heading, var(--bk-weight-semibold))); font-size: var(--bk-type-display); line-height: var(--bk-line-height-display); letter-spacing: var(--bk-tracking-display); }
    /* Private names of their own, and currentColor: a parent's private variables never leak in. */
    :host([variant="inherit"]) { text-wrap-style: inherit; font-family: inherit; font-size: inherit; line-height: inherit; letter-spacing: inherit; font-feature-settings: inherit; --_bk-text-w: inherit; --_bk-text-c: currentColor; }
    :host([strong]) { --_bk-text-w: var(--bk-weight-semibold); }
    :host([muted]) { --_bk-text-c: var(--bk-text-muted); }
    :host([faint]) { --_bk-text-c: var(--bk-text-faint); }
    :host([tone="accent"]) { --_bk-text-c: var(--bk-accent-text); }
    :host([tone="info"]) { --_bk-text-c: var(--bk-info-text); }
    :host([tone="success"]) { --_bk-text-c: var(--bk-success-text); }
    :host([tone="warning"]) { --_bk-text-c: var(--bk-warning-text); }
    :host([tone="danger"]) { --_bk-text-c: var(--bk-danger-text); }
    :host([tone="attention"]) { --_bk-text-c: var(--bk-attention-text); }
    :host([mono]) { font-family: var(--bk-font-mono); font-variant-numeric: tabular-nums; }
    :host([tabular]) { font-variant-numeric: tabular-nums; }
    :host([gradient]) {
      background: var(--bk-text-gradient, var(--bk-accent-gradient-text)); -webkit-background-clip: text; background-clip: text;
      color: transparent; -webkit-box-decoration-break: clone; box-decoration-break: clone;
    }
    @media (forced-colors: active) { :host([gradient]) { background: none; color: CanvasText; } }
    /* shimmer: the text in its own colour, a band toward the text colour sweeps along it. The fill, not the colour, is
       transparent, so currentColor stays the text's colour. */
    :host([shimmer]) {
      background: linear-gradient(90deg, currentColor 35%, color-mix(in oklch, currentColor 40%, var(--bk-text)) 50%, currentColor 65%) 0 0 / 300% 100%;
      -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
      animation: bk-text-shimmer calc(var(--bk-text-shimmer-duration, 2.4s) * var(--bk-motion, 1)) linear infinite;
    }
    @keyframes bk-text-shimmer { from { background-position: 100% 0; } to { background-position: 0 0; } }
    @media (prefers-reduced-motion: reduce) { :host([shimmer]) { animation: none; background: none; -webkit-text-fill-color: currentColor; } }
    @media (forced-colors: active) { :host([shimmer]) { animation: none; background: none; -webkit-text-fill-color: CanvasText; } }
    ::slotted([slot="start"]) { display: inline-flex; vertical-align: middle; margin-inline-end: var(--bk-text-start-gap, var(--bk-space-1-5)); }
    /* The start content hangs: it stands in a box as high as the first line, and the text column keeps its own edge.
       The box rounds the line down to an even height, so an icon of an even size sits on whole pixels.
       The text alone takes part in the baseline, so the element keeps the baseline of its text in a row. */
    .start { display: contents; }
    :host(:state(hang)) { display: inline-flex; align-items: flex-start; }
    :host(:state(hang):is([level], [variant="eyebrow"], [overflow="pre"])) { display: flex; }
    :host(:state(hang)) .start { display: flex; flex: none; align-items: center; block-size: round(down, 1lh, 2px); }
    :host(:state(hang)) .body { min-inline-size: 0; align-self: baseline; }
    :host([overflow="nowrap"]) { white-space: nowrap; }
    :host([overflow="pre"]) { white-space: pre-wrap; overflow-wrap: anywhere; }
    :host([overflow="ellipsis"]) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    /* Cut at the start: the line runs right to left, the text inside keeps its own order (bdi). */
    :host([overflow="ellipsis"][ellipsis="start"]) { direction: rtl; text-align: end; }
    :host([overflow="ellipsis"][ellipsis="start"]:dir(rtl)) { direction: ltr; }
    :host([overflow="lines"]) { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: var(--_bk-text-lines, 2); overflow: hidden; }
    /* An expandable text clamps an inner box, so the toggle sits outside the clamp. */
    :host([overflow="lines"][expandable]) { display: block; overflow: visible; }
    .clamp { display: block; }
    :host([overflow="lines"][expandable]:not([expanded])) .clamp { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: var(--_bk-text-lines, 2); overflow: hidden; }
    .toggle {
      display: inline-flex; align-items: center; min-block-size: var(--bk-target-min); margin-block-start: var(--bk-text-expand-gap, var(--bk-space-1));
      padding: 0; border: 0; background: none; cursor: pointer; font: inherit; letter-spacing: inherit;
      color: var(--bk-link-fg, var(--bk-accent-text)); text-decoration: underline; text-underline-offset: var(--bk-link-underline-offset, 0.15em);
      border-radius: var(--bk-link-radius, var(--bk-radius-sm));
    }
    .toggle:focus-visible { outline: var(--bk-focus-ring); outline-offset: var(--bk-focus-offset); }
    @media (forced-colors: active) { .toggle { color: LinkText; } }
    mark { background: var(--bk-text-mark-bg, var(--bk-accent-soft)); color: var(--bk-text-mark-fg, var(--bk-accent-text)); border-radius: var(--bk-radius-xs); }
    @media (forced-colors: active) { mark { background: Mark; color: MarkText; forced-color-adjust: none; } }
  `];segments;text=q(()=>this.requestUpdate());sizes=W(()=>this.measure());connectedCallback(){super.connectedCallback(),this.highlight&&this.text.observe(this,{childList:!0,characterData:!0,subtree:!0})}disconnectedCallback(){super.disconnectedCallback(),this.text.disconnect(),this.sizes.disconnect()}willUpdate(e){e.has("level")&&(this.internals.role=this.level?"heading":null,this.internals.ariaLevel=this.level?String(this.level):null),e.has("highlight")&&this.isConnected&&(this.highlight?this.text.observe(this,{childList:!0,characterData:!0,subtree:!0}):this.text.disconnect()),this.segments=this.highlight?this.mark():void 0,this.hang=this.slots.has("start")&&this.overflow!=="ellipsis"&&this.overflow!=="lines";let t=this.internals.states;t&&(this.hang?t.add("hang"):t.delete("hang"))}plainText(){let e=[...this.childNodes].filter(t=>t.nodeType!==Node.COMMENT_NODE&&!(t instanceof Element&&t.slot==="start"));return e.every(t=>t.nodeType===Node.TEXT_NODE)?e.map(t=>t.textContent).join(""):void 0}mark(){let e=this.plainText(),t=(Array.isArray(this.highlight)?this.highlight:[this.highlight??""]).map(l=>Ac(l,this.i18n.locale).text).filter(Boolean);if(e===void 0||!t.length)return;let a=Ac(e,this.i18n.locale),i=new Array(e.length).fill(!1),o=!1;for(let l of t)for(let d=a.text.indexOf(l);d!==-1;d=a.text.indexOf(l,d+l.length)){let h=a.from[d],p=a.to[d+l.length-1];for(let u=h;u<p;u++)i[u]=!0;o=!0}if(!o)return;let s=[];for(let l=0;l<e.length;){let d=l;for(;d<e.length&&i[d]===i[l];)d++;s.push({text:e.slice(l,d),mark:i[l]}),l=d}return s}syncHeading(){this.level?(this.setAttribute("role","heading"),this.setAttribute("aria-level",String(this.level))):this.getAttribute("role")==="heading"&&(this.removeAttribute("role"),this.removeAttribute("aria-level"))}updated(e){e.has("level")&&this.syncHeading(),e.has("lines")&&ae(this,{"--_bk-text-lines":this.lines?String(this.lines):""}),(e.has("overflow")||e.has("expandable")||e.has("lines")||e.has("highlight"))&&this.observeClamp()}observeClamp(){this.sizes.disconnect();let e=this.renderRoot.querySelector(".clamp");e&&this.expandable&&this.overflow==="lines"?(this.sizes.observe(e),this.measure()):this.cut&&(this.cut=!1)}measure(){if(this.expanded)return;let e=this.renderRoot.querySelector(".clamp");if(!e)return;let t=e.scrollHeight>e.clientHeight+1;t!==this.cut&&(this.cut=t)}onSlotChange=()=>this.measure();toggle(){this.expanded=!this.expanded,Y(this,this.expanded)}render(){let e=this.segments?this.segments.map(a=>a.mark?n`<mark part="mark">${a.text}</mark>`:a.text):n`<slot @slotchange=${this.onSlotChange}></slot>`,t=this.hang?n`<span class="start"><slot name="start"></slot></span><span class="body">${e}</span>`:n`<span class="start"><slot name="start"></slot></span>${e}`;return this.expandable&&this.overflow==="lines"?n`<span class="clamp" part="text" id="text">${t}</span>${this.cut||this.expanded?n`<button class="toggle" part="toggle" type="button" aria-expanded=${this.expanded?"true":"false"} aria-controls="text" @click=${this.toggle}>${this.expanded?this.showLessLabel||this.i18n.t("showLess"):this.showMoreLabel||this.i18n.t("showMore")}</button>`:c}`:this.overflow==="ellipsis"&&this.ellipsis==="start"?n`<bdi dir=${this.matches(":dir(rtl)")?"rtl":"ltr"}>${t}</bdi>`:t}};function Ac(r,e){let t="",a=[],i=[],o=0;for(let s of r){let l=o+s.length,d=s.normalize("NFD").replace(/\p{M}/gu,"").toLocaleLowerCase(e);for(let h of d){t+=h;for(let p=0;p<h.length;p++)a.push(o),i.push(l)}o=l}return{text:t,from:a,to:i}}g("bk-text",Xs);var Xa=1e3,Ec=60*Xa,mi=60*Ec,da=new Set,Be,er=1/0,zc=!1;function tn(){let r=1/0;for(let e of da)r=Math.min(r,e.nextUpdate);Be!==void 0&&r>=er||(clearTimeout(Be),Be=void 0,er=r,!(r===1/0||globalThis.document?.hidden)&&(Be=setTimeout(Jm,Math.max(0,r-Date.now()))))}function Jm(){Be=void 0,er=1/0;let r=Date.now();for(let e of da)e.nextUpdate<=r&&e.refresh();tn()}function Ym(){if(document.hidden){clearTimeout(Be),Be=void 0,er=1/0;return}for(let r of da)r.refresh();tn()}var en=class extends w{static properties={datetime:{},format:{reflect:!0,useDefault:!0},numeric:{},timeZone:{attribute:"time-zone"}};nextUpdate=1/0;i18n=new C(this);constructor(){super(),this.format="relative",this.numeric="auto"}static styles=[x,m`
    :host { display: inline; }
    time { font-variant-numeric: tabular-nums; }
  `];connectedCallback(){super.connectedCallback(),da.add(this),this.refresh(),!zc&&globalThis.document&&(zc=!0,document.addEventListener("visibilitychange",Ym))}disconnectedCallback(){super.disconnectedCallback(),da.delete(this),this.nextUpdate=1/0,da.size||(clearTimeout(Be),Be=void 0,er=1/0)}refresh(){this.requestUpdate()}updated(){tn()}interval(e){let t=Math.abs(e);if(this.format==="datetime")return 1/0;if(this.format==="duration")return t<mi?Xa:t<24*mi?15*Xa:mi;let{unit:a}=Zs(e);return a==="second"?Xa:a==="minute"?10*Xa:a==="hour"?Ec:mi}render(){let e=at(this.datetime);if(!e)return this.nextUpdate=1/0,n`<slot></slot>`;let t=this.i18n.locale,a=Date.now(),i=e.getTime()-a;this.nextUpdate=a+this.interval(i);let o=this.timeZone||void 0,s=la(e,{locale:t,dateStyle:"full",timeStyle:"long",timeZone:o}),l=this.format==="datetime"?la(e,o?{locale:t,year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short",timeZone:o}:{locale:t}):this.format==="duration"?vc(i,{locale:t}):kc(e,{locale:t,numeric:this.numeric,now:a});return n`<time part="time" datetime=${e.toISOString()} title=${s}>${l}</time>`}};g("bk-time-relative",en);var an=class extends w{static properties={heading:{},description:{},time:{},timeZone:{attribute:"time-zone"},tone:{reflect:!0,useDefault:!0},current:{type:Boolean,reflect:!0},level:{type:Number}};i18n=new C(this);slots=new A(this);internals=this.attachInternals();get headingText(){return Yt(this)}constructor(){super(),this.heading="",this.description="",this.time="",this.tone="neutral",this.current=!1}static styles=[x,m`
    :host {
      display: block;
      --_bk-timeline-item-m: var(--bk-timeline-marker-size, var(--_bk-tl-m, var(--bk-icon-lg)));
      --_bk-timeline-item-dot: var(--bk-timeline-dot-size, var(--_bk-tl-dot, var(--bk-space-2-5)));
      --_bk-timeline-item-c: var(--bk-timeline-dot-color, var(--bk-timeline-neutral, var(--bk-line-strong)));
      --_bk-timeline-item-soft: var(--bk-neutral-soft);
    }
    :host([tone="accent"]), :host([current]:is([tone="neutral"], :not([tone]))) { --_bk-timeline-item-c: var(--bk-timeline-dot-color, var(--bk-timeline-accent, var(--bk-accent-solid))); --_bk-timeline-item-soft: var(--bk-accent-soft); }
    :host([tone="info"]) { --_bk-timeline-item-c: var(--bk-timeline-dot-color, var(--bk-timeline-info, var(--bk-info-solid))); --_bk-timeline-item-soft: var(--bk-info-soft); }
    :host([tone="success"]) { --_bk-timeline-item-c: var(--bk-timeline-dot-color, var(--bk-timeline-success, var(--bk-success-solid))); --_bk-timeline-item-soft: var(--bk-success-soft); }
    :host([tone="warning"]) { --_bk-timeline-item-c: var(--bk-timeline-dot-color, var(--bk-timeline-warning, var(--bk-warning-solid))); --_bk-timeline-item-soft: var(--bk-warning-soft); }
    :host([tone="danger"]) { --_bk-timeline-item-c: var(--bk-timeline-dot-color, var(--bk-timeline-danger, var(--bk-danger-solid))); --_bk-timeline-item-soft: var(--bk-danger-soft); }
    :host([tone="attention"]) { --_bk-timeline-item-c: var(--bk-timeline-dot-color, var(--bk-timeline-attention, var(--bk-attention-solid))); --_bk-timeline-item-soft: var(--bk-attention-soft); }

    .item { display: flex; gap: var(--bk-timeline-gap, var(--bk-space-3)); }
    .rail { flex: none; display: flex; flex-direction: column; align-items: center; min-inline-size: var(--_bk-timeline-item-m); }
    .marker { flex: none; display: grid; place-items: center; min-block-size: var(--_bk-timeline-item-m); min-inline-size: var(--_bk-timeline-item-m); }
    .dot {
      inline-size: var(--_bk-timeline-item-dot); block-size: var(--_bk-timeline-item-dot);
      border-radius: var(--bk-radius-full); background: var(--_bk-timeline-item-c);
    }
    :host([current]) .dot { box-shadow: var(--bk-timeline-halo, 0 0 0 var(--bk-space-1) var(--_bk-timeline-item-soft)); }
    .line {
      flex: 1 1 auto; inline-size: var(--bk-timeline-line-width, var(--bk-indicator-width)); min-block-size: var(--_bk-tl-line-min, var(--bk-space-2));
      margin-block: var(--bk-timeline-line-gap, var(--bk-space-1)); border-radius: var(--bk-radius-full);
      background: var(--bk-timeline-line-color, var(--bk-line));
    }
    :host(:last-child) .line { display: none; }

    .main { display: block; flex: 1 1 auto; min-inline-size: 0; padding-block-end: var(--bk-timeline-spacing, var(--_bk-tl-sp, var(--bk-space-flow))); }
    :host(:last-child) .main { padding-block-end: 0; }
    .head { display: flex; flex-wrap: var(--_bk-tl-wrap, wrap); align-items: center; column-gap: var(--bk-space-inline); min-block-size: var(--_bk-timeline-item-m); }
    /*
     * The title has a basis of 0 and a minimum width. So the line of the title breaks only when the item is narrower than
     * the minimum width plus the time, and then it breaks for each item of the timeline, not only for a long title.
     */
    .title {
      flex: 1 1 0; min-inline-size: min(100%, var(--bk-timeline-title-min, var(--bk-width-xs))); overflow-wrap: anywhere;
      color: var(--bk-timeline-title-fg, var(--bk-text)); font-size: var(--bk-timeline-title-size, var(--_bk-tl-title, var(--bk-type-body)));
      font-weight: var(--bk-timeline-title-weight, var(--bk-weight-medium)); line-height: var(--bk-line-height-heading);
    }
    .end {
      flex: none; display: inline-flex; align-items: center; gap: var(--bk-space-cluster);
      color: var(--bk-timeline-description-fg, var(--bk-text-muted)); font-size: var(--bk-timeline-description-size, var(--bk-type-small));
      font-variant-numeric: tabular-nums;
    }
    .desc {
      display: block; color: var(--bk-timeline-description-fg, var(--bk-text-muted));
      font-size: var(--bk-timeline-description-size, var(--bk-type-small)); line-height: var(--bk-line-height-body);
    }
    .body { display: block; margin-block-start: var(--bk-timeline-body-gap, var(--bk-space-2)); }
    /* Without a title the content (a card) starts at the top of the marker. */
    .body.alone { margin-block-start: 0; }
    :host([current]) ::slotted(bk-card) { --bk-card-border: var(--bk-timeline-card-border, var(--_bk-timeline-item-c)); }

    @media (forced-colors: active) {
      .dot { background: CanvasText; }
      :host([current]) .dot { background: Highlight; }
      .line { background: CanvasText; }
    }
  `];connectedCallback(){super.connectedCallback(),this.internals.role=this.parentElement?.localName==="bk-timeline"?"listitem":null}willUpdate(e){super.willUpdate(e),this.internals.ariaCurrent=this.current?"true":null}formattedTime(){if(!at(this.time))return"";let e=this.i18n.locale;return Ms.test(this.time)?la(this.time,{locale:e,dateStyle:"medium",timeZone:"UTC"}):la(this.time,this.timeZone?{locale:e,year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"2-digit",timeZoneName:"short",timeZone:this.timeZone}:{locale:e,dateStyle:"medium",timeStyle:"short"})}render(){let e=this.formattedTime(),t=!!e||this.slots.has("end"),a=!!this.description||this.slots.has("description"),i=!!this.heading||this.slots.has("heading")||t;return n`<div class="item" part="base">
      <span class="rail"><span class="marker" part="marker"><slot name="marker"><span class="dot"></span></slot></span><span class="line" part="line"></span></span>
      <span class="main">
        <span class="head" ?hidden=${!i}>
          <span class="title" part="title" role=${this.level?"heading":c} aria-level=${this.level||c}><slot name="heading">${this.heading}</slot></span>
          <span class="end" part="end" ?hidden=${!t}><slot name="end">${e?n`<time datetime=${this.time}>${e}</time>`:c}</slot></span>
        </span>
        <span class="desc" part="description" ?hidden=${!a}><slot name="description">${this.description}</slot></span>
        <span class="body ${i||a?"":"alone"}" part="body" ?hidden=${!this.slots.has()}><slot></slot></span>
      </span>
    </div>`}};g("bk-timeline-item",an);var rn=class extends w{static properties={label:{}};internals=this.attachInternals();constructor(){super(),this.label="",this.internals.role="list"}static styles=[x,m`
    /* The items read these private variables; their own tokens still win. */
    :host {
      display: block;
      --_bk-tl-m: var(--bk-icon-lg); --_bk-tl-sp: var(--bk-space-flow); --_bk-tl-title: var(--bk-type-body);
      --_bk-tl-line-min: var(--bk-space-2); --_bk-tl-dot: var(--bk-space-2-5); --_bk-tl-wrap: wrap;
    }
    .list { display: flex; flex-direction: column; }
  `];willUpdate(e){super.willUpdate(e),this.internals.ariaLabel=this.label||null}render(){return n`<div class="list" part="base"><slot></slot></div>`}};g("bk-timeline",rn);var on=class extends w{static properties={focusable:{type:Boolean,reflect:!0}};constructor(){super(),this.focusable=!1}static styles=[x,m`
    /* Shown by a positive :focus-within (a :not() around it would hide it from the simulated states too). */
    :host { display: inline-flex; flex: none; align-items: center; ${vt} }
    :host([focusable]:focus-within) { ${Ll} }
  `];render(){return n`<slot></slot>`}};g("bk-visually-hidden",on);var Xm='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M604-180v-65h-94q-24.75 0-42.37-17.63Q450-280.25 450-305v-350h-93v70q0 24.75-17.62 42.37Q321.75-525 297-525H140q-24.75 0-42.37-17.63Q80-560.25 80-585v-195q0-24.75 17.63-42.38Q115.25-840 140-840h157q24.75 0 42.38 17.62Q357-804.75 357-780v65h247v-65q0-24.75 17.63-42.38Q639.25-840 664-840h156q24.75 0 42.38 17.62Q880-804.75 880-780v195q0 24.75-17.62 42.37Q844.75-525 820-525H664q-24.75 0-42.37-17.63Q604-560.25 604-585v-70h-94v350h94v-70q0-24.75 17.63-42.38Q639.25-435 664-435h156q24.75 0 42.38 17.62Q880-399.75 880-375v195q0 24.75-17.62 42.37Q844.75-120 820-120H664q-24.75 0-42.37-17.63Q604-155.25 604-180ZM140-780v195-195Zm524 405v195-195Zm0-405v195-195Zm0 195h156v-195H664v195Zm0 405h156v-195H664v195ZM140-585h157v-195H140v195Z"/></svg>';y({"account-tree":Xm});var ef='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M220-698v93q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-165q0-12.75 8.63-21.38Q177.25-800 190-800h165q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5h-92l231 231q8 8 13 19.28 5 11.28 5 23.72v276q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-276L220-698Zm520 0L586-545q-8.8 9-20.9 9-12.1 0-21.1-9-9-9-9-21.2 0-12.19 9-20.8l153-153h-92q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h165q12.75 0 21.38 8.62Q800-782.75 800-770v165q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-93Z"/></svg>';y({"call-split":ef});var tf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="m166-482 176 176q9 9 8.5 21t-9.5 21q-9 9-21.5 9t-21.5-9L101-461q-5-5-7-10t-2-11q0-6 2-11t7-10l200-200q9-9 21.5-9t21.5 9q9 9 9 21.5t-9 21.5L166-482Zm628 0L618-658q-9-9-8.5-21t9.5-21q9-9 21.5-9t21.5 9l197 197q5 5 7 10t2 11q0 6-2 11t-7 10L659-261q-9 9-21 8.5t-21-9.5q-9-9-9-21.5t9-21.5l177-177Z"/></svg>';y({code:tf});var af='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M324-111.5Q251-143 197-197t-85.5-127Q80-397 80-480t31.5-156Q143-709 197-763t127-85.5Q397-880 480-880t156 31.5Q709-817 763-763t85.5 127Q880-563 880-480t-31.5 156Q817-251 763-197t-127 85.5Q563-80 480-80t-156-31.5ZM500-140q137-10 228.5-106T820-480q0-138-91.5-234T500-820v680Z"/></svg>';y({contrast:af});var rf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M480-120q-150 0-255-105T120-480q0-135 79.5-229T408-830q20-5 34-1t22 15q8 10 7.5 25t-8.5 35q-9 23-14 47t-5 49q0 90 63 153t153 63q25 0 48.5-4.5T754-461q22-8 38-7t26 9q10 8 13 23t-2 36q-27 121-121 200.5T480-120Zm0-60q109 0 190-67.5T771-406q-25 11-53.5 16.5T660-384q-115 0-195.5-80.5T384-660q0-24 5-51.5t18-62.5q-98 27-162.5 109.5T180-480q0 125 87.5 212.5T480-180Zm-4-297Z"/></svg>';y({"dark-mode":rf});var of='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M323-111.5Q250-143 196-197t-85-127.5Q80-398 80-482t31-156.5Q142-711 196-765t127-84.5Q396-880 480-880t157 30.5Q710-819 764-765t85 126.5Q880-566 880-482t-31 157.5Q818-251 764-197t-127 85.5Q564-80 480-80t-157-31.5ZM480-138q35-36 58.5-82.5T577-331H384q14 60 37.5 108t58.5 85Zm-85-12q-25-38-43-82t-30-99H172q38 71 88 111.5T395-150Zm171-1q72-23 129.5-69T788-331H639q-13 54-30.5 98T566-151ZM152-391h159q-3-27-3.5-48.5T307-482q0-25 1-44.5t4-43.5H152q-7 24-9.5 43t-2.5 45q0 26 2.5 46.5T152-391Zm221 0h215q4-31 5-50.5t1-40.5q0-20-1-38.5t-5-49.5H373q-4 31-5 49.5t-1 38.5q0 21 1 40.5t5 50.5Zm275 0h160q7-24 9.5-44.5T820-482q0-26-2.5-45t-9.5-43H649q3 35 4 53.5t1 34.5q0 22-1.5 41.5T648-391Zm-10-239h150q-33-69-90.5-115T565-810q25 37 42.5 80T638-630Zm-254 0h194q-11-53-37-102.5T480-820q-32 27-54 71t-42 119Zm-212 0h151q11-54 28-96.5t43-82.5q-75 19-131 64t-91 115Z"/></svg>';y({language:of});var sf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M579-380.76q41-40.77 41-99Q620-538 579.24-579q-40.77-41-99-41Q422-620 381-579.24q-41 40.77-41 99Q340-422 380.76-381q40.77 41 99 41Q538-340 579-380.76ZM338.5-338.5Q280-397 280-480t58.5-141.5Q397-680 480-680t141.5 58.5Q680-563 680-480t-58.5 141.5Q563-280 480-280t-141.5-58.5ZM70-450q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32Q57.25-510 70-510h100q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H70Zm720 0q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h100q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H790ZM458.5-768.63Q450-777.25 450-790v-100q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v100q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63Zm0 720Q450-57.25 450-70v-100q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v100q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63ZM240-678l-57-56q-9-9-8.63-21.6.37-12.61 8.53-21.5 8.89-8.9 21.5-8.9 12.6 0 21.6 9l56 57q8 9 8 21t-8 20.5q-8 8.5-20.5 8.5t-21.5-8Zm494 495-56-57q-8-9-8-21.38 0-12.37 8.5-20.62 8.5-9 20.5-9t21 9l57 56q9 9 8.63 21.6-.37 12.61-8.53 21.5-8.89 8.9-21.5 8.9-12.6 0-21.6-9Zm-56-495q-9-9-9-21t9-21l56-57q9-9 21.6-8.63 12.61.37 21.5 8.53 8.9 8.89 8.9 21.5 0 12.6-9 21.6l-57 56q-8 8-20.36 8-12.37 0-21.64-8ZM182.9-182.9q-8.9-8.89-8.9-21.5 0-12.6 9-21.6l57-56q8.8-9 20.9-9 12.1 0 20.71 9 9.39 9 9.39 21t-9 21l-56 57q-9 9-21.6 8.63-12.61-.37-21.5-8.53ZM480-480Z"/></svg>';y({"light-mode":sf});var nf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M207.86-432Q188-432 174-446.14t-14-34Q160-500 174.14-514t34-14Q228-528 242-513.86t14 34Q256-460 241.86-446t-34 14Zm272 0Q460-432 446-446.14t-14-34Q432-500 446.14-514t34-14Q500-528 514-513.86t14 34Q528-460 513.86-446t-34 14Zm272 0Q732-432 718-446.14t-14-34Q704-500 718.14-514t34-14Q772-528 786-513.86t14 34Q800-460 785.86-446t-34 14Z"/></svg>';y({"more-horiz":nf});var lf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M730-530H630q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h100v-100q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v100h100q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H790v100q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-100Zm-478 7q-42-42-42-108t42-108q42-42 108-42t108 42q42 42 42 108t-42 108q-42 42-108 42t-108-42ZM40-220v-34q0-35 17.5-63.5T108-360q75-33 133.34-46.5t118.5-13.5Q420-420 478-406.5T611-360q33 15 51 43t18 63v34q0 24.75-17.62 42.37Q644.75-160 620-160H100q-24.75 0-42.37-17.63Q40-195.25 40-220Zm60 0h520v-34q0-16-9-30.5T587-306q-71-33-120-43.5T360-360q-58 0-107.5 10.5T132-306q-15 7-23.5 21.5T100-254v34Zm324.5-346.5Q450-592 450-631t-25.5-64.5Q399-721 360-721t-64.5 25.5Q270-670 270-631t25.5 64.5Q321-541 360-541t64.5-25.5ZM360-631Zm0 411Z"/></svg>';y({"person-add":lf});var df='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M418-126q-111-21-184.5-109T160-439q0-71 30-134t85-107q8-6 19-5.5t19 8.5q10 10 9 23t-13 23q-42 35-65.5 85.5T220-439q0 94 58 163.5T425-186q11 2 18.5 11t7.5 20q0 14-10 22.5t-23 6.5Zm126 0q-13 2-23-6.5T511-155q0-11 7.5-20t18.5-11q90-20 147-89.5T741-439q0-109-75.5-184.5T481-699h-20l39 39q8 8 8 21t-8 21q-9 9-22 9t-21-9l-91-90q-5-5-7-10t-2-11q0-6 2-11t7-10l91-91q8-8 21-8t22 8q8 9 8 22t-8 21l-39 39h20q134 0 227 93.5T801-439q0 116-73 204T544-126Z"/></svg>';y({"restart-alt":df});var cf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="m270-245 57 57q5 5 11.5 4.5T350-189q5-5 5-11.5t-5-11.5l-58-57 60-60q5-5 5-11.5t-5-11.5q-5-5-11.5-5t-11.5 5l-59 59-59-59q-5-5-11-5t-11 5q-5 5-5 11.5t5 11.5l58 59-58 58q-5 5-5 12t5 12q5 5 12 5t12-5l57-57ZM136-136q-56-56-56-134t56-134q56-56 134-56t134 56q56 56 56 134t-56 134q-56 56-134 56t-134-56Zm437-247q-14 11-31.5 21.5T508-344q-5-14-11-28.5T483-399q54-21 91.5-69.5T612-584q0-81-57-138.5T417-780q-82 0-139.5 57.5T220-584q0 17 3.5 35.5T232-517q-13 2-29 6.5T174-500q-7-18-10.5-40t-3.5-44q0-107 75-181.5T417-840q106 0 180.5 75T672-584q0 43-15 85t-41 73l242 240q9 9 9 22t-9 22q-9 9-22 9t-22-9L573-383Z"/></svg>';y({"search-off":cf});var hf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M220-477q0 63 23.5 109.5T307-287l30 21v-94q0-13 8.5-21.5T367-390q13 0 21.5 8.5T397-360v170q0 13-8.5 21.5T367-160H197q-13 0-21.5-8.5T167-190q0-13 8.5-21.5T197-220h100l-15-12q-64-51-93-111t-29-134q0-94 49.5-171.5T342-766q11-5 21 0t14 16q5 11 0 22.5T361-710q-64 34-102.5 96.5T220-477Zm520-6q0-48-23.5-97.5T655-668l-29-26v94q0 13-8.5 21.5T596-570q-13 0-21.5-8.5T566-600v-170q0-13 8.5-21.5T596-800h170q13 0 21.5 8.5T796-770q0 13-8.5 21.5T766-740H665l15 14q60 56 90 120t30 123q0 93-48 169.5T623-195q-11 6-22.5 1.5T584-210q-5-11 0-22.5t16-17.5q65-33 102.5-96T740-483Z"/></svg>';y({sync:hf});var bf='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M435.5-128.63Q427-137.25 427-150v-165q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v53h323q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H487v52q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63ZM150-202q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h187q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H150Zm165.5-174.63Q307-385.25 307-398v-52H150q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h157v-54q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v166q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63ZM457-450q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h353q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H457Zm144.5-173.63Q593-632.25 593-645v-165q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v52h157q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H653v53q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63ZM150-698q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h353q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H150Z"/></svg>';y({tune:bf});var rt=r=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${r}</svg>`,qc={windows:rt('<path d="M3 3h8.4v8.4H3zM12.6 3H21v8.4h-8.4zM3 12.6h8.4V21H3zM12.6 12.6H21V21h-8.4z"/>'),linux:rt('<path fill-rule="evenodd" d="M12 3.5c3.9 0 6.6 4 6.6 9s-2.7 8.6-6.6 8.6-6.6-3.6-6.6-8.6 2.7-9 6.6-9Zm0 6.2c-2.2 0-3.9 2.4-3.9 5.4s1.7 4.9 3.9 4.9 3.9-1.9 3.9-4.9-1.7-5.4-3.9-5.4ZM10.2 6.4a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm3.6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"/><path d="M10.4 9.2h3.2L12 11.2z"/><path d="M5.6 20.4c0-.8 1.2-1.4 2.7-1.4s2.7.6 2.7 1.4-1.2 1.4-2.7 1.4-2.7-.6-2.7-1.4Zm7.4 0c0-.8 1.2-1.4 2.7-1.4s2.7.6 2.7 1.4-1.2 1.4-2.7 1.4-2.7-.6-2.7-1.4Z"/>'),bluesky:rt('<path d="M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .732-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.615 0 3.883c0-3.67 3.217-2.517 5.202-1.026"/>'),github:rt('<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>'),linkedin:rt('<path d="M19.5 2h-15A2.5 2.5 0 0 0 2 4.5v15A2.5 2.5 0 0 0 4.5 22h15a2.5 2.5 0 0 0 2.5-2.5v-15A2.5 2.5 0 0 0 19.5 2ZM8.3 18.6H5.6V9.7h2.7v8.9ZM7 8.5a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2Zm11.6 10.1h-2.7v-4.3c0-1-.1-2.4-1.5-2.4s-1.7 1.1-1.7 2.3v4.4H10V9.7h2.6v1.2c.4-.7 1.3-1.4 2.6-1.4 2.8 0 3.4 1.8 3.4 4.2v4.9Z"/>'),mastodon:rt('<path d="M23.268 5.313c-.35-2.578-2.617-4.61-5.304-5.004C17.51.242 15.792 0 11.813 0h-.03c-3.98 0-4.835.242-5.288.309C3.882.692 1.496 2.518.917 5.127.64 6.412.61 7.837.661 9.143c.074 1.874.088 3.745.26 5.611.118 1.24.325 2.47.62 3.68.55 2.237 2.777 4.098 4.96 4.857 2.336.792 4.849.923 7.256.38.265-.061.527-.132.786-.213.585-.184 1.27-.39 1.774-.753a.057.057 0 0 0 .023-.043v-1.809a.052.052 0 0 0-.02-.041.053.053 0 0 0-.046-.01 20.282 20.282 0 0 1-4.709.545c-2.73 0-3.463-1.284-3.674-1.818a5.593 5.593 0 0 1-.319-1.433.053.053 0 0 1 .066-.054c1.517.363 3.072.546 4.632.546.376 0 .75 0 1.125-.01 1.57-.044 3.224-.124 4.768-.422.038-.008.077-.015.11-.024 2.435-.464 4.753-1.92 4.989-5.604.008-.145.03-1.52.03-1.67.002-.512.167-3.63-.024-5.545zm-3.748 9.195h-2.561V8.29c0-1.309-.55-1.976-1.67-1.976-1.23 0-1.846.79-1.846 2.35v3.403h-2.546V8.663c0-1.56-.617-2.35-1.848-2.35-1.112 0-1.668.668-1.67 1.977v6.218H4.822V8.102c0-1.31.337-2.35 1.011-3.12.696-.77 1.608-1.164 2.74-1.164 1.311 0 2.302.5 2.962 1.498l.638 1.06.638-1.06c.66-.999 1.65-1.498 2.96-1.498 1.13 0 2.043.395 2.74 1.164.675.77 1.012 1.81 1.012 3.12z"/>'),rss:rt('<path d="M19.199 24C19.199 13.467 10.533 4.8 0 4.8V0c13.165 0 24 10.835 24 24h-4.801zM3.291 17.415c1.814 0 3.293 1.479 3.293 3.295 0 1.813-1.485 3.29-3.301 3.29C1.47 24 0 22.526 0 20.71s1.475-3.294 3.291-3.295zM15.909 24h-4.665c0-6.169-5.075-11.245-11.244-11.245V8.09c8.727 0 15.909 7.184 15.909 15.91z"/>'),youtube:rt('<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>')};y({github:qc.github});var Lc="bk-theme",pf="bk-theme-change";var uf=r=>r==="system"||r==="light"||r==="dark";function Dc(){let e=(document.querySelector('meta[name="color-scheme" i]')?.content??"").toLowerCase().split(/[\s,]+/),t=e.includes("light"),a=e.includes("dark");return t&&!a?["light"]:a&&!t?["dark"]:["light","dark"]}var Rc=!1;function Pc(r=document.documentElement){let e=r.dataset.theme;return e==="light"||e==="dark"?e:"system"}function sn(r,{persist:e=!0,storageKey:t=Lc,root:a=document.documentElement}={}){let i=Dc();if(i.length===1&&r!==i[0]){Rc||(Rc=!0,console.warn(`bk-ui: the app supports only the ${i[0]} scheme (meta color-scheme). setTheme("${r}") has no effect.`));return}if(r==="system"?delete a.dataset.theme:a.dataset.theme=r,e)try{r==="system"?localStorage.removeItem(t):localStorage.setItem(t,r)}catch{}window.dispatchEvent(new CustomEvent(pf,{detail:r}))}function Mc(r=Lc){let e=null;try{e=localStorage.getItem(r)}catch{}let t=Dc(),a=t.length===1?t[0]:uf(e)?e:"system";return sn(a,{persist:!1,storageKey:r}),a}function F(r,e=document){let t=e.querySelector(r);if(!t)throw new Error(`Element not found: ${r}`);return t}function it(r,e=document){return e.querySelector(r)}function ot(r){return mf.test(r)}var mf=/^[A-Za-z0-9][A-Za-z0-9._/-]{0,99}$/;function ca(r){return r.replace(/[A-Z]/g,e=>e.toLowerCase()).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}function Oc(r,e){let t=r.split(".").map(Number),a=e.split(".").map(Number);for(let i=0;i<Math.max(t.length,a.length);i+=1){let o=(t[i]??0)-(a[i]??0);if(o!==0)return o}return 0}function Ic(r){try{return new URL(r).pathname.replace(/^\/+|\/+$/g,"")||r}catch{return r}}function zt(r){return r.replace(/^https?:\/\//,"").replace(/\/$/,"")}function Fc(r){if(r<60)return`${r}s`;let e=r%60;return e===0?`${Math.floor(r/60)}m`:`${Math.floor(r/60)}m ${e}s`}function ha(r,e){let t=Math.max(0,Math.round(Date.now()/1e3)-r),[a,i]=t<60?[t,"second"]:t<3600?[Math.round(t/60),"minute"]:t<86400?[Math.round(t/3600),"hour"]:[Math.round(t/86400),"day"];try{return new Intl.RelativeTimeFormat(e,{numeric:"auto"}).format(-a,i)}catch{return`${a} ${i}`}}function tr(r){let e=Math.max(0,Math.round(r));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}function ba(r,e){let t=["B","KB","MB","GB","TB"],a=Math.max(0,r),i=0;for(;a>=1024&&i<t.length-1;)a/=1024,i++;return`${new Intl.NumberFormat(e,{maximumFractionDigits:a<10?1:0}).format(a)} ${t[i]}`}async function Nc(){let r=await fetch("/translations/index.json");return r.ok?await r.json():["en"]}async function Hc(r){let e=await fetch(`/translations/${r}.json`);if(!e.ok)throw new Error(`Missing translations for "${r}"`);return await e.json()}function Bc(r,e,t={}){let a=r[ff(r,e,t)]??r[e]??e;for(let[i,o]of Object.entries(t))a=a.replaceAll(`{${i}}`,String(o));return a}function ff(r,e,t){return Number(t.count)===1&&r[`${e}.one`]!==void 0?`${e}.one`:e}var kf="/api",Et=class extends Error{constructor(t,a){super(t);this.status=a}status},nn=class extends Error{constructor(t){super(`No answer from the container, only a ${t} from in front of it.`);this.status=t}status};async function j(r,e={}){let t=e.body?{"Content-Type":"application/json"}:{},a=await fetch(`${kf}/${r}`,{...e,headers:t});if(!a.ok&&vf(a.status,a.headers.get("Content-Type")))throw new nn(a.status);let i=await a.json().catch(()=>({}));if(!a.ok){let o=i.error;throw new Et(o??`Request failed with status ${a.status}`,a.status)}return i}function vf(r,e){return!((e??"").split(";")[0]?.trim().toLowerCase()==="application/json")&&gf.includes(r)}var gf=[404,502,503,504],L={state:()=>j("state"),createWorktree:r=>j("worktrees",{method:"POST",body:JSON.stringify(r)}),preview:r=>j(`worktrees/preview?${new URLSearchParams(r).toString()}`),updateWorktree:(r,e)=>j(`worktrees/${encodeURIComponent(r)}`,{method:"PATCH",body:JSON.stringify(e)}),provisionWorktree:(r,e=!1)=>j(`worktrees/${encodeURIComponent(r)}/provision`,{method:"POST",body:JSON.stringify({fresh:e})}),syncWorktree:(r,e="")=>j(`worktrees/${encodeURIComponent(r)}/sync`,{method:"POST",body:JSON.stringify(e!==""?{from:e}:{})}),pullWorktree:r=>j(`worktrees/${encodeURIComponent(r)}/pull`,{method:"POST"}),commits:(r,e=0)=>j(`worktrees/${encodeURIComponent(r)}/commits${e>0?`?skip=${e}`:""}`),branch:r=>j(`branch?branch=${encodeURIComponent(r)}`),branchCommits:(r,e=0)=>j(`branch/commits?branch=${encodeURIComponent(r)}${e>0?`&skip=${e}`:""}`),commit:(r,e)=>j(`worktrees/${encodeURIComponent(r)}/commits/${encodeURIComponent(e)}`),commitDiff:(r,e,t)=>j(`worktrees/${encodeURIComponent(r)}/commits/${encodeURIComponent(e)}/diff?path=${encodeURIComponent(t)}`),changes:r=>j(`worktrees/${encodeURIComponent(r)}/changes`),worktreeUsage:r=>j(`worktrees/${encodeURIComponent(r)}/usage`),changeDiff:(r,e)=>j(`worktrees/${encodeURIComponent(r)}/changes/diff?path=${encodeURIComponent(e)}`),discardWorktree:r=>j(`worktrees/${encodeURIComponent(r)}/discard`,{method:"POST"}),restoreWorktree:r=>j(`worktrees/${encodeURIComponent(r)}/restore`,{method:"POST"}),accountWorktree:r=>j(`worktrees/${encodeURIComponent(r)}/account`,{method:"POST"}),removeWorktree:(r,e=!1)=>j(`worktrees/${encodeURIComponent(r)}`,{method:"DELETE",body:JSON.stringify({force:e})}),fetch:r=>j("fetch",{method:"POST",body:JSON.stringify(r!==void 0?{remote:r}:{})}),job:(r,e=0)=>j(`jobs/${encodeURIComponent(r)}${e>0?`?since=${e}`:""}`),worktreeJobs:r=>j(`worktrees/${encodeURIComponent(r)}/jobs`)};function fi(r){try{return localStorage.getItem(r)}catch{return null}}function ki(r,e){try{localStorage.setItem(r,e)}catch{}}var ln={"worktree:add":{kind:"create",history:"history.add",doing:"job.doing.create"},"worktree:fork":{kind:"create",history:"history.fork",doing:"job.doing.create"},"worktree:provision":{kind:"create",history:"history.provision",doing:"job.doing.provision"},"worktree:remove":{kind:"remove",history:"history.remove",doing:"job.doing.remove"},"database:sync":{kind:"sync",history:"history.sync",doing:"job.doing.sync"},"worktree:pull":{kind:"pull",history:"history.pull",doing:"job.doing.pull"},"worktree:restore":{kind:"restore",history:"history.restore",doing:"job.doing.restore"},"worktree:discard":{kind:"discard",history:"history.discard",doing:"job.doing.discard"},"worktree:account":{kind:"account",history:"history.account",doing:"job.doing.account"},"git:fetch":{kind:"fetch",history:"history.fetch",doing:"job.doing.fetch"}};function Uc(r){return ln[r]?.kind??"create"}function Wc(r){return ln[r]?.history??"history.other"}function jc(r){return ln[r]?.doing??"job.doing.create"}function Kc(r,e){return JSON.stringify(r)!==JSON.stringify(e)}function Zc(r){let e=new Set,t=!1,a=()=>{t||(t=!0,requestAnimationFrame(()=>{t=!1;for(let o of e)o()}))};return{state:new Proxy({...r},{set(o,s,l){return Reflect.get(o,s)===l||(Reflect.set(o,s,l),a()),!0}}),subscribe(o){return e.add(o),()=>e.delete(o)}}}var Vc="branchery-language",{state:v,subscribe:pa}=Zc({tld:location.host,projectName:"",worktrees:[],foreignWorktrees:[],project:null,branch:"",branches:[],remotes:[],repository:null,phpVersions:[],strings:{},loading:!0,language:fi(Vc)||document.documentElement.lang||"en",job:null,runningJobs:[],error:"",unreachable:!1,recipeProblem:null,unconfigured:!1,version:"",updateWaiting:!1,updateAvailable:null,exposed:null,webserver:""});function b(r,e={}){return Bc(v.strings,r,e)}async function dn(r){v.strings=await Hc(r),v.language=r,document.documentElement.lang=r,ki(Vc,r)}async function ge(r=!1){return ar!==null?(r||(v.loading=!0),ar):(ar=wf(r).finally(()=>{ar=null}),ar)}var ar=null;async function wf(r){v.loading=!r;try{let e=await yf();return v.unreachable=!1,e}catch(e){return e instanceof Et?(v.unreachable=!1,Me(e.message)):v.unreachable=!0,v.runningJobs}finally{v.loading=!1}}async function yf(){let r=await L.state();return ee("worktrees",r.worktrees),ee("branches",r.branches),ee("remotes",r.remotes),ee("repository",r.repository??null),ee("branch",r.branch),ee("project",r.project),ee("phpVersions",r.phpVersions),ee("tld",r.tld||location.host),ee("projectName",r.projectName??""),ee("foreignWorktrees",r.foreignWorktrees??[]),ee("recipeProblem",r.recipeProblem??null),ee("unconfigured",r.unconfigured===!0),ee("version",r.version??""),ee("updateWaiting",r.updateWaiting??!1),ee("updateAvailable",r.updateAvailable??null),ee("exposed",r.exposed??null),ee("webserver",r.webserver??""),ee("runningJobs",r.runningJobs??[]),v.runningJobs}function ee(r,e){Kc(v[r],e)&&(v[r]=e)}function Me(r){v.error=r}function _e(r){if(xf(r)){v.unreachable=!0;return}Me(me(r))}function xf(r){return r instanceof Error&&!(r instanceof Et)}function me(r){return r instanceof Et?r.message:r instanceof Error?b("error.unreachable"):b("error.generic")}function rr(r){let e=v.runningJobs.find(t=>t.subject===r);return e===void 0?void 0:e.step?.label??cn(e.command)}function Qc(r,e=null,t="create"){let a={id:r,expected:e,kind:t,status:"running",subject:e??"",command:"",step:null,steps:[],elapsed:0,log:"",size:0,partial:!1,interrupted:!1};return v.job=a,a}function vi(r){return b(Wc(r))}function cn(r){return b(jc(r))}var Jc="[A-Za-z0-9][A-Za-z0-9.-]*",$f=new RegExp(`^/w/(${Jc})$`),_f=new RegExp(`^/w/(${Jc})/c/([0-9a-f]{4,40})$`);function Yc(r){let e=r.replace(/^#/,""),t=_f.exec(e);if(t?.[1]!==void 0&&t[2]!==void 0)return{view:"commit",name:t[1],sha:t[2],branch:""};let a=$f.exec(e);if(a?.[1]!==void 0)return{view:"worktree",name:a[1]};let i=/^\/b\/(.+)\/c\/([0-9a-f]{4,40})$/.exec(e),o=Gc(i?.[1]);if(o!==null&&i?.[2]!==void 0)return{view:"commit",name:"",sha:i[2],branch:o};let s=Gc(/^\/b\/(.+)$/.exec(e)?.[1]);return s!==null?{view:"branch",name:s}:{view:"overview"}}function Gc(r){if(r===void 0||r==="")return null;let e;try{e=decodeURIComponent(r)}catch{return null}return ot(e)?e:null}function Xc(r,e){return r.view!==e.view?!1:r.view==="worktree"&&e.view==="worktree"||r.view==="branch"&&e.view==="branch"?r.name===e.name:r.view==="commit"&&e.view==="commit"?r.name===e.name&&r.sha===e.sha&&r.branch===e.branch:!0}function hn(r){return r.replace(/^#/,"").startsWith("new")}function eh(r){return hn(r)?"#/":null}var th=[];function gi(){return Yc(window.location.hash)}function wi(r){window.location.hash!==`#${r}`&&(window.location.hash=r)}function ah(r){th.push(r)}function rh(){history.scrollRestoration="manual"}rh();window.addEventListener("hashchange",()=>{rh();let r=gi();for(let e of th)e(r)});var bn="branchery-operation-ended";function ih(r){window.dispatchEvent(new CustomEvent(bn,{detail:r}))}function oh(r){let e=t=>r(t.detail);return window.addEventListener(bn,e),()=>window.removeEventListener(bn,e)}function sh(){let r=!1;return{pending:()=>r,run(e,t=()=>{}){if(r)return!1;r=!0;let a=()=>{r=!1,t()},i;try{i=e()}catch(o){throw a(),o}return Promise.resolve(i).then(a,a),!0}}}var re=F("#wizard"),Sf=F("#wizForm"),ir=F("#wizProgress"),yi=F("#wizBody"),pn=F("#wizBack"),or=F("#wizNext"),nh=null,we=null,be=0,sr=!1,Tf=sh(),Cf={update:()=>mn()};function st(r){we=r,be=0,sr=!1,lh(r.tall===!0),un(),xi()}function lh(r){re.size=r?"lg":"md",re.classList.toggle("branchery-dialog--tall",r)}function xi(){re.open||re.show()}function Oe(){re.open&&re.close()}function Ue(){return re.open}function $i(){return re.open&&we!==null}function ua(r){return re.addEventListener("close",r),()=>re.removeEventListener("close",r)}function _i(){return we===null?[]:we.steps.filter(r=>r.when===void 0||r.when())}function Si(){_i()[be]?.leave?.()}function un(){let r=_i(),e=r[be];e&&(re.closedby="closerequest",re.heading=e.heading,re.description=e.lead??"",Af(r),D(c,yi),e.enter(yi,Cf),mn(),window.setTimeout(()=>{it("bk-input-text",yi)?.focus()},20))}function Af(r){ir.hidden=r.length<2,!(r.length<2)&&(ir.label=b("step.progress",{label:r[be]?.label??"",no:be+1,total:r.length}),ir.max=r.length,ir.value=be+1)}function mn(){let r=_i(),e=r[be];if(!e||we===null)return;let t=be===r.length-1;fn({back:be===0?b("action.cancel"):b("action.back"),onBack:Ef,next:t?we.finishLabel():b("action.next"),onNext:zf}),or.disabled=e.ready?.()===!1}function zf(){let r=_i(),e=r[be];if(!(!e||we===null||e.ready?.()===!1)){if(be>=r.length-1){let t=we;Tf.run(()=>t.finish(),()=>{we===t&&!sr&&mn()})&&(or.disabled=!0);return}Si(),be+=1,un()}}function Ef(){if(be===0){Oe();return}Si(),be-=1,un()}Sf.addEventListener("submit",r=>{r.preventDefault(),nh?.()});re.addEventListener("close",()=>{Si(),we=null,sr=!1});function fn(r={}){pn.hidden=r.back==null,pn.textContent=r.back??"",pn.onclick=r.onBack??null,or.hidden=r.next==null,or.textContent=r.next??"",or.disabled=!1,nh=r.onNext??null}function Ti(r,e=""){sr||(sr=!0,we===null&&lh(!1)),Si(),we=null,ir.hidden=!0,re.closedby="any",re.heading=r,re.description=e}function dh(r){D(r,yi)}var ye=class extends w{letGo=[];createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.letGo.push(pa(()=>this.requestUpdate())),this.letGo.push(ua(()=>this.requestUpdate())),this.arrived()}disconnectedCallback(){for(let e of this.letGo)e();this.letGo=[],this.left(),super.disconnectedCallback()}shouldUpdate(){return!this.hasUpdated||!Ue()}drawNow(){this.requestUpdate(),this.performUpdate()}arrived(){}left(){}untilLeft(e){this.letGo.push(e)}};function ch(){return typeof document<"u"&&ao()!==void 0}function Ci(r,e){return r.filter(t=>nr([t.name,t.branch,t.database,t.url,...t.addresses.map(a=>a.url),t.php,t.base?.branch??"",t.tip?.subject??""].join(" "),e))}function hh(r,e){return r.filter(t=>nr([t.name,t.tip?.subject??""].join(" "),e))}function bh(r,e){return r.filter(t=>nr([t.path,t.branch??"",t.tip?.subject??""].join(" "),e))}function nr(r,e){let t=e.toLowerCase().split(/\s+/).filter(i=>i!==""),a=r.toLowerCase();return t.every(i=>a.includes(i))}function ma(r){return r.filter(e=>!e.isProject&&(e.merged||e.gone)&&e.changes===0)}function ph(r){return r.merged}function uh(r,e){let t=a=>a.base===null?[0,""]:a.base.branch===e?[1,""]:[2,a.base.branch];return r.map((a,i)=>({worktree:a,at:i,rank:t(a)})).sort((a,i)=>a.rank[0]-i.rank[0]||a.rank[1].localeCompare(i.rank[1],void 0,{numeric:!0})||a.at-i.at).map(a=>a.worktree)}function mh(r){return kh(r)?{shown:"nothing"}:r.loading?{shown:"waiting"}:r.shown===0&&r.pending===0?{shown:"empty",because:r.filtered?"noMatch":"none"}:{shown:"rows"}}function fh(r){return kh(r)?null:r.loading||r.total===0?{key:"nav.worktrees",params:{}}:r.filtered?{key:"overview.matching",params:{shown:r.shown,total:r.total}}:{key:"overview.worktrees",params:{count:r.total}}}function kh(r){return r.unreachable&&r.entries===0}var qf=new Set(["worktree:add","worktree:fork"]);function vh(r,e){let t=new Set(e);return r.filter(a=>qf.has(a.command)&&a.subject!==""&&!t.has(a.subject))}var gh=["all","broken","open","finished"];function kn(r,e){switch(e){case"all":return r;case"broken":return r.filter(t=>!t.ready||t.incomplete||t.stale);case"open":return r.filter(t=>t.changes>0||(t.ahead??0)>0);case"finished":return ma(r)}}function xe(r){return r.currentTarget.value}function nt(r,e,t=c){return n`<bk-button slot=${t} href=${r} target="_blank" icon-end="external">${e}</bk-button>`}function wh(r,e){return n`<bk-button
        size="sm"
        href=${r}
        @click=${t=>{t.preventDefault(),vn(r)}}
        >${e}</bk-button
    >`}function vn(r){let e=document.createElement("iframe");e.style.display="none",document.body.append(e),e.src=r,window.setTimeout(()=>e.remove(),2e3)}function fa(r,e,t,a){return r.length>6?n`<bk-select label=${a} value=${e} @change=${i=>t(xe(i))}
            >${r.map(i=>n`<option value=${i.value} data-description=${i.hint??c}>
                        ${i.label}
                    </option>`)}</bk-select
        >`:n`<bk-radio-group
        label=${a}
        value=${e}
        @change=${i=>t(xe(i))}
        >${r.map(i=>n`<bk-radio value=${i.value} description=${i.hint??c}>${i.label}</bk-radio>`)}</bk-radio-group
    >`}function Ai(r,e,t=c){return n`<section>
        <bk-stack>
            <bk-bar><bk-text variant="h2" level="2">${r}</bk-text>${t}</bk-bar>
            ${e}
        </bk-stack>
    </section>`}function ka(r,e=c){return n`<bk-time-relative slot=${e} .datetime=${r*1e3}></bk-time-relative>`}function fe(r){return n`<bk-alert tone="warning" variant="soft">${r}</bk-alert>`}function va(){return v.error===""?c:n`<bk-alert live tone="danger" variant="soft">${v.error}</bk-alert>`}function ie(r,e="neutral",t=c){return n`<bk-chip slot=${t} size="sm" tone=${e}>${r}</bk-chip>`}function We(r,e){return n`<bk-card heading=${r} level="2"><bk-stack>${e}</bk-stack></bk-card>`}function Ie(){return n`<bk-text class="branchery-waiting" muted role="status"
        ><bk-spinner slot="start"></bk-spinner>${b("detail.loading")}</bk-text
    >`}function ne(r=c){return n`<bk-skeleton class="branchery-bar" slot=${r}></bk-skeleton>`}var yh=null,wn=new Map,gn=new Set,Rf=300,yn;function xh(r){return r!==""&&!ot(r)?b("error.branchName"):""}function $h(r){return r===v.branch||v.project?.branch===r||v.branches.some(e=>e.name===r)||v.worktrees.some(e=>e.branch===r)||v.foreignWorktrees.some(e=>e.branch===r)}function Lf(r){return r!==""&&!ot(r)?b("error.refName"):""}function Df(r){let e=xh(r);return e!==""?e:r!==""&&$h(r)?b("error.branchExists",{branch:r}):""}function Se(r,e=""){let t={mode:v.branches.length>0?"branch":"fork",branch:e,from:"",base:"",name:""},a=()=>t.name.trim()||ca(t.branch),i=()=>{let s=a();return s!==""&&s===v.projectName?b("preview.isProject",{name:s}):v.worktrees.some(l=>l.name===s)?b("preview.exists",{name:s}):""},o={tall:!0,steps:[Pf(t),Of(t),If(t,a,i)],finishLabel:()=>t.mode==="fork"?b("action.fork"):b("action.create"),finish:()=>Nf(t,a(),r)};st(o)}function Pf(r){return{label:b("step.mode.label"),heading:b("step.mode.heading"),lead:b("step.mode.lead"),ready:()=>r.mode==="fork"||ot(r.branch),enter(e,t){let a=v.branches.length>0;a||(r.mode="fork");let i=()=>{D(n`${a?fa([{value:"branch",label:b("mode.branch"),hint:b("mode.branchHint")},{value:"fork",label:b("mode.fork"),hint:b("mode.forkHint")}],r.mode,o=>{r.mode=o,r.branch="",i()},b("step.mode.legend")):n`<bk-alert tone="info" variant="soft">${b("mode.branchNone")}</bk-alert>
                                  <bk-text>${b("mode.forkHint")}</bk-text>`}
                    ${r.mode==="branch"?Mf(r,i):c}`,e),t.update()};i()}}}function Mf(r,e){let t=r.branch.toLowerCase(),a=v.branches.some(s=>s.name===r.branch),i=a?v.branches:v.branches.filter(s=>s.name.toLowerCase().includes(t)),o=s=>{r.branch=xe(s).trim(),e()};return n`<bk-input-text
            type="search"
            icon="search"
            mono
            clearable
            label=${b("field.branch")}
            placeholder=${b("field.branchFilter")}
            error=${xh(r.branch)}
            .value=${r.branch}
            @input=${o}
            @change=${o}
        ></bk-input-text>
        ${i.length===0?n`<bk-text muted>${b("step.branch.noMatch")}</bk-text>`:n`<bk-surface bordered class="branchery-picklist"
                      ><bk-listbox
                          aria-label=${b("overview.branches",{count:v.branches.length})}
                          .value=${a?r.branch:""}
                          .options=${i.map(s=>({value:s.name,label:s.name,description:s.tip?.subject??""}))}
                          @change=${o}
                      ></bk-listbox
                  ></bk-surface>`}`}function Of(r){return{label:b("step.fork.label"),heading:b("step.fork.heading"),lead:b("step.fork.lead"),when:()=>r.mode==="fork",ready:()=>ot(r.branch)&&!$h(r.branch)&&(r.base===""||ot(r.base)),enter(e,t){let a=()=>{D(n`
                    <bk-input-text
                        id="newBranch"
                        mono
                        label=${b("field.newBranch")}
                        placeholder=${b("field.newBranchPlaceholder")}
                        error=${Df(r.branch)}
                        .value=${r.branch}
                        @input=${i=>{r.branch=xe(i).trim(),a()}}
                    ></bk-input-text>
                    <bk-select
                        label=${b("field.branchFrom")}
                        .value=${r.from}
                        @change=${i=>{r.from=xe(i)}}
                    >
                        <option value="">${b("field.branchFromProject",{branch:v.branch})}</option>
                        ${v.worktrees.map(i=>n`<option value=${i.name}>${i.name}</option>`)}
                    </bk-select>
                    <bk-input-text
                        id="base"
                        mono
                        optional
                        label=${b("field.base")}
                        hint=${b("field.baseHint")}
                        placeholder=${b("field.basePlaceholder")}
                        error=${Lf(r.base)}
                        .value=${r.base}
                        @input=${i=>{r.base=xe(i).trim(),a()}}
                    ></bk-input-text>`,e),t.update()};a()}}}function If(r,e,t){return{label:b("step.review.label"),heading:b("step.review.heading"),lead:b("step.review.lead"),ready:()=>e()!==""&&t()==="",enter(a,i){yh=o=>lr(r,e,t,a,i,o),Sh(r,e(),()=>{it("#name")!==null&&lr(r,e,t,a,i)}),lr(r,e,t,a,i)},leave(){window.clearTimeout(yn)}}}function _h(r,e){let t=r.mode==="fork";return JSON.stringify([r.mode,r.branch,t?r.from:"",t?r.base:"",e])}async function Sh(r,e,t){let a=_h(r,e);if(wn.get(a)!=null||gn.has(a))return;gn.add(a);let i=null;try{i=await L.preview({mode:r.mode,branch:r.branch,from:r.from,base:r.base,name:r.name})}catch{}finally{gn.delete(a)}wn.set(a,i),t()}function Ff(r,e,t,a,i){window.clearTimeout(yn),yn=window.setTimeout(()=>{Sh(r,e(),()=>{it("#name")!==null&&lr(r,e,t,a,i)})},Rf)}function lr(r,e,t,a,i,o=""){let s=r.mode==="fork"?v.worktrees.find(u=>u.name===r.from):void 0,l=b("preview.databaseCopy",{name:s?.database??v.project?.database??"db"}),d=o!==""?o:t(),h=wn.get(_h(r,e())),p=h===void 0?ne():h===null?s?s.php:b("preview.phpFromProject"):h.php??b("preview.phpRead",{file:h.readFrom??""});D(n`
        <bk-facts layout="rows">
            ${zi(b("preview.branch"),r.branch)}
            ${r.mode==="fork"&&r.base!==""?zi(b("preview.base"),r.base):c}
            ${zi(b("preview.directory"),`.worktrees/${e()}`)}
            ${zi(b("preview.address"),`https://${ca(e())}.${v.tld}`)}
            <bk-facts-item label=${b("preview.database")}>${l}</bk-facts-item>
            <bk-facts-item label=${b("preview.php")}>${p}</bk-facts-item>
        </bk-facts>
        ${(h?.warnings??[]).map(u=>n`<bk-alert tone="warning" variant="soft">${u}</bk-alert>`)}
        <bk-input-text
            id="name"
            mono
            optional
            label=${b("field.nameOverride")}
            hint=${b("field.namePlaceholder")}
            placeholder=${ca(r.branch)}
            error=${d}
            .value=${r.name}
            @input=${u=>{r.name=xe(u).trim(),lr(r,e,t,a,i),Ff(r,e,t,a,i)}}
        ></bk-input-text>`,a),i.update()}function zi(r,e){return n`<bk-facts-item label=${r}><bk-text variant="small" mono>${e}</bk-text></bk-facts-item>`}async function Nf(r,e,t){let a=r.mode==="fork"?{mode:"fork",branch:r.branch,from:r.from,base:r.base,name:r.name}:{mode:"branch",branch:r.branch,name:r.name};try{let i=await L.createWorktree(a);t.onJob(i.job,e)}catch(i){_e(i),it("#name")!==null&&yh?.(me(i))}}function ga(r){return r.madeFor!==null&&r.madeFor!==r.branch}function Th(r){return r.ownsBranch&&!ga(r)}function Ei(r){return{doing:[...Uf(r),...Bf],undoing:Wf(r),beside:Hf(r)}}function Hf(r){return r.account===null?[]:[{action:"account",held:null}]}var Bf=[{action:"edit",held:null},{action:"rebuild",held:null}];function Uf(r){return ga(r)?[{action:"restore",held:null}]:r.behind===null?[]:[{action:"pull",held:r.behind===0?"detail.pullBlocked":null}]}function Wf(r){return[...(r.ahead??0)>0?[{action:"discard",held:r.changes>0?"detail.discardBlocked":null}]:[],{action:"remove",held:null}]}var dr=F("#confirm");function xn(r){return dr.heading=r.title,D(jf(r),dr),dr.show(),new Promise(e=>{dr.addEventListener("close",()=>e(dr.returnValue==="confirm"),{once:!0})})}function jf(r){return n`<bk-stack>
            <p>${r.message}</p>
            ${r.warning===void 0?c:n`<bk-alert tone="warning" variant="soft">${r.warning}</bk-alert>`}
            ${r.facts===void 0||r.facts.length===0?c:n`<bk-facts layout="rows"
                          >${r.facts.map(e=>n`<bk-facts-item label=${e.label}
                                      ><bk-text variant="small" mono>${e.value}</bk-text></bk-facts-item
                                  >`)}</bk-facts
                      >`}
        </bk-stack>
        <bk-button slot="footer" data-close value="cancel">${b("action.cancel")}</bk-button>
        <bk-button slot="footer" data-close value="confirm" variant="solid" tone="danger"
            >${r.confirmLabel}</bk-button
        >`}async function Ch(r,e){await qt(()=>L.syncWorktree(r.name),r.name,"sync",e)}function Kf(r,e){let t=e&&!r.merged;return[...t&&r.ahead===null?[b("confirm.worktree.nowhere")]:[],...t&&r.ahead!==null&&r.ahead>0?[b("confirm.worktree.unpushed",{count:r.ahead})]:[],...r.changes>0?[b("confirm.worktree.changes",{count:r.changes})]:[]]}async function Ah(r,e,t){let a=t;if(a===null)try{a=await L.commits(r.name)}catch(l){_e(l);return}let i=a.commits.filter(l=>!l.pushed),o=a.upstream??r.branch;await xn({title:b("confirm.discard.title"),message:b("confirm.discard.body",{upstream:o}),...(r.behind??0)>0?{warning:b("confirm.discard.behind",{count:r.behind??0})}:{},facts:i.map(l=>({label:l.sha,value:l.subject})),confirmLabel:b("action.discard")})&&await qt(()=>L.discardWorktree(r.name),r.name,"discard",e)}async function zh(r,e){await qt(()=>L.restoreWorktree(r.name),r.name,"restore",e)}async function Eh(r,e){await qt(()=>L.pullWorktree(r.name),r.name,"pull",e)}async function qh(r,e){await qt(()=>L.accountWorktree(r.name),r.name,"account",e)}async function Rh(r,e,t){await qt(()=>L.provisionWorktree(r,e),r,"create",t)}async function qi(r,e){let t=Th(r),a=Kf(r,t);await xn({title:b("confirm.worktree.title"),message:t?b("confirm.worktree.body"):`${b("confirm.worktree.body")} ${Zf(r)}`,...a.length>0?{warning:a.join(" ")}:{},facts:[{label:b("table.worktree"),value:r.name},...t?[{label:b("table.branch"),value:r.branch}]:[],{label:b("table.database"),value:r.database}],confirmLabel:b("action.remove")})&&await qt(()=>L.removeWorktree(r.name,a.length>0),null,"remove",e)&&wi("/")}function Zf(r){return ga(r)?b("confirm.worktree.keptWandered",{branch:r.branch,madeFor:r.madeFor??""}):b("confirm.worktree.kept",{branch:r.branch})}async function qt(r,e,t,a){try{let i=await r();return Me(""),a.onJob(i.job,e,t),!0}catch(i){return _e(i),await ge(),!1}}var Vf=["keep","fresh","data"];function cr(r,e){let t={choice:"keep"},a={steps:[Qf(r,t)],finishLabel:()=>b(`rebuild.${t.choice}`),finish:()=>t.choice==="data"?Ch(r,e):Rh(r.name,t.choice==="fresh",e)};st(a)}function Qf(r,e){return{label:b("rebuild.legend"),heading:b("rebuild.heading",{name:r.name}),lead:b("rebuild.lead"),enter(t,a){D(fa(Vf.map(i=>({value:i,label:b(`rebuild.${i}`),hint:b(`rebuild.${i}Hint`)})),e.choice,i=>{e.choice=i,a.update()},b("rebuild.legend")),t)}}}function Lh(r){return n`<tr>
        <td>
            <bk-lines>
                <bk-text strong mono>${r.subject}</bk-text>
                ${$n(`${b("table.making")} \xB7 ${r.step?.label??cn(r.command)}`)}
            </bk-lines>
        </td>
        <td></td>
        <td></td>
        <td></td>
    </tr>`}function $n(r){return n`<bk-text variant="small" muted overflow="ellipsis"><bk-spinner slot="start"></bk-spinner>${r}</bk-text>`}function Dh(r,e){let t=rr(r.name);return n`<tr>
        <td>
            <bk-lines>
                <bk-cluster>
                    <a data-row-link href="#/w/${encodeURIComponent(r.name)}"
                        ><bk-text variant="inherit" strong mono>${r.name}</bk-text></a
                    >
                    ${t===void 0?Ri(r):c}
                </bk-cluster>
                ${t===void 0?Ih(r):$n(t)}
            </bk-lines>
        </td>
        <td>${tk(r)}</td>
        <td><bk-text variant="small" tabular muted>${r.php}</bk-text></td>
        <td>${Gf(r,t!==void 0,e)}</td>
    </tr>`}function Gf(r,e,t){return n`<bk-cluster nowrap>
        <bk-button
            variant="ghost"
            size="sm"
            icon="external"
            href=${r.url}
            target="_blank"
            label=${b("table.openSiteAt",{host:zt(r.url)})}
        ></bk-button>
        <bk-menu placement="bottom-end" @select=${a=>Jf(a,r,t)}>
            <bk-button
                slot="trigger"
                variant="ghost"
                size="sm"
                icon="more-horiz"
                label=${b("table.actionsOf",{name:r.name})}
            ></bk-button>
            ${r.entrypoints.map(a=>n`<bk-menu-item icon="language" href=${a.url} target="_blank"
                        >${b("detail.openAt",{name:a.name})}</bk-menu-item
                    >`)}
            ${r.editors.map(a=>n`<bk-menu-item icon="code" value=${`open:${a.url}`}
                        >${b("detail.editor",{name:a.name})}</bk-menu-item
                    >`)}
            ${r.entrypoints.length+r.editors.length===0?c:n`<bk-menu-divider></bk-menu-divider>`}
            <bk-menu-item icon="restart-alt" value="rebuild" ?disabled=${e}>${b("table.rebuild")}</bk-menu-item>
            <bk-menu-item icon="delete" tone="danger" value="remove" ?disabled=${e}
                >${b("table.remove")}</bk-menu-item
            >
        </bk-menu>
    </bk-cluster>`}function Jf(r,e,t){let{value:a}=r.detail;a.startsWith("open:")?vn(a.slice(5)):a==="rebuild"?cr(e,t):a==="remove"&&qi(e,t)}function Ri(r){return n`${Yf(r)}${Xf(r)}${r.stale?ie(b("table.staleMark"),"warning"):c}`}function Yf(r){return r.ready?r.incomplete?ie(b("table.unfinished"),"danger"):c:ie(b("table.unbuilt"),"warning")}function Xf(r){return r.merged?ie(b("table.mergedMark"),"success"):r.gone?ie(b("table.goneMark"),"neutral"):c}function Ph(){let r=v.project;if(r===null)return v.loading?ek():c;let e=rr(r.name);return n`<bk-card>
        <bk-text slot="eyebrow" variant="small" muted>${b("overview.checkout")}</bk-text>
        <bk-lines slot="header">
            <bk-cluster>
                <bk-link variant="title" href="#/w/${encodeURIComponent(r.name)}"
                    ><bk-text variant="inherit" strong mono>${r.name}</bk-text></bk-link
                >
                ${e===void 0?n`${Ri(r)}${ak(r)}`:c}
            </bk-cluster>
            ${e===void 0?Ih(r,!0):$n(e)}
        </bk-lines>
        <bk-button slot="actions" href=${r.url} target="_blank" icon-end="external"
            >${b("table.openSite")}</bk-button
        >
        <bk-facts>
            <bk-facts-item label=${b("table.address")}
                ><bk-text mono variant="small">${zt(r.url)}</bk-text></bk-facts-item
            >
            <bk-facts-item label=${b("table.database")}
                ><bk-text mono variant="small">${r.database}</bk-text></bk-facts-item
            >
            <bk-facts-item label=${b("table.php")}
                ><bk-text mono variant="small">${r.php}</bk-text></bk-facts-item
            >
        </bk-facts>
    </bk-card>`}function ek(){return n`<bk-card>
        <bk-text slot="eyebrow" variant="small" muted>${b("overview.checkout")}</bk-text>
        <bk-lines slot="header">${ne()}${ne()}</bk-lines>
        <bk-facts>
            <bk-facts-item label=${b("table.address")}>${ne()}</bk-facts-item>
            <bk-facts-item label=${b("table.database")}>${ne()}</bk-facts-item>
            <bk-facts-item label=${b("table.php")}>${ne()}</bk-facts-item>
        </bk-facts>
    </bk-card>`}function Mh(r,e){let t=!r.onRemote&&v.remotes.length>0;return n`<tr>
        <td>
            <bk-lines>
                <bk-cluster>
                    <a data-row-link href="#/b/${encodeURIComponent(r.name)}"
                        ><bk-text variant="inherit" strong mono>${r.name}</bk-text></a
                    >
                    ${t?ie(b("table.nowhere"),"warning"):c}
                </bk-cluster>
                ${r.tip===null?c:n`<bk-text variant="small" muted overflow="ellipsis">${r.tip.subject}</bk-text>`}
            </bk-lines>
        </td>
        <td><bk-text variant="small" muted overflow="nowrap">${ka(r.when)}</bk-text></td>
        <td>
            <bk-button
                variant="ghost"
                size="sm"
                icon="add"
                label=${b("table.worktreeOf",{branch:r.name})}
                @click=${()=>e(r.name)}
            ></bk-button>
        </td>
    </tr>`}function Oh(r){let e=n`<bk-text variant="inherit" strong mono>${r.path}</bk-text>`;return n`<tr>
        <td>
            <bk-lines>
                ${r.branch===null?e:n`<a data-row-link href="#/b/${encodeURIComponent(r.branch)}">${e}</a>`}
                <bk-text variant="small" muted overflow="ellipsis"
                    >${[r.branch??b("table.detached"),r.tip?.subject??""].filter(t=>t!=="").join(" \xB7 ")}</bk-text
                >
            </bk-lines>
        </td>
    </tr>`}function Ih(r,e=!1){let t=e||ca(r.branch)!==r.name?r.branch:"";return n`<bk-text variant="small" muted overflow="ellipsis"
        >${[t,r.tip?.subject??""].filter(a=>a!=="").join(" \xB7 ")}</bk-text
    >`}function tk(r){let e=Fh(r);return e.length===0?c:n`<bk-lines
              >${e.map(t=>n`<bk-text variant="small" tabular muted overflow="nowrap">${t}</bk-text>`)}</bk-lines
          >`}function ak(r){return Fh(r).map(e=>ie(e))}function Fh(r){return[...r.changes>0?[b("table.changes",{count:r.changes})]:[],...(r.ahead??0)>0?[b("table.unpushed",{count:r.ahead??0})]:[],...(r.behind??0)>0?[b("table.behind",{count:r.behind??0})]:[]]}function Nh(r,e){let t=ma(r),a=new Set(t.filter(ph).map(i=>i.name));st({tall:t.length>3,steps:[{label:b("tidy.step"),heading:b("tidy.heading"),lead:b("tidy.lead"),enter(i,o){D(n`<bk-checkbox-group
                            aria-label=${b("tidy.heading")}
                            @change=${s=>{a.clear();for(let l of s.currentTarget.value)a.add(l);o.update()}}
                            >${t.map(s=>n`<bk-checkbox
                                        value=${s.name}
                                        ?checked=${a.has(s.name)}
                                        description=${`${s.branch} \xB7 ${rk(s)}`}
                                        >${s.name}</bk-checkbox
                                    >`)}</bk-checkbox-group
                        >`,i)},ready:()=>a.size>0}],finishLabel:()=>b("tidy.confirm",{count:a.size}),finish:()=>ik(t.filter(i=>a.has(i.name)),e)})}function rk(r){return r.merged?b("tidy.why.merged"):b("tidy.why.gone")}async function ik(r,e){Ti(b("tidy.working"),b("tidy.workingLead",{count:r.length}));let t=await Promise.allSettled(r.map(o=>L.removeWorktree(o.name,o.gone&&!o.merged))),a=[];t.forEach((o,s)=>{let l=r[s]?.name??"";o.status==="fulfilled"?a.push({job:o.value.job,name:l}):_e(o.reason)});let i=a[0];if(i===void 0){Oe();return}e.onJob(i.job,i.name,"remove")}var ok=6,Hh=10,_n=class extends ye{handlers;needle="";asked="all";allBranches=!1;willUpdate(){v.loading||hk()}arrived(){window.addEventListener("keydown",this.reachedByKey),this.untilLeft(()=>window.removeEventListener("keydown",this.reachedByKey))}listState(e,t,a){return{unreachable:v.unreachable,loading:v.loading,entries:e.length,total:v.worktrees.length,shown:t,pending:a,filtered:this.needle.trim()!==""||this.asked!=="all"}}render(){let e=dk(),t=uh(kn(Ci(v.worktrees,this.needle),this.asked),v.project?.branch??v.branch);return n`<bk-grid cols="1">
            ${va()}
            <bk-page-header>
                <span slot="heading">${nk()?ne():sk()}</span>
                ${v.repository===null?c:nt(v.repository,b("detail.repository"),"actions")}
                ${this.fetching()}
                <bk-button
                    slot="actions"
                    id="create"
                    variant="solid"
                    tone="accent"
                    icon="add"
                    @click=${()=>Se(this.handlers)}
                    >${b("nav.newWorktree")}</bk-button
                >
            </bk-page-header>
            ${Ph()} ${this.worktrees(e,t)} ${this.foreign()} ${this.freeBranches()}
        </bk-grid>`}worktrees(e,t){let a=fh(this.listState(e,t.length,0));return a===null?c:Ai(b(a.key,a.params),n`${e.length+v.branches.length>=ok?this.narrowing():c}
                  ${this.tidyNote(e)} ${this.list(e,t)}`)}tidyNote(e){let t=ma(e);return t.length===0||v.loading||this.asked!=="all"&&this.asked!=="finished"?c:n`<bk-alert tone="info" variant="soft"
            >${b("tidy.note",{count:t.length,names:lk(t)})}<bk-button
                slot="actions"
                size="sm"
                @click=${()=>Nh(e,this.handlers)}
                >${b("tidy.open")}</bk-button
            ></bk-alert
        >`}narrowing(){return n`<bk-bar>
            <bk-input-text
                id="filter"
                type="search"
                icon="search"
                shortcut="/"
                clearable
                aria-label=${b("overview.filter")}
                placeholder=${b("overview.filterPlaceholder")}
                .value=${this.needle}
                @input=${e=>this.narrow(xe(e))}
                @change=${e=>this.narrow(xe(e))}
                @keydown=${e=>this.leaveOrOpen(e)}
            ></bk-input-text>
            <bk-segmented
                slot="end"
                wrap
                aria-label=${b("standing.label")}
                value=${this.asked}
                @change=${e=>{this.asked=xe(e),this.requestUpdate()}}
                >${gh.map(e=>n`<bk-segmented-item
                            value=${e}
                            count=${kn(v.worktrees,e).length}
                            >${b(`standing.${e}`)}</bk-segmented-item
                        >`)}</bk-segmented
            >
        </bk-bar>`}narrow(e){this.needle=e,this.requestUpdate()}leaveOrOpen(e){if(e.key==="Escape"){e.currentTarget.blur(),this.narrow("");return}if(e.key==="Enter"){let t=Ci(v.worktrees,this.needle)[0]??Ci(v.project===null?[]:[v.project],this.needle)[0];t!==void 0&&(e.preventDefault(),wi(`/w/${t.name}`))}}list(e,t){let a=vh(v.runningJobs,e.map(l=>l.name)).filter(l=>nr(l.subject,this.needle)),i=mh(this.listState(e,t.length,a.length));if(i.shown==="nothing")return c;let o=i.shown==="waiting",s=i.shown==="empty"&&i.because==="noMatch";return n`<bk-table
            surface
            hover-rows
            responsive="cards"
            class="branchery-worktrees"
            label=${b("nav.worktrees")}
            ?busy=${o}
            skeleton-rows=${ck()}
        >
            <table>
                <thead>
                    <tr>
                        <th scope="col" data-card="title">${b("table.worktree")}</th>
                        <th scope="col">${b("table.outstanding")}</th>
                        <th scope="col" data-card="hidden">${b("table.php")}</th>
                        <th scope="col" data-card="meta"><bk-visually-hidden>${b("detail.actions")}</bk-visually-hidden></th>
                    </tr>
                </thead>
                <tbody>
                    ${i.shown==="rows"?n`${a.map(Lh)}${t.map(l=>Dh(l,this.handlers))}`:c}
                </tbody>
            </table>
            <bk-empty-state
                slot="empty"
                icon=${s?"search-off":"account-tree"}
                heading=${b(s?"overview.noMatch":"table.empty")}
                >${s?n`<bk-button slot="actions" @click=${()=>this.showAll()}>${b("overview.showAll")}</bk-button>`:n`<bk-button slot="actions" icon="add" @click=${()=>Se(this.handlers)}
                          >${b("nav.newWorktree")}</bk-button
                      >`}</bk-empty-state
            >
        </bk-table>`}showAll(){this.asked="all",this.narrow("")}foreign(){let e=bh(v.foreignWorktrees,this.needle);return v.loading||e.length===0||this.asked!=="all"?c:Ai(b("overview.foreign",{count:e.length}),n`<bk-text muted>${b("overview.foreignNote")}</bk-text>
                <bk-table
                    surface
                    hover-rows
                    responsive="cards"
                    class="branchery-foreign"
                    label=${b("overview.foreign",{count:e.length})}
                >
                    <table>
                        <thead>
                            <tr>
                                <th scope="col" data-card="title">${b("table.path")}</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${e.map(Oh)}
                        </tbody>
                    </table>
                </bk-table>`)}freeBranches(){if(v.loading||v.branches.length===0)return c;let e=hh(v.branches,this.needle);if(e.length===0)return c;let t=e.length-Hh,a=this.allBranches||t<=0?e:e.slice(0,Hh),i=o=>Se(this.handlers,o);return Ai(this.needle.trim()===""?b("overview.branches",{count:v.branches.length}):b("overview.branchesMatching",{shown:e.length,total:v.branches.length}),n`<bk-table surface hover-rows responsive="cards" class="branchery-branches" label=${b("palette.branches")}>
                    <table>
                        <thead>
                            <tr>
                                <th scope="col" data-card="title">${b("table.branch")}</th>
                                <th scope="col">${b("table.when")}</th>
                                <th scope="col" data-card="meta"><bk-visually-hidden>${b("detail.actions")}</bk-visually-hidden></th>
                            </tr>
                        </thead>
                        <tbody>
                            ${a.map(o=>Mh(o,i))}
                        </tbody>
                    </table>
                </bk-table>
                ${this.allBranches||t<=0?c:n`<bk-cluster
                              ><bk-button
                                  variant="ghost"
                                  @click=${()=>{this.allBranches=!0,this.requestUpdate()}}
                                  >${b("overview.showAllBranches",{count:t})}</bk-button
                              ></bk-cluster
                          >`}`)}fetching(){let e=v.remotes,t=e[0];return t===void 0?c:e.length===1?n`<bk-button slot="actions" icon="sync" @click=${()=>{this.startFetch(t)}}
                >${b("nav.fetch",{remote:t})}</bk-button
            >`:n`<bk-menu
            slot="actions"
            placement="bottom-end"
            @select=${a=>{this.startFetch(a.detail.value)}}
        >
            <bk-button slot="trigger" icon="sync" icon-end="chevron-down">${b("nav.fetchFrom")}</bk-button>
            ${e.map(a=>n`<bk-menu-item value=${a}>${a}</bk-menu-item>`)}
        </bk-menu>`}async startFetch(e){try{let t=await L.fetch(e);Me(""),this.handlers.onJob(t.job,null,"fetch")}catch(t){_e(t)}}reachedByKey=e=>{if(e.key!=="n"||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return;let t=e.composedPath()[0];ch()||t instanceof Element&&t.closest("input, textarea, select, [contenteditable]")!==null||(e.preventDefault(),Se(this.handlers))}};customElements.define("branchery-overview",_n);function sk(){return v.repository!==null?Ic(v.repository):v.projectName===""?b("nav.worktrees"):v.projectName}function nk(){return v.loading&&v.repository===null&&v.projectName===""}function lk(r){return r.map(e=>e.name).join(", ")}function dk(){return v.project?[v.project,...v.worktrees]:v.worktrees}var Bh="branchery-rows";function ck(){let r=v.worktrees.length;if(r>0)return r;let e=Number(fi(Bh));return Number.isFinite(e)&&e>0?e:1}function hk(){ki(Bh,String(v.worktrees.length))}function wa(r,e){return async(t,a,i)=>{let o=null,s="";try{o=await t()}catch(l){s=r(l)}a()&&(i(o,s),e())}}function lt(){let r="",e=null,t="",a=i=>r===i;return{about(i){return r!==i?(r=i,e=null,t="",!0):e===null&&t===""},of:i=>a(i)?e:null,stillOn:a,trouble:i=>a(i)?t:"",put(i,o){a(i)&&(e=o,t="")},failed(i,o){a(i)&&(e=null,t=o)},forget(i){a(i)&&(r="",e=null,t="")},clear(){r="",e=null,t=""}}}async function dt(r,e,t,a){await a(t,()=>r.stillOn(e),(i,o)=>{if(i===null){r.failed(e,o);return}r.put(e,i)})}function ct(r,e){return n`<bk-link slot="breadcrumbs" variant="quiet" href=${e}
        ><bk-cluster nowrap><bk-icon name="arrow-back"></bk-icon>${r}</bk-cluster></bk-link
    >`}var bk=new Intl.Collator("en",{numeric:!0});function pk(r,e){let t=r.split("/"),a=e.split("/");for(let i=0;i<Math.min(t.length,a.length);i++){let o=i===t.length-1,s=i===a.length-1;if(o!==s)return o?1:-1;let l=bk.compare(t[i]??"",a[i]??"");if(l!==0)return l}return 0}function Uh(r){return[...r].sort((e,t)=>pk(e.path,t.path))}function jh(r,e,t){return n`<div class="branchery-image" slot=${r}>
        ${Wh(t.before,b("detail.imageBefore"),b("detail.imageBeforeAlt",{path:e}))}
        ${Wh(t.after,b("detail.imageAfter"),b("detail.imageAfterAlt",{path:e}))}
    </div>`}function Wh(r,e,t){return n`<figure class="branchery-image__side">
        <div class="branchery-image__frame">
            ${r===null?n`<bk-text variant="small" muted>${b("detail.imageNothing")}</bk-text>`:n`<img class="branchery-image__of" src=${r.source} alt=${t} />`}
        </div>
        <figcaption>
            <bk-text variant="small" strong>${e}</bk-text>
            ${r===null?c:n`<bk-text variant="small" muted tabular>${ba(r.bytes,v.language)}</bk-text>`}
        </figcaption>
    </figure>`}var Kh=25,uk={modified:"update",added:"add",untracked:"add",deleted:"delete",renamed:"rename"},mk={add:"add",del:"del",context:"ctx"};function Li(r){let e=Uh(r.files),t=e.length-Kh,a=r.all||t<=0?e:e.slice(0,Kh);return n`<bk-code-diff
            collapsed
            .files=${a.map(i=>fk(i,r.diffs.get(i.path)))}
            @loadfile=${i=>r.ask(i.detail.file.path)}
            >${a.map((i,o)=>{let s=r.diffs.get(i.path)?.read?.image??null;return s===null?c:jh(`file-${o}`,i.path,s)})}</bk-code-diff
        >
        ${r.all||t<=0?c:n`<bk-cluster
                      ><bk-button variant="ghost" @click=${r.showAll}
                          >${b("detail.showAllFiles",{count:t})}</bk-button
                      ></bk-cluster
                  >`}`}function fk(r,e){let t={path:r.path,kind:uk[r.status]};return e===void 0?t:e.trouble!==""?{...t,error:`${b("detail.changeFailed")} ${e.trouble}`}:e.read?.image!==null?t:{...t,lines:e.read.lines.map(a=>({type:mk[a.kind],text:a.text})),...e.read.truncated?{note:b("detail.changeTruncated")}:{}}}function hr(r,e){return`${r}${e}`}var Sn=class extends ye{name="";sha="";branch="";read=lt();diffs=new Map;all=!1;reading=wa(me,()=>this.requestUpdate());get of(){return this.branch===""?this.name:v.projectName}willUpdate(){let e=this.of;this.read.about(hr(e,this.sha))&&(this.diffs=new Map,this.all=!1,this.readCommit(e,this.sha))}render(){let e=this.of,t=this.read.of(hr(e,this.sha)),a=this.read.trouble(hr(e,this.sha));return n`<bk-grid cols="1">
            <bk-page-header>
                ${this.branch===""?ct(this.name,`#/w/${encodeURIComponent(this.name)}`):ct(this.branch,`#/b/${encodeURIComponent(this.branch)}`)}
                ${t===null?n`<span slot="heading">${this.sha}</span>`:kk(t)}
            </bk-page-header>
            ${t!==null?this.page(e,t):a===""?Ie():fe(`${b("detail.commitFailed")} ${a}`)}
        </bk-grid>`}page(e,t){return n`<bk-grid ratio="3:2" align="start">
            <bk-grid cols="1">
                ${t.body===""?c:n`<bk-card
                              ><bk-text class="branchery-message" mono variant="small" overflow="pre"
                                  >${t.body}</bk-text
                              ></bk-card
                          >`}
                ${this.touched(e,t)}
            </bk-grid>
            ${vk(e,t,this.branch)}
        </bk-grid>`}touched(e,t){return t.files.length===0?We(b("detail.touchedNothingHeading"),n`<bk-text muted>${b("detail.touchedNothing")}</bk-text>`):We(b("detail.touched",{count:t.files.length}),Li({files:t.files,diffs:this.diffs,ask:a=>{this.readDiff(e,t.sha,a)},all:this.all,showAll:()=>{this.all=!0,this.requestUpdate()}}))}stillReading(e,t){return this.read.stillOn(hr(e,t))}async readCommit(e,t){await dt(this.read,hr(e,t),()=>L.commit(e,t),this.reading)}async readDiff(e,t,a){this.diffs.set(a,{read:null,trouble:""}),this.requestUpdate(),await this.reading(()=>L.commitDiff(e,t,a),()=>this.stillReading(e,t),(i,o)=>this.diffs.set(a,{read:i,trouble:o}))}};customElements.define("branchery-commit",Sn);function kk(r){return n`<span slot="heading">${r.subject}</span>
        ${r.pushed?c:ie(b("detail.notPushed"),"warning","badges")}
        <bk-text slot="meta" variant="small" muted>${r.author} · ${ka(r.when)}</bk-text>
        ${r.url===null?c:nt(r.url,b("detail.commitAtForge"),"actions")}`}function vk(r,e,t){let a=t===""?`#/w/${encodeURIComponent(r)}`:`#/b/${encodeURIComponent(t)}`;return n`<bk-card heading=${b("table.commit")} level="2">
        <bk-facts layout="rows">
            <bk-facts-item label=${b("detail.hash")}
                ><bk-text mono variant="small" overflow="ellipsis">${e.id}</bk-text
                ><bk-button-copy
                    slot="actions"
                    size="sm"
                    value=${e.id}
                    label=${b("action.copyOf",{label:b("detail.hash")})}
                ></bk-button-copy
            ></bk-facts-item>
            ${e.parents.length===0?c:n`<bk-facts-item label=${b("detail.parents")}
                          ><bk-cluster
                              >${e.parents.map(i=>n`<bk-link href=${`${a}/c/${i}`}
                                          ><bk-text mono variant="small">${i}</bk-text></bk-link
                                      >`)}</bk-cluster
                          ></bk-facts-item
                      >`}
        </bk-facts>
    </bk-card>`}var je=F("#changes"),Tn="";je.addEventListener("close",()=>{Tn=""});function Zh(){return Tn}function Vh(r,e,t){Tn=r,je.heading=e,D(n`${t}<bk-button slot="footer" data-close>${b("action.close")}</bk-button>`,je),je.open||je.show()}function Qh(){je.open&&je.close()}function Gh(r){return je.addEventListener("close",r),()=>je.removeEventListener("close",r)}var gk=10;function wk(){return n`<bk-timeline label=${b("detail.commitsHeading")}
        >${Array.from({length:gk},()=>n`<bk-timeline-item>${ne("heading")}${ne("description")}</bk-timeline-item>`)}</bk-timeline
    >`}function yk(r,e,t){return n`<bk-timeline label=${b("detail.commitsHeading")}
        >${t}${r.commits.map((a,i)=>{let o=!a.own&&(i===0||r.commits[i-1]?.own===!0);return xk(a,e(a.sha),o?r.base:null)})}</bk-timeline
    >`}function xk(r,e,t){return n`<bk-timeline-item tone=${$k(r)}>
        <bk-cluster slot="heading"
            ><bk-link variant="title" href=${e}
                ><bk-text variant="inherit" ?muted=${!r.own}>${r.subject}</bk-text></bk-link
            >${r.pushed?c:ie(b("detail.notPushed"),"warning")}${t===null?c:ie(t)}</bk-cluster
        >
        <bk-text slot="description" variant="small" muted
            >${r.author} ·
            ${r.url===null?n`<bk-text variant="inherit" mono>${r.sha}</bk-text>`:n`<bk-link variant="quiet" href=${r.url} target="_blank"
                          ><bk-text variant="inherit" mono>${r.sha}</bk-text></bk-link
                      >`}</bk-text
        >
        ${ka(r.when,"end")}
    </bk-timeline-item>`}function $k(r){return r.pushed?r.own?"accent":"neutral":"warning"}function _k(r,e,t,a){return n`${e===""?c:fe(`${b("detail.commitsFailed")} ${e}`)}${r.more?n`<bk-cluster
                  ><bk-button variant="ghost" ?loading=${t} @click=${a}
                      >${b("detail.olderCommits")}</bk-button
                  ></bk-cluster
              >`:c}`}function Di(r,e,t){let a=Cn("");async function i(o,s){s>0&&a.name===o&&(a={...a,reading:!0,trouble:""},t()),await e(()=>r(o,s),()=>a.name===o,(l,d)=>{let h=s>0?a.commits?.commits??[]:[];a={name:o,commits:l===null?a.commits:{...l,commits:[...h,...l.commits]},trouble:d,reading:!1}})}return{about(o){a.name!==o&&(a=Cn(o),i(o,0))},of:o=>a.name===o?a.commits:null,trouble:o=>a.name===o&&a.commits===null&&a.trouble!==""?`${b("detail.commitsFailed")} ${a.trouble}`:"",body(o,s,l=c){let d=a.name===o?a.commits:null;return d===null?wk():n`${yk(d,s,l)}
                ${_k(d,a.trouble,a.reading,()=>{i(o,d.commits.length)})}`},forget(o){a.name===o&&(a=Cn(""))}}}function Cn(r){return{name:r,commits:null,trouble:"",reading:!1}}function Jh(r){let e={php:r.php},t=()=>{let i=[];return e.php!==r.php&&i.push({label:b("table.php"),value:e.php,note:b("edit.effect.php")}),i},a={steps:[Sk(r,e),Tk(r,t)],finishLabel:()=>b("action.apply"),finish:()=>Ck(r,e)};st(a)}function Sk(r,e){return{label:b("table.php"),heading:b("edit.step.php.heading",{name:r.name}),lead:b("edit.step.php.lead"),ready:()=>e.php!==r.php,enter(t,a){let i=v.phpVersions.filter(o=>o===r.php||r.minPhp===null||Oc(o,r.minPhp)>=0);D(fa(i.map(o=>({value:o,label:o,...o===r.php?{hint:b("edit.current")}:{}})),e.php,o=>{e.php=o,a.update()},b("table.php")),t)}}}function Tk(r,e){return{label:b("step.review.label"),heading:b("edit.step.review.heading",{name:r.name}),lead:b("step.review.lead"),enter(t){D(n`
                <bk-facts layout="rows">${e().map(a=>n`
                    <bk-facts-item label=${a.label}>
                        <bk-lines>
                            <span>${a.value}</span>
                            <bk-text variant="small" muted>${a.note}</bk-text>
                        </bk-lines>
                    </bk-facts-item>`)}</bk-facts>
                <bk-alert tone="danger" variant="soft" live id="editError" hidden></bk-alert>`,t)}}}async function Ck(r,e){try{e.php!==r.php&&await L.updateWorktree(r.name,{php:e.php}),Me(""),await ge(),Oe()}catch(t){_e(t);let a=it("#editError");a!==null&&(a.textContent=me(t),a.hidden=!1)}}function Pi(r){return r.facts.length===0?c:n`<bk-card heading=${r.title} level="2">
        ${r.facts.every(e=>e.href!==void 0)?n`<bk-item-group divided label=${r.title}>${r.facts.map(Ak)}</bk-item-group>`:n`<bk-facts layout="rows">${r.facts.map(zk)}</bk-facts>`}
        ${r.press??c}
    </bk-card>`}function Ak(r){return n`<bk-item href=${r.href??""} target="_blank" overflow="ellipsis" description=${r.value}
        >${r.label}${Yh(r,"end")}</bk-item
    >`}function zk(r){return n`<bk-facts-item label=${r.label}
        >${r.waiting===!0?ne():r.said===!0?n`<bk-text variant="small">${r.value}</bk-text>`:n`<bk-text variant="small" mono>${r.value}</bk-text>`}${r.opens===void 0||r.opens.length===0?c:n`<bk-cluster>${r.opens.map(e=>wh(e.href,e.label))}</bk-cluster>`}${r.copy===!0?Yh(r,"actions"):c}</bk-facts-item
    >`}function Yh(r,e){return n`<bk-button-copy
        slot=${e}
        size="sm"
        value=${r.href??r.value}
        label=${b("action.copyOf",{label:r.label})}
    ></bk-button-copy>`}function Mi(r){return[r.own>0?b("detail.ownCommits",{count:r.own}):b("detail.ownNone"),...r.moved>0?[b("table.baseMoved",{base:r.branch,count:r.moved})]:[]].join(" \xB7 ")}var Oi={log:"",size:0,steps:[]};function Ii(r,e){let t=new Map(r.steps.map(a=>[a.no,a.output]));return{log:e.partial?r.log+e.log:e.log,size:e.size,steps:e.steps.map(a=>({...a,output:a.output??t.get(a.no)??""}))}}function eb(r){switch(r){case"running":return"job.running";case"done":return"job.done";case"failed":return"job.failed";default:return"job.unknown"}}function An(r){return r==="done"}function Fi(r){let e=r.trim().split(`
`).reverse().find(t=>t.startsWith(Xh));return e===void 0?"":e.slice(Xh.length).trim()}var Xh="\u2717";var Ek={running:"running",done:"done",failed:"error",unknown:"cancelled"};function br(r){return Ek[r]}function Ni(r){return n`<bk-tasks label=${b("detail.steps")}
        >${r.map(e=>n`
                <bk-tasks-item
                    state=${br(e.state)}
                    state-text=${b(`step.state.${e.state}`)}
                    heading=${e.label}
                    ?open=${e.state!=="done"}
                >
                    <bk-text slot="end" variant="small" muted tabular>${Fc(e.seconds)}</bk-text>
                    ${e.output.trim()===""?c:n`<bk-code
                                  variant="plain"
                                  verbatim
                                  wrap
                                  ansi
                                  ?live=${e.state==="running"}
                                  .textContent=${e.output.trimEnd()}
                              ></bk-code>`}
                </bk-tasks-item>
            `)}</bk-tasks
    >`}function tb(r,e,t,a){let i=lt(),o=new Map,s=new Set;async function l(p){if(!s.has(p)){s.add(p);try{let u=await e(p),f=u.status==="unknown"&&u.steps.length===0;o.set(p,{steps:Ii(Oi,u).steps,trouble:f?b("detail.noLog"):"",settled:!0,stopped:qk(u)})}catch(u){o.set(p,{steps:[],trouble:`${b("detail.logFailed")} ${me(u)}`,settled:!1,stopped:null})}finally{s.delete(p)}a()}}function d(p,u){p.newState==="open"&&o.get(u)?.settled!==!0&&l(u)}function h(p){let u=o.get(p.id);return n`<bk-tasks-item
            state=${br(p.status)}
            heading=${vi(p.command)}
            description=${ha(p.started,v.language)}
            @toggle=${f=>d(f,p.id)}
        >
            <bk-text slot="end" variant="small" muted tabular>${tr(p.elapsed)}</bk-text>
            ${u===void 0?Ie():u.trouble===""?Ni(u.steps):fe(u.trouble)}
        </bk-tasks-item>`}return{about(p){i.about(p)&&(o.clear(),dt(i,p,()=>r(p),t))},forget(p){i.stillOn(p)&&(i.forget(p),o.clear())},draw(p){let u=i.trouble(p);if(u!=="")return fe(`${b("detail.historyFailed")} ${u}`);let f=i.of(p);return f===null?Ie():f.length===0?n`<bk-text muted>${b("detail.noHistory")}</bk-text>`:n`<bk-tasks divided label=${b("detail.history")}>${f.map(h)}</bk-tasks>`},lastFailed:p=>i.of(p)?.find(u=>u.status==="failed")??null,stoppedIn:p=>o.get(p)?.stopped??null,holds:p=>o.has(p),read:p=>{l(p)}}}function qk(r){let e=r.steps.find(t=>t.state==="failed");return r.status!=="failed"||e===void 0?null:{no:e.no,step:e.label,reason:Fi(r.log)}}function ab(r,e,t){return[{title:b("table.address"),facts:[{label:b("detail.site"),value:zt(r.url),copy:!0,href:r.url},...r.entrypoints.map(a=>({label:a.name,value:zt(a.url),copy:!0,href:a.url})),...r.addresses.map(a=>({label:a.label,value:zt(a.url),copy:!0,href:a.url}))]},{title:b("detail.taken"),press:t,facts:[{label:b("table.directory"),value:r.path,copy:!0,opens:r.editors.map(a=>({href:a.url,label:b("detail.editor",{name:a.name})}))},{label:b("table.database"),value:r.database,copy:!0},...r.account?.made===!0?[{label:b("detail.user"),value:r.account.user,copy:!0},{label:b("detail.password"),value:r.account.password,copy:!0}]:[],...r.account!==null&&!r.account.made?[{label:b("detail.user"),value:b("detail.accountMissing"),said:!0}]:[]]},{title:b("detail.repository"),facts:[{label:b("table.branch"),value:r.branch},...ga(r)?[{label:b("detail.madeFor"),value:r.madeFor??""}]:[],...r.base!==null?[{label:b("detail.base"),value:r.forkedAt!==null&&r.forkedFrom===r.base.branch?`${r.base.branch} @ ${r.forkedAt.slice(0,11)}`:r.base.branch},{label:b("detail.sinceBase"),value:Mi(r.base),said:!0}]:[],{label:b("detail.commits"),value:Lk(r),said:!0},{label:b("detail.changes"),value:r.changes>0?b("table.changes",{count:r.changes}):b("detail.clean"),said:!0},...r.builtAt===null?[]:[{label:b("detail.built"),value:ha(r.builtAt,v.language),said:!0}]]},{title:b("detail.serving"),facts:[{label:b("table.php"),value:r.php+(r.minPhp!==null&&r.minPhp!==r.php?` (${b("detail.minPhp",{version:r.minPhp})})`:"")},...r.node===null?[]:[{label:b("table.node"),value:r.node}],{label:b("table.profile"),value:r.profile??b("table.noProfile")},{label:b("table.docroot"),value:r.docroot===""?"/":r.docroot}]},...r.isProject?[]:[Rk(e)]]}function Rk(r){return r.trouble!==""?{title:b("detail.storage"),facts:[{label:b("detail.storageTotal"),value:`${b("detail.storageFailed")} ${r.trouble}`,said:!0}]}:r.value===null?{title:b("detail.storage"),facts:[{label:b("detail.storageTotal"),value:"",waiting:!0},{label:b("detail.storageFiles"),value:"",waiting:!0},{label:b("detail.storageDatabase"),value:"",waiting:!0},{label:b("detail.storageShared"),value:b("detail.storageExcluded"),said:!0}]}:{title:b("detail.storage"),facts:[{label:b("detail.storageTotal"),value:ba(r.value.total,v.language),said:!0},{label:b("detail.storageFiles"),value:ba(r.value.files,v.language),said:!0},{label:b("detail.storageDatabase"),value:ba(r.value.database,v.language),said:!0},{label:b("detail.storageShared"),value:b("detail.storageExcluded"),said:!0}]}}function Lk(r){if(r.gone)return b("table.gone");if(r.ahead===null||r.behind===null)return b("detail.noRemote");let e=[...r.ahead>0?[b("table.unpushed",{count:r.ahead})]:[],...r.behind>0?[b("table.behind",{count:r.behind})]:[]];return e.length===0?b("detail.inStep"):e.join(" \xB7 ")}function Hi(r){return{name:r,count:0,list:{read:null,trouble:""},open:!1,all:!1,diffs:new Map}}var zn=class extends ye{name="";handlers;usage=lt();files=Hi("");reading=wa(me,()=>this.requestUpdate());log=Di((e,t)=>L.commits(e,t),this.reading,()=>this.requestUpdate());past=tb(e=>L.worktreeJobs(e),e=>L.job(e),this.reading,()=>this.requestUpdate());arrived(){this.untilLeft(Gh(()=>{this.files.open=!1,this.requestUpdate()})),this.untilLeft(oh(e=>this.operationEnded(e)))}left(){Qh()}operationEnded(e){if(this.past.forget(e),this.log.forget(e),this.files.name===e){let t=Zh()===e;this.files=Hi(t?e:""),t&&(this.files.open=!0,this.readChanges(e))}this.usage.forget(e),this.name===e&&this.requestUpdate()}get worktree(){return ib(this.name)}willUpdate(){let e=this.name,t=this.worktree;this.past.about(e);let a=t?.incomplete===!0?this.past.lastFailed(e):null;a!==null&&!this.past.holds(a.id)&&this.past.read(a.id),t!==null&&(this.log.about(e),this.watchChanges(t)),t!==null&&!t.isProject&&this.usage.about(e)&&this.readUsage(e)}render(){let e=this.worktree;return e===null?Dk(this.name):this.page(e)}updated(){this.files.name===this.name&&this.files.open&&Vh(this.name,b("table.uncommitted"),this.changeList(this.name))}page(e){let t=rr(e.name);return n`<bk-grid cols="1">
            ${va()} ${this.head(e,t!==void 0)} ${this.notes(e,t)}
            <bk-grid ratio="3:2" align="start">
                <bk-grid cols="1">
                    ${this.commitList(e)} ${We(b("detail.history"),this.past.draw(e.name))}
                </bk-grid>
                <bk-stack
                    >${ab(e,{value:this.usage.of(e.name),trouble:this.usage.trouble(e.name)},this.accountPress(e,t!==void 0)).map(Pi)}</bk-stack
                >
            </bk-grid>
        </bk-grid>`}head(e,t){return n`<bk-page-header>
            ${ct(b("detail.back"),"#/")}
            <span slot="heading">${e.name}</span>
            <bk-cluster slot="badges">${t?c:Ri(e)}</bk-cluster>
            ${e.tip?.subject??e.branch}
            ${e.isProject&&v.repository!==null?nt(v.repository,b("detail.repository"),"actions"):c}
            ${e.review===null?c:nt(e.review,b("detail.review"),"actions")}
            ${e.issue===null?c:nt(e.issue,e.issueId===null?b("detail.issue"):b("detail.issueNumber",{id:e.issueId}),"actions")}
            ${e.isProject?c:Ei(e).doing.filter(rb).map(a=>this.button(a,e,t))}
            <bk-button
                slot="actions"
                variant="solid"
                tone="accent"
                href=${e.url}
                target="_blank"
                icon-end="external"
                >${b("table.openSite")}</bk-button
            >
            ${e.isProject?c:this.menu(e,t)}
        </bk-page-header>`}menu(e,t){let a=Ei(e),i=[...a.doing.filter(o=>!rb(o)),...a.undoing];return n`<bk-menu
                slot="actions"
                placement="bottom-end"
                @select=${o=>this.press(o.detail.value,e)}
            >
                <bk-button
                    slot="trigger"
                    icon="more-horiz"
                    label=${b("table.actionsOf",{name:e.name})}
                ></bk-button>
                ${i.map(o=>n`<bk-menu-item
                            value=${o.action}
                            icon=${o.action==="edit"?"tune":o.action==="discard"?"undo":"delete"}
                            tone=${o.action==="edit"?"neutral":"danger"}
                            description=${o.held===null?c:b(o.held)}
                            ?disabled=${t||o.held!==null}
                            >${b(`table.${o.action}`)}</bk-menu-item
                        >`)}
            </bk-menu>`}button(e,t,a){return n`<bk-button
            slot="actions"
            ?disabled=${a}
            disabled-reason=${e.held===null?c:b(e.held)}
            @click=${()=>this.press(e.action,t)}
            >${b(`table.${e.action}`,{branch:t.madeFor??""})}</bk-button
        >`}press(e,t){let a=this.handlers;switch(e){case"restore":return void zh(t,a);case"pull":return void Eh(t,a);case"account":return void qh(t,a);case"edit":return Jh(t);case"rebuild":return cr(t,a);case"discard":return void Ah(t,a,this.log.of(t.name));case"remove":return void qi(t,a)}}accountPress(e,t){let a=Ei(e).beside[0];return a===void 0?c:n`<bk-button
                  slot="footer"
                  size="sm"
                  icon="person-add"
                  ?disabled=${t}
                  @click=${()=>this.press(a.action,e)}
                  >${b("table.account")}</bk-button
              >`}notes(e,t){return t!==void 0?n`<bk-alert live tone="info" variant="soft" heading=${b("detail.busyHeading")}
                ><bk-spinner slot="icon"></bk-spinner>${b("detail.busy",{doing:t})}</bk-alert
            >`:n`${e.incomplete?this.asking("danger",b("detail.unfinishedHeading"),this.stopped(e),e):c}${e.stale?this.asking("warning",b("detail.staleHeading"),b("detail.stale"),e):c}`}asking(e,t,a,i){return n`<bk-alert tone=${e} variant="soft" heading=${t}
            >${a}<bk-button slot="actions" size="sm" @click=${()=>cr(i,this.handlers)}
                >${b("table.provision")}</bk-button
            ></bk-alert
        >`}stopped(e){let t=this.past.lastFailed(e.name),a=t===null?null:this.past.stoppedIn(t.id);return a===null?b("detail.unfinished"):b("detail.unfinishedAt",{no:a.no,step:a.step,reason:a.reason})}commitList(e){let t=this.log.of(e.name),a=this.log.trouble(e.name);return a!==""?We(b("detail.commitsHeading"),fe(a)):t?.commits.length===0&&e.changes===0?c:We(b("detail.commitsHeading"),this.log.body(e.name,i=>`#/w/${encodeURIComponent(e.name)}/c/${i}`,e.changes===0?c:this.uncommitted(e)))}uncommitted(e){return n`<bk-timeline-item
            current
            tone="attention"
            heading=${b("table.uncommitted")}
            description=${b("table.files",{count:e.changes})}
            ><bk-cluster
                ><bk-button size="sm" @click=${()=>this.openFiles(e.name)}
                    >${b("detail.showFiles")}</bk-button
                ></bk-cluster
            ></bk-timeline-item
        >`}openFiles(e){this.files.name!==e&&(this.files=Hi(e)),this.files.open=!0,this.files.list.read===null&&this.readChanges(e),this.requestUpdate()}changeList(e){let t=this.files.list;return t.trouble!==""?fe(`${b("detail.changesFailed")} ${t.trouble}`):t.read===null?Ie():t.read.length===0?n`<bk-text muted>${b("detail.nothingUncommitted")}</bk-text>`:Li({files:t.read,diffs:this.files.diffs,ask:a=>{this.files.diffs.set(a,{read:null,trouble:""}),this.requestUpdate(),this.readDiff(e,a)},all:this.files.all,showAll:()=>{this.files.all=!0,this.requestUpdate()}})}watchChanges(e){if(!(this.files.name!==e.name||this.files.count===e.changes)){if(!this.files.open){this.files=Hi("");return}this.readChanges(e.name);for(let t of this.files.diffs.keys())this.readDiff(e.name,t)}}async readChanges(e){this.files.count=ib(e)?.changes??0,await this.reading(async()=>(await L.changes(e)).changes,()=>this.files.name===e,(t,a)=>{this.files.list={read:t,trouble:a}})}async readDiff(e,t){await this.reading(()=>L.changeDiff(e,t),()=>this.files.name===e,(a,i)=>this.files.diffs.set(t,{read:a,trouble:i}))}async readUsage(e){await dt(this.usage,e,()=>L.worktreeUsage(e),this.reading)}};customElements.define("branchery-worktree",zn);function rb(r){return r.action!=="edit"}function ib(r){return[v.project,...v.worktrees].find(e=>e?.name===r)??null}function Dk(r){return!v.loading&&!v.unreachable?n`<bk-empty-state icon="search-off" level="1" heading=${b("detail.gone",{name:r})}
            ><bk-button slot="actions" icon="arrow-back" href="#/">${b("detail.back")}</bk-button></bk-empty-state
        >`:n`<bk-grid cols="1">
        <bk-page-header>
            ${ct(b("detail.back"),"#/")}<span slot="heading">${r}</span>
        </bk-page-header>
        ${Ie()}
    </bk-grid>`}var En=class extends ye{name="";handlers;read=lt();reading=wa(me,()=>this.requestUpdate());log=Di((e,t)=>L.branchCommits(e,t),this.reading,()=>this.requestUpdate());willUpdate(){this.read.about(this.name)&&this.readBranch(this.name),this.log.about(this.name)}render(){let e=this.name,t=this.read.of(e),a=this.read.trouble(e);return n`<bk-grid cols="1">
            ${va()}
            <bk-page-header>
                ${ct(b("detail.back"),"#/")}
                <span slot="heading">${e}</span>
                ${t===null?c:Pk(t)}
                ${t?.tip==null?c:n`${t.tip.subject}`}
                ${t===null?c:this.offer(t)}
            </bk-page-header>
            ${a!==""?fe(a):n`<bk-grid ratio="3:2" align="start">
                          ${this.commits(e)}
                          ${t===null?Ie():n`<bk-stack>${Mk(t).map(Pi)}</bk-stack>`}
                      </bk-grid>`}
        </bk-grid>`}offer(e){return ob(e.name)!==null?c:e.worktree===null?n`<bk-button
                  slot="actions"
                  variant="solid"
                  tone="accent"
                  icon="add"
                  @click=${()=>Se(this.handlers,e.name)}
                  >${b("nav.newWorktree")}</bk-button
              >`:n`<bk-button
                  slot="actions"
                  variant="solid"
                  tone="accent"
                  href=${`#/w/${encodeURIComponent(e.worktree)}`}
                  >${b("detail.branchHasWorktree",{name:e.worktree})}</bk-button
              >`}commits(e){let t=this.log.trouble(e);return We(b("detail.commitsHeading"),t===""?this.log.body(e,a=>`#/b/${encodeURIComponent(e)}/c/${a}`):fe(t))}async readBranch(e){await dt(this.read,e,()=>L.branch(e),this.reading)}};customElements.define("branchery-branch",En);function Pk(r){return r.merged?ie(b("table.merged",{branch:v.project?.branch??v.branch}),"success","badges"):r.gone?ie(b("table.gone"),"neutral","badges"):!r.onRemote&&v.remotes.length>0?ie(b("table.nowhere"),"warning","badges"):c}function ob(r){return v.foreignWorktrees.find(e=>e.branch===r)?.path??null}function Mk(r){let e=ob(r.name);return[{title:b("detail.repository"),facts:[...e===null?[]:[{label:b("detail.checkedOutAt"),value:e}],...r.base===null?[]:[{label:b("detail.base"),value:r.base.branch},{label:b("detail.sinceBase"),value:Mi(r.base),said:!0}],{label:b("detail.commits"),value:Ok(r),said:!0},{label:b("detail.moved"),value:ha(r.when,v.language),said:!0}]}]}function Ok(r){if(r.gone)return b("table.gone");if(r.upstream===null)return r.onRemote?b("detail.onRemoteOnly"):b("detail.noRemote");let e=[...r.ahead!==null&&r.ahead>0?[b("table.unpushed",{count:r.ahead})]:[],...r.behind!==null&&r.behind>0?[b("table.behind",{count:r.behind})]:[]];return e.length===0?b("detail.inStep"):`${r.upstream} \xB7 ${e.join(" \xB7 ")}`}var Ik={schedule:(r,e)=>setTimeout(r,e),cancel:r=>clearTimeout(r)};function sb(r,e,t,a=Ik){let i=!1,o=null,s=()=>{o=a.schedule(()=>{o=null,l()},t)},l=async()=>{let d;try{d=await r()}catch{i||s();return}i||(e(d)?s():i=!0)};return l(),()=>{i=!0,o!==null&&(a.cancel(o),o=null)}}var Fk=1e3,qn=0,nb=null,Ln=null;function Dn(r,e,t,a,i=!0){let o=++qn;nb?.();let s=Qc(r,e,t??"create"),l=i,d=Oi,h=()=>{l&&!$i()&&lb(s)};Ln=()=>{l=!0,xi(),lb(s)},i&&Ln();let p=async()=>{await ge(),o===qn&&(v.job=s,h(),a(s))};nb=sb(()=>L.job(r,d.size),u=>o!==qn?!1:(d=Ii(d,u),s={...u,log:d.log,steps:d.steps,expected:e??(u.subject===""?null:u.subject),kind:t??Uc(u.command)},u.status==="running"?(h(),!0):(p(),!1)),Fk)}var Nk={running:"job.running",done:"job.ticket.done",failed:"job.ticket.failed",unknown:"job.ticket.unknown"},hb=document.createElement("div");document.body.append(hb);function Bi(){let r=v.job!==null&&!Ue()?v.job.status:"",e=Nk[r];D(e===void 0?c:n`<bk-float placement="bottom-start"
                  ><bk-button
                      class="branchery-ticket"
                      tone=${r==="failed"?"danger":"neutral"}
                      @click=${Hk}
                      >${r==="running"?n`<bk-spinner slot="start"></bk-spinner>`:c}${b(e)}</bk-button
                  ></bk-float
              >`,hb)}function Hk(){(Ln??xi)(),Bi()}ua(()=>Bi());pa(()=>Bi());function lb(r){Ti(db(r)),dh(n`${jk(r)}
            <bk-tasks label=${db(r)}>
                <bk-tasks-item
                    open
                    state=${br(r.status)}
                    heading=${Uk(r)}
                    description=${Wk(r)}
                    >${r.steps.length===0?c:Ni(r.steps)}</bk-tasks-item
                >
            </bk-tasks>`),Bk(r),Bi()}function Bk(r){fn(r.status==="running"?{back:b("action.leaveRunning"),onBack:()=>Oe()}:{back:b("action.copyLog"),onBack:()=>{Kk(r)},next:b("action.close"),onNext:()=>{v.job=null,Oe()}})}function Uk(r){return b(eb(r.status))}function db(r){return r.expected??(r.subject===""?vi(r.command):r.subject)}function Wk(r){let e=tr(r.elapsed);return r.status==="running"?r.step===null?e:`${b("job.stepOf",{no:r.step.no,total:r.step.total})} \xB7 ${e}`:r.status==="failed"?r.interrupted?b("job.interrupted"):Fi(r.log)||e:An(r.status)?e:""}function jk(r){if(!An(r.status))return c;let e=tr(r.elapsed);if(r.kind==="fetch"){let i=r.log.split(`
`).filter(o=>o.includes(" -> ")).length;return Rn(i===0?b("job.done.fetch",{time:e}):b("job.done.fetchMoved",{count:i,time:e}))}let t=v.worktrees.find(i=>i.name===r.expected);if(!t||r.kind==="remove")return Rn(b(`job.done.${r.kind}`,{name:r.expected??"",time:e}));let a=r.kind==="sync"?b("job.done.sync",{name:t.database}):r.kind==="pull"?b("job.done.pull",{branch:t.branch}):r.kind==="restore"?b("job.done.restore",{branch:t.branch}):r.kind==="discard"?b("job.done.discard",{branch:t.branch}):r.kind==="account"?cb(t):t.account?.made!==!0?b("job.done.built",{php:t.php}):`${b("job.done.built",{php:t.php})} ${cb(t)}`;return Rn(a,n`<bk-button slot="actions" size="sm" href=${t.url} target="_blank" icon-end="external"
            >${b("action.openWorktree")}</bk-button
        >`)}function Rn(r,e=c){return n`<bk-alert live tone="success" variant="soft">${r}${e}</bk-alert>`}function cb(r){let e=r.account;return e===null?"":b("job.login",{user:e.user,password:e.password})}async function Kk(r){let e=F("#wizBack");await fd(r.log.trim())&&(e.textContent=b("action.copied"),window.setTimeout(()=>{e.textContent===b("action.copied")&&(e.textContent=b("action.copyLog"))},2e3))}var pr=F("#palette");function bb(r){pr.label=b("palette.label"),pr.placeholder=b("palette.placeholder"),pr.items=[...Zk(),...Vk()],pr.onselect=e=>{e.detail.item.id==="create"&&Se(r)}}function pb(){pr.show()}function Zk(){return[{id:"create",label:b("nav.newWorktree"),icon:"add",group:b("detail.actions"),shortcut:"N"}]}function Vk(){return[...[v.project,...v.worktrees].filter(r=>r!==null).map(r=>({id:`w:${r.name}`,label:r.name,description:r.tip?.subject??r.branch,keywords:[r.branch,r.database],icon:"account-tree",group:b("nav.worktrees"),href:`#/w/${encodeURIComponent(r.name)}`})),...v.foreignWorktrees.flatMap(({path:r,branch:e,tip:t})=>e===null?[]:[{id:`f:${r}`,label:r,description:e,keywords:[e,t?.subject??""],icon:"account-tree",group:b("nav.worktrees"),href:`#/b/${encodeURIComponent(e)}`}]),...v.branches.map(r=>({id:`b:${r.name}`,label:r.name,description:r.tip?.subject??"",icon:"call-split",group:b("palette.branches"),href:`#/b/${encodeURIComponent(r.name)}`}))]}var ur={onJob(r,e=null,t=null){Dn(r,e,t,gb)}};function gb(r){let e=r.expected??r.subject;e!==""&&ih(e)}var ub="ddev add-on get benjaminkott/ddev-branchery && ddev restart";function Qk(){let{exposed:r,recipeProblem:e,updateAvailable:t}=v;return[...v.unreachable?[n`<bk-alert live tone="warning" variant="soft"
                      >${b("error.unreachable")}<bk-button slot="actions" size="sm" @click=${()=>{ge()}}
                          >${b("action.tryAgain")}</bk-button
                      ></bk-alert
                  >`]:[],...r===null?[]:[ya("warning",b("exposed.heading"),b(r==="router"?"exposed.router":"exposed.container"))],...v.webserver.startsWith("nginx")?[ya("warning",b("webserver.heading"),b("webserver.nginx"))]:[],...e===null?[]:[ya("warning",b("error.recipe"),e)],...v.updateWaiting?[ya("info",b("update.waiting"),b("update.how"))]:[],...t===null?[]:[ya("info",b("update.available",{version:t}),n`<bk-lines
                          ><span>${b("update.fetch")}</span
                          ><bk-cluster
                              ><bk-text mono variant="small">${ub}</bk-text
                              ><bk-button-copy
                                  size="sm"
                                  value=${ub}
                                  label=${b("update.command")}
                              ></bk-button-copy></bk-cluster
                      ></bk-lines>`)],...v.unconfigured?[ya("info",b("error.unconfigured"),b("error.unconfiguredHow"))]:[]]}function ya(r,e,t){return n`<bk-alert live tone=${r} heading=${e}>${t}</bk-alert>`}function Gk(){let r=F("#notices"),e=Qk();r.hidden=e.length===0,D(e,r)}var mb=gi();function xa(r=gi()){if(Ue())return;let e=!Xc(r,mb);e&&window.scrollTo(0,0),mb=r,av(),bb(ur),Gk(),lv(),Jk(r),e&&Xk()}function Jk(r){let e=F("#main");D(Yk(r),e);for(let t of e.children)t instanceof ye&&t.drawNow()}function Yk(r){return r.view==="worktree"?n`<branchery-worktree .name=${r.name} .handlers=${ur}></branchery-worktree>`:r.view==="branch"?n`<branchery-branch .name=${r.name} .handlers=${ur}></branchery-branch>`:r.view==="commit"?n`<branchery-commit
            .name=${r.name}
            .sha=${r.sha}
            .branch=${r.branch}></branchery-commit>`:n`<branchery-overview .handlers=${ur}></branchery-overview>`}function Xk(){F("#main").focus({preventScroll:!0})}var Pn=null;function ev(){let r=v.version;if(r!==""){if(Pn===null){Pn=r;return}Pn!==r&&location.reload()}}pa(()=>{ev(),xa()});ah(r=>{Me(""),xa(r)});var mr=[],tv="https://benjaminkott.github.io/ddev-branchery/",wb="branchery-theme",fb=[{value:"system",icon:"contrast"},{value:"light",icon:"light-mode"},{value:"dark",icon:"dark-mode"}];function av(){D(n`<bk-nav-item href="#/" current>${b("nav.worktrees")}</bk-nav-item
            ><bk-nav-item href=${tv} target="_blank">${b("nav.docs")}</bk-nav-item>`,F("#nav")),F("#find").label=b("palette.label"),rv(),yb()}function rv(){let r=F("#language");r.hidden=mr.length<2,r.label=b("app.language"),D(n`<bk-button slot="trigger" variant="ghost" icon="language" label=${b("app.language")}></bk-button>
            ${mr.map(e=>n`<bk-menu-item
                        type="radio"
                        name="language"
                        value=${e}
                        lang=${e}
                        ?checked=${e===v.language}
                        >${iv(e)}</bk-menu-item
                    >`)}`,r)}function yb(){let r=F("#theme"),e=Pc();r.label=b("theme.label"),D(n`<bk-button
                slot="trigger"
                variant="ghost"
                icon=${fb.find(t=>t.value===e)?.icon??c}
                label=${b("theme.label")}
            ></bk-button>
            ${fb.map(t=>n`<bk-menu-item
                        type="radio"
                        name="theme"
                        value=${t.value}
                        icon=${t.icon}
                        ?checked=${t.value===e}
                        >${b(`theme.${t.value}`)}</bk-menu-item
                    >`)}`,r)}function iv(r){try{return new Intl.DisplayNames([r],{type:"language"}).of(r)??r.toUpperCase()}catch{return r.toUpperCase()}}function xb(r){return r.detail.value}F("#find").addEventListener("click",pb);F("#language").addEventListener("select",r=>{let e=xb(r);e!==v.language&&dn(e).then(()=>xa())});F("#theme").addEventListener("select",r=>{sn(xb(r),{storageKey:wb}),yb()});F("#wizard").addEventListener("close",()=>{v.job?.status!=="running"&&(v.job=null)});ua(()=>{let r=eh(location.hash);r!==null&&history.replaceState(null,"",r),xa(),ge(!0)});var ov=5e3,kb=Date.now();async function $b(){let r=Date.now();document.visibilityState!=="visible"||v.job?.status==="running"||Ue()||r-kb<ov||(kb=r,_b(await ge(!0)))}function _b(r){let e=r[0];e!==void 0&&v.job?.status!=="running"&&Dn(e.id,null,null,gb,!1)}var sv=2e3,nv=1e4,vb=!1;function lv(){if(vb)return;vb=!0;let r=()=>{let e=v.runningJobs.length>0||Ue()||v.unreachable;window.setTimeout(()=>{if(document.visibilityState!=="visible"||Ue()){r();return}ge(!0).then(r)},e?sv:nv)};r()}document.addEventListener("visibilitychange",()=>{$b()});window.addEventListener("focus",()=>{$b()});function Sb(){if(hn(location.hash)){Se(ur);return}$i()&&Oe()}window.addEventListener("hashchange",Sb);Mc(wb);(async()=>(mr=await Nc(),await dn(mr.includes(v.language)?v.language:mr[0]??"en"),xa(),_b(await ge()),xa(),Sb()))();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/if-defined.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
lit-html/directives/live.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
//# sourceMappingURL=app.js.map
