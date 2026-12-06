import{n as e}from"./translate.ts-iseRXXNU.js";import{a as t,i as n,n as r,r as i,t as a,u as o}from"./decorators-B_wqftM0.js";import{t as s}from"./custom-element-Bov83m9_.js";import{W as c}from"./field-CuAHYUB0-D-8eGFmP.js";import{r as l}from"./actionClient-DlCWcHgA-BOe1VjYK.js";import"./cp-B2mjJMzj.js";import{t as ee}from"./open-image-editor-dialog-DGebbN7q.js";import{Kn as te,Mn as u,Wn as d,Zn as f,er as p,gn as m}from"./vue.esm-bundler-6ql8m0cP.js";import{u as h}from"./useSlideout-BC0zB73U.js";import{p as g}from"./dist-DZOO1OeR.js";import{t as _}from"./strings-CF1CAFGg.js";import{r as v}from"./dom-DAAnzQDJ.js";import{t as y}from"./decorate-B3KLIx2E.js";import"./slideouts-B1GeYSY3.js";import"./pane.ts-3wr_R7H_.js";import{n as b}from"./clipboard-ipZdqPhp.js";import{n as ne}from"./element-instances-Bboo1Kpj.js";import"./indicator.ts-3wr_R7H_.js";import"./field.ts-Df5RYizV.js";import"./chip.ts-boAve92V.js";import{t as re}from"./create-element-selector-modal-C7Qxe0rL.js";import{n as x,t as S}from"./useElementActionMenu-BgGbeX7n.js";import{t as C}from"./EditElementController-BsQBjyP_.js";import"./popover.ts-Df5RYizV.js";var w=d(new Map),T=new Map,E=0,D=new Set,O=new Set,k=!1,A=null,j=0;function M(e){return Number(e)||null}function N(e,t){return[e.elementType,e.viewMode,e.thumbSize??``,t].join(`|`)}function P(e,t,n){return`${N(e,t)}|${n}`}function F(e){return T.set(e,++E),E}function I(){let e=new Set;return D.forEach(t=>{let n=t.query();t.elements().forEach(({id:t,siteId:r})=>e.add(P(n,r,t)))}),e}async function L(){let e=new Set(O),t=k;O.clear(),k=!1;let n=new Map;D.forEach(r=>{let i=r.query();r.elements().forEach(({id:r,siteId:a})=>{if(!t&&!e.has(r))return;let o=N(i,a),s=n.get(o)??{query:i,siteId:a,ids:new Set};s.ids.add(r),n.set(o,s)})}),await Promise.all([...n.values()].map(({query:e,siteId:t,ids:n})=>R(e,t,[...n])))}async function R(e,t,n){let r=new Map(n.map(n=>{let r=P(e,t,n);return[r,F(r)]})),{data:i}=await l.post(`relational-fields/structured-elements`,{elementType:e.elementType,elementIds:n,siteId:t,viewMode:e.viewMode,thumbSize:e.thumbSize??null});i.elements?.forEach(n=>{let i=P(e,t,n.id);r.has(i)&&T.get(i)===r.get(i)&&w.set(i,n)})}function z(){A??=ne(e=>{O.size===0&&!k&&queueMicrotask(()=>{L().catch(e=>{console.warn(`Couldn’t refresh elements:`,e)})}),e===null?k=!0:O.add(e)},{includeSelf:!0})}function B(){let e=I();[...new Set([...w.keys(),...T.keys()])].filter(t=>!e.has(t)).forEach(e=>{w.delete(e),T.delete(e)}),D.size===0&&(A?.(),A=null)}function V(e,t){let n={query:()=>p(e),elements:()=>p(t)};D.add(n),z(),m(()=>{let e=n.query();return n.elements().map(({id:t,siteId:n})=>P(e,n,t)).join(`,`)},()=>B()),g(()=>{D.delete(n),B()});let r=++j,i=new WeakMap;function a(e){let t=e.cardAttributes?.id;if(typeof t!=`string`||t===``)return e;let n=i.get(e);if(!n){let a=`${t}-${r}`,o=RegExp(`${_(t)}(?!\\w)`,`g`);n=Object.fromEntries(Object.entries(e).map(([e,t])=>[e,e.endsWith(`Html`)&&typeof t==`string`?t.replace(o,a):t])),n.cardAttributes={...e.cardAttributes,id:a},i.set(e,n)}return n}return{get:(t,n)=>{let r=w.get(P(p(e),M(n),t));return r&&a(r)},seed:(t,n,{replace:r=!1}={})=>{let i=I();t.forEach(t=>{let a=P(p(e),M(t.siteId??n),t.id);i.has(a)&&(r?(w.set(a,t),F(a)):w.has(a)||w.set(a,t))})},load:async t=>{let n=new Map;t.forEach(({id:e,siteId:t})=>{let r=M(t);n.set(r,[...n.get(r)??[],e])}),await Promise.all([...n].map(([t,n])=>R(p(e),t,n)))}}}var H=class{constructor(e,t,n){this.host=e,this.query=t,this.elements=n,this.scope=null,this.presentations=null,this.version=te(0),this.lastKey=``,e.addController(this)}hostConnected(){if(this.scope)return;let e=()=>(this.version.value,this.elements());this.scope=u(!0),this.scope.run(()=>{this.presentations=V(this.query,e),m(()=>e().map(({id:e,siteId:t})=>this.get(e,t)),()=>this.host.requestUpdate())})}hostDisconnected(){queueMicrotask(()=>{this.host.isConnected||(this.scope?.stop(),this.scope=null,this.presentations=null)})}hostUpdate(){let e=JSON.stringify([this.query(),this.elements()]);e!==this.lastKey&&(this.lastKey=e,this.version.value++)}get(e,t){let n=this.presentations?.get(e,t);return n&&f(n)}seed(e,t,n){this.presentations?.seed(e,t,n)}async load(e){await this.presentations?.load(e)}};function U(e,t,n={}){return h(e.cpEditUrl??C[`/{cpTrigger?}/{actionTrigger?}/elements/edit`].url(void 0,{query:{elementType:t,elementId:e.id,siteId:e.siteId??null}}),n)}function W(e,t){return{type:t,id:e.id,siteId:e.siteId===null?null:Number(e.siteId),draftId:e.draftId??null,revisionId:e.revisionId??null}}function G(e){return e.filter(e=>e.length>0).flatMap((e,t)=>t===0?e:[{type:`hr`},...e])}function K(t,n){if(t.actions?.length)return n.toActionItems(t.actions);let r=[];return t.url&&r.push({icon:`arrow-up-right-from-square`,label:e(`View in a new tab`),onClick:()=>window.open(t.url,`_blank`,`noopener`)}),t.canCopy&&r.push({icon:`custom-icons/clone-dashed`,label:e(`Copy {type}`,{type:n.elementDisplayName}),onClick:()=>b([W(t,n.elementType)])}),r}function q(t,n,r){let i=K(t,n),a=[];r.edit&&t.canEdit===!0&&a.push({icon:`edit`,label:r.edit.label,onClick:r.edit.open});let o=[];return n.editable&&(n.elementType&&a.push({icon:`arrow-right-arrow-left`,label:e(`Replace`),onClick:r.replace}),a.push(...r.fieldActions??[]),o.push({icon:`remove`,label:r.removeLabel??e(`Remove`),variant:`danger`,onClick:r.remove})),G([i,a,o])}function J(t,n,r){if(!t.length)return[];let i=[],a=t.filter(e=>e.canCopy);return a.length&&i.push({icon:`custom-icons/clone-dashed`,label:e(`Copy selected`),onClick:()=>b(a.map(e=>W(e,n.elementType)))}),n.editable&&i.push({icon:`remove`,label:e(`Remove selected`),variant:`danger`,onClick:r}),i}var Y={urlSuffix:``,target:``,title:``,class:``,id:``,rel:``,ariaLabel:``,download:!1,filename:``},ie=[`type`,`value`,`label`,...Object.keys(Y)],ae=0,oe=320;function X(e){return JSON.stringify(e)}var se=new Set([`previewFile`,`editImage`]);function Z(e){return{id:e.id,siteId:Number(e.siteId)||null}}function Q(e){return Object.keys(e).every(e=>[`id`,`label`,`siteId`].includes(e))}var $=class extends i{constructor(...t){super(...t),this.advancedFields=[],this.showLabelField=!1,this.types=[],this.modelValue=null,this.name=``,this.disabled=!1,this.live=!1,this.compact=!1,this.contextLabel=``,this.previewing=!1,this.defaultLabel=``,this.label=``,this.selectedElement=null,this.elementRemoved=!1,this.requestedChip=null,this.givenChips=new WeakSet,this.sentChips=new Set,this.presentations=new H(this,()=>({elementType:this.selectedType?.elementType??``,viewMode:`list`,thumbSize:`sm`}),()=>{let e=this.linkedElement();return e?[Z(e)]:[]}),this.elementActionItems=x(),this.dispatchAction=S(),this.toActionItems=e=>this.elementActionItems(e).map((t,n)=>{let r=e[n];if(!r||r.type===`hr`||!se.has(r.behavior.type))return t;let{behavior:i,destructive:a}=r;return{...t,onClick:e=>void this.runDialogAction(()=>i.type===`editImage`?this.editImage(i):this.dispatchAction(i,a,e))}}),this.linkAttributes={...Y},this.typeId=``,this.value=``,this.valueError=``,this.advancedPanelId=`craft-link-field-advanced-${++ae}`,this.valueErrorId=`${this.advancedPanelId}-value-errors`,this.emittedValue=null,this.popoverContainer=null,this.draft=null,this.narrow=!1,this.popoverContent=`editor`,this.advancedOpen=!1,this.width=0,this.resizeObserver=new ResizeObserver(([e])=>{this.width=e?.contentRect.width??this.width,requestAnimationFrame(()=>this.syncWidth())}),this.suspended=!1,this.resuming=!1,this.restoreFocusTo=null,this.handleFocusOut=()=>{setTimeout(()=>this.syncWidth())},this.chipMenuProvider=()=>{let e=this.selectedType,t=this.chip;return e&&t?this.chipActions(e,t):[]},this.linkMenuProvider=()=>this.disabled?[]:[...this.modelType()?[this.editLinkAction()]:[],{icon:`remove`,label:e(`Remove link`),variant:`danger`,onClick:()=>void this.removeLink()}],this.openEditor=()=>{this.openPopover(`editor`)},this.toggleAdvanced=()=>{let e=this.editorPopover();if(e?.open&&this.popoverContent===`advanced`){e.hide();return}this.openPopover(`advanced`)},this.handlePopoverShow=e=>{e.target===this.editorPopover()&&!this.resuming&&(this.draft={...this.modelValue})},this.handlePopoverAfterShow=async e=>{if(e.target===this.editorPopover()){if(this.advancedOpen=this.popoverContent===`advanced`,this.resuming=!1,await this.updateComplete,this.restoreFocusTo?.isConnected){this.restoreFocusTo.focus(),this.restoreFocusTo=null;return}(this.popoverContent===`advanced`?this.popoverContainer:this.popoverEditor())?.querySelector(`select, input, craft-input, craft-button`)?.focus()}},this.handlePopoverAfterHide=async e=>{if(e.target!==this.editorPopover()||(this.advancedOpen=!1,this.suspended))return;await this.updateComplete;let t=document.activeElement;(!t||t===document.body||this.popoverContainer?.contains(t))&&(this.popoverContent===`advanced`?this.querySelector(`.craft-link-field__advanced-button`):this.actionMenuInvoker()??this.addLinkButton())?.focus(),this.syncWidth()},this.handleEditorApply=e=>{let{detail:t}=e;e.stopPropagation(),this.emittedValue=null,this.modelValue=t,this.dispatchEvent(new CustomEvent(`link-change`,{bubbles:!0,detail:{kind:`discrete`,value:t}})),this.editorPopover()?.hide()},this.suspendPopover=e=>{let{detail:t}=e;this.restoreFocusTo=t.restoreFocusTo??null,this.suspended=!0,t.waitUntil(this.editorPopover()?.hide()??Promise.resolve())},this.resumePopover=()=>{this.suspended=!1,this.resuming=!0,this.editorPopover()?.show()}}connectedCallback(){super.connectedCallback(),this.typeId||=this.types[0]?.id??``,this.live&&this.hasUpdated&&this.requestUpdate(),this.resizeObserver.observe(this),this.addEventListener(`focusout`,this.handleFocusOut)}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver.disconnect(),this.removeEventListener(`focusout`,this.handleFocusOut),this.popoverContainer?.remove(),this.popoverContainer=null}syncWidth(){let e=this.width>0&&this.width<oe;e===this.narrow||this.isBeingEdited()||(this.narrow=e)}isBeingEdited(){let e=document.activeElement;return!!(this.editorPopover()?.open||e&&e!==this&&this.contains(e))}get showsChip(){return this.live&&(this.narrow||this.unavailable)}get unavailable(){return!!this.modelValue?.value&&!this.modelType()}updated(e){super.updated(e),this.live&&(this.popoverContainer||(this.popoverContainer=document.createElement(`div`),(this.closest(`body > *`)??document.body).append(this.popoverContainer)),n(this.renderPopover(),this.popoverContainer,{host:this}))}willUpdate(e){let t=e.has(`modelValue`),n=t&&this.isEcho(this.modelValue),r=t?this.modelValue?.element:null,i=!!(r&&!this.givenChips.has(r)&&!this.sentChips.has(X(r)));if(t&&!n){let e=this.modelValue??{};this.elementRemoved=!1,this.selectedElement=e.element??null,this.defaultLabel=e.defaultLabel??``,this.label=e.label??``,this.linkAttributes={urlSuffix:e.urlSuffix??``,target:e.target??``,title:e.title??``,class:e.class??``,id:e.id??``,rel:e.rel??``,ariaLabel:e.ariaLabel??``,download:!!e.download,filename:e.filename??``},this.typeId=e.type??``,this.value=e.value??``}(!this.typeId||!this.types.some(e=>e.id===this.typeId))&&(this.typeId=this.types[0]?.id??``),r&&(i&&!Q(r)&&this.presentations.seed([r],null,{replace:this.hasUpdated}),i&&this.sentChips.clear(),this.givenChips.add(r)),this.loadPlaceholderElement()}linkedElement(){let e=this.selectedType;return this.value&&e?.kind===`element`&&e.elementType?this.selectedElement:null}get chip(){let e=this.linkedElement();return e?this.presentations.get(e.id,e.siteId)??e:null}loadPlaceholderElement(){let e=this.chip;if(!e||!Q(e)){this.requestedChip=null;return}e!==this.requestedChip&&(this.requestedChip=e,this.presentations.load([Z(e)]).catch(()=>{}))}isEcho(e){let t=this.emittedValue;return!!(t&&e&&Object.keys(t).every(n=>n===`href`||n===`element`||e[n]===t[n]))}get selectedType(){return this.types.find(e=>e.id===this.typeId)}hasAdvancedField(e){return this.advancedFields.includes(e)}get showAdvancedFields(){return this.showLabelField||this.advancedFields.length>0}handleTypeChange(e){e.target instanceof HTMLSelectElement&&(this.typeId=e.target.value,this.value=``,this.elementRemoved=!1,this.defaultLabel=``,this.selectedElement=null,this.valueError=``,this.change(`discrete`))}handleValueChange(e){let t=e.currentTarget;this.value=t.value,this.valueError=``,this.defaultLabel=this.defaultLabelFor(this.normalizeTextValue(this.value)),this.change(`typing`)}handleLabelChange(e){this.label=e.currentTarget.value,this.change(`typing`)}handleAttributeInput(e){return t=>{this.linkAttributes={...this.linkAttributes,[e]:t.currentTarget.value},this.change(`typing`)}}handleSwitch(e){return t=>{let{checked:n}=t.currentTarget;this.linkAttributes={...this.linkAttributes,...e(n)},this.change(`discrete`)}}async chooseElement(t){let n=this.selectedType;if(!n?.elementType||!n.refHandle)return;let r={...n.elementSelectConfig};delete r.elementType,delete r.limit,delete r.single,await this.dispatchElementSelectStartEvent(t);let i=null,a=await re(n.elementType,{...r,hideOnSelect:!0,modalTitle:e(`Choose {type}`,{type:n.label}),multiSelect:!1,triggerElement:()=>this.actionMenuInvoker()??t,onHandoff:e=>{i=e},onSelect:e=>{let[t]=e;t?.id&&(this.value=`{${n.refHandle}:${t.id}@${t.siteId}:url}`,this.elementRemoved=!1,this.defaultLabel=String(t.label||``),this.selectedElement={id:t.id,label:this.defaultLabel,siteId:t.siteId},this.valueError=``,this.change(`discrete`))}});a.on(`close`,()=>{let e=()=>this.dispatchElementSelectEvent(`element-select-end`);i?i.then(e):e(),a.destroy()})}async removeElement(){if(this.showsChip)return this.removeLink();this.value=``,this.defaultLabel=``,this.selectedElement=null,this.elementRemoved=!!this.modelValue?.value,this.change(`discrete`),await this.updateComplete,this.querySelector(`.craft-link-field__element > craft-button`)?.focus()}async editElement(e,t){if(this.previewing)return;let n=this.actionMenuInvoker();await this.dispatchElementSelectStartEvent(n),await U(t,e.elementType,{opener:n,onSaved:({data:n})=>this.replaceAsset(e,t,n?.replacedAssetId,n?.newAssetId),onClosed:()=>this.dispatchElementSelectEvent(`element-select-end`)})||this.dispatchElementSelectEvent(`element-select-end`)}replaceAsset(e,t,n,r){if(this.disabled||this.typeId!==e.id||this.selectedElement?.id!==t.id)return;let i=Number(n),a=Number(r),o=this.value.replace(/^\{(\w+):\d+/,`{$1:${a}`);i===t.id&&Number.isInteger(a)&&a>0&&o!==this.value&&(this.value=o,this.selectedElement={id:a,label:this.defaultLabel,siteId:t.siteId},this.change(`discrete`))}editImage(e){let t=this.selectedType,n=this.chip;return ee(e.settings,r=>{t&&n&&r.newAssetId&&this.replaceAsset(t,n,e.assetId,r.newAssetId)}).then(({closed:e})=>e)}async runDialogAction(e){await this.dispatchElementSelectStartEvent(this.actionMenuInvoker());try{await e()}catch(e){console.error(e)}this.isConnected&&this.dispatchElementSelectEvent(`element-select-end`)}handleChipDoubleClick(e,t){let n=this.chip;n?.canEdit!==!0||v(t,t.currentTarget)||this.editElement(e,n)}async removeLink(){this.value=``,this.label=``,this.defaultLabel=``,this.selectedElement=null,this.linkAttributes={...Y};let e={...Y,type:this.modelValue?.type??``,value:``,label:``,defaultLabel:``,element:null,href:``};this.emittedValue=e,this.modelValue=e,this.dispatchEvent(new CustomEvent(`link-change`,{bubbles:!0,detail:{kind:`discrete`,value:e}})),await this.updateComplete,this.addLinkButton()?.focus()}addLinkButton(){return this.querySelector(`.craft-link-field__add`)}actionMenuInvoker(){return this.querySelector(`.craft-link-field__chip craft-action-menu > [slot="invoker"]`)}chipActions(t,n){return q(n,{elementType:t.elementType??``,elementDisplayName:t.label,editable:!this.disabled,toActionItems:this.toActionItems},{edit:this.previewing?void 0:{label:e(`Edit {type}`,{type:t.label}),open:()=>void this.editElement(t,n)},replace:()=>void this.chooseElement(this.actionMenuInvoker()),remove:()=>void this.removeElement(),fieldActions:this.showsChip?[this.editLinkAction()]:[],removeLabel:this.showsChip?e(`Remove link`):void 0})}editLinkAction(){return{icon:`link`,label:e(`Edit link`),onClick:this.openEditor}}async dispatchElementSelectStartEvent(e){let t=[];this.dispatchEvent(new CustomEvent(`element-select-start`,{bubbles:!0,detail:{restoreFocusTo:e??void 0,waitUntil:e=>t.push(e)}})),await Promise.all(t)}dispatchElementSelectEvent(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0}))}normalizeTextValue(e){let t=this.selectedType;if(e=e.trim(),!e||t?.kind!==`text`||this.validateTextValue(e))return e;let n=`${t.prefixes?.[0]??``}${e}`;return this.validateTextValue(n)?n:e}normalizeUrlSuffix(e){return e=e.trim(),!e||e.startsWith(`#`)||e.startsWith(`?`)?e:`?${e}`}renderTextDestination(e,t){return e===`url`||e===`email`?t.replaceAll(` `,`+`):e===`sms`?this.renderSmsDestination(t):e===`tel`?t.replaceAll(` `,`-`):t}renderSmsDestination(e){let[,t=``,n=``]=e.match(/^([^?&]*)(?:[?&]+(.*))?$/)??[];return(n?`${t}&${n.replaceAll(` `,`%20`)}`:t).replaceAll(` `,`-`)}validateTextValue(e){let t=this.selectedType?.pattern;if(!t)return!0;try{return new RegExp(t,`i`).test(e)}catch{return!0}}defaultLabelFor(e){let t=this.selectedType;if(!e||t?.kind!==`text`)return this.chip?.label||this.defaultLabel;let n=e;for(let e of t.prefixes??[])n.toLowerCase().startsWith(e.toLowerCase())&&(n=n.slice(e.length));return/^[^/]+\/$/.test(n)?n.slice(0,-1):n}currentValue(){let e=this.selectedType;if(!e)return null;let t=e.kind===`text`?this.normalizeTextValue(this.value):this.value,n=this.normalizeUrlSuffix(this.linkAttributes.urlSuffix),r=e.kind===`text`?this.renderTextDestination(e.id,t):t,i=e.kind===`element`?this.chip:null;return i&&this.sentChips.add(X(i)),{...this.linkAttributes,defaultLabel:this.defaultLabelFor(t),element:i,href:t?`${r}${n}`:``,label:this.label.trim(),title:this.linkAttributes.title.trim(),type:e.id,urlSuffix:n,value:t}}change(e){if(!this.live)return;let t=this.currentValue();t&&(this.emittedValue=t,this.modelValue=t,this.dispatchEvent(new CustomEvent(`link-change`,{bubbles:!0,detail:{kind:e,value:t}})))}apply(){let t=this.selectedType,n=this.currentValue();if(!(!t||!n)){if(!n.value&&!this.elementRemoved){this.valueError=e(`{attribute} cannot be blank.`,{attribute:t.label});return}if(t.kind===`text`&&!this.validateTextValue(n.value)){this.valueError=e(`{attribute} is invalid.`,{attribute:t.label});return}this.valueError=``,this.modelValue=n,this.dispatchEvent(new CustomEvent(`apply`,{bubbles:!0,detail:n}))}}renderLabel(e){return o`<span slot="label" class=${this.compact?`sr-only`:t}
      >${e}</span
    >`}renderTypeSelect(){return this.types.length<2?t:o`
      <craft-field>
        ${this.renderLabel(e(`Link Type`))}
        <craft-select
          slot="input"
          .value=${this.typeId}
          .disabled=${this.disabled}
        >
          <select
            slot="input"
            .value=${this.typeId}
            @change=${this.handleTypeChange}
          >
            ${this.types.map(e=>o`<option value=${e.id}>${e.label}</option>`)}
          </select>
        </craft-select>
      </craft-field>
    `}renderSelectedElement(n,r,i=`small`){let a=r.label||this.defaultLabel,s=r.status,l=this.chipActions(n,r).length>0;return o`
      <craft-chip
        size=${i}
        class="craft-link-field__chip"
        data-color=${r.color??t}
        ?show-status=${!!s}
        ?show-thumb=${!!r.thumbHtml}
        @dblclick=${e=>this.handleChipDoubleClick(n,e)}
      >
        ${r.thumbHtml?o`<div slot="thumbnail" class="flex">
              ${c(r.thumbHtml)}
            </div>`:t}
        ${s?o`<div slot="status">
              ${s.draft?o`<craft-icon
                    name="scribble"
                    label=${`${e(`Status:`)} ${s.label}`}
                  ></craft-icon>`:o`<craft-indicator
                    fill=${s.fill}
                    shape=${s.shape??t}
                    label=${`${e(`Status:`)} ${s.label}`}
                  ></craft-indicator>`}
            </div>`:t}
        <craft-truncate>${a}</craft-truncate>
        ${l?o`<div slot="suffix" class="flex items-center">
              <craft-action-menu
                label=${this.buttonName(e(`Actions`))}
                .actions=${this.chipMenuProvider}
              ></craft-action-menu>
            </div>`:t}
      </craft-chip>
    `}renderTypeInput(){let n=this.selectedType;if(!n)return t;if(n.kind===`element`)return o`
        <craft-field>
          ${this.renderLabel(n.label)}
          <div slot="input" class="craft-link-field__element">
            ${this.chip?this.renderSelectedElement(n,this.chip):o`<craft-button
                  type="button"
                  variant="dashed"
                  icon="plus"
                  ?disabled=${this.disabled}
                  aria-describedby=${this.valueError?this.valueErrorId:t}
                  aria-invalid=${this.valueError?`true`:t}
                  @click=${e=>void this.chooseElement(e.currentTarget)}
                >
                  ${e(`Choose`)}
                </craft-button>`}
          </div>
          ${this.renderValueError(`feedback`)}
        </craft-field>
      `;let r=n.inputAttributes?.type??`text`,i=n.inputAttributes?.inputmode??void 0;return o`
      <craft-field>
        ${this.renderLabel(n.label)}
        <craft-input
          slot="input"
          data-link-value
          type=${r}
          inputmode=${i??t}
          ?invalid=${!!this.valueError}
          .value=${this.value}
          .disabled=${this.disabled}
          @input=${this.handleValueChange}
        ></craft-input>
        ${this.renderValueError(`feedback`)}
      </craft-field>
    `}renderValueError(n){return this.valueError?o`
      <ul id=${this.valueErrorId} class="errors" slot=${n??t}>
        <li>
          <span class="sr-only">${e(`Error:`)}</span>
          ${this.valueError}
        </li>
      </ul>
    `:t}renderTextAttribute(e,n,r={}){return o`
      <craft-input
        label=${n}
        help-text=${r.helpText??t}
        placeholder=${r.placeholder??t}
        type="text"
        ?monospace=${r.code}
        .value=${this.linkAttributes[e]??``}
        .disabled=${this.disabled}
        @input=${this.handleAttributeInput(e)}
      ></craft-input>
    `}renderAdvancedField(n){let r=e(`Separate multiple values with spaces.`);switch(n){case`urlSuffix`:return this.renderTextAttribute(`urlSuffix`,e(`URL Suffix`),{helpText:e(`Query params (e.g. {ex1}) or a URI fragment (e.g. {ex2}) that should be appended to the URL.`,{ex1:`?p1=foo&p2=bar`,ex2:`#anchor`})});case`target`:return o`
          <craft-switch
            label=${e(`Open in a new tab`)}
            .checked=${this.linkAttributes.target===`_blank`}
            .disabled=${this.disabled}
            @change=${this.handleSwitch(e=>({target:e?`_blank`:``}))}
          ></craft-switch>
        `;case`title`:return this.renderTextAttribute(`title`,e(`Title Text`));case`class`:return this.renderTextAttribute(`class`,e(`Class Name`),{helpText:r,code:!0});case`id`:return this.renderTextAttribute(`id`,e(`ID`),{code:!0});case`rel`:return this.renderTextAttribute(`rel`,e(`Relation ({ex})`,{ex:`rel`}),{helpText:r,code:!0});case`ariaLabel`:return this.renderTextAttribute(`ariaLabel`,e(`ARIA Label`));case`download`:return o`
          <craft-switch
            label=${e(`Download`)}
            .checked=${this.linkAttributes.download}
            .disabled=${this.disabled}
            @change=${this.handleSwitch(e=>({download:e}))}
          ></craft-switch>
          ${this.linkAttributes.download?this.renderTextAttribute(`filename`,e(`Filename`)):t}
        `}}renderAdvancedFields(){return this.showAdvancedFields?o`
      <craft-disclosure id=${this.advancedPanelId} size="small">
        <craft-button
          slot="invoker"
          type="button"
          variant="plain"
          size="small"
          flush
          icon="chevron-right"
          icon-position="suffix"
        >
          ${e(`Advanced`)}
        </craft-button>
        ${this.renderAdvancedFieldGroup(`content`)}
      </craft-disclosure>
    `:t}renderAdvancedFieldGroup(n){let r=[`urlSuffix`,`target`,`title`,`class`,`id`,`rel`,`ariaLabel`,`download`].filter(e=>this.hasAdvancedField(e));return o`
      <craft-field-group slot=${n??t}>
        ${this.showLabelField?o`
              <craft-input
                label=${e(`Label`)}
                type="text"
                placeholder=${this.chip?.label||this.defaultLabel||t}
                .value=${this.label}
                .disabled=${this.disabled}
                @input=${this.handleLabelChange}
              ></craft-input>
            `:t}
        ${r.map(e=>this.renderAdvancedField(e))}
      </craft-field-group>
    `}renderHiddenInputs(){return this.name?ie.map(e=>{let t=this.modelValue?.[e];return o`
        <input
          type="hidden"
          name=${`${this.name}[${e}]`}
          .value=${typeof t==`boolean`?t?`1`:``:t??``}
          ?disabled=${this.disabled}
        />
      `}):t}modelType(){return this.types.find(e=>e.id===this.modelValue?.type)}buttonName(t){return this.contextLabel?e(`{action}, {cell}`,{action:t,cell:this.contextLabel}):t}async openPopover(e){this.popoverContent=e,await this.updateComplete,await this.editorPopover()?.show()}popoverAnchor(){return this.querySelector(this.popoverContent===`advanced`?`.craft-link-field__advanced-button`:`.craft-link-field--compact`)??void 0}editorPopover(){return this.popoverContainer?.querySelector(`:scope > craft-popover`)??null}popoverEditor(){return this.popoverContainer?.querySelector(`craft-link-field`)??null}renderCompact(){let n=this.modelValue,r=this.modelType();if(!n?.value)return o`
        <div class="craft-link-field--compact">
          <craft-button
            class="craft-link-field__add"
            type="button"
            size="small"
            variant="dashed"
            icon="plus"
            ?disabled=${this.disabled}
            aria-label=${this.contextLabel?this.buttonName(e(`Add link`)):t}
            @click=${this.openEditor}
          >
            ${e(`Add link`)}
          </craft-button>
        </div>
      `;let i=r?.kind===`element`?this.chip:null,a=n.label||n.defaultLabel||n.value;return o`
      <div class="craft-link-field--compact">
        ${r&&i?this.renderSelectedElement(r,i,`xsmall`):o`
              <craft-chip size="xsmall" class="craft-link-field__chip">
                <craft-truncate>${a}</craft-truncate>
                ${this.disabled?t:o`<div slot="suffix" class="flex items-center">
                      <craft-action-menu
                        label=${this.buttonName(e(`Actions`))}
                        .actions=${this.linkMenuProvider}
                      ></craft-action-menu>
                    </div>`}
              </craft-chip>
            `}
        ${r?t:o`<p class="craft-link-field__note">
              ${e(`This link type is no longer available.`)}
            </p>`}
      </div>
    `}renderPopover(){return this.popoverContent===`advanced`&&!this.showsChip?o`
        <craft-popover
          class="craft-link-popover"
          .anchor=${this.popoverAnchor()}
          manual
          without-invoker-aria
          placement="bottom-end"
          @craft-after-show=${this.handlePopoverAfterShow}
          @craft-after-hide=${this.handlePopoverAfterHide}
        >
          <div slot="content-body">${this.renderAdvancedFieldGroup()}</div>
        </craft-popover>
      `:o`
      <craft-popover
        class="craft-link-popover"
        .anchor=${this.popoverAnchor()}
        manual
        without-invoker-aria
        placement="bottom-start"
        @craft-show=${this.handlePopoverShow}
        @craft-after-show=${this.handlePopoverAfterShow}
        @craft-after-hide=${this.handlePopoverAfterHide}
      >
        <div slot="content-body">
          <craft-link-field
            .types=${this.types}
            .modelValue=${this.draft}
            .showLabelField=${this.showLabelField}
            .advancedFields=${this.advancedFields}
            .disabled=${this.disabled}
            .previewing=${this.previewing}
            @apply=${this.handleEditorApply}
            @element-select-start=${this.suspendPopover}
            @element-select-end=${this.resumePopover}
          ></craft-link-field>
        </div>
        <div slot="content-footer">
          <craft-button
            type="button"
            variant="plain"
            size="small"
            @click=${()=>void this.editorPopover()?.hide()}
          >
            ${e(`Cancel`)}
          </craft-button>
          <craft-button
            type="button"
            variant="primary"
            size="small"
            @click=${()=>this.popoverEditor()?.apply()}
          >
            ${e(`Apply`)}
          </craft-button>
        </div>
      </craft-popover>
    `}renderAdvancedButton(){return this.showAdvancedFields?o`
      <div class="craft-link-field__advanced">
        <craft-button
          class="craft-link-field__advanced-button"
          type="button"
          variant="plain"
          size="small"
          icon="gear"
          aria-label=${this.buttonName(e(`Advanced`))}
          aria-expanded=${this.advancedOpen?`true`:`false`}
          @click=${this.toggleAdvanced}
        ></craft-button>
      </div>
    `:t}render(){if(this.showsChip)return o`${this.renderCompact()}${this.renderHiddenInputs()}`;let e=o`
      <div class="craft-link-field">
        <div class="craft-link-field__destination">
          ${this.renderTypeSelect()} ${this.renderTypeInput()}
          ${this.compact?this.renderAdvancedButton():t}
        </div>
        ${this.compact?t:this.renderAdvancedFields()}
      </div>
    `;return o`
      ${this.live&&!this.compact&&this.showAdvancedFields?o`<craft-pane
            class="craft-link-field__pane"
            appearance="outline"
            padding="lg"
            >${e}</craft-pane
          >`:e}
      ${this.renderHiddenInputs()}
    `}createRenderRoot(){return this}};y([r({attribute:`advanced-fields`,type:Array})],$.prototype,`advancedFields`,void 0),y([r({attribute:`show-label-field`,type:Boolean})],$.prototype,`showLabelField`,void 0),y([r({type:Array})],$.prototype,`types`,void 0),y([r({attribute:`model-value`,type:Object})],$.prototype,`modelValue`,void 0),y([r()],$.prototype,`name`,void 0),y([r({reflect:!0,type:Boolean})],$.prototype,`disabled`,void 0),y([r({reflect:!0,type:Boolean})],$.prototype,`live`,void 0),y([r({reflect:!0,type:Boolean})],$.prototype,`compact`,void 0),y([r({attribute:`context-label`})],$.prototype,`contextLabel`,void 0),y([r({type:Boolean})],$.prototype,`previewing`,void 0),y([a()],$.prototype,`defaultLabel`,void 0),y([a()],$.prototype,`label`,void 0),y([a()],$.prototype,`selectedElement`,void 0),y([a()],$.prototype,`linkAttributes`,void 0),y([a()],$.prototype,`typeId`,void 0),y([a()],$.prototype,`value`,void 0),y([a()],$.prototype,`valueError`,void 0),y([a()],$.prototype,`draft`,void 0),y([a()],$.prototype,`narrow`,void 0),y([a()],$.prototype,`popoverContent`,void 0),y([a()],$.prototype,`advancedOpen`,void 0),$=y([s(`craft-link-field`)],$);export{V as i,J as n,U as r,q as t};