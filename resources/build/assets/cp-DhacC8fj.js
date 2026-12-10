import{a as e,t}from"./rolldown-runtime-BWaJ3C7D.js";import{$ as n,A as r,B as i,C as a,D as o,E as s,G as c,J as l,K as u,L as d,M as f,N as p,P as m,Q as h,S as g,T as _,W as v,X as y,Y as b,Z as x,_ as S,a as C,b as w,c as T,d as E,et as ee,f as te,g as ne,h as re,i as ie,j as ae,l as oe,m as se,n as ce,o as le,p as ue,q as de,r as fe,s as pe,t as me,tt as he,u as ge,v as _e,w as ve,x as ye,y as be,z as xe}from"./field-BKwIp0NU-9ZGHk89K.js";import{t as D}from"./decorate-B3KLIx2E-B3KLIx2E.js";import{a as Se,c as O,d as k,f as Ce,i as A,l as we,n as j,o as Te,r as M,t as N}from"./decorators-DxurTT8g.js";import{t as Ee}from"./query-Df4-SAIv.js";import{a as De,n as Oe,t as ke}from"./external-links.ts-DqyaX0o_.js";import{n as P}from"./translate.ts-DZIDTobM.js";import{n as Ae,t as je}from"./focus-trap.ts-CME9Dkm7.js";import{a as F,i as I,n as L,o as R,r as z}from"./Config.ts-CMTyoefP.js";import"./button-group-LaQXM1Bh-DsZqjnYN.js";import{t as Me}from"./thumbnail-loader.ts-BVb2vpnE.js";import"./progress.ts-rXxyRqTg.js";import{r as Ne}from"./actionClient-DlCWcHgA-D2DBT7F1.js";import"./apiClient.ts-B0yjmRBq.js";import"./http.ts-CpqZTZpA.js";var Pe=k`
  :host {
    --c-avatar-color-start: red;
    --c-avatar-color-end: blue;

    --size: calc(30rem / 16);
    display: contents;
  }

  .avatar {
    display: inline-flex;
    width: var(--size);
    aspect-ratio: 1;
    color: var(--c-avatar-color-text, var(--c-text-default));
    background-color: var(--c-surface-raised);
    border-radius: var(--c-radius-full);
  }

  .avatar__text {
    line-height: 1;
    font-weight: 500;
    font-family: var(--c-font-body, sans-serif);
    text-anchor: middle;
    fill: currentColor;
    user-select: none;
    pointer-events: none;
  }
`,Fe=class extends M{constructor(...e){super(...e),this.label=null,this._gradientId=null}connectedCallback(){super.connectedCallback(),this._gradientId=`avatar-gradient-${Math.random().toString(36).slice(2,8)}`}text(){return this.label?this.label.split(` `).map(e=>e.charAt(0).toUpperCase()).join(``):`?`}render(){return O`
      <span class="avatar">
        <svg
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
          role="${this.label?`img`:A}"
          aria-hidden="${this.label?A:`true`}"
        >
          ${this.label?O`<title>${this.label}</title>`:A}
          <defs>
            <linearGradient
              id="${this._gradientId}"
              x1="0"
              y1="1"
              x2="1"
              y2="0"
            >
              <stop
                offset="0%"
                style="stop-color:var(--c-avatar-color-start)"
              ></stop>
              <stop
                offset="100%"
                style="stop-color:var(--c-avatar-color-end)"
              ></stop>
            </linearGradient>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="50"
            fill="url(#${this._gradientId})"
            opacity="0.25"
          ></circle>
          <text class="avatar__text" x="50" y="64" font-size="44">
            ${this.text()}
          </text>
        </svg>
      </span>
    `}};Fe.styles=[Pe],D([j()],Fe.prototype,`label`,void 0),D([N()],Fe.prototype,`_gradientId`,void 0),customElements.get(`craft-avatar`)||customElements.define(`craft-avatar`,Fe);var Ie=[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`white`,`gray`,`black`,`slate`],Le=[`white`,`gray`,`slate`,`black`],Re={neutral:`slate`,accent:`blue`,info:`blue`,success:`emerald`,warning:`yellow`,danger:`red`},ze=Le.map(e=>`[data-color='${e}']`).join(`, `);function Be(e=``){return Ce(`:host([data-color]:not(${ze})${e})`)}var Ve={Pending:`sky`,Off:`red`,Suspended:`red`,Expired:`red`,Disabled:`gray`,Inactive:`gray`,On:`teal`},He=e=>e.charAt(0).toUpperCase()+e.slice(1),Ue={...Object.fromEntries(Ie.map(e=>[He(e),e])),...Object.fromEntries(Object.entries(Re).map(([e,t])=>[He(e),t])),...Ve},We=[...Ie],Ge=`var(--c-color-border-normal)`;function Ke(e){return e===Ue.White||e===Ue.Black?`var(--c-color-${e}-fill-loud)`:e===`accent`||We.includes(e)||m.includes(e)?`var(--c-color-${e}-border-normal)`:e}Object.values({Enabled:`enabled`,Disabled:`disabled`,Live:`live`,Pending:`pending`,Expired:`expired`,Active:`active`,Suspended:`suspended`,Inactive:`inactive`});var qe={Live:`live`,Enabled:`enabled`,Pending:`pending`,Expired:`expired`,Disabled:`disabled`},Je=Object.values(qe);function Ye(e){switch(e){case`warning`:return p.Warning;case`live`:return qe.Live;case`on`:case`active`:case`enabled`:return qe.Enabled;case`pending`:return qe.Pending;case`off`:case`suspended`:case`expired`:return qe.Expired;case`disabled`:case`inactive`:return qe.Disabled;default:return null}}function Xe(e){switch(e){case qe.Live:case qe.Enabled:return p.Success;case qe.Pending:return p.Info;case qe.Expired:return p.Danger;case qe.Disabled:return p.Neutral;default:return null}}function Ze(e){switch(e){case p.Success:return qe.Enabled;case p.Info:return qe.Pending;case p.Danger:return qe.Expired;default:return null}}function Qe(e){switch(e){case``:case`all`:return`diamond`;case`pending`:return`triangle`;case`off`:case`suspended`:case`expired`:return`square`;default:return`circle`}}var $e=class extends M{constructor(...e){super(...e),this.size=`md`,this.fill=Ge,this.label=null,this.shape=`circle`}get effectiveAppearance(){return this.appearance?this.appearance:this.fill===Ue.White||this.fill===Ue.Black?ue.OutlineFill:ue.Solid}getColors(){let e=Ze(this.fill)??this.fill;return Je.includes(e)?{fill:`var(--c-status-${e}-fill)`,border:`var(--c-status-${e}-border)`}:this.fill===p.Warning?{fill:`var(--c-color-warning-fill-loud)`,border:`var(--c-color-warning-border-loud)`}:{fill:Ke(this.fill),border:null}}getFill(){return this.getColors().fill}getLabel(){return this.label}getSize(){switch(this.size){case`md`:return`0.6em`;case`lg`:return`1em`;default:return this.size}}render(){let{border:e}=this.getColors(),t=this.getFill(),n=this.getLabel(),r=[`--fill: ${t}`,`--size: ${this.getSize()}`];return e&&r.push(`--_status-border: ${e}`),O`<span
      style="${r.join(`; `)}"
      aria-label="${n??A}"
      role="${n?`img`:A}"
      class="${i({indicator:!0,[`indicator--${this.effectiveAppearance}`]:!0,[`indicator--${this.shape}`]:!0,"indicator--status":e!==null,"indicator--white":this.fill===Ue.White,"indicator--black":this.fill===Ue.Black})}"
    ></span>`}};$e.styles=[n,k`
      :host {
        display: contents;
      }

      .indicator {
        --_fill: var(--fill, var(--c-color-border-normal));
        --_size: var(--size, 0.5em);
        --_ring: var(--_fill);
        position: relative;
        display: inline-flex;
        aspect-ratio: 1;
        width: var(--_size);
        border-radius: var(--c-radius-full);
        background: var(--_fill);
        /* Longhands, so a fill that isn't a color (a gradient, say) only
           drops the border's color rather than the whole border, and the dot
           keeps its size. */
        border-width: 1px;
        border-style: solid;
        border-color: var(--_ring);
      }

      /*
       * Appearances, each as the color of the dot's ring. Classes rather than
       * :host([appearance]) selectors, because the default depends on the fill
       * (see effectiveAppearance), and an unset appearance isn't reflected to
       * the attribute.
       */
      .indicator--outline-fill {
        --_ring: rgba(0, 0, 0, 0.5);
      }

      .indicator--outline-fill.indicator--white {
        --_ring: var(--c-indicator-white-ring);
      }

      /* A dark outline would vanish against a black dot. */
      .indicator--outline-fill.indicator--black {
        --_ring: var(--color-white);
      }

      .indicator--solid {
        --_ring: var(--c-indicator-ring, transparent);
      }

      /* A status fill draws its border, and takes the ring a selected card's
         header sets through --c-status-ring. */
      .indicator--solid.indicator--status {
        --_ring: var(
          --c-indicator-ring,
          var(--c-status-ring, var(--_status-border))
        );
      }

      .indicator--outline {
        --_ring: var(--_fill);
        background: transparent;
      }

      /* A pale status fill would make a faint ring, so it takes its border. */
      .indicator--outline.indicator--status {
        --_ring: var(--_status-border);
      }

      /* A clip cuts the border off a triangle's sloped sides and a diamond's
         every edge, so a layer above the shape paints the ring as a band
         along them. The band only exists with the use-shapes preference on. */
      .indicator--triangle::before,
      .indicator--diamond::before {
        content: '';
        position: absolute;
        inset: -1px;
        background-color: var(--_ring);
      }

      .indicator--triangle::before {
        clip-path: var(--c-status-triangle-ring-clip, inset(50%));
      }

      .indicator--diamond::before {
        clip-path: var(--c-status-diamond-ring-clip, inset(50%));
      }

      .indicator--square,
      .indicator--triangle,
      .indicator--diamond {
        border-radius: var(--c-status-shape-radius, var(--c-radius-full));
      }

      .indicator--triangle {
        clip-path: var(--c-status-triangle-clip, none);
      }

      .indicator--diamond {
        clip-path: var(--c-status-diamond-clip, none);
      }

      /* Forced colors would replace the fill and the band's background with
         the page's, so a clipped shape would lose its outline. Every dot draws
         as an outline instead; its name carries what it means. */
      @media (forced-colors: active) {
        .indicator {
          --_ring: CanvasText !important;
          forced-color-adjust: none;
          background: Canvas;
        }
      }
    `],D([j()],$e.prototype,`size`,void 0),D([j({reflect:!0})],$e.prototype,`fill`,void 0),D([j()],$e.prototype,`label`,void 0),D([j({reflect:!0})],$e.prototype,`appearance`,void 0),D([j({reflect:!0})],$e.prototype,`shape`,void 0),customElements.get(`craft-indicator`)||customElements.define(`craft-indicator`,$e);var et={Small:`small`,Medium:`medium`,Large:`large`};Object.values(et);var tt=k`
  :host {
    display: inline-flex;
  }

  /*
   * As with chips, a blue link would clash with the fill, so links take the
   * badge's text color, and are underlined so they still stand apart from it.
   * Neutral badges keep the default link styling (a black badge's contents
   * take the dark theme's).
   */
  ${Be()} {
    --c-text-link: currentColor;
    --c-link-decoration: underline;
    --c-link-decoration-hover: none;
  }

  .badge {
    display: inline-flex;
    gap: 0.3em;
    align-items: center;
    background-color: var(--c-color-fill-quiet);
    border: 1px solid var(--c-color-border-quiet);
    color: var(--c-color-on-quiet);
    border-radius: var(--c-radius-full);
    font-size: var(--c-text-sm);
  }

  /* Small badges' icons match small buttons'. */
  .badge--small {
    --c-icon-size: var(--c-size-icon-xs);
    font-size: var(--c-text-xs);
  }

  /*
   * Flex boxes that center what they hold, rather than blocks a line tall: in
   * a line box the indicator sits on the text baseline, which lands it a
   * fraction of a pixel above the badge's middle.
   */
  .badge__prefix,
  .badge__suffix {
    display: inline-flex;
    align-items: center;
  }

  /* A badge with a label is as tall as a small control, so it lines up with
     the buttons and inputs beside it. */
  .badge--labeled {
    /* Border included, as a control's is; the preflight's border-box doesn't
       reach into the shadow root. */
    box-sizing: border-box;
    block-size: var(--c-size-control-sm);
    padding-inline: calc(0.5em + 1px);
  }

  .badge--small.badge--labeled {
    block-size: var(--c-size-control-xs);
  }

  /*
   * Icons take --c-badge-icon-color, which the dark theme (and a black badge)
   * sets to white, so they read clearly against a neutral badge. Tinted
   * badges keep icons in their tint, and an icon with a color of its own,
   * such as an option's, keeps it.
   */
  ::slotted(craft-icon) {
    color: var(--c-badge-icon-color, currentColor);
  }

  ${Be()} ::slotted(craft-icon) {
    color: inherit;
  }

  .badge__label--text {
    display: block;
    text-box: trim-both cap alphabetic;
  }
`,nt=class extends M{constructor(...e){super(...e),this.fill=Ue.Gray,this.shape=`circle`,this.noPrefix=!1,this.size=et.Medium,this.hasLabel=!1,this.hasTextLabel=!1,this.hasSuffix=!1,this.contentObserver=new MutationObserver(()=>this.readContent())}connectedCallback(){super.connectedCallback(),this.readContent(),this.contentObserver.observe(this,{childList:!0,characterData:!0,subtree:!0,attributes:!0,attributeFilter:[`slot`]})}disconnectedCallback(){super.disconnectedCallback(),this.contentObserver.disconnect()}readContent(){let e=[...this.childNodes];this.hasLabel=e.some(e=>e instanceof Element&&!e.hasAttribute(`slot`)||e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!==``),this.hasTextLabel=this.hasLabel&&!e.some(e=>e instanceof Element&&!e.slot),this.hasSuffix=e.some(e=>e instanceof Element&&e.slot===`suffix`)}willUpdate(e){e.has(`fill`)&&(this.dataset.color=Xe(this.fill)??this.fill)}render(){return O`
      <span
        part="badge"
        class="${i({badge:!0,"badge--small":this.size===et.Small,"badge--large":this.size===et.Large,"badge--labeled":this.hasLabel})}"
      >
        ${this.noPrefix?A:O`<span class="badge__prefix">
                <slot name="prefix" part="prefix">
                  <craft-indicator
                    part="indicator"
                    fill="${this.fill}"
                    shape="${this.shape}"
                  ></craft-indicator>
                </slot>
              </span>`}
        ${this.hasLabel?O`<slot
                class="${i({"badge__label--text":this.hasTextLabel})}"
              ></slot>`:A}
        ${this.hasSuffix?O`<span class="badge__suffix">
                <slot name="suffix" part="suffix"></slot>
              </span>`:A}
      </span>
    `}};nt.styles=[tt],D([j({reflect:!0})],nt.prototype,`fill`,void 0),D([j({reflect:!0})],nt.prototype,`shape`,void 0),D([j({attribute:`no-prefix`,type:Boolean})],nt.prototype,`noPrefix`,void 0),D([j()],nt.prototype,`size`,void 0),D([N()],nt.prototype,`hasLabel`,void 0),D([N()],nt.prototype,`hasTextLabel`,void 0),D([N()],nt.prototype,`hasSuffix`,void 0),customElements.get(`craft-badge`)||customElements.define(`craft-badge`,nt);var rt=class extends M{constructor(...e){super(...e),this.rel=`noreferrer noopener`}render(){let e=ke(this.href,this.target),t=this.href?O`<a
          part="label"
          class="label"
          href=${this.href}
          target=${e??A}
          rel=${e?this.rel:A}
          ><slot></slot>${!this.target&&e?O`<span class="cp-visually-hidden">${De()}</span>`:A}</a
        >`:O`<span part="label" class="label"><slot></slot></span>`;return O`
      <slot name="prefix" part="prefix"></slot>
      ${t}
      <slot name="suffix" part="suffix"></slot>
      <slot name="separator" part="separator" aria-hidden="true"></slot>
    `}};rt.styles=[y,k`
      :host {
        white-space: nowrap;
        display: inline-flex;
        gap: var(--c-spacing-sm);
        align-items: center;
        color: inherit;
      }

      .label {
        display: inline-flex;
        align-items: center;
        font-weight: var(--font-weight-medium);
        color: inherit;
        text-decoration: none;
      }

      /* Important, so a page's own \`display\` for the crumb, such as a utility
         class, can't show it again. */
      :host([hidden]) {
        display: none !important;
      }

      /* The current page, which <craft-breadcrumbs> marks on the last crumb.
         It truncates rather than collapsing when the trail runs out of room. */
      :host([aria-current='page']) {
        min-width: 0;
      }

      :host([aria-current='page']) .label {
        display: block;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        font-weight: var(--font-weight-light);
      }

      a.label:hover {
        text-decoration: underline;
      }

      slot[name='suffix']::slotted(*) {
        margin-inline-start: var(--c-spacing-sm);
      }

      /* With the crumb's gap, its margin puts as much space before it as the
         list's gap puts after it (see craft-breadcrumbs), centering it. */
      slot[name='separator']::slotted(*) {
        color: var(--color-slate-300);
        font-size: var(--c-text-base);
        font-weight: var(--font-weight-light);
        margin-block: 0;
        margin-inline: var(--c-spacing-sm) 0;
      }

      slot[name='separator']::slotted([data-default]) {
        font-size: var(--c-size-icon-xs);
        color: var(--c-color-neutral-border-normal);
      }

      :host(:dir(rtl)) slot[name='separator']::slotted([data-default]) {
        scale: -1 1;
      }
    `],D([j({reflect:!0})],rt.prototype,`href`,void 0),D([j()],rt.prototype,`target`,void 0),D([j()],rt.prototype,`rel`,void 0),customElements.get(`craft-breadcrumb-item`)||customElements.define(`craft-breadcrumb-item`,rt);var it=k`
  /* Matches the space before each separator: a crumb's own gap and the
     separator's margin (see craft-breadcrumb-item). */
  :host {
    display: block;
    min-width: 0;
    gap: var(--c-spacing-md);
    box-sizing: border-box;
    /* Every crumb's width, so a content-sized container can regrow it. */
    inline-size: var(--_natural-inline-size, auto);
    max-inline-size: 100%;
  }

  /* Crumbs too, collapsed here or hidden by their author: important, so a
     page's own \`display\` for them can't show them again. */
  [hidden],
  ::slotted([hidden]) {
    display: none !important;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    min-width: 0;
    /* The host isn't the flex container, so a gap set on it (e.g. a utility
       class) is handed down to the one that is. */
    gap: inherit;
  }

  /* Crumbs hold their natural width: the trail makes room by collapsing whole
     crumbs into the menu, not by squeezing them. */
  ::slotted(*),
  .breadcrumbs__overflow {
    flex: none;
  }

  /* Except the current page, which is never collapsed: when there's no room
     left for it, it truncates. Not while measuring, which needs every crumb's
     natural width. */
  .breadcrumbs:not(.breadcrumbs--measuring) ::slotted([aria-current='page']) {
    flex: 0 1 auto;
    min-width: 0;
  }
`,at=`[slot="separator"], [slot="prefix"], [slot="suffix"]`,ot=new WeakMap,st=new WeakMap,ct=new WeakMap,lt=new WeakMap,B=new WeakSet,ut=new WeakMap,dt=new WeakMap,ft=new WeakMap,pt=new WeakMap,mt=class extends M{constructor(...e){super(...e),F(this,B),this.label=P(`Breadcrumbs`),z(this,ot,[]),z(this,st,void 0),z(this,ct,void 0),z(this,lt,!1),z(this,ut,e=>e.type===`childList`&&[...e.addedNodes,...e.removedNodes].every(e=>e instanceof Element&&e.hasAttribute(`data-default`))),z(this,dt,()=>{I(lt,this)||(L(lt,this,!0),requestAnimationFrame(()=>{L(lt,this,!1),R(B,this,vt).call(this)}))}),z(this,ft,()=>{let e=ht.call(R(B,this));return I(ot,this).flatMap(t=>{if(!e.includes(t))return[];let n=R(B,this,Et).call(this,t,at),r=R(B,this,Dt).call(this,t),i=r?{type:`link`,label:n,href:r.href,onClick:R(B,this,Tt).call(this,r)}:{label:n},a=R(B,this,wt).call(this,t);return a.length===0?[i]:[{type:`group`,heading:n,items:[...!r||a.some(e=>`href`in e&&new URL(String(e.href),document.baseURI).href===r.href)?[]:[i],...a]}]})}),z(this,pt,e=>{e.target===e.currentTarget&&e.stopPropagation()})}getSeparator(){let e=this.shadowRoot.querySelector(`slot[name="separator"]`).assignedElements({flatten:!0})[0].cloneNode(!0);return[e,...e.querySelectorAll(`[id]`)].forEach(e=>e.removeAttribute(`id`)),e.setAttribute(`data-default`,``),e.slot=`separator`,e}async handleSlotChange(){let e=ht.call(R(B,this));for(let t of this.children)t.slot===`first`&&t!==e[0]&&t.removeAttribute(`slot`);e.forEach((t,n)=>{let r=n===e.length-1;n===0&&t.parentElement===this&&(t.slot=`first`);let i=t.querySelector(`[slot="separator"]`);r?i?.hasAttribute(`data-default`)&&i.remove():i===null?t.append(this.getSeparator()):i.hasAttribute(`data-default`)&&i.replaceWith(this.getSeparator()),r?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`)});let t=_t.call(R(B,this));t&&(t.querySelector(`[slot="separator"]`)?.remove(),t.append(this.getSeparator())),await Promise.all(e.map(e=>e.updateComplete)),R(B,this,vt).call(this)}connectedCallback(){super.connectedCallback(),L(st,this,new ResizeObserver(I(dt,this))),I(st,this).observe(this),L(ct,this,new MutationObserver(e=>{let t=e.filter(e=>e.attributeName===`hidden`);if(t.length){for(let{target:e}of t)e.hidden&&e.removeAttribute(`data-collapsed`);this.handleSlotChange()}else e.every(I(ut,this))||I(dt,this).call(this)})),I(ct,this).observe(this,{subtree:!0,childList:!0,characterData:!0,attributeFilter:[`href`,`hidden`]})}disconnectedCallback(){I(st,this)?.disconnect(),L(st,this,void 0),I(ct,this)?.disconnect(),L(ct,this,void 0),super.disconnectedCallback()}render(){return O`
      <nav class="breadcrumbs" aria-label="${this.label}">
        <slot name="first" @slotchange="${this.handleSlotChange}"></slot>
        <!--
          A crumb of its own so it lays out, and is separated, like the ones it
          stands in for. Its \`hidden\` state is driven from the measurement, not
          bound here, so the two don't fight. The menu reads its items when it
          opens.
        -->
        <craft-breadcrumb-item class="breadcrumbs__overflow" hidden>
          <craft-action-menu
            class="breadcrumbs__menu"
            part="overflow-menu"
            placement="bottom-start"
            .actions=${I(ft,this)}
            @craft-show=${I(pt,this)}
            @craft-hide=${I(pt,this)}
            @craft-after-show=${I(pt,this)}
            @craft-after-hide=${I(pt,this)}
            @craft-select=${I(pt,this)}
          >
            <craft-button
              slot="invoker"
              type="button"
              variant="plain"
              size="small"
              inherit
            >
              <craft-icon
                name="ellipsis"
                label="${P(`More items`)}"
              ></craft-icon>
            </craft-button>
          </craft-action-menu>
        </craft-breadcrumb-item>
        <slot @slotchange="${this.handleSlotChange}"></slot>
      </nav>

      <span hidden aria-hidden="true">
        <slot name="separator"
          ><craft-icon
            class="separator"
            name="angle-right"
            variant="light"
          ></craft-icon
        ></slot>
      </span>
    `}};function ht(){return[...this.shadowRoot?.querySelectorAll(`slot[name="first"], slot:not([name])`)??[]].flatMap(e=>e.assignedElements({flatten:!0})).filter(e=>e.tagName.toLowerCase()===`craft-breadcrumb-item`&&(!e.hidden||e.hasAttribute(`data-collapsed`))).sort((e,t)=>e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1)}function gt(){return this.shadowRoot?.querySelector(`.breadcrumbs`)??null}function _t(){return this.shadowRoot?.querySelector(`.breadcrumbs__overflow`)??null}function vt(){let e=gt.call(R(B,this)),t=_t.call(R(B,this)),n=ht.call(R(B,this));if(!e||!t)return;let r=R(B,this,yt).call(this,n,t),i=[...I(ot,this)];R(B,this,bt).call(this,e,t,n),R(B,this,St).call(this,r,i)}function yt(e,t){let n=this.shadowRoot?.activeElement??null;return n&&t.contains(n)?`menu`:e.find(e=>e.contains(document.activeElement))??null}function bt(e,t,n){if(n.length<2){this.style.removeProperty(`--_natural-inline-size`),R(B,this,Ct).call(this,[]);return}n.forEach(e=>e.removeAttribute(`hidden`)),t.hidden=!1,e.classList.add(`breadcrumbs--measuring`);let r=parseFloat(getComputedStyle(e).columnGap)||0,i=n.map(e=>e.getBoundingClientRect().width),a=t.getBoundingClientRect().width;t.hidden=!0;let o=e.clientWidth;e.classList.remove(`breadcrumbs--measuring`);let s=i.reduce((e,t)=>e+t,0)+r*(n.length-1);if(this.style.setProperty(`--_natural-inline-size`,`${Math.ceil(s+R(B,this,xt).call(this))}px`),s<=o+1){R(B,this,Ct).call(this,[]);return}let c=n.length-1,l=new Set([c]),u=i[c]+r+a;u+r+i[0]<=o+1&&(l.add(0),u+=r+i[0]);for(let e=c-1;e>0&&!(u+r+i[e]>o+1);e--)l.add(e),u+=r+i[e];R(B,this,Ct).call(this,n.map((e,t)=>t).filter(e=>!l.has(e)))}function xt(){let e=getComputedStyle(this);return e.boxSizing===`border-box`?[e.paddingInlineStart,e.paddingInlineEnd,e.borderInlineStartWidth,e.borderInlineEndWidth].reduce((e,t)=>e+(parseFloat(t)||0),0):0}async function St(e,t){let n=_t.call(R(B,this));if(!e||!n)return;if(e!==`menu`){e.hidden&&n.querySelector(`craft-button`)?.focus();return}if(!n.hidden||t.length===0)return;let r=n.querySelector(`craft-action-menu`);if(r?.open&&await r.hide(),!n.hidden){n.querySelector(`craft-button`)?.focus();return}let i=ht.call(R(B,this)),a=i.slice(i.indexOf(t.at(-1))+1);[...t,...a,...i].filter(e=>i.includes(e)&&!e.hidden).flatMap(e=>Ae(e).filter(d))[0]?.focus()}function Ct(e){let t=ht.call(R(B,this)),n=new Set(e);t.forEach((e,t)=>{e.toggleAttribute(`data-collapsed`,n.has(t)),e.toggleAttribute(`hidden`,n.has(t))}),L(ot,this,e.map(e=>t[e]));let r=_t.call(R(B,this));r&&(r.hidden=e.length===0),I(ct,this)?.takeRecords()}function wt(e){return[...e.children].filter(e=>e.slot===`suffix`).map(e=>e.matches(`craft-action-menu`)?e:e.querySelector(`craft-action-menu`)).flatMap(e=>e?e.actions===void 0?[...e.querySelectorAll(`craft-action-item`)].filter(t=>t.closest(`craft-action-menu`)===e&&!t.hidden).map(e=>{let t={label:R(B,this,Et).call(this,e,`[slot]`),icon:e.icon??void 0,variant:e.variant,current:e.current||e.checked||void 0,disabled:e.disabled||void 0,onClick:R(B,this,Tt).call(this,e)};return e.href?{...t,type:`link`,href:new URL(e.href,document.baseURI).href}:t}):(typeof e.actions==`function`?e.actions():e.actions).flatMap(e=>e.type===`group`?e.items:[e]).filter(e=>e.type!==`hr`&&e.type!==`display`&&!e.hidden).map(t=>({...t,current:t.current||t.checked||void 0,onClick:n=>{t.onClick?.(n),e.dispatchEvent(new CustomEvent(`craft-select`,{bubbles:!0,composed:!0,detail:{item:t}}))}})):[])}function Tt(e){return t=>{let n=t;if(e.matches(`a[href], [href]`)&&(n.metaKey||n.ctrlKey||n.shiftKey||n.altKey))return;t.preventDefault(),e.renderNow?.();let r=e.shadowRoot?.querySelector(`[part~="control"]`)??e,i={bubbles:!0,cancelable:!0,composed:!0,button:0};r.dispatchEvent(new MouseEvent(`mousedown`,i)),r.dispatchEvent(new MouseEvent(`mouseup`,i)),r.click()}}function Et(e,t){let n=e.cloneNode(!0);return n.querySelectorAll(t).forEach(e=>e.remove()),(n.textContent??``).replace(/\s+/g,` `).trim()}function Dt(e){return e.shadowRoot?.querySelector(`a[href]`)??[...e.querySelectorAll(`a[href]`)].find(e=>!e.closest(at))??null}mt.styles=[it],D([j()],mt.prototype,`label`,void 0),customElements.get(`craft-breadcrumbs`)||customElements.define(`craft-breadcrumbs`,mt);var Ot={dark:.9,light:.85},kt={dark:.6,light:.52},At=.65,jt=.8;function Mt(e){let t=e.flat().filter(e=>e!==null);return t.length?Math.min(...t.map(([e])=>e))>=.25?`light`:`dark`:null}function Nt(e,t){let n=Array.isArray(e)?e:[],r=n.length&&Mt(n.slice(0,1))||`dark`,i=n.length&&Mt(n.slice(-1))||`dark`;return{header:t?{theme:r,treatment:`bar`,opacity:kt[r]}:{theme:r,treatment:`backed`,opacity:At},body:{theme:i,opacity:kt[i]}}}var Pt=k`
  :host {
    display: block;
  }

  /* On a tinted card links take the card's text color, and are underlined so
     they still stand apart from it. Neutral cards keep the default link
     styling (black's contents take the dark theme's). */
  ${Be()} {
    --c-text-link: currentColor;
    --c-link-decoration: underline;
    --c-link-decoration-hover: none;
  }

  /* What's in a tinted card takes the card's color rather than gray, as its
     body does: neutral controls and hairlines, the selected tab's indicator,
     form control and checkbox borders, UI text, and input placeholders. */
  ${Be()} ::slotted(*) {
    --c-color-neutral-fill-quiet: var(--_colorable-fill-quiet);
    --c-color-neutral-fill-normal: var(--_colorable-fill-normal);
    --c-color-neutral-fill-loud: var(--_colorable-fill-loud);
    --c-color-neutral-border-quiet: var(--_colorable-border-quiet);
    --c-color-neutral-border-normal: var(--_colorable-border-normal);
    --c-color-neutral-border-loud: var(--_colorable-border-loud);
    --c-color-neutral-on-quiet: var(--_colorable-on-quiet);
    --c-color-neutral-on-normal: var(--_colorable-on-normal);
    --c-color-neutral-on-loud: var(--_colorable-on-loud);
    --c-tab-indicator-fill-active: var(--_colorable-on-quiet);
    --c-form-control-border-color: var(--_colorable-border-normal);
    --c-text-default: var(--_colorable-on-quiet);
    --c-text-quiet: color-mix(
      in oklab,
      var(--_colorable-on-quiet) 75%,
      var(--_colorable-fill-quiet)
    );
    --c-form-control-placeholder: var(--c-text-quiet);
  }

  /* A neutral card re-resolves the tokens a tinted card recolors (see
     tokens.css). The selected tab's indicator has no token of its own to go
     back to, so it's cleared, leaving tabs their default. */
  :host(:is([data-color='white'], [data-color='gray'], [data-color='slate'])) {
    --c-tab-indicator-fill-active: initial;
  }

  :host([active]) .card {
    color: var(--c-color-on-quiet);
    background-color: color-mix(var(--c-color-fill-quiet), transparent 40%);
    border-color: var(--c-color-border-loud);

    .card__header,
    .card__footer {
      background-color: var(--c-color-fill-loud);
      border-color: var(--c-color-border-loud);
      color: var(--c-color-on-loud);
      --c-checkbox-border-color: var(--c-color-on-loud);
      /* Plain controls here are pressed over the quiet fill, which would be a
         light patch under the header's light text. */
      --c-color-fill-quiet: var(--c-color-fill-loud);
      --c-color-border-quiet: var(--c-color-border-loud);
      --c-color-on-quiet: var(--c-color-on-loud);
    }
  }

  /* No status color can contrast with both the page and a selected header's
     fill, so status dots there take a ring in the header's text color. White
     and black headers keep their surface colors, which the dots already
     contrast with. */
  :host([active]:not([data-color='white'], [data-color='black'])) .card {
    .card__header,
    .card__footer {
      --c-status-ring: var(--c-color-on-loud);
    }
  }

  /* A checked header checkbox is filled with the header's text color, with
     the mark cut out in its fill, rather than the accent color, which can
     clash with the card's color or blend into it. */
  :host([data-color]:not([data-color='white'])) .card {
    .card__header,
    .card__footer {
      --c-checkbox-checked-fill: var(--c-color-on-quiet);
      --c-checkbox-checked-mark: var(--c-color-fill-quiet);
    }
  }

  :host([data-color]:not([data-color='white'])[active]) .card,
  :host(:not([data-color])[active]) .card {
    .card__header,
    .card__footer {
      --c-checkbox-checked-fill: var(--c-color-on-loud);
      --c-checkbox-checked-mark: var(--c-color-fill-loud);
    }
  }

  .card {
    color: var(--c-color-on-quiet, var(--c-color-neutral-on-quiet));
    background-color: color-mix(
      var(--c-color-fill-quiet, var(--c-color-neutral-fill-quiet)),
      transparent 70%
    );
    border: var(--c-card-border-width, 1px) solid
      var(--c-color-border-quiet, var(--c-color-neutral-border-quiet));
    border-radius: var(--c-card-radius, var(--c-radius-md));
    box-shadow: var(--c-card-shadow, var(--c-shadow-sm));
    position: relative;
    box-sizing: border-box;
    height: 100%;
    overflow: clip;
    /* Sizes the body's padding to the card. */
    container: card / inline-size;
  }

  /* Without a color, a card has no fill of its own: its border and text come
     from the colors around it, so in a colored card or block it takes that
     color, as what's in it does, and elsewhere the neutral ones. */
  :host(:not([data-color]):not([active])) .card {
    color: var(--c-text-default);
    background-color: transparent;
  }

  :host(:not([data-color]):not([active])) .card__header,
  :host(:not([data-color]):not([active])) .card__footer {
    background-color: transparent;
  }

  :host(:not([data-color])[active]) .card {
    --c-color-fill-loud: var(--c-card-fill-selected);
    --c-color-border-loud: var(--c-card-border-selected);
    --c-color-on-loud: var(--c-card-text-selected);
  }

  :host([data-color='white']) .card {
    --c-color-fill-quiet: var(--c-surface-white);
    --c-color-fill-loud: var(--c-surface-white);
    --c-color-border-quiet: var(--c-border-raised);
    --c-color-border-loud: var(--c-border-raised-selected);
    --c-color-on-quiet: var(--c-text-default);
    --c-color-on-loud: var(--c-text-default);
    box-shadow: var(--c-card-shadow, var(--c-shadow-xs));
  }

  /* Black's quiet fill is dark under light text, so the translucent body would
     let a light page through and wash the text out. It fills the whole card
     instead, selected or not. */
  :host([data-color='black']) .card {
    /* Light lines against the dark fill, in either theme. Black's own quiet
       border is barely lighter than the fill, so it all but disappears. */
    --c-color-border-quiet: color-mix(
      in srgb,
      var(--c-color-black-on-quiet),
      transparent 80%
    );
    background-color: var(--c-color-fill-quiet);
  }

  /* Black's loud fill is the same as its quiet one, so with the body filled
     too, selection shows in the border, as a white card's does. */
  :host([data-color='black'][active]) .card {
    border-color: var(--c-color-accent-border-normal);
  }

  /* White fills the whole card, not just the header over a translucent body. */
  :host([data-color='white']:not([active])) .card {
    background-color: var(--c-color-fill-quiet);
  }

  :host([data-color='white']:not([active])) .card__header,
  :host([data-color='white']:not([active])) .card__footer {
    background-color: transparent;
  }

  :host([data-color='white']) .card .card__header,
  :host([data-color='white']) .card .card__footer {
    border-color: var(--c-table-border-color);
  }

  :host([data-color='white'][active]) .card {
    background-color: var(--c-color-accent-fill-quiet);
    border-color: var(--c-color-accent-border-normal);
  }

  :host([data-color='white'][active]) .card .card__header,
  :host([data-color='white'][active]) .card .card__footer {
    background-color: transparent;
    border-color: var(--c-color-accent-border-quiet);
  }

  /* Checkboxes match the header's other controls, which take its text color. */
  .card__header,
  .card__footer {
    --c-checkbox-border-color: var(
      --c-color-on-quiet,
      var(--c-color-neutral-on-quiet)
    );
  }

  .card__header,
  .card__footer {
    font-size: 0.875em;
    padding-block: var(--c-card-padding-block, var(--c-spacing-sm));
    padding-inline: var(--c-card-padding-inline, var(--c-spacing-md));
    background-color: var(--c-color-fill-quiet);
    border-width: 0;
    border-color: var(--c-color-border-quiet);
    border-style: solid;
  }

  .card__footer {
    border-block-start-width: 1px;
    border-end-start-radius: var(--c-card-radius, var(--c-radius-md));
    border-end-end-radius: var(--c-card-radius, var(--c-radius-md));
  }

  /* Collapsed: only the header is left, so it takes the whole card's shape —
     otherwise its bottom border hangs under nothing and its corners stay square. */
  :host([collapsed]) .card-body,
  :host([collapsed]) .card__footer {
    display: none;
  }

  /* With the card's own top and bottom borders, a header bar's height. */
  :host([collapsed]) .card__header {
    min-height: var(
      --c-card-header-min-height,
      calc(var(--c-size-header) - var(--c-card-border-width, 1px) * 2)
    );
    border-block-end-width: 0;
  }

  .card__header {
    /* Room for a small button, like other header bars, so a header is the
       same height with or without actions. With the card's top border and the
       header's own bottom border, it's a header bar's height. */
    --_header-height: calc(
      var(--c-size-header) - var(--c-card-border-width, 1px)
    );
    min-height: var(--c-card-header-min-height, var(--_header-height));
    padding-block: calc(
      (var(--_header-height) - 1px - var(--c-size-control-sm)) / 2
    );
    border-block-end-width: 1px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-sizing: border-box;
  }

  /* Without a label, a header is just its controls, floating over the card, as
     a cover card's are. Its border stays, transparent, so nothing moves. In a
     selected card its controls match the body, rather than a selected bar. */
  :host .card.card--bare-header .card__header.card__header {
    background-color: transparent;
    border-color: transparent;
  }

  :host([active]) .card.card--bare-header .card__header.card__header {
    color: inherit;
    --c-color-fill-quiet: inherit;
    --c-color-border-quiet: inherit;
    --c-color-on-quiet: inherit;
    --c-checkbox-border-color: var(
      --c-color-on-quiet,
      var(--c-color-neutral-on-quiet)
    );
    --c-checkbox-checked-fill: initial;
    --c-checkbox-checked-mark: initial;
  }

  :host([data-color]:not([data-color='white'])[active])
    .card.card--bare-header
    .card__header.card__header {
    --c-checkbox-checked-fill: var(--c-color-on-quiet);
    --c-checkbox-checked-mark: var(--c-color-fill-quiet);
  }

  .card__label-text,
  .card__label::slotted(:is(h1, h2, h3, h4, h5, h6, label)) {
    text-box: trim-both cap alphabetic;
  }

  .card__header__suffix {
    display: flex;
    align-items: center;
    gap: var(--c-spacing-md);
  }

  .card__actions {
    display: flex;
    gap: var(--c-spacing-sm);
  }

  /* The body's padding grows with the card: 16px up to 400px wide, 24px
     from 800px. */
  .card-body {
    --_body-padding: clamp(
      var(--c-spacing-lg),
      2cqi + var(--c-spacing-md),
      calc(var(--c-spacing) * 6)
    );
    --_body-padding-inline: var(--c-card-padding-inline, var(--_body-padding));
    --_body-padding-block: var(--c-card-padding-block, var(--_body-padding));
    /* Fields in the card mark changes along its edge. */
    --c-field-indicator-inset: var(--_body-padding-inline);
    gap: var(--c-spacing-md);
    padding-inline: var(--_body-padding-inline);
    padding-block: var(--_body-padding-block);
  }

  .card-body--thumb-start {
    display: grid;
    grid-template-areas: 'thumbnail main';
    grid-template-columns: calc(120rem / 16) minmax(0, 1fr);
  }

  .card-body--thumb-end {
    display: grid;
    grid-template-areas: 'main thumbnail';
    grid-template-columns: minmax(0, 1fr) calc(120rem / 16);
  }

  /* The thumbnail sits closer to the card's edges than the text does. It's
     shifted rather than given inline margins, so it keeps its column's width. */
  .card-body__thumb {
    --_thumb-inset: var(--c-spacing-md);
    --_thumb-shift: calc(var(--_body-padding-inline) - var(--_thumb-inset));
    /* Fit within the thumbnail column, at the image's own proportions. */
    --c-thumbnail-size: calc(120rem / 16);
    --c-thumbnail-height: auto;
    --c-thumbnail-image-radius: var(--c-radius-md);
    position: relative;
    margin-block: calc(var(--_thumb-inset) - var(--_body-padding-block));
  }

  .card-body--thumb-start .card-body__thumb {
    inset-inline-start: calc(var(--_thumb-shift) * -1);
  }

  .card-body--thumb-end .card-body__thumb {
    inset-inline-start: var(--_thumb-shift);
  }

  /* Capped, as a transformed image can round a pixel past the column. */
  slot[name='thumbnail']::slotted(*) {
    max-block-size: calc(120rem / 16);
    border-radius: var(--c-radius-md);
    overflow: clip;
  }

  .card-body__main {
    grid-area: main;
  }

  /* Classes are repeated to outrank the color and selection rules above. */
  :host .card.card--cover.card--cover {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto 1fr auto;
    color: var(--_body-ink);
    background-color: var(--c-color-neutral-fill-quiet);
    border: 0;
    isolation: isolate;
  }

  /* The header, body and footer reach the card's edges, under its border, so
     their fills follow its rounded corners. Their content keeps a normal
     card's distance from the edge. */
  .card--cover {
    --_cover-edge: var(--c-card-border-width, 1px);
  }

  /* Makes the card at least 4:3, and lets it grow taller when there's more
     content than that fits. An aspect ratio on the card itself wouldn't, as
     the card clips its overflow. It spans the whole card, under the border. */
  .card--cover::before {
    content: '';
    grid-area: 1 / 1 / -1 / -1;
    aspect-ratio: 4 / 3;
    pointer-events: none;
  }

  /* Rounded themselves, rather than left to the card's clip, which browsers
     don't always apply to a layer with a backdrop filter, such as a header
     bar, or to what's under it. */
  .card--cover .card__header {
    grid-area: 1 / 1;
    border-start-start-radius: var(--c-card-radius, var(--c-radius-md));
    border-start-end-radius: var(--c-card-radius, var(--c-radius-md));
    min-height: calc(
      var(--c-card-header-min-height, var(--_header-height)) +
        var(--_cover-edge)
    );
    padding-block-start: calc(
      (var(--_header-height) - 1px - var(--c-size-control-sm)) / 2 +
        var(--_cover-edge)
    );
    padding-inline: calc(
      var(--c-card-padding-inline, var(--c-spacing-md)) + var(--_cover-edge)
    );
  }

  .card--cover .card-body {
    grid-area: 2 / 1;
    align-self: end;
  }

  .card--cover .card__footer {
    grid-area: 3 / 1;
    padding-inline: calc(
      var(--c-card-padding-inline, var(--c-spacing-md)) + var(--_cover-edge)
    );
    padding-block-end: calc(
      var(--c-card-padding-block, var(--c-spacing-sm)) + var(--_cover-edge)
    );
  }

  .card__cover {
    position: absolute;
    inset: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: inherit;
  }

  /* In the card's color, as the page's theme has it, like a normal card's
     border. That's the only place the color shows: what's laid over the image
     takes the image's theme. */
  .card--cover::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    border-radius: inherit;
    box-shadow: inset 0 0 0 var(--c-card-border-width, 1px)
      var(--c-color-border-quiet, var(--c-color-neutral-border-quiet));
    pointer-events: none;
  }

  :host([active]) .card.card--cover.card--cover {
    box-shadow: 0 0 0 2px var(--c-color-accent-border-normal);
  }

  :host([active]) .card--cover::after {
    box-shadow: inset 0 0 0 var(--c-card-border-width, 1px)
      var(--c-color-accent-border-normal);
  }

  :host .card.card--cover .card__header.card__header {
    --_cover-ink: var(--_header-ink);
    --_cover-solid: var(--_header-solid);
    --_cover-backing: var(--_header-backing);
    --_cover-backing-hover: var(--_header-backing-hover);
    --_cover-ink-solid: var(--_header-ink-solid);
    color: var(--_header-ink);
    background-color: transparent;
    border-color: transparent;
  }

  :host .card.card--cover-bar .card__header.card__header {
    background-color: var(--_header-fill);
    backdrop-filter: blur(var(--blur-md, 12px));
    border-color: var(--_header-rule);
  }

  :host .card--cover .card-body.card-body {
    --_cover-ink: var(--_body-ink);
    --_cover-solid: var(--_body-solid);
    --_cover-ink-solid: var(--_body-ink-solid);
    --_fade: 4.5rem;
    /* Positioned, without a z-index, so its blur layer sits between the image
       and its scrim, in the card's stacking context. */
    position: relative;
    display: block;
    color: var(--_body-ink);
    padding-inline: calc(var(--_body-padding-inline) + var(--_cover-edge));
    padding-block-start: calc(var(--_body-padding-block) + var(--_fade));
    background: linear-gradient(
      to top,
      rgb(from var(--_body-solid) r g b / var(--_body-scrim))
        calc(100% - var(--_fade)),
      rgb(from var(--_body-solid) r g b / calc(var(--_body-scrim) * 0.7))
        calc(100% - var(--_fade) * 0.7),
      rgb(from var(--_body-solid) r g b / calc(var(--_body-scrim) * 0.4))
        calc(100% - var(--_fade) * 0.45),
      rgb(from var(--_body-solid) r g b / calc(var(--_body-scrim) * 0.15))
        calc(100% - var(--_fade) * 0.2),
      transparent
    );
  }

  /*
  The image blurs in very slightly under the scrim, from halfway down its fade, so
  it's crisp until just above the content, and busy detail doesn't show
  through behind it. A blurred copy faded in with a mask, rather than a blur
  that grows, but it reads the same.
  */
  :host .card--cover .card-body.card-body::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    backdrop-filter: blur(1px);
    mask-image: linear-gradient(
      to top,
      #000 calc(100% - var(--_fade)),
      transparent calc(100% - var(--_fade) * 0.5)
    );
    pointer-events: none;
  }

  :host .card--cover .card-body.card-body:last-child {
    padding-block-end: calc(var(--_body-padding-block) + var(--_cover-edge));
  }

  :host .card--cover .card-body.card-body:last-child::before {
    border-end-start-radius: var(--c-card-radius, var(--c-radius-md));
    border-end-end-radius: var(--c-card-radius, var(--c-radius-md));
  }

  :host .card.card--cover .card__footer.card__footer {
    --_cover-ink: var(--_body-ink);
    --_cover-solid: var(--_body-solid);
    --_cover-ink-solid: var(--_body-ink-solid);
    color: var(--_body-ink);
    background-color: rgb(from var(--_body-solid) r g b / var(--_body-scrim));
    border-color: var(--_body-rule);
  }

  @media (forced-colors: active) {
    :host .card.card--cover.card--cover {
      border: var(--c-card-border-width, 1px) solid CanvasText;
      --_cover-edge: 0px;
    }

    :host([active]) .card.card--cover.card--cover {
      border-color: Highlight;
    }

    :host .card.card--cover .card__header.card__header,
    :host .card--cover .card-body.card-body,
    :host .card.card--cover .card__footer.card__footer {
      background: Canvas;
    }

    :host .card--cover .card-body.card-body::before {
      display: none;
    }
  }
`,Ft=e=>{if(typeof e!=`string`)return e;try{let t=JSON.parse(e);return Array.isArray(t)?t:null}catch{return null}},It=e=>e===`dark`?`rgb(255 255 255 / ${Ot.dark})`:`rgb(0 0 0 / ${Ot.light})`,Lt=e=>e===`dark`?`#000`:`#fff`,Rt=e=>e===`dark`?`#fff`:`#000`,zt=(e,t)=>e===`dark`?`rgb(0 0 0 / ${t})`:`rgb(255 255 255 / ${t})`,Bt=e=>e===`dark`?`rgb(255 255 255 / 20%)`:`rgb(0 0 0 / 15%)`,Vt=class extends te(M,{customProperty:[`--c-card-padding-block`,`--c-card-padding-inline`]}){constructor(...e){super(...e),this.label=``,this.active=!1,this.collapsed=!1,this.showThumb=!0,this.thumbAlignment=`start`,this.coverSrc=``,this._coverFailed=!1,this.luminance=null,this._luminance=null,this._themed=new Set,this._lightDom=new x(this,{characterData:!0}),this._onCoverError=()=>{this._coverFailed=!0}}_hasLabel(){return!!this.label||h(this,`label`)||Array.from(this.children).some(e=>e.slot===`header`&&!!e.querySelector(`[data-card-label]`))}_hasHeaderText(){return this._hasLabel()||h(this,`badge`)}_hasHeaderContent(){let e=e=>e.tagName===`DIV`||e.tagName===`SPAN`;return!!this.label||Array.from(this.children).some(t=>[`header`,`label`,`badge`,`actions`].includes(t.slot)&&(!!t.textContent?.trim()||!e(t)||Array.from(t.querySelectorAll(`*`)).some(t=>!e(t))))}_cover(){return this.coverSrc&&!this._coverFailed?Nt(this._luminance,this._hasHeaderText()):null}willUpdate(e){super.willUpdate(e),e.has(`luminance`)&&(this._luminance=Ft(this.luminance)),e.has(`coverSrc`)&&(this._coverFailed=!1)}_coverStyles(e){if(!e)return{};let{header:t,body:n}=e;return{"--_header-ink":It(t.theme),"--_header-ink-solid":Rt(t.theme),"--_header-solid":Lt(t.theme),"--_header-fill":zt(t.theme,t.opacity),"--_header-backing":t.treatment===`backed`?zt(t.theme,t.opacity):void 0,"--_header-backing-hover":t.treatment===`backed`?zt(t.theme,jt):void 0,"--_header-rule":Bt(t.theme),"--_body-ink":It(n.theme),"--_body-ink-solid":Rt(n.theme),"--_body-solid":Lt(n.theme),"--_body-scrim":String(n.opacity),"--_body-rule":Bt(n.theme)}}updated(){let e=this._cover(),t=new Set;if(e)for(let n of Array.from(this.children)){if(n.slot===`thumbnail`)continue;let r=n.slot===``||n.slot===`footer`;n.setAttribute(`data-theme`,r?e.body.theme:e.header.theme),n.setAttribute(`data-cover`,r?`body`:e.header.treatment),t.add(n)}for(let e of this._themed)t.has(e)||(e.removeAttribute(`data-theme`),e.removeAttribute(`data-cover`));this._themed=t}render(){let e=this._hasHeaderContent(),t=h(this,`footer`),n=this._cover(),r=!n&&this.showThumb&&h(this,`thumbnail`),a=!n&&e&&!this._hasLabel();return O`
      <div
        part="base"
        class="${i({card:!0,"card--has-thumbnail":r,"card--cover":!!n,"card--cover-bar":n?.header.treatment===`bar`,"card--bare-header":a})}"
        style="${ge({...this.paddingStyles,...this._coverStyles(n)})}"
      >
        ${n?O`<img
                class="card__cover"
                part="cover"
                src="${this.coverSrc}"
                alt=""
                loading="lazy"
                decoding="async"
                @error="${this._onCoverError}"
              />`:A}
        ${e?O`<div class="card__header" part="header">
                <slot name="header">
                  <slot name="label" class="card__label" part="label"
                    >${this.label?O`<span class="card__label-text"
                            >${this.label}</span
                          >`:A}</slot
                  >
                  <div class="card__header__suffix">
                    <slot name="badge" class="card__badge" part="badge"></slot>
                    <slot
                      name="actions"
                      class="card__actions"
                      part="actions"
                    ></slot>
                  </div>
                </slot>
              </div>`:A}

        <div
          part="body"
          class="${i({"card-body":!0,"card-body--thumb-start":r&&this.thumbAlignment===`start`,"card-body--thumb-end":r&&this.thumbAlignment===`end`})}"
        >
          <div
            class="card-body__thumb"
            part="thumbnail"
            ?hidden="${!r}"
          >
            <slot name="thumbnail"></slot>
          </div>

          <div class="card-body__main">
            <slot></slot>
          </div>
        </div>

        ${t?O`<div class="card__footer" part="footer">
                <slot name="footer"></slot>
              </div>`:A}
      </div>
    `}};Vt.styles=[Pt],D([j()],Vt.prototype,`label`,void 0),D([j({type:Boolean,reflect:!0})],Vt.prototype,`active`,void 0),D([j({type:Boolean,reflect:!0})],Vt.prototype,`collapsed`,void 0),D([j({attribute:`show-thumb`,type:Boolean})],Vt.prototype,`showThumb`,void 0),D([j({attribute:`thumb-alignment`})],Vt.prototype,`thumbAlignment`,void 0),D([j({attribute:`cover-src`})],Vt.prototype,`coverSrc`,void 0),D([N()],Vt.prototype,`_coverFailed`,void 0),D([j({type:Array})],Vt.prototype,`luminance`,void 0),customElements.get(`craft-card`)||customElements.define(`craft-card`,Vt);var Ht={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1},Ut=(e,{choice:t,multiple:n})=>{var r=new WeakMap,i=new WeakMap,a=new WeakMap,o=new WeakMap,s=new WeakMap,c=new WeakMap,l=new WeakSet,u=new WeakMap,d=new WeakMap;class f extends oe(e){constructor(...e){super(...e),F(this,l),this.name=``,this.required=!1,this.invalid=!1,this.multiple=n,z(this,r,void 0),z(this,i,[]),z(this,a,!1),z(this,o,new WeakSet),z(this,s,new WeakSet),z(this,c,new MutationObserver(e=>{if(R(l,this,_).call(this),!n){let t=this.choices,n=e.map(e=>e.target).reverse().find(e=>t.includes(e)&&e.checked&&e.hasAttribute(`checked`));if(n)R(l,this,b).call(this,n);else for(let e of t)e._syncFromControl?.()}R(l,this,y).call(this)})),z(this,u,e=>{let t=Ht[e.key],r=R(l,this,v).call(this,e.target);if(n||this.name||!t||!r||e.altKey||e.ctrlKey||e.metaKey)return;let i=this.choices.filter(e=>!e.disabled),a=e.key!==`ArrowDown`&&e.key!==`ArrowUp`&&getComputedStyle(this).direction===`rtl`,o=i.at((i.indexOf(r)+(a?-t:t))%i.length);o&&(e.preventDefault(),o._control?.focus(),o.checked||o._control?.click())}),z(this,d,e=>{let t=R(l,this,v).call(this,e.target);t&&(L(r,this,void 0),t._syncFromControl(),!n&&t.checked&&R(l,this,b).call(this,t),e.type===`change`&&this.requestUpdate(`value`))})}get choices(){return[...this.querySelectorAll(t)].filter(e=>e.parentElement?.closest(this.localName)===this)}get value(){let e=this.choices.filter(e=>e.checked).map(e=>e.value);return n?e:e[0]??``}set value(e){let t=this.value,n=(Array.isArray(e)?e:e==null||e===``?[]:[e]).map(String);L(r,this,n),R(l,this,g).call(this,this.choices,n),this.requestUpdate(`value`,t)}get _control(){return this}connectedCallback(){R(l,this,p).call(this),super.connectedCallback(),this.setAttribute(`role`,n?`group`:`radiogroup`),this._labelNode?.removeAttribute(`for`),this.classList.remove(`form-control`),this.addEventListener(`input`,I(d,this),!0),this.addEventListener(`change`,I(d,this),!0),this.addEventListener(`keydown`,I(u,this)),I(c,this).observe(this,{childList:!0,subtree:!0,...n?{}:{attributes:!0,attributeFilter:[`checked`,`disabled`]}}),L(i,this,[]),R(l,this,_).call(this)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`input`,I(d,this),!0),this.removeEventListener(`change`,I(d,this),!0),this.removeEventListener(`keydown`,I(u,this)),I(c,this).disconnect()}willUpdate(e){super.willUpdate(e),R(l,this,p).call(this)}updated(e){if(super.updated(e),e.has(`name`)&&I(a,this))for(let e of this.choices)e.name=this.name;if(e.has(`disabled`)&&e.get(`disabled`)!==void 0)for(let e of this.choices)this.disabled?R(l,this,m).call(this,e):I(o,this).delete(e)&&(e.disabled=!1);let t=(e,t)=>t?this.setAttribute(e,`true`):this.removeAttribute(e);e.has(`required`)&&!n&&t(`aria-required`,this.required),e.has(`invalid`)&&t(`aria-invalid`,this.invalid),R(l,this,y).call(this)}_inputGroupTemplate(){return O`<div class="input-group"><slot></slot></div>`}_onChoicesChanged(){}}function p(){if(this.name&&L(a,this,!0),I(a,this))return;let e=n?`checkbox`:`radio`,t=this.querySelector(`input[type="${e}"][name]`);t&&(this.name=t.name)}function m(e){R(l,this,h).call(this,e)||(e.disabled=!0,I(o,this).add(e))}function h(e){let t=e,n=t.querySelector(`:scope > [slot="input"]`);return e.disabled||t.hasAttribute(`disabled`)||n instanceof HTMLInputElement&&n.disabled}function g(e,t){let r=!1;for(let i of e){let e=t.includes(i.value)&&(n||!r);r||=e,i.checked=e}}function _(){let e=this.choices,t=I(i,this);if(e.length===t.length&&e.every((e,n)=>e===t[n]))return;let n=new Set(t),o=e.filter(e=>!n.has(e));L(i,this,e);for(let e of o)I(a,this)&&(e.name=this.name),this.disabled&&R(l,this,m).call(this,e);I(r,this)&&R(l,this,g).call(this,o,I(r,this)),this._onChoicesChanged(),this.requestUpdate(`value`)}function v(e){let n=e.closest(t);return n?._control===e&&n.parentElement?.closest(this.localName)===this?n:void 0}function y(){if(n)return;let e=this.choices,t=this.name?void 0:e.find(e=>e.checked&&!e.disabled)??e.find(e=>!e.disabled);for(let n of e){let e=n._control;if(e)this.name?I(s,this).delete(e)&&e.removeAttribute(`tabindex`):(e.tabIndex=n===t?0:-1,I(s,this).add(e));else continue}}function b(e){for(let t of this.choices)t!==e&&t.checked&&(t.checked=!1),t._syncFromControl?.()}return D([j({reflect:!0})],f.prototype,`name`,void 0),D([j({type:Boolean})],f.prototype,`required`,void 0),D([j({type:Boolean,reflect:!0})],f.prototype,`invalid`,void 0),D([j({attribute:!1})],f.prototype,`value`,null),f},Wt=class extends Ut(M,{choice:`craft-checkbox`,multiple:!0}){};Wt.styles=[T,k`
      ${se}

      .input-group {
        display: grid;
        gap: var(--c-spacing-sm);
      }

      ::slotted(label) {
        font-weight: 600;
      }
    `],customElements.get(`craft-checkbox-group`)||customElements.define(`craft-checkbox-group`,Wt);var Gt=(e,t)=>{e.dispatchEvent(t===void 0?new Event(`input`,{bubbles:!0,composed:!0}):new InputEvent(`input`,{bubbles:!0,composed:!0,inputType:t}))},Kt=e=>{e.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))},qt=[T,k`
    :host {
      display: flex;
      flex-wrap: wrap;
    }

    .choice-field__help-text {
      display: block;
      flex-basis: 100%;
    }

    /*
     * Clipped rather than hidden, so the label and help text stay in the
     * accessibility tree. A focusable link in the help text shows on focus.
     */
    :host([label-sr-only]) .choice-field__label,
    :host([label-sr-only]) .choice-field__help-text:not(:focus-within) {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(100%);
      clip: rect(1px, 1px, 1px, 1px);
      white-space: nowrap;
      border: 0;
      margin: 0;
      padding: 0;
    }
  `];function Jt(e){return(e??``).split(/\s+/).filter(Boolean)}var Yt=e=>{var t=new WeakMap,n=new WeakMap,r=new WeakMap,i=new WeakMap,a=new WeakMap,o=new WeakMap,s=new WeakSet,c=new WeakMap,l=new WeakMap,u=new WeakMap,d=new WeakMap;class f extends oe(e){constructor(...e){super(...e),F(this,s),this.name=``,this.required=!1,this.invalid=!1,z(this,t,void 0),z(this,n,void 0),z(this,r,!1),z(this,i,!1),z(this,a,void 0),z(this,o,void 0),z(this,c,e=>{e.target===this._control&&this._syncFromControl()}),z(this,l,e=>{e.target===p.call(R(s,this))?.form&&setTimeout(()=>this._syncFromControl())}),z(this,u,e=>{let t=this._control;e.target===t&&this.toggleAttribute(`focused-visible`,t.matches(`:focus-visible`))}),z(this,d,e=>{e.target===this._control&&this.removeAttribute(`focused-visible`)})}get checked(){return this._control?.checked??I(t,this)??!1}set checked(e){let n=this.checked,r=this._control;r?r.checked=e:L(t,this,e),this.requestUpdate(`checked`,n)}get value(){return I(n,this)??p.call(R(s,this))?.value??this._defaultValue}set value(e){let t=this.value;L(n,this,e==null?void 0:String(e)),this.requestUpdate(`value`,t)}get _control(){return super._control}get _defaultValue(){return``}connectedCallback(){super.connectedCallback(),R(s,this,m).call(this),this.addEventListener(`change`,I(c,this)),this.addEventListener(`focusin`,I(u,this)),this.addEventListener(`focusout`,I(d,this)),L(o,this,this.getRootNode()),I(o,this).addEventListener(`reset`,I(l,this),!0)}disconnectedCallback(){super.disconnectedCallback(),I(o,this)?.removeEventListener(`reset`,I(l,this),!0),this.removeEventListener(`change`,I(c,this)),this.removeEventListener(`focusin`,I(u,this)),this.removeEventListener(`focusout`,I(d,this))}willUpdate(e){super.willUpdate(e),R(s,this,m).call(this)}updated(e){super.updated(e),this._pushToControl(e),L(r,this,this.checked)}_syncFromControl(){let e=this._control;e&&e.checked!==I(r,this)&&this.requestUpdate(`checked`,I(r,this))}focus(e){this._control?.focus(e)}blur(){this._control?.blur()}_enhanceLightDomA11y(){let e=this._control,t=this.getRootNode();if(e&&`getElementById`in t){let n=n=>Jt(e.getAttribute(n)).map(e=>t.getElementById(e)).filter(e=>e instanceof HTMLElement);for(let e of n(`aria-labelledby`))this.addToAriaLabelledBy(e);for(let e of n(`aria-describedby`))this.addToAriaDescribedBy(e)}super._enhanceLightDomA11y()}_pushToControl(e){let t=this._control;if(!t)return;let r=!I(i,this);L(i,this,!0);let a=(t,n)=>e.has(t)&&(!r||n!==void 0&&n!==``&&n!==!1),o=(e,n)=>{n?t.setAttribute(e,`true`):t.removeAttribute(e)},c=p.call(R(s,this));c&&a(`name`,this.name)&&(c.name=this.name),c&&e.has(`value`)&&I(n,this)!==void 0&&(c.value=I(n,this)),a(`disabled`,this.disabled)&&(t.disabled=this.disabled),a(`required`,this.required)&&o(`aria-required`,this.required),a(`invalid`,this.invalid)&&o(`aria-invalid`,this.invalid)}render(){return O`<slot name="input"></slot>
        <div class="choice-field__label">
          <slot name="label"></slot>
        </div>
        <small class="choice-field__help-text">
          <slot name="help-text"></slot>
        </small>`}}function p(){let e=this._control;return e instanceof HTMLInputElement?e:void 0}function m(){let e=this._control;if(!e||e===I(a,this))return;L(a,this,e),customElements.upgrade(e),I(t,this)!==void 0&&(e.checked=I(t,this),L(t,this,void 0)),e.disabled&&!this.disabled&&(this.disabled=!0);let n=e.getAttribute(`name`);!this.name&&n&&(this.name=n),e instanceof HTMLInputElement&&R(s,this,h).call(this,e),this._syncFromControl()}function h(e){let t=this;for(let n of[`checked`,`disabled`]){let r=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,n);if(!r?.get||!r.set)continue;let{get:i,set:a}=r;Object.defineProperty(e,n,{configurable:!0,enumerable:r.enumerable,get(){return i.call(this)},set(e){a.call(this,e),n===`disabled`?t.disabled!==e&&(t.disabled=e):t._syncFromControl()}})}}return f.styles=qt,D([j({type:Boolean,reflect:!0})],f.prototype,`checked`,null),D([j()],f.prototype,`value`,null),D([j({reflect:!0})],f.prototype,`name`,void 0),D([j({type:Boolean})],f.prototype,`required`,void 0),D([j({type:Boolean,reflect:!0})],f.prototype,`invalid`,void 0),f},Xt=new WeakMap,Zt=class extends Yt(M){get slots(){return{...super.slots,input:()=>{let e=document.createElement(`input`);return e.type=`checkbox`,e}}}constructor(){super(),this.indeterminate=!1,z(this,Xt,void 0),this.addEventListener(`change`,e=>{e.target===this._control&&this.indeterminate&&(this.indeterminate=e.target.indeterminate)})}updated(e){super.updated(e);let t=this._control;t instanceof HTMLInputElement&&(e.has(`indeterminate`)||t!==I(Xt,this))&&(t.indeterminate=this.indeterminate,L(Xt,this,t))}render(){return O`${super.render()} ${this._feedbackTemplate()}`}};Zt.styles=[qt,k`
      :host(:not([label-sr-only])) {
        --_gap-x: var(--gap-x, var(--c-spacing-md));
        display: grid;
        align-items: center;
        gap: 0 var(--_gap-x);
        grid-template-areas: 'input label' '. help-text' '. feedback';
        grid-template-columns: auto 1fr;
        grid-template-rows: repeat(3, auto);
      }

      ::slotted(label) {
        font: inherit;
        grid-area: label;
      }

      .choice-field__help-text {
        font-size: 1em;
        color: var(--c-text-quiet);
        grid-area: help-text;
      }

      .form-field__feedback {
        flex-basis: 100%;
        grid-area: feedback;
      }
    `],D([j({type:Boolean,reflect:!0})],Zt.prototype,`indeterminate`,void 0),customElements.get(`craft-checkbox`)||customElements.define(`craft-checkbox`,Zt);var{I:Qt}=we,$t=e=>e,en=()=>document.createComment(``),tn=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new Qt(r.insertBefore(en(),i),r.insertBefore(en(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=$t(e).nextSibling;$t(r).insertBefore(e,i),e=t}}}return n},nn=(e,t,n=e)=>(e._$AI(t,n),e),rn={},an=(e,t=rn)=>e._$AH=t,on=e=>e._$AH,sn=e=>{e._$AR(),e._$AA.remove()},cn=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},ln=c(class extends u{constructor(e){if(super(e),e.type!==de.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=on(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=nn(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=nn(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=nn(i[d],a[m]),tn(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=nn(i[f],a[p]),tn(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=cn(o,p,m),u=cn(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=tn(e,i[d]);nn(t,a[p]),c[p]=t}else c[p]=nn(n,a[p]),tn(e,i[d],n),i[t]=null;p++}else sn(i[f]),f--}else sn(i[d]),d++;for(;p<=m;){let t=tn(e,c[m+1]);nn(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&sn(e)}return this.ut=o,an(e,c),Te}}),un=new WeakMap,dn=new WeakMap,fn=new WeakMap,pn=new WeakMap,mn=new WeakMap,hn=new WeakSet,gn=new WeakMap,_n=new WeakMap,vn=new WeakMap,yn=new WeakMap,bn=class{constructor(e,t){F(this,hn),this.draggingIndex=null,this.dropIndex=null,z(this,un,void 0),z(this,dn,void 0),z(this,fn,[]),z(this,pn,[]),z(this,mn,null),z(this,gn,e=>{let t=I(mn,this);if(t&&e.pointerId===t.pointerId){if(this.draggingIndex===null){if(Math.hypot(e.clientX-t.x,e.clientY-t.y)<4)return;R(hn,this,wn).call(this,t.index,null)}e.preventDefault(),R(hn,this,wn).call(this,this.draggingIndex,R(hn,this,Cn).call(this,e))}}),z(this,_n,e=>{let t=I(mn,this);if(!t||e.pointerId!==t.pointerId)return;let n=this.draggingIndex,r=this.dropIndex,i=n!==null;if(R(hn,this,Sn).call(this),!i)return;let a=e=>{e.preventDefault(),e.stopImmediatePropagation()};if(t.handle.addEventListener(`click`,a,{capture:!0,once:!0}),setTimeout(()=>t.handle.removeEventListener(`click`,a,!0)),r!==null){let e=r>n?r-1:r;e!==n&&I(dn,this).onReorder(n,e)}}),z(this,vn,e=>{e.pointerId===I(mn,this)?.pointerId&&R(hn,this,Sn).call(this)}),z(this,yn,e=>{e.key===`Escape`&&this.draggingIndex!==null&&(e.preventDefault(),e.stopPropagation(),R(hn,this,Sn).call(this))}),L(un,this,e),L(dn,this,t),e.addController(this)}hostDisconnected(){R(hn,this,Sn).call(this),this.setItems([])}setItems(e){for(let e of I(pn,this))e();L(fn,this,e),L(pn,this,e.map(({element:e,handle:t},n)=>{let r=t??e,i=e=>R(hn,this,xn).call(this,e,n,r);return r.addEventListener(`pointerdown`,i),()=>r.removeEventListener(`pointerdown`,i)}))}};function xn(e,t,n){e.button!==0||e.pointerType===`touch`||I(mn,this)||n.matches(`[disabled]`)||(L(mn,this,{index:t,pointerId:e.pointerId,handle:n,x:e.clientX,y:e.clientY}),window.addEventListener(`pointermove`,I(gn,this)),window.addEventListener(`pointerup`,I(_n,this)),window.addEventListener(`pointercancel`,I(vn,this)),window.addEventListener(`keydown`,I(yn,this),!0))}function Sn(){L(mn,this,null),window.removeEventListener(`pointermove`,I(gn,this)),window.removeEventListener(`pointerup`,I(_n,this)),window.removeEventListener(`pointercancel`,I(vn,this)),window.removeEventListener(`keydown`,I(yn,this),!0),R(hn,this,wn).call(this,null,null)}function Cn(e){let t=I(fn,this).length;for(let[n,{element:r}]of I(fn,this).entries()){let i=r.getBoundingClientRect();if(e.clientY<i.top+i.height/2){t=n;break}}let n=this.draggingIndex;return n!==null&&(t===n||t===n+1)?null:t}function wn(e,t){(e!==this.draggingIndex||t!==this.dropIndex)&&(this.draggingIndex=e,this.dropIndex=t,I(un,this).requestUpdate())}var Tn=k`
  ${y}

  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  .label {
    margin-block-end: var(--c-spacing-sm);
    font-weight: 600;
  }

  .group {
    display: grid;
    justify-items: start;
    gap: var(--c-checkbox-group-spacing, var(--c-spacing-sm));
  }

  ::slotted(.all) {
    font-weight: bold;
  }

  .items {
    display: grid;
    gap: var(--c-checkbox-group-spacing, var(--c-spacing-sm));
    justify-self: stretch;
  }

  :host([presentation='add-menu']) .items {
    gap: var(--c-spacing-xs);
  }

  .row {
    position: relative;
    display: flex;
    align-items: center;
    column-gap: var(--c-spacing-sm);
  }

  .row ::slotted(*) {
    flex: 1;
    min-width: 0;
  }

  .row--dragging {
    opacity: 0.4;
  }

  .row[data-drop]::before {
    content: '';
    position: absolute;
    inset-inline: 0;
    border-block-start: calc(2rem / 16) solid
      var(--c-color-accent-fill-loud, #2563eb);
    pointer-events: none;
  }

  .row[data-drop='before']::before {
    inset-block-start: calc(var(--c-spacing-xs) * -1);
  }

  .row[data-drop='after']::before {
    inset-block-end: calc(var(--c-spacing-xs) * -1);
  }

  .handle {
    flex: none;
    color: var(--c-text-quiet);
  }

  .row__label {
    display: grid;
    min-width: 0;
  }

  .row__info {
    color: var(--c-text-quiet);
    font-size: var(--c-text-sm);
  }

  .remove {
    flex: none;
  }
`,En=`governedName`,Dn=`disabledByGroup`,On=0,kn=new WeakMap,An=new WeakMap,jn=new WeakMap,Mn=new WeakMap,V=new WeakSet,Nn=new WeakMap,Pn=class extends M{get options(){return R(V,this,tr).call(this).map(e=>R(V,this,er).call(this,e))}set options(e){let t=R(V,this,tr).call(this),n=new Set(e.map(e=>String(e.value)));for(let e of t)n.has(R(V,this,lr).call(this,e))||e.remove();let r=[],i=R(V,this,rr).call(this)??R(V,this,or).call(this);for(let t of e){let e=R(V,this,nr).call(this,String(t.value));e||(e=R(V,this,Qn).call(this,t),r.push(e)),R(V,this,$n).call(this,e,t),i?i.after(e):this.prepend(e),i=e}if(R(V,this,ar).call(this)&&R(V,this,ir).call(this)?.checked){for(let e of r)R(V,this,Gn).call(this,e,!0);R(V,this,qn).call(this)}this.requestUpdate(`options`)}get value(){return R(V,this,ar).call(this)&&R(V,this,ir).call(this)?.checked?[this.allValue]:R(V,this,tr).call(this).filter(e=>R(V,this,cr).call(this,e)?.checked).map(e=>R(V,this,lr).call(this,e))}set value(e){this.allLabel&&!R(V,this,rr).call(this)&&(R(V,this,Xn).call(this),R(V,this,Zn).call(this));let t=new Set((e??[]).map(String)),n=R(V,this,ar).call(this)&&t.has(this.allValue);for(let e of R(V,this,tr).call(this)){let r=R(V,this,cr).call(this,e);r&&!r.disabled&&(r.checked=n||t.has(R(V,this,lr).call(this,e)))}let r=R(V,this,ir).call(this);r&&R(V,this,ar).call(this)&&(r.checked=n),R(V,this,qn).call(this),this.requestUpdate(`value`)}addOption(e,t){let n=R(V,this,nr).call(this,String(e.value))??R(V,this,Qn).call(this,e);R(V,this,$n).call(this,n,e);let r=R(V,this,tr).call(this).filter(e=>e!==n),i=t===void 0?null:r[t]??null,a=r.at(-1)??R(V,this,rr).call(this)??R(V,this,or).call(this);i?i.before(n):a?a.after(n):this.prepend(n),R(V,this,ar).call(this)&&R(V,this,ir).call(this)?.checked&&(R(V,this,Gn).call(this,n,!0),R(V,this,qn).call(this)),this.requestUpdate()}removeOption(e){R(V,this,nr).call(this,String(e))?.remove(),this.requestUpdate()}updateOption(e,t){let n=R(V,this,nr).call(this,String(e));n&&(R(V,this,$n).call(this,n,{...R(V,this,er).call(this,n),...t}),R(V,this,Jn).call(this),R(V,this,qn).call(this),this.requestUpdate())}constructor(){super(),F(this,V),this.name=null,this.label=null,this.disabled=!1,this.sortable=!1,this.presentation=`checkboxes`,this.allLabel=null,this.allValue=`*`,this.allMode=`single-value`,this._revision=0,this._status=``,z(this,kn,new WeakMap),z(this,An,new bn(this,{onReorder:(e,t)=>R(V,this,Wn).call(this,e,t)})),z(this,jn,null),z(this,Mn,null),z(this,Nn,e=>{let t=e.target;t instanceof HTMLInputElement&&t.type===`checkbox`&&(t===R(V,this,ir).call(this)?R(V,this,Kn).call(this,t.checked):R(V,this,qn).call(this),this.requestUpdate())}),this.addEventListener(`change`,I(Nn,this),!0);for(let e of[`options`,`value`])if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],queueMicrotask(()=>{this[e]=t})}}connectedCallback(){super.connectedCallback(),L(jn,this,new MutationObserver(()=>R(V,this,Yn).call(this))),I(jn,this).observe(this,{childList:!0,subtree:!0,characterData:!0})}disconnectedCallback(){super.disconnectedCallback(),I(jn,this)?.disconnect(),L(jn,this,null)}willUpdate(e){(e.has(`name`)||e.has(`allLabel`)||e.has(`allMode`))&&(R(V,this,Xn).call(this),R(V,this,Zn).call(this)),e.has(`disabled`)&&R(V,this,Jn).call(this),(e.has(`allMode`)||e.has(`allLabel`))&&R(V,this,qn).call(this);for(let e of R(V,this,tr).call(this))I(kn,this).has(e)||I(kn,this).set(e,`item-${On++}`),e.slot=I(kn,this).get(e);R(V,this,rr).call(this)?.setAttribute(`slot`,`all`)}updated(){I(An,this).setItems(R(V,this,zn).call(this).flatMap(e=>{let t=R(V,this,sr).call(this,e);return t?[{element:t,handle:t.querySelector(`craft-reorder-button`)}]:[]}));let e=I(Mn,this);L(Mn,this,null),e&&R(V,this,Fn).call(this,e)}render(){this._revision;let e=R(V,this,Rn).call(this),t=R(V,this,Bn).call(this),n=R(V,this,zn).call(this);return O`
      ${this.label?O`<div id="label" class="label" part="label">${this.label}</div>`:A}
      <div
        class="group"
        part="group"
        role=${this.label?`group`:A}
        aria-labelledby=${this.label?`label`:A}
      >
        <slot name="all"></slot>
        ${e.length?O`<div class="items" part="items">
                ${ln(e,e=>I(kn,this).get(e),e=>R(V,this,In).call(this,e,n))}
              </div>`:A}
        ${this.presentation===`add-menu`&&t.length&&!this.disabled?O`<craft-action-menu
                class="add"
                part="add-menu"
                ?searchable=${t.length>10}
                .actions=${()=>R(V,this,Vn).call(this)}
              >
                <craft-button
                  slot="invoker"
                  type="button"
                  size="small"
                  variant="dashed"
                >
                  <craft-icon name="plus" slot="prefix"></craft-icon>
                  ${P(`Add item`)}
                </craft-button>
              </craft-action-menu>`:A}
      </div>
      <span class="cp-visually-hidden" role="status">${this._status}</span>
      <slot hidden></slot>
    `}};async function Fn(e){let t=e();await t?.updateComplete,t?.localName===`craft-reorder-button`&&(t=t.shadowRoot?.querySelector(`craft-button`)??t,await t.updateComplete),t?.focus()}function In(e,t){let n=I(kn,this).get(e),r=t.indexOf(e),i=r!==-1,a=i&&I(An,this).draggingIndex===r,o=I(An,this).dropIndex,s=R(V,this,er).call(this,e),c=this.presentation===`add-menu`;return O`<div
      class="row ${a?`row--dragging`:``}"
      part="row"
      data-key=${n}
      data-drop=${o===r?`before`:o===r+1&&r===t.length-1?`after`:A}
    >
      ${this.sortable?O`<craft-reorder-button
              class="handle"
              position=${R(V,this,Ln).call(this,r,t.length)}
              ?disabled=${!i||t.length<2}
              @craft-reorder=${e=>R(V,this,Wn).call(this,r,r+(e.detail.direction===`up`?-1:1),!0)}
            ></craft-reorder-button>`:A}
      ${c?O`<span class="row__label">
                ${s.labelHtml===void 0?s.label:v(s.labelHtml)}
                ${s.info?O`<span class="row__info"
                        >${v(s.info)}</span
                      >`:A}
              </span>
              ${!s.disabled&&!this.disabled?O`<craft-button
                      class="remove"
                      type="button"
                      icon="xmark"
                      size="small"
                      variant="plain"
                      aria-label=${P(`Remove {name}`,{name:s.label})}
                      @click=${()=>R(V,this,Un).call(this,e)}
                    ></craft-button>`:A}`:O`<slot name=${n}></slot>`}
    </div>`}function Ln(e,t){return t<2?`only`:e<=0?`first`:e===t-1?`last`:`middle`}function Rn(){let e=R(V,this,tr).call(this);return this.presentation===`add-menu`?R(V,this,ir).call(this)?.checked?[]:e.filter(e=>R(V,this,cr).call(this,e)?.checked):e}function zn(){return!this.sortable||this.disabled?[]:R(V,this,Rn).call(this).filter(e=>!R(V,this,cr).call(this,e)?.disabled)}function Bn(){return R(V,this,ir).call(this)?.checked?[]:R(V,this,tr).call(this).filter(e=>{let t=R(V,this,cr).call(this,e);return t&&!t.checked&&!t.disabled})}function Vn(){return R(V,this,Bn).call(this).map(e=>({label:R(V,this,ur).call(this,e),onClick:()=>R(V,this,Hn).call(this,e)}))}function Hn(e){let t=R(V,this,Rn).call(this).at(-1);t&&t!==e&&t.after(e),R(V,this,Gn).call(this,e,!0,!0),this._status=P(`Added {name}`,{name:R(V,this,ur).call(this,e)}),R(V,this,Bn).call(this).length||L(Mn,this,()=>R(V,this,sr).call(this,e)?.querySelector(`.remove`))}function Un(e){let t=R(V,this,Rn).call(this),n=t.indexOf(e),r=[...t.slice(n+1),...t.slice(0,n).reverse()].find(e=>!R(V,this,cr).call(this,e)?.disabled);R(V,this,Gn).call(this,e,!1,!0),this._status=P(`Removed {name}`,{name:R(V,this,ur).call(this,e)}),L(Mn,this,()=>(r&&R(V,this,sr).call(this,r)?.querySelector(`.remove`))??this.renderRoot.querySelector(`.add craft-button[slot="invoker"]`))}function Wn(e,t,n=!1){let r=R(V,this,zn).call(this),i=r[e],a=r[t];i&&a&&i!==a&&(t>e?a.after(i):a.before(i),this._status=P(`Moved {name} to position {position}`,{name:R(V,this,ur).call(this,i),position:t+1}),n&&L(Mn,this,()=>R(V,this,sr).call(this,i)?.querySelector(`craft-reorder-button`)),this.requestUpdate(),this.dispatchEvent(new CustomEvent(`craft-order-change`,{bubbles:!0,composed:!0,detail:{value:R(V,this,lr).call(this,i),index:t}})),Kt(this))}function Gn(e,t,n=!1){let r=R(V,this,cr).call(this,e);r&&r.checked!==t&&(r.checked=t,n&&Kt(r))}function Kn(e){for(let t of R(V,this,tr).call(this))R(V,this,cr).call(this,t)?.disabled||R(V,this,Gn).call(this,t,e);R(V,this,qn).call(this)}function qn(){let e=R(V,this,rr).call(this),t=R(V,this,ir).call(this),n=R(V,this,tr).call(this).filter(e=>!R(V,this,cr).call(this,e)?.disabled),r=n.filter(e=>R(V,this,cr).call(this,e)?.checked).length,i=R(V,this,ar).call(this)&&n.length===0;if(e&&t&&!i){t.checked=n.length>0&&r===n.length&&(t.checked||!R(V,this,ar).call(this));let i=e.querySelector(`craft-checkbox`);i&&(i.indeterminate=r>0&&!t.checked)}let a=R(V,this,ar).call(this)&&!!t?.checked;for(let e of R(V,this,tr).call(this)){let t=R(V,this,cr).call(this,e);t&&(a?t.name&&(t.dataset[En]=t.name,t.removeAttribute(`name`)):t.dataset[En]!==void 0&&(t.name=t.dataset[En],delete t.dataset[En]))}}function Jn(){for(let e of this.querySelectorAll(`:scope > .cp-checkbox-select__item input[type="checkbox"]`))this.disabled&&!e.disabled?(e.disabled=!0,e.dataset[Dn]=``):!this.disabled&&e.dataset[Dn]!==void 0&&(e.disabled=!1,delete e.dataset[Dn])}function Yn(){this._revision++}function Xn(){let e=R(V,this,or).call(this);if(!this.name){e?.remove();return}if(e){e.name=this.name;return}let t=document.createElement(`input`);t.type=`hidden`,t.name=this.name,t.value=``,t.dataset.empty=``,this.prepend(t)}function Zn(){let e=R(V,this,rr).call(this);if(!this.allLabel){e?.remove();return}let t=e??R(V,this,Qn).call(this,{value:this.allValue,label:this.allLabel});t.classList.add(`all`);let n=R(V,this,cr).call(this,t);n.value=this.allValue,e||(t.dataset.generated=``),t.dataset.generated!==void 0&&(this.allMode===`single-value`&&this.name?n.name=`${this.name}[]`:n.removeAttribute(`name`));let r=t.querySelector(`label`);if(r&&r.textContent!==this.allLabel&&(r.textContent=this.allLabel),!e){let e=R(V,this,or).call(this);e?e.after(t):this.prepend(t)}}function Qn(e){let t=`${this.id||`checkbox-select`}-${On++}`,n=document.createElement(`div`);n.className=`cp-checkbox-select__item`;let r=document.createElement(`craft-checkbox`),i=document.createElement(`input`);i.type=`checkbox`,i.className=`checkbox`,i.slot=`input`,i.id=t,i.value=String(e.value),this.name&&(i.name=`${this.name}[]`);let a=document.createElement(`label`);return a.slot=`label`,a.htmlFor=t,a.id=`${t}-label`,r.append(i,a),n.append(r),n}function $n(e,t){let n=R(V,this,cr).call(this,e),r=e.querySelector(`craft-checkbox > label`);n&&(t.checked!==void 0&&(n.checked=t.checked),t.disabled!==void 0&&(n.disabled=t.disabled,delete n.dataset[Dn])),r&&(t.labelHtml===void 0?r.textContent!==t.label&&(r.textContent=t.label):r.innerHTML!==t.labelHtml&&(r.innerHTML=t.labelHtml),r.dataset.label=t.label);let i=e.querySelector(`craft-checkbox`),a=i?.querySelector(`:scope > [slot="help-text"][data-info]`);t.info?(a||(a=document.createElement(`div`),a.slot=`help-text`,a.dataset.info=``,i?.append(a)),a.innerHTML!==t.info&&(a.innerHTML=t.info)):a?.remove()}function er(e){let t=R(V,this,cr).call(this,e),n=e.querySelector(`craft-checkbox > label, :scope > label`),r=e.querySelector(`[slot="help-text"][data-info]`);return{value:R(V,this,lr).call(this,e),label:R(V,this,ur).call(this,e),...n?.children.length?{labelHtml:n.innerHTML}:{},...r?{info:r.innerHTML}:{},checked:!!t?.checked,disabled:!!t?.disabled&&t.dataset[Dn]===void 0}}function tr(){return Array.from(this.querySelectorAll(`:scope > .cp-checkbox-select__item`)).filter(e=>!e.classList.contains(`all`))}function nr(e){return R(V,this,tr).call(this).find(t=>R(V,this,lr).call(this,t)===e)}function rr(){return this.querySelector(`:scope > .cp-checkbox-select__item.all`)}function ir(){let e=R(V,this,rr).call(this);return e?R(V,this,cr).call(this,e):null}function ar(){return!!R(V,this,rr).call(this)&&this.allMode===`single-value`}function or(){return this.querySelector(`:scope > input[type="hidden"][data-empty]`)}function sr(e){let t=I(kn,this).get(e);return t?this.renderRoot.querySelector(`.row[data-key="${t}"]`):null}function cr(e){return e.querySelector(`input[type="checkbox"]`)}function lr(e){let t=R(V,this,cr).call(this,e);return t?.getAttribute(`value`)??t?.value??``}function ur(e){let t=e.querySelector(`craft-checkbox > label, :scope > label`);return t?.dataset.label??t?.textContent?.trim()??``}Pn.styles=[Tn],D([j()],Pn.prototype,`name`,void 0),D([j()],Pn.prototype,`label`,void 0),D([j({type:Boolean,reflect:!0})],Pn.prototype,`disabled`,void 0),D([j({type:Boolean,reflect:!0})],Pn.prototype,`sortable`,void 0),D([j({reflect:!0})],Pn.prototype,`presentation`,void 0),D([j({attribute:`all-label`})],Pn.prototype,`allLabel`,void 0),D([j({attribute:`all-value`})],Pn.prototype,`allValue`,void 0),D([j({attribute:`all-mode`,reflect:!0})],Pn.prototype,`allMode`,void 0),D([N()],Pn.prototype,`_revision`,void 0),D([N()],Pn.prototype,`_status`,void 0),customElements.get(`craft-checkbox-select`)||customElements.define(`craft-checkbox-select`,Pn);var dr=k`
  /*
   * A label link is decorated like any other link. ::slotted() only reaches a
   * link slotted straight into the chip; one nested a level down (inside a
   * craft-truncate, as element chips render it) gets the same treatment
   * through the custom properties, which it inherits and craft-truncate
   * applies to its own slotted links.
   */
  :host {
    display: contents;
    --c-truncate-link-decoration: var(--c-link-decoration);
    --c-truncate-link-hover-decoration: var(--c-link-decoration-hover);
  }

  /*
   * On a colored chip a blue link would clash with the fill, so links take the
   * chip's text color, and are underlined so they still stand apart from it.
   * Neutral chips keep the default link styling (a black chip's contents take
   * the dark theme's). A plain chip has no fill to clash with, so it keeps the
   * default link styling too. Set on the host, so the truncate properties
   * above resolve to them too.
   */
  :host([variant]:not([appearance~='plain'])),
  ${Be(`:not([appearance~='plain'])`)} {
    --c-text-link: currentColor;
    --c-link-decoration: underline;
    --c-link-decoration-hover: none;
  }

  /* Base */

  /*
   * --_chip-gap separates the parts and insets the first one, and stays the
   * same at every size; --_chip-spacing insets the last part and the block
   * edges, and grows with the size. A status sits closer to its label.
   */
  .cp-chip {
    --_chip-spacing: 0.25em;
    --_chip-gap: var(--c-chip-gap, var(--c-spacing-md));
    --_chip-status-gap: calc(var(--_chip-gap) * 0.75);
    /* Whole pixels, so a chip is never a fraction of a pixel tall: the
       remainder would round onto one side, leaving uneven space above and
       below its parts, and shift everything after it off the pixel grid. */
    --_chip-block-padding: round(calc(var(--_chip-spacing) / 2), 1px);
    --_thumb-size: calc(30rem / 16);
    --_radius: var(--c-radius-md);
    --_border-width: var(--c-chip-border-width, 1px);
    /* Sized to its content, but never wider than its parent: the label
       truncates instead. */
    box-sizing: border-box;
    min-width: 0;
    max-width: 100%;
    /* Whatever leads the chip sits as far in as the parts are apart, at every
       size; a thumbnail is the exception, below. */
    padding-block: 0;
    padding-inline: var(--_chip-gap) var(--_chip-spacing);
    display: inline-flex;
    /* Centered on the line, rather than sitting on its baseline: an inline
       flex box's baseline comes from its first item, which for a thumbnail
       is the image's bottom edge, lifting the chip above the text's
       descenders. */
    vertical-align: middle;
    gap: var(--_chip-gap);
    border-radius: var(--_radius);
    align-items: center;
    box-shadow: var(--c-chip-shadow, var(--c-shadow-xs));
    background-color: var(--c-chip-fill, var(--c-surface-raised));

    border-width: var(--_border-width);
    border-style: var(--c-chip-border-style, solid);
    overflow: clip;
  }

  /* The label clips for its ellipsis, so a label link's ring is drawn on the chip and its own is turned off. */
  :host([data-link-focus-visible]) {
    --c-focus-outline-style: none;
  }

  :host([data-link-focus-visible]) .cp-chip {
    outline: var(--c-focus-outline-width) solid var(--c-color-focus-outline);
    outline-offset: var(--c-focus-outline-offset);
  }

  :host([full-width]) .cp-chip {
    display: flex;
    flex: 1 1 auto;
  }

  /* Sizes */

  .cp-chip--small {
    --_chip-spacing: 0.25em;
  }

  /* As tall as a small suffix button, so adding one doesn't change the
     chip's height. */
  .cp-chip--small .cp-chip__body {
    min-height: var(--c-size-control-sm);
  }

  /* Medium and large are as tall as a button of the same size, so the two
     line up side by side. */
  .cp-chip--medium {
    --_chip-spacing: 0.5em;
    --_thumb-size: var(--c-size-control-md);
    min-height: var(--c-size-control-md);
  }

  /* Outside the plain appearance, small chips are as tall as a medium
     button, thumbnail included: it's inset by the border and the padding it
     keeps from the chip's edges. */
  .cp-chip--small:not(.cp-chip--plain) {
    --_thumb-size: calc(
      var(--c-size-control-md) - var(--_border-width) * 2 -
        var(--_chip-block-padding) * 2
    );
    min-height: var(--c-size-control-md);
  }

  .cp-chip--xsmall {
    --_thumb-size: calc(
      var(--c-size-control-sm) - var(--_border-width) * 2 -
        var(--_chip-block-padding) * 2
    );
    min-height: var(--c-size-control-sm);
    font-size: var(--c-text-sm);
  }

  .cp-chip--large {
    --_chip-spacing: 1em;
    --_thumb-size: calc(40rem / 16);
    min-height: var(--c-size-control-lg);
  }

  /* Thumbnail sizes, overriding the one the chip's size gives it: two
     classes, so they win over the sizes' own. sm keeps the thumbnail a small
     chip gives it. From lg, the corners grow along with the thumbnail. */
  .cp-chip.cp-chip--thumb-md {
    --_thumb-size: calc(60rem / 16);
  }

  .cp-chip.cp-chip--thumb-lg {
    --_thumb-size: calc(120rem / 16);
  }

  .cp-chip.cp-chip--thumb-xl {
    --_thumb-size: calc(180rem / 16);
  }

  .cp-chip.cp-chip--thumb-2xl {
    --_thumb-size: calc(240rem / 16);
  }

  .cp-chip.cp-chip--thumb-lg,
  .cp-chip.cp-chip--thumb-xl,
  .cp-chip.cp-chip--thumb-2xl {
    --_radius: var(--c-radius-lg);
  }

  .cp-chip.cp-chip--rounded {
    --_radius: var(--c-radius-full);
  }

  /* Alignment */

  .cp-chip--align-start {
    align-items: start;
  }

  .cp-chip--align-end {
    align-items: end;
  }

  .cp-chip--align-start .cp-chip__main {
    align-items: start;
  }

  .cp-chip--align-end .cp-chip__main {
    align-items: end;
  }

  /*
   * Off-center, the prefix and status are as tall as one line of the label
   * plus the label's block padding, so an icon or status centers against the
   * first (or last) line instead of sitting flush with the chip's edge.
   */
  .cp-chip--align-start :is(.cp-chip__prefix, .cp-chip__status),
  .cp-chip--align-end :is(.cp-chip__prefix, .cp-chip__status) {
    min-height: calc(1lh + var(--_chip-block-padding) * 2);
  }

  /* Prefix */

  /* Only the label gives way when the chip is too narrow. */
  .cp-chip__select,
  .cp-chip__prefix,
  .cp-chip__status,
  .cp-chip__suffix {
    flex: none;
  }

  .cp-chip__prefix {
    position: relative;
    display: flex;
    align-items: center;
    flex-direction: row;
    flex-wrap: nowrap;
    gap: var(--_chip-gap);
  }

  /* Clicking a selectable chip selects it, so its label doesn't get a text
     cursor, as if it were text to select. Links within it keep theirs. */
  .cp-chip--selectable {
    cursor: default;
  }

  /* The gap spaces the checkbox, so the browser's default margins would
     double up with it. */
  .cp-chip__select {
    margin: 0;
  }

  /* The checkbox lives in the shadow root, out of reach of the global
     craft-checkbox styles, so it's drawn the same way here. On a colored chip
     it takes the chip's text color, like the chip's other controls, and once
     checked the mark is cut out of the fill, so the chip shows through. */
  .cp-chip__select {
    appearance: none;
    flex-shrink: 0;
    box-sizing: border-box;
    width: var(--c-chip-checkbox-size, calc(14rem / 16));
    height: var(--c-chip-checkbox-size, calc(14rem / 16));
    border: var(--c-form-control-border-width, 1px)
      var(--c-form-control-border-style, solid) currentColor;
    border-radius: var(--c-checkbox-radius, var(--c-radius-sm));
    background-color: transparent;
    color: inherit;
    cursor: pointer;
  }

  .cp-chip__select:checked {
    border-color: transparent;
    background-color: currentColor;
    mask:
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' version='1.1' viewBox='0 0 255.8 234.9'%3E%3Cpath d='M245.9,4.6c-10.7-7.8-25.7-5.4-33.5,5.3l-119.4,164.2-52.1-52.1c-9.4-9.4-24.6-9.4-33.9,0-9.3,9.4-9.4,24.6,0,33.9l72,72c5,5,11.8,7.5,18.8,7s13.4-4.1,17.5-9.8L251.2,38.1c7.8-10.7,5.4-25.7-5.3-33.5Z'/%3E%3C/svg%3E")
        center / 65% no-repeat exclude,
      linear-gradient(#000 0 0);
  }

  .cp-chip__select:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  :host(:is([data-color='white'], :not([data-color]))) .cp-chip__select {
    border-color: var(--c-form-control-border-color);
    background-color: var(--c-input-fill);
  }

  :host(:is([data-color='white'], :not([data-color])))
    .cp-chip__select:checked {
    border-color: transparent;
    background-color: var(--c-color-accent-fill-loud);
  }

  @media (forced-colors: active) {
    .cp-chip__select,
    :host(:is([data-color='white'], :not([data-color]))) .cp-chip__select {
      appearance: auto;
      mask: none;
      border: revert;
      background: revert;
    }
  }

  .cp-chip__status,
  .cp-chip__icon {
    display: inline-flex;
    align-items: center;
  }

  /* An icon's box is wider than most glyphs so icons line up in a column; in
     a chip that would add to the gap, so the box hugs the glyph instead. */
  .cp-chip__icon craft-icon,
  .cp-chip__icon::slotted(craft-icon) {
    width: auto;
  }

  /* As wide as a status dot (craft-indicator's \`md\` size plus its border),
     so a wider status, like the draft icon, overflows evenly and lines up
     with the dots. */
  ::slotted([slot='status']) {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    inline-size: calc(0.6em + 2px);
  }

  /* A status, such as the draft icon, isn't the chip's own: only its icon
     takes the chip's color. A solid fill keeps its contrasting text color. */
  :host(:not([appearance~='solid'])) ::slotted([slot='status']) {
    color: var(--c-text-default);
  }

  .cp-chip__thumbnail {
    --c-thumbnail-size: var(--_thumb-size);
    /* Concentric with the chip's corner: inset by the border and padding,
       the corner shrinks by as much, though never to a square. */
    --c-thumbnail-image-radius: max(
      2px,
      calc(var(--_radius) - var(--_border-width) - var(--_chip-block-padding))
    );
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    width: var(--_thumb-size);
    aspect-ratio: 1;
    padding-block: var(--_chip-block-padding);
  }

  /* A thumbnail or custom prefix content fills more of the chip's height, so
     leading the chip it sits as far in as it does from the top and bottom. */
  .cp-chip--leads-with-thumbnail,
  .cp-chip--leads-with-prefix {
    padding-inline-start: var(--_chip-block-padding);
  }

  /*
   * An image slotted straight in has no craft-thumbnail around it to size it,
   * so it would render at its natural size and spill out of the prefix.
   */
  .cp-chip__thumbnail::slotted(img),
  .cp-chip__thumbnail::slotted(svg) {
    flex: none;
    inline-size: var(--c-thumbnail-size);
    block-size: var(--c-thumbnail-size);
    object-fit: cover;
    border-radius: var(--c-thumbnail-image-radius);
  }

  /* Body */

  .cp-chip__main {
    display: flex;
    align-items: center;
    gap: var(--_chip-status-gap);
    flex: 1 1 auto;
    min-width: 0;
  }

  .cp-chip__body {
    padding-block: var(--_chip-block-padding);
    display: flex;
    gap: var(--c-spacing-sm);
    align-items: center;
    flex-direction: row;
    flex-wrap: nowrap;
    flex: 1 1 auto;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Ending the chip, the label leaves as much room as a suffix button does. */
  .cp-chip__main:last-child {
    padding-inline-end: var(--_chip-spacing);
  }

  .cp-chip__body::slotted(a) {
    text-decoration-line: var(--c-link-decoration);
  }

  /* A label in a link or a span is a flex item of the body, which the
     body's own ellipsis doesn't reach, so it truncates itself. */
  .cp-chip__body::slotted(a),
  .cp-chip__body::slotted(span) {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .cp-chip__body::slotted(a:hover) {
    text-decoration-line: var(--c-link-decoration-hover);
  }

  /* Suffix */

  .cp-chip__suffix {
    margin-inline-start: calc(var(--c-spacing) * 1.5 - var(--_chip-gap));
    padding-block: var(--_chip-block-padding);
    display: flex;
    flex-direction: column;
  }

  /*
   * Stacked: the prefix sits above the label, both centered, for a tile in a
   * grid. The checkbox and suffix share a row along the top, so reaching for
   * one never lands on the thumbnail. Grid areas place each part, so a part
   * that isn't rendered leaves its cell empty rather than shifting the rest.
   */
  .cp-chip--stacked {
    display: inline-grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'prefix prefix prefix'
      'main main main';
    justify-items: center;
    row-gap: var(--_chip-block-padding);
    padding: var(--_chip-block-padding);
  }

  :host([full-width]) .cp-chip--stacked {
    display: grid;
  }

  :host([full-width][prefix-placement='block-start']) {
    display: block;
    flex: 1 1 auto;
    container: chip / inline-size;
  }

  /* Conditions can't read var(), so 18px is a large chip's padding and border on both sides. */
  @container chip (inline-size < calc(240rem / 16 + 18px)) {
    .cp-chip--stacked.cp-chip--thumb-2xl {
      --_thumb-size: calc(180rem / 16);
    }
  }

  @container chip (inline-size < calc(180rem / 16 + 18px)) {
    .cp-chip--stacked:is(.cp-chip--thumb-2xl, .cp-chip--thumb-xl) {
      --_thumb-size: calc(120rem / 16);
    }
  }

  @container chip (inline-size < calc(120rem / 16 + 18px)) {
    .cp-chip--stacked:is(
      .cp-chip--thumb-2xl,
      .cp-chip--thumb-xl,
      .cp-chip--thumb-lg
    ) {
      --_thumb-size: calc(60rem / 16);
    }
  }

  .cp-chip--stacked.cp-chip--has-header {
    grid-template-areas:
      'select . suffix'
      'prefix prefix prefix'
      'main main main';
  }

  .cp-chip--stacked .cp-chip__select {
    grid-area: select;
    justify-self: start;
  }

  /* The header row is as tall as a checkbox, with or without one, so a
     checkbox sits as far from the top as from the side, and a taller suffix
     centers on it, spilling evenly into the padding above and the gap below. */
  .cp-chip--stacked.cp-chip--has-header {
    grid-template-rows: var(--c-chip-checkbox-size, calc(14rem / 16)) auto auto;
  }

  /* The rows are spaced by the chip's padding and row gap alone, so the
     parts drop the block padding that insets them in an inline chip. */
  .cp-chip--stacked :is(.cp-chip__thumbnail, .cp-chip__body, .cp-chip__suffix) {
    padding-block: 0;
  }

  .cp-chip--stacked .cp-chip__prefix {
    grid-area: prefix;
  }

  /* Clear of the chip's edges, the thumbnail's corners aren't concentric
     with the chip's, so they keep a radius of their own. */
  .cp-chip--stacked .cp-chip__thumbnail {
    --c-thumbnail-image-radius: var(--c-radius-md);
  }

  .cp-chip--stacked .cp-chip__main {
    grid-area: main;
    justify-self: stretch;
    justify-content: center;
    padding-inline-end: 0;
  }

  .cp-chip--stacked .cp-chip__body {
    flex-grow: 0;
  }

  .cp-chip--stacked .cp-chip__suffix {
    grid-area: suffix;
    justify-self: end;
    align-self: center;
    margin-inline-start: 0;
  }

  /*
   * Appearance tiers, mirroring craft-callout so the two read at the same
   * intensity for a given variant. The variant remaps the generic
   * --c-color-* tokens; each tier below picks which loudness of them to use.
   */
  :host([appearance~='solid']) .cp-chip {
    background-color: var(--c-color-fill-loud);
    border-color: var(--c-color-border-loud);
    color: var(--c-color-on-loud);
  }

  :host([appearance~='fill']) .cp-chip {
    background-color: var(--c-color-fill-normal);
    border-color: transparent;
    color: var(--c-color-on-normal);
  }

  :host([appearance~='outline-fill']) .cp-chip {
    background-color: var(--c-color-fill-normal);
    border-color: var(--c-color-border-normal);
    color: var(--c-color-on-normal);
  }

  :host([appearance~='outline']) .cp-chip {
    background-color: transparent;
    border-color: var(--c-color-border-quiet);
    color: var(--c-color-on-quiet);
  }

  /* A plain chip has no fill or border for its color to show on, so its
     label takes the default text color. Only its icon takes the chip's color
     (a status, such as the draft icon, isn't the chip's own; see above). */
  :host([appearance~='plain']) .cp-chip {
    background-color: transparent;
    border-color: transparent;
    color: var(--c-chip-text, var(--c-text-default));
  }

  :host([appearance~='plain']) .cp-chip__icon {
    color: var(--c-color-on-quiet);
  }

  /*
   * Without a color, a chip has no fill of its own: its border and text come
   * from the colors around it, so in a colored card it takes the card's
   * color, and elsewhere the neutral ones.
   */
  :host(:not([data-color]):not([selected])[appearance~='fill']) .cp-chip,
  :host(:not([data-color]):not([selected])[appearance~='outline-fill'])
    .cp-chip,
  :host(:not([data-color]):not([selected])[appearance~='outline']) .cp-chip {
    background-color: transparent;
    border-color: var(--c-color-border-quiet);
    color: var(--c-chip-text, var(--c-text-default));
  }

  /*
   * White chips take the theme-aware raised surface, its border, and the
   * default text color, rather than white's static colors, which stay light in
   * dark mode. Scoped to the two filled tiers so outline and plain stay
   * transparent.
   *
   * The palette is repointed too, for controls that inherit it, like the
   * action menu's button, whose hover tints from --c-color-fill-quiet.
   *
   * The fill is a surface of its own, so the default text color and the
   * status dot's ring are the page's again, rather than ones a surrounding
   * surface set for itself, such as a highlighted craft-option.
   */
  :host([data-color='white'][appearance~='fill']:not([selected])) .cp-chip,
  :host([data-color='white'][appearance~='outline-fill']:not([selected]))
    .cp-chip {
    --c-text-default: var(--color-slate-900);
    --c-indicator-ring: initial;
    --c-color-fill-quiet: var(--c-chip-fill, var(--c-surface-white));
    --c-color-on-quiet: var(--c-chip-text, var(--c-text-default));
    background-color: var(--c-chip-fill, var(--c-surface-white));
    border-color: var(--c-chip-border-color, var(--c-border-raised));
    color: var(--c-chip-text, var(--c-text-default));
  }

  :host([data-color='white'][appearance~='outline']) .cp-chip,
  :host([data-color='white'][appearance~='plain']) .cp-chip {
    --c-color-fill-quiet: transparent;
    --c-color-on-quiet: var(--c-chip-text, var(--c-text-default));
    color: var(--c-chip-text, var(--c-text-default));
  }

  /* Plain: no chrome, so no padding, border, or shadow either. */
  .cp-chip--plain {
    padding-block: 0;
    padding-inline: 0;
    --_border-width: 0px;
    box-shadow: none;
    /* The border's stand-in, drawn inside the edge so it takes no space.
       Invisible, except in forced colors, where it gives the chip an edge. */
    outline: 1px solid transparent;
    outline-offset: -1px;
  }

  /* Over the inset a leading thumbnail would otherwise get, too. */
  .cp-chip--plain.cp-chip--leads-with-thumbnail,
  .cp-chip--plain.cp-chip--leads-with-prefix {
    padding-inline-start: 0;
  }

  .cp-chip--plain .cp-chip__main:last-child {
    padding-inline-end: 0;
  }

  .cp-chip--plain .cp-chip__thumbnail,
  .cp-chip--plain .cp-chip__body,
  .cp-chip--plain .cp-chip__suffix {
    padding-block: 0;
  }

  /* With no padding, the thumbnail's corner is the chip's. */
  .cp-chip--plain .cp-chip__thumbnail {
    --c-thumbnail-image-radius: var(--_radius);
  }

  /*
   * Selected state: the accent fill of a selected thumbnail tile in the
   * element index, with a stronger border, like a selected card's, so the
   * selection stands out from the chips around it.
   *
   * Last in the file so it wins over the appearance tiers of equal
   * specificity: a selected chip stays legible as selected even when it is plain.
   */
  :host([selected]) .cp-chip {
    --c-color-fill-quiet: var(--c-color-accent-fill-quiet);
    background-color: var(--c-color-accent-fill-quiet);
    border-color: var(--c-color-accent-border-normal);
  }

  /* A plain chip has no border to color, so its outline takes the color. */
  :host([selected]) .cp-chip--plain {
    outline-color: var(--c-color-accent-border-normal);
  }

  /*
   * A filled colored chip takes the subtler look of a card's body: a wash of
   * its color's quiet fill, and its quiet border and text. Selected, it takes
   * its color's normal fill, border, and text instead, rather than the accent
   * color. Black, like white, is the same in both themes, so a wash
   * of it would leave its light text unreadable; it keeps its own look.
   */
  :host(
      [data-color]:not([data-color='white'], [data-color='black']):not(
          [selected]
        )[appearance~='fill']
    )
    .cp-chip,
  :host(
      [data-color]:not([data-color='white'], [data-color='black']):not(
          [selected]
        )[appearance~='outline-fill']
    )
    .cp-chip {
    background-color: color-mix(var(--c-color-fill-quiet), transparent 70%);
    color: var(--c-color-on-quiet);
  }

  :host(
      [data-color]:not([data-color='white'], [data-color='black']):not(
          [selected]
        )[appearance~='outline-fill']
    )
    .cp-chip {
    border-color: var(--c-color-border-quiet);
  }

  :host(
      [data-color]:not(
          [data-color='white'],
          [data-color='black']
        )[selected][appearance~='fill']
    )
    .cp-chip,
  :host(
      [data-color]:not(
          [data-color='white']
        )[selected][appearance~='outline-fill']
    )
    .cp-chip {
    /* Controls that tint from these, like the move button, take the chip's
       own color rather than the accent repointing above, with a stronger
       hover and press so they stand out from the fill. */
    --c-color-fill-quiet: var(--c-color-fill-normal);
    --c-color-mix-hover: currentColor 20%;
    --c-color-mix-active: currentColor 30%;
    background-color: var(--c-color-fill-normal);
    border-color: var(--c-color-border-normal);
    color: var(--c-color-on-normal);
  }
`;Object.values({Sm:`sm`,Md:`md`,Lg:`lg`,Xl:`xl`,"2xl":`2xl`});var fr={sm:et.Small,md:et.Medium,lg:et.Large,xl:et.Large,"2xl":et.Large},pr={InlineStart:`inline-start`,BlockStart:`block-start`},mr=new WeakSet,hr=new WeakMap,gr=new WeakMap,_r=new WeakMap,vr=new WeakMap,yr=new WeakMap,br=class extends M{constructor(...e){super(...e),F(this,mr),this.size=null,this.thumbSize=null,this.prefixPlacement=pr.InlineStart,this.variant=null,this.appearance=ue.OutlineFill,this.alignItems=`center`,this.icon=null,this.showStatus=!1,this.showThumb=!1,this.selectable=!1,this.fullWidth=!1,this.rounded=!1,this.selected=!1,this.selectLabel=null,this.selectDisabled=!1,z(this,hr,!1),z(this,gr,new Me),z(this,_r,new x(this,{characterData:!0,onChange:()=>{R(mr,this,Sr).call(this),R(mr,this,Cr).call(this)}})),z(this,vr,e=>{let t=e.target,n=t.closest(`craft-chip > *`)?.matches(`:not([slot]), [slot=""]`);this.toggleAttribute(`data-link-focus-visible`,t!==this&&!!n&&t.matches(`a[href]:focus-visible`))}),z(this,yr,()=>{this.removeAttribute(`data-link-focus-visible`)})}renderSelect(){return O`<input
      type="checkbox"
      class="cp-chip__select"
      part="select"
      .checked=${this.selected}
      ?disabled=${this.selectDisabled}
      aria-label=${this.selectLabel??P(`Select`)}
      @click=${R(mr,this,wr)}
      @mousedown=${R(mr,this,Tr)}
      @mouseup=${R(mr,this,Tr)}
      @change=${R(mr,this,Er)}
    />`}renderPrefix(e){return O`<div class="cp-chip__prefix">
      ${e.prefix?O`<slot name="prefix" part="prefix"></slot>`:A}
      ${e.thumbnail?O`<slot
              class="cp-chip__thumbnail"
              name="thumbnail"
              part="thumbnail"
            ></slot>`:A}
      ${e.icon?O`<slot class="cp-chip__icon" name="icon" part="icon"
              >${this.icon?O`<craft-icon name="${this.icon}"></craft-icon>`:A}</slot
            >`:A}
    </div>`}renderMain(e){return O`<div class="cp-chip__main">
      ${e.status?O`<slot
              class="cp-chip__status"
              name="status"
              part="status"
            ></slot>`:A}
      ${e.body?O`<slot class="cp-chip__body" part="body"></slot>`:A}
    </div>`}connectedCallback(){super.connectedCallback(),this.addEventListener(`focusin`,I(vr,this)),this.addEventListener(`focusout`,I(yr,this)),this.hasUpdated&&(L(gr,this,new Me),I(gr,this).load(this))}disconnectedCallback(){this.removeEventListener(`focusin`,I(vr,this)),this.removeEventListener(`focusout`,I(yr,this)),I(gr,this).destroy(),super.disconnectedCallback()}firstUpdated(e){super.firstUpdated(e),I(gr,this).load(this)}updated(e){super.updated(e),e.has(`rounded`)&&R(mr,this,Cr).call(this)}render(){let e=R(mr,this,Or).call(this),t=e.prefix||e.thumbnail||e.icon;return O`
      <div
        part="chip"
        class="${i({"cp-chip":!0,"cp-chip--xsmall":xr.call(R(mr,this))===`xsmall`,"cp-chip--small":xr.call(R(mr,this))===`small`,"cp-chip--medium":xr.call(R(mr,this))===`medium`,"cp-chip--large":xr.call(R(mr,this))===`large`,[`cp-chip--thumb-${this.thumbSize}`]:this.thumbSize!==null,"cp-chip--stacked":this.prefixPlacement===pr.BlockStart,"cp-chip--has-header":this.prefixPlacement===pr.BlockStart&&(this.selectable||e.suffix),"cp-chip--align-start":this.alignItems===`start`,"cp-chip--align-end":this.alignItems===`end`,"cp-chip--plain":this.appearance===ue.Plain,"cp-chip--rounded":this.rounded,"cp-chip--selectable":this.selectable,"cp-chip--show-thumb":this.showThumb,"cp-chip--show-status":this.showStatus,[`cp-chip--leads-with-${R(mr,this,kr).call(this,e)}`]:!0})}"
      >
        ${this.selectable?this.renderSelect():A}
        ${t?this.renderPrefix(e):A}
        ${e.status||e.body?this.renderMain(e):A}
        ${e.suffix?O`<slot
                name="suffix"
                class="cp-chip__suffix"
                part="suffix"
              ></slot>`:A}
      </div>
    `}};function xr(){return this.size??(this.thumbSize?fr[this.thumbSize]:null)??et.Small}function Sr(){for(let e of this.querySelectorAll(`craft-button:not([inherit])`))e.closest(`craft-chip`)===this&&e.toggleAttribute(`inherit`,!0)}function Cr(){for(let e of this.querySelectorAll(`craft-thumbnail`))e.closest(`craft-chip`)===this&&e.closest(`[slot="thumbnail"]`)&&(this.rounded?e.dataset.chipMode===void 0&&(e.dataset.chipMode=e.mode,e.mode=`crop`):e.dataset.chipMode!==void 0&&(e.mode=e.dataset.chipMode,delete e.dataset.chipMode))}function wr(e){L(hr,this,e.shiftKey),e.stopPropagation()}function Tr(e){e.stopPropagation()}function Er(e){let{checked:t}=e.target;this.selected=t,this.dispatchEvent(new CustomEvent(`craft-selection-change`,{detail:{selected:t,shiftKey:I(hr,this)},bubbles:!0,composed:!0}))}function Dr(e){return Array.from(this.childNodes).some(t=>t instanceof Element?t.slot===e&&(t.localName!==`div`||t.childElementCount!==0||t.textContent.trim()!==``):e===``&&t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!==``)}function Or(){return{prefix:R(mr,this,Dr).call(this,`prefix`),thumbnail:this.showThumb&&R(mr,this,Dr).call(this,`thumbnail`),icon:!!this.icon||R(mr,this,Dr).call(this,`icon`),status:R(mr,this,Dr).call(this,`status`),body:R(mr,this,Dr).call(this,``),suffix:R(mr,this,Dr).call(this,`suffix`)}}function kr(e){if(this.selectable)return`select`;for(let t of[`prefix`,`thumbnail`,`icon`,`status`])if(e[t])return t;return`body`}br.styles=[n,dr],D([j()],br.prototype,`size`,void 0),D([j({attribute:`thumb-size`,reflect:!0})],br.prototype,`thumbSize`,void 0),D([j({attribute:`prefix-placement`,reflect:!0})],br.prototype,`prefixPlacement`,void 0),D([j({reflect:!0})],br.prototype,`variant`,void 0),D([j({reflect:!0})],br.prototype,`appearance`,void 0),D([j({attribute:`align-items`})],br.prototype,`alignItems`,void 0),D([j()],br.prototype,`icon`,void 0),D([j({attribute:`show-status`,type:Boolean})],br.prototype,`showStatus`,void 0),D([j({attribute:`show-thumb`,type:Boolean})],br.prototype,`showThumb`,void 0),D([j({type:Boolean})],br.prototype,`selectable`,void 0),D([j({type:Boolean,reflect:!0,attribute:`full-width`})],br.prototype,`fullWidth`,void 0),D([j({type:Boolean,reflect:!0})],br.prototype,`rounded`,void 0),D([j({type:Boolean,reflect:!0})],br.prototype,`selected`,void 0),D([j({attribute:`select-label`})],br.prototype,`selectLabel`,void 0),D([j({attribute:`select-disabled`,type:Boolean})],br.prototype,`selectDisabled`,void 0),customElements.get(`craft-chip`)||customElements.define(`craft-chip`,br);var Ar=k`
  :host {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    column-gap: var(--c-spacing-sm);
    --c-option-wide-threshold: 640;
    cursor: default;
    padding-inline: var(--c-spacing-md);
    padding-block: var(--c-spacing-sm);
    font: inherit;
    border-radius: var(--c-radius-sm);
  }

  :host([hidden]) {
    display: none;
  }

  :host(:hover) {
    background-color: var(--c-color-neutral-fill-normal);
    color: var(--c-color-neutral-on-normal);
  }

  /* The loud fill is a surface of its own, like a colored card: content that
     takes the default text color, such as a plain chip's label, takes its
     text color instead, and status dots get a ring in it. */
  :host([active]) {
    background-color: var(--c-color-neutral-fill-loud);
    color: var(--c-color-neutral-on-loud);
    --c-text-default: var(--c-color-neutral-on-loud);
    --c-indicator-ring: var(--c-color-neutral-on-loud);
  }

  :host([disabled]) {
    color: var(--c-color-neutral-on-normal);
  }

  .hint {
    color: color-mix(in srgb, currentColor, transparent 25%);
    align-self: end;
    font-size: 0.8em;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* The quieter hint loses too much contrast against the hover fill */
  :host(:hover) .hint {
    color: var(--c-color-neutral-on-normal);
  }

  :host([active]) .hint {
    color: var(--c-color-neutral-on-loud);
  }

  .choice-field__label {
    display: grid;
    max-width: 100%;
  }

  .content {
    display: inline-flex;
    align-items: center;
    gap: var(--c-spacing-sm);
    min-width: 0;
  }

  @media (forced-colors: active) {
    :host([active]) {
      outline: var(--c-focus-outline-width) solid Highlight;
      outline-offset: calc(var(--c-focus-outline-width) * -1);
    }
  }

  :host([wide]) .choice-field__label {
    align-items: baseline;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,jr=new WeakMap,Mr=new WeakMap,Nr=new WeakSet,Pr=class extends M{constructor(...e){super(...e),F(this,Nr),this.value=``,z(this,jr,!1),this.active=!1,this.disabled=!1,this.hint=null,z(this,Mr,void 0)}get selected(){return I(jr,this)}set selected(e){let t=I(jr,this);L(jr,this,e),this.requestUpdate(`selected`,t),t!==e&&this.dispatchEvent(new Event(`craft-selected-change`,{bubbles:!0}))}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`option`),this.id||=ae(`option`),Ir._.observe(this)}disconnectedCallback(){super.disconnectedCallback(),Ir._.unobserve(this)}willUpdate(e){e.has(`selected`)&&this.setAttribute(`aria-selected`,String(this.selected)),e.has(`disabled`)&&this.setAttribute(`aria-disabled`,String(this.disabled))}render(){return O`
      <div class="choice-field__label">
        <span class="content"><slot></slot></span>
        ${this.hint?O`<span class="hint">${this.hint}</span>`:A}
        <slot name="suffix"></slot>
      </div>
      ${this.selected?O`<craft-icon class="check" name="check"></craft-icon>`:A}
    `}};function Fr(){return I(Mr,this)??L(Mr,this,parseInt(getComputedStyle(this).getPropertyValue(`--c-option-wide-threshold`)||`640`,10)),I(Mr,this)}Pr.styles=Ar;var Ir={_:new ResizeObserver(e=>{for(let t of e){let e=t.target,n=t.borderBoxSize?.[0]?.inlineSize??t.contentRect.width;e.toggleAttribute(`wide`,n>=R(Nr,e,Fr).call(e))}})};D([j()],Pr.prototype,`value`,void 0),D([j({type:Boolean,reflect:!0})],Pr.prototype,`selected`,null),D([j({type:Boolean,reflect:!0})],Pr.prototype,`active`,void 0),D([j({type:Boolean,reflect:!0})],Pr.prototype,`disabled`,void 0),D([j()],Pr.prototype,`hint`,void 0),customElements.get(`craft-option`)||customElements.define(`craft-option`,Pr);var Lr=k`
  :host {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--c-spacing-xs);
  }

  .label {
    padding-inline: var(--c-spacing-md);
    padding-block: var(--c-spacing-sm);
    font-size: 0.8em;
    text-transform: uppercase;
    color: var(--c-color-neutral-on-normal);
    border-block-end: 1px solid var(--c-color-neutral-border-quiet);
  }
`,Rr=class extends M{constructor(...e){super(...e),this.label=``}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`group`)}willUpdate(){this.setAttribute(`aria-label`,this.label)}render(){return O`
      <div class="label" aria-hidden="true">${this.label}</div>
      <slot></slot>
    `}};Rr.styles=Lr,D([j()],Rr.prototype,`label`,void 0),customElements.get(`craft-option-group`)||customElements.define(`craft-option-group`,Rr);var zr=k`
  :host {
    box-sizing: border-box;
    max-width: 100%;
    display: inline-flex;
    align-items: center;
    gap: var(--c-spacing-xs);
    padding: var(--c-spacing-xs);
    border-radius: var(--c-radius-sm);
    background: var(--c-color-neutral-fill-quiet);
    overflow-wrap: anywhere;
  }

  :host([removable]) {
    padding: 0;
  }

  button {
    box-sizing: border-box;
    max-width: 100%;
    display: inline-flex;
    align-items: center;
    gap: var(--c-spacing-xs);
    padding: var(--c-spacing-xs);
    border: 0;
    border-radius: inherit;
    background: transparent;
    font: inherit;
    color: inherit;
    text-align: start;
    overflow-wrap: inherit;
    cursor: pointer;
  }

  button:focus-visible {
    outline: var(--c-focus-outline-width) var(--c-focus-outline-style)
      var(--c-color-focus-outline);
    outline-offset: var(--c-focus-outline-offset);
  }
`,Br=new WeakMap,Vr=class extends M{constructor(...e){super(...e),this.removable=!1,z(this,Br,()=>{this.dispatchEvent(new CustomEvent(`craft-remove`,{bubbles:!0}))})}render(){return this.removable?O`<button
            type="button"
            aria-describedby="remove-hint"
            @click=${I(Br,this)}
          >
            <slot></slot>
            <span class="remove" aria-hidden="true">×</span>
          </button>
          <span id="remove-hint" hidden>${P(`Remove`)}</span>`:O`<slot></slot>`}};Vr.styles=zr,D([j({type:Boolean,reflect:!0})],Vr.prototype,`removable`,void 0),customElements.get(`craft-combobox-token`)||customElements.define(`craft-combobox-token`,Vr);var Hr=e=>{var t=new WeakMap,n=new WeakMap,r=new WeakMap,i=new WeakMap,a=new WeakMap;class o extends e{constructor(...e){super(...e),z(this,t,typeof this.attachInternals==`function`?this.attachInternals():void 0),z(this,n,null),z(this,r,!1),z(this,i,void 0),z(this,a,void 0),this.name=``,this.disabled=!1,this._formDisabled=!1,this._formAttribute=null}_formValue(){return null}_restoreFormValue(e){}_setValidity(e={},n=``,r){I(t,this)?.setValidity?.(e,n,r)}get form(){return I(t,this)?.form??null}get validity(){return I(t,this)?.validity??{valid:!0}}get validationMessage(){return I(t,this)?.validationMessage??``}get willValidate(){return I(t,this)?.willValidate??!1}checkValidity(){return I(t,this)?.checkValidity?.()??!0}reportValidity(){return I(t,this)?.reportValidity?.()??!0}connectedCallback(){super.connectedCallback(),I(r,this)||(L(r,this,!0),L(n,this,this._formValue())),this._syncFormValue()}updated(e){super.updated(e),this._syncFormValue()}dispatchEvent(e){return(e.type===`input`||e.type===`change`)&&this._syncFormValue(),super.dispatchEvent(e)}_syncFormValue(){let e=this.name&&!this.disabled?this._formValue():null,t=this._formAttribute,n=JSON.stringify([this.name,e,t]);e===null&&!I(i,this)||n===I(a,this)&&I(i,this)?.parentNode===this||(L(a,this,n),I(i,this)||(L(i,this,document.createElement(`span`)),I(i,this).hidden=!0,I(i,this).slot=`form-value`),I(i,this).parentNode!==this&&this.append(I(i,this)),Se(Array.isArray(e)?O`<input
                type="hidden"
                name=${this.name}
                value=""
                form=${t??A}
              />${e.map(e=>O`<input
                    type="hidden"
                    name=${`${this.name}[]`}
                    form=${t??A}
                    .value=${e}
                  />`)}`:e===null?A:O`<input
                type="hidden"
                name=${this.name}
                form=${t??A}
                .value=${e}
              />`,I(i,this)))}formDisabledCallback(e){this._formDisabled=e}formResetCallback(){this._restoreFormValue(I(n,this))}}return o.formAssociated=!0,D([j({reflect:!0})],o.prototype,`name`,void 0),D([j({type:Boolean,reflect:!0})],o.prototype,`disabled`,void 0),D([N()],o.prototype,`_formDisabled`,void 0),D([j({attribute:`form`})],o.prototype,`_formAttribute`,void 0),o},Ur={name:`minWidthOfReference`,enabled:!0,phase:`beforeWrite`,requires:[`computeStyles`],fn:({state:e})=>{e.styles.popper={...e.styles.popper,minWidth:`${e.rects.reference.width}px`}}},Wr=new WeakMap,Gr=new WeakMap,Kr=class{constructor(e){this.parts=e,z(this,Wr,null),z(this,Gr,void 0)}get shown(){return I(Wr,this)!==null}show(){let e=this.parts();e&&!I(Wr,this)&&(L(Gr,this,e),g(e.layer),e.pane.style.minWidth=`${e.reference.getBoundingClientRect().width}px`,L(Wr,this,be(e.reference,e.pane,{strategy:`fixed`,placement:a(`bottom-start`,e.reference),modifiers:[...ve(0),Ur]})),I(Wr,this).forceUpdate())}hide(){I(Gr,this)&&(w(I(Gr,this).layer),I(Wr,this)?.destroy(),L(Wr,this,null),L(Gr,this,void 0))}update(){I(Wr,this)?.update()}};function qr(e){return e?[...e.querySelectorAll(`craft-option`)].filter(e=>!e.hidden):[]}function Jr(e){return e.textContent?.trim()??``}function Yr(e,t,n,{scroll:r=!0}={}){for(let n of e)n.active=n===t;t?(n?.setAttribute(`aria-activedescendant`,t.id),r&&t.scrollIntoView?.({block:`nearest`})):n?.removeAttribute(`aria-activedescendant`)}function Xr(e,t,n,{wrap:r=!0,skipDisabled:i=!1}={}){let a=i?e.filter(e=>!e.disabled||e===t):e;if(!a.length)return;let o=t?a.indexOf(t):-1;if(o===-1)return n===1?a[0]:a.at(-1);let s=o+n;return r?a[(s+a.length)%a.length]:a[Math.min(Math.max(s,0),a.length-1)]}var Zr=new WeakMap,Qr=new WeakMap,$r=class{constructor(){z(this,Zr,``),z(this,Qr,null)}match(e,t,n){if(e.key.length!==1||e.metaKey||e.ctrlKey||e.altKey||e.key===` `&&I(Zr,this)===``)return;L(Zr,this,I(Zr,this)+e.key.toLowerCase()),I(Qr,this)!==null&&clearTimeout(I(Qr,this)),L(Qr,this,setTimeout(()=>this.reset(),1e3));let r=[...I(Zr,this)].every(e=>e===I(Zr,this)[0]),i=r?I(Zr,this)[0]:I(Zr,this),a=n?t.indexOf(n):-1;return[...t.slice(a+ +!!r),...t.slice(0,a+ +!!r)].find(e=>!e.disabled&&Jr(e).toLowerCase().startsWith(i))}get typing(){return I(Zr,this)!==``}reset(){L(Zr,this,``),I(Qr,this)!==null&&(clearTimeout(I(Qr,this)),L(Qr,this,null))}},ei=k`
  ${se}

  :host {
    width: 100%;
  }

  ::slotted(.form-control) {
    ${re}
    box-sizing: border-box;
  }

  /* The dropdown sets the field's width as an inline min-width, which wins over this cap on wider fields */
  #overlay-content-node-wrapper {
    max-inline-size: min(calc(360rem / 16), calc(100vw - var(--c-spacing-lg)));
    border: 1px solid var(--c-form-control-border-color);
    border-radius: var(--c-radius-md);
    background-color: var(--c-surface-overlay);
    box-shadow: var(--c-shadow-overlay);
  }

  /* Lion gives the listbox a white background, which the overlay's own surface has to show through. */
  ::slotted([slot='listbox']) {
    background: transparent;
    display: grid;
    max-block-size: calc(200rem / 16);
    overflow: auto;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--c-spacing-xs);
    padding: var(--c-spacing-sm);
  }

  .input-group__input {
    ${ne}
  }

  :host([monospace]) .input-group__input {
    font-family: var(--c-font-mono);
    font-size: 0.9em;
  }

  .input-group__container {
    border: 0;
  }

  /*
    The chevron's padding fills the end of the field beside the clear button, so
    the whole area is a target for opening the list. It focuses the textbox, so
    it shows the textbox's cursor.
  */
  .indicator {
    position: absolute;
    inset-block: 0;
    inset-inline-end: 0;
    width: 1em;
    height: auto;
    padding-inline: calc(var(--c-input-spacing-inline) * 0.5)
      var(--c-input-spacing-inline);
  }

  :host([multiple]) .indicator {
    padding-inline-end: calc(
      var(--c-input-spacing-inline) - var(--c-spacing-xs) -
        var(--_input-border-width)
    );
  }

  :host([multiple]) .clear {
    inset-inline-end: calc(
      var(--c-input-spacing-inline) * 1.5 + 1em - var(--c-spacing-xs) -
        var(--_input-border-width)
    );
  }

  :host(:not([disabled], [readonly])) .indicator {
    cursor: text;
  }

  .clear {
    position: absolute;
    inset-block-start: 50%;
    inset-inline-end: calc(var(--c-input-spacing-inline) * 1.5 + 1em);
    transform: translateY(-50%);
  }

  .prefix {
    position: absolute;
    inset-block-start: 50%;
    inset-inline-start: var(--c-input-spacing-inline);
    transform: translateY(-50%);
    pointer-events: none;
  }

  .prefix--indicator {
    display: flex;
  }

  :host([has-prefix-icon]) ::slotted(.form-control) {
    padding-inline-start: calc(var(--c-input-spacing-inline) * 1.5 + 1em);
  }

  :host([multiple]) .input-group__input {
    ${_e}
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--c-spacing-xs);
    padding: var(--c-spacing-xs);
  }

  :host([multiple]) .input-group__input:has(.combobox__textbox:focus-within) {
    outline: var(--c-focus-outline-width) var(--c-focus-outline-style)
      var(--c-color-focus-outline);
    outline-offset: var(--c-focus-outline-offset);
  }

  /* The textbox is the .form-control here, so it carries the ring itself */
  :host(:not([multiple])) ::slotted(.form-control:focus-within) {
    outline: var(--c-focus-outline-width) var(--c-focus-outline-style)
      var(--c-color-focus-outline);
    outline-offset: var(--c-focus-outline-offset);
  }

  :host([multiple][invalid]) .input-group__input {
    border-color: var(--c-color-danger-border-loud);
  }

  .combobox__textbox {
    position: relative;
    flex: 1;
    min-width: 0;
  }

  :host([multiple]) {
    --_textbox-min-width: 3rem;
  }

  :host([multiple][clearable]) {
    --_textbox-min-width: calc(3rem + var(--c-size-control-sm));
  }

  :host([multiple]) .combobox__textbox {
    min-width: var(--_textbox-min-width);
  }

  @supports (field-sizing: content) {
    :host([multiple]) .combobox__textbox {
      min-width: auto;
    }

    :host([multiple]) ::slotted(.form-control) {
      field-sizing: content;
      min-width: var(--_textbox-min-width);
    }
  }

  :host([multiple]) ::slotted(.form-control) {
    height: calc(
      var(--c-input-height, var(--c-size-control-md)) - 2 *
        (var(--c-spacing-xs) + var(--_input-border-width))
    );
    min-height: 0;
    padding-inline-start: 0;
    border: 0;
    background: transparent;
    box-shadow: none;
    /* Important so the page's global focus ring can't ring the textbox inside the field's */
    outline: none !important;
  }

  ::slotted([slot='selection']) {
    display: contents;
    list-style: none;
  }

  .combobox__footer {
    padding-inline: var(--c-spacing-md);
    padding-block: var(--c-spacing-sm);
    font-size: 0.85em;
    color: var(--c-text-quiet);
    border-block-start: 1px solid var(--c-color-neutral-border-quiet);
  }
`;function ti(e){if(Array.isArray(e))return e.map(String);if(typeof e!=`string`||e===``)return[];try{let t=JSON.parse(e);return Array.isArray(t)?t.map(String):[e]}catch{return[e]}}function ni(e,t){return JSON.stringify(e)===JSON.stringify(t)}var ri=`insertReplacementText`,ii=new WeakMap,ai=new WeakMap,oi=new WeakMap,si=new WeakMap,ci=new WeakMap,li=new WeakMap,ui=new WeakMap,di=new WeakMap,fi=new WeakMap,pi=new WeakMap,H=new WeakSet,mi=new WeakMap,hi=new WeakMap,gi=new WeakMap,_i=new WeakMap,vi=new WeakMap,yi=new WeakMap,bi=new WeakMap,xi=new WeakMap,Si=new WeakMap,Ci=new WeakMap,wi=new WeakMap,Ti=new WeakMap,Ei=new WeakMap,Di=new WeakMap,Oi=class extends Hr(oe(M)){get value(){return this.multiple?ti(I(ii,this)):Array.isArray(I(ii,this))?String(I(ii,this)[0]??``):String(I(ii,this)??``)}set value(e){let t=this.value;if(L(ii,this,e??``),ni(t,this.value))return;let n=this._control?.value;R(H,this,Li).call(this),this._control?.value!==n&&L(li,this,!1),this.requestUpdate(`value`,t),I(ai,this)||L(ui,this,this.value)}constructor(){super(),F(this,H),this.options=[],this.limit=150,this.multiple=!1,this.requireOptionMatch=!1,this.showAllOnEmpty=!1,this.monospace=!1,this.required=!1,this.invalid=!1,this.open=!1,this.clearable=!1,this.placeholder=``,this.showSelectedHint=!1,z(this,ii,``),z(this,ai,!1),z(this,oi,[]),z(this,si,``),z(this,ci,!1),z(this,li,!1),z(this,ui,``),z(this,di,null),z(this,fi,``),z(this,pi,new Kr(()=>{let e=this.renderRoot.querySelector(`.overlay-layer`)??null,t=Ai.call(R(H,this)),n=this.renderRoot.querySelector(`.input-group__input`)??null;return e&&t&&n?{layer:e,pane:t,reference:n}:void 0})),z(this,mi,e=>{e.composedPath().includes(this)||(_(e,this),this.open=!1)}),z(this,hi,()=>{!this.open&&R(H,this,Pi).call(this)&&(this.open=!0)}),z(this,gi,e=>{e.relatedTarget instanceof Node&&(this.contains(e.relatedTarget)||this.renderRoot.contains(e.relatedTarget))||(this.multiple&&!this.requireOptionMatch&&R(H,this,Ui).call(this),this.open=!1,R(H,this,Vi).call(this))}),z(this,_i,e=>{e.stopPropagation();let t=this._control?.value??``,n=I(fi,this);L(fi,this,t),L(li,this,!0),L(ai,this,!0),!this.multiple&&!this.requireOptionMatch?R(H,this,Ii).call(this,R(H,this,Fi).call(this,t)):!this.multiple&&t===``&&R(H,this,Ii).call(this,``),this.open=R(H,this,Pi).call(this),R(H,this,Zi).call(this);let r=n.length<t.length||n!==``&&t!==``&&n[0].toLowerCase()!==t[0].toLowerCase();R(H,this,Ki).call(this,!this.multiple&&r&&t!==``?R(H,this,Wi).call(this).find(e=>!e.disabled):void 0),Gt(this)}),z(this,vi,e=>{if(!e.isComposing)switch(e.key){case`ArrowDown`:case`ArrowUp`:R(H,this,Ri).call(this,e);break;case`Enter`:R(H,this,zi).call(this,e);break;case`Escape`:this.open&&=(e.preventDefault(),s(e),!1);break;case`Tab`:this.open=!1;break;case`Backspace`:this.multiple&&!Ni.call(R(H,this))&&(this._control?.value??``)===``&&(e.preventDefault(),R(H,this,Hi).call(this,this.value.slice(0,-1)))}}),z(this,yi,e=>{let t=e.target?.closest(`craft-option`);!t||t.disabled||Ni.call(R(H,this))||(R(H,this,Bi).call(this,t),this._control?.focus(),this.multiple||(this.open=!1))}),z(this,bi,()=>{this.multiple?R(H,this,Hi).call(this,[]):(L(ai,this,!0),this.value=``,R(H,this,Li).call(this),R(H,this,Zi).call(this),this._control?.focus(),Gt(this),R(H,this,Vi).call(this))}),this.announcement=``,z(this,xi,null),z(this,Si,``),z(this,Ci,!1),this.overflowTotal=0,z(this,wi,!1),z(this,Ti,e=>{e.button!==0||Ni.call(R(H,this))||(e.preventDefault(),L(wi,this,this.open),this._control?.focus())}),z(this,Ei,()=>{Ni.call(R(H,this))||(this.open=!I(wi,this))}),z(this,Di,void 0),this.addEventListener(`focusout`,I(gi,this))}get slots(){return{...super.slots,input:()=>{let e=document.createElement(`input`);return e.autocomplete=`off`,e},listbox:()=>document.createElement(`div`)}}get _control(){let e=super._control;return e instanceof HTMLInputElement?e:e?.querySelector(`input`)??void 0}connectedCallback(){super.connectedCallback();let e=this._control,t=ki.call(R(H,this));e&&t&&R(H,this,ji).call(this,e,t),R(H,this,Zi).call(this),R(H,this,Li).call(this)}disconnectedCallback(){I(xi,this)!==null&&(clearTimeout(I(xi,this)),L(xi,this,null)),L(Ci,this,!1),L(Si,this,``),this.announcement=``,I(pi,this).hide(),document.removeEventListener(`pointerdown`,I(mi,this)),super.disconnectedCallback()}firstUpdated(e){super.firstUpdated(e),L(si,this,this.value),L(ui,this,this.value)}willUpdate(e){super.willUpdate(e),e.has(`multiple`)&&L(ii,this,this.value)}updated(e){super.updated(e);let t=this._control,n=ki.call(R(H,this));e.has(`open`)&&R(H,this,Mi).call(this,e.get(`open`)),(e.has(`options`)||e.has(`limit`)||e.has(`open`)||e.has(`value`)||e.has(`showSelectedHint`)||e.has(`multiple`))&&R(H,this,Zi).call(this),(e.has(`options`)||e.has(`showSelectedHint`))&&!I(li,this)&&R(H,this,Li).call(this),this.multiple?R(H,this,ca).call(this):(I(Di,this)?.remove(),L(Di,this,void 0)),this._reflectAriaReferences(),t&&(t.placeholder=this.placeholder,t.disabled=this.disabled||I(ci,this),t.readOnly=this.readOnly,this.invalid?t.setAttribute(`aria-invalid`,`true`):t.removeAttribute(`aria-invalid`),this.required?t.setAttribute(`aria-required`,`true`):t.removeAttribute(`aria-required`)),this.multiple?n?.setAttribute(`aria-multiselectable`,`true`):n?.removeAttribute(`aria-multiselectable`),R(H,this,la).call(this),this.toggleAttribute(`has-prefix-icon`,R(H,this,aa).call(this)?.data?.icon!=null||R(H,this,aa).call(this)?.data?.indicator!=null),this.open&&I(pi,this).update()}_reflectAriaReferences(){let e=this._control;if(e&&I(oi,this).length){let t=(e.getAttribute(`aria-labelledby`)??``).split(/\s+/).filter(e=>e&&!I(oi,this).includes(e));t.length?e.setAttribute(`aria-labelledby`,t.join(` `)):e.removeAttribute(`aria-labelledby`)}if(super._reflectAriaReferences(),!e)return;let t=I(Di,this)?.id;L(oi,this,[...(this.getAttribute(`aria-labelledby`)??``).split(/\s+/),t??``].filter(Boolean));let n=(this.getAttribute(`aria-labelledby`)||e.getAttribute(`aria-labelledby`)||``).split(` `).filter(e=>e&&e!==t).join(` `);e.setAttribute(`aria-labelledby`,t?`${n} ${t}`.trim():n),ki.call(R(H,this))?.setAttribute(`aria-labelledby`,n);let r=this.getAttribute(`aria-label`);r&&e.setAttribute(`aria-label`,r)}_inputGroupInputTemplate(){let e=R(H,this,aa).call(this)?.data,t=e?.icon,n=e?.color,r=e?.indicator;return O`
      <div class="input-group__input">
        <slot name="selection"></slot>
        <div class="combobox__textbox">
          ${t?O`<craft-icon
                  class="prefix"
                  name=${t}
                  style=${n?`color: ${Ke(n)}`:A}
                ></craft-icon>`:r?O`<span class="prefix prefix--indicator">
                    <craft-indicator
                      fill=${r.fill??A}
                      appearance=${r.appearance??A}
                    ></craft-indicator>
                  </span>`:A}
          <slot name="input"></slot>
          ${this.clearable&&R(H,this,ea).call(this)&&!Ni.call(R(H,this))?O`<craft-button
                  class="clear"
                  type="button"
                  variant="plain"
                  size="small"
                  icon
                  aria-label=${P(`Clear`)}
                  @mousedown=${e=>e.preventDefault()}
                  @click=${I(bi,this)}
                >
                  <craft-icon name="xmark"></craft-icon>
                </craft-button>`:A}
          <craft-icon
            class="indicator"
            name="chevron-down"
            @mousedown=${I(Ti,this)}
            @click=${I(Ei,this)}
          ></craft-icon>
        </div>
      </div>
      <div class="overlay-layer" role="none" popover="manual">
        <div id="overlay-content-node-wrapper">
          <slot name="listbox"></slot>
          ${this.overflowTotal?O`<div class="combobox__footer" aria-hidden="true">
                  ${P(`Showing {shown} of {total} — keep typing to narrow results.`,{shown:this.limit,total:this.overflowTotal})}
                </div>`:A}
        </div>
      </div>
      <div class="cp-visually-hidden" aria-live="polite" aria-atomic="true">
        ${this.announcement}
      </div>
    `}focus(e){this._control?.focus(e)}_formValue(){return I(ci,this)?null:this.multiple?[...this.value]:this.value}formResetCallback(){this.value=I(si,this),L(ui,this,this.value),R(H,this,Li).call(this),this._syncFormValue()}formDisabledCallback(e){L(ci,this,e),this.requestUpdate(),this._syncFormValue()}};function ki(){return this.querySelector(`:scope > [slot=listbox]`)??void 0}function Ai(){return this.renderRoot.querySelector(`#overlay-content-node-wrapper`)}function ji(e,t){e.dataset.comboboxTextbox===void 0&&(e.dataset.comboboxTextbox=``,t.id||=ae(`listbox`),t.setAttribute(`role`,`listbox`),t.addEventListener(`mousedown`,e=>e.preventDefault()),t.addEventListener(`click`,I(yi,this)),e.setAttribute(`role`,`combobox`),e.setAttribute(`aria-haspopup`,`listbox`),e.setAttribute(`aria-autocomplete`,`list`),e.setAttribute(`aria-controls`,t.id),e.setAttribute(`aria-expanded`,`false`),e.addEventListener(`input`,I(_i,this)),e.addEventListener(`keydown`,I(vi,this)),e.addEventListener(`click`,I(hi,this)),e.addEventListener(`change`,e=>e.stopPropagation()))}function Mi(e){this._control?.setAttribute(`aria-expanded`,String(this.open)),this.open?(I(pi,this).show(),document.addEventListener(`pointerdown`,I(mi,this))):(I(pi,this).hide(),document.removeEventListener(`pointerdown`,I(mi,this)),e&&(R(H,this,Ki).call(this,void 0),I(li,this)&&(L(li,this,!1),R(H,this,Li).call(this))))}function Ni(){return this.disabled||this.readOnly||I(ci,this)}function Pi(){return!Ni.call(R(H,this))&&((this._control?.value??``)!==``||this.showAllOnEmpty)}function Fi(e){let t=e.trim();if(t!==``){for(let e of R(H,this,oa).call(this))if(R(H,this,sa).call(this,e)===t)return e.value}return e}function Ii(e){let t=this.value;L(ii,this,e),ni(t,this.value)||this.requestUpdate(`value`,t)}function Li(){let e=this._control;if(!e||this.multiple)return;let t=this.value,n=R(H,this,ia).call(this,t),r=n?R(H,this,sa).call(this,n):t;e.value!==r&&(e.value=r),L(fi,this,r)}function Ri(e){Ni.call(R(H,this))||(e.preventDefault(),e.altKey?this.open=e.key===`ArrowDown`:this.open?R(H,this,Ki).call(this,Xr(R(H,this,Wi).call(this),R(H,this,Gi).call(this),e.key===`ArrowDown`?1:-1)):this.open=!0)}function zi(e){let t=this.open?R(H,this,Gi).call(this):void 0;if(this.open&&e.preventDefault(),!Ni.call(R(H,this))){if(this.multiple){if(t){t.disabled||R(H,this,Bi).call(this,t);return}e.preventDefault(),R(H,this,Ui).call(this)}else t&&!t.disabled&&R(H,this,Bi).call(this,t),this.open=!1}}function Bi(e){let t=e.value;if(this.multiple){let e=this.value;e.includes(t)||R(H,this,Hi).call(this,[...e,t],{close:!1,inputType:ri})}else L(ai,this,!0),this.value=t,L(li,this,!1),R(H,this,Li).call(this),Gt(this,ri),R(H,this,Vi).call(this)}function Vi(){L(ai,this,!1),this.multiple||ni(this.value,I(ui,this))||(L(ui,this,this.value),Kt(this))}function Hi(e,{close:t=!0,inputType:n}={}){if(Ni.call(R(H,this)))return;let r=this.value.filter(t=>!e.includes(t));this.value=e,this._control&&(this._control.value=``),L(fi,this,``),L(li,this,!1),t&&(this.open=!1),R(H,this,Zi).call(this),this._syncFormValue(),Gt(this,n),L(ui,this,this.value),ni(this.value,e)&&Kt(this),this._control?.focus(),r.length&&R(H,this,na).call(this,P(`Removed {name}`,{name:new Intl.ListFormat(document.documentElement.lang||void 0,{type:`conjunction`}).format(r.map(e=>R(H,this,ra).call(this,e)))}),!0)}function Ui(){let e=this._control?.value??``;if(Ni.call(R(H,this))||e===``)return;let t=R(H,this,ia).call(this,e);t?.disabled||this.requireOptionMatch&&!t||R(H,this,Hi).call(this,[...new Set([...this.value,e])])}function Wi(){return qr(ki.call(R(H,this)))}function Gi(){return I(di,this)===null?void 0:R(H,this,Wi).call(this).find(e=>e.value===I(di,this))}function Ki(e){L(di,this,e?.value??null),Yr(R(H,this,Wi).call(this),e,this._control,{scroll:this.open})}function qi(e){let t=e.trim().toLowerCase(),n=[];for(let e of this.options)if(R(H,this,Yi).call(this,e))for(let r of e.options)(t===``||R(H,this,Xi).call(this,t,r))&&n.push({groupLabel:e.label,option:r});else(t===``||R(H,this,Xi).call(this,t,e))&&n.push({option:e});return t===``?n:R(H,this,Ji).call(this,t,n)}function Ji(e,t){let n=({option:t})=>t.label.toLowerCase()===e||String(t.value).toLowerCase()===e,r=[];for(let e=0;e<t.length;){let i=e;for(;i<t.length&&t[i].groupLabel===t[e].groupLabel;)i++;let a=t.slice(e,i);r.push(...a.filter(n),...a.filter(e=>!n(e))),e=i}return r}function Yi(e){return e.type===`optgroup`}function Xi(e,t){return t.label.toLowerCase().includes(e)||String(t.value).toLowerCase().includes(e)||(t.data?.keywords?.toLowerCase().includes(e)??!1)}function Zi(){let e=ki.call(R(H,this));if(!e)return;let t=I(li,this)?this._control?.value??``:``,n=this.multiple?this.value:[],r=R(H,this,qi).call(this,t).filter(e=>!n.includes(e.option.value)),i=r.slice(0,this.limit),a=[],o=new Map;for(let e of i){let t=a.at(-1);if(t&&t.groupLabel===e.groupLabel){t.entries.push(e);continue}let n=e.groupLabel??``,r=o.get(n)??0;o.set(n,r+1),a.push({key:`${e.groupLabel===void 0?`options`:`group`}:${n}:${r}`,groupLabel:e.groupLabel,entries:[e]})}let s=this.multiple?null:this.value,c=e=>ln(e.entries,e=>e.option.value,e=>R(H,this,Qi).call(this,e.option,s!==null&&String(e.option.value)===s));this.overflowTotal=r.length>this.limit?r.length:0,R(H,this,ta).call(this,r.length),Se(O`${ln(a,e=>e.key,e=>e.groupLabel===void 0?c(e):O`<craft-option-group .label=${e.groupLabel}>
                ${c(e)}
              </craft-option-group>`)}`,e);let l=R(H,this,Gi).call(this);I(di,this)!==null&&!l&&L(di,this,null),Yr(R(H,this,Wi).call(this),l,this._control,{scroll:!1})}function Qi(e,t){let n=e.data??{},r=e.label,i=r.startsWith(`$`)||r.startsWith(`@`);return O`
      <craft-option
        .value=${String(e.value)}
        .selected=${t}
        .hint=${n.hint??null}
        ?disabled=${e.disabled??!1}
      >
        ${R(H,this,$i).call(this,n)}${i?O`<code>${r}</code>`:r}
      </craft-option>
    `}function $i(e){return O`${e.indicator?O`<craft-indicator
            fill=${e.indicator.fill??A}
            appearance=${e.indicator.appearance??A}
          ></craft-indicator>`:A}${e.icon?O`<craft-icon
            name="${e.icon}"
            style=${e.color?`color: ${Ke(e.color)}`:A}
          ></craft-icon>`:A}`}function ea(){let e=this.value;return Array.isArray(e)?e.length>0:e!==``}function ta(e){if(!this.open&&!I(li,this)){L(Si,this,``);return}let t=e===0?P(`No results`):P(`{num, number} {num, plural, =1{result} other{results}}`,{num:e});t!==I(Si,this)&&(!I(Ci,this)||I(li,this))&&(L(Si,this,t),R(H,this,na).call(this,t))}function na(e,t=!1){L(Ci,this,t),I(xi,this)!==null&&(clearTimeout(I(xi,this)),L(xi,this,null)),this.announcement=``,queueMicrotask(()=>{this.isConnected&&(this.announcement=e)}),L(xi,this,setTimeout(()=>{L(xi,this,null),L(Ci,this,!1),this.announcement=``},5e3))}function ra(e){return R(H,this,ia).call(this,e)?.label??e}function ia(e){for(let t of R(H,this,oa).call(this))if(String(t.value)===e)return t}function aa(){return this.multiple||!R(H,this,ea).call(this)?void 0:R(H,this,ia).call(this,this.value)}function*oa(){for(let e of this.options)R(H,this,Yi).call(this,e)?yield*e.options:yield e}function sa(e){return this.showSelectedHint&&e.data?.hint?`${e.label} – ${e.data.hint}`:e.label}function ca(){I(Di,this)||(L(Di,this,document.createElement(`ul`)),I(Di,this).slot=`selection`,I(Di,this).id=`selection-${this._inputId}`,I(Di,this).setAttribute(`role`,`list`),I(Di,this).setAttribute(`aria-live`,`polite`),I(Di,this).setAttribute(`aria-atomic`,`false`),this.append(I(Di,this)));let e=this.value;Se(ln(e,e=>e,e=>O`
          <li>
            <craft-combobox-token
              ?removable=${!Ni.call(R(H,this))}
              @craft-remove=${()=>R(H,this,Hi).call(this,this.value.filter(t=>t!==e))}
            >
              ${R(H,this,$i).call(this,R(H,this,ia).call(this,e)?.data??{})}
              ${R(H,this,ra).call(this,e)}
            </craft-combobox-token>
          </li>
        `),I(Di,this))}function la(){let e=this.multiple&&this.required&&!this.disabled&&!this.readOnly&&!I(ci,this)&&this.value.length===0;this._setValidity(e?{valueMissing:!0}:{},e?P(`This field is required.`):``,this._control)}Oi.styles=[T,y,ye,ei],D([j({type:Array})],Oi.prototype,`options`,void 0),D([j({type:Number})],Oi.prototype,`limit`,void 0),D([j({type:Boolean,attribute:`multiple`,reflect:!0})],Oi.prototype,`multiple`,void 0),D([j({type:Boolean,attribute:`require-option-match`})],Oi.prototype,`requireOptionMatch`,void 0),D([j({type:Boolean,attribute:`show-all-on-empty`})],Oi.prototype,`showAllOnEmpty`,void 0),D([j({reflect:!0,type:Boolean})],Oi.prototype,`monospace`,void 0),D([j({type:Boolean})],Oi.prototype,`required`,void 0),D([j({type:Boolean,reflect:!0})],Oi.prototype,`invalid`,void 0),D([j({type:Boolean,reflect:!0})],Oi.prototype,`open`,void 0),D([j({type:Boolean,reflect:!0})],Oi.prototype,`clearable`,void 0),D([j({type:String,reflect:!0})],Oi.prototype,`placeholder`,void 0),D([j({type:Boolean,reflect:!0,attribute:`show-selected-hint`})],Oi.prototype,`showSelectedHint`,void 0),D([j({attribute:`value`})],Oi.prototype,`value`,null),D([N()],Oi.prototype,`announcement`,void 0),D([N()],Oi.prototype,`overflowTotal`,void 0),customElements.get(`craft-combobox`)||customElements.define(`craft-combobox`,Oi);var ua=k`
  :host(:not(:focus-within)) {
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    clip: rect(0 0 0 0) !important;
    clip-path: inset(50%) !important;
    border: none !important;
    overflow: hidden !important;
    white-space: nowrap !important;
    padding: 0 !important;
  }
`,da=k`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden] {
    display: none !important;
  }
`,fa=Object.defineProperty,pa=Object.getOwnPropertyDescriptor,ma=Object.getOwnPropertySymbols,ha=Object.prototype.hasOwnProperty,ga=Object.prototype.propertyIsEnumerable,_a=e=>{throw TypeError(e)},va=(e,t,n)=>t in e?fa(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,ya=(e,t)=>{for(var n in t||={})ha.call(t,n)&&va(e,n,t[n]);if(ma)for(var n of ma(t))ga.call(t,n)&&va(e,n,t[n]);return e},ba=(e,t,n,r)=>{for(var i=r>1?void 0:r?pa(t,n):t,a=e.length-1,o;a>=0;a--)(o=e[a])&&(i=(r?o(t,n,i):o(i))||i);return r&&i&&fa(t,n,i),i},xa=(e,t,n)=>t.has(e)||_a(`Cannot `+n),Sa=(e,t,n)=>(xa(e,t,`read from private field`),n?n.call(e):t.get(e)),Ca=(e,t,n)=>t.has(e)?_a(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),wa=(e,t,n,r)=>(xa(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Ta,Ea=class extends M{constructor(){super(),Ca(this,Ta,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,ya({bubbles:!0,cancelable:!1,composed:!0,detail:{}},t));return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v`+t.version),`version`in r&&r.version&&(a=` v`+r.version),i&&a&&i===a||console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}attributeChangedCallback(e,t,n){Sa(this,Ta)||(this.constructor.elementProperties.forEach((e,t)=>{e.reflect&&this[t]!=null&&this.initialReflectedProperties.set(t,this[t])}),wa(this,Ta,!0)),super.attributeChangedCallback(e,t,n)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{e.has(n)&&this[n]==null&&(this[n]=t)})}};Ta=new WeakMap,Ea.version=`2.20.1`,Ea.dependencies={},ba([j()],Ea.prototype,`dir`,2),ba([j()],Ea.prototype,`lang`,2);var Da=class extends Ea{render(){return O` <slot></slot> `}};Da.styles=[da,ua],Da.define(`sl-visually-hidden`);var Oa=k`
  :host {
    display: inline-flex;
  }
`,ka={rest:`custom-icons/clone-dashed`,copying:`custom-icons/clone-dashed`,success:`check`,error:`xmark`},Aa=new WeakMap,ja=new WeakSet,Ma=class extends M{async copyValue(){if(!(this.status===`copying`||this.disabled)){this.status=`copying`;try{await navigator.clipboard.writeText(this.value),this.dispatchEvent(new CustomEvent(`craft-copy`,{bubbles:!0,cancelable:!1,composed:!0,detail:{value:this.value}}))}catch{this.dispatchEvent(new CustomEvent(`craft-error`,{cancelable:!1,composed:!0,bubbles:!0}))}finally{this.isCopying=!1}}}async showStatus(e){clearTimeout(I(Aa,this)),this.status=e,await this.updateComplete,this.hideTooltip?await this.tooltipEl?.show():this.tooltipEl?.reposition(),L(Aa,this,setTimeout(()=>{this.status=`rest`,this.tooltipEl?.hide()},this.feedbackDuration))}constructor(){super(),F(this,ja),this.isCopying=!1,this.status=`rest`,this.hasLabel=!1,this.value=``,this.disabled=!1,this.feedbackDuration=1e3,this.label=null,this.tooltipLabel=null,this.hideTooltip=!1,this.icon=null,this.size=`small`,this.variant=ce.Plain,z(this,Aa,void 0),this.addEventListener(`craft-copy`,()=>{this.showStatus(`success`)}),this.addEventListener(`craft-error`,()=>{this.showStatus(`error`)})}connectedCallback(){super.connectedCallback(),this.id||=`copy-${Math.floor(Math.random()*1e8)}`}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(I(Aa,this)),this.status=`rest`}render(){return O`
      <craft-tooltip
        for="${this.id}"
        trigger="${this.hideTooltip?`manual`:`hover focus`}"
        >${Na.call(R(ja,this))}</craft-tooltip
      >
      <craft-button
        type="button"
        id="${this.id}"
        part="button"
        size="${this.size}"
        variant="${this.variant}"
        flush=${f(this.flush)}
        icon="${this.status===`success`||this.status===`error`?ka[this.status]:this.icon??ka[this.status]}"
        aria-label="${this.hasLabel?A:this.label||P(`Copy to clipboard`)}"
        ?disabled=${this.disabled}
        @click="${this.copyValue}"
        >${this.hasLabel?O`<slot @slotchange=${R(ja,this,Pa)}></slot>`:A}</craft-button
      >
      ${this.hasLabel?A:O`<slot hidden @slotchange=${R(ja,this,Pa)}></slot>`}
    `}};function Na(){return this.status===`success`?P(`Copied`):this.status===`error`?P(`Copy failed`):this.hideTooltip?``:this.tooltipLabel||P(`Copy`)}function Pa(){this.hasLabel=[...this.childNodes].some(e=>e instanceof Element||!!e.textContent?.trim())}Ma.styles=[Oa],D([N()],Ma.prototype,`isCopying`,void 0),D([N()],Ma.prototype,`status`,void 0),D([N()],Ma.prototype,`hasLabel`,void 0),D([Ee(`craft-tooltip`)],Ma.prototype,`tooltipEl`,void 0),D([j({type:String})],Ma.prototype,`value`,void 0),D([j({type:Boolean})],Ma.prototype,`disabled`,void 0),D([j({attribute:`feedback-duration`,type:Number})],Ma.prototype,`feedbackDuration`,void 0),D([j()],Ma.prototype,`label`,void 0),D([j({attribute:`tooltip-label`})],Ma.prototype,`tooltipLabel`,void 0),D([j({type:Boolean,attribute:`hide-tooltip`})],Ma.prototype,`hideTooltip`,void 0),D([j()],Ma.prototype,`icon`,void 0),D([j({reflect:!0})],Ma.prototype,`size`,void 0),D([j({reflect:!0})],Ma.prototype,`variant`,void 0),D([j({reflect:!0})],Ma.prototype,`flush`,void 0),customElements.get(`craft-copy-button`)||customElements.define(`craft-copy-button`,Ma);var Fa=k`
  :host {
    --craft-tooltip-font-size: calc(12rem / 16);
    display: inline-block;
  }

  slot {
    display: inline-flex;
  }

  .copy-attribute {
    font-family: var(--font-mono);
    font-size: var(--c-copy-attribute-font-size, var(--c-text-sm));
    flex-wrap: nowrap;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    gap: 5px;
  }

  .copy-attribute::part(button) {
    --_border: var(
      --c-copy-attribute-border,
      1px solid hsla(209, 20%, 25%, 0.1)
    );
    border-radius: var(--c-copy-attribute-radius, 4px);
    background-color: var(--c-copy-attribute-fill, transparent);
    color: var(--c-copy-attribute-text, inherit);
    border: var(--_border);
    padding-inline: 5px;
    min-height: calc(20rem / 16);
  }

  .copy-attribute::part(button):not(.copy-attribute--success):not(
      .copy-attribute--error
    ):hover,
  .copy-attribute::part(button):not(.copy-attribute--success):not(
      .copy-attribute--error
    ):focus {
    border-color: var(--c-color-neutral-border-quiet);
    color: var(--c-text-default);
  }

  .copy-attribute--success::part(button) {
    background-color: var(
      --c-copy-attribute-success-fill,
      var(--c-copy-attribute-fill)
    );
    color: var(--c-copy-attribute-success-text, var(--c-copy-attribute-text));
    border: var(--c-copy-attribute-success-border, var(--_border));
  }

  .copy-attribute--error::part(button) {
    background-color: var(
      --c-copy-attribute-error-fill,
      var(--c-copy-attribute-fill)
    );
    color: var(--c-copy-attribute-error-text, var(--c-copy-attribute-text));
    border: var(--c-copy-attribute-error-border, var(--_border));
  }
`,Ia=class extends M{constructor(...e){super(...e),this.value=``,this.disabled=!1}getId(){return`attribute-${this.value.replace(/([a-z])([A-Z])/g,`$1-$2`).replace(/[\s_]+/g,`-`).toLowerCase()}`}render(){return O`
      <craft-copy-button
        id="${this.getId()}"
        value="${this.value}"
        class=${i({"copy-attribute":!0})}
      >
        ${this.value}
      </craft-copy-button>
    `}};Ia.styles=[ee,Fa],D([Ee(`craft-copy-button`)],Ia.prototype,`copyButtonEl`,void 0),D([j({type:String})],Ia.prototype,`value`,void 0),D([j({type:Boolean,reflect:!0})],Ia.prototype,`disabled`,void 0),customElements.get(`craft-copy-attribute`)||customElements.define(`craft-copy-attribute`,Ia);var La=k`
  :host {
    --_radius: var(--c-resize-grips-radius, var(--c-radius-lg));
    --_edge: calc(8rem / 16);
    --_corner: calc(16rem / 16);
    --_line: 2px;
    position: absolute;
    inset: 0;
    z-index: 1;
    overflow: hidden;
    border-radius: var(--_radius);
    pointer-events: none;
  }

  .grip {
    position: absolute;
    display: flex;
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    pointer-events: auto;
    touch-action: none;
  }

  .grip::before {
    content: '';
    border-radius: 1px;
    background-color: transparent;
    transition:
      background-color 100ms ease-in-out,
      border-color 100ms ease-in-out;
  }

  .grip--inline {
    inset-block: 0;
    inset-inline-end: 0;
    inline-size: var(--_edge);
    justify-content: flex-end;
    cursor: ew-resize;
  }

  .grip--inline::before {
    inline-size: var(--_line);
  }

  .grip--block {
    inset-inline: 0;
    inset-block-end: 0;
    block-size: var(--_edge);
    align-items: flex-end;
    cursor: ns-resize;
  }

  .grip--block::before {
    flex: 1;
    block-size: var(--_line);
  }

  .grip--corner {
    inset-inline-end: 0;
    inset-block-end: 0;
    inline-size: var(--_corner);
    block-size: var(--_corner);
    cursor: nwse-resize;
  }

  :host(:dir(rtl)) .grip--corner {
    cursor: nesw-resize;
  }

  .grip--corner::before {
    position: absolute;
    inset: 0;
    border-style: solid;
    border-width: 0 var(--_line) var(--_line) 0;
    border-color: transparent;
    border-radius: 0 0 var(--_radius) 0;
    background-color: transparent;
  }

  :host(:dir(rtl)) .grip--corner::before {
    border-width: 0 0 var(--_line) var(--_line);
    border-radius: 0 0 0 var(--_radius);
  }

  .grip--corner:focus-visible {
    outline: var(--c-focus-outline-width, 2px) solid
      var(--c-color-focus-outline);
    outline-offset: calc(var(--c-focus-outline-width, 2px) * -1);
    border-radius: var(--c-radius-sm);
  }

  .grip--inline:hover::before,
  .grip--block:hover::before {
    background-color: var(--c-color-accent-border-normal);
  }

  .grip--corner:hover::before,
  .grip--corner:focus-visible::before {
    border-color: var(--c-color-accent-border-normal);
  }

  .grip--inline.grip--active::before,
  .grip--block.grip--active::before {
    background-color: var(--c-color-accent-border-loud);
  }

  .grip--corner.grip--active::before {
    border-color: var(--c-color-accent-border-loud);
  }

  @media (forced-colors: active) {
    .grip--inline:hover::before,
    .grip--block:hover::before,
    .grip--active::before {
      background-color: Highlight;
    }

    .grip--corner:hover::before,
    .grip--corner:focus-visible::before,
    .grip--corner.grip--active::before {
      border-color: Highlight;
      background-color: transparent;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .grip::before {
      transition: none;
    }
  }
`,Ra=new WeakMap,za=new WeakMap,Ba=new WeakMap,U=new WeakSet,Va=new WeakMap,Ha=class extends M{constructor(...e){super(...e),F(this,U),this.target=null,this.label=``,this.minSize=200,this.step=16,this.largeStep=64,this.storageKey=``,this.dragging=null,z(this,Ra,null),z(this,za,null),z(this,Ba,null),z(this,Va,()=>{(I(Ra,this)!==null||I(za,this)!==null)&&R(U,this,Za).call(this,I(Ra,this),I(za,this))})}connectedCallback(){super.connectedCallback(),window.addEventListener(`resize`,I(Va,this))}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`resize`,I(Va,this))}updated(e){super.updated(e),e.has(`storageKey`)&&this.storageKey&&R(U,this,Wa).call(this)}reset(){L(Ra,this,null),L(za,this,null),R(U,this,Qa).call(this),R(U,this,Ga).call(this)}render(){let e=R(U,this,ro).call(this,`x`),t=R(U,this,ro).call(this,`y`),n=R(U,this,ro).call(this,`both`);return O`
      <div
        class="grip grip--inline ${this.dragging===`x`?`grip--active`:``}"
        part="grip grip-inline"
        aria-hidden="true"
        @pointerdown=${e.down}
        @pointermove=${e.move}
        @pointerup=${e.up}
        @pointercancel=${e.up}
        @dblclick=${()=>this.reset()}
      ></div>
      <div
        class="grip grip--block ${this.dragging===`y`?`grip--active`:``}"
        part="grip grip-block"
        aria-hidden="true"
        @pointerdown=${t.down}
        @pointermove=${t.move}
        @pointerup=${t.up}
        @pointercancel=${t.up}
        @dblclick=${()=>this.reset()}
      ></div>
      <button
        type="button"
        class="grip grip--corner ${this.dragging===`both`?`grip--active`:``}"
        part="grip grip-corner"
        aria-label=${this.label||P(`Resize`)}
        @pointerdown=${n.down}
        @pointermove=${n.move}
        @pointerup=${n.up}
        @pointercancel=${n.up}
        @dblclick=${()=>this.reset()}
        @keydown=${R(U,this,no)}
      ></button>
    `}};function Ua(){return`Craft-${window.Craft?.systemUid??``}.${this.storageKey}`}function Wa(){let e=null;try{e=JSON.parse(localStorage.getItem(Ua.call(R(U,this)))??`null`)}catch{return}let t=e=>typeof e==`number`&&e>0?e:null,n=t(e?.width),r=t(e?.height);(n!==null||r!==null)&&(L(Ra,this,n),L(za,this,r),R(U,this,Qa).call(this))}function Ga(){if(this.storageKey)try{I(Ra,this)===null&&I(za,this)===null?localStorage.removeItem(Ua.call(R(U,this))):localStorage.setItem(Ua.call(R(U,this)),JSON.stringify({width:I(Ra,this),height:I(za,this)}))}catch{}}function Ka(){return this.target??this.parentElement}function qa(){let e=Ka.call(R(U,this));return e?getComputedStyle(e).direction===`rtl`:!1}function Ja(){let e=Ka.call(R(U,this))?.getBoundingClientRect();return{width:Math.round(e?.width??0),height:Math.round(e?.height??0)}}function Ya(){let e=Ka.call(R(U,this)),t=e?getComputedStyle(e):null;return{width:parseFloat(t?.maxWidth??``)||window.innerWidth,height:parseFloat(t?.maxHeight??``)||window.innerHeight}}function Xa(e,t){return Math.round(Math.min(Math.max(e,this.minSize),t))}function Za(e,t){let n=R(U,this,Ya).call(this);L(Ra,this,e===null?null:R(U,this,Xa).call(this,e,n.width)),L(za,this,t===null?null:R(U,this,Xa).call(this,t,n.height)),R(U,this,Qa).call(this)}function Qa(){this.dispatchEvent(new CustomEvent(`craft-resize`,{detail:{width:I(Ra,this),height:I(za,this)},bubbles:!0,composed:!0}))}function $a(e,t){if(e.button!==0)return;e.preventDefault();let n=e.currentTarget;try{n.setPointerCapture(e.pointerId)}catch{}let r=R(U,this,Ja).call(this);L(Ba,this,{axis:t,pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,startWidth:I(Ra,this)??r.width,startHeight:I(za,this)??r.height,sign:qa.call(R(U,this))?-1:1}),this.dragging=t}function eo(e){let t=I(Ba,this);if(!t||e.pointerId!==t.pointerId)return;let n=(e.clientX-t.startX)*t.sign,r=e.clientY-t.startY;R(U,this,Za).call(this,t.axis===`y`?I(Ra,this):t.startWidth+n*2,t.axis===`x`?I(za,this):t.startHeight+r*2)}function to(e){if(!I(Ba,this)||e.pointerId!==I(Ba,this).pointerId)return;let t=e.currentTarget;t.hasPointerCapture?.(e.pointerId)&&t.releasePointerCapture(e.pointerId),L(Ba,this,null),this.dragging=null,R(U,this,Ga).call(this)}function no(e){let t=e.shiftKey?this.largeStep:this.step,n=R(U,this,Ja).call(this),r=I(Ra,this)??n.width,i=I(za,this)??n.height,a=qa.call(R(U,this))?-t:t;switch(e.key){case`ArrowLeft`:R(U,this,Za).call(this,r-a,i);break;case`ArrowRight`:R(U,this,Za).call(this,r+a,i);break;case`ArrowUp`:R(U,this,Za).call(this,r,i-t);break;case`ArrowDown`:R(U,this,Za).call(this,r,i+t);break;case`Enter`:this.reset();break;default:return}e.preventDefault(),R(U,this,Ga).call(this)}function ro(e){return{down:t=>R(U,this,$a).call(this,t,e),move:e=>R(U,this,eo).call(this,e),up:e=>R(U,this,to).call(this,e)}}Ha.styles=[La],D([j({attribute:!1})],Ha.prototype,`target`,void 0),D([j()],Ha.prototype,`label`,void 0),D([j({type:Number,attribute:`min-size`})],Ha.prototype,`minSize`,void 0),D([j({type:Number})],Ha.prototype,`step`,void 0),D([j({type:Number,attribute:`large-step`})],Ha.prototype,`largeStep`,void 0),D([j({attribute:`storage-key`})],Ha.prototype,`storageKey`,void 0),D([N()],Ha.prototype,`dragging`,void 0),customElements.get(`craft-resize-grips`)||customElements.define(`craft-resize-grips`,Ha);var io=k`
  :host {
    display: contents;

    /*
      Sizing hooks. Declared on \`:host\` so an outer-tree rule or an inline
      style on the host still wins — shadow-tree \`:host\` rules always lose to
      the outer tree — and so a subclass can go near-fullscreen without
      reaching into this component's internals.
    */
    --_dialog-inline-size: var(--c-dialog-inline-size, auto);
    --_dialog-min-inline-size: var(
      --c-dialog-min-inline-size,
      min(90vw, 24rem)
    );
    --_dialog-max-inline-size: var(
      --c-dialog-max-inline-size,
      min(90vw, 40rem)
    );
    --_dialog-block-size: var(--c-dialog-block-size, auto);
    --_dialog-max-block-size: var(--c-dialog-max-block-size, 85dvh);
  }

  :host([fullscreen]) {
    --_dialog-inline-size: var(--c-dialog-inline-size, 100vw);
    --_dialog-min-inline-size: var(--c-dialog-min-inline-size, 100vw);
    --_dialog-max-inline-size: var(--c-dialog-max-inline-size, 100vw);
    --_dialog-block-size: var(--c-dialog-block-size, 100dvh);
    --_dialog-max-block-size: var(--c-dialog-max-block-size, 100dvh);
  }

  dialog {
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    max-width: none;
    max-height: none;
    overflow: visible;
    margin: auto;
  }

  dialog:focus-visible {
    outline: none;
  }

  /*
    Keeps scroll gestures over a modal's backdrop from reaching the page. It
    only honours overscroll-behavior once it is a scroll container.
  */
  dialog::backdrop {
    background-color: rgb(0 0 0 / 0.25);
    overflow: hidden;
    overscroll-behavior: contain;
  }

  /*
    Non-modal dialogs get no \`::backdrop\` — that pseudo only paints for the
    top layer — so one is rendered instead. \`show()\` also leaves the dialog in
    normal flow, hence the fixed positioning to center it.
  */
  .backdrop {
    position: fixed;
    inset: 0;
    background-color: rgb(0 0 0 / 0.25);
  }

  :host([non-modal]) dialog {
    position: fixed;
    inset: 0;
    margin: auto;
    z-index: var(--c-layer-overlay, 100);
  }

  .frame {
    position: relative;
    display: grid;
  }

  .frame > .surface {
    isolation: isolate;
  }

  .surface {
    display: grid;
    /*
      header / body / footer — the body is the only row that flexes. Each part
      is pinned to its row, so a dialog without a header leaves the first row
      empty rather than sliding the body into it and stretching the footer.
    */
    grid-template-rows: auto 1fr auto;
    inline-size: var(--_dialog-inline-size);
    min-inline-size: var(--_dialog-min-inline-size);
    max-inline-size: var(--_dialog-max-inline-size);
    block-size: var(--_dialog-block-size);
    max-block-size: var(--_dialog-max-block-size);
    background-color: var(--c-surface-raised);
    box-sizing: border-box;
    border-radius: var(--c-radius-lg);
    box-shadow:
      var(--c-modal-ring, 0 0 0 1px rgb(0 0 0 / 18%)), var(--c-shadow-lg);
    outline: 1px solid transparent;
    overflow: hidden;
  }

  :host([fullscreen]) .surface {
    border-radius: 0;
  }

  .header {
    grid-row: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--c-spacing-md);
    box-sizing: border-box;
    min-block-size: var(--c-modal-header-height);
    padding: var(--c-spacing-md);
    border-block-end: 1px solid var(--c-color-neutral-border-quiet);
    position: relative;
    z-index: 2;
  }

  .title {
    font-size: var(--c-text-sm);
    font-weight: 600;
    margin: 0;
  }

  .body {
    grid-row: 2;
    /*
      Pairs with \`1fr\` above: without an explicit \`min-block-size: 0\` a grid
      item floors at its content height, so a long slotted index would grow the
      surface past \`--_dialog-max-block-size\` instead of scrolling inside it.
    */
    min-block-size: 0;
    overflow: auto;
    scrollbar-width: thin;
    overscroll-behavior: contain;
    padding: var(--c-spacing-lg);
  }

  .footer {
    grid-row: 3;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: var(--c-spacing-sm);
    box-sizing: border-box;
    min-block-size: var(--c-modal-footer-height);
    padding-block: var(--c-spacing-sm);
    padding-inline: var(--c-spacing-md);
    border-block-start: 1px solid var(--c-color-neutral-border-quiet);
    box-shadow: var(--c-shadow-sm);
    position: relative;
    z-index: 2;
  }
`,ao=0,oo=0;function so(){oo++===0&&document.body.classList.add(`no-scroll`)}function co(){oo>0&&--oo===0&&document.body.classList.remove(`no-scroll`)}var lo=new WeakMap,uo=new WeakMap,fo=new WeakMap,po=new WeakMap,mo=new WeakMap,ho=new WeakMap,go=new WeakSet,_o=new WeakMap,vo=new WeakMap,yo=new WeakMap,bo=new WeakMap,xo=new WeakMap,So=new WeakMap,Co=new WeakMap,wo=class extends M{constructor(...e){super(...e),F(this,go),this.open=!1,this.label=``,this.nonModal=!1,this.fullscreen=!1,this.closeOnOutsideClick=!1,this.noClose=!1,this.noHeader=!1,z(this,lo,null),z(this,uo,null),this.resizable=!1,this.storageKey=``,this.resizedSize={width:null,height:null},this.titleId=`craft-dialog-title-${++ao}`,z(this,fo,!1),z(this,po,null),z(this,mo,!1),z(this,ho,null),z(this,_o,e=>{e.stopPropagation(),this.resizedSize=e.detail}),z(this,vo,e=>{e.preventDefault(),this.requestClose()}),z(this,yo,()=>{this.open=!1}),z(this,bo,e=>{!this.open||e.key!==`Escape`||e.defaultPrevented||e.isComposing||(e.preventDefault(),this.requestClose())}),z(this,xo,e=>{e.target?.closest?.(`[data-dialog="close"]`)&&this.requestClose()}),z(this,So,e=>{this.closeOnOutsideClick&&e.target===this.dialogElement&&this.requestClose()}),z(this,Co,()=>{this.closeOnOutsideClick&&this.requestClose()})}connectedCallback(){super.connectedCallback(),this.addEventListener(`click`,I(xo,this)),this.addEventListener(`keydown`,I(bo,this)),L(ho,this,new MutationObserver(()=>this.requestUpdate())),I(ho,this).observe(this,{childList:!0})}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`click`,I(xo,this)),this.removeEventListener(`keydown`,I(bo,this)),I(ho,this)?.disconnect(),L(ho,this,null),I(po,this)?.call(this),L(po,this,null),L(lo,this,null),L(uo,this,null),R(go,this,ko).call(this),r()}get dialogElement(){return this.shadowRoot?.querySelector(`dialog`)??null}get hasFooter(){return this.querySelector(`:scope > [slot="footer"]`)!==null}render(){return O`
      ${this.nonModal&&this.open?O`<div
              class="backdrop"
              part="backdrop"
              @click=${I(Co,this)}
            ></div>`:A}
      <dialog
        part="dialog"
        aria-labelledby=${this.label===``?A:this.titleId}
        @cancel=${I(vo,this)}
        @close=${I(yo,this)}
        @click=${I(So,this)}
      >
        ${this.resizable&&!this.fullscreen?O`<div class="frame">
                ${R(go,this,To).call(this)}
                <craft-resize-grips
                  storage-key=${this.storageKey}
                  @craft-resize=${I(_o,this)}
                ></craft-resize-grips>
              </div>`:R(go,this,To).call(this)}
      </dialog>
    `}get hasHeader(){return!this.noHeader&&(this.label!==``||!this.noClose)}renderHiddenTitle(){return this.label===``?A:O`<h2 part="title" id=${this.titleId} hidden>${this.label}</h2>`}renderHeader(){return O`
      <header class="header" part="header">
        ${this.label===``?O`<div></div>`:O`<h2 class="title" part="title" id=${this.titleId}>
                ${this.label}
              </h2>`}
        ${this.noClose?A:O`<craft-button
                type="button"
                icon="xmark-large"
                size="small"
                variant="plain"
                flush="inline-end block"
                class="close"
                part="close"
                tabindex="0"
                aria-label=${P(`Close`)}
                @click=${()=>this.requestClose()}
              ></craft-button>`}
      </header>
    `}renderBody(){return O`<div class="body" part="body"><slot></slot></div>`}renderFooter(){return O`
      <footer class="footer" part="footer" ?hidden=${!this.hasFooter}>
        <slot name="footer"> </slot>
      </footer>
    `}updated(e){super.updated(e);let t=this.shadowRoot?.querySelector(`craft-resize-grips`),n=this.shadowRoot?.querySelector(`.surface`);t&&n&&t.target!==n&&(t.target=n),this.open!==I(fo,this)&&(L(fo,this,this.open),this.open?R(go,this,Eo).call(this):R(go,this,Do).call(this),R(go,this,Ao).call(this,this.open))}requestClose(){this.dispatchEvent(new CustomEvent(`craft-before-hide`,{bubbles:!0,composed:!0,cancelable:!0}))&&(this.open=!1)}};function To(){let{width:e,height:t}=this.resizedSize,n=this.resizable&&!this.fullscreen;return O`<div
      class="surface"
      part="surface"
      style=${ge({"inline-size":n&&e!==null?`${e}px`:void 0,"block-size":n&&t!==null?`${t}px`:void 0})}
    >
      ${this.hasHeader?this.renderHeader():this.renderHiddenTitle()}
      ${this.renderBody()} ${this.renderFooter()}
    </div>`}function Eo(){let e=this.dialogElement,t=document.activeElement;L(lo,this,t instanceof HTMLElement?t:null),L(uo,this,xe(I(lo,this))),e&&!e.open&&(this.nonModal?e.show():e.showModal()),this.nonModal&&(I(po,this)?.call(this),L(po,this,je(this)),I(mo,this)||(L(mo,this,!0),so()))}function Do(){let e=this.dialogElement,t=I(lo,this),n=I(uo,this);L(lo,this,null),L(uo,this,null);let i=!1;e?.open&&(i=this.matches(`:focus-within`),e.close()),I(po,this)?.call(this),L(po,this,null),R(go,this,ko).call(this),r();let a=document.activeElement,o=!d(a)||this.contains(a);(!this.nonModal||i||o)&&R(go,this,Oo).call(this,t,n,o)}function Oo(e,t,n){let r=this.returnFocus?.(e);d(r)?r.focus():n&&t?.()?.focus()}function ko(){I(mo,this)&&(L(mo,this,!1),co())}function Ao(e){R(go,this,jo).call(this,e?`craft-show`:`craft-hide`),this.updateComplete.then(()=>{this.open===e&&R(go,this,jo).call(this,e?`craft-after-show`:`craft-after-hide`)})}function jo(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}wo.styles=[ee,io],D([j({type:Boolean,reflect:!0})],wo.prototype,`open`,void 0),D([j()],wo.prototype,`label`,void 0),D([j({type:Boolean,attribute:`non-modal`,reflect:!0})],wo.prototype,`nonModal`,void 0),D([j({type:Boolean,reflect:!0})],wo.prototype,`fullscreen`,void 0),D([j({type:Boolean,attribute:`close-on-outside-click`})],wo.prototype,`closeOnOutsideClick`,void 0),D([j({type:Boolean,attribute:`no-close`,reflect:!0})],wo.prototype,`noClose`,void 0),D([j({type:Boolean,attribute:`no-header`,reflect:!0})],wo.prototype,`noHeader`,void 0),D([j({attribute:!1})],wo.prototype,`returnFocus`,void 0),D([j({type:Boolean,reflect:!0})],wo.prototype,`resizable`,void 0),D([j({attribute:`storage-key`})],wo.prototype,`storageKey`,void 0),D([N()],wo.prototype,`resizedSize`,void 0),customElements.get(`craft-dialog`)||customElements.define(`craft-dialog`,wo);var Mo=new WeakMap,No=new WeakSet,Po=class{constructor(e,t){this.host=e,this.source=t,F(this,No),z(this,Mo,null),e.addController(this)}hostConnected(){R(No,this,Fo).call(this)}hostDisconnected(){R(No,this,Io).call(this)}resubscribe(){R(No,this,Io).call(this),R(No,this,Fo).call(this)}get state(){return this.source()?.state??null}};function Fo(){L(Mo,this,this.source()?.on(`change`,()=>this.host.requestUpdate())??null)}function Io(){I(Mo,this)?.call(this),L(Mo,this,null)}var Lo=k`
  :host {
    /*
      An element index needs room: a near-fullscreen surface rather than the
      confirmation-sized default craft-dialog ships with.
    */
    --_dialog-inline-size: var(--c-dialog-inline-size, min(96vw, 80rem));
    --_dialog-min-inline-size: var(
      --c-dialog-min-inline-size,
      min(96vw, 20rem)
    );
    --_dialog-max-inline-size: var(--c-dialog-max-inline-size, 96vw);
    --_dialog-max-block-size: var(--c-dialog-max-block-size, 90dvh);
    --_dialog-block-size: var(
      --c-dialog-block-size,
      calc(var(--_dialog-inline-size) / 1.618)
    );
    --_dialog-min-block-size: var(--c-dialog-min-block-size, 400px);
  }

  .surface {
    min-block-size: min(
      var(--_dialog-min-block-size),
      var(--_dialog-max-block-size)
    );
    border-radius: var(--c-modal-radius, var(--c-radius-lg));
    box-shadow:
      var(--c-modal-ring, 0 0 0 1px rgb(0 0 0 / 18%)), var(--c-shadow-2xl);
  }

  .header {
    box-sizing: border-box;
    min-block-size: var(--c-modal-header-height, calc(57rem / 16));
    padding-block: var(--c-spacing-sm);
  }

  :host([fullscreen]) {
    --_dialog-min-block-size: var(--c-dialog-min-block-size, 100dvh);
  }

  /* The index supplies its own padding, and its sidebar runs edge to edge. */
  .body {
    padding: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .loading {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    min-block-size: 0;
  }

  /*
    Kept in the accessibility tree when the title is hidden: the <dialog> is
    labeled by it, so removing it would leave the dialog unnamed.
  */
  .title--hidden {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }

  /*
    The footer holds two groups. The base dialog packs its footer to the end, so
    an auto margin on the first group is what splits them: it absorbs the free
    space, holding secondary actions at the start and leaving the primary
    buttons flush right. It works the same when the secondary group is empty,
    which is the common case.
  */
  .footer {
    box-sizing: border-box;
    min-block-size: var(--c-modal-footer-height, calc(54rem / 16));
    padding-block: var(--c-spacing-sm);
    padding-inline: var(--cp-container-padding, var(--c-spacing-lg));
  }

  .footer__group {
    display: flex;
    align-items: center;
    gap: var(--c-spacing-sm);
  }

  .footer__group--secondary {
    margin-inline-end: auto;
  }

  /*
    While a selection is being saved, the index and the secondary actions stop
    responding. The interaction block itself is the inert attribute set in
    renderBody/renderFooter, which reaches slotted content this component does
    not own; these rules only supply the matching visual state.
  */
  :host([busy]) .body,
  :host([busy]) .footer__group--secondary {
    opacity: 0.6;
  }
`,Ro=new WeakMap,zo=new WeakMap,Bo=new WeakSet,Vo=new WeakMap,Ho=new WeakMap,Uo=class extends wo{constructor(){super(),F(this,Bo),this.controller=null,this.showTitle=!1,this.selectLabel=``,this.cancelLabel=``,this.busy=!1,this.loading=!1,this.canSubmit=!1,this.narrow=!1,this.hasIndex=!1,z(this,Ro,new Po(this,()=>this.controller)),z(this,zo,null),z(this,Vo,()=>{this.submit()}),z(this,Ho,()=>{this.busy||this.requestClose()}),this.resizable=!0,this.storageKey=`ElementSelectorModal.size`}connectedCallback(){super.connectedCallback(),typeof ResizeObserver<`u`&&(L(zo,this,new ResizeObserver(([e])=>{e&&(this.narrow=e.contentRect.width<550)})),this.hasUpdated&&R(Bo,this,Wo).call(this))}disconnectedCallback(){super.disconnectedCallback(),I(zo,this)?.disconnect()}willUpdate(e){e.has(`controller`)&&I(Ro,this).resubscribe();let t=I(Ro,this).state;t&&(this.open=t.open,this.busy=t.busy,this.loading=t.loading,this.canSubmit=t.canSubmit,this.label=t.title,this.showTitle=t.showTitle,this.selectLabel=t.selectLabel,this.hasIndex=t.indexBody!==null),super.willUpdate(e)}firstUpdated(e){super.firstUpdated(e),R(Bo,this,Wo).call(this)}renderHeader(){if(this.label===``)return O``;let e=O`<h1
      class=${this.showTitle?`title`:`title title--hidden`}
      part="title"
      id=${this.titleId}
    >
      ${this.label}
    </h1>`;return this.showTitle?O`<header class="header" part="header">${e}</header>`:e}renderBody(){return O`
      <div class="body" part="body" ?inert=${this.busy}>
        ${this.loading&&!this.hasIndex?O`<slot name="loading"
                ><div class="loading"><craft-spinner></craft-spinner></div
              ></slot>`:A}
        <slot></slot>
      </div>
    `}renderFooter(){return O`
      <footer class="footer" part="footer">
        <div
          class="footer__group footer__group--secondary"
          part="secondary-actions"
          ?inert=${this.busy}
        >
          <slot name="secondary-actions"></slot>
        </div>
        <div class="footer__group" part="primary-actions">
          <slot name="primary-actions"></slot>
          <craft-button
            part="cancel"
            type="button"
            variant="fill"
            ?disabled=${this.busy}
            @click=${I(Ho,this)}
          >
            ${this.cancelLabel||P(`Cancel`)}
          </craft-button>
          <craft-button
            part="select"
            type="button"
            variant="primary"
            ?disabled=${!this.canSubmit}
            ?loading=${this.busy}
            @click=${I(Vo,this)}
          >
            ${this.selectLabel||P(`Select`)}
          </craft-button>
        </div>
      </footer>
    `}submit(){this.canSubmit&&(this.dispatchEvent(new CustomEvent(`craft-select`,{bubbles:!0,composed:!0})),this.controller?.submit())}requestClose(){this.dispatchEvent(new CustomEvent(`craft-cancel`,{bubbles:!0,composed:!0})),this.controller?this.controller.cancel():super.requestClose()}};function Wo(){let e=this.shadowRoot?.querySelector(`.surface`);e&&I(zo,this)?.observe(e)}Uo.styles=[...wo.styles,Lo],D([j({attribute:!1})],Uo.prototype,`controller`,void 0),D([j({type:Boolean,attribute:`show-title`,reflect:!0})],Uo.prototype,`showTitle`,void 0),D([j({attribute:`select-label`})],Uo.prototype,`selectLabel`,void 0),D([j({attribute:`cancel-label`})],Uo.prototype,`cancelLabel`,void 0),D([j({type:Boolean,reflect:!0})],Uo.prototype,`busy`,void 0),D([j({type:Boolean,reflect:!0})],Uo.prototype,`loading`,void 0),D([j({type:Boolean,attribute:`can-submit`,reflect:!0})],Uo.prototype,`canSubmit`,void 0),D([j({type:Boolean,reflect:!0})],Uo.prototype,`narrow`,void 0),D([N()],Uo.prototype,`hasIndex`,void 0),customElements.get(`craft-element-selector-modal`)||customElements.define(`craft-element-selector-modal`,Uo);var Go=[`chevron-down`,`chevron-up`,`chevron-right`,`chevron-left`],Ko=class extends M{constructor(...e){super(...e),this.open=!1,this.label=``,this.appearance=`line`,this.size=`medium`,this.state=null,this.cookieName=null,this.__defaultInvoker=null,this.__boundInvoker=null,this.__externalTrigger=null,this.__externalExpanded=!1,this.__announcedOpened=null,this.toggle=()=>{this.open=!this.open},this.__onSlotChange=()=>{this.__externalTrigger||this.__setupSlottedMode()},this.__toggleExternal=()=>{this.state=this.__externalExpanded?`collapsed`:`expanded`}}show(){this.open=!0}hide(){this.open=!1}get __invoker(){return this.__slotted(`invoker`)}get __content(){return this.__slotted(`content`)}__slotted(e){return Array.from(this.children).find(t=>t instanceof HTMLElement&&t.slot===e)}get __externalTarget(){let e=this.__externalTrigger?.getAttribute(`aria-controls`);return e?document.getElementById(e):null}render(){return O`
      <slot name="invoker" @slotchange=${this.__onSlotChange}></slot>
      <slot name="content" @slotchange=${this.__onSlotChange}></slot>
      <slot></slot>
    `}connectedCallback(){this.__externalTrigger=this.querySelector(`:scope > button[type="button"][aria-controls]:not([slot])`),super.connectedCallback(),this.__externalTrigger?this.__setupExternalMode():this.__setupSlottedMode()}disconnectedCallback(){super.disconnectedCallback(),this.__boundInvoker?.removeEventListener(`click`,this.toggle),this.__boundInvoker=null,this.__externalTrigger&&(this.__handleExternalOpen(),this.__externalTrigger.removeEventListener(`click`,this.__toggleExternal))}updated(e){super.updated(e),e.has(`label`)&&this.__defaultInvoker&&(this.__defaultInvoker.textContent=this.label),e.has(`size`)&&this.__defaultInvoker&&this.__defaultInvoker.setAttribute(`size`,this.size),e.has(`open`)&&!this.__externalTrigger&&(this.__syncSlottedState(),this.__syncInvokerChevron(),this.__announceOpenedChange()),e.has(`state`)&&this.__externalTrigger&&(this.state===`expanded`?this.__handleExternalOpen():this.state===`collapsed`&&this.__handleExternalClose())}__announceOpenedChange(){let e=!!this.open,t=this.__announcedOpened;this.__announcedOpened=e,t!==null&&t!==e&&this.dispatchEvent(new CustomEvent(e?`craft-show`:`craft-hide`))}__setupSlottedMode(){this.__ensureDefaultInvoker();let e=this.__invoker??null,t=this.__content;t&&(t.id||=ae(`collapsible-content`)),e!==this.__boundInvoker&&(this.__boundInvoker?.removeEventListener(`click`,this.toggle),e?.addEventListener(`click`,this.toggle),this.__boundInvoker=e),e&&t&&e.setAttribute(`aria-controls`,t.id),this.__syncSlottedState(),this.__syncInvokerChevron()}__syncSlottedState(){this.__invoker?.setAttribute(`aria-expanded`,String(!!this.open)),this.__content?.style.setProperty(`display`,this.open?``:`none`)}__ensureDefaultInvoker(){if(this.__invoker)return;let e=document.createElement(`craft-button`);e.slot=`invoker`,e.setAttribute(`type`,`button`),e.setAttribute(`variant`,`plain`),e.setAttribute(`flush`,``),e.setAttribute(`icon`,`chevron-right`),e.setAttribute(`icon-position`,`suffix`),e.textContent=this.label,this.__defaultInvoker=e,this.prepend(e)}__syncInvokerChevron(){let e=this.__invoker;e instanceof me&&e.icon&&Go.includes(e.icon)&&(e.iconPosition=`suffix`,e.icon=this.open?`chevron-down`:this.matches(`:dir(rtl)`)?`chevron-left`:`chevron-right`)}__setupExternalMode(){let e=this.__externalTrigger;this.__externalTarget?(e.addEventListener(`click`,this.__toggleExternal),this.state!==`expanded`&&this.state!==`collapsed`&&(this.state=`expanded`)):console.error(`No target with id ${e.getAttribute(`aria-controls`)} found for disclosure.`,e)}__handleExternalOpen(){this.__externalExpanded=!0,this.__externalTrigger?.setAttribute(`aria-expanded`,`true`),this.dispatchEvent(new CustomEvent(`craft-show`));let e=this.__externalTarget;e&&(e.dataset.state=`expanded`),this.__persistExternalState(`expanded`)}__handleExternalClose(){this.__externalExpanded=!1,this.__externalTrigger?.setAttribute(`aria-expanded`,`false`),this.dispatchEvent(new CustomEvent(`craft-hide`));let e=this.__externalTarget;e&&(e.dataset.state=`collapsed`),this.__persistExternalState(`collapsed`)}__persistExternalState(e){this.cookieName&&window.Craft?.setCookie(this.cookieName,e)}};Ko.styles=k`
    :host {
      display: block;
    }

    ::slotted([slot='content']) {
      overflow: hidden;
      margin-block-start: var(--c-spacing-lg);
    }

    :host(:not([appearance='plain'])) ::slotted([slot='content']) {
      padding-inline-start: var(--c-spacing-lg);
      border-inline-start: 1px solid var(--c-color-neutral-border-quiet);
    }
  `,D([j({type:Boolean,reflect:!0})],Ko.prototype,`open`,void 0),D([j()],Ko.prototype,`label`,void 0),D([j({reflect:!0})],Ko.prototype,`appearance`,void 0),D([j({reflect:!0})],Ko.prototype,`size`,void 0),D([j({reflect:!0})],Ko.prototype,`state`,void 0),D([j({attribute:`cookie-name`})],Ko.prototype,`cookieName`,void 0),customElements.get(`craft-disclosure`)||customElements.define(`craft-disclosure`,Ko);var qo=class extends M{constructor(...e){super(...e),this.label=``,this.icon=``,this.appearance=`plain`}render(){return O`
      <div class="cp-empty">
        <div class="cp-empty__content">
          <slot name="graphic">
            ${this.icon?O`
                    <craft-icon
                      class="cp-empty__icon"
                      name="${this.icon}"
                      style="font-size: calc(48rem / 16)"
                    ></craft-icon>
                  `:A}
          </slot>
          <slot name="content">
            <p class="label">${this.label}</p>
          </slot>

          <slot></slot>
        </div>
      </div>
    `}};qo.styles=[k`
      .cp-empty {
        min-height: calc(120rem / 16);
        display: grid;
        place-items: center;
        border-radius: var(--c-radius-md);
        border: 1px solid transparent;
        padding-block: var(--c-spacing-lg);
      }

      .cp-empty__content {
        display: grid;
        gap: var(--c-spacing-md);
        justify-items: center;
        max-width: 60ch;
        text-align: center;
      }

      /* Decorative (the label says the same), so it needn't meet 3:1 */
      .cp-empty__icon {
        color: var(--color-slate-200);
      }

      .label {
        margin: 0;
        font-size: 1.25em;
        color: var(--c-text-quiet);
      }

      :host([appearance~='outline']) .cp-empty {
        border-color: var(--c-color-border-quiet);
      }
    `],D([j()],qo.prototype,`label`,void 0),D([j()],qo.prototype,`icon`,void 0),D([j({reflect:!0})],qo.prototype,`appearance`,void 0),customElements.get(`craft-empty`)||customElements.define(`craft-empty`,qo);var Jo=class extends M{constructor(...e){super(...e),this.separated=!1,this.resizeObserver=new ResizeObserver(()=>this.scheduleColumnUpdate()),this.childObserver=new MutationObserver(()=>{this.observeChildren(),this.scheduleColumnUpdate()}),this.columnUpdateFrame=null}connectedCallback(){super.connectedCallback(),this.toggleColumnTracking()}disconnectedCallback(){super.disconnectedCallback(),this.stopColumnTracking()}updated(e){e.has(`separated`)&&this.toggleColumnTracking()}toggleColumnTracking(){this.stopColumnTracking(),this.separated&&this.isConnected&&(this.childObserver.observe(this,{childList:!0}),this.observeChildren(),this.scheduleColumnUpdate())}stopColumnTracking(){this.childObserver.disconnect(),this.resizeObserver.disconnect(),this.columnUpdateFrame!==null&&(cancelAnimationFrame(this.columnUpdateFrame),this.columnUpdateFrame=null);for(let e of this.children)e.removeAttribute(`data-follows-column`)}observeChildren(){this.resizeObserver.disconnect(),this.resizeObserver.observe(this);for(let e of this.children)this.resizeObserver.observe(e)}scheduleColumnUpdate(){this.columnUpdateFrame===null&&(this.columnUpdateFrame=requestAnimationFrame(()=>{this.columnUpdateFrame=null,this.updateColumns()}))}updateColumns(){let e=null;for(let t of this.children){if(!(t instanceof HTMLElement)||t.localName===`style`||t.localName===`slot`)continue;let n=t.getClientRects().length>0;t.toggleAttribute(`data-follows-column`,n&&e!==null&&e.offsetTop===t.offsetTop),n&&(e=t)}}render(){return O`
      <style>
        craft-field-group {
          display: grid;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          gap: var(--gap, var(--c-field-group-gap, var(--c-spacing-lg)))
            var(--c-spacing-md);
          container-type: inline-size;
        }

        craft-field-group > * {
          grid-column: 1 / -1;
          min-width: 0;
        }

        /* A line break gets no row of its own, since an empty row would still
           add a gap. The child after it starts a row instead, keeping its span:
           the width rules below give only spans, and :not() outweighs them. */
        craft-field-group > .line-break {
          display: none;
        }

        craft-field-group > .line-break + :not(.line-break) {
          grid-column-start: 1;
        }

        /* Capped so the eleven gaps never crowd out the columns in a narrow
           group, such as a details panel, where fields don't share rows. */
        craft-field-group[separated] {
          --_column-gap: min(
            calc(
              var(--c-field-group-separator-spacing, var(--c-spacing-lg)) * 2
            ),
            100% / 12
          );
          column-gap: var(--_column-gap);
        }

        /* Half the column gap, but in cqi: a percentage here would resolve
           against the field, not the group. The field's status indicator
           sits on the hairline rather than against the previous column. */
        craft-field-group[separated] > [data-follows-column] {
          position: relative;
          --_hairline-offset: calc(
            min(
                calc(
                  var(--c-field-group-separator-spacing, var(--c-spacing-lg)) *
                    2
                ),
                100cqi / 12
              ) /
              2
          );
          --c-field-indicator-inset: var(--_hairline-offset);
        }

        craft-field-group[separated] > [data-follows-column]::before {
          content: '';
          position: absolute;
          inset-block: 0;
          inset-inline-start: calc(var(--_hairline-offset) * -1);
          border-inline-start: 1px solid var(--c-color-neutral-border-quiet);
          pointer-events: none;
        }

        craft-field-group.auto-widths > :not([class*='width-']) {
          width: fit-content;
        }

        craft-field-group.auto-widths > :not([class*='width-']) craft-select {
          width: max-content;
          max-width: 100%;
        }

        /* The width classes are listed rather than matched with [class*=], which
           inside :has() makes Chromium restyle the whole document on every class
           change. They're the FieldWidth enum's values. */
        craft-field[fieldset]
          > craft-field-group.auto-widths:not(
            :has(
              > :is(
                .width-25,
                .width-33,
                .width-50,
                .width-66,
                .width-75,
                .width-100
              )
            )
          ) {
          display: flex;
          flex-wrap: wrap;
          gap: var(--c-spacing-sm) var(--c-spacing-md);
        }

        /* Sub-labels of grouped inputs. --c-text-quiet is the lightest text
           color that still meets WCAG AA contrast at this size. */
        craft-field[fieldset] > craft-field-group.auto-widths {
          --c-field-label-font-size: var(--c-text-sm);
          --c-field-label-font-weight: var(--font-weight-semibold, 600);
          --c-field-label-color: var(--c-text-quiet);
          --c-field-label-line-height: 1;
          --c-field-label-margin-block-end: var(--c-spacing-sm);
          margin-block-start: var(--c-spacing-sm);
        }

        craft-field[fieldset][required]
          > craft-field-group
          craft-field[required]
          > [slot='label']
          craft-icon[name='asterisk'][data-craft-field-decoration] {
          display: none;
        }

        craft-field[fieldset][required]
          > craft-field-group
          craft-field[required]
          > [slot='label']
          > [data-craft-field-decoration]:not(:has(craft-info-icon)) {
          display: contents !important;
        }

        craft-field[fieldset][required]
          > craft-field-group
          craft-field[required]:not([translatable])::part(actions) {
          margin-inline-start: var(--_label-text-bearing);
        }

        @container (min-width: 30rem) {
          craft-field-group.auto-widths > :not([class*='width-']) {
            grid-column: span 2;
          }

          craft-field-group > .width-25 {
            grid-column: auto / span 3;
          }

          craft-field-group > .width-33 {
            grid-column: auto / span 4;
          }

          craft-field-group > .width-50 {
            grid-column: auto / span 6;
          }

          craft-field-group > .width-66 {
            grid-column: auto / span 6;
          }

          craft-field-group > .width-75 {
            grid-column: auto / span 6;
          }
        }

        @container (min-width: 50rem) {
          craft-field-group.auto-widths > :not([class*='width-']) {
            grid-column: span 1;
          }

          craft-field-group.auto-widths
            > :not([class*='width-']):has(craft-select) {
            grid-column: span 2;
          }

          craft-field-group > .width-25 {
            grid-column: auto / span 3;
          }

          craft-field-group > .width-33 {
            grid-column: auto / span 4;
          }

          craft-field-group > .width-50 {
            grid-column: auto / span 6;
          }

          craft-field-group > .width-66 {
            grid-column: auto / span 8;
          }

          craft-field-group > .width-75 {
            grid-column: auto / span 9;
          }
        }

        @container (min-width: 25rem) and (max-width: calc(50rem - 1px)) {
          craft-field-group > .width-25 {
            grid-column: auto / span 6;
          }
        }
      </style>
      <slot></slot>
    `}createRenderRoot(){return this}};D([j({type:Boolean,reflect:!0})],Jo.prototype,`separated`,void 0),customElements.get(`craft-field-group`)||customElements.define(`craft-field-group`,Jo);var Yo=k`
  ${se}

  :host {
    display: block;
  }

  .input-color {
    display: grid;
    gap: var(--c-spacing-sm);
  }

  .input-group__before,
  .input-group__after {
    display: contents;
  }

  .input-color__control {
    display: flex;
    align-items: center;
    gap: var(--c-spacing-sm);
  }

  .input-color__swatch {
    position: relative;
    display: block;
    flex: 0 0 auto;
    inline-size: var(--c-input-height, var(--c-size-control-md));
    block-size: var(--c-input-height, var(--c-size-control-md));
    border-radius: 50%;
    overflow: hidden;
    background:
      linear-gradient(
        45deg,
        var(--c-color-neutral-fill-quiet) 25%,
        transparent 25%
      ),
      linear-gradient(
        -45deg,
        var(--c-color-neutral-fill-quiet) 25%,
        transparent 25%
      ),
      linear-gradient(
        45deg,
        transparent 75%,
        var(--c-color-neutral-fill-quiet) 75%
      ),
      linear-gradient(
        -45deg,
        transparent 75%,
        var(--c-color-neutral-fill-quiet) 75%
      );
    background-position:
      0 0,
      0 0.375rem,
      0.375rem -0.375rem,
      -0.375rem 0;
    background-size: 0.75rem 0.75rem;
  }

  :host(:not([disabled])) .input-color__swatch {
    cursor: pointer;
  }

  .input-color__swatch:focus-within {
    outline: var(--c-focus-outline-width) var(--c-focus-outline-style)
      var(--c-color-focus-outline);
    outline-offset: var(--c-focus-outline-offset);
  }

  .input-color__preview {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px var(--c-color-border-translucent);
  }

  .input-color__picker {
    position: absolute;
    inset: 0;
    inline-size: 100%;
    block-size: 100%;
    border: 0;
    margin: 0;
    padding: 0;
    opacity: 0;
    cursor: inherit;
  }

  .input-group__container {
    ${ne}
    flex: 0 0 7.25rem;
    inline-size: 7.25rem;
    max-inline-size: 100%;
    /* The input inherits this through its slot; ::slotted() can't beat the page's input font reset */
    font-family: var(--c-font-mono);
  }

  .input-group__input {
    display: flex;
    flex: 1 1 auto;
  }

  /*
    The # sits inside the input, as its value's first character, like the
    search input's icon. Clicks pass through it to the input.
  */
  .input-group__prefix {
    position: absolute;
    inset-block: 0;
    inset-inline-start: 0;
    z-index: 1;
    padding-inline: calc(
        var(--c-input-spacing-inline) + var(--c-input-border-width)
      )
      0;
    border: none;
    background: none;
    pointer-events: none;
    color: var(--c-text-quiet);
    user-select: none;
    font-family: var(--c-font-mono);
    display: grid;
    place-items: center;
  }

  .input-group__prefix + .input-group__input ::slotted([slot='input']) {
    --_input-start-start-radius: var(--c-input-radius, var(--c-radius-sm));
    --_input-end-start-radius: var(--c-input-radius, var(--c-radius-sm));
    --c-focus-outline-style: inherit;
    --c-focus-outline-offset: inherit;
    padding-inline-start: calc(
      var(--c-input-spacing-inline) + 1ch + var(--c-spacing-xs)
    );
  }

  ::slotted([slot='input']) {
    width: 100%;
    min-inline-size: 0;
    font: inherit;
    font-family: var(--c-font-mono);
    padding-block: 0;

    border: 0;
    appearance: none;
    background-color: transparent;
  }

  ::slotted(.form-control) {
    ${_e}
  }
`,Xo=/^[0-9a-f]{6}(?:[0-9a-f]{2})?$/i,Zo=/^[0-9a-f]{3,4}$/i,Qo=/^color\(srgb\s+([\d.e+-]+)\s+([\d.e+-]+)\s+([\d.e+-]+)(?:\s*\/\s*([\d.e+-]+))?\)$/,$o={fromAttribute(e){if(!e)return[];try{let t=JSON.parse(e);return Array.isArray(t)?t.map(e=>String(e)):[]}catch{return[]}}};function es(e){return String(e??``).trim().replace(/^#/,``)}function ts(e){let t=es(e);return Zo.test(t)?t.split(``).map(e=>e+e).join(``):Xo.test(t)?t:null}function ns(e){if(e.startsWith(`#`))return e.substring(1);let t=e.match(Qo);if(!t)return e;let n=e=>Math.round(Math.min(Math.max(parseFloat(e),0),1)*255).toString(16).padStart(2,`0`),[,r=``,i=``,a=``,o]=t,s=n(r)+n(i)+n(a);return o!==void 0&&parseFloat(o)<1&&(s+=n(o)),s}var rs=new WeakMap,is=class e extends ie{static get styles(){return[...super.styles,Yo]}constructor(){super(),this.presets=[],this.alpha=!1,this._pickerListId=`${this._inputId}-presets`,this.type=`text`,z(this,rs,()=>{let e=this._control;e&&es(e.value)!==e.value&&(this.value=e.value)})}static doesBrowserSupportColorInputs(){if(e._browserSupportsColorInputs===null){let t=document.createElement(`input`);t.setAttribute(`type`,`color`),e._browserSupportsColorInputs=t.type===`color`}return e._browserSupportsColorInputs}static doesBrowserSupportAlphaColorInputs(){return e._browserSupportsAlphaColorInputs===null&&(e._browserSupportsAlphaColorInputs=`alpha`in document.createElement(`input`)),e._browserSupportsAlphaColorInputs}get slots(){return{...super.slots,input:()=>{let e=document.createElement(`input`),t=this.getAttribute(`value`);return e.type=`text`,e.inputMode=`text`,e.spellcheck=!1,e.setAttribute(`autocorrect`,`off`),e.setAttribute(`autocapitalize`,`off`),t&&e.setAttribute(`value`,es(t)),e}}}get value(){return super.value}set value(e){super.value=es(e)}connectedCallback(){super.connectedCallback(),I(rs,this).call(this),this._control?.addEventListener(`input`,I(rs,this))}disconnectedCallback(){super.disconnectedCallback(),this._control?.removeEventListener(`input`,I(rs,this))}get _expandedHexValue(){return ts(this.value)}_pickerHex(t){return this.alpha&&e.doesBrowserSupportAlphaColorInputs()?t:t.substring(0,6)}get _pickerValue(){return this._expandedHexValue?`#${this._pickerHex(this._expandedHexValue)}`:`#ffffff`}get _validPresets(){return this.presets.map(e=>ts(e)).filter(e=>e!==null).map(e=>`#${this._pickerHex(e)}`)}_handlePickerInput(e){this.value=ns(e.target.value)}_handlePickerChange(e){this._handlePickerInput(e),this._control&&Kt(this._control)}_pickerTemplate(){if(!e.doesBrowserSupportColorInputs())return A;let t=this._validPresets;return O`
      <input
        class="input-color__picker"
        type="color"
        aria-label="${P(`Color picker`)}"
        ?alpha="${this.alpha}"
        .value="${this._pickerValue}"
        ?disabled="${this.disabled}"
        list=${t.length?this._pickerListId:A}
        @input="${this._handlePickerInput}"
        @change="${this._handlePickerChange}"
      />
      ${t.length?O`
              <datalist id="${this._pickerListId}">
                ${t.map(e=>O`<option value="${e}"></option>`)}
              </datalist>
            `:A}
    `}_swatchTemplate(){let e=this._expandedHexValue?`background-color: #${this._expandedHexValue}`:``;return O`
      <label class="input-color__swatch">
        <span class="input-color__preview" style="${e}"></span>
        ${this._pickerTemplate()}
      </label>
    `}_inputGroupTemplate(){return O`
      <div class="input-color">
        ${this._inputGroupBeforeTemplate()}
        <div class="input-color__control">
          ${this._swatchTemplate()}
          <div class="input-group__container">
            <div class="input-group__prefix" aria-hidden="true">#</div>
            ${this._inputGroupInputTemplate()}
            ${this._inputGroupSuffixTemplate()}
          </div>
        </div>
        ${this._inputGroupAfterTemplate()}
      </div>
    `}};is._browserSupportsColorInputs=null,is._browserSupportsAlphaColorInputs=null,D([j({converter:$o})],is.prototype,`presets`,void 0),D([j({type:Boolean,reflect:!0})],is.prototype,`alpha`,void 0),customElements.get(`craft-input-color`)||customElements.define(`craft-input-color`,is);var as=class extends ie{constructor(...e){super(...e),this.inlineSuffix=!0}_renderSuffix(){return O`<craft-copy-button
      slot="suffix"
      tooltip-label="${P(`Copy`)}"
    ></craft-copy-button>`}get slots(){return{...super.slots,suffix:()=>this._renderSuffix()}}connectedCallback(){super.connectedCallback(),this.readOnly=!0}_copyButton(){return this.querySelector(`craft-copy-button`)}_syncCopyButton(){let e=this._copyButton();e&&(e.value=this.copyValue??this.value)}updated(e){super.updated(e),this.readOnly=!0,this._syncCopyButton()}};D([j({type:String,attribute:`copy-value`})],as.prototype,`copyValue`,void 0),customElements.get(`craft-input-copy`)||customElements.define(`craft-input-copy`,as);var os=class extends ie{constructor(){super(),this.type=`date`}};customElements.get(`craft-input-date`)||customElements.define(`craft-input-date`,os);var ss={fromAttribute:e=>e!==`false`,toAttribute:e=>String(e)},cs=e=>({fromAttribute:t=>t?JSON.parse(t):e(),toAttribute:e=>JSON.stringify(e)}),ls=new WeakSet,us=class extends ie{constructor(){super(),F(this,ls),this.minuteIncrement=30,this.disabledTimeRanges=[],this.forceRoundTime=!1,this.type=`time`}connectedCallback(){super.connectedCallback(),this.addEventListener(`change`,R(ls,this,ds))}disconnectedCallback(){this.removeEventListener(`change`,R(ls,this,ds)),super.disconnectedCallback()}willUpdate(e){super.willUpdate(e),e.has(`minuteIncrement`)&&(this.step=this.minuteIncrement*60)}updated(e){super.updated(e),R(ls,this,fs).call(this)}};function ds(e){if(e.target===this||!(e.target instanceof HTMLInputElement))return;let t=e.target;this.forceRoundTime&&R(ls,this,ps).call(this,t.value)!==t.value&&(this.value=R(ls,this,ps).call(this,t.value),t.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0}))),R(ls,this,fs).call(this)}function fs(){let e=this._control;if(!e)return;let t=R(ls,this,ms).call(this,e.value),n=t!==null&&this.disabledTimeRanges.some(([e,n])=>{let r=R(ls,this,ms).call(this,e),i=R(ls,this,ms).call(this,n);return r!==null&&i!==null&&t>=r&&t<i});e.setCustomValidity(n?`This time is unavailable.`:``)}function ps(e){let t=R(ls,this,ms).call(this,e);if(t===null)return e;let n=Math.max(1,this.minuteIncrement)*60,r=Math.min(86399,Math.round(t/n)*n),i=Math.floor(r/3600),a=Math.floor(r%3600/60);return`${String(i).padStart(2,`0`)}:${String(a).padStart(2,`0`)}`}function ms(e){let t=/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(e);return t?Number(t[1])*3600+Number(t[2])*60+Number(t[3]??0):null}D([j({type:Number,attribute:`minute-increment`})],us.prototype,`minuteIncrement`,void 0),D([j({attribute:`disabled-time-ranges`,converter:cs(()=>[])})],us.prototype,`disabledTimeRanges`,void 0),D([j({type:Boolean,attribute:`force-round-time`})],us.prototype,`forceRoundTime`,void 0),customElements.get(`craft-input-time`)||customElements.define(`craft-input-time`,us);var hs={date:()=>P(`Date`),time:()=>P(`Time`),timezone:()=>P(`Time Zone`)},gs=new WeakSet,_s=new WeakMap,vs=new WeakMap,ys=new WeakMap,bs=new WeakMap,xs=new WeakMap,Ss=class extends M{constructor(...e){super(...e),F(this,gs),this.dateValue=``,this.timeValue=``,this.showDate=!0,this.showTime=!0,this.showTimezone=!1,this.minuteIncrement=30,this.disabledTimeRanges=[],this.forceRoundTime=!1,this.disabled=!1,this.readonly=!1,this.required=!1,this.clearable=!1,z(this,_s,async()=>{this.showDate&&(this.dateValue=``),this.showTime&&(this.timeValue=``),this.showTimezone&&(this.timezone=``),await this.updateComplete,this.dispatchEvent(new Event(`change`,{bubbles:!0})),this.querySelector(`[data-date-time-part] input`)?.focus()}),z(this,vs,void 0),z(this,ys,void 0),z(this,bs,e=>{let t=e.type===`focusin`?e.target:e.relatedTarget;this.toggleAttribute(`input-focused`,t instanceof Element&&this.contains(t)&&t.closest(`[data-date-time-part]`)!==null)}),z(this,xs,e=>{let t=e.target instanceof Element?e.target.closest(`[data-date-time-part]`):null;if(!(t instanceof ie))return;let n=t.value;switch(t.dataset.dateTimePart){case`date`:this.dateValue=n;break;case`time`:this.timeValue=n;break;case`timezone`:this.timezone=n}})}render(){return O`<div class="inputs" part="inputs">
        <slot name="inputs"></slot>
      </div>
      <slot @slotchange=${()=>R(gs,this,Ts).call(this)}></slot>
      ${this.clearable&&!this.disabled&&!this.readonly?O`<craft-button
              part="clear"
              class=${R(gs,this,Cs).call(this)?``:`invisible`}
              type="button"
              icon="xmark"
              aria-label=${P(`Clear`)}
              variant="plain"
              size="small"
              @click=${I(_s,this)}
            ></craft-button>`:null}`}connectedCallback(){super.connectedCallback(),this.addEventListener(`input`,I(xs,this)),this.addEventListener(`focusin`,I(bs,this)),this.addEventListener(`focusout`,I(bs,this)),I(vs,this)??L(vs,this,new ResizeObserver(()=>R(gs,this,Ts).call(this))),I(vs,this).observe(this)}disconnectedCallback(){this.removeEventListener(`input`,I(xs,this)),this.removeEventListener(`focusin`,I(bs,this)),this.removeEventListener(`focusout`,I(bs,this)),I(vs,this)?.disconnect(),I(ys,this)!==void 0&&(cancelAnimationFrame(I(ys,this)),L(ys,this,void 0)),super.disconnectedCallback()}updated(e){super.updated(e),R(gs,this,Es).call(this),R(gs,this,Ds).call(this),R(gs,this,Os).call(this),R(gs,this,Ns).call(this,`locale`,this.locale,!0),R(gs,this,Ns).call(this,`timezone`,this.timezone,!this.showTimezone),this.toggleAttribute(`single`,[this.showDate,this.showTime,this.showTimezone].filter(Boolean).length===1),R(gs,this,Ts).call(this)}};function Cs(){return!!(this.showDate&&this.dateValue||this.showTime&&this.timeValue||this.showTimezone&&this.timezone)}function ws(){let e=this.shadowRoot?.querySelector(`.inputs`);if(!e)return;let t=this.getBoundingClientRect(),n=e.getBoundingClientRect(),r=getComputedStyle(this),i=r.direction===`rtl`?n.left-t.left-parseFloat(r.borderLeftWidth):t.right-parseFloat(r.borderRightWidth)-n.right;e.style.setProperty(`--_beside-size`,`${Math.max(0,i)}px`)}function Ts(){I(ys,this)===void 0&&L(ys,this,requestAnimationFrame(()=>{L(ys,this,void 0);let e=[...this.querySelectorAll(`:scope > [data-date-time-part]`)],t=e.map(e=>e.getBoundingClientRect().top);this.toggleAttribute(`stacked`,t.some(e=>e>(t[0]??e)+1)),e.forEach((e,n)=>{let r=t[n+1];e.toggleAttribute(`data-row-end`,r===void 0||r>t[n]+1)}),R(gs,this,ws).call(this)}))}function Es(){let e=R(gs,this,ks).call(this,`craft-input-date`,`date`,this.showDate);e instanceof os&&(R(gs,this,Ms).call(this,e,`date`,this.dateValue,this.required),e.min=this.min,e.max=this.max,R(gs,this,As).call(this,e))}function Ds(){let e=R(gs,this,ks).call(this,`craft-input-time`,`time`,this.showTime);e instanceof us&&(R(gs,this,Ms).call(this,e,`time`,this.timeValue,this.required),e.min=this.minTime,e.max=this.maxTime,e.minuteIncrement=this.minuteIncrement,e.disabledTimeRanges=this.disabledTimeRanges,e.forceRoundTime=this.forceRoundTime,R(gs,this,As).call(this,e))}function Os(){let e=R(gs,this,ks).call(this,`craft-input`,`timezone`,this.showTimezone);e&&(R(gs,this,Ms).call(this,e,`timezone`,this.timezone??``,!1),R(gs,this,As).call(this,e))}function ks(e,t,n){let r=[...this.children].find(t=>t.tagName.toLowerCase()===e&&t instanceof ie);if(!n)return r?.remove(),null;let i=r??document.createElement(e);return i.dataset.dateTimePart=t,i.slot=`inputs`,i}function As(e){e.parentElement!==this&&this.insertBefore(e,R(gs,this,js).call(this))}function js(){return[...this.children].find(e=>!(e instanceof HTMLElement)||e.dataset.dateTimePart===void 0&&e.dataset.dateTimeMetadata===void 0)??null}function Ms(e,t,n,r){e.name=this.name?`${this.name}[${t}]`:``,e.disabled=this.disabled,e.readOnly=this.readonly,e.required=r,e.value!==n&&(e.value=n),this.describedBy?e.setAttribute(`aria-describedby`,this.describedBy):e.removeAttribute(`aria-describedby`),e.label=hs[t]?.()??t,e.labelSrOnly=!0}function Ns(e,t,n){let r=this.name?`${this.name}[${e}]`:void 0,i=[...this.children].find(t=>t instanceof HTMLInputElement&&t.type===`hidden`&&t.dataset.dateTimeMetadata===e);if(!r||!n){i?.remove();return}let a=i??document.createElement(`input`);a.type=`hidden`,a.dataset.dateTimeMetadata=e,a.name=r,a.value=t??``,i||this.append(a)}Ss.styles=k`
    :host {
      --_border-width: var(
        --c-input-border-width,
        var(--c-form-control-border-width, 1px)
      );
      --_border-color: var(
        --c-input-border-color,
        var(--c-form-control-border-color)
      );
      --_divider-color: var(--c-color-neutral-border-quiet);
      --_height: var(--c-input-height, var(--c-size-control-md));
      --_row-height: calc(var(--_height) - var(--_border-width) * 2);
      --_button-inset: calc(
        (var(--_height) - var(--_border-width) * 2 - var(--c-size-control-sm)) /
          2
      );
      display: inline-flex;
      align-items: stretch;
      max-width: 100%;
      box-sizing: border-box;
      min-height: var(--_height);
      border: var(--_border-width)
        var(--c-input-border-style, var(--c-form-control-border-style, solid))
        var(--_border-color);
      border-radius: var(--c-input-radius, var(--c-radius-md));
      background-color: var(--c-input-fill);
      box-shadow: var(--c-input-shadow);
      overflow: clip;
    }

    :host([width='full']) {
      display: flex;
    }

    /*
      The inputs share a row while they fit at their natural widths, and wrap
      onto rows of their own when they don't. A slotted button stays to their
      right, spanning every row.
    */
    .inputs {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      min-width: 0;
    }

    ::slotted(:is(craft-input, craft-input-date, craft-input-time)) {
      --c-input-border-width: 0px;
      --c-input-radius: 0px;
      --c-input-shadow: none;
      --c-input-fill: transparent;
      --c-input-height: var(--_row-height);
      --c-focus-outline-offset: -2px;
    }

    /* Split the row evenly, but never narrower than an input's own width. */
    slot[name='inputs']::slotted([data-date-time-part]) {
      flex: 1 1 0;
      min-width: max-content;
    }

    slot[name='inputs']::slotted([data-date-time-part]:not(:first-child)) {
      border-inline-start: var(--_border-width) solid var(--_divider-color);
    }

    /*
      Stacked, the divider runs above the input instead, across the whole
      field, beside slotted content too, so the host draws it between rows.
      The input's borders stay as wide, just transparent, so the inputs need
      the same room either way and don't flip back and forth at the
      threshold.
    */
    :host([stacked])
      slot[name='inputs']::slotted([data-date-time-part]:not(:first-child)) {
      border-inline-start-color: transparent;
      border-block-start: var(--_border-width) solid transparent;
    }

    :host([stacked]) {
      --_focus-outline-width: var(--c-focus-outline-width);
      background-image: repeating-linear-gradient(
        to bottom,
        transparent 0 var(--_row-height),
        var(--_divider-color) 0 calc(var(--_row-height) + var(--_border-width))
      );
    }

    /*
      Stacked, a part that ends its row reaches across any slotted content
      beside the inputs, and draws the focus ring in place of its input, so the
      ring spans the whole field. The padding matches the margin, so the part
      takes up the same room and the inputs wrap the same way.
    */
    :host([stacked])
      slot[name='inputs']::slotted([data-date-time-part][data-row-end]) {
      --c-focus-outline-width: 0px;
      margin-inline-end: calc(var(--_beside-size, 0px) * -1);
      padding-inline-end: var(--_beside-size, 0px);
    }

    :host([stacked])
      slot[name='inputs']::slotted([data-date-time-part][data-row-end]:focus-within) {
      outline: var(--_focus-outline-width) solid var(--c-color-focus-outline);
      outline-offset: -2px;
    }

    /*
      Slotted controls, such as a clear button, sit inside the border too, at
      their own size, with no divider before them.
    */
    slot:not([name])::slotted(*),
    [part='clear'] {
      flex: none;
      align-self: center;
      margin-inline-end: var(--_button-inset);
    }

    :host([stacked]) slot:not([name])::slotted(*),
    :host([stacked]) [part='clear'] {
      align-self: end;
      margin-block-end: var(--_button-inset);
    }

    /* Hidden rather than removed, so the inputs keep the same width */
    [part='clear'].invisible {
      visibility: hidden;
    }

    :host([width='full']) .inputs {
      flex: 1 1 auto;
    }

    /*
      A lone date or time input reads as an ordinary input: the whole field,
      clear button included, takes the usual focus ring, standing off its
      border, rather than one inset around the input.
    */
    :host([single]) slot[name='inputs']::slotted([data-date-time-part]) {
      --c-focus-outline-width: 0px;
    }

    :host([single][input-focused]) {
      outline: var(--c-focus-outline-width) var(--c-focus-outline-style)
        var(--c-color-focus-outline);
      outline-offset: var(--c-focus-outline-offset);
    }
  `,D([j()],Ss.prototype,`name`,void 0),D([j({attribute:`date-value`})],Ss.prototype,`dateValue`,void 0),D([j({attribute:`time-value`})],Ss.prototype,`timeValue`,void 0),D([j()],Ss.prototype,`locale`,void 0),D([j()],Ss.prototype,`timezone`,void 0),D([j({attribute:`show-date`,converter:ss})],Ss.prototype,`showDate`,void 0),D([j({attribute:`show-time`,converter:ss})],Ss.prototype,`showTime`,void 0),D([j({type:Boolean,attribute:`show-timezone`})],Ss.prototype,`showTimezone`,void 0),D([j()],Ss.prototype,`min`,void 0),D([j()],Ss.prototype,`max`,void 0),D([j({attribute:`min-time`})],Ss.prototype,`minTime`,void 0),D([j({attribute:`max-time`})],Ss.prototype,`maxTime`,void 0),D([j({type:Number,attribute:`minute-increment`})],Ss.prototype,`minuteIncrement`,void 0),D([j({attribute:`disabled-time-ranges`,converter:cs(()=>[])})],Ss.prototype,`disabledTimeRanges`,void 0),D([j({type:Boolean,attribute:`force-round-time`})],Ss.prototype,`forceRoundTime`,void 0),D([j({reflect:!0})],Ss.prototype,`width`,void 0),D([j({type:Boolean})],Ss.prototype,`disabled`,void 0),D([j({type:Boolean})],Ss.prototype,`readonly`,void 0),D([j({type:Boolean})],Ss.prototype,`required`,void 0),D([j({type:Boolean})],Ss.prototype,`clearable`,void 0),D([j({attribute:`described-by`})],Ss.prototype,`describedBy`,void 0),customElements.get(`craft-input-date-time`)||customElements.define(`craft-input-date-time`,Ss);var Ps=class extends ie{constructor(...e){super(...e),this.autocorrect=!1,this.autocapitalize=`off`}static get styles(){return[...super.styles,k`
        .input-group__input {
          font-family: var(--c-font-mono);
          font-size: 0.9em;
        }
      `]}updated(e){super.updated(e),this._control?.setAttribute(`autocorrect`,this.autocorrect?`on`:`off`),this._control?.setAttribute(`autocapitalize`,this.autocapitalize)}};D([j({reflect:!0,converter:{fromAttribute:e=>e!==`off`,toAttribute:e=>e?`on`:`off`}})],Ps.prototype,`autocorrect`,void 0),D([j({reflect:!0,type:String})],Ps.prototype,`autocapitalize`,void 0),customElements.get(`craft-input-handle`)||customElements.define(`craft-input-handle`,Ps);var Fs=e(t(((e,t,n)=>{(function(n,r){if(typeof e==`object`&&typeof t==`object`)t.exports=r();else if(typeof define==`function`&&define.amd)define([],r);else{var i=r();for(var a in i)(typeof e==`object`?e:n)[a]=i[a]}})(Object(typeof self<`u`?self:n),function(){return(function(){var e=[,(function(){typeof Object.getPrototypeOf!=`function`&&(Object.getPrototypeOf=typeof`test`.__proto__==`object`?function(e){return e.__proto__}:function(e){return e.constructor.prototype})}),(function(){Array.prototype.includes||Object.defineProperty(Array.prototype,"includes",{value:function(e,t){if(this==null)throw TypeError(`"this" is null or not defined`);let n=Object(this),r=n.length>>>0;if(r===0)return!1;let i=t|0,a=Math.max(i>=0?i:r-Math.abs(i),0);for(;a<r;){if(n[a]===e)return!0;a++}return!1}})}),(function(){let e=Function.bind.call(Function.call,Array.prototype.reduce),t=Function.bind.call(Function.call,Object.prototype.propertyIsEnumerable),n=Function.bind.call(Function.call,Array.prototype.concat),r=Object.keys;Object.entries||(Object.entries=function(i){return e(r(i),(e,r)=>n(e,typeof r==`string`&&t(i,r)?[[r,i[r]]]:[]),[])})}),(function(){String.prototype.includes||(String.prototype.includes=function(e,t){return typeof t!=`number`&&(t=0),t+e.length>this.length?!1:this.indexOf(e,t)!==-1})}),(function(){if(FormData.Inputmask===void 0){class e extends FormData{constructor(e,t){super(e,t);let n=this.entries(),r;for(;(r=n.next()).done===!1;){let t=r.value[0],n=r.value[1],i=e[t];i&&i.inputmask!==void 0&&!(n instanceof File)&&this.set(t,i.value)}return this}}e.Inputmask=!0,FormData=e}}),(function(e,t,n){var r=o(n(7)),i=n(20),a=n(22);function o(e){return e&&e.__esModule?e:{default:e}}r.default.extendDefinitions({A:{validator:`[A-Za-zА-яЁёÀ-ÿµ]`,casing:`upper`},"&":{validator:`[0-9A-Za-zА-яЁёÀ-ÿµ]`,casing:`upper`},"#":{validator:`[0-9A-Fa-f]`,casing:`upper`}});let s=/25[0-5]|2[0-4][0-9]|[01][0-9][0-9]/;function c(e,t,n,r,i){if(n-1>-1&&t.buffer[n-1]!==`.`?(e=t.buffer[n-1]+e,e=n-2>-1&&t.buffer[n-2]!==`.`?t.buffer[n-2]+e:`0`+e):e=`00`+e,i.greedy&&parseInt(e)>255&&s.test(`00`+e.charAt(2))){let r=[...t.buffer.slice(0,n),`.`,e.charAt(2)];if(r.join(``).match(/\./g).length<4)return{refreshFromBuffer:!0,buffer:r,caret:n+2}}return s.test(e)}r.default.extendAliases({cssunit:{regex:`[+-]?[0-9]+\\.?([0-9]+)?(px|em|rem|ex|%|in|cm|mm|pt|pc)`},url:{regex:`(https?|ftp)://.*`,autoUnmask:!1,keepStatic:!1,tabThrough:!0},ip:{mask:`i{1,3}.j{1,3}.k{1,3}.l{1,3}`,definitions:{i:{validator:c},j:{validator:c},k:{validator:c},l:{validator:c}},onUnMask:function(e,t,n){return e},inputmode:`decimal`,substitutes:{",":`.`}},email:{mask:function({separator:e,quantifier:t}){let n=`*{1,64}[.*{1,64}][.*{1,64}][.*{1,63}]@-{1,63}.-{1,63}[.-{1,63}][.-{1,63}]`,r=n;if(e)for(let i=0;i<t;i++)r+=`[${e}${n}]`;return r},greedy:!1,casing:`lower`,separator:null,quantifier:5,skipOptionalPartCharacter:``,onBeforePaste:function(e,t){return e=e.toLowerCase(),e.replace(`mailto:`,``)},definitions:{"*":{validator:"[0-9１-９A-Za-zА-яЁёÀ-ÿµ!#$%&'*+/=?^_`{|}~-]"},"-":{validator:`[0-9A-Za-z-]`}},onUnMask:function(e,t,n){return e},inputmode:`email`},mac:{mask:`##:##:##:##:##:##`},vin:{mask:`V{13}9{4}`,definitions:{V:{validator:`[A-HJ-NPR-Za-hj-npr-z\\d]`,casing:`upper`}},clearIncomplete:!0,autoUnmask:!0},ssn:{mask:`999-99-9999`,postValidation:function(e,t,n,r,o,s,c){let l=a.getMaskTemplate.call(this,!0,i.getLastValidPosition.call(this),!0,!0);return/^(?!219-09-9999|078-05-1120)(?!666|000|9.{2}).{3}-(?!00).{2}-(?!0{4}).{4}$/.test(l.join(``))}}})}),(function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var r=m(n(8)),i=m(n(9)),a=m(n(10)),o=n(15),s=m(n(11)),c=n(16),l=n(23),u=n(24),d=n(20),f=n(21),p=n(22);function m(e){return e&&e.__esModule?e:{default:e}}let h=s.default.document,g=`_inputmask_opts`;function _(e,t,n){if(!(this instanceof _))return new _(e,t,n);this.dependencyLib=a.default,this.el=void 0,this.events={},this.maskset=void 0,n!==!0&&(Object.prototype.toString.call(e)===`[object Object]`?t=e:(t||={},e&&(t.alias=e)),this.opts=a.default.extend(!0,{},this.defaults,t),this.noMasksCache=t&&t.definitions!==void 0,this.userOptions=t||{},v(this.opts.alias,t,this.opts)),this.refreshValue=!1,this.undoValue=void 0,this.$el=void 0,this.skipInputEvent=!1,this.validationEvent=!1,this.ignorable=!1,this.maxLength,this.mouseEnter=!1,this.clicked=0,this.originalPlaceholder=void 0,this.isComposing=!1,this.lastInputEvent=null,this.hasAlternator=!1}_.prototype={dataAttribute:`data-inputmask`,defaults:r.default,definitions:i.default,aliases:{},masksCache:{},i18n:{},get isRTL(){return this.opts.isRTL||this.opts.numericInput},mask:function(e){let t=this;return typeof e==`string`&&(e=h.getElementById(e)||h.querySelectorAll(e)),e=e.nodeName?[e]:Array.isArray(e)?e:[].slice.call(e),e.forEach(function(e,n){let r=a.default.extend(!0,{},t.opts);if(y(e,r,a.default.extend(!0,{},t.userOptions),t.dataAttribute)){let n=(0,u.generateMaskSet)(r,t.noMasksCache);n!==void 0&&(e.inputmask!==void 0&&(e.inputmask.opts.autoUnmask=!0,e.inputmask.remove()),e.inputmask=new _(void 0,void 0,!0),e.inputmask.opts=r,e.inputmask.noMasksCache=t.noMasksCache,e.inputmask.userOptions=a.default.extend(!0,{},t.userOptions),e.inputmask.el=e,e.inputmask.$el=(0,a.default)(e),e.inputmask.maskset=n,a.default.data(e,g,t.userOptions),l.mask.call(e.inputmask))}}),e&&e[0]&&e[0].inputmask||this},option:function(e,t){if(typeof e==`string`)return this.opts[e];if(typeof e==`object`)return a.default.extend(this.userOptions,e),this.el&&t!==!0&&this.mask(this.el),this},unmaskedvalue:function(e){if(this.maskset=this.maskset||(0,u.generateMaskSet)(this.opts,this.noMasksCache),this.el===void 0||e!==void 0){let t=(typeof this.opts.onBeforeMask==`function`&&this.opts.onBeforeMask.call(this,e,this.opts)||e).split(``);c.checkVal.call(this,void 0,!1,!1,t),typeof this.opts.onBeforeWrite==`function`&&this.opts.onBeforeWrite.call(this,void 0,d.getBuffer.call(this),0,this.opts)}return c.unmaskedvalue.call(this,this.el)},remove:function(){if(this.el){a.default.data(this.el,g,null);let e=this.opts.autoUnmask?(0,c.unmaskedvalue)(this.el):this._valueGet(this.opts.autoUnmask);e===d.getBufferTemplate.call(this).join(``)?this._valueSet(``):this._valueSet(e,this.opts.autoUnmask),o.EventRuler.off(this.el);let t;Object.getOwnPropertyDescriptor&&Object.getPrototypeOf?(t=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(this.el),`value`),t&&this.__valueGet&&Object.defineProperty(this.el,"value",{get:this.__valueGet,set:this.__valueSet,configurable:!0})):h.__lookupGetter__&&this.el.__lookupGetter__(`value`)&&this.__valueGet&&(this.el.__defineGetter__(`value`,this.__valueGet),this.el.__defineSetter__(`value`,this.__valueSet)),this.el.inputmask=void 0}return this.el},getemptymask:function(){return this.maskset=this.maskset||(0,u.generateMaskSet)(this.opts,this.noMasksCache),(this.isRTL?d.getBufferTemplate.call(this).reverse():d.getBufferTemplate.call(this)).join(``)},hasMaskedValue:function(){return!this.opts.autoUnmask},isComplete:function(){return this.maskset=this.maskset||(0,u.generateMaskSet)(this.opts,this.noMasksCache),f.isComplete.call(this,d.getBuffer.call(this))},getmetadata:function(){if(this.maskset=this.maskset||(0,u.generateMaskSet)(this.opts,this.noMasksCache),Array.isArray(this.maskset.metadata)){let e=p.getMaskTemplate.call(this,!0,0,!1).join(``);return this.maskset.metadata.forEach(function(t){return t.mask!==e||(e=t,!1)}),e}return this.maskset.metadata},isValid:function(e){if(this.maskset=this.maskset||(0,u.generateMaskSet)(this.opts,this.noMasksCache),e){let t=(typeof this.opts.onBeforeMask==`function`&&this.opts.onBeforeMask.call(this,e,this.opts)||e).split(``);c.checkVal.call(this,void 0,!0,!1,t)}let t=c.clearOptionalTail.call(this,[]),n=f.isComplete.call(this,t),r=e===(this.isRTL?t.reverse().join(``):t.join(``));return n&&(e===void 0||r)},format:function(e,t){this.maskset=this.maskset||(0,u.generateMaskSet)(this.opts,this.noMasksCache);let n=(typeof this.opts.onBeforeMask==`function`&&this.opts.onBeforeMask.call(this,e,this.opts)||e).split(``);c.checkVal.call(this,void 0,!0,!1,n);let r=this.isRTL?d.getBuffer.call(this).slice().reverse().join(``):d.getBuffer.call(this).join(``);return t?{value:r,metadata:this.getmetadata()}:r},setValue:function(e){this.el&&(0,a.default)(this.el).trigger(`setvalue`,[e])},analyseMask:u.analyseMask};function v(e,t,n){let r=_.prototype.aliases[e];return r?(r.alias&&v(r.alias,void 0,n),a.default.extend(!0,n,r),a.default.extend(!0,n,t),!0):(n.mask===null&&(n.mask=e),!1)}function y(e,t,n,r){function i(t,i){let a=r===``?t:r+`-`+t;i=i===void 0?e.getAttribute(a):i,i!==null&&(typeof i==`string`&&(t.startsWith(`on`)?i=s.default[i]:i===`false`?i=!1:i===`true`?i=!0:t===`mask`&&(i=i.replace(/\\\\/g,`\\`))),n[t]=i)}if(t.importDataAttributes===!0){let a=e.getAttribute(r),o,s,c,l;if(a&&a!==``&&(a=a.replace(/'/g,`"`),s=JSON.parse(`{`+a+`}`)),s){for(l in c=void 0,s)if(l.toLowerCase()===`alias`){c=s[l];break}}for(o in i(`alias`,c),n.alias&&v(n.alias,n,t),t){if(s){for(l in c=void 0,s)if(l.toLowerCase()===o.toLowerCase()){c=s[l];break}}i(o,c)}}return a.default.extend(!0,t,n),(e.dir===`rtl`||t.rightAlign)&&(e.style.textAlign=`right`),(e.dir===`rtl`||t.numericInput)&&(e.dir=`ltr`,e.removeAttribute(`dir`),t.isRTL=!0),Object.keys(n).length}_.extendDefaults=function(e){a.default.extend(!0,_.prototype.defaults,e)},_.extendDefinitions=function(e){a.default.extend(!0,_.prototype.definitions,e)},_.extendAliases=function(e){a.default.extend(!0,_.prototype.aliases,e)},_.format=function(e,t,n){return _(t).format(e,n)},_.unmask=function(e,t){return _(t).unmaskedvalue(e)},_.isValid=function(e,t){return _(t).isValid(e)},_.remove=function(e){typeof e==`string`&&(e=h.getElementById(e)||h.querySelectorAll(e)),e=e.nodeName?[e]:e;for(let t=0;t<e.length;t++)e[t].inputmask&&e[t].inputmask.remove()},_.setValue=function(e,t){typeof e==`string`&&(e=h.getElementById(e)||h.querySelectorAll(e)),e=e.nodeName?[e]:e,e.forEach(function(e){e.inputmask?e.inputmask.setValue(t):(0,a.default)(e).trigger(`setvalue`,[t])})},_.dependencyLib=a.default,s.default.Inputmask=_,t.default=_}),(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0,t.default={_maxTestPos:500,placeholder:`_`,optionalmarker:[`[`,`]`],quantifiermarker:[`{`,`}`],groupmarker:[`(`,`)`],alternatormarker:`|`,escapeChar:`\\`,mask:null,regex:null,oncomplete:()=>{},onincomplete:()=>{},oncleared:()=>{},repeat:0,greedy:!1,autoUnmask:!1,removeMaskOnSubmit:!1,clearMaskOnLostFocus:!0,insertMode:!0,insertModeVisual:!0,clearIncomplete:!1,alias:null,onKeyDown:()=>{},onBeforeMask:null,onBeforePaste:function(e,t){return typeof t.onBeforeMask==`function`?t.onBeforeMask.call(this,e,t):e},onBeforeWrite:null,onUnMask:null,outputMask:null,showMaskOnFocus:!0,showMaskOnHover:!0,onKeyValidation:()=>{},skipOptionalPartCharacter:` `,numericInput:!1,rightAlign:!1,undoOnEscape:!0,radixPoint:``,_radixDance:!1,groupSeparator:``,keepStatic:null,positionCaretOnTab:!0,tabThrough:!1,supportsInputType:[`text`,`tel`,`url`,`password`,`search`],isComplete:null,preValidation:null,postValidation:null,staticDefinitionSymbol:void 0,jitMasking:!1,nullable:!0,inputEventOnly:!1,noValuePatching:!1,positionCaretOnClick:`lvp`,casing:null,inputmode:`text`,importDataAttributes:!0,shiftPositions:!0,usePrototypeDefinitions:!0,validationEventTimeOut:3e3,substitutes:{}}}),(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0,t.default={9:{validator:`\\p{N}`,definitionSymbol:`*`},a:{validator:`\\p{L}`,definitionSymbol:`*`},"*":{validator:`[\\p{L}\\p{N}]`}}}),(function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var r=s(n(11)),i=s(n(12)),a=n(13),o=s(n(14));function s(e){return e&&e.__esModule?e:{default:e}}let c=r.default.document;function l(e){if(e instanceof l)return e;if(!(this instanceof l))return new l(e);e!=null&&e!==r.default&&(this[0]=e.nodeName?e:e[0]!==void 0&&e[0].nodeName?e[0]:c.querySelector(e),this[0]!==void 0&&this[0]!==null&&(0,i.default)(this[0],`events`,(0,i.default)(this[0],`events`)||{}))}l.prototype={on:a.on,off:a.off,trigger:a.trigger},l.extend=o.default,l.data=i.default,l.Event=a.Event,t.default=l}),(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0,t.default=typeof window<`u`&&window.document&&window.document.createElement?window:{}}),(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=n;function n(e,t,n){if(n===void 0)return e.__data?e.__data[t]:null;e.__data=e.__data||{},e.__data[t]=n}}),(function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.Event=void 0,t.off=f,t.on=d,t.trigger=p;var r=s(n(11)),i=s(n(12)),a=s(n(14)),o=s(n(10));function s(e){return e&&e.__esModule?e:{default:e}}let c=r.default.document;function l(e){return e instanceof Element&&(0,i.default)(e,`events`)}let u=t.Event=void 0;typeof r.default.CustomEvent==`function`?t.Event=u=r.default.CustomEvent:r.default.Event&&c&&c.createEvent?(t.Event=u=function(e,t){t||={bubbles:!1,cancelable:!1,composed:!0,detail:void 0};let n=c.createEvent(`CustomEvent`);return n.initCustomEvent(e,t.bubbles,t.cancelable,t.detail),n},u.prototype=r.default.Event.prototype):typeof Event<`u`&&(t.Event=u=Event);function d(e,t){if(!this[0]||!l(this[0]))return this;let n=this[0],r=(0,i.default)(n,`events`),a=(e,i)=>{n.addEventListener?n.addEventListener(e,t,!1):n.attachEvent&&n.attachEvent(`on${e}`,t),r[e]=r[e]||{},r[e][i]=r[e][i]||[],r[e][i].push(t)};return e.split(` `).forEach(e=>{let[t,n=`global`]=e.split(`.`);a(t,n)}),this}function f(e,t){let n,r;function a(e,t,i){if(e in n){if(r.removeEventListener?r.removeEventListener(e,i,!1):r.detachEvent&&r.detachEvent(`on${e}`,i),t===`global`)for(let t in n[e])n[e][t].splice(n[e][t].indexOf(i),1);else n[e][t].splice(n[e][t].indexOf(i),1)}}function o(e,r){let i=[],a,o;if(e.length>0){let s=r?[r]:Object.keys(n[e]);for(let c=0;c<s.length;c++)if(r=s[c],t===void 0)for(a=0,o=n[e][r]?.length||0;a<o;a++)i.push({ev:e,namespace:r,handler:n[e][r][a]});else i.push({ev:e,namespace:r,handler:t})}else if(r.length>0){for(let e in n)if(n[e][r]){if(t===void 0)for(a=0,o=n[e][r].length;a<o;a++)i.push({ev:e,namespace:r,handler:n[e][r][a]});else i.push({ev:e,namespace:r,handler:t})}}return i}return l(this[0])&&(n=(0,i.default)(this[0],`events`),r=this[0],e||=Object.keys(n).join(` `),e!==``&&e.split(` `).forEach(e=>{let[t,n]=e.split(`.`);o(t,n).forEach(({ev:e,handler:t,namespace:n})=>{a(e,n,t)})})),this}function p(e){if(l(this[0])){let t=(0,i.default)(this[0],`events`),n=this[0],r=typeof e==`string`?e.split(` `):[e.type];for(let i=0;i<r.length;i++){let s=r[i].split(`.`),l=s[0],u=s[1]||`global`;if(c!==void 0){let t,r={bubbles:!0,cancelable:!0,composed:!0,detail:arguments[1]};if(c.createEvent){try{switch(l){case`input`:r.inputType=`insertText`,t=new InputEvent(l,r);break;default:t=new CustomEvent(l,r)}}catch{t=c.createEvent(`CustomEvent`),t.initCustomEvent(l,r.bubbles,r.cancelable,r.detail)}e.type&&(0,a.default)(t,e),n.dispatchEvent(t)}else t=c.createEventObject(),t.eventType=l,t.detail=arguments[1],e.type&&(0,a.default)(t,e),n.fireEvent(`on`+t.eventType,t)}else if(t[l]!==void 0){arguments[0]=arguments[0].type?arguments[0]:o.default.Event(arguments[0]),arguments[0].detail=arguments.slice(1);let e=t[l];(u===`global`?Object.values(e).flat():e[u]).forEach(e=>e.apply(n,arguments))}}}return this}}),(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=n;function n(){let e,t,r,i,a,o,s=arguments[0]||{},c=1,l=arguments.length,u=!1;for(typeof s==`boolean`&&(u=s,s=arguments[c]||{},c++),typeof s!=`object`&&typeof s!=`function`&&(s={});c<l;c++)if((e=arguments[c])!=null)for(t in e)r=s[t],i=e[t],s!==i&&(u&&i&&(Object.prototype.toString.call(i)===`[object Object]`||(a=Array.isArray(i)))?(a?(a=!1,o=r&&Array.isArray(r)?r:[]):o=r&&Object.prototype.toString.call(r)===`[object Object]`?r:{},s[t]=n(u,o,i)):i!==void 0&&(s[t]=i));return s}}),(function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.EventRuler=void 0;var r=n(16),i=s(n(7)),a=n(19),o=n(20);function s(e){return e&&e.__esModule?e:{default:e}}t.EventRuler={on:function(e,t,n){let s=e.inputmask.dependencyLib,c=function(t){t.originalEvent&&(t=t.originalEvent||t,arguments[0]=t);let c=this,l=c.inputmask,u=l?l.opts:void 0,d;if(l===void 0&&this.nodeName!==`FORM`){let e=s.data(c,`_inputmask_opts`);s(c).off(),e&&new i.default(e).mask(c)}else if(![`submit`,`reset`,`setvalue`].includes(t.type)&&this.nodeName!==`FORM`&&(c.disabled||c.readOnly&&!(t.type===`keydown`&&t.ctrlKey&&t.key===a.keys.c||u.tabThrough===!1&&t.key===a.keys.Tab)))t.preventDefault();else{switch(t.type){case`input`:if(l.skipInputEvent===!0)return l.skipInputEvent=!1,t.preventDefault();l.lastInputEvent={time:Date.now(),data:t.data};break;case`keydown`:if(l.lastInputEvent&&Date.now()-l.lastInputEvent.time<10&&l.lastInputEvent.data===t.key)return!1;break;case`click`:case`focus`:if(l.validationEvent)return l.validationEvent=!1,e.blur(),(0,r.HandleNativePlaceholder)(e,(l.isRTL?o.getBufferTemplate.call(l).slice().reverse():o.getBufferTemplate.call(l)).join(``)),setTimeout(function(){e.focus()},u.validationEventTimeOut),!1;d=arguments,setTimeout(function(){e.inputmask&&n.apply(c,d)},0);return}let i=n.apply(c,arguments);return i===!1&&(t.preventDefault(),t.stopPropagation()),i}};t=`${t}.inputmask`,[`submit.inputmask`,`reset.inputmask`].includes(t)?(c=c.bind(e),e.form!==null&&s(e.form).on(t,c)):s(e).on(t,c)},off:function(e,t){if(e.inputmask){let n=e.inputmask.dependencyLib;n(e).off(t||`.inputmask`)}}}}),(function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.HandleNativePlaceholder=m,t.applyInputValue=d,t.checkVal=p,t.clearOptionalTail=f,t.unmaskedvalue=h,t.writeBuffer=g;var r=n(17),i=n(18),a=u(n(7)),o=n(19),s=n(20),c=n(21),l=n(22);function u(e){return e&&e.__esModule?e:{default:e}}function d(e,t,n,r){let i=e?e.inputmask:this,a=i.opts;e.inputmask.refreshValue=!1,r!==!0&&typeof a.onBeforeMask==`function`&&(t=a.onBeforeMask.call(i,t,a)||t),t=(t||``).toString().split(``),p(e,!0,!1,t,n),i.undoValue=i._valueGet(!0),(a.clearMaskOnLostFocus||a.clearIncomplete)&&e.inputmask._valueGet()===s.getBufferTemplate.call(i).join(``)&&s.getLastValidPosition.call(i)===-1&&e.inputmask._valueSet(``)}function f(e){let t=this;e.length=0;let n=l.getMaskTemplate.call(t,!0,0,!0,void 0,!0),r;for(;(r=n.shift())!==void 0;)e.push(r);return e}function p(e,t,n,r,a){let o=e?e.inputmask:this,u=o.maskset,d=o.opts,f=o.dependencyLib,p=r.slice(),m=``,h=-1,_,v=d.skipOptionalPartCharacter;d.skipOptionalPartCharacter=``;function y(e,t){let n=l.getMaskTemplate.call(o,!0,0).slice(e,s.seekNext.call(o,e,!1,!1)).join(``).replace(/'/g,``),r=n.indexOf(t);for(;r>0&&n[r-1]===` `;)r--;let i=r===0&&!s.isMask.call(o,e)&&(l.getTest.call(o,e).match.nativeDef===t.charAt(0)||l.getTest.call(o,e).match.static===!0&&l.getTest.call(o,e).match.nativeDef===`'`+t.charAt(0)||l.getTest.call(o,e).match.nativeDef===` `&&(l.getTest.call(o,e+1).match.nativeDef===t.charAt(0)||l.getTest.call(o,e+1).match.static===!0&&l.getTest.call(o,e+1).match.nativeDef===`'`+t.charAt(0)));if(!i&&r>0&&!s.isMask.call(o,e,!1,!0)){let t=s.seekNext.call(o,e);o.caretPos.begin<t&&(o.caretPos={begin:t})}return i}s.resetMaskSet.call(o,!1),o.clicked=0,h=d.radixPoint?s.determineNewCaretPosition.call(o,{begin:0,end:0},!1,d.__financeInput===!1?`radixFocus`:void 0).begin:0,u.p=h,o.caretPos={begin:h};let b=[],x=o.caretPos;if(p.forEach(function(e,t){if(e!==void 0){let r=new f.Event(`_checkval`);r.key=e,m+=e;let a=s.getLastValidPosition.call(o,void 0,!0);y(h,m)?_=l.getTest.call(o,t).match.static===!0&&i.EventHandlers.keypressEvent.call(o,r,!0,!1,n,a+1):(_=i.EventHandlers.keypressEvent.call(o,r,!0,!1,n,o.caretPos.begin),_&&(h=o.caretPos.begin+1,m=``)),_?(_.pos!==void 0&&u.validPositions[_.pos]&&u.validPositions[_.pos].match.static===!0&&u.validPositions[_.pos].alternation===void 0&&(b.push(_.pos),o.isRTL||(_.forwardPosition=_.pos+1)),g.call(o,void 0,s.getBuffer.call(o),_.forwardPosition,r,!1),o.caretPos={begin:_.forwardPosition,end:_.forwardPosition},x=o.caretPos):u.validPositions[t]===void 0&&p[t]===l.getPlaceholder.call(o,t)&&s.isMask.call(o,t,!0)?o.caretPos.begin++:o.caretPos=x}}),b.length>0){let e,t,r=s.seekNext.call(o,-1,void 0,!1);if(!c.isComplete.call(o,s.getBuffer.call(o))&&b.length<=r||c.isComplete.call(o,s.getBuffer.call(o))&&b.length>0&&b.length!==r&&b[0]===0){let a=r;for(;(e=b.shift())!==void 0;)if(e<a){let r=new f.Event(`_checkval`);if(t=u.validPositions[e],t.generatedInput=!0,r.key=t.input,_=i.EventHandlers.keypressEvent.call(o,r,!0,!1,n,a),_&&_.pos!==void 0&&_.pos!==e&&u.validPositions[_.pos]&&u.validPositions[_.pos].match.static===!0)b.push(_.pos);else if(!_)break;a++}}else for(;e=b.pop();)t=u.validPositions[e],t&&u.validPositions[e+1]===void 0&&delete u.validPositions[e]}t&&g.call(o,e,s.getBuffer.call(o),_?_.forwardPosition:o.caretPos.begin,a||new f.Event(`checkval`),a&&(a.type===`input`&&o.undoValue!==s.getBuffer.call(o).join(``)||a.type===`paste`)),d.skipOptionalPartCharacter=v}function m(e,t){let n=e?e.inputmask:this;if(r.ie){if(e.inputmask._valueGet()!==t&&(e.placeholder!==t||e.placeholder===``)){let r=s.getBuffer.call(n).slice(),i=e.inputmask._valueGet();if(i!==t){let t=s.getLastValidPosition.call(n);t===-1&&i===s.getBufferTemplate.call(n).join(``)?r=[]:t!==-1&&f.call(n,r),g(e,r)}}}else e.placeholder!==t&&(e.placeholder=t,e.placeholder===``&&e.removeAttribute(`placeholder`))}function h(e){let t=e?e.inputmask:this,n=t.opts,r=t.maskset;if(e){if(e.inputmask===void 0)return e.value;e.inputmask&&e.inputmask.refreshValue&&d(e,e.inputmask._valueGet(!0))}let i=[],o=r.validPositions;for(let e=0,t=o.length;e<t;e++)o[e]&&o[e].match&&(o[e].match.static!=1||n.keepStatic!==!0&&Array.isArray(r.metadata)&&o[e].generatedInput!==!0)&&i.push(o[e].input);let c=i.length===0?``:(t.isRTL?i.reverse():i).join(``);if(typeof n.onUnMask==`function`){let e=(t.isRTL?s.getBuffer.call(t).slice().reverse():s.getBuffer.call(t)).join(``);c=n.onUnMask.call(t,e,c,n)}return n.outputMask&&c.length>0?a.default.format(c,{...n,mask:n.outputMask,alias:null}):c}function g(e,t,n,r,i){let a=e?e.inputmask:this,l=a.opts,u=a.dependencyLib;if(r&&typeof l.onBeforeWrite==`function`){let e=l.onBeforeWrite.call(a,r,t,n,l);if(e){if(e.refreshFromBuffer){let n=e.refreshFromBuffer;c.refreshFromBuffer.call(a,n===!0?n:n.start,n.end,e.buffer||t),t=s.getBuffer.call(a,!0)}n!==void 0&&(n=e.caret===void 0?n:e.caret)}}if(e!==void 0&&(e.inputmask._valueSet(t.join(``)),n!==void 0&&(r===void 0||r.type!==`blur`)&&s.caret.call(a,e,n,void 0,void 0,r!==void 0&&r.type===`keydown`&&(r.key===o.keys.Delete||r.key===o.keys.Backspace)),e.inputmask.writeBufferHook===void 0||e.inputmask.writeBufferHook(n),i===!0)){let n=u(e),r=e.inputmask._valueGet();e.inputmask.skipInputEvent=!0,n.trigger(`input`),setTimeout(function(){r===s.getBufferTemplate.call(a).join(``)?n.trigger(`cleared`):c.isComplete.call(a,t)===!0&&n.trigger(`complete`)},0)}}}),(function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.mobile=t.iphone=t.ie=void 0;var r=i(n(11));function i(e){return e&&e.__esModule?e:{default:e}}let a=r.default.navigator&&r.default.navigator.userAgent||``;t.ie=a.indexOf(`MSIE `)>0||a.indexOf(`Trident/`)>0,t.mobile=!!(navigator.userAgentData?.mobile??((matchMedia(`(pointer:coarse)`).matches||navigator.maxTouchPoints)&&innerWidth<=1024||/Mobi|Android|iPhone/i.test(a))),t.iphone=/iphone/i.test(a)}),(function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.EventHandlers=void 0;var r=n(17),i=u(n(11)),a=n(16),o=n(19),s=n(20),c=n(21),l=n(22);function u(e){return e&&e.__esModule?e:{default:e}}let d=t.EventHandlers={keyEvent:function(e,t,n,i,u){let f=this.inputmask,p=f.opts,m=f.dependencyLib,h=f.maskset,g=this,_=m(g),v=e.key,y=s.caret.call(f,g),b=p.onKeyDown.call(this,e,s.getBuffer.call(f),y,p);if(b!==void 0)return b;if(v===o.keys.Backspace||v===o.keys.Delete||r.iphone&&v===o.keys.BACKSPACE_SAFARI||e.ctrlKey&&v===o.keys.x&&!(`oncut`in g))e.preventDefault(),c.handleRemove.call(f,g,v,y),(0,a.writeBuffer)(g,s.getBuffer.call(f,!0),h.p,e,g.inputmask._valueGet()!==s.getBuffer.call(f).join(``));else if(v===o.keys.End||v===o.keys.PageDown){e.preventDefault();let t=s.seekNext.call(f,s.getLastValidPosition.call(f));s.caret.call(f,g,e.shiftKey?y.begin:t,t,!0)}else v===o.keys.Home&&!e.shiftKey||v===o.keys.PageUp?(e.preventDefault(),s.caret.call(f,g,0,e.shiftKey?y.begin:0,!0)):p.undoOnEscape&&v===o.keys.Escape&&e.altKey!==!0?((0,a.checkVal)(g,!0,!1,f.undoValue.split(``)),_.trigger(`click`)):v===o.keys.Insert&&!(e.shiftKey||e.ctrlKey)&&f.userOptions.insertMode===void 0?c.isSelection.call(f,y)?p.insertMode=!p.insertMode:(p.insertMode=!p.insertMode,s.caret.call(f,g,y.begin,y.begin)):p.tabThrough===!0&&v===o.keys.Tab?e.shiftKey===!0?(y.end=s.seekPrevious.call(f,y.end,!0),l.getTest.call(f,y.end-1).match.static===!0&&y.end--,y.begin=s.seekPrevious.call(f,y.end,!0),y.begin>=0&&y.end>0&&(e.preventDefault(),s.caret.call(f,g,y.begin,y.end))):(y.begin=s.seekNext.call(f,y.begin,!0),y.end=s.seekNext.call(f,y.begin,!0),y.end<h.maskLength&&y.end--,y.begin<=h.maskLength&&(e.preventDefault(),s.caret.call(f,g,y.begin,y.end))):e.shiftKey||(p.insertModeVisual&&p.insertMode===!1?v===o.keys.ArrowRight?setTimeout(function(){let e=s.caret.call(f,g);s.caret.call(f,g,e.begin)},0):v===o.keys.ArrowLeft&&setTimeout(function(){let e={begin:s.translatePosition.call(f,g.inputmask.caretPos.begin),end:s.translatePosition.call(f,g.inputmask.caretPos.end)};f.isRTL?s.caret.call(f,g,e.begin+(e.begin===h.maskLength?0:1)):s.caret.call(f,g,e.begin-(e.begin===0?0:1))},0):f.keyEventHook===void 0||f.keyEventHook(e));return f.isComposing=v===o.keys.Process||v===o.keys.Unidentified,f.ignorable=v===void 0||v.length>1,d.keypressEvent.call(f,e,t,n,i,u)},keypressEvent:function(e,t,n,r,i){let l=this.inputmask||this,u=l.opts,d=l.dependencyLib,f=l.maskset,p=l.el,m=d(p),h=e.key;if(t!==!0&&!(e.ctrlKey&&e.altKey&&!l.ignorable)&&(e.ctrlKey||e.metaKey||l.ignorable))h===o.keys.Enter&&l.undoValue!==l._valueGet(!0)&&(l.undoValue=l._valueGet(!0),setTimeout(function(){m.trigger(`change`)},0));else if(h){let o=t?{begin:i,end:i}:s.caret.call(l,p),d;t||(h=u.substitutes[h]||h),f.writeOutBuffer=!0;let m=c.isValid.call(l,o,h,r,void 0,void 0,void 0,t);if(m!==!1&&(s.resetMaskSet.call(l,!0),d=m.caret===void 0?s.seekNext.call(l,m.pos.begin?m.pos.begin:m.pos):m.caret,f.p=d),d=u.numericInput&&m.caret===void 0?s.seekPrevious.call(l,d):d,n!==!1&&(setTimeout(function(){u.onKeyValidation.call(p,h,m)},0),f.writeOutBuffer&&m!==!1)){let n=s.getBuffer.call(l);(0,a.writeBuffer)(p,n,d,e,t!==!0)}if(e.preventDefault(),t)return m!==!1&&(m.forwardPosition=d),m}},pasteEvent:async function(e){function t(t,n,r,i,c){let l=s.caret.call(t,n,void 0,void 0,!0),u=r.substr(0,l.begin),d=r.substr(l.end,r.length);if(u==(t.isRTL?s.getBufferTemplate.call(t).slice().reverse():s.getBufferTemplate.call(t)).slice(0,l.begin).join(``)&&(u=``),d==(t.isRTL?s.getBufferTemplate.call(t).slice().reverse():s.getBufferTemplate.call(t)).slice(l.end).join(``)&&(d=``),i=u+i+d,t.isRTL&&o.numericInput!==!0){i=i.split(``);for(let e of s.getBufferTemplate.call(t))i[0]===e&&i.shift();i=i.reverse().join(``)}let f=i;if(typeof c==`function`){if(f=c.call(t,f,o),f===!1)return!1;f||=r}(0,a.checkVal)(n,!0,!1,f.toString().split(``),e)}let n=this,r=this.inputmask,o=r.opts,c=r._valueGet(!0),l;r.skipInputEvent=!0,e.clipboardData&&e.clipboardData.getData?l=e.clipboardData.getData(`text/plain`):i.default.clipboardData&&i.default.clipboardData.getData&&(l=i.default.clipboardData.getData(`Text`)),t(r,n,c,l,o.onBeforePaste),e.preventDefault()},inputFallBackEvent:function(e){let t=this.inputmask,n=t.opts,i=t.dependencyLib;function c(e,r,i){let a=e.substr(0,i.begin).split(``),o=e.substr(i.begin).split(``),c=r.substr(0,i.begin).split(``),u=r.substr(i.begin).split(``),d=a.length>=c.length?a.length:c.length,f=o.length>=u.length?o.length:u.length,p,m,h=``,g=[],_;for(;a.length<d;)a.push(`~`);for(;c.length<d;)c.push(`~`);for(;o.length<f;)o.unshift(`~`);for(;u.length<f;)u.unshift(`~`);let v=a.concat(o),y=c.concat(u);for(m=0,p=v.length;m<p;m++)switch(_=l.getPlaceholder.call(t,s.translatePosition.call(t,m)),h){case`insertText`:y[m-1]===v[m]&&i.begin==v.length-1&&g.push(v[m]),m=p;break;case`insertReplacementText`:v[m]===`~`?i.end++:m=p;break;case`deleteContentBackward`:v[m]===`~`?i.end++:m=p;break;default:v[m]!==y[m]&&((v[m+1]===`~`||v[m+1]===_||v[m+1]===void 0)&&(y[m]===_&&y[m+1]===`~`||y[m]===`~`)||y[m+1]===`~`&&y[m]===v[m+1]?(h=`insertText`,g.push(v[m]),i.begin--,i.end--):v[m]!==_&&v[m]!==`~`&&(v[m+1]===`~`||y[m]!==v[m]&&y[m+1]===v[m+1])?(h=`insertReplacementText`,g.push(v[m]),i.begin--):v[m]===`~`?(h=`deleteContentBackward`,(s.isMask.call(t,s.translatePosition.call(t,m),!0)||y[m]===n.radixPoint)&&i.end++):m=p)}return{action:h,data:g,caret:i}}let u=this,f=u.inputmask._valueGet(!0),p=(t.isRTL?s.getBuffer.call(t).slice().reverse():s.getBuffer.call(t)).join(``),m=s.caret.call(t,u,void 0,void 0,!0),h;if(p!==f){if(h=c(f,p,m),u.getRootNode().activeElement!==u&&u.focus(),(0,a.writeBuffer)(u,s.getBuffer.call(t)),s.caret.call(t,u,m.begin,m.end,!0),!r.mobile&&t.skipNextInsert&&e.inputType===`insertText`&&h.action===`insertText`&&t.isComposing)return!1;switch(t.skipNextInsert=!!(e.inputType===`insertCompositionText`&&h.action===`insertText`&&t.isComposing),h.action){case`insertText`:case`insertReplacementText`:h.data.forEach(function(e,n){let r=new i.Event(`keypress`);r.key=e,t.ignorable=!1,d.keypressEvent.call(u,r)}),setTimeout(function(){t.$el.trigger(`keyup`)},0);break;case`deleteContentBackward`:var g=new i.Event(`keydown`);g.key=o.keys.Backspace,d.keyEvent.call(u,g);break;default:(0,a.applyInputValue)(u,f,e),s.caret.call(t,u,m.begin,m.end,!0)}e.preventDefault()}},setValueEvent:function(e){let t=this.inputmask,n=t.dependencyLib,r=this,i=e&&e.detail?e.detail[0]:arguments[1];i===void 0&&(i=r.inputmask._valueGet(!0)),(0,a.applyInputValue)(r,i,new n.Event(`input`),(e&&e.detail?e.detail[0]:arguments[1])!==void 0),(e.detail&&e.detail[1]!==void 0||arguments[2]!==void 0)&&s.caret.call(t,r,e.detail?e.detail[1]:arguments[2])},focusEvent:function(e){let t=this.inputmask,n=t.opts,r=this,i=t&&t._valueGet();n.showMaskOnFocus&&i!==s.getBuffer.call(t).join(``)&&(0,a.writeBuffer)(r,s.getBuffer.call(t),s.seekNext.call(t,s.getLastValidPosition.call(t))),n.positionCaretOnTab!==!0||t.mouseEnter!==!1||c.isComplete.call(t,s.getBuffer.call(t))&&s.getLastValidPosition.call(t)!==-1||d.clickEvent.apply(r,[e,!0]),t.undoValue=t&&t._valueGet(!0)},invalidEvent:function(e){this.inputmask.validationEvent=!0},mouseleaveEvent:function(){let e=this.inputmask,t=e.opts,n=this;e.mouseEnter=!1,t.clearMaskOnLostFocus&&n.getRootNode().activeElement!==n&&(0,a.HandleNativePlaceholder)(n,e.originalPlaceholder)},clickEvent:function(e,t){let n=this.inputmask;n.clicked++;let r=this;if(r.getRootNode().activeElement===r){let e=s.determineNewCaretPosition.call(n,s.caret.call(n,r),t);e!==void 0&&s.caret.call(n,r,e)}},cutEvent:function(e){let t=this.inputmask,n=t.maskset,r=this,l=s.caret.call(t,r),u=t.isRTL?s.getBuffer.call(t).slice(l.end,l.begin):s.getBuffer.call(t).slice(l.begin,l.end),d=t.isRTL?u.reverse().join(``):u.join(``);i.default.navigator&&i.default.navigator.clipboard?i.default.navigator.clipboard.writeText(d):i.default.clipboardData&&i.default.clipboardData.getData&&i.default.clipboardData.setData(`Text`,d),c.handleRemove.call(t,r,o.keys.Delete,l),(0,a.writeBuffer)(r,s.getBuffer.call(t),n.p,e,t.undoValue!==t._valueGet(!0))},blurEvent:function(e){let t=this.inputmask,n=t.opts,r=t.dependencyLib;t.clicked=0;let i=r(this),o=this;if(o.inputmask){(0,a.HandleNativePlaceholder)(o,t.originalPlaceholder);let r=o.inputmask._valueGet(),l=s.getBuffer.call(t).slice();if(r!==``&&(n.clearMaskOnLostFocus&&(s.getLastValidPosition.call(t)===-1&&r===s.getBufferTemplate.call(t).join(``)?l=[]:a.clearOptionalTail.call(t,l)),c.isComplete.call(t,l)===!1&&(setTimeout(function(){i.trigger(`incomplete`)},0),n.clearIncomplete&&(s.resetMaskSet.call(t,!1),l=n.clearMaskOnLostFocus?[]:s.getBufferTemplate.call(t).slice())),(0,a.writeBuffer)(o,l,void 0,e)),r=t._valueGet(!0),t.undoValue!==r){let e=(t.isRTL?s.getBufferTemplate.call(t).slice().reverse():s.getBufferTemplate.call(t)).join(``);(r!==``||t.undoValue!==e||t.undoValue===e&&t.maskset.validPositions.length>0)&&(t.undoValue=r,i.trigger(`change`))}}},mouseenterEvent:function(){let e=this.inputmask,{showMaskOnHover:t}=e.opts,n=this;if(e.mouseEnter=!0,n.getRootNode().activeElement!==n){let r=(e.isRTL?s.getBufferTemplate.call(e).slice().reverse():s.getBufferTemplate.call(e)).join(``);t&&(0,a.HandleNativePlaceholder)(n,r)}},submitEvent:function(){let e=this.inputmask,t=e.opts;e.undoValue!==e._valueGet(!0)&&e.$el.trigger(`change`),s.getLastValidPosition.call(e)===-1&&e._valueGet&&e._valueGet()===s.getBufferTemplate.call(e).join(``)&&e._valueSet(``),t.clearIncomplete&&c.isComplete.call(e,s.getBuffer.call(e))===!1&&e._valueSet(``),t.removeMaskOnSubmit&&(e._valueSet(e.unmaskedvalue(),!0),setTimeout(function(){(0,a.writeBuffer)(e.el,s.getBuffer.call(e))},0))},resetEvent:function(){let e=this.inputmask;e.refreshValue=!0,setTimeout(function(){(0,a.applyInputValue)(e.el,e._valueGet(!0))},0)}}}),(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.keys=t.keyCode=void 0,t.toKey=i,t.toKeyCode=a;let n=t.keyCode={c:67,x:88,z:90,BACKSPACE_SAFARI:127,Enter:13,Meta_LEFT:91,Meta_RIGHT:92,Space:32,Alt:18,AltGraph:18,ArrowDown:40,ArrowLeft:37,ArrowRight:39,ArrowUp:38,Backspace:8,CapsLock:20,Control:17,ContextMenu:93,Dead:221,Delete:46,End:35,Escape:27,F1:112,F2:113,F3:114,F4:115,F5:116,F6:117,F7:118,F8:119,F9:120,F10:121,F11:122,F12:123,Home:36,Insert:45,NumLock:144,PageDown:34,PageUp:33,Pause:19,PrintScreen:44,Process:229,Shift:16,ScrollLock:145,Tab:9,Unidentified:229},r=Object.entries(n).reduce((e,[t,n])=>(e[n]=e[n]===void 0?t:e[n],e),{});t.keys=Object.entries(n).reduce((e,[t,n])=>(e[t]=t===`Space`?` `:t,e),{});function i(e,t){return r[e]||(t?String.fromCharCode(e):String.fromCharCode(e).toLowerCase())}function a(e){return n[e]}}),(function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.caret=s,t.determineLastRequiredPosition=c,t.determineNewCaretPosition=l,t.getBuffer=u,t.getBufferTemplate=d,t.getLastValidPosition=f,t.isMask=p,t.resetMaskSet=m,t.seekNext=h,t.seekPrevious=g,t.translatePosition=_;var r=o(n(11)),i=n(21),a=n(22);function o(e){return e&&e.__esModule?e:{default:e}}function s(e,t,n,i,a){let o=this,s=this.opts,c;if(t!==void 0){if(Array.isArray(t)&&(n=o.isRTL?t[0]:t[1],t=o.isRTL?t[1]:t[0]),t.begin!==void 0&&(n=o.isRTL?t.begin:t.end,t=o.isRTL?t.end:t.begin),typeof t==`number`){t=i?t:_.call(o,t),n=i?n:_.call(o,n),n=typeof n==`number`?n:t;let l=parseInt(((e.ownerDocument.defaultView||r.default).getComputedStyle?(e.ownerDocument.defaultView||r.default).getComputedStyle(e,null):e.currentStyle).fontSize)*n;if(e.scrollLeft=l>e.scrollWidth?l:0,e.inputmask.caretPos={begin:t,end:n},s.insertModeVisual&&s.insertMode===!1&&t===n&&(a||n++),e===e.getRootNode().activeElement){if(`setSelectionRange`in e)e.setSelectionRange(t,n);else if(r.default.getSelection){if(c=document.createRange(),e.firstChild===void 0||e.firstChild===null){let t=document.createTextNode(``);e.appendChild(t)}c.setStart(e.firstChild,t<e.inputmask._valueGet().length?t:e.inputmask._valueGet().length),c.setEnd(e.firstChild,n<e.inputmask._valueGet().length?n:e.inputmask._valueGet().length),c.collapse(!0);let i=r.default.getSelection();i.removeAllRanges(),i.addRange(c)}else e.createTextRange&&(c=e.createTextRange(),c.collapse(!0),c.moveEnd(`character`,n),c.moveStart(`character`,t),c.select());e.inputmask.caretHook===void 0||e.inputmask.caretHook.call(o,{begin:t,end:n})}}}else return`selectionStart`in e&&`selectionEnd`in e?(t=e.selectionStart,n=e.selectionEnd):r.default.getSelection?(c=r.default.getSelection().getRangeAt(0),(c.commonAncestorContainer.parentNode===e||c.commonAncestorContainer===e)&&(t=c.startOffset,n=c.endOffset)):document.selection&&document.selection.createRange&&(c=document.selection.createRange(),t=0-c.duplicate().moveStart(`character`,-e.inputmask._valueGet().length),n=t+c.text.length),{begin:i?t:_.call(o,t),end:i?n:_.call(o,n)}}function c(e){let t=this,{maskset:n,dependencyLib:r}=t,o=f.call(t),s={},c=n.validPositions[o],l=a.getMaskTemplate.call(t,!0,f.call(t),!0,!0),u=l.length,d,p=c===void 0?void 0:c.locator.slice(),m;for(d=o+1;d<l.length;d++)m=a.getTestTemplate.call(t,d,p,d-1),p=m.locator.slice(),s[d]=r.extend(!0,{},m);let h=c&&c.alternation!==void 0?c.locator[c.alternation]:void 0;for(d=u-1;d>o&&(m=s[d],(m.match.optionality||m.match.optionalQuantifier&&m.match.newBlockMarker||h&&(h!==s[d].locator[c.alternation]&&m.match.static!==!0||m.match.static===!0&&m.locator[c.alternation]&&i.checkAlternationMatch.call(t,m.locator[c.alternation].toString().split(`,`),h.toString().split(`,`))&&a.getTests.call(t,d)[0].def!==``))&&l[d]===a.getPlaceholder.call(t,d,m.match));d--)if(u--,m.match.optionality){let e=d;for(;e>0;){let n=a.getTest.call(t,e);if(n.match.newBlockMarker===`master`||n.match.newBlockMarker===!0)break;e--}if(n.validPositions[e]!==void 0)break}return d===o&&(u=d),e?{l:u,def:s[u]?s[u].match:void 0}:u}function l(e,t,n){let r=this,{maskset:i,opts:o}=r,s,c,l;function d(e){if(o.radixPoint!==``&&o.digits!==0){let t=i.validPositions;if(t[e]===void 0||t[e].input===void 0){if(e<h.call(r,-1))return!0;let n=u.call(r).indexOf(o.radixPoint);if(n!==-1){for(let e in t){let i=Number(e);if(n<i&&t[e].input!==a.getPlaceholder.call(r,i))return!1}return!0}}}return!1}if(t&&(r.isRTL?e.end=e.begin:e.begin=e.end),e.begin===e.end){switch(n||=o.positionCaretOnClick,n){case`none`:break;case`select`:e={begin:0,end:u.call(r).length};break;case`ignore`:e.end=e.begin=h.call(r,f.call(r));break;case`radixFocus`:if(r.clicked>1&&i.validPositions.length===0)break;if(d(e.begin)){let t=u.call(r).join(``).indexOf(o.radixPoint);e.end=e.begin=o.numericInput?h.call(r,t):t;break}default:if(s=e.begin,c=f.call(r,s,!0),l=h.call(r,c===-1&&!p.call(r,0)?-1:c),s<=l)e.end=e.begin=p.call(r,s,!1,!0)?s:h.call(r,s);else{let t=i.validPositions[c],n=a.getTestTemplate.call(r,l,t?t.match.locator:void 0,t),d=a.getPlaceholder.call(r,l,n.match);if(d!==``&&u.call(r)[l]!==d&&n.match.optionalQuantifier!==!0&&n.match.newBlockMarker!==!0||!p.call(r,l,o.keepStatic,!0)&&n.match.def===d){let e=h.call(r,l);(s>=e||s===l)&&(l=e)}e.end=e.begin=l}}return e}}function u(e){let t=this,{maskset:n}=t;return(n.buffer===void 0||e===!0)&&(n.buffer=a.getMaskTemplate.call(t,!0,f.call(t),!0),n._buffer===void 0&&(n._buffer=n.buffer.slice())),n.buffer}function d(){let e=this,t=this.maskset;return t._buffer===void 0&&(t._buffer=a.getMaskTemplate.call(e,!1,1),t.buffer===void 0&&(t.buffer=t._buffer.slice())),t._buffer}function f(e,t,n){let r=this.maskset,i=-1,a=-1,o=n||r.validPositions;e===void 0&&(e=-1);for(let n=0,r=o.length;n<r;n++)o[n]&&(t||o[n].generatedInput!==!0)&&(n<=e&&(i=n),n>=e&&(a=n));return i===-1||i===e?a:a===-1||e-i<a-e?i:a}function p(e,t,n){let r=this,i=this.maskset,o=a.getTestTemplate.call(r,e).match;if(o.def===``&&(o=a.getTest.call(r,e).match),o.static!==!0)return o.fn;if(n===!0&&i.validPositions[e]!==void 0&&i.validPositions[e].generatedInput!==!0)return!0;if(t!==!0&&e>-1){if(n){let t=a.getTests.call(r,e);return t.length>1+ +(t[t.length-1].match.def===``)}let t=a.determineTestTemplate.call(r,e,a.getTests.call(r,e)),i=a.getPlaceholder.call(r,e,t.match);return t.match.def!==i}return!1}function m(e){let t=this.maskset;t.buffer=void 0,e!==!0&&(t.validPositions=[],t.p=0),e===!1&&(t.tests={},t.jitOffset={})}function h(e,t,n){let r=this;n===void 0&&(n=!0);let i=e+1;for(;a.getTest.call(r,i).match.def!==``&&(t===!0&&(a.getTest.call(r,i).match.newBlockMarker!==!0||!p.call(r,i,void 0,!0))||t!==!0&&!p.call(r,i,void 0,n));)i++;return i}function g(e,t){let n=this,r=e-1;if(e<=0)return 0;for(;r>0&&(t===!0&&(a.getTest.call(n,r).match.newBlockMarker!==!0||!p.call(n,r,void 0,!0))||t!==!0&&!p.call(n,r,void 0,!0));)r--;return r}function _(e){let t=this,n=this.opts,r=this.el;return t.isRTL&&typeof e==`number`&&(!n.greedy||n.placeholder!==``)&&r&&(e=t._valueGet().length-e,e<0&&(e=0)),e}}),(function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.alternate=s,t.casing=c,t.checkAlternationMatch=l,t.handleRemove=u,t.isComplete=d,t.isSelection=f,t.isValid=p,t.refreshFromBuffer=h,t.revalidateMask=_;var r=n(18),i=n(19),a=n(20),o=n(22);function s(e,t,n,r,i,c){let l=this,u=this.dependencyLib,d=this.opts,f=l.maskset;if(!l.hasAlternator)return!1;let m=u.extend(!0,[],f.validPositions),h=u.extend(!0,{},f.tests),g,_,v=!1,y=!1,b,x,S,C,w,T=i===void 0?a.getLastValidPosition.call(l):i,E,ee,te,ne;if(c&&(te=c.begin,ne=c.end,c.begin>c.end&&(te=c.end,ne=c.begin)),T===-1&&i===void 0)g=0,x=o.getTest.call(l,g),_=x.alternation;else for(;T>=0;T--)if(b=T===0?o.getTest.call(l,0):f.validPositions[T],b&&b.alternation!==void 0){if(T<=(e||0)&&x&&x.locator[b.alternation]!==b.locator[b.alternation])break;g=T,_=b.alternation,x=b}if(_!==void 0){w=parseInt(g),f.excludes[w]=f.excludes[w]||[],e!==!0&&f.excludes[w].push((0,o.getDecisionTaker)(x)+`:`+x.alternation);let i=[],_=-1;for(S=w;w<a.getLastValidPosition.call(l,void 0,!0)+1;S++)_===-1&&e<=S&&t!==void 0&&(i.push(t),_=i.length-1),C=f.validPositions[w],C&&C.generatedInput!==!0&&(w!==0||C.input!==d.skipOptionalPartCharacter)&&(c===void 0||S<te||S>=ne)&&i.push(C.input),f.validPositions.splice(w,1);for(_===-1&&t!==void 0&&(i.push(t),_=i.length-1);f.excludes[w]!==void 0&&f.excludes[w].length<10;){f.tests={},a.resetMaskSet.call(l,!0),v=!0,E=w-1;let g=o.getMaskTemplate.call(l,!0,0);for(S=0;S<i.length&&(ee=i[S],g[E+1]===ee&&d.numericInput!==!0?E++:E=S===0||y.caretPos!==void 0||d.insertMode===!1?a.seekNext.call(l,E):a.getLastValidPosition.call(l,E,!0)+1,v=p.call(l,E,ee,!1,r,!0));S++)S===_&&(y=v),e===!0&&v&&(y={caretPos:S});if(v)break;if(a.resetMaskSet.call(l),x=o.getTest.call(l,w),f.validPositions=u.extend(!0,[],m),f.tests=u.extend(!0,{},h),y=!1,f.excludes[w]){if(x.alternation!=null){let i=(0,o.getDecisionTaker)(x);if(f.excludes[w].indexOf(i+`:`+x.alternation)!==-1){y=s.call(l,e,t,n,r,w-1,c);break}for(f.excludes[w].push(i+`:`+x.alternation),S=w;S<a.getLastValidPosition.call(l,void 0,!0)+1;S++)f.validPositions.splice(w)}else delete f.excludes[w]}else{y=s.call(l,e,t,n,r,w-1,c);break}}}return y&&d.keepStatic===!1||delete f.excludes[w],y||(f.validPositions=u.extend(!0,[],m),f.tests=u.extend(!0,{},h)),y}function c(e,t,n){let r=this.opts,a=this.maskset;switch(r.casing||t.casing){case`upper`:e=e.toLocaleUpperCase();break;case`lower`:e=e.toLocaleLowerCase();break;case`title`:var o=a.validPositions[n-1];e=n===0||o&&o.input===String.fromCharCode(i.keyCode.Space)?e.toLocaleUpperCase():e.toLocaleLowerCase();break;case`follow`:t.def&&t.def!==t.def.toLocaleLowerCase()?e=e.toLocaleUpperCase():t.def&&t.def!==t.def.toLocaleUpperCase()&&(e=e.toLocaleLowerCase());break;default:if(typeof r.casing==`function`){let t=Array.prototype.slice.call(arguments);t.push(a.validPositions),e=r.casing.apply(this,t)}}return e}function l(e,t,n){let r=this.opts.greedy?t:t.slice(0,1),i=!1,a=n===void 0?[]:n.split(`,`),o;for(let t=0;t<a.length;t++)(o=e.indexOf(a[t]))!==-1&&e.splice(o,1);for(let t=0;t<e.length;t++)if(r.includes(e[t])){i=!0;break}return i}function u(e,t,n,r,c){let l=this,u=this.maskset,d=this.opts;if((d.numericInput||l.isRTL)&&(t===i.keys.Backspace?t=i.keys.Delete:t===i.keys.Delete&&(t=i.keys.Backspace),l.isRTL)){let e=n.end;n.end=n.begin,n.begin=e}let f=a.getLastValidPosition.call(l,void 0,!0);n.end>=a.getBuffer.call(l).length&&f>=n.end&&(n.end=f+1),t===i.keys.Backspace?n.end-n.begin<1&&(n.begin=a.seekPrevious.call(l,n.begin)):t===i.keys.Delete&&n.begin===n.end&&(n.end=a.isMask.call(l,n.end,!0,!0)?n.end+1:a.seekNext.call(l,n.end)+1);let p;(p=_.call(l,n))!==!1&&((r!==!0&&d.keepStatic!==!1||d.regex!==null&&o.getTest.call(l,n.begin).match.def.indexOf(`|`)!==-1)&&s.call(l,!0),r!==!0&&(u.p=t===i.keys.Delete?n.begin+p:n.begin,u.p=a.determineNewCaretPosition.call(l,{begin:u.p,end:u.p},!1,d.insertMode===!1&&t===i.keys.Backspace?`none`:void 0).begin))}function d(e){let t=this,n=this.opts,r=this.maskset;if(typeof n.isComplete==`function`)return n.isComplete(e,n);if(n.repeat===`*`)return;let i=!1,s=a.determineLastRequiredPosition.call(t,!0),c=s.l;if(s.def===void 0||s.def.newBlockMarker||s.def.optionality||s.def.optionalQuantifier){i=!0;for(let n=0;n<=c;n++){let a=o.getTestTemplate.call(t,n).match;if(a.static!==!0&&r.validPositions[n]===void 0&&(a.optionality===!1||a.optionality===void 0||a.optionality&&a.newBlockMarker==0)&&(a.optionalQuantifier===!1||a.optionalQuantifier===void 0)||a.static===!0&&a.def!=``&&e[n]!==o.getPlaceholder.call(t,n,a)){i=!1;break}}}return i}function f(e){let t=this,n=+!this.opts.insertMode;return t.isRTL?e.begin-e.end>n:e.end-e.begin>n}function p(e,t,n,r,i,l,u){let d=this,m=this.dependencyLib,v=this.opts,y=d.maskset;n=n===!0;let b=e;e.begin!==void 0&&(b=d.isRTL?e.end:e.begin);function x(e){if(e!==void 0){if(e.remove!==void 0&&(Array.isArray(e.remove)||(e.remove=[e.remove]),e.remove.sort(function(e,t){return d.isRTL?e.pos-t.pos:t.pos-e.pos}).forEach(function(e){_.call(d,{begin:e,end:e+1})}),e.remove=void 0),e.insert!==void 0&&(Array.isArray(e.insert)||(e.insert=[e.insert]),e.insert.sort(function(e,t){return d.isRTL?t.pos-e.pos:e.pos-t.pos}).forEach(function(e){e.c!==``&&p.call(d,e.pos,e.c,e.strict===void 0||e.strict,e.fromIsValid===void 0?r:e.fromIsValid)}),e.insert=void 0),e.refreshFromBuffer&&e.buffer){let t=e.refreshFromBuffer;h.call(d,t===!0?t:t.start,t.end,e.buffer),e.refreshFromBuffer=void 0}e.rewritePosition!==void 0&&(b=e.rewritePosition,e=!0)}return e}function S(t,n,i){let s=!1;return o.getTests.call(d,t).every(function(l,u){let p=l.match;if(a.getBuffer.call(d,!0),s=p.jit&&y.validPositions[a.seekPrevious.call(d,t)]===void 0?!1:p.fn==null?(n===p.def||n===v.skipOptionalPartCharacter)&&p.def!==``&&{c:o.getPlaceholder.call(d,t,p,!0)||p.def,pos:t}:p.fn.test(n,y,t,i,v,f.call(d,e)),s!==!1){let i=s.c===void 0?n:s.c,a=t;return i=i===v.skipOptionalPartCharacter&&p.static===!0?o.getPlaceholder.call(d,t,p,!0)||p.def:i,s=x(s),s!==!0&&s.pos!==void 0&&s.pos!==t&&(a=s.pos),s!==!0&&s.pos===void 0&&s.c===void 0||_.call(d,e,m.extend({},l,{input:c.call(d,i,p,a)}),r,a)===!1&&(s=!1),!1}return!0}),s}let C=!0,w=m.extend(!0,[],y.validPositions);if(v.keepStatic===!1&&y.excludes[b]!==void 0&&i!==!0&&r!==!0)for(let t=b;t<(d.isRTL?e.begin:e.end);t++)y.excludes[t]!==void 0&&(y.excludes[t]=void 0,delete y.tests[t]);if(typeof v.preValidation==`function`&&r!==!0&&l!==!0&&(C=v.preValidation.call(d,a.getBuffer.call(d),b,t,f.call(d,e),v,y,e,n||i),C=x(C)),C===!0){if(C=S(b,t,n),(!n||r===!0)&&C===!1&&l!==!0){let r=y.validPositions[b];if(r&&r.match.static===!0&&(r.match.def===t||t===v.skipOptionalPartCharacter))C={caret:a.seekNext.call(d,b)};else if(v.insertMode||y.validPositions[a.seekNext.call(d,b)]===void 0||e.end>b){let r=!1;if(y.jitOffset[b]&&y.validPositions[a.seekNext.call(d,b)]===void 0&&(C=p.call(d,b+y.jitOffset[b],t,!0,!0),C!==!1&&(i!==!0&&(C.caret=b),r=!0)),e.end>b&&(y.validPositions[b]=void 0),!r&&!a.isMask.call(d,b,v.keepStatic&&b===0)){for(let e=b+1,r=a.seekNext.call(d,b,!1,b!==0);e<=r;e++)if(C=S(e,t,n),C!==!1){C=g.call(d,b,C.pos===void 0?e:C.pos)||C,b=e;break}}}}if(d.hasAlternator&&i!==!0&&!n&&(i=!0,C===!1?(v.keepStatic===!0||isFinite(parseInt(v.keepStatic))&&b>=v.keepStatic)&&(C=s.call(d,b,t,n,r,void 0,e)):C===!0&&(f.call(d,e)&&y.tests[b]&&y.tests[b].length>1&&v.keepStatic||v.numericInput!==!0&&y.tests[b]&&y.tests[b].length>1&&a.getLastValidPosition.call(d,void 0,!0)>b)&&(C=s.call(d,!0)||C)),C===!0&&(C={pos:b}),typeof v.postValidation==`function`&&r!==!0&&l!==!0){let r=v.postValidation.call(d,a.getBuffer.call(d,!0),e.begin===void 0?e:d.isRTL?e.end:e.begin,t,C,v,y,n,u,i);r!==void 0&&(C=r===!0?C:r)}}C&&C.pos===void 0&&(C.pos=b),C===!1||l===!0?(a.resetMaskSet.call(d,!0),y.validPositions=m.extend(!0,[],w)):g.call(d,void 0,b,!0);let T=x(C);return d.maxLength!==void 0&&a.getBuffer.call(d).length>d.maxLength&&!r&&(a.resetMaskSet.call(d,!0),y.validPositions=m.extend(!0,[],w),T=!1),T}function m(e,t,n){let r=this,i=this.maskset,a=!1,s=o.getTests.call(r,e);for(let r=0;r<s.length;r++)if(s[r].match&&(s[r].match.nativeDef===t.match[n.shiftPositions?`def`:`nativeDef`]&&(!n.shiftPositions||!t.match.static)||s[r].match.nativeDef===t.match.nativeDef||n.regex&&!s[r].match.static&&s[r].match.fn.test(t.input,i,e,!1,n))){a=!0;break}else if(s[r].match&&s[r].match.def===t.match.nativeDef){a=void 0;break}return a===!1&&i.jitOffset[e]!==void 0&&(a=m.call(r,e+i.jitOffset[e],t,n)),a}function h(e,t,n){let i=this,o=this.maskset,s=this.opts,c=this.dependencyLib,l,u,d=s.skipOptionalPartCharacter,f=i.isRTL?n.slice().reverse():n;if(s.skipOptionalPartCharacter=``,e===!0)a.resetMaskSet.call(i,!1),e=0,t=n.length,u=a.determineNewCaretPosition.call(i,{begin:0,end:0},!1).begin;else{for(l=e;l<t;l++)delete o.validPositions[l];u=e}let p=new c.Event(`keypress`);for(l=e;l<t;l++){p.key=f[l].toString(),i.ignorable=!1;let e=r.EventHandlers.keypressEvent.call(i,p,!0,!1,!1,u);e!==!1&&e!==void 0&&(u=e.forwardPosition)}s.skipOptionalPartCharacter=d}function g(e,t,n){let r=this,i=this.maskset,s=this.dependencyLib;if(e===void 0)for(e=t-1;e>0&&!i.validPositions[e];e--);for(let u=e;u<t;u++)if(i.validPositions[u]===void 0&&!a.isMask.call(r,u,!1)&&(u==0?o.getTest.call(r,u):i.validPositions[u-1])){let e=o.getTests.call(r,u).slice();e[e.length-1].match.def===``&&e.pop();var c=o.determineTestTemplate.call(r,u,e),l;if(c&&(c.match.jit!==!0||c.match.newBlockMarker===`master`&&(l=i.validPositions[u+1])&&l.match.optionalQuantifier===!0)&&(c=s.extend({},c,{input:o.getPlaceholder.call(r,u,c.match,!0)||c.match.def}),c.generatedInput=!0,_.call(r,u,c,!0),n!==!0)){let e=i.validPositions[t].input;return i.validPositions[t]=void 0,p.call(r,t,e,!0,!0)}}}function _(e,t,n,r){let i=this,s=this.maskset,c=this.opts,l=this.dependencyLib;function u(e,t,n){let r=t[e];if(r!==void 0&&r.match.static===!0&&r.match.optionality!==!0&&(t[0]===void 0||t[0].alternation===void 0)){let r=n.begin<=e-1?t[e-1]&&t[e-1].match.static===!0&&t[e-1]:t[e-1],i=n.end>e+1?t[e+1]&&t[e+1].match.static===!0&&t[e+1]:t[e+1];return r&&i}return!1}let d=0,h=e.begin===void 0?e:e.begin,g=e.end===void 0?e:e.end,_=!0;if(e.begin>e.end&&(h=e.end,g=e.begin),r=r===void 0?h:r,n===void 0&&(h!==g||c.insertMode&&s.validPositions[r]!==void 0||t===void 0||t.match.optionalQuantifier||t.match.optionality)){let n=l.extend(!0,[],s.validPositions),v=a.getLastValidPosition.call(i,void 0,!0),y;s.p=h;let b=f.call(i,e)?h:r;for(y=v;y>=b;y--)s.validPositions.splice(y,1),t===void 0&&delete s.tests[y+1];let x=r,S=x,C,w,T;for(t&&(s.validPositions[r]=l.extend(!0,{},t),S++,x++),n[g]==null&&s.jitOffset[g]&&(g+=s.jitOffset[g]+ +!!t),y=t?g:g-1;y<=v;y++){if((C=n[y])!==void 0&&(c.shiftPositions!==!0||C.generatedInput!==!0)&&(y>=g||y>=h&&u(y,n,{begin:h,end:g}))){for(;T=o.getTest.call(i,S),T.match.def!==``;){if((w=m.call(i,S,C,c))!==!1||C.match.def===`+`){C.match.def===`+`&&a.getBuffer.call(i,!0);let e=p.call(i,S,C.input,C.match.def!==`+`,!0);if(_=e!==!1,x=(e.pos||S)+1,!_&&w)break}else _=!1;if(_){t===void 0&&C.match.static&&y===e.begin&&d++;break}if(!_&&a.getBuffer.call(i),S>s.maskLength)break;S++}o.getTest.call(i,S).match.def==``&&(_=!1),S=x}if(!_)break}if(!_)return s.validPositions=l.extend(!0,[],n),a.resetMaskSet.call(i,!0),!1}else t&&o.getTest.call(i,r).match.cd===t.match.cd&&(s.validPositions[r]=l.extend(!0,{},t));return a.resetMaskSet.call(i,!0),d}}),(function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.determineTestTemplate=f,t.getDecisionTaker=c,t.getMaskTemplate=u,t.getPlaceholder=l,t.getTest=m,t.getTestTemplate=d,t.getTests=g,t.isSubsetOf=h;var r=o(n(7)),i=n(20),a=n(21);function o(e){return e&&e.__esModule?e:{default:e}}function s(e,t){let n=(e.alternation==null?e.locator:e.mloc[`${c(e)}:${e.alternation}`]||e.locator).join(``);if(n!==``)for(n=n.split(`:`)[0];n.length<t;)n+=`0`;return n}function c(e){let t=e.locator[e.alternation];return typeof t==`string`&&t.length>0&&(t=t.split(`,`).sort((e,t)=>e-t)[0]),t===void 0?``:t.toString()}function l(e,t,n){let r=this,o=this.opts,s=this.maskset;if(t||=m.call(r,e).match,t.placeholder!==void 0||n===!0){if(t.placeholder!==``&&t.static===!0&&t.generated!==!0){let s=i.getLastValidPosition.call(r,e),c=i.seekNext.call(r,s);return(n?e<=c:e<c)?a.casing.call(r,o.staticDefinitionSymbol&&t.static?t.nativeDef:t.def,t,e):typeof t.placeholder==`function`?t.placeholder(o):t.placeholder}return typeof t.placeholder==`function`?t.placeholder(o):t.placeholder}if(t.static===!0){if(e>-1&&s.validPositions[e]===void 0){let t=g.call(r,e),n=[],i;if(typeof o.placeholder==`string`&&t.length>1+ +(t[t.length-1].match.def===``)){for(let r=0;r<t.length;r++)if(t[r].match.def!==``&&t[r].match.optionality!==!0&&t[r].match.optionalQuantifier!==!0&&(t[r].match.static===!0||i===void 0||t[r].match.fn.test(i.match.def,s,e,!0,o)!==!1)&&(n.push(t[r]),t[r].match.static===!0&&(i=t[r]),n.length>1&&/[0-9a-zA-Z]/.test(n[0].match.def)))return o.placeholder.charAt(e%o.placeholder.length)}}return t.def}return typeof o.placeholder==`object`?t.def:o.placeholder.charAt(e%o.placeholder.length)}function u(e,t,n,r,i){let a=this,o=this.opts,s=this.maskset,c=o.greedy,u=[];i&&o.greedy&&(o.greedy=!1,a.maskset.tests={}),t||=0;let p,m=0,h,_,v;do{if(e===!0&&s.validPositions[m])_=i&&s.validPositions[m].match.optionality&&s.validPositions[m+1]===void 0&&(s.validPositions[m].generatedInput===!0||s.validPositions[m].input==o.skipOptionalPartCharacter&&m>0)?f.call(a,m,g.call(a,m,p,m-1)):s.validPositions[m],h=_.match,p=_.locator.slice(),u.push(n===!0?_.input:n===!1?h.nativeDef:l.call(a,m,h));else{_=d.call(a,m,p,m-1),h=_.match,p=_.locator.slice();let e=r===!0?!1:o.jitMasking===!1?h.jit:o.jitMasking;v=(v||s.validPositions[m-1])&&h.static&&h.def!==o.groupSeparator&&h.fn===null,v||e===!1||e===void 0||typeof e==`number`&&isFinite(e)&&e>m?u.push(n===!1?h.nativeDef:l.call(a,u.length,h)):v=!1}m++}while(h.static!==!0||h.def!==``||t>m);return u[u.length-1]===``&&u.pop(),(n!==!1||s.maskLength===void 0)&&(s.maskLength=m-1),o.greedy=c,u}function d(e,t,n){let r=this;return this.maskset.validPositions[e]||f.call(r,e,g.call(r,e,t&&t.slice(),n))}function f(e,t){let n=this,r=n.opts,i=p(e,t);e=e>0?e-1:0;let a=Math.max(...t.map(e=>e.locator===void 0?0:e.locator.length)),o=s(m.call(n,e),a),c=0,l,u,d;r.greedy&&t.length>1&&t[t.length-1].match.def===``&&(c=1);for(let e=0;e<t.length-c;e++){let n=t[e];l=s(n,a);let c=Number(l)-Number(o);(n.unMatchedAlternationStopped!==!0||t.filter(e=>e.unMatchedAlternationStopped!==!0).length<=1)&&(u===void 0||l!==``&&c<u||d&&!r.greedy&&d.match.optionality&&d.match.optionality-i>0&&d.match.newBlockMarker===`master`&&(!n.match.optionality||n.match.optionality-i<1||!n.match.newBlockMarker)||d&&!r.greedy&&d.match.optionalQuantifier&&!n.match.optionalQuantifier)&&(u=c,d=n)}return d}function p(e,t){let n=0,r=!1;return t.forEach(e=>{e.match.optionality&&(n!==0&&n!==e.match.optionality&&(r=!0),(n===0||n>e.match.optionality)&&(n=e.match.optionality))}),n&&(e==0||t.length==1?n=0:r||(n=0)),n}function m(e,t){let n=this,r=this.maskset;return r.validPositions[e]?r.validPositions[e]:(t||g.call(n,e))[0]}function h(e,t,n){function r(e){let t=[],n=-1,r;for(let i=0,a=e.length;i<a;i++)if(e.charAt(i)===`-`)for(r=e.charCodeAt(i+1);++n<r;)t.push(String.fromCharCode(n));else n=e.charCodeAt(i),t.push(e.charAt(i));return t.join(``)}return e.match.def===t.match.nativeDef?!0:(n.regex||e.match.fn instanceof RegExp&&t.match.fn instanceof RegExp)&&e.match.static!==!0&&t.match.static!==!0?t.match.fn.source===`.`||r(t.match.fn.source.replace(/[[\]/]/g,``)).indexOf(r(e.match.fn.source.replace(/[[\]/]/g,``)))!==-1:!1}function g(e,t,n){let i=this,a=this.dependencyLib,o=this.maskset,s=this.opts,c=this.el,l=o.maskToken,u=t?n:0,d=t?t.slice():[0],p=[],m=!1,g=!1,_,v=t?t.join(``):``,y=!1;function b(t,n,a,l){function d(a,l,f){function C(e,t){let n=t.matches.indexOf(e)===0;return n||t.matches.every(function(r,i){return r.isQuantifier===!0?n=C(e,t.matches[i-1]):Object.prototype.hasOwnProperty.call(r,`matches`)&&(n=C(e,r)),!n||(t.matches[i+1]&&t.matches[i+1].isQuantifier&&(n=i===0),!1)}),n}function w(e,t,n){let r,i,a,s,c=`${t}:${n}`;if((o.tests[e]||o.validPositions[e])&&(o.validPositions[e]?[o.validPositions[e]]:o.tests[e]).every(function(e,o){return e.mloc[c]?(r=e,!1):(Object.values(e.mloc).filter(e=>e[n]==t).every(t=>{let n=t.join(``).split(`:`)[0];for(a||=n;n.length<a.length;)n+=`0`;let o=Number(n);return(r===void 0||o<i)&&(i=o,r=e,s=Object.entries(e.mloc).find(e=>e[1].toString()===t.toString())[0]),!0}),!0)}),r){n===void 0&&(c=`${t}:${r.alternation}`);let e=`${r.locator[r.alternation]}:${r.alternation}`,i=r.mloc[s||c]||r.mloc[e]||r.locator;i[i.length-1].toString().indexOf(`:`)!==-1&&i.pop();let a=parseInt(r.alternation)+1;return i.slice(a)}return n===void 0?void 0:w(e,t)}function T(t,n){return t.match.static===!0&&n.match.static!==!0&&n.match.fn.test(t.match.def,o,e,!1,s,!1)}function E(e,t){function n(n){e.mloc=e.mloc||{};let r=e.locator[n];if(r===void 0)e.alternation=void 0;else{if(t===void 0)typeof r==`string`&&(r=r.split(`,`)[0]),r=`${r}:${n}`,e.mloc[r]===void 0&&(e.mloc[r]=e.locator.slice(),e.mloc[r].push(`:${n}`));else{let n=0;for(let r in t.mloc)if(e.mloc[r]===void 0)e.mloc[r]=t.mloc[r];else do if(e.mloc[r+n]===void 0){e.mloc[r+n]=t.mloc[r];break}while(e.mloc[r+n++]!==void 0);e.locator=S(u,[e,t])}return e.alternation>n&&(e.alternation=n),!0}return!1}let r=e.alternation,i=t===void 0||r<=t.alternation&&e.locator[r].toString().indexOf(t.locator[r])===-1;if(!i&&r>t.alternation){for(let n=0;n<r;n++)if(e.locator[n]!==t.locator[n]){r=n,i=!0;break}}return i?n(r):!1}function ee(){if(a=d(t.matches[t.matches.indexOf(a)+1],l,f),a)return!0}function te(){let t=a,r=p.length;if(a=b(a,n,l,f),p.length>0){if(p.forEach(function(e,t){t>=r&&(e.match.optionality=e.match.optionality?e.match.optionality+1:1)}),_=p[p.length-1].match,f===void 0&&C(_,t))m=!0,u=e;else return a}}function ne(){function r(e){let t=0;for(let n=0;n<e.length;n++){let r=e[n];r.isQuantifier&&!isNaN(r.quantifier.max)?t+=r.quantifier.max:t++}return t}function _(e){let t=e.matches[0].matches?r(e.matches[0].matches):1,n;for(let i=0;i<e.matches.length&&(n=e.matches[i].matches?r(e.matches[i].matches):1,t===n);i++);return t!==n}i.hasAlternator=!0;let v=a,b=[],x=p.slice(),S=l.length,C=n.length>0?n.shift():-1,ee;if(C===-1||typeof C==`string`){let t=u,r=n.slice(),i=[],te;if(typeof C==`string`)i=C.split(`,`);else for(te=0;te<v.matches.length;te++)i.push(te.toString());if(o.excludes[e]!==void 0){let t=i.slice();for(let t=0,n=o.excludes[e].length;t<n;t++){let n=o.excludes[e][t].toString().split(`:`);l.length==n[1]&&i.splice(i.indexOf(n[0]),1)}i.length===0&&(delete o.excludes[e],i=t)}(s.keepStatic===!0||isFinite(parseInt(s.keepStatic))&&t>=s.keepStatic)&&(i=i.slice(0,1));for(let e=0;e<i.length;e++){te=parseInt(i[e]),p=[],n=typeof C==`string`&&w(u,te,S)||r.slice();let o=v.matches[te];if(o&&d(o,[te].concat(l),f))a=!0;else if(y=_(v),o&&o.matches&&o.matches.length>v.matches[0].matches.length)break;ee=p.slice(),u=t,p=[];for(let e=0;e<ee.length;e++){let n=ee[e],r=!1;n.alternation=n.alternation||S,E(n);for(let e=0;e<b.length;e++){let i=b[e];if(typeof C!=`string`||n.alternation!==void 0&&C.indexOf(n.locator[n.alternation].toString())!==-1){if(n.match.nativeDef===i.match.nativeDef){r=!0,E(i,n);break}if(h(n,i,s)){E(n,i)&&(r=!0,b.splice(b.indexOf(i),0,n));break}if(h(i,n,s)){E(i,n);break}if(T(n,i)){E(n,i)&&(r=!0,b.splice(b.indexOf(i),0,n));break}if(T(i,n)){E(i,n),i.match.optionality&&c.inputmask.userOptions.keepStatic===void 0&&(s.keepStatic=t);break}}}r||b.push(n)}}p=x.concat(b),u=e,m||=p.length>0&&y,!y&&m&&(g=!0),a=b.length>0&&!y,y&&m&&!a&&p.forEach(function(e,t){e.unMatchedAlternationStopped=!0}),n=r.slice()}else a=d(v.matches[C]||t.matches[C],[C].concat(l),f);if(a)return!0}function re(){let r=a,i=!1;for(let c=n.length>0?n.shift():0;c<(isNaN(r.quantifier.max)?c+1:r.quantifier.max)&&u<=e;c++){let n=t.matches[t.matches.indexOf(r)-1];if(a=d(n,[c].concat(l),n),a){if(p.forEach(function(t,l){_=x(n,t.match)?t.match:p[p.length-1].match,_.optionalQuantifier=c>=r.quantifier.min,_.jit=(c+1)*(n.matches.indexOf(_)+1)>r.quantifier.jit,(_.optionalQuantifier||_.optionality)&&C(_,n)&&(m=!0,u=e,s.greedy&&o.validPositions[e-1]==null&&c>r.quantifier.min&&[`*`,`+`].indexOf(r.quantifier.max)!=-1&&(p.pop(),v=void 0),i=!0,a=!1),!i&&_.jit&&(o.jitOffset[e]=n.matches.length-n.matches.indexOf(_))}),i)break;return!0}}}if(u>e+s._maxTestPos)throw Error(`Inputmask: There is probably an error in your mask definition or in the code. Create an issue on github with an example of the mask you are using. ${o.mask}`);if(u===e&&a.matches===void 0){if(p.push({match:a,locator:l.reverse(),cd:v,mloc:{}}),a.optionality&&f===void 0&&(s.definitions&&s.definitions[a.nativeDef]&&s.definitions[a.nativeDef].optional||r.default.prototype.definitions[a.nativeDef]&&r.default.prototype.definitions[a.nativeDef].optional))m=!0,u=e;else return!0}else if(a.matches!==void 0){if(a.isGroup&&f!==a)return ee();if(a.isOptional)return te();if(a.isAlternator)return ne();if(a.isQuantifier&&f!==t.matches[t.matches.indexOf(a)-1])return re();if(a=b(a,n,l,f),a)return!0}else u++}for(let r=n.length>0?n.shift():0;r<t.matches.length;r++)if(t.matches[r].isQuantifier!==!0){let n=d(t.matches[r],[r].concat(a),l);if(n&&u===e)return n;if(u>e)break}}function x(e,t){let n=e.matches.indexOf(t)!=-1;return n||e.matches.forEach((e,r)=>{e.matches!==void 0&&!n&&(n=x(e,t))}),n}function S(e,t){let n=[];return Array.isArray(t)||(t=[t]),t.length>0&&(t[0].alternation===void 0||s.keepStatic===!0||isFinite(parseInt(s.keepStatic))&&e>=s.keepStatic?(n=f.call(i,e,t.slice()).locator.slice(),n.length===0&&(n=t[0].locator.slice())):t.forEach(e=>{Object.values(e.mloc).forEach(e=>{e.forEach((e,t)=>{let r=n[t];e.toString().includes(`:`)||r&&r.toString().includes(`:`)||(r===void 0?n[t]=e:r.toString().includes(e)||(n[t]=n[t]+`,`+e))})})})),n}if(e>-1){if(t===void 0){let t=e-1,n;for(;(n=o.validPositions[t]||o.tests[t])===void 0&&t>-1;)t--;n!==void 0&&t>-1&&(d=S(t,n),v=d.join(``),u=t)}if(o.tests[e]&&o.tests[e][0].cd===v)return o.tests[e];for(let t=d.shift();t<l.length&&!(b(l[t],d,[t])&&u===e||u>e);t++);}(p.length===0||m)&&p.push({match:{fn:null,static:!0,optionality:!1,casing:null,def:``,placeholder:``},locator:y&&p.filter(e=>e.unMatchedAlternationStopped!==!0).length===0||g&&p.length>0&&p.filter(e=>!e.match.static).every(e=>e.match.optionalQuantifier)?[0]:[],mloc:{},cd:v});let C;return t!==void 0&&o.tests[e]?C=a.extend(!0,[],p):(o.tests[e]=a.extend(!0,[],p),C=o.tests[e]),p.forEach(e=>{e.match.optionality=e.match.defOptionality||!1}),C}}),(function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.mask=l;var r=n(17),i=n(18),a=n(15),o=n(16),s=n(20),c=n(21);function l(){let e=this,t=this.opts,n=this.el,l=this.dependencyLib;function u(t,n){function r(t){let r,i;function c(t){if(l.valHooks&&(l.valHooks[t]===void 0||l.valHooks[t].inputmaskpatch!==!0)){let r=l.valHooks[t]&&l.valHooks[t].get?l.valHooks[t].get:function(e){return e.value},i=l.valHooks[t]&&l.valHooks[t].set?l.valHooks[t].set:function(e,t){return e.value=t,e};l.valHooks[t]={get:function(t){if(t.inputmask){if(t.inputmask.opts.autoUnmask)return t.inputmask.unmaskedvalue();{let i=r(t);return s.getLastValidPosition.call(e,void 0,void 0,t.inputmask.maskset.validPositions)!==-1||n.nullable!==!0?i:``}}return r(t)},set:function(e,t){let n=i(e,t);return e.inputmask&&(0,o.applyInputValue)(e,t),n},inputmaskpatch:!0}}}function u(){return this.inputmask?this.inputmask.opts.autoUnmask?this.inputmask.unmaskedvalue():s.getLastValidPosition.call(e)!==-1||n.nullable!==!0?this.getRootNode().activeElement===this&&n.clearMaskOnLostFocus?(e.isRTL?o.clearOptionalTail.call(e,s.getBuffer.call(e).slice()).reverse():o.clearOptionalTail.call(e,s.getBuffer.call(e).slice())).join(``):r.call(this):``:r.call(this)}function d(e){i.call(this,e),this.inputmask&&(0,o.applyInputValue)(this,e)}function f(e){a.EventRuler.on(e,`mouseenter`,function(){let e=this,t=e.inputmask._valueGet(!0);t!=(e.inputmask.isRTL?s.getBuffer.call(e.inputmask).slice().reverse():s.getBuffer.call(e.inputmask)).join(``)&&(0,o.applyInputValue)(e,t)})}if(!t.inputmask.__valueGet){if(n.noValuePatching!==!0){if(Object.getOwnPropertyDescriptor){let e=Object.getPrototypeOf?Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t),`value`):void 0;e&&e.get&&e.set?(r=e.get,i=e.set,Object.defineProperty(t,"value",{get:u,set:d,configurable:!0})):t.tagName.toLowerCase()!==`input`&&(r=function(){return this.textContent},i=function(e){this.textContent=e},Object.defineProperty(t,"value",{get:u,set:d,configurable:!0}))}else document.__lookupGetter__&&t.__lookupGetter__(`value`)&&(r=t.__lookupGetter__(`value`),i=t.__lookupSetter__(`value`),t.__defineGetter__(`value`,u),t.__defineSetter__(`value`,d));t.inputmask.__valueGet=r,t.inputmask.__valueSet=i}t.inputmask._valueGet=function(t){return e.isRTL&&t!==!0?r.call(this.el).split(``).reverse().join(``):r.call(this.el)},t.inputmask._valueSet=function(t,n){i.call(this.el,t==null?``:n!==!0&&e.isRTL?t.split(``).reverse().join(``):t)},r===void 0&&(r=function(){return this.value},i=function(e){this.value=e},c(t.type),f(t))}}let i=t.getAttribute(`type`),c=t.tagName.toLowerCase()===`input`&&n.supportsInputType.includes(i)||t.isContentEditable||t.tagName.toLowerCase()===`textarea`;if(!c){if(t.tagName.toLowerCase()===`input`){let e=document.createElement(`input`);e.setAttribute(`type`,i),c=e.type===`text`,e=null}else c=`partial`}return c===!1?t.inputmask=void 0:r(t),c}a.EventRuler.off(n);let d=u(n,t);if(d!==!1){e.originalPlaceholder=n.placeholder,e.maxLength=n===void 0?void 0:n.maxLength,e.maxLength===-1&&(e.maxLength=void 0),`inputMode`in n&&n.getAttribute(`inputmode`)===null&&(n.inputMode=t.inputmode,n.setAttribute(`inputmode`,t.inputmode)),d===!0&&(t.showMaskOnFocus=t.showMaskOnFocus&&[`cc-number`,`cc-exp`].indexOf(n.autocomplete)===-1,r.iphone&&(t.insertModeVisual=!1,n.setAttribute(`autocorrect`,`off`)),a.EventRuler.on(n,`submit`,i.EventHandlers.submitEvent),a.EventRuler.on(n,`reset`,i.EventHandlers.resetEvent),a.EventRuler.on(n,`blur`,i.EventHandlers.blurEvent),a.EventRuler.on(n,`focus`,i.EventHandlers.focusEvent),a.EventRuler.on(n,`invalid`,i.EventHandlers.invalidEvent),a.EventRuler.on(n,`click`,i.EventHandlers.clickEvent),a.EventRuler.on(n,`mouseleave`,i.EventHandlers.mouseleaveEvent),a.EventRuler.on(n,`mouseenter`,i.EventHandlers.mouseenterEvent),a.EventRuler.on(n,`paste`,i.EventHandlers.pasteEvent),a.EventRuler.on(n,`cut`,i.EventHandlers.cutEvent),a.EventRuler.on(n,`complete`,t.oncomplete),a.EventRuler.on(n,`incomplete`,t.onincomplete),a.EventRuler.on(n,`cleared`,t.oncleared),t.inputEventOnly!==!0&&a.EventRuler.on(n,`keydown`,i.EventHandlers.keyEvent),(r.mobile||t.inputEventOnly)&&n.removeAttribute(`maxLength`),a.EventRuler.on(n,`input`,i.EventHandlers.inputFallBackEvent)),a.EventRuler.on(n,`setvalue`,i.EventHandlers.setValueEvent),e.applyMaskHook===void 0||e.applyMaskHook(),s.getBufferTemplate.call(e).join(``),e.undoValue=e._valueGet(!0);let l=n.getRootNode().activeElement;if(n.inputmask._valueGet(!0)!==``||t.clearMaskOnLostFocus===!1||l===n){(0,o.applyInputValue)(n,n.inputmask._valueGet(!0));let r=s.getBuffer.call(e).slice();c.isComplete.call(e,r)===!1&&t.clearIncomplete&&s.resetMaskSet.call(e,!1),t.clearMaskOnLostFocus&&l!==n&&(s.getLastValidPosition.call(e)===-1?r=[]:o.clearOptionalTail.call(e,r)),(t.clearMaskOnLostFocus===!1||t.showMaskOnFocus&&l===n||n.inputmask._valueGet(!0)!==``)&&(0,o.writeBuffer)(n,r),l===n?s.caret.call(e,n,s.seekNext.call(e,s.getLastValidPosition.call(e))):s.caret.call(e,n,0)}}}}),(function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.analyseMask=l,t.generateMaskSet=c;var r=s(n(10)),i=n(25),a=s(n(7)),o=s(n(26));function s(e){return e&&e.__esModule?e:{default:e}}function c(e,t){let n;function o(e,{repeat:t,groupmarker:n,quantifiermarker:r,keepStatic:a}){if(t>0||t===`*`||t===`+`){let i=t===`*`?0:t===`+`?1:t;if(i!==t)e=n[0]+e+n[1]+r[0]+i+`,`+t+r[1];else{let t=e;for(let n=1;n<i;n++)e+=t}}if(a===!0){let t=e.match(RegExp(`(.)\\[([^\\]]*)\\]`,`g`));t&&t.forEach((t,n)=>{let[r,a]=t.split(`[`);a=a.replace(`]`,``),e=e.replace(RegExp(`${(0,i.escapeRegex)(r)}\\[${(0,i.escapeRegex)(a)}\\]`),r.charAt(0)===a.charAt(0)?`(${r}|${r}${a})`:`${r}[${a}]`)})}return e}function s(e,n,i){let s=!1;(e===null||e===``)&&(s=i.regex!==null,s?(e=i.regex,e=e.replace(/^(\^)(.*)(\$)$/,`$2`)):(s=!0,e=`.*`)),e.length===1&&i.greedy===!1&&i.repeat!==0&&(i.placeholder=``),e=o(e,i);let c,l;return l=s?`regex_`+i.regex:i.numericInput?e.split(``).reverse().join(``):e,i.keepStatic!==null&&(l=`ks_`+i.keepStatic+l),typeof i.placeholder==`object`&&(l=`ph_`+JSON.stringify(i.placeholder)+l),a.default.prototype.masksCache[l]===void 0||t===!0?(c={mask:e,maskToken:a.default.prototype.analyseMask(e,s,i),validPositions:[],_buffer:void 0,buffer:void 0,tests:{},excludes:{},metadata:n,maskLength:void 0,jitOffset:{}},t!==!0&&(a.default.prototype.masksCache[l]=c,c=r.default.extend(!0,{},a.default.prototype.masksCache[l]))):c=r.default.extend(!0,{},a.default.prototype.masksCache[l]),c}if(typeof e.mask==`function`&&(e.mask=e.mask(e)),Array.isArray(e.mask)){if(e.mask.length>1){e.keepStatic===null&&(e.keepStatic=!0);let t=e.groupmarker[0];return(e.isRTL?e.mask.reverse():e.mask).forEach(function(n){t.length>1&&(t+=e.alternatormarker),n.mask!==void 0&&typeof n.mask!=`function`?t+=n.mask:t+=n}),t+=e.groupmarker[1],s(t,e.mask,e)}e.mask=e.mask.pop()}return n=e.mask&&e.mask.mask!==void 0&&typeof e.mask.mask!=`function`?s(e.mask.mask,e.mask,e):s(e.mask,e.mask,e),e.keepStatic===null&&(e.keepStatic=!1),n}function l(e,t,n){let r=/(?:[?*+]|\{[0-9+*]+(?:,[0-9+*]*)?(?:\|[0-9+*]*)?\})|[^.?*+^${[]()|\\]+|./g,i=/\[\^?]?(?:[^\\\]]+|\\[\S\s]?)*]?|\\(?:0(?:[0-3][0-7]{0,2}|[4-7][0-7]?)?|[1-9][0-9]*|x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4}|c[A-Za-z]|[\S\s]?)|\((?:\?[:=!]?)?|(?:[?*+]|\{[0-9]+(?:,[0-9]*)?\})\??|[^.?*+^${[()|\\]+|./g,s=new o.default,c=[],l=[],u=!1,d,f,p,m,h,g,_=!1;function v(e,r,i){i=i===void 0?e.matches.length:i;let o=e.matches[i-1],c=n.casing?`i`:``;if(t)r.indexOf(`[`)===0||u&&/\\d|\\s|\\w|\\p/i.test(r)||r===`.`?(/\\p\{.*}/i.test(r)&&(c+=`u`),e.matches.splice(i++,0,{fn:new RegExp(r,c),static:!1,optionality:!1,newBlockMarker:o===void 0?`master`:o.def!==r,casing:null,def:r,placeholder:typeof n.placeholder==`object`?n.placeholder[s.matches.length]:void 0,nativeDef:r})):(u&&(r=r[r.length-1]),r.split(``).forEach(function(t,r){o=e.matches[i-1],e.matches.splice(i++,0,{fn:/[a-z]/i.test(n.staticDefinitionSymbol||t)?RegExp(`[`+(n.staticDefinitionSymbol||t)+`]`,c):null,static:!0,optionality:!1,newBlockMarker:o===void 0?`master`:o.def!==t&&o.static!==!0,casing:null,def:n.staticDefinitionSymbol||t,placeholder:n.staticDefinitionSymbol===void 0?typeof n.placeholder==`object`?n.placeholder[s.matches.length]:void 0:t,nativeDef:(u?`'`:``)+t})})),u=!1;else{let t=n.definitions&&n.definitions[r]||n.usePrototypeDefinitions&&a.default.prototype.definitions[r];t&&!u?(typeof t.validator==`string`&&/\\p\{.*}/i.test(t.validator)&&(c+=`u`),e.matches.splice(i++,0,{fn:t.validator?typeof t.validator==`string`?new RegExp(t.validator,c):new function(){this.test=t.validator}:/./,static:t.static||!1,optionality:t.optional||!1,defOptionality:t.optional||!1,newBlockMarker:o===void 0||t.optional?`master`:o.def!==(t.definitionSymbol||r),casing:t.casing,def:t.definitionSymbol||r,placeholder:t.placeholder,nativeDef:r,generated:t.generated})):(e.matches.splice(i++,0,{fn:/[a-z]/i.test(n.staticDefinitionSymbol||r)?RegExp(`[`+(n.staticDefinitionSymbol||r)+`]`,c):null,static:!0,optionality:!1,newBlockMarker:o===void 0?`master`:o.def!==r&&o.static!==!0,casing:null,def:n.staticDefinitionSymbol||r,placeholder:n.staticDefinitionSymbol===void 0?void 0:r,nativeDef:(u?`'`:``)+r}),u=!1)}}function y(e){e&&e.matches&&e.matches.forEach(function(r,i){let a=e.matches[i+1];(a===void 0||a.matches===void 0||a.isQuantifier===!1)&&r&&r.isGroup&&(r.isGroup=!1,t||(v(r,n.groupmarker[0],0),r.openGroup!==!0&&v(r,n.groupmarker[1]))),y(r)})}function b(){if(c.length>0){if(m=c[c.length-1],v(m,f),m.isAlternator){h=c.pop();for(let e=0;e<h.matches.length;e++)h.matches[e].isGroup&&(h.matches[e].isGroup=!1);c.length>0?(m=c[c.length-1],m.matches.push(h)):s.matches.push(h)}}else v(s,f)}function x(e){function t(e){return e===n.optionalmarker[0]?e=n.optionalmarker[1]:e===n.optionalmarker[1]?e=n.optionalmarker[0]:e===n.groupmarker[0]?e=n.groupmarker[1]:e===n.groupmarker[1]&&(e=n.groupmarker[0]),e}e.matches=e.matches.reverse();for(let n in e.matches)if(Object.prototype.hasOwnProperty.call(e.matches,n)){let r=parseInt(n);if(e.matches[n].isQuantifier&&e.matches[r+1]&&e.matches[r+1].isGroup){let t=e.matches[n];e.matches.splice(n,1),e.matches.splice(r+1,0,t)}e.matches[n].matches===void 0?e.matches[n]=t(e.matches[n]):e.matches[n]=x(e.matches[n])}return e}function S(e){let t=new o.default(!0);return t.openGroup=!1,t.matches=e,t}function C(){if(p=c.pop(),p.openGroup=!1,p!==void 0){if(c.length>0){if(m=c[c.length-1],m.matches.push(p),m.isAlternator){h=c.pop();for(let e=0;e<h.matches.length;e++)h.matches[e].isGroup=!1,h.matches[e].alternatorGroup=!1;c.length>0?(m=c[c.length-1],m.matches.push(h)):s.matches.push(h)}}else s.matches.push(p)}else b()}function w(e){let t=e.pop();return t.isQuantifier&&(t=S([e.pop(),t])),t}for(t&&(n.optionalmarker[0]=void 0,n.optionalmarker[1]=void 0);d=t?i.exec(e):r.exec(e);){if(f=d[0],t){switch(f.charAt(0)){case`?`:f=`{0,1}`;break;case`+`:case`*`:f=`{`+f+`}`;break;case`|`:if(c.length===0){let e=S(s.matches);e.openGroup=!0,c.push(e),s.matches=[],_=!0}}switch(f){case`\\d`:f=`[0-9]`;break;case`\\p`:f+=i.exec(e)[0],f+=i.exec(e)[0]}}if(u)b();else switch(f.charAt(0)){case`$`:case`^`:t||b();break;case n.escapeChar:u=!0,t&&b();break;case n.optionalmarker[1]:case n.groupmarker[1]:C();break;case n.optionalmarker[0]:c.push(new o.default(!1,!0));break;case n.groupmarker[0]:c.push(new o.default(!0));break;case n.quantifiermarker[0]:{let e=new o.default(!1,!1,!0);f=f.replace(/[{}?]/g,``);let t=f.split(`|`),n=t[0].split(`,`),r=isNaN(n[0])?n[0]:parseInt(n[0]),i=n.length===1?r:isNaN(n[1])?n[1]:parseInt(n[1]),a=isNaN(t[1])?t[1]:parseInt(t[1]);(r===`*`||r===`+`)&&(r=i===`*`?0:1),e.quantifier={min:r,max:i,jit:a};let l=c.length>0?c[c.length-1].matches:s.matches;d=l.pop(),d.isGroup||(d=S([d])),l.push(d),l.push(e)}break;case n.alternatormarker:if(c.length>0){m=c[c.length-1];let e=m.matches[m.matches.length-1];g=m.openGroup&&(e.matches===void 0||e.isGroup===!1&&e.isAlternator===!1)?c.pop():w(m.matches)}else g=w(s.matches);if(g.isAlternator)c.push(g);else if(g.alternatorGroup?(h=c.pop(),g.alternatorGroup=!1):h=new o.default(!1,!1,!1,!0),h.matches.push(g),c.push(h),g.openGroup){g.openGroup=!1;let e=new o.default(!0);e.alternatorGroup=!0,c.push(e)}break;default:b()}}for(_&&C();c.length>0;)p=c.pop(),s.matches.push(p);return s.matches.length>0&&(y(s),l.push(s)),(n.numericInput||n.isRTL)&&x(l[0]),l}}),(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.escapeRegex=r;let n=RegExp(`(\\/|\\.|\\*|\\+|\\?|\\||\\(|\\)|\\[|\\]|\\{|\\}|\\\\|\\$|\\^)`,`gim`);function r(e){return e.replace(n,`\\$1`)}}),(function(e,t){Object.defineProperty(t,"__esModule",{value:!0}),t.default=n;function n(e,t,n,r){this.matches=[],this.openGroup=e||!1,this.alternatorGroup=!1,this.isGroup=e||!1,this.isOptional=t||!1,this.isQuantifier=n||!1,this.isAlternator=r||!1,this.quantifier={min:1,max:1}}}),(function(e,t,n){var r=n(25),i=c(n(7)),a=n(19),o=n(20),s=n(22);n(28);function c(e){return e&&e.__esModule?e:{default:e}}let l=i.default.dependencyLib;class u{constructor(e,t,n,r){this.mask=e,this.format=t,this.opts=n,this.inputmask=r,this._date=new Date(1,0,1),this.initDateObject(e,this.opts,this.inputmask)}get date(){return this._date===void 0&&(this._date=new Date(1,0,1),this.initDateObject(void 0,this.opts,this.inputmask)),this._date}initDateObject(e,t,n){let r,i=-1;for(x(t).lastIndex=0;r=x(t).exec(this.format);)if(r.index>=i){let a=/\d+$/.exec(r[0]),o=a?r[0][0]+`x`:r[0],c;if(e!==void 0){if(a){let i=x(t).lastIndex,a=ne.call(n,r.index,t,n&&n.maskset);x(t).lastIndex=i,c=e.slice(0,e.indexOf(a.nextMatch[0]))}else{let a=r[0][0],l=r.index;for(;n&&(t.placeholder[`${r.index}'${s.getTest.call(n,l).match.placeholder}`]||s.getTest.call(n,l).match.placeholder)===a;)l++;i=l;let u=l-r.index;c=e.slice(0,u||b(o)&&b(o)[4]||o.length)}e=e.slice(c.length)}Object.prototype.hasOwnProperty.call(m,o)&&this.setValue(this,c,o,b(o)[2],b(o)[1])}}setValue(e,t,n,r,i){if(t!==void 0)switch(r){case`ampm`:e[r]=t,e[`raw`+r]=t.replace(/\s/g,`_`);break;case`month`:if(n===`MMM`||n===`MMMM`){e[r]=E(n===`MMM`?p.monthNames.slice(0,12).findIndex(e=>t.toLowerCase()===e.toLowerCase())+1:p.monthNames.slice(12,24).findIndex(e=>t.toLowerCase()===e.toLowerCase())+1,2),e[r]=e[r]===`00`?``:e[r].toString(),e[`raw`+r]=e[r];break}default:e[r]=t.replace(/[^0-9]/g,`0`),e[`raw`+r]=t.replace(/\s/g,`_`)}if(i!==void 0){let t=e[r];(r===`day`&&parseInt(t)===29||r===`month`&&parseInt(t)===2)&&parseInt(e.day)===29&&parseInt(e.month)===2&&(e.year===``||e.year===void 0)&&e._date.setFullYear(2012,1,29),r===`day`&&(d=!0,parseInt(t)===0&&(t=1)),r===`month`&&(d=!0),r===`year`&&(d=!0,t.length<b(n)[4]&&(t=E(t,b(n)[4],!0))),(t!==``&&!isNaN(t)||r===`ampm`)&&i.call(e._date,t)}}reset(){this._date=new Date(1,0,1)}reInit(){this._date=void 0,this.date}}let d=!1,f=new Date().getFullYear(),p=i.default.prototype.i18n,m={d:[`[1-9]|[12][0-9]|3[01]`,Date.prototype.setDate,`day`,Date.prototype.getDate],dd:[`0[1-9]|[12][0-9]|3[01]`,Date.prototype.setDate,`day`,function(){return E(Date.prototype.getDate.call(this),2)}],ddd:[``],dddd:[``],M:[`[1-9]|1[012]`,function(e){let t=e?parseInt(e):0;return t>0&&t--,Date.prototype.setMonth.call(this,t)},`month`,function(){return Date.prototype.getMonth.call(this)+1}],MM:[`0[1-9]|1[012]`,function(e){let t=e?parseInt(e):0;return t>0&&t--,Date.prototype.setMonth.call(this,t)},`month`,function(){return E(Date.prototype.getMonth.call(this)+1,2)}],MMM:[p.monthNames.slice(0,12).join(`|`),function(e){let t=p.monthNames.slice(0,12).findIndex(t=>e.toLowerCase()===t.toLowerCase());return t!==-1&&Date.prototype.setMonth.call(this,t)},`month`,function(){return p.monthNames.slice(0,12)[Date.prototype.getMonth.call(this)]}],MMMM:[p.monthNames.slice(12,24).join(`|`),function(e){let t=p.monthNames.slice(12,24).findIndex(t=>e.toLowerCase()===t.toLowerCase());return t!==-1&&Date.prototype.setMonth.call(this,t)},`month`,function(){return p.monthNames.slice(12,24)[Date.prototype.getMonth.call(this)]}],yy:[`[0-9]{2}`,function(e){let t=new Date().getFullYear().toString().slice(0,2);Date.prototype.setFullYear.call(this,`${t}${e}`)},`year`,function(){return E(Date.prototype.getFullYear.call(this),2)},2],yyyy:[`[0-9]{4}`,Date.prototype.setFullYear,`year`,function(){return E(Date.prototype.getFullYear.call(this),4)},4],h:[`[1-9]|1[0-2]`,Date.prototype.setHours,`hours`,Date.prototype.getHours],hh:[`0[1-9]|1[0-2]`,Date.prototype.setHours,`hours`,function(){return E(Date.prototype.getHours.call(this),2)}],hx:[function(e){return`[0-9]{${e}}`},Date.prototype.setHours,`hours`,function(e){return Date.prototype.getHours}],H:[`1?[0-9]|2[0-3]`,Date.prototype.setHours,`hours`,Date.prototype.getHours],HH:[`0[0-9]|1[0-9]|2[0-3]`,Date.prototype.setHours,`hours`,function(){return E(Date.prototype.getHours.call(this),2)}],Hx:[function(e){return`[0-9]{${e}}`},Date.prototype.setHours,`hours`,function(e){return function(){return E(Date.prototype.getHours.call(this),e)}}],m:[`[1-5]?[0-9]`,Date.prototype.setMinutes,`minutes`,Date.prototype.getMinutes],mm:[`0[0-9]|1[0-9]|2[0-9]|3[0-9]|4[0-9]|5[0-9]`,Date.prototype.setMinutes,`minutes`,function(){return E(Date.prototype.getMinutes.call(this),2)}],s:[`[1-5]?[0-9]`,Date.prototype.setSeconds,`seconds`,Date.prototype.getSeconds],ss:[`0[0-9]|1[0-9]|2[0-9]|3[0-9]|4[0-9]|5[0-9]`,Date.prototype.setSeconds,`seconds`,function(){return E(Date.prototype.getSeconds.call(this),2)}],l:[`[0-9]{3}`,Date.prototype.setMilliseconds,`milliseconds`,function(){return E(Date.prototype.getMilliseconds.call(this),3)},3],L:[`[0-9]{2}`,Date.prototype.setMilliseconds,`milliseconds`,function(){return E(Date.prototype.getMilliseconds.call(this),2)},2],t:[`[ap]`,_,`ampm`,v,1],tt:[`[ap]m`,_,`ampm`,v,2],T:[`[AP]`,_,`ampm`,v,1],TT:[`[AP]M`,_,`ampm`,v,2],Z:[`.*`,void 0,`Z`,y],o:[``],S:[``]},h={D:`d`,DD:`dd`,DDD:`ddd`,DDDD:`dddd`,mmm:`MMM`,mmmm:`MMMM`,YY:`yy`,YYYY:`yyyy`,sss:`L`},g={isoDate:`yyyy-MM-dd`,isoTime:`HH:mm:ss`,isoDateTime:`yyyy-MM-dd\\THH:mm:ss`,isoUtcDateTime:`UTC:yyyy-MM-dd\\THH:mm:ss\\Z`};function _(e){let t=this.getHours();e.toLowerCase().includes(`p`)?this.setHours(t+12):e.toLowerCase().includes(`a`)&&t>=12&&this.setHours(t-12)}function v(){let e=this.getHours();return e||=12,e>=12?`PM`:`AM`}function y(){let{1:e}=this.toString().match(/\((.+)\)/);return e.includes(` `)&&(e=e.replace(`-`,` `).toUpperCase(),e=e.split(` `).map(([e])=>e).join(``)),e}function b(e){let t=h[e]||e,n=/\d+$/.exec(t);if(n&&n[0]!==void 0){let e=m[t[0]+`x`].slice(``);return e[0]=e[0](n[0]),e[3]=e[3](n[0]),e}if(m[t])return m[t]}function x(e){if(!e.tokenizer){let t=[],n=[],r=Object.keys(m).concat(Object.keys(h));for(let e of r)if(/\.*x$/.test(e)){let t=e[0]+`\\d+`;n.indexOf(t)===-1&&n.push(t)}else t.indexOf(e[0])===-1&&t.push(e[0]);e.tokenizer=`(`+(n.length>0?n.join(`|`)+`|`:``)+t.join(`+|`)+`+)+?|.`,e.tokenizer=new RegExp(e.tokenizer,`g`)}return e.tokenizer}function S(e,t,n){if(e.year!==e.rawyear){let r=f.toString(),i=e.rawyear.replace(/[^0-9]/g,``),a=r.slice(0,i.length),o=r.slice(i.length);if(i.length===2&&i===a){let i=new Date(f,e.month-1,e.day);e.day==i.getDate()&&(!n.max||n.max.date.getTime()>=i.getTime())&&(e.date.setFullYear(f),e.year=r,t.insert=[{pos:t.pos+1,c:o[0]},{pos:t.pos+2,c:o[1]}])}}return t}function C(e,t,n){let r=this;if(!d)return!0;if(e.rawday===void 0||!isFinite(e.rawday)&&new Date(e.date.getFullYear(),isFinite(e.rawmonth)?e.month:e.date.getMonth()+1,0).getDate()>=e.day||e.day==`29`&&(!isFinite(e.rawyear)||e.rawyear===void 0||e.rawyear===``)||new Date(e.date.getFullYear(),isFinite(e.rawmonth)?e.month:e.date.getMonth()+1,0).getDate()>=e.day)return t;if(e.day==`29`){let e=ne.call(r,t.pos,n,r.maskset);if(e.targetMatch&&[`yyyy`,`YYYY`].includes(e.targetMatch[0])&&t.pos-e.targetMatchIndex===2)return t.remove=t.pos+1,t}else if(e.date.getMonth()==2&&e.day==`30`&&t.c!==void 0)return e.day=`03`,e.date.setDate(3),e.date.setMonth(1),t.insert=[{pos:t.pos,c:`0`},{pos:t.pos+1,c:t.c}],t.caret=o.seekNext.call(this,t.pos+1),t;return!1}function w(e,t,n,r,i){if(!t)return t;if(t&&n.min&&!isNaN(n.min.date.getTime())){let i;for(e.reset(),x(n).lastIndex=0;i=x(n).exec(n.inputFormat);){var a;if((a=b(i[0]))&&a[3]){let t=a[1],o=e[a[2]],s=n.min[a[2]],c=n.max?n.max[a[2]]:s+1,l=[],u=!1;for(let t=0;t<s.length;t++)r.validPositions[t+i.index]===void 0&&!u?(t+i.index==0&&o[t]<s[t]?(l[t]=o[t],u=!0):l[t]=s[t],a[2]===`year`&&o.length-1==t&&s!=c&&(l=(parseInt(l.join(``))+1).toString().split(``)),a[2]===`ampm`&&s!=c&&n.min.date.getTime()>e.date.getTime()&&(l[t]=c[t])):(l[t]=o[t],u||=o[t]>s[t]);t.call(e._date,l.join(``))}}t=n.min.date.getTime()<=e.date.getTime(),e.reInit()}return t&&n.max&&(isNaN(n.max.date.getTime())||(t=n.max.date.getTime()>=e.date.getTime())),t}function T(e,t,n){let i=``,a,o,s=0,c=!1,l={};for(x(n).lastIndex=0;a=x(n).exec(e);)if(a[0]===n.escapeChar)c=!0;else{if(t===void 0){if(!c&&(o=b(a[0])))i+=`(`+o[0]+`)`,n.placeholder&&n.placeholder!==``?(l[s]=n.placeholder[a.index%n.placeholder.length],l[`${a.index}'${n.placeholder[a.index%n.placeholder.length]}`]=a[0].charAt(0)):l[s]=a[0].charAt(0);else switch(a[0]){case`[`:i+=`(`;break;case`]`:i+=`)?`;break;default:i+=(0,r.escapeRegex)(a[0]),l[s]=a[0].charAt(0)}}else if(!c&&(o=b(a[0]))){if(o[3]){let e=o[3];i+=e.call(t.date)}else o[2]&&t[`raw`+o[2]]!==void 0?i+=t[`raw`+o[2]]:i+=a[0]}else i+=a[0];s++,c=!1}return t===void 0&&(n.placeholder=l),i}function E(e,t,n){for(e=String(e),t||=2;e.length<t;)e=n?e+`0`:`0`+e;return e}function ee(e,t,n){let r=this;if(typeof e==`string`)return new u(e,t,n,r);if(e&&typeof e==`object`&&Object.prototype.hasOwnProperty.call(e,`date`))return e}function te(e,t){return T(t.inputFormat,{date:e},t)}function ne(e,t,n){let r=this,i=0,a,o,c=0;for(x(t).lastIndex=0;o=x(t).exec(t.inputFormat);){let l=/\d+$/.exec(o[0]);if(l)c=parseInt(l[0]);else{let e=o[0][0],n=i;for(;r&&(t.placeholder[`${o.index}'${s.getTest.call(r,n).match.placeholder}`]||s.getTest.call(r,n).match.placeholder)===e;)n++;c=n-i,c===0&&(c=o[0].length)}if(i+=c,i>=e+1){let r=``;if(n&&n.tests[e]){let a=Object.keys(t.placeholder).filter(t=>{for(let r=o.index-1;r<i;r++)if(t===`${r}'${n.tests[e][0].match.placeholder}`)return!0;return!1});r=a.length>0?t.placeholder[a[0]]:n.tests[e][0].match.placeholder}if(o[0].indexOf(r)!==-1){a=o,o=x(t).exec(t.inputFormat);break}}}return{targetMatchIndex:i-c,nextMatch:o,targetMatch:a}}i.default.extendAliases({datetime:{mask:function(e){if(e.numericInput=!1,m.S=p.ordinalSuffix.join(`|`),e.inputFormat=g[e.inputFormat]||e.inputFormat,e.repeat&&(e.repeat=parseInt(e.repeat.toString()),e.repeat>0)){let t=``;for(let n=0;n<e.repeat;n++)t+=e.inputFormat;e.inputFormat=t,e.repeat=0}return e.displayFormat=g[e.displayFormat]||e.displayFormat||e.inputFormat,e.outputFormat=g[e.outputFormat]||e.outputFormat||e.inputFormat,e.regex=T(e.inputFormat,void 0,e),e.min=ee(e.min,e.inputFormat,e),e.max=ee(e.max,e.inputFormat,e),null},placeholder:``,inputFormat:`isoDateTime`,displayFormat:null,outputFormat:null,min:null,max:null,skipOptionalPartCharacter:``,preValidation:function(e,t,n,r,i,a,o,s){let c=this;if(s)return!0;if(isNaN(n)&&e[t]!==n){let r=ne.call(c,t,i,a);if(r.nextMatch&&r.nextMatch[0]===n&&r.targetMatch[0].length>1){let n=b(r.targetMatch[0])[0];if(new RegExp(n).test(`0`+e[t-1]))return e[t]=e[t-1],e[t-1]=`0`,{fuzzy:!0,buffer:e,refreshFromBuffer:{start:t-1,end:t+1},pos:t+1}}}return!0},postValidation:function(e,t,n,r,i,a,o,c){let l=this;if(o)return!0;let u,d;if(r===!1&&(u=ne.call(l,t+1,i,a),u.targetMatch&&u.targetMatchIndex===t&&u.targetMatch[0].length>1&&b(u.targetMatch[0])!==void 0?d=b(u.targetMatch[0])[0]:(u=ne.call(l,t+2,i,a),u.targetMatch&&u.targetMatchIndex===t+1&&u.targetMatch[0].length>1&&b(u.targetMatch[0])!==void 0&&(d=b(u.targetMatch[0]))),d!==void 0&&(t=u.targetMatchIndex,a.validPositions[t+1]!==void 0&&new RegExp(d).test(n+`0`)?(e[t]=n,e[t+1]=`0`,r={pos:t+2,caret:t+1}):new RegExp(d).test(`0`+n)&&(e[t]=`0`,e[t+1]=n,r={pos:t+2})),r===!1))return r;if(r.fuzzy&&(e=r.buffer,t=r.pos),u=ne.call(l,t,i,a),u.targetMatch&&u.targetMatch[0]&&b(u.targetMatch[0])!==void 0){let n=b(u.targetMatch[0]);d=n[0];let r=e.slice(u.targetMatchIndex,u.targetMatchIndex+u.targetMatch[0].length);if(new RegExp(d).test(r.join(``))===!1&&u.targetMatch[0].length===2&&a.validPositions[u.targetMatchIndex]&&a.validPositions[u.targetMatchIndex+1]&&(a.validPositions[u.targetMatchIndex+1].input=`0`),n[2]==`year`){let n=s.getMaskTemplate.call(l,!1,1,void 0,!0);for(let r=t+1;r<e.length;r++)e[r]=n[r],a.validPositions.splice(t+1,1)}}let f=r,p=ee.call(l,e.join(``),i.inputFormat,i);return f&&!isNaN(p.date.getTime())&&(i.prefillYear&&(f=S(p,f,i)),f=C.call(l,p,f,i),f=w(p,f,i,a,c)),t!==void 0&&f&&r.pos!==t?{buffer:T(i.inputFormat,p,i).split(``),refreshFromBuffer:{start:t,end:r.pos},pos:r.caret===void 0?r.pos:r.caret}:f},onKeyDown:function(e,t,n,r){let i=this;e.ctrlKey&&e.key===a.keys.ArrowRight&&(i.inputmask._valueSet(te(new Date,r)),l(i).trigger(`setvalue`))},onUnMask:function(e,t,n){let r=this;return t&&T(n.outputFormat,ee.call(r,e,n.inputFormat,n),n)},casing:`follow`,onBeforeMask:function(e,t){return Object.prototype.toString.call(e)===`[object Date]`&&(e=te(e,t)),e},insertMode:!1,insertModeVisual:!1,shiftPositions:!1,keepStatic:!1,inputmode:`numeric`,prefillYear:!0}})}),(function(e,t,n){var r=i(n(7));function i(e){return e&&e.__esModule?e:{default:e}}r.default.dependencyLib.extend(!0,r.default.prototype.i18n,{dayNames:[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],monthNames:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`,`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],ordinalSuffix:[`st`,`nd`,`rd`,`th`]})}),(function(e,t,n){var r=n(25),i=s(n(7)),a=n(19),o=n(20);function s(e){return e&&e.__esModule?e:{default:e}}let c=i.default.dependencyLib;function l(e,t){let n=``;for(let r=0;r<e.length;r++)i.default.prototype.definitions[e.charAt(r)]||t.definitions[e.charAt(r)]||t.optionalmarker[0]===e.charAt(r)||t.optionalmarker[1]===e.charAt(r)||t.quantifiermarker[0]===e.charAt(r)||t.quantifiermarker[1]===e.charAt(r)||t.groupmarker[0]===e.charAt(r)||t.groupmarker[1]===e.charAt(r)||t.alternatormarker===e.charAt(r)?n+=`\\`+e.charAt(r):n+=e.charAt(r);return n}function u(e,t,n,r){if(e.length>0&&t>0&&(!n.digitsOptional||r)){var i=e.indexOf(n.radixPoint),a=!1;n.negationSymbol.back===e[e.length-1]&&(a=!0,e.length--),i===-1&&(e.push(n.radixPoint),i=e.length-1);for(let n=1;n<=t;n++)isFinite(e[i+n])||(e[i+n]=`0`)}return a&&e.push(n.negationSymbol.back),e}function d(e,t){let n=0;e===`+`&&(n=o.seekNext.call(this,t.validPositions.length-1));for(let r in t.tests)if(r=parseInt(r),r>=n){for(let n=0,i=t.tests[r].length;n<i;n++)if((t.validPositions[r]===void 0||e===`-`)&&t.tests[r][n].match.def===e)return r+ +(t.validPositions[r]!==void 0&&e!==`-`)}return n}function f(e,t){let n=-1;for(let r=0,i=t.validPositions.length;r<i;r++){let i=t.validPositions[r];if(i&&i.match.def===e){n=r;break}}return n}function p(e){e.parseMinMaxOptions===void 0&&(e.min!==null&&(e.min=e.min.toString().replace(new RegExp((0,r.escapeRegex)(e.groupSeparator),`g`),``),e.radixPoint===`,`&&(e.min=e.min.replace(e.radixPoint,`.`)),e.min=isFinite(e.min)?parseFloat(e.min):NaN,isNaN(e.min)&&(e.min=Number.MIN_VALUE)),e.max!==null&&(e.max=e.max.toString().replace(new RegExp((0,r.escapeRegex)(e.groupSeparator),`g`),``),e.radixPoint===`,`&&(e.max=e.max.replace(e.radixPoint,`.`)),e.max=isFinite(e.max)?parseFloat(e.max):NaN,isNaN(e.max)&&(e.max=Number.MAX_VALUE)),e.parseMinMaxOptions=`done`)}function m(e){e.repeat=0,e.groupSeparator===e.radixPoint&&e.digits&&e.digits!==`0`&&(e.groupSeparator=e.radixPoint===`.`?`,`:e.radixPoint===`,`?`.`:``),e.groupSeparator===` `&&(e.skipOptionalPartCharacter=void 0),e.placeholder.length>1&&(e.placeholder=e.placeholder.charAt(0)),e.positionCaretOnClick===`radixFocus`&&e.placeholder===``&&(e.positionCaretOnClick=`lvp`);let t=`0`,n=e.radixPoint;e.numericInput===!0&&e.__financeInput===void 0?(t=`1`,e.positionCaretOnClick=e.positionCaretOnClick===`radixFocus`?`lvp`:e.positionCaretOnClick,e.digitsOptional=!1,isNaN(e.digits)&&(e.digits=e.digits.indexOf(`,`)===-1?2:e.digits.split(`,`)[0]),e._radixDance=!1,n=e.radixPoint===`,`?`?`:`!`,e.radixPoint!==``&&e.definitions[n]===void 0&&(e.definitions[n]={},e.definitions[n].validator=`[`+e.radixPoint+`]`,e.definitions[n].placeholder=e.radixPoint,e.definitions[n].static=!0,e.definitions[n].generated=!0)):(e.__financeInput=!1,e.numericInput=!0);let r=`[+]`,i;if(r+=l(e.prefix,e),e.groupSeparator===``?r+=`9{+}`:(e.definitions[e.groupSeparator]===void 0&&(e.definitions[e.groupSeparator]={},e.definitions[e.groupSeparator].validator=`[`+e.groupSeparator+`]`,e.definitions[e.groupSeparator].placeholder=e.groupSeparator,e.definitions[e.groupSeparator].static=!0,e.definitions[e.groupSeparator].generated=!0),r+=e._mask(e)),e.digits!==void 0&&e.digits!==0){let a=e.digits.toString().split(`,`);isFinite(a[0])&&a[1]&&isFinite(a[1])?r+=n+t+`{`+e.digits+`}`:(isNaN(e.digits)||parseInt(e.digits)>0)&&(e.digitsOptional||e.jitMasking?(i=r+n+t+`{0,`+e.digits+`}`,e.keepStatic=!0):r+=n+t+`{`+e.digits+`}`)}else e.inputmode=`numeric`;return r+=l(e.suffix,e),r+=`[-]`,i&&(r=[i+l(e.suffix,e)+`[-]`,r]),e.greedy=!1,p(e),e.radixPoint!==``&&e.substituteRadixPoint&&(e.substitutes[e.radixPoint==`.`?`,`:`.`]=e.radixPoint),r}function h(e,t,n,r,i){return i._radixDance&&i.numericInput&&t!==i.negationSymbol.back&&e<=n&&(n>0||t==i.radixPoint)&&(r.validPositions[e-1]===void 0||r.validPositions[e-1].input!==i.negationSymbol.back)&&--e,e}function g(e,t,n,r,i){let a=t.buffer?t.buffer.indexOf(i.radixPoint):-1,o=(a!==-1||r&&i.jitMasking)&&new RegExp(i.definitions[9].validator).test(e);return!r&&i._radixDance&&a!==-1&&o&&t.validPositions[a]==null?{insert:{pos:a===n?a+1:a,c:i.radixPoint},pos:n}:o}function _(e,t){let n=RegExp(`(^`+(t.negationSymbol.front===``?``:(0,r.escapeRegex)(t.negationSymbol.front)+`?`)+(0,r.escapeRegex)(t.prefix)+`)(.*)(`+(0,r.escapeRegex)(t.suffix)+(t.negationSymbol.back==``?``:(0,r.escapeRegex)(t.negationSymbol.back)+`?`)+`$)`).exec(e.slice().reverse().join(``)),i=n?n[2]:``,a=!1;return i&&(i=i.split(t.radixPoint.charAt(0))[0],a=RegExp(`^[0`+t.groupSeparator+`]*`).exec(i)),a&&(a[0].length>1||a[0].length>0&&a[0].length<i.length)?a:!1}i.default.extendAliases({numeric:{mask:m,_mask:function(e){return`(`+e.groupSeparator+`999){+|1}`},digits:`*`,digitsOptional:!0,enforceDigitsOnBlur:!1,radixPoint:`.`,positionCaretOnClick:`radixFocus`,_radixDance:!0,groupSeparator:``,allowMinus:!0,negationSymbol:{front:`-`,back:``},prefix:``,suffix:``,min:null,max:null,SetMaxOnOverflow:!1,step:1,inputType:`text`,unmaskAsNumber:!1,roundingFN:Math.round,inputmode:`decimal`,shortcuts:{k:`1000`,m:`1000000`},placeholder:`0`,greedy:!1,rightAlign:!0,insertMode:!0,autoUnmask:!1,skipOptionalPartCharacter:``,usePrototypeDefinitions:!1,stripLeadingZeroes:!0,substituteRadixPoint:!0,definitions:{0:{validator:g},1:{validator:g,definitionSymbol:`9`},9:{validator:`[0-9０-９٠-٩۰-۹]`,definitionSymbol:`*`},"+":{validator:function(e,t,n,r,i){return i.allowMinus&&(e===`-`||e===i.negationSymbol.front)}},"-":{validator:function(e,t,n,r,i){return i.allowMinus&&e===i.negationSymbol.back}}},preValidation:function(e,t,n,r,i,a,o,s){let c=this;if(i.__financeInput!==!1&&n===i.radixPoint)return!1;let l=e.indexOf(i.radixPoint),u=t;if(t=h(t,n,l,a,i),n===`-`||n===i.negationSymbol.front){if(i.allowMinus!==!0)return!1;let e=!1,t=f(`+`,a),n=f(`-`,a);return t!==-1&&(e=[t],n!==-1&&e.push(n)),e===!1?{insert:[{pos:d.call(c,`+`,a),c:i.negationSymbol.front,fromIsValid:!0},{pos:d.call(c,`-`,a),c:i.negationSymbol.back,fromIsValid:void 0}],caret:u+i.negationSymbol.back.length}:{remove:e,caret:u-i.negationSymbol.back.length}}if(n===i.groupSeparator)return{caret:u};if(s)return!0;if(l!==-1&&i._radixDance===!0&&r===!1&&n===i.radixPoint&&i.digits!==void 0&&(isNaN(i.digits)||parseInt(i.digits)>0)&&l!==t){let e=d.call(c,i.radixPoint,a);return a.validPositions[e]&&(a.validPositions[e].generatedInput=a.validPositions[e].generated||!1),{caret:i._radixDance&&t===l-1?l+1:l}}if(i.__financeInput===!1){if(r){if(i.digitsOptional)return{rewritePosition:o.end};if(!i.digitsOptional){if(o.begin>l&&o.end<=l)return n===i.radixPoint?{insert:{pos:l+1,c:`0`,fromIsValid:!0},rewritePosition:l}:{rewritePosition:l+1};if(o.begin<l)return{rewritePosition:o.begin-1}}}else{if(!i.showMaskOnHover&&!i.showMaskOnFocus&&!i.digitsOptional&&i.digits>0&&this.__valueGet.call(this.el)===``)return{rewritePosition:l};if(t>=e.length-i.prefix.length&&i.radixPoint!==``){let e=new RegExp(i.definitions[9].validator);if(!a.validPositions.some(t=>t&&!t.generatedInput&&e.test(t.input)))return{rewritePosition:l===-1?0:l}}}}return{rewritePosition:t}},postValidation:function(e,t,n,r,i,a,o,s,l){if(r===!1)return r;if(o)return!0;if(i.min!==null||i.max!==null){let t=i.onUnMask(e.slice().reverse().join(``),void 0,c.extend({},i,{unmaskAsNumber:!0}));if(i.min!==null&&t<i.min&&l!==!0&&(t.toString().length>i.min.toString().length||e[0]===i.radixPoint||t<0))return!1;if(i.max!==null&&i.max>=0&&t>i.max)return i.SetMaxOnOverflow?{refreshFromBuffer:!0,buffer:u(i.max.toString().replace(`.`,i.radixPoint).split(``),i.digits,i).reverse()}:!1}return r},onUnMask:function(e,t,n){if(t===``&&n.nullable===!0)return t;let i=e.replace(n.prefix,``);return i=i.replace(n.suffix,``),i=i.replace(new RegExp((0,r.escapeRegex)(n.groupSeparator),`g`),``),n.placeholder.charAt(0)!==``&&(i=i.replace(new RegExp(n.placeholder.charAt(0),`g`),`0`)),n.unmaskAsNumber?(n.radixPoint!==``&&i.indexOf(n.radixPoint)!==-1&&(i=i.replace(r.escapeRegex.call(this,n.radixPoint),`.`)),i=i.replace(RegExp(`^`+(0,r.escapeRegex)(n.negationSymbol.front)),`-`),i=i.replace(RegExp((0,r.escapeRegex)(n.negationSymbol.back)+`$`),``),Number(i)):i},isComplete:function(e,t){let n=(t.numericInput?e.slice().reverse():e).join(``);return n=n.replace(RegExp(`^`+(0,r.escapeRegex)(t.negationSymbol.front)),`-`),n=n.replace(RegExp((0,r.escapeRegex)(t.negationSymbol.back)+`$`),``),n=n.replace(t.prefix,``),n=n.replace(t.suffix,``),n=n.replace(RegExp((0,r.escapeRegex)(t.groupSeparator)+`([0-9]{3})`,`g`),`$1`),t.radixPoint===`,`&&(n=n.replace((0,r.escapeRegex)(t.radixPoint),`.`)),isFinite(n)},onBeforeMask:function(e,t){e??=``;let n=t.radixPoint||`,`;isFinite(t.digits)&&(t.digits=parseInt(t.digits)),(typeof e==`number`||t.inputType===`number`)&&n!==``&&(e=e.toString().replace(`.`,n));let i=e.charAt(0)===`-`||e.charAt(0)===t.negationSymbol.front,a=e.split(n),o=a[0].replace(/[^\-0-9]/g,``),s=a.length>1?a[1].replace(/[^0-9]/g,``):``,c=a.length>1;e=o+(s===``?s:n+s);let l=0;if(n!==``&&(l=t.digitsOptional?t.digits<s.length?t.digits:s.length:t.digits,s!==``||!t.digitsOptional)){let i=10**(l||1);e=e.replace((0,r.escapeRegex)(n),`.`),isNaN(parseFloat(e))||(e=(t.roundingFN(parseFloat(e)*i)/i).toFixed(l)),e=e.toString().replace(`.`,n)}if(t.digits===0&&e.indexOf(n)!==-1&&(e=e.substring(0,e.indexOf(n))),e!==``&&(t.min!==null||t.max!==null)){let r=e.toString().replace(n,`.`);t.min!==null&&r<t.min?e=t.min.toString().replace(`.`,n):t.max!==null&&r>t.max&&(e=t.max.toString().replace(`.`,n))}return i&&e.charAt(0)!==`-`&&(e=`-`+e),u(e.toString().split(``),l,t,c).join(``)},onBeforeWrite:function(e,t,n,i){function a(e,t){if(i.__financeInput!==!1||t){var n=e.indexOf(i.radixPoint);n!==-1&&e.splice(n,1)}if(i.groupSeparator!==``)for(;(n=e.indexOf(i.groupSeparator))!==-1;)e.splice(n,1);return e}let o,s;if(i.stripLeadingZeroes&&(s=_(t,i))){let e=t.join(``).lastIndexOf(s[0].split(``).reverse().join(``))-(s[0]==s.input?0:1),n=+(s[0]==s.input);for(let r=s[0].length-n;r>0;r--)this.maskset.validPositions.splice(e+r,1),delete t[e+r]}if(e)switch(e.type){case`blur`:case`checkval`:if(i.min!==null||i.max!==null){let e=i.onUnMask(t.slice().reverse().join(``),void 0,c.extend({},i,{unmaskAsNumber:!0}));if(i.min!==null&&e<i.min&&t.join()!==``)return{refreshFromBuffer:!0,buffer:u(i.min.toString().replace(`.`,i.radixPoint).split(``),i.digits,i).reverse()};if(i.max!==null&&e>i.max)return{refreshFromBuffer:!0,buffer:u(i.max.toString().replace(`.`,i.radixPoint).split(``),i.digits,i).reverse()}}if(t[t.length-1]===i.negationSymbol.front){let e=RegExp(`(^`+(i.negationSymbol.front==``?``:(0,r.escapeRegex)(i.negationSymbol.front)+`?`)+(0,r.escapeRegex)(i.prefix)+`)(.*)(`+(0,r.escapeRegex)(i.suffix)+(i.negationSymbol.back==``?``:(0,r.escapeRegex)(i.negationSymbol.back)+`?`)+`$)`).exec(a(t.slice(),!0).reverse().join(``));(e?e[2]:``)==0&&(o={refreshFromBuffer:!0,buffer:[0]})}else i.radixPoint!==``&&t.indexOf(i.radixPoint)===i.suffix.length&&(o&&o.buffer?o.buffer.splice(0,1+i.suffix.length):(t.splice(0,1+i.suffix.length),o={refreshFromBuffer:!0,buffer:a(t)}));if(i.enforceDigitsOnBlur){o||={};let e=(o&&o.buffer||t).slice().reverse();o.refreshFromBuffer=!0,o.buffer=u(e,i.digits,i,!0).reverse()}}return o},onKeyDown:function(e,t,n,r){let i=c(this),o;if(e.location!=3){let t,n=e.key;if((t=r.shortcuts&&r.shortcuts[n])&&t.length>1)return this.inputmask.__valueSet.call(this,parseFloat(this.inputmask.unmaskedvalue())*parseInt(t)),i.trigger(`setvalue`),!1}if(e.ctrlKey)switch(e.key){case a.keys.ArrowUp:return this.inputmask.__valueSet.call(this,parseFloat(this.inputmask.unmaskedvalue())+parseInt(r.step)),i.trigger(`setvalue`),!1;case a.keys.ArrowDown:return this.inputmask.__valueSet.call(this,parseFloat(this.inputmask.unmaskedvalue())-parseInt(r.step)),i.trigger(`setvalue`),!1}if(!e.shiftKey&&(e.key===a.keys.Delete||e.key===a.keys.Backspace||e.key===a.keys.BACKSPACE_SAFARI)&&n.begin!==t.length){if(t[e.key===a.keys.Delete?n.begin-1:n.end]===r.negationSymbol.front)return o=t.slice().reverse(),r.negationSymbol.front!==``&&o.shift(),r.negationSymbol.back!==``&&o.pop(),i.trigger(`setvalue`,[o.join(``),n.begin]),!1;if(r._radixDance===!0){let s=t.indexOf(r.radixPoint);if(!r.digitsOptional){if(s!==-1&&(n.begin<s||n.end<s||e.key===a.keys.Delete&&(n.begin===s||n.begin-1===s))){let l;return n.begin===n.end&&(e.key===a.keys.Backspace||e.key===a.keys.BACKSPACE_SAFARI?n.begin++:e.key===a.keys.Delete&&n.begin-1===s&&(l=c.extend({},n),n.begin--,n.end--)),o=t.slice().reverse(),o.splice(o.length-n.begin,n.begin-n.end||1),(e.key===a.keys.Backspace||e.key===a.keys.BACKSPACE_SAFARI)&&o.splice(o.length-n.end+1,0,`0`),o=u(o,r.digits,r).join(``),l&&(n=l),i.trigger(`setvalue`,[o,n.begin>=o.length?s+1:n.begin]),!1}}else if(s===0)return o=t.slice().reverse(),o.pop(),i.trigger(`setvalue`,[o.join(``),n.begin>=o.length?o.length:n.begin]),!1}}}},currency:{prefix:``,groupSeparator:`,`,alias:`numeric`,digits:2,digitsOptional:!1},decimal:{alias:`numeric`},integer:{alias:`numeric`,inputmode:`numeric`,digits:0},percentage:{alias:`numeric`,min:0,max:100,suffix:` %`,digits:0,allowMinus:!1},indianns:{alias:`numeric`,_mask:function(e){return`(`+e.groupSeparator+`99){*|1}(`+e.groupSeparator+`999){1|1}`},groupSeparator:`,`,radixPoint:`.`,placeholder:`0`,digits:2,digitsOptional:!1}})}),(function(e,t,n){var r=a(n(11)),i=a(n(7));function a(e){return e&&e.__esModule?e:{default:e}}let o=r.default.document;if(o&&o.head&&o.head.attachShadow&&r.default.customElements&&r.default.customElements.get(`input-mask`)===void 0){class e extends HTMLElement{constructor(){super();let e=this.getAttributeNames(),t=this.attachShadow({mode:`closed`});this.input=o.createElement(`input`),this.input.type=`text`,t.appendChild(this.input);for(let t in e)Object.prototype.hasOwnProperty.call(e,t)&&this.input.setAttribute(e[t],this.getAttribute(e[t]));let n=new i.default;n.dataAttribute=``,n.mask(this.input)}attributeChangedCallback(e,t,n){this.input.setAttribute(e,n)}get value(){return this.input.value}set value(e){this.input.value=e}}r.default.customElements.define(`input-mask`,e)}})],t={};function n(r){var i=t[r];if(i!==void 0)return i.exports;var a=t[r]={exports:{}};return e[r](a,a.exports,n),a.exports}var r={};return(function(){var e=r;Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0,n(1),n(2),n(3),n(4),n(5),n(6),n(27),n(29),n(30);var t=i(n(7));function i(e){return e&&e.__esModule?e:{default:e}}e.default=t.default})(),r})()})}))(),1),Is=Fs.default.default||Fs.default;function Ls(e,t){let n={minimumFractionDigits:2,maximumFractionDigits:2},r=[[e,{style:`currency`,currency:t}],[e,n],[void 0,n]];for(let[e,t]of r){let n;try{n=new Intl.NumberFormat(e,t)}catch{continue}let r=n.formatToParts(12345.6);return{currency:r.find(({type:e})=>e===`currency`)?.value??``,decimal:r.find(({type:e})=>e===`decimal`)?.value??`.`,group:r.find(({type:e})=>e===`group`)?.value??`,`,decimals:n.resolvedOptions().maximumFractionDigits??2}}return{currency:``,decimal:`.`,group:`,`,decimals:2}}var Rs=new WeakMap,zs=new WeakSet,Bs=new WeakMap,Vs=new WeakMap,Hs=class extends ie{static get styles(){return[...super.styles,k`
        .currency {
          white-space: nowrap;
        }

        .input-group__input {
          display: flex;
          align-items: center;
        }

        .clear {
          flex: none;
          margin-inline-end: var(--c-spacing-xs);
        }

        ::slotted(.money-placeholder) {
          color: var(--c-text-quiet);
        }
      `]}constructor(){super(),F(this,zs),this.currency=`USD`,this.locale=`en-US`,this.showCurrency=!0,this.clearable=!0,this.type=`text`,z(this,Rs,void 0),z(this,Bs,e=>{let t=e.target,{value:n,selectionStart:r,selectionEnd:i}=t;e.key!==`-`||t.readOnly||t.disabled||e.ctrlKey||e.metaKey||e.altKey||r!==0||!i||!n.startsWith(`-`)||(t.value=n.slice(i),t.setSelectionRange(0,0))}),z(this,Vs,()=>{this.value=``,R(zs,this,Us).call(this)?.inputmask?.setValue(``),R(zs,this,Us).call(this)?.focus()}),this.inputMode=`decimal`}connectedCallback(){super.connectedCallback(),this.hasUpdated&&R(zs,this,Ws).call(this)}willUpdate(e){super.willUpdate(e),(!this.hasUpdated||e.has(`locale`)||e.has(`currency`))&&L(Rs,this,Ls(this.locale.replaceAll(`_`,`-`),this.currency))}updated(e){super.updated(e),(e.has(`currency`)||e.has(`locale`)||e.has(`decimals`)||e.has(`decimalSeparator`)||e.has(`groupSeparator`)||e.has(`placeholder`))&&R(zs,this,Ws).call(this),R(zs,this,Us).call(this)?.classList.toggle(`money-placeholder`,!R(zs,this,Gs).call(this))}disconnectedCallback(){R(zs,this,Us).call(this)?.inputmask?.remove(),super.disconnectedCallback()}_inputGroupPrefixTemplate(){return this.showCurrency?O`<div class="input-group__prefix">
      <span class="currency"
        >${`(${this.currency}) ${I(Rs,this).currency}`}</span
      >
    </div>`:A}_inputGroupInputTemplate(){return O`<div class="input-group__input">
      <slot name="input"></slot>
      <craft-button
        class="clear"
        type="button"
        variant="plain"
        size="small"
        icon
        aria-label=${P(`Clear`)}
        ?hidden=${!this.clearable||this.disabled||!R(zs,this,Gs).call(this)}
        @mousedown=${e=>e.preventDefault()}
        @click=${I(Vs,this)}
      >
        <craft-icon name="xmark"></craft-icon>
      </craft-button>
    </div>`}};function Us(){return this._control}function Ws(){let e=R(zs,this,Us).call(this);if(!e)return;let t=this.value,n=I(Rs,this);e.inputmask?.remove(),e.addEventListener(`keydown`,I(Bs,this),!0),e.value=t,new Is({alias:`currency`,autoGroup:!1,clearMaskOnLostFocus:!0,digits:this.decimals??n.decimals,digitsOptional:!1,groupSeparator:this.groupSeparator??n.group,placeholder:this.placeholder||`0`,prefix:``,radixPoint:this.decimalSeparator??n.decimal}).mask(e)}function Gs(){return this.value!==``}D([j()],Hs.prototype,`currency`,void 0),D([j()],Hs.prototype,`locale`,void 0),D([j({type:Number})],Hs.prototype,`decimals`,void 0),D([j({attribute:`decimal-separator`})],Hs.prototype,`decimalSeparator`,void 0),D([j({attribute:`group-separator`})],Hs.prototype,`groupSeparator`,void 0),D([j({converter:ss,attribute:`show-currency`})],Hs.prototype,`showCurrency`,void 0),D([j({converter:ss})],Hs.prototype,`clearable`,void 0),customElements.get(`craft-input-money`)||customElements.define(`craft-input-money`,Hs);var Ks=new WeakSet,qs=class extends ie{static get styles(){return[...super.styles,k`
        .input-group__container {
          position: relative;
        }

        .input-group__suffix {
          position: absolute;
          inset-inline-end: var(--c-input-spacing-inline);
          inset-block-start: 50%;
          transform: translateY(calc(-50%));
          border: none;
        }

        /* This positioned suffix has nothing to stretch against, so it needs its own minimum. */
        :host(:not([inline-suffix])) ::slotted(craft-button[slot='suffix']) {
          min-height: var(--c-size-touch-target-sm);
        }

        ::slotted(.form-control) {
          ${_e}
          --_input-end-end-radius: var(
            --c-input-radius,
            var(--c-radius-sm)
          ) !important;
          --_input-start-end-radius: var(
            --c-input-radius,
            var(--c-radius-sm)
          ) !important;
        }
      `]}constructor(){super(),F(this,Ks),this.passwordRules=``,this._visible=!1,this.type=`password`,this.reveal=()=>{this._visible=!this._visible,this.type=this._visible?`text`:`password`},this.renderSuffix=()=>O`<craft-button
      slot="suffix"
      type="button"
      icon
      size="small"
      variant="plain"
      @click="${this.reveal}"
    >
      <span class="icon"
        >${this._visible?O`<craft-icon
                name="eye-slash"
                label="${P(`Hide`)}"
              ></craft-icon>`:O`<craft-icon name="eye" label="${P(`Show`)}"></craft-icon>`}
      </span>
    </craft-button>`,this.type=`password`}connectedCallback(){super.connectedCallback(),R(Ks,this,Js).call(this)}updated(e){super.updated(e),e.has(`passwordRules`)&&R(Ks,this,Js).call(this)}get slots(){return{...super.slots,suffix:()=>this.renderSuffix()}}};function Js(){this.passwordRules?this._control?.setAttribute(`passwordrules`,this.passwordRules):this._control?.removeAttribute(`passwordrules`)}D([j({attribute:`passwordrules`})],qs.prototype,`passwordRules`,void 0),D([N()],qs.prototype,`_visible`,void 0),customElements.get(`craft-input-password`)||customElements.define(`craft-input-password`,qs);function Ys(e,t){let n=t.left>e.x?t.left:t.right<e.x?t.right:void 0;if(!(n===void 0||t.height<=0))return[e,{x:n,y:t.top},{x:n,y:t.bottom}]}function Xs(e,t,n){return(e.x-n.x)*(t.y-n.y)-(t.x-n.x)*(e.y-n.y)}function Zs([e,t,n],r){let i=Xs(r,e,t),a=Xs(r,t,n),o=Xs(r,n,e);return!((i<0||a<0||o<0)&&(i>0||a>0||o>0))}var Qs=new WeakMap,$s=new WeakMap,ec=new WeakMap,tc=new WeakMap,nc=new WeakMap,rc=new WeakMap,ic=new WeakSet,ac=new WeakMap,oc=class{constructor(e){F(this,ic),z(this,Qs,new Map),z(this,$s,!1),z(this,ec,void 0),z(this,tc,void 0),z(this,nc,void 0),z(this,rc,void 0),z(this,ac,e=>{L(tc,this,{x:e.clientX,y:e.clientY}),I(nc,this)&&R(ic,this,fc).call(this)}),this.options=e}get warm(){return I($s,this)}requestOpen(e,{immediate:t=!1}={}){let n=R(ic,this,sc).call(this,e);R(ic,this,pc).call(this),clearTimeout(n.closeTimer),n.closeTimer=void 0,n.exit=void 0,I(nc,this)?.element.contains(e.element)&&L(nc,this,void 0),!t&&R(ic,this,uc).call(this,e)?L(nc,this,e):(R(ic,this,cc).call(this,e),n.open||!t&&n.openTimer!==void 0||(t||I($s,this)?(clearTimeout(n.openTimer),n.openTimer=void 0,R(ic,this,mc).call(this,e,n)):n.openTimer=setTimeout(()=>{n.openTimer=void 0,R(ic,this,mc).call(this,e,n)},this.options.warmUpDelay)))}requestClose(e){let t=R(ic,this,sc).call(this,e);clearTimeout(t.openTimer),t.openTimer=void 0,I(nc,this)===e&&L(nc,this,void 0),t.open&&t.closeTimer===void 0&&(t.exit=I(tc,this)&&{...I(tc,this),at:Date.now()},R(ic,this,dc).call(this,e,t))}notifyClosed(e){let t=R(ic,this,sc).call(this,e);clearTimeout(t.openTimer),clearTimeout(t.closeTimer),t.openTimer=void 0,t.closeTimer=void 0,t.open&&(t.open=!1,R(ic,this,gc).call(this))}remove(e){let t=I(Qs,this).get(e);t&&(clearTimeout(t.openTimer),clearTimeout(t.closeTimer),I(Qs,this).delete(e),I(nc,this)===e&&L(nc,this,void 0),R(ic,this,gc).call(this))}reset(){for(let[e,t]of I(Qs,this))clearTimeout(t.openTimer),clearTimeout(t.closeTimer),t.open&&e.setOpen(!1);I(Qs,this).clear(),clearTimeout(I(ec,this)),L(ec,this,void 0),L($s,this,!1),L(nc,this,void 0),L(tc,this,void 0),I(rc,this)?.abort(),L(rc,this,void 0)}};function sc(e){let t=I(Qs,this).get(e);return t||(t={open:!1},I(Qs,this).set(e,t)),t}function cc(e){for(let[t,n]of I(Qs,this))t!==e&&n.open&&!t.element.contains(e.element)&&(clearTimeout(n.closeTimer),n.closeTimer=void 0,R(ic,this,hc).call(this,t,n))}function lc(e,t){let{exit:n}=t,r=I(tc,this);if(!n||!r||Date.now()-n.at>=this.options.graceDelay)return!1;let i=e.overlayRect?.(),a=i&&Ys(n,i);return!!a&&Zs(a,r)}function uc(e){for(let[t,n]of I(Qs,this))if(t!==e&&n.open&&!t.element.contains(e.element)&&R(ic,this,lc).call(this,t,n))return!0;return!1}function dc(e,t){t.closeTimer=setTimeout(()=>{t.closeTimer=void 0,R(ic,this,lc).call(this,e,t)?R(ic,this,dc).call(this,e,t):(R(ic,this,hc).call(this,e,t),R(ic,this,fc).call(this))},this.options.closeDelay)}function fc(){let e=I(nc,this);L(nc,this,void 0),e&&this.requestOpen(e)}function pc(){I(rc,this)||(L(rc,this,new AbortController),document.addEventListener(`pointermove`,I(ac,this),{capture:!0,passive:!0,signal:I(rc,this).signal}))}function mc(e,t){t.open=!0,clearTimeout(I(ec,this)),L(ec,this,void 0),L($s,this,!0),e.setOpen(!0)}function hc(e,t){t.open=!1,t.exit=void 0,e.setOpen(!1),R(ic,this,gc).call(this)}function gc(){if(I($s,this)&&I(ec,this)===void 0){for(let e of I(Qs,this).values())if(e.open||e.openTimer!==void 0)return;L(ec,this,setTimeout(()=>{L(ec,this,void 0),L($s,this,!1)},this.options.coolDownDelay))}}var _c=new oc({warmUpDelay:250,closeDelay:150,coolDownDelay:500,graceDelay:300}),vc=new oc({warmUpDelay:500,closeDelay:300,coolDownDelay:500,graceDelay:300}),yc=k`
  :host {
    display: inline-flex;
    align-items: center;
    gap: var(--c-spacing-xs);
    min-width: 0;
    max-width: var(--c-link-max-width, 100%);
    vertical-align: bottom;
  }

  .text {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  craft-button[slot='invoker'] {
    flex: none;
    color: var(--c-text-link, LinkText);
  }

  craft-button[slot='invoker'][aria-expanded='true'] {
    background-color: color-mix(
      in oklab,
      var(--c-color-mix-hover),
      transparent
    );
  }

  .details {
    display: grid;
    white-space: normal;
    gap: var(--c-spacing-sm);
    padding: var(--c-spacing-md);
    font-size: var(--c-text-base);
    font-weight: 400;
  }

  .details__header {
    display: flex;
    align-items: center;
    gap: var(--c-spacing-sm);
  }

  .details__heading {
    flex: 1;
    font-weight: 600;
  }

  .details__actions {
    display: flex;
    align-items: center;
    gap: var(--c-spacing-sm);
  }

  .details__address {
    color: var(--c-text-link, LinkText);
    text-decoration: var(--c-link-decoration);
    overflow-wrap: anywhere;
  }

  .details__address:hover {
    text-decoration: var(--c-link-decoration-hover);
  }

  .details__status {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
`,bc=new WeakMap,xc=new WeakMap,Sc=new WeakMap,Cc=new WeakSet,wc=new WeakMap,Tc=new WeakMap,Ec=new WeakMap,Dc=new WeakMap,Oc=new WeakMap,kc=new WeakMap,Ac=new WeakMap,jc=class extends M{constructor(){super(),F(this,Cc),this.label=P(`Link details`),this.anchor=null,this.copyState=he.Idle,this.detailsOpen=!1,z(this,bc,!1),z(this,xc,{element:this,setOpen:e=>{e?R(Cc,this,Rc).call(this):this.detailsPopover?.hide()}}),z(this,Sc,new MutationObserver(()=>R(Cc,this,Mc).call(this))),z(this,wc,e=>{this.copyState=e.detail.state,e.detail.state===he.Success?this.dispatchEvent(new CustomEvent(`craft-copy`,{bubbles:!0,composed:!0,detail:{value:Ic.call(R(Cc,this))}})):e.detail.state===he.Error&&this.dispatchEvent(new CustomEvent(`craft-error`,{bubbles:!0,composed:!0}))}),z(this,Tc,e=>{e.target===e.currentTarget&&(this.detailsOpen=e.type===`craft-show`,this.detailsOpen||R(Cc,this,zc).call(this))}),z(this,Ec,e=>{e.pointerType!==`touch`&&(I(bc,this)||!this.detailsOpen&&this.anchor)&&vc.requestOpen(I(xc,this))}),z(this,Dc,e=>{e.pointerType!==`touch`&&vc.requestClose(I(xc,this))}),z(this,Oc,()=>{I(bc,this)||vc.requestClose(I(xc,this))}),z(this,kc,e=>{if(!I(bc,this))return;let t=this.detailsPopover?.querySelector(`[slot="invoker"]`),n=!!t&&e.composedPath().includes(t);e.type===`focusin`&&n||(R(Cc,this,zc).call(this),e.type===`click`&&n&&e.stopPropagation())}),z(this,Ac,e=>{e.key===`Escape`&&I(bc,this)&&(e.preventDefault(),e.stopPropagation(),this.detailsPopover?.hide())}),this.addEventListener(`pointerenter`,I(Ec,this)),this.addEventListener(`pointerleave`,I(Dc,this)),this.addEventListener(`pointerdown`,I(Oc,this))}connectedCallback(){super.connectedCallback(),I(Sc,this).observe(this,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:[`href`,`target`,`rel`]}),R(Cc,this,Mc).call(this)}disconnectedCallback(){I(Sc,this).disconnect(),R(Cc,this,zc).call(this),vc.remove(I(xc,this)),super.disconnectedCallback()}render(){let e=Fc.call(R(Cc,this)),t=Lc.call(R(Cc,this)),n=P(`Open in a new tab`);return O`
      ${this.anchor?O`<craft-popover
              placement="bottom-start"
              @craft-show=${I(Tc,this)}
              @craft-hide=${I(Tc,this)}
              @click=${{handleEvent:I(kc,this),capture:!0}}
              @focusin=${I(kc,this)}
            >
              <craft-button
                slot="invoker"
                type="button"
                variant="plain"
                size="xsmall"
                icon
                part="details-button"
              >
                <craft-icon
                  name=${e.icon}
                  label=${[this.label,Nc.call(R(Cc,this))].filter(Boolean).join(` `)}
                ></craft-icon>
              </craft-button>
              <div slot="content" class="details">
                <div class="details__header">
                  <span class="details__heading">${e.heading}</span>
                  <span class="details__actions">
                    <craft-button
                      id="open-button"
                      class="details__open"
                      href=${this.anchor.href}
                      target="_blank"
                      rel=${this.anchor.rel||A}
                      variant="plain"
                      size="small"
                      icon
                    >
                      <craft-icon
                        name="arrow-up-right-from-square"
                        label=${n}
                      ></craft-icon>
                    </craft-button>
                    <craft-button
                      id="copy-button"
                      class="details__copy"
                      type="button"
                      variant="plain"
                      size="small"
                      icon
                      .action=${{type:`clipboard`,value:Ic.call(R(Cc,this))}}
                      @craft-state-change=${I(wc,this)}
                    >
                      <craft-icon
                        name=${t.icon}
                        label=${t.label}
                      ></craft-icon>
                    </craft-button>
                    <craft-tooltip for="open-button" invoker-relation="label"
                      >${n}</craft-tooltip
                    >
                    <craft-tooltip for="copy-button" invoker-relation="label"
                      >${t.label}</craft-tooltip
                    >
                  </span>
                </div>
                <a
                  class="details__address"
                  href=${this.anchor.href}
                  target=${this.anchor.target||A}
                  rel=${this.anchor.rel||A}
                  >${Ic.call(R(Cc,this))}</a
                >
                <span class="details__status" role="status"
                  >${this.copyState===he.Idle?``:t.label}</span
                >
              </div>
            </craft-popover>`:A}
      <span class="text" part="text"
        ><slot @slotchange=${()=>R(Cc,this,Mc).call(this)}></slot
      ></span>
    `}};function Mc(){this.anchor=this.querySelector(`a[href]`),this.requestUpdate()}function Nc(){return Array.from(this.anchor?.childNodes??[]).filter(e=>!(e instanceof Element&&e.hasAttribute(`data-new-tab-cue`))).map(e=>e.textContent).join(``).replace(/\s+/g,` `).trim()}function Pc(){return this.anchor?.protocol??``}function Fc(){switch(Pc.call(R(Cc,this))){case`mailto:`:return{icon:`envelope`,heading:P(`Email`)};case`tel:`:return{icon:`phone`,heading:P(`Phone`)};default:return{icon:`link`,heading:P(`Link`)}}}function Ic(){let e=this.anchor?.href??``;return Pc.call(R(Cc,this))===`mailto:`||Pc.call(R(Cc,this))===`tel:`?decodeURIComponent(e.slice(Pc.call(R(Cc,this)).length).split(`?`)[0]??``):e}function Lc(){switch(this.copyState){case he.Success:return{icon:`check`,label:P(`Copied`)};case he.Error:return{icon:`xmark`,label:P(`Copy failed`)};default:return{icon:`custom-icons/clone-dashed`,label:P(`Copy`)}}}function Rc(){L(bc,this,!0),document.addEventListener(`keydown`,I(Ac,this),!0),this.detailsPopover?.show()}function zc(){L(bc,this,!1),vc.notifyClosed(I(xc,this)),document.removeEventListener(`keydown`,I(Ac,this),!0)}jc.styles=[ee,yc],D([j()],jc.prototype,`label`,void 0),D([N()],jc.prototype,`anchor`,void 0),D([N()],jc.prototype,`copyState`,void 0),D([N()],jc.prototype,`detailsOpen`,void 0),D([Ee(`craft-popover`)],jc.prototype,`detailsPopover`,void 0),customElements.get(`craft-link`)||customElements.define(`craft-link`,jc);var Bc=k`
  :host {
    --_thumbnail-size: var(--c-media-item-thumbnail-size, calc(40rem / 16));
    display: block;
    min-width: 0;
  }

  :host([hidden]) {
    display: none;
  }

  .media-item {
    display: flex;
    align-items: flex-start;
    gap: var(--c-spacing-md);
  }

  :host([truncate]) .media-item {
    align-items: center;
  }

  .media-item__thumbnail {
    --c-thumbnail-size: var(--_thumbnail-size);
    --c-thumb-icon-size: var(--_thumbnail-size);
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    inline-size: var(--_thumbnail-size);
    block-size: var(--_thumbnail-size);
    overflow: hidden;
    border-radius: var(--c-radius-sm);
  }

  ::slotted([slot='thumbnail']) {
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
  }

  .media-item__thumbnail--icon {
    container-type: size;
    color: var(--c-color-neutral-fill-loud);
    background-color: var(--c-color-neutral-fill-quiet);

    craft-icon {
      --c-icon-size: 55cqmin;
      opacity: 0.3;
    }
  }

  .media-item__content {
    flex: 1;
    min-width: 0;
  }

  .media-item__body {
    margin-block-start: var(--c-spacing-xs);
    font-size: var(--c-text-sm);
    color: var(--c-text-quiet);
  }

  .media-item__heading:only-child,
  .media-item__body:only-child {
    margin-block-start: 0;
  }

  :host([truncate]) :is(.media-item__heading, .media-item__body),
  :host([truncate]) ::slotted([slot='heading']),
  :host([truncate]) .media-item__body ::slotted(*) {
    display: block;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .media-item__suffix {
    display: flex;
    flex: none;
    align-items: center;
  }
`,Vc=class extends M{constructor(...e){super(...e),this.truncate=!1,this._lightDom=new x(this,{characterData:!0})}_hasBody(){return h(this,``)||[...this.childNodes].some(e=>e.nodeType===Node.TEXT_NODE&&!!e.textContent?.trim())}_renderThumbnail(){return h(this,`thumbnail`)?O`<div class="media-item__thumbnail" part="thumbnail">
        <slot name="thumbnail"></slot>
      </div>`:this.icon?O`<div
        class="media-item__thumbnail media-item__thumbnail--icon"
        part="thumbnail"
      >
        <craft-icon name="${this.icon}"></craft-icon>
      </div>`:A}render(){return O`
      <div class="media-item" part="base">
        ${this._renderThumbnail()}
        <div class="media-item__content" part="content">
          ${h(this,`heading`)?O`<div class="media-item__heading" part="heading">
                  <slot name="heading"></slot>
                </div>`:A}
          ${this._hasBody()?O`<div class="media-item__body" part="body">
                  <slot></slot>
                </div>`:A}
        </div>
        ${h(this,`suffix`)?O`<div class="media-item__suffix" part="suffix">
                <slot name="suffix"></slot>
              </div>`:A}
      </div>
    `}};Vc.styles=[Bc],D([j()],Vc.prototype,`icon`,void 0),D([j({type:Boolean,reflect:!0})],Vc.prototype,`truncate`,void 0),customElements.get(`craft-media-item`)||customElements.define(`craft-media-item`,Vc);var Hc=class extends M{constructor(...e){super(...e),this.error=``,this.pluginName=``}render(){return O`
      <p class="error" role="alert">${this.error}</p>
      ${this.pluginName?O`<div class="install-plugin">
              <div class="icon" aria-hidden="true">
                <slot name="icon"></slot>
              </div>
              <div class="plugin">
                <h3>${this.pluginName}</h3>
                <slot name="action"></slot>
              </div>
            </div>`:A}
    `}};Hc.styles=k`
    :host {
      display: block;
      margin-block: 14px;
      margin-inline: 0;
      padding-block: 7px;
      padding-inline: 10px;
      max-width: 400px;
      border: var(--pane-border);
      border-radius: var(--pane-border-radius);
      background: var(--gray-050, var(--c-color-neutral-fill-quiet));
      box-shadow: var(--pane-shadow, var(--c-shadow-sm));
      overflow-wrap: break-word;
      box-sizing: border-box;
    }

    .error {
      margin: 0;
      color: var(--error-color, var(--c-color-danger-on-quiet));
    }

    .install-plugin {
      display: grid;
      grid-template-columns: 32px minmax(0, 1fr);
      gap: 8px;
      margin-block: 7px -7px;
      border-block-start: 1px solid
        var(--border-hairline, var(--c-color-border-quiet));
      padding-block: 10px;
    }

    .icon {
      width: 32px;
      height: 32px;
    }

    ::slotted([slot='icon']) {
      width: 100%;
      height: 100%;
    }

    .plugin {
      display: flex;
      align-items: center;
    }

    h3 {
      flex: 1;
      margin-block: 8px;
      margin-inline: 0;
    }

    ::slotted([slot='action']) {
      margin: 0;
    }
  `,D([j()],Hc.prototype,`error`,void 0),D([j({attribute:`plugin-name`})],Hc.prototype,`pluginName`,void 0),customElements.get(`craft-missing-component`)||customElements.define(`craft-missing-component`,Hc);var Uc=k`
  mask-image: radial-gradient(
    circle at var(--c-badge-indicator-cutout-x)
      var(--c-badge-indicator-cutout-y),
    transparent 6px,
    #000 6.5px
  );
`,Wc=k`
  :host {
    display: inline-flex;
  }

  .badge-indicator {
    --_badge-color: var(--c-color-accent-fill-loud);
    --_text-color: var(--c-color-accent-on-loud);
    --badge-size: calc(8rem / 16);
    display: inline-flex;
    min-width: var(--badge-size);
    min-height: var(--badge-size);
    justify-content: center;
    align-items: center;
    background-color: var(--_badge-color);
    color: var(--_text-color);
    border-radius: var(--c-radius-full);
    /* No ring unless asked for, as where a marker overlaps something else. */
    border: var(--badge-border-width, 0) solid
      var(--badge-border-color, var(--c-surface-default));
  }

  .badge-indicator--secondary {
    --_badge-color: var(--c-color-warning-fill-loud);
  }

  .badge-indicator--inverse {
    --_badge-color: var(--c-color-neutral-fill-normal);
    --_text-color: var(--c-color-neutral-on-normal);
  }

  .badge-indicator--with-number {
    --badge-size: var(--c-size-icon-md);
    padding-block: calc(2rem / 16);
    /* Room either side of a longer count, so its digits don't touch the edge. */
    padding-inline: calc(4rem / 16);
  }

  .number {
    /* A block, so the trim applies; centers the digits on their cap height
       rather than on a line box that includes descender space. */
    display: block;
    font-size: var(--c-text-xs);
    font-weight: var(--font-weight-semibold);
    line-height: 1;
    font-variant-numeric: tabular-nums;
    ${fe}
  }
`,Gc=new WeakMap,Kc=class extends M{constructor(...e){super(...e),this.altText=null,this.badgeCount=null,this.badgeCountSuffix=null,this.max=99,this.variant=`primary`,z(this,Gc,`badge-label-${Math.floor(Math.random()*1e9).toString()}`)}connectedCallback(){super.connectedCallback(),this.id||=`badge-${Math.floor(Math.random()*1e9).toString()}`}showCount(){return this.badgeCount!==null&&this.badgeCount>0}truncatedNumber(){let e=this.badgeCount??0,t=e=>new Intl.NumberFormat(document.documentElement.lang||void 0).format(e);return e>this.max?`${t(this.max)}+`:t(e)}getBadgeRole(){return this.altText?`img`:A}renderBadgeContents(){return O`
      ${this.showCount()?O`
              <span class="number">${this.truncatedNumber()}</span>
              <sl-visually-hidden>${this.badgeCountSuffix}</sl-visually-hidden>
            `:A}
      ${this.altText?O`
              <sl-visually-hidden id=${I(Gc,this)}
                >${this.altText}</sl-visually-hidden
              >
            `:A}
    `}render(){return O`
      <div
        part="badge"
        class="${i({"badge-indicator":!0,"badge-indicator--with-number":this.showCount(),"badge-indicator--secondary":this.variant===`secondary`,"badge-indicator--inverse":this.variant===`inverse`})}"
        role="${this.getBadgeRole()}"
        aria-labelledby="${this.altText?I(Gc,this):A}"
      >
        ${this.renderBadgeContents()}
      </div>
    `}};Kc.styles=[Wc],D([j({attribute:`alt-text`})],Kc.prototype,`altText`,void 0),D([j({attribute:`badge-count`})],Kc.prototype,`badgeCount`,void 0),D([j({attribute:`badge-count-suffix`})],Kc.prototype,`badgeCountSuffix`,void 0),D([j({type:Number})],Kc.prototype,`max`,void 0),D([j()],Kc.prototype,`variant`,void 0),customElements.get(`craft-badge-indicator`)||customElements.define(`craft-badge-indicator`,Kc);var qc={List:`list`,Tabs:`tabs`};Object.values(qc);var Jc=Symbol.for(``),Yc=e=>{if(e?.r===Jc)return e?._$litStatic$},Xc=e=>({_$litStatic$:e,r:Jc}),Zc=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but\n            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:Jc}),Qc=new Map,$c=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=Yc(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=Qc.get(e))===void 0&&(o.raw=o,Qc.set(e,t=o)),n=s}return e(t,...n)})(O),el=k`
  :host {
    --_padding-inline: var(--c-spacing-md);
    --_prefix-size: calc(24rem / 16);
    --_padding-block: calc(
      (var(--_rail-size) - var(--_prefix-size) - var(--_rail-border) * 2) / 2
    );
    --_prefix-gap: var(--c-spacing-sm);
    --_subnav-rule: 2px;
    /* Rows keep a transparent border to reserve room for the focus state. */
    --_rail-border: 1px;
    --_rail-size: var(--c-nav-item-size, var(--c-size-touch-target));
    /* Keeps the icon where a collapsed row centers it. */
    --_prefixed-padding-inline: calc(
      (var(--_rail-size) - var(--_prefix-size)) / 2 - var(--_rail-border)
    );

    border-radius: var(--c-radius-md);
  }

  .nav-item {
    display: grid;
    gap: var(--c-spacing-md);
    /* An item with no icon needs no prefix track. */
    grid-template-columns: 1fr auto;
    align-items: center;
    text-decoration: none;
    color: var(--c-nav-item-color, inherit);
    padding-inline: var(--_padding-inline);
    padding-block: var(--_padding-block);
    border: 1px solid transparent;
    border-radius: var(--c-radius-md);
    position: relative;
    box-sizing: border-box;
    min-block-size: var(--_rail-size);

    /* Expanded, the label is focusable, so the ring goes on the row. Collapsed,
       the row itself is focusable and needs craft-button's ring, not the
       browser's. */
    &:focus-visible,
    &:has(.nav-item__action-item:focus-visible) {
      outline: var(--c-focus-outline-width) solid var(--c-color-focus-outline);
      outline-offset: var(--c-focus-outline-offset);
    }
  }

  .nav-item__action-item {
    text-decoration: none;
    color: inherit;
    ${fe}

    &::after {
      content: '';
      position: absolute;
      inset: 0;
    }

    &:focus-visible {
      outline: none;
    }
  }

  /* Zero specificity, so the rules that shape the row still win. */
  :where(button.nav-item, button.nav-item__action-item) {
    appearance: none;
    background: none;
    border: 0;
    color: inherit;
    font: inherit;
    padding: 0;
    text-align: start;
    cursor: pointer;
  }

  craft-badge-indicator {
    position: absolute;
    inset-inline-end: 2px;
    inset-block-end: 2px;
  }

  .nav-item__prefix--indicated {
    --c-badge-indicator-cutout-x: calc(50% + 6px);
    --c-badge-indicator-cutout-y: calc(50% + 6px);
  }

  .nav-item__prefix--indicated:dir(rtl) {
    --c-badge-indicator-cutout-x: calc(50% - 6px);
  }

  .nav-item__prefix--indicated .nav-icon,
  .nav-item__prefix--indicated .nav-item__initial,
  .nav-item__prefix--indicated ::slotted([slot='icon']) {
    ${Uc}
  }

  /* Above the label's full-row click target, so clicks on a control don't
     follow the link. */
  .nav-item__prefix craft-button,
  .nav-item__suffix craft-button,
  ::slotted([slot='actions']) {
    position: relative;
    z-index: 1;
    font-size: 1em;
  }

  .nav-item--prefixed {
    padding-inline: var(--_prefixed-padding-inline);
    grid-template-columns: var(--_prefix-size) 1fr auto;

    /* The icon sits closer to the label than the row's gap allows. */
    > .nav-item__action-item {
      margin-inline-start: calc(var(--_prefix-gap) - var(--c-spacing-md));
    }
  }

  .nav-item--flush {
    margin-inline-start: calc(var(--_padding-inline) * -1);
  }

  /*
   * Shared with the flyout label so the two headings stay in sync. Set on the
   * row, not the host, so the nested subnav doesn't inherit it.
   */
  :host([group]) .nav-item,
  .flyout__label {
    font-size: var(--c-text-sm);
    font-weight: 600;
  }

  /*
   * Breaks add whole spacing steps above: md for a top-level heading, sm for
   * a nested one (its type already sets it off), and md after an open subnav
   * (see craft-nav-list).
   */
  :host([group]) {
    border-radius: 0;
    margin-block-start: var(--c-spacing-md);
  }

  :host([group][nested]) {
    margin-block-start: var(--c-spacing-sm);
  }

  :host([group]:first-child) {
    margin-block-start: 0;
  }

  :host([after-open-subnav]:not([group], [icon-only])) {
    margin-block-start: var(--c-spacing-md);
  }

  :host([group]) .nav-item {
    border-radius: 0;
    padding-block: var(--_padding-block) var(--c-spacing-xs);
    min-block-size: 0;
  }

  /* Before the selected states, so they keep their own color. */
  .nav-item:not(.nav-item--static):hover,
  .nav-item--flyout-open {
    color: inherit;
  }

  :host([active]) .nav-item {
    background-color: var(--c-color-accent-fill-quiet);
    border: 1px solid var(--c-color-accent-border-normal);
  }

  /* Selected parent: on the trail to the current page. Stub values. */
  :host([active]:not([current])) .nav-item {
    background-color: transparent;
    border-color: transparent;

    /* In line with the row's hover background. */
    &:before {
      content: '';
      position: absolute;
      inset-inline-start: calc(var(--_rail-border) * -1);
      inset-block-start: 12%;
      width: calc(3rem / 16);
      height: 76%;
      border-radius: calc(2rem / 16);
      background-color: var(--c-color-accent-fill-loud);
    }
  }

  /* Selected child: the current page. Stub values. */
  :host([current]) .nav-item {
    background-color: var(--c-color-accent-fill-quiet);
    border-color: var(--c-color-accent-border-normal);
    color: var(--c-color-accent-on-quiet);
  }

  :host([current]) ::slotted(craft-badge-indicator) {
    --c-color-neutral-fill-normal: var(--c-color-accent-fill-normal);
    --c-color-neutral-on-normal: var(--c-color-accent-on-normal);
  }

  /* The current row shows its selected fill instead. An open flyout keeps its
     row looking hovered while the pointer is in the flyout. */
  :host(:not([current], [appearance='tabs']))
    .nav-item:not(.nav-item--static):hover:not(:has(craft-button:hover)),
  :host(:not([current], [appearance='tabs'])) .nav-item--flyout-open {
    background-color: color-mix(
      in oklab,
      var(--c-color-mix-hover),
      transparent
    );
  }

  /* Pressed, like a tinted button. A press on a control belongs to it. */
  :host(:not([current], [appearance='tabs']))
    .nav-item:not(.nav-item--static):active:not(:has(craft-button:active)) {
    background-color: color-mix(in srgb, currentColor 12%, transparent);
  }

  /* No href: a plain label, not interactive. */
  .nav-item--static {
    cursor: default;
  }

  .nav-item__prefix {
    position: relative;
    display: grid;
    justify-content: center;
    align-items: center;
    aspect-ratio: 1;
    width: 100%;
    color: var(--c-nav-item-icon-color, inherit);
  }

  :host([active]) .nav-item__prefix,
  .nav-item:not(.nav-item--static):hover .nav-item__prefix,
  .nav-item--flyout-open .nav-item__prefix {
    color: inherit;
  }

  .nav-item__suffix {
    justify-self: end;
    display: flex;
    align-items: center;
    gap: var(--c-spacing-xs);
  }

  .active-indicator {
    display: inline-block;
    aspect-ratio: 1;
    width: calc(4rem / 16);
    border-radius: var(--c-radius-full);
    background-color: currentColor;

    :host([active]) & {
      width: calc(6rem / 16);
    }
  }

  /* Lines a child's label up with its parent's. */
  :host(:not([group])) .subnav {
    --_subnav-indent: calc(
      var(--_prefixed-padding-inline) + var(--_prefix-size) +
        var(--_prefix-gap) - var(--_subnav-rule) - var(--c-spacing-sm) -
        var(--_padding-inline)
    );
    position: relative;
    margin-block-start: var(--c-nav-list-gap, var(--c-spacing-xs));
    margin-inline-start: var(--_subnav-indent);
    padding-inline: var(--c-spacing-sm);
    border-inline-start: var(--_subnav-rule) solid transparent;
  }

  /* A hairline centered on the selected parent's indicator. */
  :host(:not([group]):not([icon-only])) .subnav::before {
    content: '';
    position: absolute;
    inset-block: 0;
    inset-inline-start: calc(
      var(--_rail-border) - var(--_subnav-indent) - var(--_subnav-rule)
    );
    width: 1px;
    background-color: var(--c-color-neutral-border-quiet);
  }

  /* A rail has nowhere to indent a subnav, so it moves into a popover, led by
     the label in place of a tooltip. */
  .flyout {
    display: grid;
    gap: var(--c-spacing-xs);
    padding: var(--c-spacing-md);
  }

  /*
   * Scrolls like .cp-inner-scroller. The list scrolls rather than the pane so
   * the fade doesn't mask the pane's border and shadow. The fade's lengths are
   * registered in variables.css.
   */
  @supports (animation-timeline: scroll()) {
    @keyframes nav-item-flyout-fade-start {
      from {
        --c-scroll-fade-start: 0px;
      }
      to {
        --c-scroll-fade-start: var(--c-spacing-xl);
      }
    }

    @keyframes nav-item-flyout-fade-end {
      from {
        --c-scroll-fade-end: var(--c-spacing-xl);
      }
      to {
        --c-scroll-fade-end: 0px;
      }
    }

    @media (forced-colors: none) and (prefers-contrast: no-preference) {
      craft-popover::part(popup) {
        overflow: hidden;
      }

      .flyout {
        box-sizing: border-box;
        max-block-size: calc(
          var(
              --popover-max-block-size,
              var(--_popover-available-block-size, 40vh)
            ) -
            2px
        );
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: thin;
        scrollbar-color: transparent transparent;
        scroll-padding-block: var(--c-spacing-xl);
        mask-image: linear-gradient(
          to bottom,
          transparent 0,
          #000 var(--c-scroll-fade-start),
          #000 calc(100% - var(--c-scroll-fade-end)),
          transparent 100%
        );
        animation-name: nav-item-flyout-fade-start, nav-item-flyout-fade-end;
        animation-timing-function: linear;
        animation-fill-mode: both;
        animation-timeline: scroll(self block);
        animation-range:
          0 var(--c-spacing-xl),
          calc(100% - var(--c-spacing-xl)) 100%;
      }

      /* Matches the CP's scrollbar thumb (see resources/css/cp.css). */
      .flyout:is(:hover, :focus-within) {
        scrollbar-color: var(--color-slate-500) transparent;
      }
    }
  }

  /* Chevrons follow the row's color, which a plain craft-button would
     override. */
  .nav-item__suffix :is(.subnav-toggle, .flyout-toggle) {
    color: inherit;
  }

  /* Matches the toggle chevron it stands in for. */
  .flyout-indicator {
    font-size: var(--c-size-icon-sm, calc(12rem / 16));
  }

  .flyout-indicator:dir(rtl) {
    scale: -1 1;
  }

  .flyout__label {
    padding-inline: var(--c-spacing-sm);
  }

  /* The row's icon size, though the toggle is a small button. */
  .subnav-toggle craft-icon {
    font-size: var(--c-size-icon-sm, calc(12rem / 16));
  }

  /*
   * Collapsed to a rail: the row is only its icon, so the subnav loses its
   * indent, the disclosure sits over the icon, and headings become rules.
   */
  .nav-item--icon {
    box-sizing: border-box;
    width: var(--_rail-size);
    display: block;
    text-decoration: none;
    border: var(--_rail-border) solid transparent;
    aspect-ratio: 1;
    padding: 0;

    .nav-item__suffix {
      display: grid;
      justify-content: center;
      align-items: center;
    }
  }

  :host([icon-only]) {
  }

  :host([icon-only]) li {
    position: relative;
  }

  /* A rail shows no child rows, so the branch carries the current page's fill. */
  :host([icon-only][active]) .nav-item {
    background-color: var(--c-color-accent-fill-quiet);
    border-color: var(--c-color-accent-border-normal);
    color: var(--c-color-accent-on-quiet);

    &::before {
      content: none;
    }
  }

  :host([icon-only]) .subnav {
    margin: 0;
    border-inline-start: none;
    padding-inline: 0;
  }

  /*
   * With no indent, a rule marks the stand-ins as the icon's children. It
   * matches the active indicator so the two line up. Not on a group, whose
   * children already sit inside the branch's rule.
   */
  :host([icon-only]:not([group])) .subnav {
    position: relative;

    &::before {
      content: '';
      position: absolute;
      inset-block: 0;
      inset-inline-start: 0;
      width: calc(3rem / 16);
      border-radius: calc(2rem / 16);
      background-color: color-mix(in srgb, currentcolor, transparent 90%);
      transform: translateX(-150%);
    }
  }

  /*
   * Hidden over the icon until tabbed to; pointers have hover and the icon.
   * Opacity, since visibility or display would drop it from the tab order.
   */
  .rail-toggle {
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: 0;
    z-index: 1;
    display: grid;
    place-items: center;
    /* The row's whole box, so the chevron and focus ring land where the row's
       would. */
    width: var(--_rail-size);
    height: var(--_rail-size);
    /* The row's ring offset, which the plain button would otherwise inset. */
    --_row-focus-outline-offset: var(--c-focus-outline-offset);

    /* Filled, so a keyboard user sees more than a bare chevron. */
    craft-button {
      --c-focus-outline-offset: var(--_row-focus-outline-offset);
      width: 100%;
      height: 100%;
      background-color: var(--c-color-neutral-fill-quiet);
    }

    &:not(:focus-within) {
      opacity: 0;
      pointer-events: none;
    }

    /* Matches the nav item's icon, which it replaces. */
    --_rail-icon-size: var(
      --c-icon-size,
      var(--c-size-icon-sm, calc(12rem / 16))
    );

    craft-icon {
      font-size: var(--_rail-icon-size);
    }
  }

  :host([icon-only]) li:has(.rail-toggle:focus-within) .nav-item__prefix {
    opacity: 0;
  }

  /* On a rail a heading becomes a rule, which owns the space above it. */
  :host([group][icon-only]) {
    margin-block-start: 0;
    padding-block-start: var(--c-spacing-sm);
  }

  .rail-separator {
    position: relative;
    border: 0;
    width: 60%;
    margin-block: 0;
    margin-inline: auto;
    inset-block-start: calc(var(--c-spacing-sm) * -1);
    border-block-start: 1px solid
      color-mix(transparent, var(--c-color-neutral-border-quiet));
  }

  /*
   * A filled chip, so a letter reads as a mark rather than a truncated word.
   * Mixed from currentcolor since the nav's background comes from its container.
   */
  .nav-item__initial {
    display: grid;
    place-items: center;
    width: calc(14rem / 16);
    aspect-ratio: 1;
    border-radius: var(--c-radius-full);
    background-color: color-mix(in srgb, currentcolor, transparent 88%);
    font-size: var(--c-text-xs);
    font-weight: bold;
    line-height: 1;
  }

  :host([appearance='tabs']),
  :host([appearance='tabs']) .nav-item {
    border-radius: 0;
  }

  /* No gap, so the empty suffix column doesn't widen the bar past the label. */
  :host([appearance='tabs']) .nav-item {
    gap: 0;
    padding-inline: 0;
    border-color: transparent;
    background-color: transparent;
  }

  :host([appearance='tabs'][current]) .nav-item {
    color: inherit;
    font-weight: var(--font-weight-semibold);
  }

  :host([appearance='tabs'][active]:not([current])) .nav-item::before {
    display: none;
  }

  :host([appearance='tabs']) .nav-item::after {
    content: '';
    position: absolute;
    inset-block-end: -1px;
    inset-inline: 0;
    block-size: calc(2rem / 16);
    background-color: transparent;
  }

  :host([appearance='tabs'][current]) .nav-item::after {
    background-color: var(
      --c-nav-item-border-active,
      var(--c-color-accent-fill-loud)
    );
  }

  @media (forced-colors: active) {
    :host([appearance='tabs'][current]) .nav-item::after {
      background-color: Highlight;
    }
  }
`,tl=new WeakMap,nl=new WeakMap,rl=new WeakMap,il=new WeakMap,al=new WeakSet,ol=new WeakMap,sl=new WeakMap,cl=new WeakMap,ll=new WeakMap,ul=new WeakMap,dl=new WeakMap,fl=class e extends M{get labelNodes(){return Array.from(this.childNodes).filter(e=>e.nodeType===Node.TEXT_NODE||e.nodeType===Node.ELEMENT_NODE&&!e.hasAttribute(`slot`))}get labelText(){return this.labelNodes.map(e=>e.textContent??``).join(` `).replace(/\s+/g,` `).trim()}get hasLabel(){return this.labelNodes.some(e=>e.nodeType!==Node.TEXT_NODE||!!e.textContent?.trim())}get opensInNewTab(){return!!this.href&&(this.external||Oe(this.href))}get itemId(){return`item-${this.id}`}get subnavId(){return`${this.id}-subnav`}get ariaCurrentState(){return this.current?this.href?`page`:`true`:this.active?`true`:`false`}constructor(){super(),F(this,al),this.active=!1,this.current=!1,this.button=!1,this.external=!1,this.indicator=!1,this.iconOnly=!1,this.flush=!1,this.initialState=`closed`,this.appearance=qc.List,this.group=!1,this.togglePosition=`suffix`,this.subnavState=`closed`,z(this,tl,!1),this.flyoutOpen=!1,z(this,nl,{element:this,setOpen:e=>{this.flyoutOpen=e},overlayRect:()=>this.shadowRoot?.querySelector(`.flyout`)?.getBoundingClientRect()}),z(this,rl,void 0),this._lightDom=new x(this,{characterData:!0}),z(this,il,void 0),this.fitFlyout=()=>{let t=this.shadowRoot?.querySelector(`craft-popover`),n=this.shadowRoot?.querySelector(`.flyout`);if(!t||!n)return;let{top:r}=n.getBoundingClientRect(),i=window.innerHeight-r-e.flyoutViewportMargin;!window.innerHeight||i<=0?t.style.removeProperty(`--popover-max-block-size`):t.style.setProperty(`--popover-max-block-size`,`${i}px`)},z(this,ol,()=>{_c.requestOpen(I(nl,this))}),z(this,sl,e=>{o(e,this)||_c.requestClose(I(nl,this))}),z(this,cl,e=>{e.target===e.currentTarget&&(I(ll,this).call(this,e),this.flyoutOpen=e.type===`craft-show`,this.flyoutOpen||_c.notifyClosed(I(nl,this)))}),z(this,ll,e=>{e.target===e.currentTarget&&e.stopPropagation()}),z(this,ul,e=>{e instanceof KeyboardEvent&&e.key!==`Enter`&&e.key!==` `||e.stopPropagation()}),z(this,dl,e=>{e.preventDefault(),e.stopPropagation(),this.flyoutOpen?(this.flyoutOpen=!1,_c.notifyClosed(I(nl,this))):_c.requestOpen(I(nl,this),{immediate:!0})}),this.id=this.id||Math.random().toString(36).substring(2,6)}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`listitem`),this.toggleAttribute(`nested`,!!this.parentElement?.closest(`craft-nav-item`)),this.subnavState=this.active||this.initialState===`open`?`open`:`closed`;let{signal:e}=L(rl,this,new AbortController);this.addEventListener(`mouseenter`,I(ol,this),{signal:e}),this.addEventListener(`mouseleave`,I(sl,this),{signal:e}),this.addEventListener(`focusout`,I(sl,this),{signal:e})}updated(e){this.toggleAttribute(`subnav-open`,I(tl,this)),e.has(`flyoutOpen`)&&(this.flyoutOpen?R(al,this,pl).call(this):R(al,this,ml).call(this))}willUpdate(e){(e.has(`active`)||e.has(`initialState`))&&(this.subnavState=this.active||this.initialState===`open`?`open`:`closed`)}disconnectedCallback(){I(rl,this)?.abort(),I(il,this)?.abort(),_c.remove(I(nl,this)),super.disconnectedCallback()}toggleSubnav(e){e.preventDefault(),e.stopPropagation(),this.subnavState=this.subnavState===`open`?`closed`:`open`}actionTag(e){return this.href?Zc`a`:e||this.button?Zc`button`:Zc`span`}focus(e){let t=this.shadowRoot?.querySelector(`.nav-item__action-item:is(a, button), .nav-item:is(a, button)`);t?t.focus(e):super.focus(e)}buttonType(e){return!this.href&&(e||this.button)?`button`:A}isStatic(e){return!this.href&&!e&&!this.button}renderIconItem(e,t){let n=this.actionTag(t);return $c`
      <${n}
        class="${i({"nav-item":!0,"nav-item--icon":!0,"nav-item--static":this.isStatic(t),"nav-item--flyout-open":t&&this.flyoutOpen})}"
        id="${this.itemId}"
        type="${this.buttonType(t)}"
        href="${f(this.href||void 0)}"
        target="${this.opensInNewTab?`_blank`:A}"
        rel="${this.opensInNewTab?`noopener`:A}"
        aria-current="${this.href||this.button?this.ariaCurrentState:A}"
        aria-expanded="${t?this.flyoutOpen?`true`:`false`:A}"
        aria-controls="${t?this.subnavId:A}"
        aria-label="${(this.href||e||this.button)&&this.labelText?this.opensInNewTab?`${this.labelText}, ${De()}`:this.labelText:A}"
        @click="${t&&!this.href?I(dl,this):A}"
      >
        ${this.renderPrefix()} ${this.renderSuffix(!1)}
      </${n}>
      ${t?O`<div class="rail-toggle">${this.renderFlyoutToggle()}</div>`:A}
      ${t?this.renderFlyout(!0):O`<craft-tooltip
              for="${this.itemId}"
              placement="right"
              @craft-show=${I(ll,this)}
              @craft-hide=${I(ll,this)}
              @craft-after-show=${I(ll,this)}
              @craft-after-hide=${I(ll,this)}
              ><slot></slot
            ></craft-tooltip>`}
    `}renderFlyout(e){return O`
      <craft-popover
        for="${this.itemId}"
        placement="right-start"
        without-invoker-aria
        .open="${this.flyoutOpen}"
        @craft-show=${I(cl,this)}
        @craft-hide=${I(cl,this)}
        @craft-after-show=${I(ll,this)}
        @craft-after-hide=${I(ll,this)}
      >
        <div class="flyout" id="${this.subnavId}">
          ${e?O`<div class="flyout__label"><slot></slot></div>`:A}
          <slot name="subnav"></slot>
        </div>
      </craft-popover>
    `}renderSubnavToggle(e){return O`
      <craft-button
        @click="${this.toggleSubnav}"
        @mousedown="${I(ul,this)}"
        @mouseup="${I(ul,this)}"
        @keydown="${I(ul,this)}"
        @keyup="${I(ul,this)}"
        variant="${ue.Plain}"
        icon
        size="small"
        aria-controls="${this.subnavId}"
        aria-expanded="${this.subnavState===`open`?`true`:`false`}"
        class="subnav-toggle"
        aria-labelledby="${this.iconOnly?`${this.id}-toggle-icon`:`${this.id}-toggle-icon ${this.id}-label`}"
      >
        <craft-icon
          id="${this.id}-toggle-icon"
          part="${f(e)}"
          name="${this.subnavState===`closed`?`chevron-down`:`chevron-up`}"
          label="${P(`Toggle subnavigation`)}"
        ></craft-icon>
      </craft-button>
    `}renderPrefix(e=!1){return e&&this.togglePosition===`prefix`?O`
        <span class="nav-item__prefix">${this.renderSubnavToggle()}</span>
      `:O`
      <span
        class="${i({"nav-item__prefix":!0,"nav-item__prefix--indicated":this.indicator})}"
      >
        <slot name="prefix">
          <slot name="icon">
            ${this.icon?O` <craft-icon
                    name="${this.icon}"
                    class="nav-icon"
                  ></craft-icon>`:this.renderInitial()}
          </slot>
          ${this.indicator?O`<craft-badge-indicator
                  altText="${P(`Has Notifications`)}"
                />`:A}
        </slot>
      </span>
    `}renderFlyoutToggle(e){return O`
      <craft-button
        class="flyout-toggle"
        @click="${I(dl,this)}"
        @mousedown="${I(ul,this)}"
        @mouseup="${I(ul,this)}"
        @keydown="${I(ul,this)}"
        @keyup="${I(ul,this)}"
        variant="${ue.Plain}"
        icon
        size="small"
        aria-controls="${this.subnavId}"
        aria-expanded="${this.flyoutOpen?`true`:`false`}"
        aria-label="${P(`Show submenu for “{item}”`,{item:this.labelText})}"
      >
        <craft-icon
          class="flyout-indicator"
          part="${f(e)}"
          name="chevron-right"
          aria-hidden="true"
        ></craft-icon>
      </craft-button>
    `}renderInitial(){let e=this.iconOnly?this.labelText.at(0):null;return e?O`<span class="nav-item__initial" aria-hidden="true"
          >${e.toLocaleUpperCase()}</span
        >`:A}renderSuffix(e=!1,t=!1){return O`
      <div class="nav-item__suffix">
        ${this.opensInNewTab&&!this.iconOnly?O`<craft-icon
                class="external-icon"
                name="arrow-up-right-from-square"
              ></craft-icon>`:A}
        ${this.iconOnly?A:O`<slot
                name="actions"
                @mousedown="${I(ul,this)}"
                @mouseup="${I(ul,this)}"
                @click="${I(ul,this)}"
                @keydown="${I(ul,this)}"
                @keyup="${I(ul,this)}"
              ></slot>`}
        <slot name="suffix">
          ${e&&this.togglePosition===`suffix`?this.renderSubnavToggle(`toggle-icon`):A}
          ${t?this.renderFlyoutToggle(`toggle-icon`):A}
        </slot>
      </div>
    `}renderItem(e,t,n){return $c`
      <div
        class="${i({"nav-item":!0,"nav-item--prefixed":t,"nav-item--flush":this.flush,"nav-item--static":this.isStatic(n),"nav-item--flyout-open":n&&this.flyoutOpen})}"
        id="${this.itemId}"
      >
        ${t?this.renderPrefix(e):A}
        ${this.renderInteractiveItem(n)}
        ${this.renderSuffix(e,n)}
      </div>
    `}renderInteractiveItem(e){let t=this.actionTag(e);return $c`
      <${t}
        class="nav-item__action-item"
        type="${this.buttonType(e)}"
        href="${f(this.href||void 0)}"
        target="${this.opensInNewTab?`_blank`:A}"
        rel="${this.opensInNewTab?`noopener`:A}"
        aria-current="${this.href||this.button?this.ariaCurrentState:A}"
        aria-expanded="${e?this.flyoutOpen?`true`:`false`:A}"
        aria-controls="${e?this.subnavId:A}"
        @click="${e&&!this.href?I(dl,this):A}"
      >
        <slot id="${this.id}-label"></slot>${this.opensInNewTab?O`<span class="cp-visually-hidden">${De()}</span>`:A}
      </${t}>
    `}render(){let e=h(this,`subnav`),t=this.subnavDisplay??(this.iconOnly?`flyout`:`inline`),n=e&&t===`flyout`,r=e&&!n&&!this.group&&(this.iconOnly||this.hasLabel),i=r&&this.togglePosition===`prefix`||!!this.icon||this.indicator||h(this,`prefix`,`icon`),a=!r||this.subnavState===`open`;return L(tl,this,e&&!n&&a&&!this.group&&!this.iconOnly),this.group&&this.iconOnly?O`
        <li role="presentation">
          <hr
            class="rail-separator"
            aria-label="${this.labelText||A}"
          />
          ${e?O`<div class="subnav" id="${this.subnavId}">
                  <slot name="subnav"></slot>
                </div>`:A}
        </li>
      `:O`
      <li role="presentation">
        ${this.iconOnly?this.renderIconItem(e,n):this.renderItem(r,i,n)}
        ${this.iconOnly&&r?O`<div class="rail-toggle">${this.renderSubnavToggle()}</div>`:A}
        ${!this.iconOnly&&n?this.renderFlyout(!1):A}
        ${e&&!n?O`
                <div
                  class="subnav"
                  id="${this.subnavId}"
                  style="${ge({display:a?`block`:`none`})}"
                >
                  <slot name="subnav"></slot>
                </div>
              `:A}
      </li>
    `}};function pl(){R(al,this,ml).call(this);let{signal:e}=L(il,this,new AbortController);window.addEventListener(`resize`,this.fitFlyout,{signal:e}),requestAnimationFrame(this.fitFlyout)}function ml(){I(il,this)?.abort(),L(il,this,void 0),this.shadowRoot?.querySelector(`craft-popover`)?.style.removeProperty(`--popover-max-block-size`)}fl.styles=[y,el],fl.flyoutViewportMargin=16,D([j()],fl.prototype,`icon`,void 0),D([j()],fl.prototype,`href`,void 0),D([j({type:Boolean,reflect:!0})],fl.prototype,`active`,void 0),D([j({type:Boolean,reflect:!0})],fl.prototype,`current`,void 0),D([j({type:Boolean,reflect:!0})],fl.prototype,`button`,void 0),D([j({type:Boolean})],fl.prototype,`external`,void 0),D([j({type:Boolean})],fl.prototype,`indicator`,void 0),D([j()],fl.prototype,`id`,void 0),D([j({reflect:!0,type:Boolean,attribute:`icon-only`})],fl.prototype,`iconOnly`,void 0),D([j({type:Boolean})],fl.prototype,`flush`,void 0),D([j({reflect:!0,attribute:`initial-state`})],fl.prototype,`initialState`,void 0),D([j({reflect:!0})],fl.prototype,`appearance`,void 0),D([j({type:Boolean,reflect:!0})],fl.prototype,`group`,void 0),D([j({attribute:`toggle-position`})],fl.prototype,`togglePosition`,void 0),D([j({attribute:`subnav-display`,reflect:!0})],fl.prototype,`subnavDisplay`,void 0),D([N()],fl.prototype,`subnavState`,void 0),D([N()],fl.prototype,`flyoutOpen`,void 0),customElements.get(`craft-nav-item`)||customElements.define(`craft-nav-item`,fl);var hl=new WeakMap,gl=new WeakMap,_l=new WeakMap,vl=class extends M{constructor(...e){super(...e),this.appearance=qc.List,z(this,hl,void 0),z(this,gl,()=>{this.items.forEach((e,t,n)=>{e.toggleAttribute(`after-open-subnav`,!!n[t-1]?.hasAttribute(`subnav-open`))})}),z(this,_l,()=>{this.items.forEach(e=>{this.appearance===qc.List?e.removeAttribute(`appearance`):e.setAttribute(`appearance`,this.appearance)})})}get items(){return Array.from(this.children).filter(e=>e instanceof HTMLElement&&e.slot===``)}firstUpdated(e){super.firstUpdated(e),this.shadowRoot?.querySelector(`slot`)?.addEventListener(`slotchange`,I(_l,this)),I(_l,this).call(this)}connectedCallback(){super.connectedCallback(),L(hl,this,new MutationObserver(I(gl,this))),I(hl,this).observe(this,{childList:!0,subtree:!0,attributeFilter:[`subnav-open`]}),I(gl,this).call(this)}disconnectedCallback(){I(hl,this)?.disconnect(),super.disconnectedCallback()}updated(e){super.updated(e),e.has(`appearance`)&&I(_l,this).call(this)}render(){return O`
      <ul class="nav-list">
        <slot></slot>
      </ul>
    `}};vl.styles=k`
    :host {
      display: block;
    }

    .nav-list {
      display: grid;
      margin: 0;
      padding: 0;
      list-style: none;
      gap: var(--c-nav-list-gap, var(--c-spacing-xs));
    }

    :host([appearance='tabs']) .nav-list {
      display: flex;
      flex-wrap: wrap;
      gap: var(--c-nav-list-gap, var(--c-spacing-lg));
      border: 0 solid
        var(--c-nav-list-border, var(--c-color-neutral-border-quiet));
      border-block-end-width: 1px;
    }
  `,D([j({reflect:!0})],vl.prototype,`appearance`,void 0),customElements.get(`craft-nav-list`)||customElements.define(`craft-nav-list`,vl);var yl=k`
  :host {
    display: block;
    /*
      Pairs with the clip overflow below: a pane clips its own content, so it
      should never widen past its container either. As a flex/grid item the
      default \`min-width: auto\` would let wide content (a many-columned
      table) push it out of the layout instead — and would stop the content's
      own scroll container from ever engaging.
    */
    min-width: 0;

    /*
      Private surface vars. Each appearance/variant re-declares only what it
      changes, and every declaration lives in a \`:host\` rule so an outer-tree
      rule or inline style on the host (e.g. \`--c-pane-background: …\`) still
      wins — shadow-tree \`:host\` rules always lose to the outer tree.
    */
    --_pane-background: var(--c-pane-background, var(--c-surface-raised));
    --_pane-color: var(--c-pane-text, inherit);
    --_pane-border-color: var(--c-pane-border-color, transparent);
    --_pane-border-width: var(--c-pane-border-width, 1px);
    --_pane-border-style: var(--c-pane-border-style, solid);
    --_pane-radius: var(--c-pane-radius, var(--c-radius-md));
    --_pane-shadow: var(--c-pane-shadow, none);
    --_pane-max-block-size: var(--c-pane-max-block-size, none);
    --_pane-overflow: clip;
    /*
      Fallback spacing. The \`padding\` property re-declares this on the base
      element on every render, so this only applies if that ever goes missing.
    */
    --_pane-spacing: var(--c-pane-padding, var(--c-spacing-lg));
    --_pane-divider-color: var(
      --c-pane-divider-color,
      var(--c-color-neutral-border-quiet)
    );
  }

  :host([hidden]) {
    display: none;
  }

  /* Appearances ------------------------------------------------------------ */

  :host([appearance='plain']) {
    --_pane-border-color: transparent;
    --_pane-shadow: none;
  }

  :host([appearance='raised']) {
    --_pane-border-color: var(--c-color-neutral-border-quiet);
    --_pane-shadow: var(--c-shadow-raised);
  }

  :host([appearance='outline']) {
    --_pane-border-color: var(--c-color-neutral-border-quiet);
    --_pane-shadow: none;
  }

  :host([appearance='outline-fill']) {
    --_pane-background: var(
      --c-pane-background,
      color-mix(var(--c-color-neutral-fill-quiet), transparent 70%)
    );
    --_pane-border-color: var(--c-color-neutral-border-quiet);
    --_pane-shadow: none;
  }

  :host([appearance='sunken']) {
    --_pane-background: var(--c-pane-background, var(--c-surface-sunken));
    --_pane-border-color: transparent;
    --_pane-shadow: var(--c-shadow-sunken);
    --c-form-control-border-color: var(--color-slate-500);
  }

  /* Variants --------------------------------------------------------------- */

  :host([variant='code']) {
    --_pane-background: var(
      --c-pane-background,
      var(--c-color-neutral-fill-quiet)
    );
    --_pane-border-color: var(--c-color-neutral-border-quiet);
    /*
      Code panes are a flat inset well, not a floating surface, so the variant
      claims the shadow back from whatever \`appearance\` is in play — otherwise
      the \`raised\` default would leave a drop shadow under every code block.
      \`--c-pane-shadow\` still wins, so a consumer can opt one back in.
    */
    --_pane-shadow: var(--c-pane-shadow, none);
    --_pane-max-block-size: var(--c-pane-max-block-size, calc(500rem / 16));
    --_pane-overflow: auto;

    margin-block-end: var(--c-spacing-md);
  }

  :host([variant='error']) {
    --_pane-background: var(
      --c-pane-background,
      var(--c-color-danger-fill-quiet)
    );
    --_pane-color: var(--c-pane-text, var(--c-color-danger-on-quiet));
    --_pane-border-color: var(--c-color-danger-border-quiet);
    --_pane-divider-color: var(
      --c-pane-divider-color,
      var(--c-color-danger-border-quiet)
    );
  }

  /* Structure -------------------------------------------------------------- */

  .cp-pane {
    display: block;
    block-size: 100%;
    color: var(--_pane-color);
    background-color: var(--_pane-background);
    border-radius: var(--_pane-radius);
    border-width: var(--_pane-border-width);
    border-style: var(--_pane-border-style);
    border-color: var(--_pane-border-color);
    box-shadow: var(--_pane-shadow);
    max-block-size: var(--_pane-max-block-size);
    overflow: var(--_pane-overflow);
    scrollbar-width: thin;
    -webkit-overflow-scrolling: touch;
  }

  /*
    The focus ring belongs to the scroll container, which is also the element
    carrying the border/radius — so it traces the pane's rounded corners instead
    of boxing the (unstyled, unrounded) host. It's drawn inside the border box:
    the scroller runs edge to edge, so an outset ring could be clipped by an
    ancestor, and an inset one stays legible against both the raised surface and
    the code variant's quiet fill.
  */
  .cp-pane:focus-visible {
    outline: var(--c-focus-outline-width) solid var(--c-color-focus-outline);
    outline-offset: calc(-1 * var(--c-focus-outline-width));
  }

  /*
    The component makes its own scroll container focusable, so consumers don't
    need a host-level \`tabindex\`. If one sets it anyway, at least round the
    UA outline to the pane's shape.
  */
  :host(:focus-visible) {
    border-radius: var(--_pane-radius);
    outline: var(--c-focus-outline-width) solid var(--c-color-focus-outline);
    outline-offset: var(--c-focus-outline-offset);
  }

  .cp-pane__header {
    /* Room for a small button, like other header bars, so a header is the
       same height with or without actions. With the pane's top border and the
       header's own bottom border, it's a header bar's height, as a card
       header is. */
    --_header-height: calc(var(--c-size-header) - var(--_pane-border-width));
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-sizing: border-box;
    min-block-size: var(--_header-height);
    padding-inline: var(--_pane-spacing);
    padding-block: max(
      0px,
      calc((var(--_header-height) - 1px - var(--c-size-control-sm)) / 2)
    );
    position: sticky;
    inset-block-start: 0;
    z-index: var(--c-layer-sticky, 10);
    background-color: var(--_pane-background);
    border-block-end: 1px solid var(--_pane-divider-color);
  }

  .cp-pane__title {
    font-size: var(--c-pane-title-font-size, calc(18rem / 16));
    line-height: var(--c-pane-title-line-height, calc(28 / 18));
    font-weight: var(--c-pane-title-font-weight, 700);
    margin: 0;
    ${fe}
  }

  .cp-pane__header-actions {
    display: flex;
    align-items: center;
    gap: var(--c-spacing-sm);
  }

  .cp-pane__body {
    padding: var(--_pane-spacing);
  }

  .cp-pane__footer {
    display: flex;
    align-items: center;
    background-color: var(--_pane-background);
    border-block-start: 1px solid var(--_pane-divider-color);
    padding-inline: var(--_pane-spacing);
    padding-block: calc(var(--_pane-spacing) / 2);
    position: sticky;
    inset-block-end: 0;
    z-index: var(--c-layer-sticky, 10);
  }

  .cp-pane__spacer {
    flex: 1 1 0%;
  }

  .cp-pane__footer-actions {
    display: flex;
    gap: var(--c-spacing-md);
    justify-content: end;
    align-items: center;
    align-self: end;
  }
`,bl={Raised:`raised`,Outline:`outline`,OutlineFill:`outline-fill`,Plain:`plain`,Sunken:`sunken`};Object.values(bl);var xl={Plain:`plain`,Error:`error`,Code:`code`};Object.values(xl);var Sl=new Set([`clip`,`hidden`]),Cl=class extends te(M,{customProperty:`--_pane-spacing`,defaultValue:`lg`}){constructor(...e){super(...e),this.appearance=bl.Raised,this.variant=xl.Plain,this.label=``,this.headingLevel=2,this._hasSlottedHeader=!1,this._hasSlottedFooter=!1,this._scrollable=!1,this._hostLabel=``,this._lightDom=new x(this,{attributeFilter:[`aria-label`],characterData:!0,onChange:()=>this._syncLightDom()}),this._observedBoxes=new Set}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect(),this._observedBoxes.clear()}get _scroller(){return this.renderRoot?.querySelector(`.cp-pane`)??null}_syncSlotPresence(){this._hasSlottedHeader=h(this,`header`,`title`,`header-actions`),this._hasSlottedFooter=h(this,`footer`,`footer-content`,`feedback`,`actions`,`primary-action`,`secondary-action`)}_syncLightDom(){this._syncSlotPresence(),this._hostLabel=this.getAttribute(`aria-label`)??``,this._syncScrollable(),this._observeScrollable()}_syncScrollable(){let e=this._scroller;if(!e?.isConnected){this._scrollable=!1;return}let{overflowX:t,overflowY:n}=getComputedStyle(e);this._scrollable=!Sl.has(n)&&e.scrollHeight-e.clientHeight>1||!Sl.has(t)&&e.scrollWidth-e.clientWidth>1}_observeScrollable(){if(typeof ResizeObserver>`u`)return;let e=this._resizeObserver??=new ResizeObserver(()=>this._syncScrollable()),t=this._scroller,n=new Set(t?[t,...t.querySelectorAll(`.cp-pane__header, .cp-pane__body, .cp-pane__footer`),...this.children]:[]);for(let t of this._observedBoxes)n.has(t)||(e.unobserve(t),this._observedBoxes.delete(t));for(let t of n)this._observedBoxes.has(t)||(e.observe(t),this._observedBoxes.add(t))}get _scrollRegionLabel(){return this.label||this._hostLabel||P(`Scrollable region`)}focus(e){this._scrollable&&this._scroller?this._scroller.focus(e):super.focus(e)}updated(e){super.updated(e),this._observeScrollable()}_renderTitle(){let e=Xc(`h${Math.min(6,Math.max(1,Number(this.headingLevel)||2))}`);return $c`<${e} class="cp-pane__title">${this.label}</${e}>`}render(){let e=!!this.label||this._hasSlottedHeader;return O`
      <div
        class="cp-pane"
        part="base"
        style="${ge(this.paddingStyles)}"
        tabindex="${this._scrollable?`0`:A}"
        role="${this._scrollable?`region`:A}"
        aria-label="${this._scrollable?this._scrollRegionLabel:A}"
      >
        ${e?O`<slot name="header">
                <div class="cp-pane__header" part="header">
                  <slot name="title" part="title">
                    ${this.label?this._renderTitle():A}
                  </slot>
                  <div class="cp-pane__header-actions" part="header-actions">
                    <slot name="header-actions"></slot>
                  </div>
                </div>
              </slot>`:A}

        <slot name="body">
          <div class="cp-pane__body" part="body">
            <slot></slot>
          </div>
        </slot>

        ${this._hasSlottedFooter?O`<slot name="footer">
                <div class="cp-pane__footer" part="footer">
                  <slot name="footer-content">
                    <slot name="feedback"></slot>
                    <div class="cp-pane__spacer"></div>
                    <slot name="actions">
                      <div
                        class="cp-pane__footer-actions"
                        part="footer-actions"
                      >
                        <slot name="secondary-action"></slot>
                        <slot name="primary-action"></slot>
                      </div>
                    </slot>
                  </slot>
                </div>
              </slot>`:A}
      </div>
    `}};Cl.styles=[ee,yl],D([j({reflect:!0})],Cl.prototype,`appearance`,void 0),D([j({reflect:!0})],Cl.prototype,`variant`,void 0),D([j()],Cl.prototype,`label`,void 0),D([j({type:Number,attribute:`heading-level`})],Cl.prototype,`headingLevel`,void 0),D([N()],Cl.prototype,`_hasSlottedHeader`,void 0),D([N()],Cl.prototype,`_hasSlottedFooter`,void 0),D([N()],Cl.prototype,`_scrollable`,void 0),D([N()],Cl.prototype,`_hostLabel`,void 0),customElements.get(`craft-pane`)||customElements.define(`craft-pane`,Cl);var wl=`craft-checkbox > input[type="checkbox"], input[type="checkbox"].cp-checkbox, craft-radio > input[type="radio"], input[type="radio"].cp-radio {
  appearance: none;
  line-height: inherit;
  margin-block: calc((1lh - var(--c-checkbox-size)) / 2);
  width: var(--c-checkbox-size);
  height: var(--c-checkbox-size);
  border: var(--c-form-control-border-width) var(--c-form-control-border-style)
    var(--c-checkbox-border-color, var(--c-form-control-border-color));
  border-radius: var(--c-checkbox-radius);
  background-color: var(--c-input-fill);
  color: var(--c-checkbox-checked-mark, var(--c-color-accent-on-loud));
  cursor: pointer;
  flex-shrink: 0;
  place-items: center;
  margin-inline: 0;
  display: inline-grid;

  &:before {
    content: "";
    aspect-ratio: 1;
    visibility: hidden;
    background-color: currentColor;
    width: 65%;
  }

  &:checked {
    background-color: var(--c-checkbox-checked-fill, var(--c-color-accent-fill-loud));
    border-color: #0000;

    &:before {
      visibility: visible;
    }
  }

  &:disabled {
    opacity: .5;
    cursor: not-allowed;
  }

  @media (forced-colors: active) {
    &:checked {
      border-color: highlight;
    }

    &:before {
      forced-color-adjust: none;
      background-color: highlight;
    }
  }
}

craft-checkbox > input[type="checkbox"], input[type="checkbox"].cp-checkbox {
  &:before {
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' version='1.1' viewBox='0 0 255.8 234.9'%3E%3Cpath d='M245.9,4.6c-10.7-7.8-25.7-5.4-33.5,5.3l-119.4,164.2-52.1-52.1c-9.4-9.4-24.6-9.4-33.9,0-9.3,9.4-9.4,24.6,0,33.9l72,72c5,5,11.8,7.5,18.8,7s13.4-4.1,17.5-9.8L251.2,38.1c7.8-10.7,5.4-25.7-5.3-33.5Z'/%3E%3C/svg%3E");
    mask-position: center;
    mask-size: contain;
    mask-repeat: no-repeat;
  }

  &:indeterminate {
    background-color: var(--c-checkbox-checked-fill, var(--c-color-accent-fill-loud));
    border-color: #0000;

    &:before {
      visibility: visible;
      aspect-ratio: auto;
      border-radius: 1px;
      width: 55%;
      height: 2px;
      mask-image: none;
    }

    @media (forced-colors: active) {
      border-color: highlight;
    }
  }
}

craft-radio > input[type="radio"], input[type="radio"].cp-radio {
  border-radius: 50%;

  &:before {
    border-radius: 50%;
    width: 40%;
  }
}

craft-radio[data-button] > input[type="radio"] {
  border-radius: inherit;
  border: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  position: absolute;
  inset: 0;

  &, &:checked {
    background-color: #0000;
  }

  &:checked {
    cursor: default;
  }

  &:before {
    display: none;
  }

  &:disabled {
    opacity: 1;
  }
}

craft-radio[data-card] > input[type="radio"] {
  border: 0;
  border-radius: 0;
  outline: none;
  width: 100%;
  height: 100%;
  margin: 0;
  position: absolute;
  inset: 0;

  &, &:checked {
    background-color: #0000;
  }

  &:checked {
    cursor: default;
  }

  &:before {
    display: none;
  }

  &:disabled {
    opacity: 1;
  }
}

craft-radio > [slot="icon"] {
  block-size: var(--c-radio-icon-size);
  inline-size: auto;
  min-inline-size: 0;
  max-inline-size: 100%;
  margin-block: calc((1lh - var(--c-radio-icon-size)) / 2);
  object-fit: contain;
  flex-shrink: 0;
  display: block;

  & > svg {
    block-size: 100%;
    inline-size: 100%;
    display: block;
  }
}

craft-radio[data-card] > [slot="icon"] {
  block-size: var(--c-radio-card-icon-size);
  margin-block: 0;
}

craft-radio[data-card][checked] > [slot="icon"] {
  --c-illustration-surface: var(--color-base-50);
  --c-illustration-line: var(--color-blue-500);
}

craft-radio[data-button][data-button-start] > input[type="radio"] {
  border-start-start-radius: calc(var(--c-button-radius, var(--c-form-control-radius)) - 1px);
  border-end-start-radius: calc(var(--c-button-radius, var(--c-form-control-radius)) - 1px);
}

craft-radio[data-button][data-button-end] > input[type="radio"] {
  border-start-end-radius: calc(var(--c-button-radius, var(--c-form-control-radius)) - 1px);
  border-end-end-radius: calc(var(--c-button-radius, var(--c-form-control-radius)) - 1px);
}
`,Tl=0,El=new WeakMap,W=new WeakSet,Dl=class extends M{constructor(...e){super(...e),F(this,W),this.groups=[],this.value=[],this.lockedPermissions=[],this.name=``,this.disabled=!1,z(this,El,++Tl)}updated(e){super.updated(e),(e.has(`value`)||e.has(`groups`)||e.has(`name`)||e.has(`disabled`))&&R(W,this,Rl).call(this)}render(){let e=R(W,this,Al).call(this);return ln(this.groups,e=>e.handle,(t,n)=>R(W,this,Ol).call(this,t,n,e))}};function Ol(e,t,n){let r=`permission-tree-heading-${I(El,this)}-${t}`;return O`
      <section class="group">
        ${e.heading?O`
                <div class="heading">
                  <h3 id=${r}>${e.heading}</h3>
                  <craft-button
                    type="button"
                    size="small"
                    variant="plain"
                    aria-describedby=${r}
                    ?disabled=${this.disabled}
                    @click=${()=>R(W,this,Pl).call(this,e.keys,n)}
                  >
                    ${R(W,this,Nl).call(this,e.keys,n)?P(`Deselect all`):P(`Select all`)}
                  </craft-button>
                </div>
              `:A}
        ${R(W,this,kl).call(this,e.permissions,0,this.disabled,n)}
      </section>
    `}function kl(e,t,n,r){return ln(Object.entries(e),([e])=>e,([e,i])=>{let a=i.key||e,o=R(W,this,Ml).call(this,a,r),s=i.nested??{};return O`
          <ul>
            <li>
              <craft-checkbox
                class=${t>0?`indented`:``}
                style=${`--permission-level: ${t}`}
                .label=${i.label}
                .value=${a}
                .checked=${o}
                .disabled=${n||R(W,this,jl).call(this,a,r)}
                @input=${e=>e.stopPropagation()}
                @change=${e=>R(W,this,Fl).call(this,e,a,s,r)}
              >
                ${i.info||i.warning?O`
                        <div slot="help-text">
                          ${i.info??A}
                          ${i.warning?O`
                                  <craft-callout
                                    variant="warning"
                                    appearance="plain"
                                    inline
                                  >
                                    ${i.warning}
                                  </craft-callout>
                                `:A}
                        </div>
                      `:A}
              </craft-checkbox>

              ${Object.keys(s).length?R(W,this,kl).call(this,s,t+1,n||!o,r):A}
            </li>
          </ul>
        `})}function Al(){return new Set(this.lockedPermissions.map(e=>e.toLowerCase()))}function jl(e,t){return t.has(e.toLowerCase())}function Ml(e,t){return this.value.includes(e)||R(W,this,jl).call(this,e,t)}function Nl(e,t){let n=e.filter(e=>!R(W,this,jl).call(this,e,t));return n.length>0&&n.every(e=>this.value.includes(e))}function Pl(e,t){let n=e.filter(e=>!R(W,this,jl).call(this,e,t));if(R(W,this,Nl).call(this,e,t)){let e=new Set(n);R(W,this,Ll).call(this,this.value.filter(t=>!e.has(t)))}else R(W,this,Ll).call(this,[...new Set([...this.value,...n])])}function Fl(e,t,n,r){if(e.stopPropagation(),this.disabled||R(W,this,jl).call(this,t,r))return;let i=e.currentTarget.checked,a=this.value.indexOf(t);if(i&&a===-1){R(W,this,Ll).call(this,[...this.value,t]);return}if(i||a===-1)return;let o=new Set([t,...R(W,this,Il).call(this,n)]);R(W,this,Ll).call(this,this.value.filter(e=>!o.has(e)))}function Il(e){return Object.values(e).flatMap(e=>[e.key,...R(W,this,Il).call(this,e.nested??{})])}function Ll(e){this.value=e,Gt(this),Kt(this)}function Rl(){if(this.querySelectorAll(`[data-permission-tree-input]`).forEach(e=>e.remove()),!this.name||this.disabled)return;R(W,this,zl).call(this,this.name,``);let e=new Set(this.groups.flatMap(e=>e.keys));for(let t of this.value)e.has(t)&&R(W,this,zl).call(this,`${this.name}[]`,t)}function zl(e,t){let n=document.createElement(`input`);n.type=`hidden`,n.name=e,n.value=t,n.dataset.permissionTreeInput=``,this.append(n)}Dl.styles=[Ce(wl),k`
      :host {
        display: block;
      }

      :host([hidden]) {
        display: none;
      }

      .group + .group {
        margin-block-start: var(--c-spacing-lg);
      }

      .heading {
        display: flex;
        align-items: center;
        gap: var(--c-spacing-sm);
      }

      h3 {
        margin: 0;
        font-size: var(--c-font-size-lg);
      }

      ul {
        margin-block: var(--c-spacing-sm);
        padding: 0;
        list-style: none;
      }

      craft-checkbox.indented {
        position: relative;
        --gap-x: calc((var(--permission-level) * 1lh) + var(--c-spacing-md));
      }

      craft-checkbox.indented::before {
        content: '';
        position: absolute;
        inset-block-start: calc(1lh / 2);
        inset-inline-start: calc(
          var(--c-size-control-2xs) + (var(--c-spacing) * 2)
        );
        width: calc(var(--gap-x) - (var(--c-spacing) * 3.5));
        height: 1px;
        background-color: var(--c-color-neutral-border-quiet);
      }
    `],D([j({type:Array})],Dl.prototype,`groups`,void 0),D([j({type:Array})],Dl.prototype,`value`,void 0),D([j({type:Array,attribute:`locked-permissions`})],Dl.prototype,`lockedPermissions`,void 0),D([j()],Dl.prototype,`name`,void 0),D([j({type:Boolean,reflect:!0})],Dl.prototype,`disabled`,void 0),customElements.get(`craft-permission-tree`)||customElements.define(`craft-permission-tree`,Dl);var Bl=k`
  :host {
    --_height: var(--c-progress-bar-height, 0.25rem);
    --_radius: var(--c-progress-bar-radius, var(--c-radius-full));
    --_track-color: var(
      --c-progress-bar-track-color,
      var(--c-color-neutral-fill-quiet)
    );
    --_fill-color: var(
      --c-progress-bar-fill-color,
      var(--c-color-accent-border-normal)
    );

    display: block;
  }

  :host([show-status]) {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    gap: 0.5em;
  }

  :host([hidden]) {
    display: none;
  }

  .progress-bar {
    border-radius: var(--_radius);
    border: 2px solid var(--_fill-color);
    padding: 2px;
    max-width: 100%;
    height: var(--_height);
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  .progress-bar__fill {
    border-radius: calc(var(--_radius) - 4px);
    height: 100%;
    background-color: var(--_fill-color);
  }

  .progress-bar__fill--smooth {
    transition: width 0.2s ease-out;
  }

  .progress-bar--pending .progress-bar__fill {
    --_stripe-size: calc(var(--_height) * 2);
    width: 100%;
    background-color: var(--_track-color);
    background-image: linear-gradient(
      -45deg,
      var(--_fill-color) 25%,
      transparent 25%,
      transparent 50%,
      var(--_fill-color) 50%,
      var(--_fill-color) 75%,
      transparent 75%
    );
    background-size: var(--_stripe-size) var(--_stripe-size);
    animation: progress-bar-pending 1s linear infinite;
  }

  @keyframes progress-bar-pending {
    from {
      background-position: 0 0;
    }
    to {
      background-position: var(--_stripe-size) 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .progress-bar--pending .progress-bar__fill {
      animation: none;
    }

    .progress-bar__fill--smooth {
      transition: none;
    }
  }

  .progress-bar__status {
    font-size: 0.9em;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
`,Vl=new WeakMap,Hl=new WeakMap,Ul=class extends M{constructor(...e){super(...e),this.progress=0,this.total=0,this.processed=0,this.showStatus=!1,this.pending=!1,this.smooth=!1,this.label=`Progress`,z(this,Vl,0),z(this,Hl,!1)}willUpdate(e){if(super.willUpdate(e),(e.has(`total`)||e.has(`processed`))&&this.total>0){let e=Math.min(100,Math.round(this.processed/this.total*100));e>=100&&I(Vl,this)<100&&L(Hl,this,!0),this.progress=e}e.has(`progress`)&&(this.progress>0&&this.pending&&(this.pending=!1),L(Vl,this,this.progress))}updated(e){super.updated(e),I(Hl,this)&&(L(Hl,this,!1),this.dispatchEvent(new CustomEvent(`craft-complete`,{bubbles:!0,composed:!0})))}get progressPercent(){return Math.min(100,Math.max(0,this.progress))}get statusText(){return this.total>0?`${this.processed} / ${this.total}`:`${this.progressPercent}%`}reset(){this.progress=0,this.processed=0,this.pending=!0,L(Vl,this,0)}show(){this.hidden=!1}hide(){this.hidden=!0}render(){let e={width:this.pending?`100%`:`${this.progressPercent}%`};return O`
      <div
        class=${i({"progress-bar":!0,"progress-bar--pending":this.pending})}
        part="track"
        role="progressbar"
        aria-valuenow=${this.pending?A:this.progressPercent}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label=${this.label}
      >
        <div
          class=${i({"progress-bar__fill":!0,"progress-bar__fill--smooth":this.smooth&&!this.pending})}
          part="fill"
          style=${ge(e)}
        ></div>
      </div>
      ${this.showStatus?O`<div class="progress-bar__status" part="status">
              ${this.statusText}
            </div>`:A}
      <span class="visually-hidden">
        ${this.pending?`Loading`:`${this.progressPercent}%`}
      </span>
    `}};Ul.styles=[Bl],D([j({type:Number})],Ul.prototype,`progress`,void 0),D([j({type:Number})],Ul.prototype,`total`,void 0),D([j({type:Number})],Ul.prototype,`processed`,void 0),D([j({type:Boolean,attribute:`show-status`})],Ul.prototype,`showStatus`,void 0),D([j({type:Boolean,reflect:!0})],Ul.prototype,`pending`,void 0),D([j({type:Boolean})],Ul.prototype,`smooth`,void 0),D([j({type:String})],Ul.prototype,`label`,void 0),customElements.get(`craft-progress-bar`)||customElements.define(`craft-progress-bar`,Ul);var Wl=class extends Ut(M,{choice:`craft-radio`,multiple:!1}){constructor(...e){super(...e),this._wrapped=!1,this._resizeObserver=new ResizeObserver(()=>E(this._fitRow)),this._fitRow=()=>{let e=!1,t=this.appearance;if(t===`button-group`||t===`card-group`){let n=this.choices,r=n.reduce((e,n)=>e+(t===`card-group`?parseFloat(getComputedStyle(n).minWidth):n.getBoundingClientRect().width),-(n.length-1));e=(this.shadowRoot?.querySelector(`.fit-probe`)??this).getBoundingClientRect().width+.5<r}return()=>{e!==this._wrapped&&(this._wrapped=e,this.toggleAttribute(`data-wrapped`,e),this._syncButtons())}}}render(){return O`${super.render()}
      <div class="fit-probe" aria-hidden="true"></div>
      <div class="row-size" aria-hidden="true"></div>`}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{let e=this.shadowRoot?.querySelector(`.fit-probe`);e&&this.isConnected&&this._resizeObserver.observe(e)})}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver.disconnect()}_onChoicesChanged(){this._resizeObserver.disconnect();let e=this.shadowRoot?.querySelector(`.fit-probe`);e&&this._resizeObserver.observe(e);for(let e of this.choices)this._resizeObserver.observe(e);this._syncButtons(),E(this._fitRow)}updated(e){super.updated(e),e.has(`appearance`)&&(this._syncButtons(),E(this._fitRow))}_syncButtons(){let e=this.appearance,t=e===`buttons`||e===`button-group`,n=e===`cards`||e===`card-group`,r=(e===`button-group`||e===`card-group`)&&!this._wrapped,i=this.choices;this.style.setProperty(`--_card-count`,String(i.length)),i.forEach((e,a)=>{let o=!r||a===0,s=!r||a===i.length-1;e.toggleAttribute(`data-button`,t),e.toggleAttribute(`data-button-start`,t&&o),e.toggleAttribute(`data-button-end`,t&&s),e.toggleAttribute(`data-card`,n),e.toggleAttribute(`data-card-start`,n&&o),e.toggleAttribute(`data-card-end`,n&&s)})}static get styles(){return[T,S,k`
        .fit-probe {
          block-size: 0;
        }

        .input-group {
          display: grid;
          gap: var(--c-spacing-xs);
        }

        :host([appearance]) ::slotted(:not(craft-radio)) {
          display: contents;
        }

        :host([appearance='button-group']) .input-group {
          display: flex;
          flex-wrap: wrap;
          width: fit-content;
          gap: 0;
        }

        :host([appearance='buttons']) .input-group,
        :host([appearance='button-group'][data-wrapped]) .input-group {
          display: flex;
          flex-wrap: wrap;
          gap: var(--c-spacing-sm);
        }

        /*
          A row of cards is as wide as they are at their largest, so a few
          don't stretch. It's capped by the container, so a grid or flex parent
          can shrink the group and wrap it. The row's width still reaches a
          container that sizes to its content, through .row-size.
        */
        :host([appearance='cards']) {
          --_row-size: calc(
            var(--_card-count, 1) * var(--c-radio-card-max-size) +
              (var(--_card-count, 1) - 1) * var(--c-spacing-sm)
          );
        }

        :host([appearance='card-group']) {
          --_row-size: calc(
            var(--_card-count, 1) * (var(--c-radio-card-max-size) - 1px) + 1px
          );
        }

        :host([appearance='cards']),
        :host([appearance='card-group']) {
          min-inline-size: 0;
          inline-size: min(100%, var(--_row-size));
        }

        .row-size {
          block-size: 0;
          inline-size: var(--_row-size, 0);
          max-inline-size: 100%;
        }

        :host([appearance='card-group']) .input-group {
          grid-auto-flow: column;
          grid-auto-columns: minmax(
            var(--c-radio-card-min-size),
            var(--c-radio-card-max-size)
          );
          justify-content: start;
          align-items: start;
          gap: 0;
        }

        :host([appearance='cards']) .input-group,
        :host([appearance='card-group'][data-wrapped]) .input-group {
          grid-auto-flow: row;
          grid-template-columns: repeat(
            auto-fill,
            minmax(var(--c-radio-card-min-size), 1fr)
          );
          align-items: start;
          gap: var(--c-spacing-md) var(--c-spacing-sm);
        }
      `]}};D([j({reflect:!0})],Wl.prototype,`appearance`,void 0),customElements.get(`craft-radio-group`)||customElements.define(`craft-radio-group`,Wl);var Gl=class extends Yt(M){constructor(...e){super(...e),this._syncIconOnly=()=>{let e=this.querySelector(`:scope > [slot="label"]`);this.toggleAttribute(`data-icon-only`,!e?.textContent?.trim())}}get slots(){return{...super.slots,input:()=>{let e=document.createElement(`input`);return e.type=`radio`,e}}}render(){return O`<slot name="input"></slot>
      <div class="choice-field__icon" part="icon">
        <slot name="icon"></slot>
      </div>
      <div class="choice-field__label">
        <slot name="label"></slot>
      </div>
      <small class="choice-field__help-text">
        <slot name="help-text"></slot>
      </small>`}static get styles(){return[...qt,k`
        /*
         * Match the checkbox's gaps: space between the input and its label, but
         * none between rows, since the (often empty) help text wraps onto its own
         */
        :host {
          gap: 0 var(--c-spacing-md);
        }

        /* Without a box of its own, an empty icon slot takes up no space. */
        .choice-field__icon {
          display: contents;
        }

        :host([data-card]) {
          --_radius: var(--c-radius-lg);
          --_padding: calc(var(--c-spacing) * 3);
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          justify-items: center;
          align-content: start;
          gap: var(--c-spacing-xs);
          min-inline-size: var(--c-radio-card-min-size);
          text-align: center;
        }

        :host([data-card]) .choice-field__icon {
          display: grid;
          place-items: center;
          box-sizing: border-box;
          inline-size: 100%;
          padding: var(--_padding);
          border: 1px solid var(--c-form-control-border-color);
          background-color: transparent;
        }

        :host([data-card]:not([data-card-start])) {
          margin-inline-start: -1px;
        }

        :host([data-card]:not([data-card-start])) .choice-field__icon {
          border-inline-start-color: var(--c-color-neutral-border-quiet);
        }

        :host([data-card]:not([data-card-end])) .choice-field__icon {
          border-inline-end-color: var(--c-color-neutral-border-quiet);
        }

        :host([data-card][data-card-start]) .choice-field__icon {
          border-start-start-radius: var(--_radius);
          border-end-start-radius: var(--_radius);
        }

        :host([data-card][data-card-end]) .choice-field__icon {
          border-start-end-radius: var(--_radius);
          border-end-end-radius: var(--_radius);
        }

        :host([data-card]) .choice-field__label {
          font-size: var(--c-text-sm);
          color: var(--c-text-quiet);
        }

        :host([data-card]) .choice-field__help-text {
          display: none;
        }

        @media (hover: hover) {
          :host([data-card]:not([checked]):not([disabled]):hover) {
            z-index: 1;
          }

          :host([data-card]:not([checked]):not([disabled]):hover)
            .choice-field__icon {
            background-color: var(--c-color-neutral-fill-quiet);
          }
        }

        :host([data-card][checked]) {
          z-index: 1;
        }

        :host([data-card][checked]) .choice-field__icon {
          padding: calc(var(--_padding) - 1px);
          border: 2px solid var(--c-color-accent-border-normal);
          background-color: var(--c-color-accent-fill-quiet);
        }

        :host([data-card][checked]) .choice-field__label {
          color: var(--c-text-default);
          font-weight: bold;
        }

        :host([data-card][focused-visible]) {
          z-index: 2;
        }

        :host([data-card][focused-visible]) .choice-field__icon {
          outline: var(--c-focus-outline-width) var(--c-focus-outline-style)
            var(--c-color-focus-outline);
          outline-offset: 1px;
        }

        :host([data-card][disabled]) {
          opacity: 0.5;
        }

        @media (forced-colors: active) {
          :host([data-card]) .choice-field__icon {
            border-color: ButtonBorder;
          }

          :host([data-card][checked]) .choice-field__icon {
            border-color: Highlight;
          }

          :host([data-card][checked]) .choice-field__label {
            color: CanvasText;
          }
        }

        :host([data-button]) {
          --_radius: var(--c-button-radius, var(--c-form-control-radius));
          position: relative;
          display: inline-flex;
          flex-wrap: nowrap;
          align-items: center;
          justify-content: center;
          gap: 0;
          box-sizing: border-box;
          min-height: var(--c-size-control-md);
          min-width: var(--c-size-control-md);
          padding-inline: var(--c-form-control-spacing-inline);
          border: 1px solid var(--c-form-control-border-color);
          border-radius: 0;
          background-color: transparent;
          color: var(--c-color-neutral-on-quiet);
          white-space: nowrap;
        }

        :host([data-button]:not([data-button-start])) {
          margin-inline-start: -1px;
          border-inline-start-color: var(--c-color-neutral-border-quiet);
        }

        :host([data-button]:not([data-button-end])) {
          border-inline-end-color: var(--c-color-neutral-border-quiet);
        }

        :host([data-button][data-button-start]) {
          border-start-start-radius: var(--_radius);
          border-end-start-radius: var(--_radius);
        }

        :host([data-button][data-button-end]) {
          border-start-end-radius: var(--_radius);
          border-end-end-radius: var(--_radius);
        }

        :host([data-button][data-icon-only]) {
          padding-inline: 0;
          aspect-ratio: 1;
        }

        :host([data-button]) .choice-field__help-text {
          display: none;
        }

        @media (hover: hover) {
          :host([data-button]:not([checked]):not([disabled]):hover) {
            z-index: 1;
            background-color: color-mix(
              in oklab,
              var(--c-color-neutral-fill-quiet),
              var(--c-color-mix-hover)
            );
          }
        }

        :host([data-button][checked]) {
          z-index: 1;
          background-color: var(--c-color-neutral-fill-loud);
          border-color: var(--c-color-neutral-border-loud);
          color: var(--c-color-neutral-on-loud);
        }

        :host([data-button][focused-visible]) {
          z-index: 2;
        }

        :host([data-button][disabled]) {
          opacity: 0.5;
        }

        @media (forced-colors: active) {
          :host([data-button]) {
            border-color: ButtonBorder;
          }

          :host([data-button][checked]) {
            background-color: Highlight;
            border-color: Highlight;
            color: HighlightText;
          }
        }
      `]}firstUpdated(e){super.firstUpdated(e),this.shadowRoot?.querySelector(`slot[name="label"]`)?.addEventListener(`slotchange`,this._syncIconOnly),this._syncIconOnly()}};customElements.get(`craft-radio`)||customElements.define(`craft-radio`,Gl);var Kl=k`
  :host {
    ${re}
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--c-spacing-sm);
    cursor: pointer;
    padding-block: 0;
    padding-inline: var(--c-input-spacing-inline)
      calc(var(--c-input-spacing-inline) - var(--_input-border-width));
    font: inherit;
    overflow: clip;
  }

  /* The usual focus ring, standing off the control. Contexts that inset
     rings, such as table cells, do so through the same properties. */
  :host(:focus-visible:not([disabled])) {
    outline: var(--c-focus-outline-width) var(--c-focus-outline-style)
      var(--c-color-focus-outline);
    outline-offset: var(--c-focus-outline-offset);
  }

  :host(:hover) {
    background-color: color-mix(
      in oklab,
      var(--c-input-fill, var(--c-form-control-fill)),
      var(--c-color-mix-hover)
    );
  }

  :host(:active) {
    background-color: color-mix(
      in oklab,
      var(--c-input-fill, var(--c-form-control-fill)),
      var(--c-color-mix-active)
    );
  }

  :host([disabled]) {
    cursor: not-allowed;
    opacity: 0.5;
    background-color: var(--c-input-fill, var(--c-form-control-fill));
    color: inherit;
  }

  :host([plain]) {
    justify-content: center;
    inline-size: var(--c-input-height, var(--c-size-control-md));
    padding-inline: 0;
    border-color: transparent;
    background-color: transparent;
    box-shadow: none;
  }

  :host([plain]:focus-visible:not([disabled])) {
    outline-offset: calc(var(--c-focus-outline-width) * -1);
  }

  :host([plain]:hover),
  :host([plain][aria-expanded='true']) {
    background-color: color-mix(
      in oklab,
      var(--c-color-neutral-fill-quiet),
      var(--c-color-mix-hover)
    );
  }

  :host([plain]:active) {
    background-color: color-mix(
      in oklab,
      var(--c-color-neutral-fill-quiet),
      var(--c-color-mix-active)
    );
  }

  :host([plain][disabled]) {
    background-color: transparent;
  }

  :host([plain]) #content-wrapper {
    display: flex;
    flex: none;
  }

  #content-wrapper {
    position: relative;
    pointer-events: none;
    flex: 1 1 auto;
    /* Clipped for the ellipsis, but with room for the ring and shadow of
       content at its edges, such as a selected color's swatch. */
    overflow: clip;
    overflow-clip-margin: 2px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .indicator {
    flex: 0 0 auto;
  }
`,ql=class extends M{constructor(...e){super(...e),this.singleOption=!1,this.disabled=!1,this.plain=!1}render(){return O`<div id="content-wrapper"><slot></slot></div>
      ${this.singleOption||this.plain?``:O`<craft-icon
              class="indicator"
              name="chevron-down"
            ></craft-icon>`}`}};ql.styles=Kl,D([j({type:Boolean,attribute:`single-option`,reflect:!0})],ql.prototype,`singleOption`,void 0),D([j({type:Boolean,reflect:!0})],ql.prototype,`disabled`,void 0),D([j({type:Boolean,reflect:!0})],ql.prototype,`plain`,void 0),customElements.get(`craft-select-invoker`)||customElements.define(`craft-select-invoker`,ql);var Jl=k`
  ${se}

  :host {
    width: 100%;
  }

  :host([small]) .input-group__input {
    --c-input-height: var(--c-size-control-sm);
  }

  .input-group__input {
    ${ne}
  }

  /* The dropdown sets the field's width as an inline min-width, which wins over this cap on wider fields */
  #overlay-content-node-wrapper {
    max-inline-size: min(calc(360rem / 16), calc(100vw - var(--c-spacing-lg)));
  }

  [role='listbox'] {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--c-spacing-xs);
    border: 1px solid var(--c-color-neutral-border-quiet);
    border-radius: var(--c-radius-md);
    background-color: var(--c-surface-overlay);
    box-shadow: var(--c-shadow-overlay);
    padding: var(--c-spacing-sm);
    max-height: calc(var(--c-spacing) * 60);
    overflow: auto;
    scrollbar-width: thin;
  }
`,Yl=new WeakMap,Xl=new WeakMap,Zl=new WeakMap,Ql=new WeakMap,$l=new WeakMap,eu=new WeakMap,tu=new WeakMap,G=new WeakSet,nu=new WeakMap,ru=new WeakMap,iu=new WeakMap,au=new WeakMap,ou=new WeakMap,su=new WeakMap,cu=new WeakMap,lu=new WeakMap,uu=class extends Hr(oe(M)){get value(){return I(Yl,this)}set value(e){let t=I(Yl,this);L(Yl,this,e==null?``:String(e)),R(G,this,yu).call(this),this.requestUpdate(`value`,t)}constructor(){super(),F(this,G),this.small=!1,this.required=!1,this.invalid=!1,this.open=!1,z(this,Yl,``),z(this,Xl,``),z(this,Zl,!1),z(this,Ql,!1),z(this,$l,new $r),z(this,eu,new MutationObserver(e=>{let t=e=>e===this._control||!!this._control?.contains(e)||!!(e instanceof Element?e:e.parentElement)?.closest(`[slot="form-value"]`);e.some(e=>!t(e.target))&&R(G,this,vu).call(this)})),z(this,tu,new Kr(()=>{let e=this.renderRoot.querySelector(`.overlay-layer`),t=du.call(R(G,this)),n=this._control;return e&&t&&n?{layer:e,pane:t,reference:n}:void 0})),z(this,nu,e=>{let t=e.target;if(I(Ql,this)||t.parentElement!==this||t.localName!==`craft-option`||!t.selected)return;let n=I(Yl,this);L(Yl,this,t.value),R(G,this,yu).call(this),this.requestUpdate(`value`,n)}),z(this,ru,e=>{e.composedPath().includes(this)||(_(e,this),this.open=!1)}),z(this,iu,e=>{e.relatedTarget instanceof Node&&this.contains(e.relatedTarget)||(this.open=!1)}),z(this,au,()=>{this.open?this.open=!1:R(G,this,wu).call(this)}),z(this,ou,void 0),z(this,su,e=>{if(gu.call(R(G,this))||e.isComposing)return;if(this.open){R(G,this,Eu).call(this,e);return}switch(e.key){case`Enter`:case` `:case`ArrowDown`:case`ArrowUp`:e.preventDefault(),e.repeat||R(G,this,wu).call(this);return}let t=I($l,this).match(e,pu.call(R(G,this)),mu.call(R(G,this)));t&&(e.preventDefault(),R(G,this,bu).call(this,t))}),z(this,cu,e=>{let t=e.target?.closest(`craft-option`);!t||t.disabled||gu.call(R(G,this))||(R(G,this,bu).call(this,t),this.open=!1,this._control?.focus())}),z(this,lu,ae(`listbox`)),this.addEventListener(`craft-selected-change`,I(nu,this))}get slots(){return{...super.slots,input:()=>document.createElement(`craft-select-invoker`)}}get _control(){return super._control}get _selectsFirstOption(){return!0}get _plainInvoker(){return!1}connectedCallback(){super.connectedCallback();let e=this._control;e&&!e.hasAttribute(`role`)&&(e.addEventListener(`keydown`,I(su,this)),e.addEventListener(`click`,I(au,this)),e.addEventListener(`focusout`,I(iu,this))),I(eu,this).observe(this,{childList:!0,subtree:!0,characterData:!0}),R(G,this,vu).call(this)}disconnectedCallback(){I(eu,this).disconnect(),I(tu,this).hide(),document.removeEventListener(`pointerdown`,I(ru,this)),I($l,this).reset(),super.disconnectedCallback()}_formValue(){return I(Yl,this)}formResetCallback(){this.value=I(Xl,this),this._syncFormValue()}_selectedTemplate(e){return e?[...e.childNodes].map(e=>e.cloneNode(!0)):A}updated(e){super.updated(e),e.has(`open`)&&R(G,this,Cu).call(this),(e.has(`disabled`)||e.has(`_formDisabled`)||e.has(`readOnly`)||e.has(`invalid`)||e.has(`required`)||e.has(`open`))&&R(G,this,xu).call(this),(e.has(`name`)||e.has(`disabled`))&&this._syncFormValue(),this.open&&I(tu,this).update()}focus(e){this._control?.focus(e)}_inputGroupInputTemplate(){return O`
      <div class="input-group__input">
        <slot name="input"></slot>
        <div class="overlay-layer" role="none" popover="manual">
          <div id="overlay-content-node-wrapper">
            <div
              id=${I(lu,this)}
              role="listbox"
              aria-label=${R(G,this,Ou).call(this)}
              @mousedown=${e=>e.preventDefault()}
              @click=${I(cu,this)}
            >
              <slot></slot>
            </div>
          </div>
        </div>
      </div>
    `}};function du(){return this.renderRoot.querySelector(`#overlay-content-node-wrapper`)}function fu(){return[...this.querySelectorAll(`:scope > craft-option`)].filter(e=>e instanceof Pr)}function pu(){return fu.call(R(G,this)).filter(e=>!e.hidden)}function mu(){return fu.call(R(G,this)).find(e=>e.selected)}function hu(){return this.disabled||this._formDisabled}function gu(){return hu.call(R(G,this))||this.readOnly||_u.call(R(G,this))}function _u(){return fu.call(R(G,this)).length===1}function vu({waited:e=!1}={}){if(!e&&[...this.querySelectorAll(`:scope > craft-option`)].some(e=>!(e instanceof Pr))){customElements.whenDefined(`craft-option`).then(()=>queueMicrotask(()=>R(G,this,vu).call(this,{waited:!0})));return}if(I(Yl,this)===``){let e=mu.call(R(G,this));e&&L(Yl,this,e.value)}R(G,this,yu).call(this,{fallBackToFirst:!0}),!I(Zl,this)&&fu.call(R(G,this)).length&&(L(Xl,this,I(Yl,this)),L(Zl,this,!0));let t=I(ou,this);t&&!fu.call(R(G,this)).includes(t)&&R(G,this,Tu).call(this,fu.call(R(G,this)).find(e=>e.value===t.value&&!e.disabled)),R(G,this,xu).call(this),this._syncFormValue(),this.requestUpdate(),this.updateComplete.then(()=>R(G,this,Su).call(this))}function yu({fallBackToFirst:e=!1}={}){let t=fu.call(R(G,this)),n=t.find(e=>e.value===I(Yl,this));!n&&e&&this._selectsFirstOption&&(n=t.find(e=>!e.disabled),n&&L(Yl,this,n.value)),L(Ql,this,!0);try{for(let e of t)e.selected=e===n}finally{L(Ql,this,!1)}R(G,this,xu).call(this),this._syncFormValue()}function bu(e){e.disabled||e.value===I(Yl,this)||(this.value=e.value,Gt(this),Kt(this))}function xu(){let e=this._control;if(!e)return;let t=mu.call(R(G,this)),n=_u.call(R(G,this));e.id||=this._inputId,e.singleOption=n,e.plain=this._plainInvoker,e.disabled=hu.call(R(G,this)),Se(this._selectedTemplate(t),e),e.setAttribute(`role`,`combobox`),n?(e.removeAttribute(`aria-haspopup`),e.removeAttribute(`aria-expanded`),e.removeAttribute(`aria-activedescendant`)):(e.setAttribute(`aria-haspopup`,`listbox`),e.setAttribute(`aria-expanded`,String(this.open))),e.tabIndex=hu.call(R(G,this))?-1:0,hu.call(R(G,this))?e.setAttribute(`aria-disabled`,`true`):e.removeAttribute(`aria-disabled`),this.readOnly||n?e.setAttribute(`aria-readonly`,`true`):e.removeAttribute(`aria-readonly`),this.invalid?e.setAttribute(`aria-invalid`,`true`):e.removeAttribute(`aria-invalid`),this.required&&!n?e.setAttribute(`aria-required`,`true`):e.removeAttribute(`aria-required`)}function Su(){let e=this.renderRoot.querySelector(`.overlay-layer`),t=du.call(R(G,this)),n=this._control;if(!e||!t||!n||this.open)return;if(this._plainInvoker){n.style.removeProperty(`min-width`);return}e.style.visibility=`hidden`,e.setAttribute(`data-open`,``),t.style.minWidth=`auto`;let r=t.getBoundingClientRect().width;e.removeAttribute(`data-open`),e.style.removeProperty(`visibility`),r>0&&(n.style.minWidth=`min(${r}px, 100%)`)}function Cu(){let e=this._control;if(this.open&&!gu.call(R(G,this))){I($l,this).reset(),I(tu,this).show(),document.addEventListener(`pointerdown`,I(ru,this));let e=mu.call(R(G,this));R(G,this,Tu).call(this,e?.hidden?void 0:e)}else I(tu,this).hide(),document.removeEventListener(`pointerdown`,I(ru,this)),R(G,this,Tu).call(this,void 0),I($l,this).reset(),e?.removeAttribute(`aria-activedescendant`)}function wu(){gu.call(R(G,this))||(this.open=!0)}function Tu(e){L(ou,this,e),Yr(fu.call(R(G,this)),e,this._control,{scroll:this.open})}function Eu(e){let t=pu.call(R(G,this));switch(e.key){case`ArrowDown`:case`ArrowUp`:e.preventDefault(),R(G,this,Tu).call(this,Xr(t,I(ou,this),e.key===`ArrowDown`?1:-1,{wrap:!1,skipDisabled:!0}));return;case`Home`:case`End`:{e.preventDefault();let n=t.filter(e=>!e.disabled);R(G,this,Tu).call(this,e.key===`Home`?n[0]:n.at(-1));return}case`Enter`:e.preventDefault(),R(G,this,Du).call(this);return;case` `:if(!I($l,this).typing){e.preventDefault(),R(G,this,Du).call(this);return}break;case`Escape`:e.preventDefault(),s(e),this.open=!1;return;case`Tab`:R(G,this,Du).call(this);return}let n=I($l,this).match(e,t,I(ou,this));n&&(e.preventDefault(),R(G,this,Tu).call(this,n))}function Du(){I(ou,this)&&R(G,this,bu).call(this,I(ou,this)),this.open=!1}function Ou(){return this._labelNode?.textContent?.trim()||this.label}uu.styles=[T,ye,Jl],D([j({reflect:!0,type:Boolean})],uu.prototype,`small`,void 0),D([j({type:Boolean})],uu.prototype,`required`,void 0),D([j({type:Boolean,reflect:!0})],uu.prototype,`invalid`,void 0),D([j({type:Boolean,reflect:!0})],uu.prototype,`open`,void 0),D([j()],uu.prototype,`value`,null),customElements.get(`craft-select-rich`)||customElements.define(`craft-select-rich`,uu);var ku=k`
  :host {
    display: block;
  }

  :host([swatch-only]) {
    display: inline-block;
    width: auto;
  }

  :host([swatch-only]) .input-group__input ::slotted(.form-control) {
    flex: none;
  }

  @media (forced-colors: active) {
    :host([swatch-only]) {
      --_swatch-only-edge: CanvasText;
    }
  }
`;function Au(e){return e.charAt(0).toUpperCase()+e.slice(1)}function ju(e){return e.startsWith(`#`)}var Mu=new WeakMap,Nu=new WeakSet,Pu=class extends uu{constructor(...e){super(...e),F(this,Nu),this.allowTransparent=!1,this.blankLabel=null,this.allowCustom=!1,this.swatchOnly=!1,this.colors=[...We],this.labels={},z(this,Mu,[])}_swatchTemplate(e,t=this._swatchBorder(e)){if(e===`__custom__`)return O`<span
        class="select-color__swatch"
        style="flex:0 0 auto;inline-size:1rem;block-size:1rem;"
        aria-hidden="true"
      ></span>`;let n=e===`__blank__`||e===`transparent`,r=`flex:0 0 auto;inline-size:1rem;block-size:1rem;border-radius:var(--c-radius-full);box-shadow:${[`0 0 0 1px var(--c-select-color-swatch-ring, transparent)`,`0 1px 1px rgb(0 0 0 / 20%)`,`inset 0 0 0 1px ${t}`].join(`, `)};`,i=`var(--c-select-color-swatch-checker, rgb(0 0 0 / 15%))`,a=`background:linear-gradient(45deg, ${i} 25%, transparent 25%),linear-gradient(-45deg, ${i} 25%, transparent 25%),linear-gradient(45deg, transparent 75%, ${i} 75%),linear-gradient(-45deg, transparent 75%, ${i} 75%);background-position:0 0, 0 0.25rem, 0.25rem -0.25rem, -0.25rem 0;background-size:0.5rem 0.5rem;`,o=ju(e)?e:e===`white`?`var(--c-surface-white)`:`var(--c-color-${e}-fill-quiet)`,s=n?r+a:e===``?r:r+`background-color:${o};`;return O`<span
      class="select-color__swatch"
      style="${s}"
      aria-hidden="true"
    ></span>`}_swatchBorder(e){if(ju(e)||e===`transparent`||e===``)return this._swatchBorder(`__blank__`);switch(e){case`__blank__`:return`var(--c-select-color-swatch-edge, rgb(0 0 0 / 15%))`;case`black`:return`color-mix(in srgb, var(--c-color-black-on-quiet), transparent 80%)`;case`white`:return`var(--c-table-border-color)`;default:return`var(--c-color-${e}-border-quiet)`}}_optionTemplate(e,t){return O`<craft-option .value=${e}>
      <span
        class="select-color__option"
        style="display:flex;align-items:center;gap:var(--c-spacing-sm);"
      >
        ${this._swatchTemplate(e)}
        <span class="select-color__label" style="white-space:nowrap;"
          >${t}</span
        >
      </span>
    </craft-option>`}get _selectsFirstOption(){return!1}get _plainInvoker(){return this.swatchOnly}_selectedTemplate(e){if(!this.swatchOnly)return super._selectedTemplate(e);let t=e?.value===`__custom__`?``:e?.value??``;return O`<span style="display:flex;forced-color-adjust:none;"
        >${this._swatchTemplate(t,`var(--_swatch-only-edge, var(--c-color-neutral-border-normal))`)}</span
      ><span class="sr-only">${e?.textContent?.trim()??``}</span>`}connectedCallback(){R(Nu,this,Fu).call(this),super.connectedCallback()}updated(e){super.updated(e),(e.has(`colors`)||e.has(`labels`)||e.has(`allowTransparent`)||e.has(`blankLabel`)||e.has(`allowCustom`)||e.has(`swatchOnly`))&&R(Nu,this,Fu).call(this)}};function Fu(){let e=document.createElement(`div`);Se(O`${this.allowTransparent?this._optionTemplate(`__blank__`,this.blankLabel??P(`Transparent`)):A}${this.colors.map(e=>this._optionTemplate(e,this.labels[e]??(ju(e)?e:P(Au(e)))))}${this.allowCustom?this._optionTemplate(`__custom__`,P(`Custom…`)):A}`,e);for(let e of I(Mu,this))e.remove();L(Mu,this,[...e.children]),this.append(...I(Mu,this))}Pu.styles=[...uu.styles,ku],D([j({type:Boolean,reflect:!0,attribute:`allow-transparent`})],Pu.prototype,`allowTransparent`,void 0),D([j({attribute:`blank-label`})],Pu.prototype,`blankLabel`,void 0),D([j({type:Boolean,reflect:!0,attribute:`allow-custom`})],Pu.prototype,`allowCustom`,void 0),D([j({type:Boolean,reflect:!0,attribute:`swatch-only`})],Pu.prototype,`swatchOnly`,void 0),D([j({type:Array})],Pu.prototype,`colors`,void 0),D([j({type:Object})],Pu.prototype,`labels`,void 0),customElements.get(`craft-select-color`)||customElements.define(`craft-select-color`,Pu);var Iu=k`
  ${se}

  :host {
    width: 100%;
  }

  :host([small]) .input-group__input {
    --c-input-height: var(--c-size-control-sm);
  }

  ::slotted(.form-control) {
    ${re}
  }

  .input-group__input {
    ${ne}
  }

  .indicator {
    position: absolute;
    inset-block-start: 50%;
    inset-inline-end: var(--c-input-spacing-inline);
    transform: translateY(-50%);
    width: 1em;
    height: 1em;
  }
`,Lu=class extends pe(M){constructor(...e){super(...e),this.small=!1}get _control(){return super._control}_inputGroupInputTemplate(){return O`
      <div class="input-group__input">
        <slot name="input"></slot>
        <craft-icon class="indicator" name="chevron-down"></craft-icon>
      </div>
    `}};Lu.styles=[T,Iu],D([j({reflect:!0,type:Boolean})],Lu.prototype,`small`,void 0),customElements.get(`craft-select`)||customElements.define(`craft-select`,Lu);function Ru(e){return k`
    ${e} {
      position: relative;
      isolation: isolate;
    }

    ${e}::before, ${e}::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: -1;
      box-sizing: border-box;
      border: 1px solid;
      border-radius: var(--c-radius-sm);
    }

    ${e}::before {
      clip-path: inset(0 calc(100% - var(--_split)) 0 0);
    }

    ${e}::after {
      clip-path: inset(0 0 0 var(--_split));
    }

    :host(:dir(rtl)) ${e}::before {
      clip-path: inset(0 0 0 calc(100% - var(--_split)));
    }

    :host(:dir(rtl)) ${e}::after {
      clip-path: inset(0 var(--_split) 0 0);
    }
  `}var zu=k`
  content: '';
  position: absolute;
  inset-block: 1px;
  inset-inline-end: 0;
  inline-size: 1px;
  background-color: var(--_divider);
`,Bu=k`
  :host {
    display: inline-flex;
  }

  /* The ring goes around the current segment; !important beats the global ring. */
  :host(:focus-visible) {
    outline: none !important;
  }

  .slide-picker {
    --_segment-height: var(--c-slide-picker-segment-height, 1rem);
    --_segment-width: var(--c-slide-picker-segment-width, calc(8rem / 16));
    --_segment-border: var(--c-color-neutral-border-normal);
    --_segment-active-border: var(--c-color-accent-border-loud);
    --_segment-divider: var(--c-color-accent-fill-quiet);
    --_segment-preview-border: var(--c-color-accent-border-loud);
    --_segment-fill: var(--c-slide-picker-segment-fill, transparent);
    --_segment-active-fill: var(
      --c-slide-picker-segment-active-fill,
      var(--c-color-accent-fill-loud)
    );
    --_segment-hover-fill: var(
      --c-slide-picker-segment-hover-fill,
      var(--c-color-accent-fill-quiet)
    );
    display: inline-flex;
    align-items: center;
    min-height: max(var(--_segment-height), var(--touch-target-size));
    outline: none;
  }

  ${Ru(Ce(`.slide-picker__track`))}

  .slide-picker__track {
    --_split: calc(
      min(var(--_filled), 1) * 1px + var(--_filled) *
        (var(--_segment-width) + 1px)
    );
    display: inline-flex;
  }

  .slide-picker__track::before {
    border-color: var(--_segment-active-border);
    background-color: var(--_segment-active-fill);
  }

  .slide-picker__track::after {
    border-color: var(--_segment-border);
    background-color: var(--_segment-fill);
  }

  .slide-picker__segment {
    position: relative;
    inline-size: calc(var(--_segment-width) + 1px);
    block-size: calc(var(--_segment-height) + 2px);
    cursor: pointer;
  }

  .slide-picker__segment:first-child {
    inline-size: calc(var(--_segment-width) + 2px);
  }

  .slide-picker__segment:not(:last-child)::after {
    --_divider: var(--_segment-border);
    ${zu}
  }

  .slide-picker__segment.is-active:not(:last-child)::after {
    --_divider: var(--_segment-divider);
  }

  .slide-picker__segment.is-last-active:not(:last-child)::after {
    --_divider: var(--_segment-active-border);
  }

  .slide-picker.is-previewing .slide-picker__track::before {
    border-width: 2px;
    border-color: var(--_segment-preview-border);
    background-color: var(--_segment-hover-fill);
  }

  .slide-picker.is-previewing .slide-picker__track::after {
    background-color: transparent;
  }

  .slide-picker.is-previewing .slide-picker__segment:not(:last-child)::after {
    --_divider: var(--_segment-border);
  }

  .slide-picker.is-previewing
    .slide-picker__segment.is-previewed:not(:last-child)::after {
    --_divider: var(--_segment-preview-border);
    inline-size: 2px;
  }

  :host(:focus-visible) .slide-picker__segment.is-last-active {
    outline: var(--c-focus-outline-width) solid var(--c-color-focus-outline);
    outline-offset: var(--c-focus-outline-offset);
    z-index: 1;
  }

  :host([readonly]) .slide-picker__segment {
    cursor: default;
  }

  @media (forced-colors: active) {
    .slide-picker__track::before {
      border-color: Highlight;
      background-color: Highlight;
    }

    .slide-picker__track::after {
      border-color: ButtonBorder;
      background-color: Canvas;
    }

    /* Forced colors would recolor the dividers to vanish on Highlight. */
    .slide-picker__segment:not(:last-child)::after {
      forced-color-adjust: none;
      --_divider: ButtonBorder;
    }

    .slide-picker__segment.is-active:not(:last-child)::after {
      --_divider: Canvas;
    }

    .slide-picker__segment.is-last-active:not(:last-child)::after {
      --_divider: Highlight;
    }

    .slide-picker.is-previewing .slide-picker__track::before {
      border-color: Highlight;
      background-color: Canvas;
    }

    .slide-picker.is-previewing .slide-picker__segment:not(:last-child)::after {
      --_divider: ButtonBorder;
    }

    .slide-picker.is-previewing
      .slide-picker__segment.is-previewed:not(:last-child)::after {
      --_divider: Highlight;
    }
  }
`,Vu=new WeakMap,Hu=new WeakMap,Uu=new WeakSet,Wu=new WeakMap,Gu=new WeakMap,Ku=class extends M{constructor(){super(),F(this,Uu),this.min=0,this.max=100,this.step=10,this.value=``,this.disabled=!1,this.readOnly=!1,this.valueText=String,this.preview=null,z(this,Vu,null),z(this,Hu,new ResizeObserver(([e])=>{e&&e.contentRect.width===0&&I(Wu,this).call(this)})),z(this,Wu,()=>{L(Vu,this,null),this.preview=null}),z(this,Gu,e=>{if(!Yu.call(R(Uu,this)))return;let t=R(Uu,this,Qu).call(this)?-this.step:this.step,n={ArrowUp:Xu.call(R(Uu,this))+this.step,ArrowDown:Xu.call(R(Uu,this))-this.step,ArrowRight:Xu.call(R(Uu,this))+t,ArrowLeft:Xu.call(R(Uu,this))-t,Home:this.min,End:this.max};e.key in n&&(e.preventDefault(),R(Uu,this,$u).call(this,n[e.key]))}),this.addEventListener(`keydown`,I(Gu,this))}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`slider`),I(Hu,this).observe(this)}disconnectedCallback(){super.disconnectedCallback(),I(Hu,this).disconnect(),I(Wu,this).call(this)}updated(e){super.updated(e),this.setAttribute(`aria-valuemin`,String(this.min)),this.setAttribute(`aria-valuemax`,String(this.max)),this.setAttribute(`aria-valuenow`,String(Xu.call(R(Uu,this)))),this.setAttribute(`aria-valuetext`,this.valueText(Xu.call(R(Uu,this)))),this.setAttribute(`aria-readonly`,String(this.readOnly)),this.setAttribute(`aria-disabled`,String(this.disabled)),e.has(`disabled`)&&(this.tabIndex=this.disabled?-1:0)}render(){let e=Yu.call(R(Uu,this))?this.preview:null,t=R(Uu,this,Zu).call(this),n=e??Xu.call(R(Uu,this)),r=t.filter(e=>e<=n).length;return O`
      <div
        class=${i({"slide-picker":!0,"is-previewing":e!==null})}
        @pointerleave=${I(Wu,this)}
      >
        <span class="slide-picker__track" style="--_filled: ${r}">
          ${t.map(t=>O`
              <span
                class=${i({"slide-picker__segment":!0,"is-active":t<=Xu.call(R(Uu,this)),"is-last-active":t===Xu.call(R(Uu,this)),"is-previewed":e!==null&&t<=e})}
                aria-hidden="true"
                @pointerenter=${e=>R(Uu,this,qu).call(this,e,t)}
                @click=${()=>R(Uu,this,Ju).call(this,t)}
                title=${this.valueText(t)}
                >${A}</span
              >
            `)}
        </span>
      </div>
    `}};function qu(e,t){e.pointerType!==`touch`&&t!==I(Vu,this)&&(L(Vu,this,null),this.preview=t)}function Ju(e){R(Uu,this,$u).call(this,e),L(Vu,this,e),this.preview=null}function Yu(){return!this.readOnly&&!this.disabled}function Xu(){return this.value===``?this.min:Number(this.value)}function Zu(){let{min:e,max:t,step:n}=this;if(n<=0||t<e)throw Error(`Invalid craft-slide-picker range configuration.`);let r=(t-e)/n;if(!Number.isInteger(r))throw Error(`Invalid craft-slide-picker step configuration for the provided range.`);return Array.from({length:r+1},(t,r)=>e+r*n)}function Qu(){return(this.closest(`[dir]`)?.getAttribute(`dir`)??document.documentElement.getAttribute(`dir`))?.toLowerCase()===`rtl`}function $u(e){let t=Math.min(Math.max(e,this.min),this.max);Yu.call(R(Uu,this))&&t!==Xu.call(R(Uu,this))&&(this.value=String(t),this.dispatchEvent(new Event(`input`)))}Ku.styles=[Bu],D([j({type:Number})],Ku.prototype,`min`,void 0),D([j({type:Number})],Ku.prototype,`max`,void 0),D([j({type:Number})],Ku.prototype,`step`,void 0),D([j()],Ku.prototype,`value`,void 0),D([j({type:Boolean,reflect:!0})],Ku.prototype,`disabled`,void 0),D([j({type:Boolean,reflect:!0,attribute:`readonly`})],Ku.prototype,`readOnly`,void 0),D([j({attribute:!1})],Ku.prototype,`valueText`,void 0),D([N()],Ku.prototype,`preview`,void 0),customElements.get(`craft-slide-picker-slider`)||customElements.define(`craft-slide-picker-slider`,Ku);var ed=k`
  :host {
    display: block;
  }
`,td=new WeakMap,nd=new WeakSet,rd=new WeakMap,id=class extends Hr(oe(M)){constructor(...e){super(...e),F(this,nd),this.value=0,this.min=0,this.max=100,this.step=10,this.valueUnit=``,z(this,td,void 0),z(this,rd,e=>{e.stopPropagation(),this.value=Number(e.target.value),this._syncFormValue(),Gt(this),Kt(this)})}get slots(){return{...super.slots,input:()=>document.createElement(`craft-slide-picker-slider`)}}connectedCallback(){super.connectedCallback(),I(td,this)??L(td,this,R(nd,this,od).call(this,this.value)),ad.call(R(nd,this))?.addEventListener(`input`,I(rd,this))}disconnectedCallback(){ad.call(R(nd,this))?.removeEventListener(`input`,I(rd,this)),super.disconnectedCallback()}_formValue(){return String(this.value)}formResetCallback(){this.value=I(td,this)??this.min}willUpdate(e){super.willUpdate(e);let t=R(nd,this,od).call(this,this.value);t!==this.value&&(this.value=t)}updated(e){super.updated(e);let t=ad.call(R(nd,this));t&&(t.min=this.min,t.max=this.max,t.step=this.step,t.value=String(this.value),t.readOnly=this.readOnly,t.disabled=this.disabled||this._formDisabled,t.valueText=e=>R(nd,this,sd).call(this,e))}focus(e){ad.call(R(nd,this))?.focus(e)}};function ad(){return this._control}function od(e){let{min:t,max:n,step:r}=this,i=t+Math.round((Math.min(Math.max(Number.isFinite(e)?e:t,t),n)-t)/r)*r;return Math.min(Math.max(i,t),n)}function sd(e){if(this.valueLabel)return this.valueLabel(e);let t=this.valueUnit.trim(),n=/^\p{L}/u.test(t)?` `:``;return t?`${e}${n}${t}`:`${e}`}id.styles=[T,ed],D([j({type:Number})],id.prototype,`value`,void 0),D([j({type:Number})],id.prototype,`min`,void 0),D([j({type:Number})],id.prototype,`max`,void 0),D([j({type:Number})],id.prototype,`step`,void 0),D([j({attribute:`value-unit`})],id.prototype,`valueUnit`,void 0),D([j({attribute:!1})],id.prototype,`valueLabel`,void 0),customElements.get(`craft-slide-picker`)||customElements.define(`craft-slide-picker`,id);var cd=k`
  :host {
    display: inline-flex;
  }

  :host([hidden]) {
    display: none;
  }

  ${Ru(Ce(`.segments`))}

  .segments {
    --_pitch: calc(9rem / 16);
    --_split: calc(
      min(var(--_filled), 1) * 1px + var(--_filled) * var(--_pitch)
    );
    display: inline-flex;
    pointer-events: none;
  }

  .segments::before {
    border-color: var(--c-color-neutral-border-loud);
    background-color: var(
      --c-slide-picker-segment-active-fill,
      color-mix(
        in oklab,
        var(--c-color-neutral-fill-loud),
        var(--c-color-neutral-fill-normal) 70%
      )
    );
  }

  .segments::after {
    border-color: var(--c-color-neutral-border-normal);
    background-color: var(
      --c-slide-picker-segment-fill,
      var(--c-color-neutral-fill-quiet)
    );
  }

  .segment {
    position: relative;
    inline-size: var(--_pitch);
    block-size: 1rem;
  }

  .segment:first-child {
    inline-size: calc(var(--_pitch) + 1px);
  }

  .segment:not(:last-child)::after {
    --_divider: var(--c-color-neutral-border-quiet);
    ${zu}
  }

  .segment.is-last-active:not(:last-child)::after {
    --_divider: var(--c-color-neutral-border-loud);
  }

  craft-popover::part(popup) {
    min-width: 0;
  }

  .content {
    display: grid;
    justify-items: center;
    gap: var(--c-spacing-xs);
    inline-size: min-content;
  }

  craft-slide-picker {
    --c-slide-picker-segment-width: calc(40rem / 16);
    --c-slide-picker-segment-height: calc(32rem / 16);
  }

  .label {
    font-size: var(--text-sm);
    text-align: center;
    overflow-wrap: break-word;
    text-box: trim-end cap alphabetic;
  }

  @supports not (text-box: trim-end cap alphabetic) {
    .label {
      margin-block-end: calc((1em - 1lh) / 2);
    }
  }

  @media (forced-colors: active) {
    .segments::before {
      border-color: Highlight;
      background-color: Highlight;
    }

    .segments::after {
      border-color: ButtonBorder;
      background-color: Canvas;
    }

    /* Forced colors would recolor the dividers to vanish on Highlight. */
    .segment:not(:last-child)::after {
      forced-color-adjust: none;
      --_divider: ButtonBorder;
    }

    .segment.is-active:not(:last-child)::after {
      --_divider: Canvas;
    }

    .segment.is-last-active:not(:last-child)::after {
      --_divider: Highlight;
    }
  }
`,ld=new WeakSet,ud=new WeakMap,dd=new WeakMap,fd=new WeakMap,pd=class extends Hr(M){constructor(...e){super(...e),F(this,ld),this.sliderLabel=``,this.itemLabel=``,this.value=0,this.min=0,this.max=100,this.step=10,this.valueUnit=``,this.readonly=!1,z(this,ud,()=>{this.renderRoot.querySelector(`craft-slide-picker`)?.focus()}),z(this,dd,e=>{e.stopPropagation()}),z(this,fd,e=>{e.stopPropagation(),this.value=e.target.value,Gt(this),Kt(this)})}_formValue(){return String(this.value)}_restoreFormValue(e){this.value=Number(e??this.min)}updated(e){super.updated(e);let t=this.renderRoot.querySelector(`craft-button`);t&&(t.disabled=this.disabled||this._formDisabled)}render(){let e=[];for(let t=this.min;t<=this.max;t+=this.step)e.push(t);let t=R(ld,this,md).call(this,this.value),n=e.filter(e=>e<=this.value).length;return O`
      <craft-popover placement="bottom">
        <craft-button
          id="invoker"
          slot="invoker"
          type="button"
          variant="plain"
          size="small"
          flush=${f(this.flush)}
          aria-describedby=${this.itemLabel?`item-label`:A}
        >
          <span
            class="segments"
            style="--_filled: ${n}"
            aria-hidden="true"
          >
            ${e.map(e=>O`<span
                  class=${i({segment:!0,"is-active":e<=this.value,"is-last-active":e===this.value})}
                ></span>`)}
          </span>
        </craft-button>
        <div class="content" slot="content-body">
          <craft-slide-picker
            labelled-by="slider-label"
            value-unit=${this.valueUnit}
            .valueLabel=${this.valueLabel}
            .min=${this.min}
            .max=${this.max}
            .step=${this.step}
            .value=${this.value}
            ?readonly=${this.readonly}
            @input=${I(dd,this)}
            @change=${I(fd,this)}
          ></craft-slide-picker>
          <span id="slider-label" class="label" @click=${I(ud,this)}
            >${this.sliderLabel}</span
          >
        </div>
      </craft-popover>
      <span id="item-label" hidden>${this.itemLabel}</span>
      <craft-tooltip for="invoker" invoker-relation="label"
        >${t}</craft-tooltip
      >
    `}};function md(e){if(this.valueLabel)return this.valueLabel(e);let t=this.valueUnit.trim(),n=/^\p{L}/u.test(t)?` `:``;return t?`${e}${n}${t}`:`${e}`}pd.styles=cd,D([j({attribute:`slider-label`})],pd.prototype,`sliderLabel`,void 0),D([j({attribute:`item-label`})],pd.prototype,`itemLabel`,void 0),D([j({type:Number})],pd.prototype,`value`,void 0),D([j({type:Number})],pd.prototype,`min`,void 0),D([j({type:Number})],pd.prototype,`max`,void 0),D([j({type:Number})],pd.prototype,`step`,void 0),D([j({attribute:`value-unit`})],pd.prototype,`valueUnit`,void 0),D([j({attribute:!1})],pd.prototype,`valueLabel`,void 0),D([j({type:Boolean,reflect:!0})],pd.prototype,`readonly`,void 0),D([j()],pd.prototype,`flush`,void 0),customElements.get(`craft-slide-picker-button`)||customElements.define(`craft-slide-picker-button`,pd);var hd=k`
  :host {
    display: block;
  }

  .slide-rule {
    --_graduation-width: var(--c-slide-rule-graduation-width, 8px);
    --_graduation-height: var(--c-slide-rule-graduation-height, 10px);
    --_graduation-color: var(
      --c-slide-rule-graduation-color,
      var(--c-color-neutral-border-loud)
    );
    --_accent-color: var(--c-slide-rule-accent-color, currentColor);

    --_graduation-main-height: calc(var(--_graduation-height) * 1.5);
    --_graduation-thickness: 2px;
    --_graduation-main-thickness: calc(var(--_graduation-thickness) * 2);

    --_label-gap: var(--c-spacing-xs);
    --_label-space: calc(12rem / 16);

    display: flex;
    flex-direction: column;
    gap: var(--c-spacing-sm);
    outline: none;
    height: var(--c-slide-rule-height, 40px);

    /* Digits that don't change width as the strip slides past. */
    font-family: var(--c-font-mono);
  }

  .slide-rule:focus-visible .cursor::after {
    outline: var(--c-focus-outline-width) var(--c-focus-outline-style)
      var(--c-color-focus-outline);
    outline-offset: var(--c-focus-outline-offset);
    border-radius: var(--c-radius-sm);
  }

  .cursor {
    align-self: center;
    position: relative;
    width: 0;
    height: 0;
    border-inline-start: calc(5 / 16 * 1rem) solid transparent;
    border-inline-end: calc(5 / 16 * 1rem) solid transparent;
    border-block-start: calc(5 / 16 * 1rem) solid var(--_accent-color);
  }

  .cursor::after {
    content: '';
    width: calc(20 / 16 * 1rem);
    height: calc(50 / 16 * 1rem);
    position: absolute;
    inset-block-start: -15px;
    inset-inline-start: 50%;
    transform: translateX(-50%);
  }

  .graduations {
    flex: 1;
    min-block-size: calc(
      var(--_graduation-main-height) + var(--_label-gap) + var(--_label-space)
    );
    position: relative;
    touch-action: pan-y;
    /*
      The window the strip slides behind. Clipped so it stays the rule's width,
      which the positioning maths centers the strip against.
    */
    overflow: hidden;

    /* Fades the graduations' own alpha, so it works on any background. */
    mask-image: linear-gradient(
      to right,
      transparent 0%,
      #000 15%,
      #000 85%,
      transparent 100%
    );
  }

  /*
    The band from zero to the value, in the selection accent. Hidden at zero,
    and behind the strip.
  */
  .indicator {
    position: absolute;
    /* The JS sets the width including borders. */
    box-sizing: border-box;
    inset-block: 0;
    inset-inline-start: 50%;
    inline-size: 0;
    background: var(--c-color-accent-fill-quiet);
    border-inline: 1px solid var(--c-color-accent-border-quiet);
    pointer-events: none;
    transition:
      200ms inline-size linear,
      200ms translate linear;
  }

  .slide-rule.dragging .indicator {
    transition: none;
  }

  .graduations ul {
    position: relative;
    /*
      One track per graduation. They must stay flush: any gap throws off the
      positioning maths.
    */
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: var(--_graduation-width);

    /* Shrink-to-fit: the JS measures this to get the graduation width. */
    width: max-content;

    height: 100%;
    margin: 0;
    padding: 0;
    list-style: none;

    /* Transformed, so dragging doesn't trigger layout. */
    transition: 200ms transform linear;

    /* On the strip, not the marks: a press anywhere in it drags, and the marks
       are only a couple of pixels wide to aim at. */
    cursor: pointer;
  }

  .slide-rule.dragging .graduations ul,
  .slide-rule.dragging .indicator {
    transition: none;
  }

  /* Until the first placement has been rendered -- see #markPlaced(). */
  .slide-rule:not(.placed) .graduations ul,
  .slide-rule:not(.placed) .indicator {
    transition: none;
  }

  .graduations ul li {
    /* The graduation element is the tick; the track supplies the spacing. */
    justify-self: start;
    /*
      Centered on its point at the start of the track, so the cursor lines up
      and marks of any thickness align.
    */
    translate: -50%;
    inline-size: var(--_graduation-thickness);
    block-size: var(--_graduation-height);
    background: var(--_graduation-color);

    font-size: 8px;
    /* The label is positioned against this. */
    position: relative;
  }

  .graduations ul li.main-graduation {
    inline-size: var(--_graduation-main-thickness);
    block-size: var(--_graduation-main-height);
  }

  .graduations ul li:hover {
    background: var(--_accent-color);
  }

  .graduations ul li .label {
    width: 20px;
    position: absolute;
    /* Clear of the tallest mark, so a taller graduation pushes the labels
       down with it rather than crowding them. */
    inset-block-start: calc(var(--_graduation-main-height) + var(--_label-gap));
    /* Centered on the mark. */
    inset-inline-start: 50%;
    transform: translateX(-50%);
    display: none;
    text-align: center;
    /* Narrower than some labels are long, and a leading minus is a break
       opportunity -- so they stay on one line explicitly. */
    white-space: nowrap;
  }

  .graduations ul li.main-graduation .label {
    display: block;
    cursor: default;
  }
`,K=new WeakSet,gd=new WeakMap,_d=new WeakMap,vd=new WeakMap,yd=new WeakMap,bd=new WeakMap,xd=new WeakMap,Sd=new WeakMap,Cd=new WeakMap,wd=class extends Hr(M){constructor(...e){super(...e),F(this,K),this.min=-45,this.max=45,this.value=0,this.graduationMin=-70,this.graduationMax=70,this.label=P(`Rotate`),z(this,gd,!1),z(this,_d,!1),z(this,vd,0),z(this,yd,0),z(this,bd,0),z(this,xd,0),z(this,Sd,!1),z(this,Cd,null)}_formValue(){return String(this.value)}_restoreFormValue(e){this.value=Math.min(Math.max(Number(e??0),this.min),this.max)}connectedCallback(){super.connectedCallback(),L(Cd,this,new ResizeObserver(()=>R(K,this,Dd).call(this))),I(Cd,this).observe(this)}disconnectedCallback(){super.disconnectedCallback(),I(Cd,this)?.disconnect(),L(Cd,this,null)}firstUpdated(){L(xd,this,(R(K,this,Ed).call(this).length-1)*10),R(K,this,Dd).call(this)}updated(e){super.updated(e),(e.has(`value`)||e.has(`min`)||e.has(`max`)||e.has(`graduationMin`)||e.has(`graduationMax`))&&R(K,this,Dd).call(this)}render(){return O`
      <div
        class="slide-rule"
        role="slider"
        tabindex=${Td.call(R(K,this))?0:-1}
        aria-label=${this.label}
        aria-valuemin=${this.min}
        aria-valuemax=${this.max}
        aria-valuenow=${this.value}
        aria-valuetext=${R(K,this,Md).call(this,this.value)}
        aria-disabled=${Td.call(R(K,this))?`false`:`true`}
        @keydown=${R(K,this,Wd)}
        @pointerdown=${R(K,this,Rd)}
        @pointermove=${R(K,this,zd)}
        @pointerup=${R(K,this,Bd)}
        @pointercancel=${R(K,this,Vd)}
      >
        <div class="cursor"></div>
        <div class="graduations">
          <div
            class="indicator"
            aria-hidden="true"
            ?hidden=${this.value===0}
          ></div>
          <ul aria-hidden="true">
            ${R(K,this,Ed).call(this).map(e=>O`
                <li
                  class=${i({graduation:!0,"main-graduation":e%5==0})}
                  data-graduation=${e}
                >
                  <div class="label">${e}</div>
                </li>
              `)}
          </ul>
        </div>
      </div>
    `}};function Td(){return!this.disabled&&!this._formDisabled}function Ed(){let e=[];for(let t=this.graduationMin;t<=this.graduationMax;t++)e.push(t);return e}function Dd(){this._graduations?.offsetWidth&&R(K,this,Ad).call(this),R(K,this,kd).call(this),this._list&&this._graduations?.offsetWidth&&(this._list.style.transform=`translateX(${R(K,this,Pd).call(this,this.value)}px)`,R(K,this,Od).call(this))}function Od(){I(Sd,this)||(L(Sd,this,!0),requestAnimationFrame(()=>this._root?.classList.add(`placed`)))}function kd(){if(!this._indicator)return;let e=(this.graduationMin-this.graduationMax)*-1,t=I(xd,this)/e;this._indicator.style.inlineSize=`${Math.abs(this.value)*t}px`,this._indicator.style.translate=this.value>0?`-100%`:`0`}function Ad(){let e=R(K,this,Ed).call(this).length,t=this._list.getBoundingClientRect().width/e;t>0&&L(xd,this,(e-1)*t)}function jd(){let{transform:e}=getComputedStyle(this._list);return!e||e===`none`?0:new DOMMatrixReadOnly(e).m41}function Md(e){return P(`{num, number} {num, plural, =1{degree} other{degrees}}`,{num:Math.round(e)})}function Nd(e){let t=this.graduationMin*-1,n=(this.graduationMin-this.graduationMax)*-1;return(this._graduations.offsetWidth/2+e*-1)/I(xd,this)*n-t}function Pd(e){let t=this.graduationMin*-1,n=(this.graduationMin-this.graduationMax)*-1;return-((e+t)*I(xd,this)/n-this._graduations.offsetWidth/2)}function Fd(e){let t=Math.min(Math.max(e,this.min),this.max);return t!==this.value&&(this.value=t,this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),!0)}function Id(){this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0}))}function Ld(e){this.dispatchEvent(new CustomEvent(e,{detail:{value:this.value},bubbles:!0,composed:!0}))}function Rd(e){L(_d,this,Td.call(R(K,this))&&this._graduations.contains(e.target)&&e.target!==this._graduations),I(_d,this)&&(e.preventDefault(),L(yd,this,e.clientX),L(bd,this,R(K,this,jd).call(this)),L(vd,this,this.value),this._root.setPointerCapture(e.pointerId),R(K,this,Ld).call(this,`craft-drag-start`))}function zd(e){I(_d,this)&&Math.abs(e.clientX-I(yd,this))>3&&(L(gd,this,!0),this._root.classList.add(`dragging`),e.preventDefault(),R(K,this,Ud).call(this,e))}function Bd(e){I(_d,this)&&(I(gd,this)?e.preventDefault():R(K,this,Ud).call(this,e),R(K,this,Hd).call(this,e))}function Vd(e){I(_d,this)&&R(K,this,Hd).call(this,e)}function Hd(e){L(gd,this,!1),this._root.classList.remove(`dragging`),this.value!==I(vd,this)&&R(K,this,Id).call(this),R(K,this,Ld).call(this,`craft-drag-end`),this._root.hasPointerCapture(e.pointerId)&&this._root.releasePointerCapture(e.pointerId),L(yd,this,0),L(_d,this,!1)}function Ud(e){let t=I(gd,this)?I(yd,this):this._cursor.getBoundingClientRect().left+this._cursor.offsetWidth/2,n=I(gd,this)?t-e.clientX:e.clientX-t,r=I(bd,this)-n;R(K,this,Fd).call(this,R(K,this,Nd).call(this,r))}function Wd(e){if(!Td.call(R(K,this)))return;let t=this.value,n;switch(e.key){case`ArrowUp`:case`ArrowRight`:n=R(K,this,Fd).call(this,t+1);break;case`ArrowDown`:case`ArrowLeft`:n=R(K,this,Fd).call(this,t-1);break;case`PageUp`:n=R(K,this,Fd).call(this,t+10);break;case`PageDown`:n=R(K,this,Fd).call(this,t-10);break;case`Home`:n=R(K,this,Fd).call(this,this.min);break;case`End`:n=R(K,this,Fd).call(this,this.max);break;default:return}n&&R(K,this,Id).call(this),e.preventDefault()}wd.shadowRootOptions={...M.shadowRootOptions,delegatesFocus:!0},wd.styles=[hd],D([j({type:Number})],wd.prototype,`min`,void 0),D([j({type:Number})],wd.prototype,`max`,void 0),D([j({type:Number})],wd.prototype,`value`,void 0),D([j({type:Number,attribute:`graduation-min`})],wd.prototype,`graduationMin`,void 0),D([j({type:Number,attribute:`graduation-max`})],wd.prototype,`graduationMax`,void 0),D([j()],wd.prototype,`label`,void 0),D([Ee(`.slide-rule`)],wd.prototype,`_root`,void 0),D([Ee(`.graduations`)],wd.prototype,`_graduations`,void 0),D([Ee(`.graduations ul`)],wd.prototype,`_list`,void 0),D([Ee(`.cursor`)],wd.prototype,`_cursor`,void 0),D([Ee(`.indicator`)],wd.prototype,`_indicator`,void 0),customElements.get(`craft-slide-rule`)||customElements.define(`craft-slide-rule`,wd);var Gd=class extends $e{constructor(...e){super(...e),this.status=null}willUpdate(e){e.has(`status`)&&(this.fill=this.status??`var(--c-color-border-normal)`,this.shape=Qe(this.status)),super.willUpdate(e)}getLabel(){return!this.label&&this.status?P(`Status: {status}`,{status:this.status}):this.label}getSize(){return`var(--_status-size)`}};Gd.styles=[...$e.styles,k`
      /* A box of its own, unlike the indicator's, so it takes up space and
         aligns as a flex item. */
      :host {
        --_status-size: var(--size, var(--c-size-icon-xs));
        display: inline-flex;
      }
    `],D([j()],Gd.prototype,`status`,void 0),customElements.get(`craft-status`)||customElements.define(`craft-status`,Gd);var Kd=new WeakSet,qd=new WeakMap,Jd=new WeakMap,Yd=new WeakMap,Xd=class extends M{constructor(...e){super(...e),F(this,Kd),this.checked=!1,this.disabled=!1,this.indeterminate=!1,z(this,qd,()=>R(Kd,this,Zd).call(this)),z(this,Jd,e=>{e.key===` `&&e.preventDefault()}),z(this,Yd,e=>{(e.key===` `||e.key===`Enter`)&&R(Kd,this,Zd).call(this)})}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`switch`),this.addEventListener(`click`,I(qd,this)),this.addEventListener(`keydown`,I(Jd,this)),this.addEventListener(`keyup`,I(Yd,this))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`click`,I(qd,this)),this.removeEventListener(`keydown`,I(Jd,this)),this.removeEventListener(`keyup`,I(Yd,this))}updated(e){super.updated(e),e.has(`disabled`)&&(this.tabIndex=this.disabled?-1:0,this.setAttribute(`aria-disabled`,String(this.disabled))),(e.has(`indeterminate`)||e.has(`checked`))&&this.setAttribute(`aria-checked`,this.checked?`true`:this.indeterminate?`mixed`:`false`)}render(){return O`
      <div class="btn">
        <div class="switch-button__track"></div>
        <div class="switch-button__thumb"></div>
      </div>
    `}static get styles(){return[k`
        :host {
          position: relative;
          outline: 0;
        }

        :host([hidden]) {
          display: none;
        }

        .btn {
          position: relative;
          height: 100%;
          outline: 0;
        }

        .switch-button__track {
          width: 100%;
          height: 100%;
        }

        .switch-button__thumb {
          position: absolute;
        }

        :host {
          --c-switch-height: var(--c-size-control-sm);
          --c-switch-thumb-offset: 5px;
          --c-switch-thumb-height: calc(
            var(--c-switch-height) - var(--c-switch-thumb-offset)
          );
          display: flex;
          height: var(--c-switch-height);
          width: calc(var(--c-switch-height) * 1.75);
          margin: -1px;
          /* Round the focus ring to match the track */
          border-radius: var(--c-radius-full);
          cursor: pointer;
        }

        :host([disabled]) {
          cursor: not-allowed;
          opacity: 0.5;
        }

        :host([size='small']) {
          --c-switch-height: var(--c-size-control-xs);
          --c-switch-thumb-offset: 4px;
        }

        .btn {
          width: 100%;
        }

        .switch-button__track {
          ${_e}
          --tw-inset-shadow-color: var(--color-slate-300);
          background-color: var(--c-color-neutral-fill-quiet);
          border-radius: var(--c-radius-full);
          min-height: unset;
        }

        .switch-button__thumb {
          height: var(--c-switch-thumb-height);
          width: auto;
          aspect-ratio: 1;
          border-radius: var(--c-radius-full);
          border: 1px solid var(--c-form-control-border-color);
          background-color: var(--c-switch-thumb-fill, var(--c-surface-raised));
          inset-block-start: calc(var(--c-switch-thumb-offset) / 2);
          inset-inline-start: calc(var(--c-switch-thumb-offset) / 2);
          inset-inline-end: auto;
          box-sizing: border-box;
          background-clip: padding-box;
        }

        :host([indeterminate]:not([checked])) .switch-button__thumb {
          inset-inline-start: calc(50% - (var(--c-switch-thumb-height) / 2));
          inset-inline-end: auto;
        }

        :host([checked]) .switch-button__track {
          border-color: transparent;
          background-color: var(--c-color-accent-fill-loud);
        }

        :host([checked]) .switch-button__thumb {
          border-color: transparent;
          inset-inline-start: auto;
          inset-inline-end: calc(var(--c-switch-thumb-offset) / 2);
        }

        :host([checked]) .switch-button__thumb:after {
          --_checkmark-size: calc(var(--c-switch-thumb-height) / 2);
          --_checkmark-offset: calc(
            (var(--c-switch-thumb-height) - var(--_checkmark-size)) / 2 - 1px
          );
          content: '';
          position: absolute;
          inset-block-start: var(--_checkmark-offset);
          inset-inline-start: var(--_checkmark-offset);
          mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' version='1.1' viewBox='0 0 255.8 234.9'%3E%3Cpath d='M245.9,4.6c-10.7-7.8-25.7-5.4-33.5,5.3l-119.4,164.2-52.1-52.1c-9.4-9.4-24.6-9.4-33.9,0-9.3,9.4-9.4,24.6,0,33.9l72,72c5,5,11.8,7.5,18.8,7s13.4-4.1,17.5-9.8L251.2,38.1c7.8-10.7,5.4-25.7-5.3-33.5Z'/%3E%3C/svg%3E");
          mask-repeat: no-repeat;
          mask-position: center;
          width: var(--_checkmark-size);
          aspect-ratio: 1;
          background-color: var(--c-color-accent-fill-loud);
        }
      `]}};function Zd(){this.disabled||(this.focus(),this.checked=!this.checked,Gt(this),Kt(this))}D([j({type:Boolean,reflect:!0})],Xd.prototype,`checked`,void 0),D([j({type:Boolean,reflect:!0})],Xd.prototype,`disabled`,void 0),D([j({type:Boolean,reflect:!0})],Xd.prototype,`indeterminate`,void 0),customElements.get(`craft-switch-button`)||customElements.define(`craft-switch-button`,Xd);var Qd=k`
  :host {
    display: grid;
  }

  .form-field__group-two--switch {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
  }

  .input-group {
    display: inline-flex;
    align-items: center;
  }

  ::slotted(label) {
    font-weight: 600;
  }

  .state-label {
    cursor: pointer;
    user-select: none;
  }

  .state-label[data-state='off'] {
    margin-inline-end: var(--c-spacing-sm);
  }

  .state-label[data-state='on'] {
    margin-inline-start: var(--c-spacing-sm);
  }

  ::slotted([slot='state-description']) {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    white-space: nowrap;
  }
`;function $d(e){return(e??``).split(/\s+/).filter(Boolean)}function ef(e){return typeof CSS<`u`&&typeof CSS.escape==`function`?CSS.escape(e):e}var tf=new WeakMap,nf=new WeakSet,rf=new WeakMap,af=class extends Yt(M){constructor(...e){super(...e),F(this,nf),this.size=`medium`,this.onLabel=``,this.offLabel=``,this.indeterminateValue=`-`,this.indeterminate=!1,this.__clickableExternalLabels=new Set,z(this,tf,!1),this.__onKeydown=e=>{if(e.key!==`ArrowLeft`&&e.key!==`ArrowRight`||this.disabled||e.target!==this._control)return;e.preventDefault();let t=getComputedStyle(this).direction===`rtl`;this._setCheckedState(e.key===(t?`ArrowLeft`:`ArrowRight`))},z(this,rf,e=>{e.target===this._control&&this.__syncHiddenInput()}),this.__onExternalLabelClick=e=>{this.disabled||e.composedPath().includes(this)||this._control?.click()}}get _defaultValue(){return`1`}get _control(){return super._control}get slots(){return{...super.slots,input:()=>{let e=document.createElement(`craft-switch-button`);return e.setAttribute(`size`,this.size),e.setAttribute(`data-tag-name`,`craft-switch-button`),e},"state-description":()=>{let e=document.createElement(`div`);return e.textContent=this._stateDescriptionText,e},"hidden-input":()=>{if(!this.name)return;let e=document.createElement(`input`);return e.type=`hidden`,e.name=this.name,e.value=this._postedValue,e.disabled=this.disabled,e}}}connectedCallback(){this.name||=this._hiddenInputNode?.name??``,super.connectedCallback(),this.__setupExternalLabelClicks(),this.addEventListener(`keydown`,this.__onKeydown),this.addEventListener(`input`,I(rf,this),!0),this.addEventListener(`change`,I(rf,this),!0)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`keydown`,this.__onKeydown),this.removeEventListener(`input`,I(rf,this),!0),this.removeEventListener(`change`,I(rf,this),!0),this.__teardownExternalLabelClicks()}_onLabelClick(){this.disabled||this._control?.click()}get _hiddenInputNode(){return Array.from(this.children).find(e=>e instanceof HTMLInputElement&&e.slot===`hidden-input`)}get _postedValue(){return this.checked?this.value:this.indeterminate?this.indeterminateValue:``}get _stateDescriptionNode(){return Array.from(this.children).find(e=>e.slot===`state-description`)}get _stateDescriptionText(){return[this.onLabel?P(`Check for {onLabel}.`,{onLabel:this.onLabel}):``,this.offLabel?P(`Uncheck for {offLabel}.`,{offLabel:this.offLabel}):``].filter(Boolean).join(` `)}willUpdate(e){super.willUpdate(e),e.has(`checked`)&&this.checked&&this.indeterminate&&(this.indeterminate=!1)}updated(e){super.updated(e),(e.has(`onLabel`)||e.has(`offLabel`))&&this.__syncStateDescription(),[`checked`,`indeterminate`,`value`,`indeterminateValue`,`disabled`,`size`].some(t=>e.has(t))&&(this.__syncSwitchButton(),this.__syncHiddenInput()),(e.has(`checked`)||e.has(`indeterminate`))&&this.__syncToggleTargets()}__syncToggleTargets(){let e=this._control;if(!e)return;let t=e.getAttribute(`data-target`),n=e.getAttribute(`data-reverse-target`);if(!t&&!n)return;let r=window.jQuery;r&&r(e).data?.(`fieldtoggle`)||(this.__toggleTargets(t,this.checked),this.__toggleTargets(n,!this.checked))}__toggleTargets(e,t){if(!e)return;let n=/^[#.]/.test(e)?e:`#${e}`,r=this.getRootNode(),i=!1;for(let e of r.querySelectorAll(n))e.classList.contains(`hidden`)===t&&(e.classList.toggle(`hidden`,!t),i=!0);i&&t&&window.dispatchEvent(new Event(`resize`))}_setCheckedState(e){if(this.disabled)return;let t=this.indeterminate;(this.checked!==e||t)&&(this.indeterminate=!1,this.checked=e,this.__dispatchNativeChange())}get on(){return this.checked}get postedValue(){return this._postedValue}turnOn(e=!1){R(nf,this,of).call(this,()=>this._setCheckedState(!0),e)}turnOff(e=!1){R(nf,this,of).call(this,()=>this._setCheckedState(!1),e)}turnIndeterminate(e=!1){R(nf,this,of).call(this,()=>{(!this.indeterminate||this.checked)&&(this.checked=!1,this.indeterminate=!0,this.__dispatchNativeChange())},e)}__dispatchNativeChange(){I(tf,this)||this._control&&Kt(this._control)}__setupExternalLabelClicks(){let e=this._control;if(!e)return;let t=this.getRootNode(),n=new Set($d(e.getAttribute(`aria-labelledby`)).map(e=>t.getElementById?.(e)).filter(e=>e instanceof HTMLLabelElement).filter(e=>e!==this._labelNode));if(e.id)for(let r of t.querySelectorAll(`label[for="${ef(e.id)}"]`))n.add(r);for(let e of n)this.__clickableExternalLabels.has(e)||(e.addEventListener(`click`,this.__onExternalLabelClick),this.__clickableExternalLabels.add(e))}__teardownExternalLabelClicks(){for(let e of this.__clickableExternalLabels)e.removeEventListener(`click`,this.__onExternalLabelClick);this.__clickableExternalLabels.clear()}__syncSwitchButton(){let e=this._control;if(!e)return;e.getAttribute(`size`)!==this.size&&e.setAttribute(`size`,this.size);let t=this.indeterminate&&!this.checked;e.indeterminate!==t&&(e.indeterminate=t)}__syncHiddenInput(){let e=this._hiddenInputNode;e&&(e.value=this._postedValue,e.disabled=this.disabled,this.name&&e.name!==this.name&&(e.name=this.name))}__syncStateDescription(){let e=this._stateDescriptionNode;if(!e)return;let t=this._stateDescriptionText;e.textContent=t,t?this.addToAriaDescribedBy(e,{idPrefix:`state-description`}):this.removeFromAriaDescribedBy(e)}render(){return O`
      <div class="form-field__group-one">${this._groupOneTemplate()}</div>
      <div class="form-field__group-two form-field__group-two--switch">
        ${this._groupTwoTemplate()}
      </div>
    `}_groupOneTemplate(){return O`${super._groupOneTemplate()} ${this._feedbackTemplate()}
    ${this._stateDescriptionTemplate()}`}_groupTwoTemplate(){return this._inputGroupTemplate()}_stateDescriptionTemplate(){return O`<slot name="state-description"></slot>`}_stateLabelTemplate(e){let t=e===`on`?this.onLabel:this.offLabel;return t?O`<span
      class="state-label"
      data-state=${e}
      aria-hidden="true"
      @click=${()=>this._setCheckedState(e===`on`)}
      >${t}</span
    >`:A}_inputGroupBeforeTemplate(){return O`
      <div class="input-group__before">
        <slot name="before"></slot>
        ${this._stateLabelTemplate(`off`)}
      </div>
    `}_inputGroupAfterTemplate(){return O`
      <div class="input-group__after">
        ${this._stateLabelTemplate(`on`)}
        <slot name="after"></slot>
      </div>
    `}};function of(e,t){this.disabled||(t?(L(tf,this,!0),e(),L(tf,this,!1)):e())}af.styles=[...qt,se,Qd],D([j({type:String,reflect:!0})],af.prototype,`size`,void 0),D([j({type:String,attribute:`on-label`})],af.prototype,`onLabel`,void 0),D([j({type:String,attribute:`off-label`})],af.prototype,`offLabel`,void 0),D([j({attribute:`indeterminate-value`})],af.prototype,`indeterminateValue`,void 0),D([j({type:Boolean,reflect:!0})],af.prototype,`indeterminate`,void 0),customElements.get(`craft-switch`)||customElements.define(`craft-switch`,af);var sf=k`
  :host {
    display: block;
  }

  /*
   * The base layout is the block-start placement; each other placement below
   * flips the flex direction and moves the rule and the selected indicator to
   * match. Everything is written logically — row/column follow the writing
   * mode, and the borders and indicator insets are logical properties — so the
   * inline placements swap sides in RTL without a rule of their own.
   */
  .tabs {
    display: flex;
    flex-direction: column;
    gap: var(--c-tabs-gap, var(--c-spacing-lg));
    /* Fills a host that was given a height; against an auto height the
       percentage resolves to auto, leaving it content-sized. */
    block-size: 100%;
    min-block-size: 0;
  }

  /* With its panels elsewhere, the panels region is empty. */
  .tabs--external {
    gap: 0;
  }

  /*
   * Room beside each label for its hover fill. The gap between tabs is small
   * to make up for it, just enough to keep neighbouring fills apart.
   */
  :host(:not([appearance='fill'])) {
    --c-tab-padding-inline: var(--c-spacing-md);
    --c-tabs-tab-gap: var(--c-spacing-sm);
  }

  /*
   * The rule lives on the strip rather than the tablist so it runs under the
   * overflow menu too, which sits beside the tablist rather than inside it.
   * It's declared as four zero-width edges so a placement only has to move the
   * width from one edge to another.
   *
   * The font size here is the whole of the size variant. Inheritance follows
   * the flattened tree, so the slotted <craft-tab>s take it from the slot's
   * ancestors rather than from where they're written — and since their padding
   * is em-based, and the overflow invoker's icon scales with its own text, one
   * declaration sizes everything in the strip. The panels sit outside it and
   * keep the document's text size.
   */
  .tabs__strip {
    display: flex;
    align-items: center;
    min-width: 0;
    font-size: var(--c-tabs-font-size, var(--c-text-base));
    border: 0 solid var(--c-tabs-border, var(--c-color-neutral-border-quiet));
    border-block-end-width: 1px;
  }

  :host([size='small']) {
    --c-tabs-font-size: var(--c-text-sm);
  }

  :host([size='large']) {
    --c-tabs-font-size: var(--c-text-lg);
  }

  .tabs__tab-group {
    display: flex;
    flex: 1;
    min-width: 0;
    gap: var(--c-tabs-tab-gap, var(--c-spacing-lg));
  }

  /*
   * A row of tabs starts its first label and selected indicator at the strip's
   * edge, in line with the content around it. The first tab's hover fill hangs
   * past the edge instead. Equal-width tabs center their labels in their
   * shares, and fill tabs sit inside a track, so they keep their padding.
   */
  :host(
      :is([placement='block-start'], [placement='block-end']):not(
          [appearance='fill']
        ):not([equal-width])
    )
    .tabs__tab-group {
    margin-inline-start: calc(-1 * var(--c-tab-padding-inline));
  }

  /*
   * Tabs hold their natural width instead of shrinking to fit: overflow is
   * resolved by collapsing whole tabs into the menu, and a row of squeezed,
   * half-legible tabs would defeat the measurement that decides which.
   */
  ::slotted([slot='tab']) {
    flex: none;
  }

  /*
   * Except the selected tab, which is never collapsed: when it alone is wider
   * than the strip, it shrinks and truncates its label instead. Not while the
   * overflow is being measured, which needs every tab's natural width.
   */
  :host(
      :is([placement='block-start'], [placement='block-end']):not([equal-width])
    )
    .tabs__tab-group:not(.tabs__tab-group--measuring)
    ::slotted([slot='tab'][selected]) {
    flex: 0 1 auto;
    min-width: 0;
    --_tab-text-overflow: clip;
    --_tab-text-wrap: nowrap;
  }

  /* Beats any selected weight from outside the tab, which would otherwise
     fight the tab's own and its width-reserving label copy. */
  .tabs__tab-group ::slotted([slot='tab'][selected]) {
    font-weight: var(--c-tab-font-weight-active, var(--font-weight-semibold));
  }

  /*
   * Unless the strip is asked to divide its width evenly, which is the other
   * answer to the same problem: rather than collapsing the tabs that don't
   * fit, every tab takes the same share and shrinks with the container. The
   * component turns the overflow measurement off to match — see tabs.ts.
   *
   * A zero flex basis rather than auto: growing from zero is what makes the
   * shares equal, where auto would hand out only the *leftover* space and
   * leave a long label wider than a short one. The min-width override drops
   * the automatic minimum on a flex item, without which a long label would
   * refuse to shrink past its content and push the row wide anyway.
   *
   * Only the block placements: an inline strip runs down the block axis, where
   * its tabs already span the full width, so there is no share to divide.
   */
  :host([equal-width]:is([placement='block-start'], [placement='block-end']))
    ::slotted([slot='tab']) {
    flex: 1 1 0;
    min-width: 0;
    /* The label sits in the middle of the share it was given rather than
       against its leading edge, and wrapped lines center with it. */
    justify-content: center;
    text-align: center;
    /* Centered on the cross axis too. A label with no room left wraps, which
       makes that tab taller and stretches the rest of the row to match it;
       without this their single lines would sit against the top of the space
       they were stretched into while the wrapped one sat in the middle. */
    align-items: center;
  }

  /*
   * craft-popover gives itself display: contents, which would leave the menu
   * with no box to lay out or measure — and, being an author style, would also
   * beat the UA's [hidden] rule. Rules here are in the outer tree relative to
   * the menu's shadow root, so they win over its :host block.
   */
  .tabs__overflow {
    display: flex;
    align-items: center;
    flex: none;
    /* Above the tabs, so the invoker's own click-target pseudo-element can't
       be covered by the tab beside it. */
    position: relative;
    z-index: 1;
  }

  .tabs__overflow[hidden] {
    display: none;
  }

  .tabs__panels ::slotted([slot='panel']) {
    display: none;
  }

  .tabs__panels ::slotted([slot='panel'][selected]) {
    display: block;
  }

  ::slotted([slot='panel']) {
    --c-focus-outline-offset: calc(var(--c-focus-outline-width) * -1);
  }

  .tabs__panels {
    min-width: 0;
    background-color: var(--c-surface-default);
    /* The zero minimum undoes the automatic one, which would otherwise hold
       the flex item open at its content's height. */
    min-block-size: 0;
    overflow-y: auto;
    scrollbar-width: thin;
  }

  /*
   * The strip below the panels. The indicator moves to the tab's block start,
   * pulled 1px up to sit on top of the strip's rule.
   *
   * Custom properties set on the host inherit into the slotted <craft-tab>s
   * (they're light-DOM children), which is how the tabs move their indicator
   * without reading the placement themselves.
   */
  :host([placement='block-end']) {
    --c-tab-indicator-inset-block-start: -1px;
    --c-tab-indicator-inset-block-end: auto;
  }

  :host([placement='block-end']) .tabs {
    flex-direction: column-reverse;
  }

  :host([placement='block-end']) .tabs__strip {
    border-block-end-width: 0;
    border-block-start-width: 1px;
  }

  /* The strip beside the panels, running down the block axis. */
  :host(:is([placement='inline-start'], [placement='inline-end'])) {
    --c-tab-indicator-inset-block-start: 0;
    --c-tab-indicator-inset-block-end: 0;
    --c-tab-indicator-block-size: auto;
    --c-tab-indicator-inline-size: calc(2rem / 16);
    /* Stacked tabs sit closer together than a row of them. */
    --c-tabs-tab-gap: var(--c-spacing-md);
    /* Keeps a hovered tab's fill clear of the rule; the indicator is pulled
       back across the gap to sit on the rule. */
    --_strip-padding: var(--c-spacing-md);
  }

  :host(:is([placement='inline-start'], [placement='inline-end'])) .tabs {
    flex-direction: row;
  }

  :host(:is([placement='inline-start'], [placement='inline-end']))
    .tabs__strip {
    align-items: stretch;
    min-inline-size: var(--c-tabs-strip-min-inline-size, calc(120rem / 16));
    border-block-end-width: 0;
  }

  :host(:is([placement='inline-start'], [placement='inline-end']))
    .tabs__tab-group {
    flex-direction: column;
  }

  :host(:is([placement='inline-start'], [placement='inline-end']))
    .tabs__panels {
    flex: 1;
  }

  :host([placement='inline-start']) {
    --c-tab-indicator-inset-inline-start: auto;
    --c-tab-indicator-inset-inline-end: calc(-1px - var(--_strip-padding));
  }

  :host([placement='inline-start']) .tabs__strip {
    padding-inline-end: var(--_strip-padding);
    border-inline-end-width: 1px;
  }

  /*
   * Reversed rather than reordered: the tabs stay first in the DOM, which is
   * the order the tab/tabpanel pattern wants them read in.
   */
  :host([placement='inline-end']) .tabs {
    flex-direction: row-reverse;
  }

  :host([placement='inline-end']) {
    --c-tab-indicator-inset-inline-start: calc(-1px - var(--_strip-padding));
    --c-tab-indicator-inset-inline-end: auto;
  }

  :host([placement='inline-end']) .tabs__strip {
    padding-inline-start: var(--_strip-padding);
    border-inline-start-width: 1px;
  }

  /*
   * Fill: the tabs sit on a quiet track instead of a rule, and the selected
   * one is raised out of it. Its border carries the selection, so it keeps 3:1
   * against the track. The underline indicator isn't drawn.
   */
  :host([appearance='fill']) {
    /* The fill appearance has its own hover state. */
    --c-tab-fill-hover: transparent;
    --_track-padding: var(--c-spacing-sm);
    --_tab-radius: var(--c-form-control-radius);
    --c-tab-indicator-fill-active: transparent;
    --c-tab-padding-inline: var(--c-spacing-md);
    --c-tab-padding-block: 0.25em;
    --c-tabs-tab-gap: var(--_track-padding);
  }

  :host([appearance='fill']) .tabs__strip {
    padding: var(--_track-padding);
    border-width: 0;
    border-radius: calc(var(--_tab-radius) + var(--_track-padding));
    background-color: var(--c-color-neutral-fill-quiet);
  }

  :host([appearance='fill']) ::slotted([slot='tab']) {
    border: 1px solid transparent;
    border-radius: var(--_tab-radius);
    color: var(--c-color-neutral-on-quiet);
  }

  @media (hover: hover) {
    :host([appearance='fill']) ::slotted([slot='tab']:hover:not([selected])) {
      background-color: color-mix(
        in srgb,
        var(--c-surface-raised) 60%,
        transparent
      );
      color: var(--c-color-neutral-on-normal);
    }
  }

  :host([appearance='fill']) ::slotted([slot='tab'][selected]) {
    border-color: var(--color-slate-500);
    background-color: var(--c-surface-raised);
    color: var(--c-color-neutral-on-normal);
    box-shadow: var(--c-shadow-xs);
  }

  @media (forced-colors: active) {
    :host([appearance='fill']) ::slotted([slot='tab'][selected]) {
      border-color: Highlight;
    }
  }
`,cf={BlockStart:`block-start`,BlockEnd:`block-end`,InlineStart:`inline-start`,InlineEnd:`inline-end`};Object.values(cf);var lf={Line:`line`,Fill:`fill`};Object.values(lf);var uf={Horizontal:`horizontal`,Vertical:`vertical`};Object.values(uf);var df=[cf.InlineStart,cf.InlineEnd],ff={horizontal:new Set([`ArrowLeft`,`ArrowRight`,`Home`,`End`]),vertical:new Set([`ArrowUp`,`ArrowDown`,`Home`,`End`])},pf=new WeakMap,q=new WeakSet,mf=new WeakMap,hf=new WeakMap,gf=new WeakMap,_f=new WeakMap,vf=new WeakMap,yf=new WeakMap,bf=new WeakMap,xf=new WeakMap,Sf=new WeakMap,Cf=new WeakMap,wf=new WeakMap,Tf=class extends M{constructor(...e){super(...e),F(this,q),z(this,pf,0),this.placement=cf.BlockStart,this.appearance=lf.Line,this.label=null,this.equalWidth=!1,this.syncLocationHash=!0,this.size=`medium`,z(this,mf,[]),z(this,hf,!1),z(this,gf,[]),z(this,_f,null),z(this,vf,null),z(this,yf,void 0),z(this,bf,!1),z(this,xf,()=>{let e=decodeURIComponent(window.location.hash.slice(1));if(e===``)return;let t=kf.call(R(q,this)).findIndex((t,n)=>R(q,this,If).call(this,n)===e);t>=0&&t!==this.selectedIndex&&(this.selectedIndex=t)}),z(this,Sf,()=>{R(q,this,Rf).call(this),!I(hf,this)&&this.tabs.length!==this.panels.length&&console.warn(`The amount of tabs (${this.tabs.length}) doesn't match the amount of panels (${this.panels.length}).`),kf.call(R(q,this)).forEach((e,t)=>{let n=()=>R(q,this,Kf).call(this,t,!0),r=e=>{Df.call(R(q,this)).has(e.key)&&e.preventDefault()},i=e=>R(q,this,qf).call(this,e);e.addEventListener(`click`,n),e.addEventListener(`keydown`,r),e.addEventListener(`keyup`,i),I(mf,this).push(()=>{e.removeEventListener(`click`,n),e.removeEventListener(`keydown`,r),e.removeEventListener(`keyup`,i)})}),R(q,this,Nf).call(this)||R(q,this,zf).call(this)}),z(this,Cf,()=>{I(bf,this)||(L(bf,this,!0),requestAnimationFrame(()=>{L(bf,this,!1),R(q,this,Vf).call(this)}))}),z(this,wf,e=>{e.target===e.currentTarget&&e.stopPropagation()})}get selectedIndex(){return I(pf,this)}set selectedIndex(e){L(pf,this,e),I(hf,this)||R(q,this,zf).call(this)}get layout(){return Ef.call(R(q,this))?uf.Vertical:uf.Horizontal}set layout(e){this.placement=e===uf.Vertical?cf.InlineStart:cf.BlockStart}get tabs(){return R(q,this,Of).call(this,`tab`)}get panels(){return R(q,this,Of).call(this,`panel`)}refresh(){R(q,this,zf).call(this),R(q,this,Vf).call(this)}firstUpdated(e){super.firstUpdated(e),L(hf,this,kf.call(R(q,this)).some(e=>e.controls)),this.shadowRoot?.querySelector(`.tabs`)?.classList.toggle(`tabs--external`,I(hf,this));let t=this.shadowRoot?.querySelector(`slot[name="tab"]`);t?.addEventListener(`slotchange`,I(Sf,this)),this.shadowRoot?.querySelector(`slot[name="panel"]`)?.addEventListener(`slotchange`,I(Sf,this)),I(Sf,this).call(this),L(vf,this,this.selectedIndex),this.syncLocationHash&&I(xf,this).call(this),t?.addEventListener(`slotchange`,I(Cf,this)),R(q,this,Mf).call(this),R(q,this,Vf).call(this),this.label||console.error("<craft-tabs> needs a `label` naming what its tabs switch between.",this)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&(I(Sf,this).call(this),R(q,this,Mf).call(this))}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`hashchange`,I(xf,this)),R(q,this,Rf).call(this),I(yf,this)?.disconnect(),L(yf,this,void 0)}updated(e){super.updated(e),e.has(`selectedIndex`)&&R(q,this,Nf).call(this)||(e.has(`selectedIndex`)&&(I(hf,this)&&R(q,this,zf).call(this),I(vf,this)!==null&&this.selectedIndex!==I(vf,this)&&(R(q,this,Lf).call(this),this.dispatchEvent(new CustomEvent(`craft-tab-show`))),L(vf,this,this.selectedIndex)),(e.has(`selectedIndex`)||e.has(`placement`)||e.has(`size`)||e.has(`equalWidth`))&&R(q,this,Vf).call(this))}render(){return O`
      <div class="tabs" part="base">
        <div class="tabs__strip" part="strip">
          <div
            class="tabs__tab-group"
            part="tab-group"
            role="tablist"
            aria-label="${this.label||A}"
            aria-orientation="${Ef.call(R(q,this))?`vertical`:`horizontal`}"
          >
            <slot name="tab"></slot>
          </div>
          <!--
            The menu sits beside the tablist rather than inside it, so the
            tablist holds nothing but tabs. Its \`hidden\` state and \`actions\`
            are driven imperatively from the overflow measurement, not bound
            here — the measurement runs between renders and would otherwise
            fight Lit over the same attribute.
          -->
          <craft-action-menu
            class="tabs__overflow"
            part="overflow-menu"
            placement="bottom-end"
            hidden
            @craft-show=${I(wf,this)}
            @craft-hide=${I(wf,this)}
            @craft-after-show=${I(wf,this)}
            @craft-after-hide=${I(wf,this)}
            @craft-select=${I(wf,this)}
          >
            <!--
              Slotted rather than left to the menu's generated default, which
              asks craft-button for a \`variant="inherit"\` that isn't one of its
              variants — so it falls back to the solid fill and lands a filled
              button in the middle of the tab strip.
            -->
            <craft-button
              slot="invoker"
              part="overflow-invoker"
              type="button"
              variant="plain"
              size="small"
              flush="inline-end"
            >
              <!--
                The name has to come from the icon: craft-button does not
                name itself, so an icon-only button with nothing else to read
                is nameless. A label on the icon (or aria-label on the host)
                is what supplies one.
              -->
              <craft-icon
                name="ellipsis"
                label="${P(`More tabs`)}"
              ></craft-icon>
            </craft-button>
          </craft-action-menu>
        </div>
        <div class="tabs__panels" part="panels">
          <slot name="panel"></slot>
        </div>
      </div>
    `}};function Ef(){return df.includes(this.placement)}function Df(){return ff[Ef.call(R(q,this))?`vertical`:`horizontal`]}function Of(e){return Array.from(this.children).filter(t=>t instanceof HTMLElement&&t.slot===e)}function kf(){return this.tabs}function Af(){return this.shadowRoot?.querySelector(`.tabs__tab-group`)??null}function jf(){return this.shadowRoot?.querySelector(`.tabs__overflow`)??null}function Mf(){this.syncLocationHash&&window.addEventListener(`hashchange`,I(xf,this)),L(yf,this,new ResizeObserver(I(Cf,this))),I(yf,this).observe(this)}function Nf(){if(R(q,this,Pf).call(this,this.selectedIndex))return!1;let e=kf.call(R(q,this)).findIndex((e,t)=>R(q,this,Pf).call(this,t));return e<0||e===this.selectedIndex?!1:(this.selectedIndex=e,!0)}function Pf(e){let t=kf.call(R(q,this))[e];return!!t&&!t.disabled&&(I(hf,this)||e<this.panels.length)}function Ff(){kf.call(R(q,this)).forEach((e,t)=>{e.setAttribute(`tabindex`,t===this.selectedIndex?`0`:`-1`)})}function If(e){return kf.call(R(q,this))[e]?.controls||null}function Lf(){let e=this.syncLocationHash?R(q,this,If).call(this,this.selectedIndex):null;if(e===null)return;let t=new URL(window.location.href);t.hash=e,window.history.replaceState(window.history.state,``,t)}function Rf(){for(;I(mf,this).length;)I(mf,this).pop()?.()}function zf(){if(!this.hasUpdated)return;let e=this.panels,t=kf.call(R(q,this)).map((t,n)=>I(hf,this)?R(q,this,Bf).call(this,t):e[n]??null),n=t.some(Boolean);kf.call(R(q,this)).forEach((e,r)=>{let i=r===this.selectedIndex,a=t[r];e.id||=ae(`tab`),e.setAttribute(`role`,`tab`),e.toggleAttribute(`selected`,i),e.setAttribute(`aria-selected`,String(i)),a?(a.id||=ae(`panel`),e.setAttribute(`aria-controls`,a.id),a.setAttribute(`role`,`tabpanel`),a.setAttribute(`aria-labelledby`,e.id),a.hasAttribute(`tabindex`)||a.setAttribute(`tabindex`,`0`),I(hf,this)&&a.classList.toggle(`hidden`,!i),a.toggleAttribute(`selected`,i)):I(hf,this)&&n&&console.error(`<craft-tabs> found no panel with id "${e.controls}".`,e)}),I(hf,this)||e.slice(kf.call(R(q,this)).length).forEach(e=>e.removeAttribute(`selected`)),R(q,this,Ff).call(this)}function Bf(e){return e.controls?document.getElementById(e.controls):null}function Vf(){let e=Af.call(R(q,this)),t=jf.call(R(q,this)),n=kf.call(R(q,this));if(!e||!t)return;if(Ef.call(R(q,this))||this.equalWidth||n.length===0){R(q,this,Uf).call(this,[]);return}n.forEach(e=>e.removeAttribute(`hidden`)),t.hidden=!0,e.classList.add(`tabs__tab-group--measuring`);let r=R(q,this,Hf).call(this,e),i=n.map(e=>e.offsetWidth);if(e.classList.remove(`tabs__tab-group--measuring`),i.reduce((e,t,n)=>e+t+(n?r:0),0)<=e.clientWidth+1){R(q,this,Uf).call(this,[]);return}t.hidden=!1;let a=e.clientWidth,o=[],s=0;for(let e=0;e<n.length;e++){let t=i[e]+(o.length?r:0);if(s+t>a+1)break;s+=t,o.push(e)}let c=this.selectedIndex;if(c>=0&&c<n.length&&!o.includes(c)){let e=i[c];for(;o.length&&s+e+r>a;){let e=o.pop();s-=i[e]+(o.length?r:0)}o.push(c)}let l=new Set(o);R(q,this,Uf).call(this,n.map((e,t)=>t).filter(e=>!l.has(e)))}function Hf(e){let t=parseFloat(getComputedStyle(e).columnGap);return Number.isFinite(t)?t:0}function Uf(e){let t=jf.call(R(q,this)),n=new Set(e);if(kf.call(R(q,this)).forEach((e,t)=>{e.toggleAttribute(`hidden`,n.has(t))}),L(gf,this,e),!t)return;t.hidden=e.length===0;let r=JSON.stringify(e.map(e=>{let t=kf.call(R(q,this))[e];return[e,t.textContent?.trim()??``,t.disabled]}));r!==I(_f,this)&&(L(_f,this,r),t.actions=R(q,this,Wf).call(this))}function Wf(){return I(gf,this).map(e=>{let t=kf.call(R(q,this))[e];return{label:t.textContent?.trim()??``,disabled:t.disabled,onClick:()=>R(q,this,Gf).call(this,e)}})}function Gf(e){let t=kf.call(R(q,this))[e];if(!t||!R(q,this,Pf).call(this,e))return;let n=jf.call(R(q,this));n&&(n.open=!1),this.selectedIndex=e,R(q,this,Vf).call(this),t.focus()}function Kf(e,t){let n=kf.call(R(q,this))[e];n&&R(q,this,Pf).call(this,e)&&(this.selectedIndex=e,t&&n.focus())}function qf(e){if(!Df.call(R(q,this)).has(e.key))return;let t=R(q,this,Jf).call(this,e.key);t!==-1&&R(q,this,Kf).call(this,t,!0)}function Jf(e){let t=kf.call(R(q,this)),n=e=>R(q,this,Pf).call(this,e)&&!t[e].hidden;if(e===`Home`)return t.findIndex((e,t)=>n(t));if(e===`End`){for(let e=t.length-1;e>=0;e--)if(n(e))return e;return-1}let r=e===`ArrowRight`||e===`ArrowDown`?1:-1;for(let e=1;e<=t.length;e++){let i=((this.selectedIndex+r*e)%t.length+t.length)%t.length;if(n(i))return i}return-1}Tf.styles=[ee,sf],D([j({type:Number,attribute:`selected-index`,reflect:!0})],Tf.prototype,`selectedIndex`,null),D([j({reflect:!0})],Tf.prototype,`placement`,void 0),D([j({reflect:!0})],Tf.prototype,`appearance`,void 0),D([j()],Tf.prototype,`label`,void 0),D([j({type:Boolean,reflect:!0,attribute:`equal-width`})],Tf.prototype,`equalWidth`,void 0),D([j({attribute:`sync-location-hash`,converter:{fromAttribute:e=>e!==`false`}})],Tf.prototype,`syncLocationHash`,void 0),D([j({reflect:!0})],Tf.prototype,`layout`,null),D([j({reflect:!0})],Tf.prototype,`size`,void 0),Tf.disableWarning?.(`change-in-update`),customElements.get(`craft-tabs`)||customElements.define(`craft-tabs`,Tf);var Yf=k`
  :host {
    display: inline-flex;
    padding-inline: var(--c-tab-padding-inline, 0);
    padding-block: var(--c-tab-padding-block, 0.5em);
    position: relative;
    /* Keeps the hover fill below behind the label, but not behind the page. */
    isolation: isolate;
    cursor: pointer;
  }

  /*
   * The display above is an author style, so it beats the UA's [hidden] rule —
   * without this a tab collapsed into <craft-tabs>' overflow menu would keep
   * its space in the strip.
   */
  :host([hidden]) {
    display: none;
  }

  /*
   * The selected indicator. Its geometry comes from custom properties so the
   * strip can move it without knowing anything about this shadow root: the
   * defaults below are the block-start placement (a rule underneath, pulled
   * 1px down to sit on top of the strip's border), and the other placements
   * publish the vars that move it to the edge facing the panels. It spans the
   * label rather than the padding around it.
   */
  :host::after {
    content: '';
    position: absolute;
    display: block;
    background-color: transparent;
    inset-block-start: var(--c-tab-indicator-inset-block-start, auto);
    inset-block-end: var(--c-tab-indicator-inset-block-end, -1px);
    inset-inline-start: var(
      --c-tab-indicator-inset-inline-start,
      var(--c-tab-padding-inline, 0)
    );
    inset-inline-end: var(
      --c-tab-indicator-inset-inline-end,
      var(--c-tab-padding-inline, 0)
    );
    block-size: var(--c-tab-indicator-block-size, calc(2rem / 16));
    inline-size: var(--c-tab-indicator-inline-size, auto);
  }

  :host([selected])::after {
    background-color: var(
      --c-tab-indicator-fill-active,
      var(--c-color-accent-fill-loud)
    );
  }

  @media (forced-colors: active) {
    :host([selected])::after {
      background-color: Highlight;
    }
  }

  /*
   * The hover fill, like the sidebar nav's: shorter than the tab and centered
   * in it, so it stays clear of the strip's rule and the selected indicator.
   * It's drawn on ::before rather than the host's background for that reason.
   */
  @media (hover: hover) {
    :host(:hover:not([selected]):not([disabled]))::before {
      content: '';
      position: absolute;
      inset-inline: 0;
      inset-block: 0;
      /* The set height for a one-line label, growing a line at a time as the
         label wraps: the tab's content box less one line is the extra lines. */
      --_fill-block-size: var(--c-tab-fill-block-size, calc(30em / 14));
      block-size: min(
        100%,
        max(
          var(--_fill-block-size),
          100% - 2 * var(--c-tab-padding-block, 0.5em) - 1lh +
            var(--_fill-block-size)
        )
      );
      margin-block: auto;
      z-index: -1;
      border-radius: var(--c-radius-md);
      background-color: var(
        --c-tab-fill-hover,
        color-mix(in oklab, var(--c-color-mix-hover), transparent)
      );
    }
  }

  /* Forced colors drop the fill, so a hovered tab shows the indicator instead. */
  @media (forced-colors: active) {
    :host(:hover:not([selected]):not([disabled]))::after {
      background-color: CanvasText;
    }
  }

  :host([selected]) {
    cursor: default;
    font-weight: var(--c-tab-font-weight-active, var(--font-weight-semibold));
  }

  /* A hidden copy of the label in the selected weight reserves its width,
     so selecting a tab doesn't shift the strip. */
  .tab__label {
    display: inline-flex;
    flex-direction: column;
    min-width: 0;
  }

  ::slotted([slot='prefix']) {
    align-self: center;
    margin-inline-end: var(--c-spacing-sm);
  }

  ::slotted([slot='suffix']) {
    align-self: center;
    margin-inline-start: var(--c-spacing-sm);
  }

  /* Truncated only when <craft-tabs> asks, as it does for a selected tab that
     doesn't fit; otherwise a label wraps. */
  .tab__text {
    display: block;
    overflow: var(--_tab-text-overflow, visible);
    text-overflow: ellipsis;
    white-space: var(--_tab-text-wrap, normal);
    ${fe}
  }

  .tab__label::after {
    content: attr(data-text);
    block-size: 0;
    overflow: hidden;
    visibility: hidden;
    user-select: none;
    pointer-events: none;
    font-weight: var(--c-tab-font-weight-active, var(--font-weight-semibold));
  }

  /*
   * Out of hit-testing, not just dimmed: <craft-tabs> binds its click handler
   * to every tab, so a disabled tab that still takes pointer events would
   * select itself.
   */
  :host([disabled]) {
    cursor: default;
    /* A token rather than opacity, which dims the label below the contrast
       floor and reads as a real violation to auditing tools. */
    color: var(--c-tab-text-disabled, var(--c-status-disabled-text));
    pointer-events: none;
  }
`,Xf=class extends M{constructor(...e){super(...e),this.disabled=!1,this.controls=null,this._lightDom=new x(this,{characterData:!0})}get selected(){return this.hasAttribute(`selected`)}render(){return O`<slot name="prefix" class="tab__prefix"></slot
      ><span class="tab__label" data-text="${this.textContent?.trim()??``}"
        ><span class="tab__text"><slot></slot></span></span
      ><slot name="suffix" class="tab__suffix"></slot>`}};Xf.styles=[ee,Yf],D([j({type:Boolean,reflect:!0})],Xf.prototype,`disabled`,void 0),D([j({reflect:!0})],Xf.prototype,`controls`,void 0),customElements.get(`craft-tab`)||customElements.define(`craft-tab`,Xf);var Zf=class{diff(e,t,n={}){let r;typeof n==`function`?(r=n,n={}):`callback`in n&&(r=n.callback);let i=this.castInput(e,n),a=this.castInput(t,n),o=this.removeEmpty(this.tokenize(i,n)),s=this.removeEmpty(this.tokenize(a,n));return this.diffWithOptionsObj(o,s,n,r)}diffWithOptionsObj(e,t,n,r){let i=e=>{if(e=this.postProcess(e,n),r)setTimeout(function(){r(e)},0);else return e},a=t.length,o=e.length,s=1,c=a+o;n.maxEditLength!=null&&(c=Math.min(c,n.maxEditLength));let l=n.timeout??1/0,u=Date.now()+l,d=[{oldPos:-1,lastComponent:void 0}],f=this.extractCommon(d[0],t,e,0,n);if(d[0].oldPos+1>=o&&f+1>=a)return i(this.buildValues(d[0].lastComponent,t,e));let p=-1/0,m=1/0,h=()=>{for(let r=Math.max(p,-s);r<=Math.min(m,s);r+=2){let s,c=d[r-1],l=d[r+1];c&&(d[r-1]=void 0);let u=!1;if(l){let e=l.oldPos-r;u=l&&0<=e&&e<a}let h=c&&c.oldPos+1<o;if(!u&&!h)d[r]=void 0;else{if(s=!h||u&&c.oldPos<l.oldPos?this.addToPath(l,!0,!1,0,n):this.addToPath(c,!1,!0,1,n),f=this.extractCommon(s,t,e,r,n),s.oldPos+1>=o&&f+1>=a)return i(this.buildValues(s.lastComponent,t,e))||!0;d[r]=s,s.oldPos+1>=o&&(m=Math.min(m,r-1)),f+1>=a&&(p=Math.max(p,r+1))}}s++};if(r)(function e(){setTimeout(function(){if(s>c||Date.now()>u)return r(void 0);h()||e()},0)})();else for(;s<=c&&Date.now()<=u;){let e=h();if(e)return e}}addToPath(e,t,n,r,i){let a=e.lastComponent;return a&&!i.oneChangePerToken&&a.added===t&&a.removed===n?{oldPos:e.oldPos+r,lastComponent:{count:a.count+1,added:t,removed:n,previousComponent:a.previousComponent}}:{oldPos:e.oldPos+r,lastComponent:{count:1,added:t,removed:n,previousComponent:a}}}extractCommon(e,t,n,r,i){let a=t.length,o=n.length,s=e.oldPos,c=s-r,l=0;for(;c+1<a&&s+1<o&&this.equals(n[s+1],t[c+1],i);)c++,s++,l++,i.oneChangePerToken&&(e.lastComponent={count:1,previousComponent:e.lastComponent,added:!1,removed:!1});return l&&!i.oneChangePerToken&&(e.lastComponent={count:l,previousComponent:e.lastComponent,added:!1,removed:!1}),e.oldPos=s,c}equals(e,t,n){return n.comparator?n.comparator(e,t):e===t||!!n.ignoreCase&&e.toLowerCase()===t.toLowerCase()}removeEmpty(e){let t=[];for(let n=0;n<e.length;n++)e[n]&&t.push(e[n]);return t}castInput(e,t){return e}tokenize(e,t){return Array.from(e)}join(e){return e.join(``)}postProcess(e,t){return e}get useLongestToken(){return!1}buildValues(e,t,n){let r=[],i;for(;e;)r.push(e),i=e.previousComponent,delete e.previousComponent,e=i;r.reverse();let a=r.length,o=0,s=0,c=0;for(;o<a;o++){let e=r[o];if(e.removed)e.value=this.join(n.slice(c,c+e.count)),c+=e.count;else{if(!e.added&&this.useLongestToken){let r=t.slice(s,s+e.count);r=r.map(function(e,t){let r=n[c+t];return r.length>e.length?r:e}),e.value=this.join(r)}else e.value=this.join(t.slice(s,s+e.count));s+=e.count,e.added||(c+=e.count)}}return r}};new class extends Zf{};function Qf(e,t){let n=0;for(;n<e.length&&n<t.length;n++)if(e[n]!=t[n])return e.slice(0,n);return e.slice(0,n)}function $f(e,t){let n;if(!e||!t||e[e.length-1]!=t[t.length-1])return``;for(n=0;n<e.length&&n<t.length;n++)if(e[e.length-(n+1)]!=t[t.length-(n+1)])return e.slice(-n);return e.slice(-n)}function ep(e,t,n){if(e.slice(0,t.length)!=t)throw Error(`string ${JSON.stringify(e)} doesn't start with prefix ${JSON.stringify(t)}; this is a bug`);return n+e.slice(t.length)}function tp(e,t,n){if(!t)return e+n;if(e.slice(-t.length)!=t)throw Error(`string ${JSON.stringify(e)} doesn't end with suffix ${JSON.stringify(t)}; this is a bug`);return e.slice(0,-t.length)+n}function np(e,t){return ep(e,t,``)}function rp(e,t){return tp(e,t,``)}function ip(e,t){return t.slice(0,ap(e,t))}function ap(e,t){let n=0;e.length>t.length&&(n=e.length-t.length);let r=t.length;e.length<t.length&&(r=e.length);let i=Array(r),a=0;i[0]=0;for(let e=1;e<r;e++){for(t[e]==t[a]?i[e]=i[a]:i[e]=a;a>0&&t[e]!=t[a];)a=i[a];t[e]==t[a]&&a++}a=0;for(let r=n;r<e.length;r++){for(;a>0&&e[r]!=t[a];)a=i[a];e[r]==t[a]&&a++}return a}function op(e,t){let n=[];for(let r of Array.from(t.segment(e))){let e=r.segment;n.length&&/\s/.test(n[n.length-1])&&/\s/.test(e)?n[n.length-1]+=e:n.push(e)}return n}function sp(e,t){if(t)return lp(e,t)[1];let n;for(n=e.length-1;n>=0&&e[n].match(/\s/);n--);return e.substring(n+1)}function cp(e,t){if(t)return lp(e,t)[0];let n=e.match(/^\s*/);return n?n[0]:``}function lp(e,t){if(!t)return[cp(e),sp(e)];if(t.resolvedOptions().granularity!=`word`)throw Error(`The segmenter passed must have a granularity of "word"`);let n=op(e,t),r=n[0],i=n[n.length-1];return[/\s/.test(r)?r:``,/\s/.test(i)?i:``]}var up=`a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}`,dp=RegExp(`[${up}]+|\\s+|[^${up}]`,`ug`);new class extends Zf{equals(e,t,n){return n.ignoreCase&&(e=e.toLowerCase(),t=t.toLowerCase()),e.trim()===t.trim()}tokenize(e,t={}){let n;if(t.intlSegmenter){let r=t.intlSegmenter;if(r.resolvedOptions().granularity!=`word`)throw Error(`The segmenter passed must have a granularity of "word"`);n=op(e,r)}else n=e.match(dp)||[];let r=[],i=null;return n.forEach(e=>{/\s/.test(e)?i==null?r.push(e):r.push(r.pop()+e):i!=null&&/\s/.test(i)?r[r.length-1]==i?r.push(r.pop()+e):r.push(i+e):r.push(e),i=e}),r}join(e){return e.map((e,t)=>t==0?e:e.replace(/^\s+/,``)).join(``)}postProcess(e,t){if(!e||t.oneChangePerToken)return e;let n=null,r=null,i=null;return e.forEach(e=>{e.added?r=e:e.removed?i=e:((r||i)&&fp(n,i,r,e,t.intlSegmenter),n=e,r=null,i=null)}),(r||i)&&fp(n,i,r,null,t.intlSegmenter),e}};function fp(e,t,n,r,i){if(t&&n){let[a,o]=lp(t.value,i),[s,c]=lp(n.value,i);if(e){let r=Qf(a,s);e.value=tp(e.value,s,r),t.value=np(t.value,r),n.value=np(n.value,r)}if(r){let e=$f(o,c);r.value=ep(r.value,c,e),t.value=rp(t.value,e),n.value=rp(n.value,e)}}else if(n){if(e){let e=cp(n.value,i);n.value=n.value.substring(e.length)}if(r){let e=cp(r.value,i);r.value=r.value.substring(e.length)}}else if(e&&r){let n=cp(r.value,i),[a,o]=lp(t.value,i),s=Qf(n,a);t.value=np(t.value,s);let c=$f(np(n,s),o);t.value=rp(t.value,c),r.value=ep(r.value,n,c),e.value=tp(e.value,n,n.slice(0,n.length-c.length))}else if(r){let e=cp(r.value,i),n=ip(sp(t.value,i),e);t.value=rp(t.value,n)}else if(e){let n=ip(sp(e.value,i),cp(t.value,i));t.value=np(t.value,n)}}var pp=new class extends Zf{tokenize(e){let t=RegExp(`(\\r?\\n)|[${up}]+|[^\\S\\n\\r]+|[^${up}]`,`ug`);return e.match(t)||[]}};function mp(e,t,n){return pp.diff(e,t,n)}new class extends Zf{constructor(){super(...arguments),this.tokenize=hp}equals(e,t,n){return n.ignoreWhitespace?(n.newlineIsToken&&e.includes(`
`)||(e=e.trim()),n.newlineIsToken&&t.includes(`
`)||(t=t.trim())):n.ignoreNewlineAtEof&&!n.newlineIsToken&&(e.endsWith(`
`)&&(e=e.slice(0,-1)),t.endsWith(`
`)&&(t=t.slice(0,-1))),super.equals(e,t,n)}};function hp(e,t){t.stripTrailingCr&&(e=e.replace(/\r\n/g,`
`));let n=[],r=e.split(/(\n|\r\n)/);r[r.length-1]||r.pop();for(let e=0;e<r.length;e++){let i=r[e];e%2&&!t.newlineIsToken?n[n.length-1]+=i:n.push(i)}return n}function gp(e){return e==`.`||e==`!`||e==`?`}new class extends Zf{tokenize(e){let t=[],n=0;for(let r=0;r<e.length;r++){if(r==e.length-1){t.push(e.slice(n));break}if(gp(e[r])&&e[r+1].match(/\s/)){for(t.push(e.slice(n,r+1)),r=n=r+1;e[r+1]?.match(/\s/);)r++;t.push(e.slice(n,r+1)),n=r+1}}return t}},new class extends Zf{tokenize(e){return e.split(/([{}:;,]|\s+)/)}},new class extends Zf{constructor(){super(...arguments),this.tokenize=hp}get useLongestToken(){return!0}castInput(e,t){let{undefinedReplacement:n,stringifyReplacer:r=(e,t)=>t===void 0?n:t}=t;return typeof e==`string`?e:JSON.stringify(_p(e,null,null,r),null,`  `)}equals(e,t,n){return super.equals(e.replace(/,([\r\n])/g,`$1`),t.replace(/,([\r\n])/g,`$1`),n)}};function _p(e,t,n,r,i){t||=[],n||=[],r&&(e=r(i===void 0?``:i,e));let a=0;for(;a<t.length;a+=1)if(t[a]===e)return n[a];let o;if(Object.prototype.toString.call(e)===`[object Array]`){for(t.push(e),o=Array(e.length),n.push(o),a=0;a<e.length;a+=1)o[a]=_p(e[a],t,n,r,String(a));return t.pop(),n.pop(),o}if(e&&e.toJSON&&(e=e.toJSON()),typeof e==`object`&&e){t.push(e),o={},n.push(o);let i=[],s;for(s in e)Object.prototype.hasOwnProperty.call(e,s)&&i.push(s);for(i.sort(),a=0;a<i.length;a+=1)s=i[a],o[s]=_p(e[s],t,n,r,s);t.pop(),n.pop()}else o=e;return o}new class extends Zf{tokenize(e){return e.slice()}join(e){return e}removeEmpty(e){return e}};var vp=e=>!e.added&&!e.removed;function yp(e,t){let n=mp(e,t,{timeout:100})??[{value:e,added:!1,removed:!0,count:1},{value:t,added:!0,removed:!1,count:1}],r=[],i=``,a=``,o=()=>{i&&r.push({value:i,added:!1,removed:!0,count:1}),a&&r.push({value:a,added:!0,removed:!1,count:1}),i=a=``};return n.forEach((e,t)=>{let s=n[t+1],c=vp(e)&&/^[^\S\r\n\u2028\u2029]+$/.test(e.value)&&!!(i||a)&&s!==void 0&&!vp(s);(e.removed||c)&&(i+=e.value),(e.added||c)&&(a+=e.value),vp(e)&&!c&&(o(),r.push(e))}),o(),r}function bp(e,t,n=[],r=!1){if(!e)return{pieces:[{kind:`equal`,parts:[{text:t.map(e=>e.value).join(``),marked:!1}]}],collapsible:!1};let i=n.flatMap(t=>{let n=e.indexOf(t);return n===-1?[]:[[n,n+t.length]]}),a=[],o=0,s=!1;return t.forEach((e,n)=>{let c=e.value;if(e.added){a.push({kind:`insert`,parts:[{text:c,marked:!1}]});return}let l=o;if(o+=c.length,e.removed||c.length<=200){a.push({kind:e.removed?`delete`:`equal`,parts:wp(c,l,i)});return}let u=[],d={kind:`gap`,parts:[{text:`…`,marked:!1}]},f=0;for(let[e,r]of xp(c,l,n>0,n<t.length-1,i))e>f&&u.push(d),u.push({kind:`equal`,parts:wp(c.slice(e,r),l+e,i)}),f=r;f<c.length&&u.push(d),s||=u.includes(d),a.push(...r?[{kind:`equal`,parts:wp(c,l,i)}]:u)}),{pieces:a,collapsible:s}}function xp(e,t,n,r,i){let a=[];n&&a.push([0,80]),r&&a.push([e.length-80,e.length]);for(let[n,r]of i)n<t+e.length&&r>t&&a.push([n-t-40,r-t+40]);if(!a.length)return[[0,e.length]];let o=[];for(let[t,n]of a.map(([t,n])=>[Sp(e,Math.max(t,0)),Cp(e,Math.min(n,e.length))]).sort((e,t)=>e[0]-t[0])){let e=o.at(-1);e&&t-e[1]<40?e[1]=Math.max(e[1],n):o.push([t,n])}return o[0][0]<40&&(o[0][0]=0),e.length-o.at(-1)[1]<40&&(o.at(-1)[1]=e.length),o}function Sp(e,t){let n=e.slice(0,t).search(/\s\S*$/);return t===0||n===-1?0:n+1}function Cp(e,t){let n=e.slice(t).search(/\s/);return n===-1?e.length:t+n}function wp(e,t,n){let r=(e,t)=>n.some(([n,r])=>n<t&&r>e),i=new Set([0,e.length]);for(let[r,a]of n)i.add(Math.min(Math.max(r-t,0),e.length)),i.add(Math.min(Math.max(a-t,0),e.length));let a=[...i].sort((e,t)=>e-t);return a.slice(1).flatMap((n,i)=>{let o=a[i];return n>o?[{text:e.slice(o,n),marked:r(t+o,t+n)}]:[]})}var Tp=k`
  :host {
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: var(--c-spacing-md);
  }

  :host([hidden]) {
    display: none;
  }

  .text {
    margin: 0;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    line-height: 1.6;
  }

  del,
  ins {
    border-radius: var(--c-radius-sm);
    padding-inline: 0.125em;
  }

  del {
    background: var(--c-color-danger-fill-quiet);
    color: var(--c-color-danger-on-quiet);
    text-decoration: line-through;
  }

  ins {
    background: var(--c-color-success-fill-quiet);
    color: var(--c-color-success-on-quiet);
    text-decoration: underline;
  }

  del + ins {
    margin-inline-start: 0.25em;
  }

  mark {
    background: none;
    color: inherit;
    text-decoration: underline wavy var(--c-color-warning-border-normal);
    text-decoration-skip-ink: none;
    text-underline-offset: 0.25em;
  }

  .gap {
    padding-inline: 0.25em;
  }
`,Ep=class extends M{constructor(...e){super(...e),this.current=``,this.proposed=``,this.highlights=[],this.collapse=!1,this.label=``,this.expanded=!1,this.changes=[]}willUpdate(e){(e.has(`current`)||e.has(`proposed`))&&(this.changes=yp(this.current,this.proposed),this.expanded=!1)}render(){let{pieces:e,collapsible:t}=bp(this.current,this.changes,this.highlights,!this.collapse||this.expanded),n=e.map(e=>this.renderPiece(e));return O`
      <p id="text" class="text" part="text">${n}</p>
      ${this.collapse&&t?O`<craft-button
              part="toggle"
              type="button"
              variant="plain"
              size="small"
              flush="inline"
              aria-controls="text"
              aria-expanded=${this.expanded?`true`:`false`}
              @click=${()=>this.expanded=!this.expanded}
            >
              ${this.expanded?P(`Show changes only`):P(`Show full text`)}${this.label?O`<span class="cp-visually-hidden"> ${this.label}</span>`:A}
            </craft-button>`:A}
    `}renderPiece(e){let t=e.parts.map(e=>e.marked?O`<mark>${e.text}</mark>`:O`${e.text}`);switch(e.kind){case`gap`:return O`<span class="gap"
          ><span aria-hidden="true">${t}</span
          ><span class="cp-visually-hidden">${P(`Unchanged text`)}</span></span
        >`;case`delete`:return O`<del
          ><span class="cp-visually-hidden">${P(`Deleted:`)} </span>${t}</del
        >`;case`insert`:return O`<ins
          ><span class="cp-visually-hidden">${P(`Inserted:`)} </span
          >${t}</ins
        >`;default:return t}}};Ep.styles=[y,Tp],D([j()],Ep.prototype,`current`,void 0),D([j()],Ep.prototype,`proposed`,void 0),D([j({type:Array})],Ep.prototype,`highlights`,void 0),D([j({type:Boolean,reflect:!0})],Ep.prototype,`collapse`,void 0),D([j()],Ep.prototype,`label`,void 0),D([N()],Ep.prototype,`expanded`,void 0),customElements.get(`craft-text-diff`)||customElements.define(`craft-text-diff`,Ep);var Dp=new Map;function Op(e){var t=Dp.get(e);t&&t.destroy()}function kp(e){var t=Dp.get(e);t&&t.update()}var Ap=null;typeof window>`u`?((Ap=function(e){return e}).destroy=function(e){return e},Ap.update=function(e){return e}):((Ap=function(e,t){return e&&Array.prototype.forEach.call(e.length?e:[e],function(e){return function(e){if(e&&e.nodeName&&e.nodeName===`TEXTAREA`&&!Dp.has(e)){var t,n=null,r=window.getComputedStyle(e),i=(t=e.value,function(){o({testForHeightReduction:t===``||!e.value.startsWith(t),restoreTextAlign:null}),t=e.value}),a=function(t){e.removeEventListener(`autosize:destroy`,a),e.removeEventListener(`autosize:update`,s),e.removeEventListener(`input`,i),window.removeEventListener(`resize`,s),Object.keys(t).forEach(function(n){return e.style[n]=t[n]}),Dp.delete(e)}.bind(e,{height:e.style.height,resize:e.style.resize,textAlign:e.style.textAlign,overflowY:e.style.overflowY,overflowX:e.style.overflowX,wordWrap:e.style.wordWrap});e.addEventListener(`autosize:destroy`,a),e.addEventListener(`autosize:update`,s),e.addEventListener(`input`,i),window.addEventListener(`resize`,s),e.style.overflowX=`hidden`,e.style.wordWrap=`break-word`,Dp.set(e,{destroy:a,update:s}),s()}function o(t){var i,a,s=t.restoreTextAlign,c=s===void 0?null:s,l=t.testForHeightReduction,u=l===void 0||l,d=r.overflowY;if(e.scrollHeight!==0&&(r.resize===`vertical`?e.style.resize=`none`:r.resize===`both`&&(e.style.resize=`horizontal`),u&&(i=function(e){for(var t=[];e&&e.parentNode&&e.parentNode instanceof Element;)e.parentNode.scrollTop&&t.push([e.parentNode,e.parentNode.scrollTop]),e=e.parentNode;return function(){return t.forEach(function(e){var t=e[0],n=e[1];t.style.scrollBehavior=`auto`,t.scrollTop=n,t.style.scrollBehavior=null})}}(e),e.style.height=``),a=r.boxSizing===`content-box`?e.scrollHeight-(parseFloat(r.paddingTop)+parseFloat(r.paddingBottom)):e.scrollHeight+parseFloat(r.borderTopWidth)+parseFloat(r.borderBottomWidth),r.maxHeight!==`none`&&a>parseFloat(r.maxHeight)?(r.overflowY===`hidden`&&(e.style.overflow=`scroll`),a=parseFloat(r.maxHeight)):r.overflowY!==`hidden`&&(e.style.overflow=`hidden`),e.style.height=a+`px`,c&&(e.style.textAlign=c),i&&i(),n!==a&&(e.dispatchEvent(new Event(`autosize:resized`,{bubbles:!0})),n=a),d!==r.overflow&&!c)){var f=r.textAlign;r.overflow===`hidden`&&(e.style.textAlign=f===`start`?`end`:`start`),o({restoreTextAlign:f,testForHeightReduction:!0})}}function s(){o({testForHeightReduction:!0,restoreTextAlign:null})}}(e)}),e}).destroy=function(e){return e&&Array.prototype.forEach.call(e.length?e:[e],Op),e},Ap.update=function(e){return e&&Array.prototype.forEach.call(e.length?e:[e],kp),e});var jp=Ap,Mp=k`
  :host([monospace]) ::slotted([slot='input']) {
    font-family: var(--c-font-mono, monospace) !important;
    font-size: var(--c-text-sm);
  }

  ::slotted(label) {
    font-weight: 600;
  }

  ::slotted([slot='input']) {
    ${_e}
    padding-block: var(--_spacing-block);
    line-height: var(--leading-normal);
    resize: vertical;
  }

  :host {
    --_spacing-block: var(--c-textarea-spacing-block, var(--c-spacing-md));
  }

  @supports (field-sizing: content) {
    /* Matches the selector that makes the textarea content-box. */
    .input-group__container > .input-group__input ::slotted([slot='input']) {
      box-sizing: border-box;
      --_block-offset: calc(
        2 * (var(--_spacing-block, 0px) + var(--_input-border-width, 0px))
      );
      field-sizing: content;
      min-block-size: calc(var(--_rows) * 1lh + var(--_block-offset));
      max-block-size: calc(var(--_max-rows) * 1lh + var(--_block-offset));
      /* Scrolls once it stops growing, even where the page hides overflow. */
      overflow-y: auto !important;
    }
  }

  .input-group__container
    > .input-group__input:has(> .chars-left)
    ::slotted([slot='input']) {
    --_chars-left-room: calc(1lh + var(--c-spacing-sm));
    --_block-offset: calc(
      2 * (var(--_spacing-block, 0px) + var(--_input-border-width, 0px)) +
        var(--_chars-left-room)
    );
    padding-block-end: calc(var(--_spacing-block) + var(--_chars-left-room));
    padding-inline-end: var(--c-input-spacing-inline);
  }

  .input-group__input > .chars-left {
    --_chars-left-inset: calc(
      var(--c-input-spacing-inline) + var(--c-form-control-border-width)
    );
    inset-block-end: var(--_chars-left-inset);
    inset-inline-end: var(--_chars-left-inset);
    block-size: auto;
    line-height: 1;
  }

  @supports (text-box: trim-both cap alphabetic) {
    .input-group__container
      > .input-group__input:has(> .chars-left)
      ::slotted([slot='input']) {
      --_chars-left-room: calc(1cap + var(--c-spacing-sm));
    }

    .input-group__input > .chars-left > [aria-hidden] {
      text-box: trim-both cap alphabetic;
    }
  }
`,Np=typeof CSS<`u`&&CSS.supports?.(`field-sizing`,`content`),Pp=new WeakMap,Fp=new WeakMap,Ip=new WeakMap,Lp=new WeakMap,Rp=new WeakSet,zp=new WeakMap,Bp=class extends le(pe(M)){constructor(...e){super(...e),F(this,Rp),this.rows=2,this.maxRows=30,this.monospace=!1,z(this,Pp,void 0),z(this,Fp,void 0),z(this,Ip,void 0),z(this,Lp,null),z(this,zp,e=>{L(Lp,this,e.target.style.height)})}get slots(){return{...super.slots,input:()=>document.createElement(`textarea`)}}get _control(){return super._control}connectedCallback(){super.connectedCallback();let e=this._control;e&&!Np&&(jp(e),L(Ip,this,new IntersectionObserver(()=>this.resizeTextarea())),I(Ip,this).observe(this)),R(Rp,this,Hp).call(this)}_pushToControl(e){super._pushToControl(e),e.has(`rows`)&&this._control&&(this._control.rows=this.rows),e.has(`maxlength`)&&this._control&&(this.maxlength&&this.maxlength>0?this._control.maxLength=this.maxlength:e.get(`maxlength`)!==void 0&&this._control.removeAttribute(`maxlength`))}updated(e){super.updated(e),e.has(`value`)&&this.resizeTextarea(),(e.has(`rows`)||e.has(`maxRows`)||e.has(`size`)||e.has(`monospace`))&&R(Rp,this,Vp).call(this)}resizeTextarea(){this._control&&!Np&&jp.update(this._control)}disconnectedCallback(){super.disconnectedCallback(),I(Ip,this)?.disconnect(),L(Ip,this,void 0),this._control&&jp.destroy(this._control),I(Pp,this)?.disconnect(),L(Pp,this,void 0),I(Fp,this)?.disconnect(),L(Fp,this,void 0),this._control?.removeEventListener(`autosize:resized`,I(zp,this))}};function Vp(){let e=this._control;if(!e)return;if(Np){e.style.setProperty(`--_rows`,String(this.rows)),Number.isFinite(this.maxRows)?e.style.setProperty(`--_max-rows`,String(this.maxRows)):e.style.removeProperty(`--_max-rows`);return}if(!Number.isFinite(this.maxRows)){e.style.removeProperty(`max-height`),this.resizeTextarea();return}let{value:t}=e;e.value=``,this.resizeTextarea();let n=getComputedStyle(e),r=parseFloat(n.lineHeight)||parseFloat(n.height)/this.rows,i=parseFloat(n.paddingTop)+parseFloat(n.paddingBottom),a=parseFloat(n.borderTopWidth)+parseFloat(n.borderBottomWidth),o=n.boxSizing===`border-box`?i+a:0;e.style.maxHeight=`${r*this.maxRows+o}px`,e.value=t,this.resizeTextarea()}function Hp(){let e=this._control;Np||e&&typeof ResizeObserver<`u`&&typeof MutationObserver<`u`&&(L(Lp,this,e.style.height),e.style.removeProperty(`resize`),e.addEventListener(`autosize:resized`,I(zp,this)),L(Fp,this,new MutationObserver(()=>{e.style.resize!==``&&e.style.removeProperty(`resize`)})),I(Fp,this).observe(e,{attributes:!0,attributeFilter:[`style`]}),L(Pp,this,new ResizeObserver(()=>{if(e.style.height===I(Lp,this))return;let t=e.style.height;jp.destroy(e),e.style.height=t,e.style.removeProperty(`overflow`),I(Fp,this)?.disconnect(),L(Fp,this,void 0),I(Pp,this)?.disconnect(),L(Pp,this,void 0)})),I(Pp,this).observe(e))}Bp.styles=[T,k`
      .input-group__container > .input-group__input ::slotted(.form-control) {
        box-sizing: content-box;
        /* Keeps Firefox from reserving height for a horizontal scrollbar. */
        overflow-x: hidden;
      }

      :host([disabled]) ::slotted(textarea) {
        user-select: none;
      }
    `,S,C,Mp],D([j({type:Number,reflect:!0})],Bp.prototype,`maxlength`,void 0),D([j({type:Number,reflect:!0})],Bp.prototype,`rows`,void 0),D([j({attribute:`max-rows`,converter:{fromAttribute:e=>e===`none`?1/0:e===null?30:Number(e)}})],Bp.prototype,`maxRows`,void 0),D([j({type:Boolean,reflect:!0})],Bp.prototype,`monospace`,void 0),D([j({type:String,reflect:!0})],Bp.prototype,`size`,void 0),customElements.get(`craft-textarea`)||customElements.define(`craft-textarea`,Bp);var Up=k`
  :host {
    display: block;
    min-width: 0;
  }

  :host([hidden]) {
    display: none;
  }

  .timeline-item {
    position: relative;
    display: grid;
    grid-template-columns: 1.75rem minmax(0, 1fr);
    gap: var(--c-spacing-md);
    padding-block-end: var(--c-spacing-md);
  }

  :host([last]) .timeline-item {
    padding-block-end: 0;
  }

  .timeline-item::after {
    position: absolute;
    inset-block: calc(var(--c-spacing-md) + 0.875rem)
      calc(-1 * var(--c-spacing-md) - 0.875rem);
    inset-inline-start: 0.85rem;
    width: 1px;
    background: var(--c-color-neutral-border-quiet);
    content: '';
  }

  :host([last]) .timeline-item::after {
    display: none;
  }

  .timeline-item__marker {
    z-index: 1;
    display: grid;
    width: 1.75rem;
    height: 1.75rem;
    place-items: center;
    border: 1px solid var(--c-color-neutral-border-normal);
    border-radius: 50%;
    background: var(--c-color-neutral-fill-quiet);
  }

  .timeline-item__content,
  .timeline-item__header,
  .timeline-item__heading,
  .timeline-item__body {
    min-width: 0;
  }

  .timeline-item__content {
    display: flex;
    flex-direction: column;
    gap: var(--c-spacing-xs);
  }

  .timeline-item__header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
    column-gap: var(--c-spacing-xs);
    padding-block-start: max(0px, (1.75rem - 1lh) / 2);
  }

  .timeline-item__meta {
    position: relative;
    inset-block-start: 1px;
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--c-spacing-xs);
    block-size: 1lh;
    color: var(--c-text-quiet);
    white-space: nowrap;
  }

  .timeline-item__meta slot {
    font-size: var(--c-text-xs);
    line-height: 1;
  }

  .timeline-item__footer {
    color: var(--c-text-quiet);
    font-size: var(--c-text-xs);
  }
`,Wp=class extends M{constructor(...e){super(...e),this.last=!1,this._hasHeading=!1,this._hasMeta=!1,this._hasBody=!1,this._hasFooter=!1,this._lightDomObserver=new MutationObserver(()=>this._syncSlotPresence())}connectedCallback(){super.connectedCallback(),this._syncSlotPresence(),this._lightDomObserver.observe(this,{childList:!0,subtree:!0,attributes:!0,characterData:!0,attributeFilter:[`slot`]})}disconnectedCallback(){super.disconnectedCallback(),this._lightDomObserver.disconnect()}_syncSlotPresence(){this._hasHeading=!!this.querySelector(`:scope > [slot="heading"]`),this._hasMeta=!!this.querySelector(`:scope > [slot="meta"]`),this._hasBody=[...this.childNodes].some(e=>e.nodeType===Node.TEXT_NODE?!!e.textContent?.trim():e instanceof HTMLElement&&!e.slot),this._hasFooter=!!this.querySelector(`:scope > [slot="footer"]`)}render(){return O`
      <div class="timeline-item" part="base">
        <span class="timeline-item__marker" part="marker" aria-hidden="true">
          <slot name="marker"></slot>
        </span>
        <div class="timeline-item__content" part="content">
          ${this._hasHeading||this._hasMeta?O`<div class="timeline-item__header" part="header">
                  ${this._hasHeading?O`<div class="timeline-item__heading" part="heading">
                          <slot name="heading"></slot>
                        </div>`:A}
                  ${this._hasMeta?O`<div class="timeline-item__meta" part="meta">
                          <slot name="meta"></slot>
                        </div>`:A}
                </div>`:A}
          ${this._hasBody?O`<div class="timeline-item__body" part="body">
                  <slot></slot>
                </div>`:A}
          ${this._hasFooter?O`<div class="timeline-item__footer" part="footer">
                  <slot name="footer"></slot>
                </div>`:A}
        </div>
      </div>
    `}};Wp.styles=[Up],D([j({type:Boolean,reflect:!0})],Wp.prototype,`last`,void 0),D([N()],Wp.prototype,`_hasHeading`,void 0),D([N()],Wp.prototype,`_hasMeta`,void 0),D([N()],Wp.prototype,`_hasBody`,void 0),D([N()],Wp.prototype,`_hasFooter`,void 0),customElements.get(`craft-timeline-item`)||customElements.define(`craft-timeline-item`,Wp);var Gp=class{constructor(e,t,{tabInsertsSuggestions:n,firstOptionSelectionMode:r,scrollIntoViewOptions:i}={}){this.input=e,this.list=t,this.tabInsertsSuggestions=n??!0,this.firstOptionSelectionMode=r??`none`,this.scrollIntoViewOptions=i??{block:`nearest`,inline:`nearest`},this.isComposing=!1,this.didAutoAssignLastSelectedId=!1,t.id||=`combobox-${Math.random().toString().slice(2,6)}`,this.ctrlBindings=!!navigator.userAgent.match(/Macintosh/),this.keyboardEventHandler=e=>Kp(e,this),this.compositionEventHandler=e=>Qp(e,this),this.inputHandler=this.clearSelection.bind(this),e.setAttribute(`role`,`combobox`),e.setAttribute(`aria-controls`,t.id),e.setAttribute(`aria-expanded`,`false`),e.setAttribute(`aria-autocomplete`,`list`),e.setAttribute(`aria-haspopup`,`listbox`)}destroy(){this.clearSelection(),this.stop(),this.input.removeAttribute(`role`),this.input.removeAttribute(`aria-controls`),this.input.removeAttribute(`aria-expanded`),this.input.removeAttribute(`aria-autocomplete`),this.input.removeAttribute(`aria-haspopup`)}start(){this.input.setAttribute(`aria-expanded`,`true`),this.input.addEventListener(`compositionstart`,this.compositionEventHandler),this.input.addEventListener(`compositionend`,this.compositionEventHandler),this.input.addEventListener(`input`,this.inputHandler),this.input.addEventListener(`keydown`,this.keyboardEventHandler),this.list.addEventListener(`click`,qp),this.resetSelection()}stop(){this.clearSelection(),this.input.setAttribute(`aria-expanded`,`false`),this.input.removeEventListener(`compositionstart`,this.compositionEventHandler),this.input.removeEventListener(`compositionend`,this.compositionEventHandler),this.input.removeEventListener(`input`,this.inputHandler),this.input.removeEventListener(`keydown`,this.keyboardEventHandler),this.list.removeEventListener(`click`,qp)}indicateDefaultOption(){var e;this.firstOptionSelectionMode===`active`?(e=Array.from(this.list.querySelectorAll(`[role="option"]:not([aria-disabled="true"])`)).filter(Zp)[0])==null||e.setAttribute(`data-combobox-option-default`,`true`):this.firstOptionSelectionMode===`selected`&&this.navigate(1)}navigate(e=1){let t=Array.from(this.list.querySelectorAll(`[aria-selected="true"]`)).filter(Zp)[0],n=Array.from(this.list.querySelectorAll(`[role="option"]`)).filter(Zp),r=n.indexOf(t);if(r===n.length-1&&e===1||r===0&&e===-1){this.clearSelection(),this.input.focus();return}let i=e===1?0:n.length-1;if(t&&r>=0){let t=r+e;t>=0&&t<n.length&&(i=t)}let a=n[i];if(a)for(let e of n)e.removeAttribute(`data-combobox-option-default`),a===e?(!a.id&&!document.getElementById(`${this.list.id}-selected`)&&(a.id=`${this.list.id}-selected`,this.didAutoAssignLastSelectedId=!0),a.id&&this.input.setAttribute(`aria-activedescendant`,a.id),a.setAttribute(`aria-selected`,`true`),Xp(a),a.scrollIntoView(this.scrollIntoViewOptions)):(e.id===`${this.list.id}-selected`&&this.didAutoAssignLastSelectedId&&(e.removeAttribute(`id`),this.didAutoAssignLastSelectedId=!1),e.removeAttribute(`aria-selected`))}clearSelection(){this.input.removeAttribute(`aria-activedescendant`);for(let e of this.list.querySelectorAll(`[aria-selected="true"], [data-combobox-option-default="true"]`))e.removeAttribute(`aria-selected`),e.removeAttribute(`data-combobox-option-default`),e.id===`${this.list.id}-selected`&&this.didAutoAssignLastSelectedId&&(e.removeAttribute(`id`),this.didAutoAssignLastSelectedId=!1)}resetSelection(){this.clearSelection(),this.indicateDefaultOption()}};function Kp(e,t){if(!(e.shiftKey||e.metaKey||e.altKey)&&(t.ctrlBindings||!e.ctrlKey)&&!t.isComposing)switch(e.key){case`Enter`:Jp(t.input,t.list)&&e.preventDefault();break;case`Tab`:t.tabInsertsSuggestions&&Jp(t.input,t.list)&&e.preventDefault();break;case`Escape`:t.clearSelection();break;case`ArrowDown`:t.navigate(1),e.preventDefault();break;case`ArrowUp`:t.navigate(-1),e.preventDefault();break;case`n`:t.ctrlBindings&&e.ctrlKey&&(t.navigate(1),e.preventDefault());break;case`p`:t.ctrlBindings&&e.ctrlKey&&(t.navigate(-1),e.preventDefault());break;default:if(e.ctrlKey)break;t.resetSelection()}}function qp(e){if(!(e.target instanceof Element))return;let t=e.target.closest(`[role="option"]`);t&&t.getAttribute(`aria-disabled`)!==`true`&&Yp(t,{event:e})}function Jp(e,t){let n=t.querySelector(`[aria-selected="true"], [data-combobox-option-default="true"]`);return n?(n.getAttribute(`aria-disabled`)===`true`||n.click(),!0):!1}function Yp(e,t){e.dispatchEvent(new CustomEvent(`combobox-commit`,{bubbles:!0,detail:t}))}function Xp(e){e.dispatchEvent(new Event(`combobox-select`,{bubbles:!0}))}function Zp(e){return!e.hidden&&!(e instanceof HTMLInputElement&&e.type===`hidden`)&&(e.offsetWidth>0||e.offsetHeight>0)}function Qp(e,t){t.isComposing=e.type===`compositionstart`,document.getElementById(t.input.getAttribute(`aria-controls`)||``)&&t.clearSelection()}var $p=class extends Event{constructor(){super(`update`)}},em=new WeakMap,tm=class e extends EventTarget{#e=new MutationObserver(()=>this.#f());#t=new ResizeObserver(()=>this.#d());#n;#r=document.createElement(`div`);#i=document.createElement(`div`);static for(t){let n=em.get(t);return n||(n=new e(t),em.set(t,n)),n}constructor(e){super(),this.#n=new WeakRef(e),this.#r.style.position=`absolute`,this.#r.style.pointerEvents=`none`,this.#r.setAttribute(`aria-hidden`,`true`),this.#r.appendChild(this.#i),this.#i.style.pointerEvents=`none`,this.#i.style.userSelect=`none`,this.#i.style.overflow=`hidden`,this.#i.style.display=`block`,this.#i.style.visibility=`hidden`,e instanceof HTMLTextAreaElement?(this.#i.style.whiteSpace=`pre-wrap`,this.#i.style.wordWrap=`break-word`):(this.#i.style.whiteSpace=`nowrap`,this.#i.style.display=`table-cell`,this.#i.style.verticalAlign=`middle`),e.after(this.#r),this.#f(),this.#p(),this.#e.observe(e,{attributeFilter:[`style`,`dir`]}),this.#t.observe(e),document.addEventListener(`scroll`,this.#h,{capture:!0}),window.addEventListener(`resize`,this.#h,{capture:!0}),e.addEventListener(`input`,this.#m,{capture:!0})}get element(){return this.#i}forceUpdate(){this.#f(),this.#p()}disconnect(){this.#r?.remove(),this.#e.disconnect(),this.#t.disconnect(),document.removeEventListener(`scroll`,this.#h,{capture:!0}),window.removeEventListener(`resize`,this.#h,{capture:!0});let e=this.#a;e&&(e.removeEventListener(`input`,this.#m,{capture:!0}),em.delete(e))}get#a(){return this.#n?.deref()}#o(e){let t=this.#a;return t?e(t):this.disconnect()}#s=0;#c=0;#l(){this.#o(e=>{let t=window.getComputedStyle(e);this.#i.style.height=t.height,this.#i.style.width=t.width,e.clientHeight!==this.#i.clientHeight&&(this.#i.style.height=`calc(${t.height} + ${e.clientHeight-this.#i.clientHeight}px)`),e.clientWidth!==this.#i.clientWidth&&(this.#i.style.width=`calc(${t.width} + ${e.clientWidth-this.#i.clientWidth}px)`);let n=e.getBoundingClientRect(),r=this.#i.getBoundingClientRect();this.#s=this.#s+n.left-r.left,this.#c=this.#c+n.top-r.top,this.#i.style.transform=`translate(${this.#s}px, ${this.#c}px)`,this.#i.scrollTop=e.scrollTop,this.#i.scrollLeft=e.scrollLeft,this.dispatchEvent(new $p)})}#u=!1;#d(){this.#u||(this.#u=!0,requestAnimationFrame(()=>{this.#l(),this.#u=!1}))}#f(){this.#o(e=>{let t=window.getComputedStyle(e);for(let e of nm)this.#i.style[e]=t[e];this.#d()})}#p(){this.#o(e=>{this.#i.textContent=e.value,this.#l()})}#m=()=>this.#p();#h=e=>{this.#o(t=>{(e.target===document||e.target===window||e.target instanceof Node&&e.target.contains(t))&&this.#d()})}},nm=`direction.writingMode.unicodeBidi.textOrientation.boxSizing.borderTopWidth.borderRightWidth.borderBottomWidth.borderLeftWidth.borderStyle.paddingTop.paddingRight.paddingBottom.paddingLeft.fontStyle.fontVariant.fontWeight.fontStretch.fontSize.fontSizeAdjust.lineHeight.fontFamily.textAlign.textTransform.textIndent.textDecoration.letterSpacing.wordSpacing.tabSize.MozTabSize`.split(`.`),rm=class e{#e;#t;#n;constructor(e,t=0,n=t){this.#e=e,this.#t=t,this.#n=n}static fromSelection(t){let{selectionStart:n,selectionEnd:r}=t;return new e(t,n??void 0,r??void 0)}get collapsed(){return this.startOffset===this.endOffset}get commonAncestorContainer(){return this.#e}get endContainer(){return this.#e}get startContainer(){return this.#e}get startOffset(){return this.#t}get endOffset(){return this.#n}setStartOffset(e){this.#t=this.#a(e)}setEndOffset(e){this.#n=this.#a(e)}collapse(e=!1){e?this.setEndOffset(this.startOffset):this.setStartOffset(this.endOffset)}cloneContents(){return this.#o().cloneContents()}cloneRange(){return new e(this.#e,this.startOffset,this.endOffset)}getBoundingClientRect(){return this.#o().getBoundingClientRect()}getClientRects(){return this.#o().getClientRects()}toString(){return this.#o().toString()}getStyleClone(){return this.#r}get#r(){return tm.for(this.#e)}get#i(){return this.#r}#a(e){return Math.max(0,Math.min(e,this.#e.value.length))}#o(){let e=document.createRange(),t=this.#i.element.childNodes[0];return t&&(e.setStart(t,this.startOffset),e.setEnd(t,this.endOffset)),e}},im=k`
  :host {
    display: contents;
  }

  craft-popover::part(popup) {
    min-width: 0;
    max-width: min(calc(360rem / 16), calc(100vw - var(--c-spacing-lg)));
  }

  .text-expander__popup {
    padding: var(--c-spacing-sm);
  }

  ::slotted([slot='listbox']) {
    display: grid;
    gap: var(--c-spacing-xs);
    max-height: calc(320rem / 16);
    overflow-y: auto;
    outline: none;
  }

  .text-expander__loading {
    padding-block: var(--c-spacing-sm);
    padding-inline: var(--c-spacing-md);
    color: var(--c-text-quiet);
  }
`,am=/^[\p{L}\p{N}_.-]*$/u,om=P(`Suggestions`),sm=[`role`,`aria-autocomplete`,`aria-haspopup`,`aria-expanded`,`aria-controls`,`aria-activedescendant`,`aria-busy`],cm=0,J=new WeakMap,lm=new WeakMap,um=new WeakMap,dm=new WeakMap,fm=new WeakMap,pm=new WeakMap,mm=new WeakMap,hm=new WeakMap,gm=new WeakMap,_m=new WeakMap,vm=new WeakMap,ym=new WeakMap,bm=new WeakMap,xm=new WeakMap,Sm=new WeakMap,Y=new WeakSet,Cm=new WeakMap,wm=new WeakMap,Tm=new WeakMap,Em=new WeakMap,Dm=new WeakMap,Om=new WeakMap,km=new WeakMap,Am=new WeakMap,jm=new WeakMap,Mm=new WeakMap,Nm=new WeakMap,Pm=new WeakMap,Fm=class extends M{constructor(...e){super(...e),F(this,Y),this.for=``,this.triggers=[],this.loading=!1,this.announcement=``,z(this,J,void 0),z(this,lm,null),z(this,um,null),z(this,dm,new Map),z(this,fm,null),z(this,pm,[]),z(this,mm,0),z(this,hm,null),z(this,gm,null),z(this,_m,null),z(this,vm,!1),z(this,ym,null),z(this,bm,new DOMRect),z(this,xm,new MutationObserver(()=>{let e=R(Y,this,Lm).call(this);(oh(e)&&e!==I(lm,this)||I(lm,this)&&!I(lm,this).isConnected)&&R(Y,this,Rm).call(this)})),z(this,Sm,new MutationObserver(e=>{for(let{target:t}of e)t instanceof Pr&&(t.active=t.getAttribute(`aria-selected`)===`true`)})),z(this,Cm,()=>{I(vm,this)||R(Y,this,Gm).call(this)}),z(this,wm,()=>{L(vm,this,!0),R(Y,this,eh).call(this)}),z(this,Tm,()=>{L(vm,this,!1),R(Y,this,Gm).call(this)}),z(this,Em,()=>{queueMicrotask(()=>R(Y,this,eh).call(this))}),z(this,Dm,()=>{let e=I(lm,this);e&&I(fm,this)&&sh(e)&&queueMicrotask(()=>{I(fm,this)&&(e.selectionStart!==I(fm,this).end||e.selectionEnd!==I(fm,this).end)&&R(Y,this,Gm).call(this)})}),z(this,Om,()=>{I(fm,this)&&R(Y,this,Qm).call(this)}),z(this,km,e=>{let t=e;I(fm,this)&&I(J,this).querySelector(`[aria-selected="true"]`)&&[`ArrowDown`,`ArrowUp`,`Enter`].includes(t.key)&&t.stopPropagation()}),z(this,Am,e=>{e.target instanceof Element&&e.target.closest(`[role="option"]`)&&e.preventDefault()}),z(this,jm,e=>{e.pointerType===`touch`&&e.target instanceof Element&&e.target.closest(`[role="option"]`)?.click()}),z(this,Mm,e=>{R(Y,this,Ym).call(this,Number(e.target.dataset.index))}),z(this,Nm,e=>{if(e.target!==this.popoverElement)return;let t=I(J,this).getAttribute(`aria-label`)??om;R(Y,this,rh).call(this),L(fm,this,null),R(Y,this,nh).call(this),R(Y,this,ih).call(this,t===om?P(`Suggestions collapsed`):P(`{name} suggestions collapsed`,{name:t})),I(Pm,this).call(this,e)}),z(this,Pm,e=>{e.target===this.popoverElement&&e.stopPropagation()})}connectedCallback(){super.connectedCallback(),R(Y,this,Im).call(this),this.hasUpdated&&R(Y,this,Rm).call(this)}disconnectedCallback(){R(Y,this,Bm).call(this),I(Sm,this).disconnect(),I(J,this)?.remove(),I(_m,this)!==null&&(clearTimeout(I(_m,this)),L(_m,this,null)),super.disconnectedCallback()}firstUpdated(e){super.firstUpdated(e),R(Y,this,Rm).call(this)}updated(e){if(super.updated(e),e.has(`for`)&&I(lm,this)!==R(Y,this,Lm).call(this)&&R(Y,this,Rm).call(this),e.has(`triggers`)&&e.get(`triggers`)&&I(fm,this)){let e=I(J,this).querySelector(`[aria-selected="true"]`),t=e?I(pm,this)[Number(e.dataset.index)]:void 0;R(Y,this,Gm).call(this,t)}}render(){return O`
      <craft-popover
        exportparts="popup"
        without-invoker-aria
        manual
        @craft-show=${I(Pm,this)}
        @craft-hide=${I(Nm,this)}
        @craft-after-show=${I(Pm,this)}
        @craft-after-hide=${I(Pm,this)}
      >
        <div class="text-expander__popup" slot="content">
          ${this.loading?O`<div class="text-expander__loading" part="loading">
                  <slot name="loading">${P(`Loading`)}</slot>
                </div>`:A}
          <slot name="listbox"></slot>
        </div>
      </craft-popover>
      <div class="cp-visually-hidden" aria-live="polite" aria-atomic="true">
        ${this.announcement}
      </div>
    `}};function Im(){L(J,this,document.createElement(`div`)),I(J,this).id=`craft-text-expander-listbox-${++cm}`,I(J,this).slot=`listbox`,I(J,this).setAttribute(`part`,`listbox`),I(J,this).role=`listbox`,I(J,this).setAttribute(`aria-label`,om),I(J,this).addEventListener(`pointerdown`,I(Am,this)),I(J,this).addEventListener(`pointerup`,I(jm,this)),I(J,this).addEventListener(`combobox-commit`,I(Mm,this)),I(Sm,this).observe(I(J,this),{subtree:!0,attributeFilter:[`aria-selected`]}),this.append(I(J,this))}function Lm(){return this.getRootNode().getElementById(this.for)}function Rm(){let e=R(Y,this,Lm).call(this);R(Y,this,Bm).call(this),oh(e)&&(L(lm,this,e),R(Y,this,Vm).call(this,e),L(um,this,new Gp(e,I(J,this),{tabInsertsSuggestions:!1,firstOptionSelectionMode:`selected`,scrollIntoViewOptions:{block:`nearest`}})),R(Y,this,Hm).call(this,e),e.addEventListener(`input`,I(Cm,this)),e.addEventListener(`keydown`,I(km,this)),e.addEventListener(`blur`,I(Em,this)),e.addEventListener(`compositionstart`,I(wm,this)),e.addEventListener(`compositionend`,I(Tm,this)),e.ownerDocument.addEventListener(`selectionchange`,I(Dm,this)),this.popoverElement.anchor={contextElement:e,getBoundingClientRect:()=>I(bm,this)}),R(Y,this,zm).call(this)}function zm(){I(xm,this).observe(this.getRootNode(),{attributes:!0,attributeFilter:[`id`],childList:!0,subtree:!0})}function Bm(){I(xm,this).disconnect(),R(Y,this,eh).call(this);let e=I(lm,this);e&&(e.removeEventListener(`input`,I(Cm,this)),e.removeEventListener(`keydown`,I(km,this)),e.removeEventListener(`blur`,I(Em,this)),e.removeEventListener(`compositionstart`,I(wm,this)),e.removeEventListener(`compositionend`,I(Tm,this)),e.ownerDocument.removeEventListener(`selectionchange`,I(Dm,this)),I(ym,this)?.getStyleClone().disconnect(),L(ym,this,null),I(um,this)?.destroy(),L(um,this,null),R(Y,this,Um).call(this,e),L(lm,this,null))}function Vm(e){I(dm,this).clear();for(let t of sm)I(dm,this).set(t,e.getAttribute(t))}function Hm(e){let t=[I(dm,this).get(`aria-controls`),I(J,this).id].filter(Boolean).join(` `);e.setAttribute(`aria-autocomplete`,`list`),e.setAttribute(`aria-controls`,t),e.setAttribute(`data-text-expander-input`,``),e.getAttribute(`role`)===`combobox`&&e.removeAttribute(`role`),e instanceof HTMLInputElement?e.setAttribute(`aria-haspopup`,`listbox`):R(Y,this,Wm).call(this,e,`aria-haspopup`),R(Y,this,Wm).call(this,e,`aria-expanded`)}function Um(e){for(let t of sm)R(Y,this,Wm).call(this,e,t);I(dm,this).clear()}function Wm(e,t){let n=I(dm,this).get(t);n==null?e.removeAttribute(t):e.setAttribute(t,n)}function Gm(e){R(Y,this,rh).call(this);let t=R(Y,this,qm).call(this);if(!t){L(fm,this,null),R(Y,this,th).call(this);return}L(fm,this,t);let n=t.trigger.limit;if(t.trigger.options){this.loading=!1;let r=t.query.toLowerCase(),i=t.trigger.options.filter(e=>[e.label,...e.keywords??[]].some(e=>e.toLowerCase().includes(r)));R(Y,this,Jm).call(this,n===void 0?i:i.slice(0,n),e);return}this.loading=!0,R(Y,this,Jm).call(this,[]),R(Y,this,ih).call(this,P(`Loading`));let r=I(mm,this);L(gm,this,setTimeout(()=>{R(Y,this,Km).call(this,t,n,r,e)},150))}async function Km(e,t,n,r){L(hm,this,new AbortController);let i;try{let n=await Ne.get(e.trigger.source,{params:{query:`${e.character}${e.query}`,...t===void 0?{}:{limit:t}},signal:I(hm,this).signal});if(!Array.isArray(n.data))throw TypeError(`Text expander sources must return an array.`);i=n.data}catch(t){if(n!==I(mm,this)||ch(t))return;R(Y,this,eh).call(this),this.dispatchEvent(new CustomEvent(`craft-error`,{bubbles:!0,composed:!0,detail:{character:e.character,query:e.query,error:t}}));return}n===I(mm,this)&&(this.loading=!1,R(Y,this,Jm).call(this,t===void 0?i:i.slice(0,t),r))}function qm(){let e=I(lm,this);if(!e||!e.isConnected||e.disabled||e.readOnly||!sh(e)||e.selectionStart===null||e.selectionEnd===null||e.selectionStart!==e.selectionEnd)return null;let t=e.selectionStart,n=e.value.slice(0,t),r=null;for(let e of this.triggers){let i=e.trigger,a=n.lastIndexOf(i);if(a===-1||r&&a<=r.start)continue;let o=Array.from(n.slice(0,a)).at(-1),s=n.slice(a+i.length);(e.boundary===`anywhere`||(e.boundary===`start`?a===0:!o||/\s/u.test(o)))&&am.test(s)&&(r={character:i,query:s,start:a,end:t,trigger:e})}return r}function Jm(e,t){R(Y,this,Zm).call(this),L(pm,this,e),I(J,this).replaceChildren(),I(J,this).hidden=this.loading,I(J,this).setAttribute(`aria-label`,I(fm,this)?.trigger.label??om),e.forEach((e,t)=>{let n=document.createElement(`craft-option`),r=ah(e);n.id=`${I(J,this).id}-option-${t}`,n.setAttribute(`part`,`option`),n.dataset.index=String(t),n.setAttribute(`aria-label`,r?`${e.label}, ${r}`:e.label),n.hint=r,n.append(I(fm,this)?.trigger.renderOption?.(e)??document.createTextNode(e.label)),I(J,this).append(n)}),!this.loading&&!e.length?(L(fm,this,null),R(Y,this,th).call(this),R(Y,this,ih).call(this,P(`No suggestions`))):this.updateComplete.then(()=>{I(fm,this)&&R(Y,this,Xm).call(this,t)})}function Ym(e){let t=I(lm,this),n=I(pm,this)[e],r=R(Y,this,qm).call(this),i=I(fm,this);if(!t||!n||!i||!r||r.start!==i.start||r.end!==i.end||r.character!==i.character||r.query!==i.query){R(Y,this,eh).call(this);return}lh(t,i.start,i.end,n.value);let a={character:i.character,query:i.query,option:n};R(Y,this,eh).call(this),this.dispatchEvent(new CustomEvent(`craft-select`,{bubbles:!0,composed:!0,detail:a}))}async function Xm(e){await this.popoverElement.updateComplete;let t=I(lm,this);if(!t||!R(Y,this,Qm).call(this))R(Y,this,eh).call(this);else if(t.setAttribute(`aria-busy`,String(this.loading)),await this.popoverElement.show(),I(fm,this)&&t===I(lm,this)&&I(pm,this).length&&(I(um,this)?.start(),R(Y,this,Wm).call(this,t,`aria-expanded`),t.removeEventListener(`input`,I(Cm,this)),t.addEventListener(`input`,I(Cm,this)),e)){let t=I(pm,this).findIndex(t=>t.label===e.label&&t.value===e.value);for(let e=0;e<t;e++)I(um,this)?.navigate(1)}}function Zm(){I(um,this)?.stop(),I(lm,this)&&R(Y,this,Wm).call(this,I(lm,this),`aria-expanded`)}function Qm(){let e=I(lm,this),t=e?.selectionStart;if(!e?.isConnected||t==null)return!1;if(!I(ym,this)){L(ym,this,new rm(e));let t=I(ym,this).getStyleClone(),n=t.element.parentElement;n.slot=e.slot,n.style.visibility=`hidden`,t.forceUpdate(),t.addEventListener(`update`,I(Om,this))}return I(ym,this).setStartOffset(t),I(ym,this).setEndOffset(t),L(bm,this,I(ym,this).getBoundingClientRect()),this.popoverElement.placement=R(Y,this,$m).call(this,I(bm,this)),this.popoverElement.reposition(),!0}function $m(e){let t=this.ownerDocument.documentElement.clientHeight,n=this.querySelector(`[slot="listbox"]`),r=this.renderRoot.querySelector(`.text-expander__popup`),i=n&&parseFloat(getComputedStyle(n).maxHeight)||0,a=r?parseFloat(getComputedStyle(r).paddingTop)+parseFloat(getComputedStyle(r).paddingBottom):0,o=t-e.bottom,s=e.top;return o<i+a&&s>o?`top-start`:`bottom-start`}function eh(){R(Y,this,rh).call(this),L(fm,this,null),R(Y,this,th).call(this)}function th(){R(Y,this,nh).call(this),this.popoverElement.hide()}function nh(){this.loading=!1,R(Y,this,Zm).call(this),L(pm,this,[]),I(J,this)?.replaceChildren(),I(J,this)&&(I(J,this).hidden=!1);let e=I(lm,this);e&&(R(Y,this,Wm).call(this,e,`aria-activedescendant`),R(Y,this,Wm).call(this,e,`aria-busy`))}function rh(){var e;L(mm,this,(e=I(mm,this),e++,e)),I(gm,this)&&(clearTimeout(I(gm,this)),L(gm,this,null)),I(hm,this)?.abort(),L(hm,this,null)}function ih(e){I(_m,this)!==null&&(clearTimeout(I(_m,this)),L(_m,this,null)),this.announcement=``,queueMicrotask(()=>{this.isConnected&&(this.announcement=e)}),L(_m,this,setTimeout(()=>{L(_m,this,null),this.announcement=``},5e3))}Fm.styles=[y,im],D([j({reflect:!0})],Fm.prototype,`for`,void 0),D([j({type:Array})],Fm.prototype,`triggers`,void 0),D([N()],Fm.prototype,`loading`,void 0),D([N()],Fm.prototype,`announcement`,void 0),D([Ee(`craft-popover`)],Fm.prototype,`popoverElement`,void 0);function ah(e){return typeof e.data!=`object`||e.data===null||!(`hint`in e.data)||typeof e.data.hint!=`string`?null:e.data.hint}function oh(e){return e instanceof HTMLTextAreaElement||e instanceof HTMLInputElement&&e.type===`text`}function sh(e){return e.getRootNode().activeElement===e}function ch(e){return e instanceof DOMException&&e.name===`AbortError`}function lh(e,t,n,r){e.maxLength>=0&&(r=r.slice(0,Math.max(0,e.maxLength-(e.value.length-(n-t)))));let i=`${e.value.slice(0,t)}${r}${e.value.slice(n)}`,a=!1,o=()=>{a=!0};e.focus({preventScroll:!0}),e.setSelectionRange(t,n),e.addEventListener(`input`,o,{once:!0});try{e.ownerDocument.execCommand?.(`insertText`,!1,r)}catch{}e.removeEventListener(`input`,o),e.value!==i&&(e.setRangeText(r,t,n,`end`),a=!1),a||e.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0,data:r,inputType:`insertReplacementText`}))}customElements.get(`craft-text-expander`)||customElements.define(`craft-text-expander`,Fm);var uh=k`
  :host {
    display: inline-flex;
    /* Allow the element to shrink below its content size in flex/grid layouts
       so the text actually truncates instead of forcing the container wider. */
    min-width: 0;
    max-width: 100%;
  }

  /* Unset, \`revert\` leaves a link's own decoration alone. */
  ::slotted(a) {
    text-decoration: var(--c-truncate-link-decoration, revert);
  }

  ::slotted(a:hover) {
    text-decoration: var(--c-truncate-link-hover-decoration, revert);
  }

  .truncate {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    unicode-bidi: plaintext;
    ${fe}
  }
`,dh=new WeakMap,fh=new WeakMap,ph=new WeakSet,mh=class extends M{constructor(...e){super(...e),F(this,ph),this.placement=`top`,this.disabled=!1,this.overflowing=!1,this.text=``,z(this,dh,void 0),z(this,fh,typeof ResizeObserver<`u`?new ResizeObserver(()=>R(ph,this,hh).call(this)):null)}connectedCallback(){super.connectedCallback(),I(fh,this)?.observe(this)}disconnectedCallback(){I(fh,this)?.disconnect(),I(dh,this)!==void 0&&(b(I(dh,this)),L(dh,this,void 0)),super.disconnectedCallback()}firstUpdated(){I(fh,this)||R(ph,this,hh).call(this)}render(){let e=this.overflowing&&!this.disabled;return O`
      <span class="truncate" id="content">
        <slot @slotchange=${R(ph,this,gh)}></slot>
      </span>
      ${e?O`<craft-tooltip for="content" placement=${this.placement}
              >${this.text}</craft-tooltip
            >`:``}
    `}};function hh(){this.text=(this.textContent??``).replace(/\s+/g,` `).trim();let e=this.content;this.overflowing=!!e&&e.scrollWidth>e.clientWidth}function gh(){I(dh,this)===void 0&&L(dh,this,l(()=>{L(dh,this,void 0),R(ph,this,hh).call(this)}))}mh.styles=uh,D([j({reflect:!0})],mh.prototype,`placement`,void 0),D([j({type:Boolean,reflect:!0})],mh.prototype,`disabled`,void 0),D([N()],mh.prototype,`overflowing`,void 0),D([N()],mh.prototype,`text`,void 0),D([Ee(`.truncate`)],mh.prototype,`content`,void 0),customElements.get(`craft-truncate`)||customElements.define(`craft-truncate`,mh);var _h=k`
  /* Defaults are fallbacks rather than :host declarations, so ancestors' values inherit. */
  :host {
    --_size: var(--c-thumbnail-size, calc(30rem / 16));
    --_box-height: var(--c-thumbnail-height, var(--_size));
    --_checker-size: var(--c-thumbnail-checker-size, 8px);
    --_checker-color: var(--c-thumbnail-checker-color, hsl(211 13% 65% / 0.25));
    --_checker-half: calc(var(--_checker-size) / 2);
    --_image-radius: var(--c-thumbnail-image-radius, 0);

    display: contents;
  }

  .thumbnail {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--_size);
    height: var(--_box-height);
    overflow: clip;
    max-width: 100%;
    max-height: 100%;
  }

  /* Height capped at the box size rather than 100%, which doesn't resolve
     when the box's height is \`auto\` (see --c-thumbnail-height). */
  .thumbnail__image,
  ::slotted(img),
  ::slotted(svg) {
    display: block;
    flex-shrink: 0;
    max-width: 100%;
    max-height: var(--_size);
    object-fit: contain;
  }

  /*
   * A fit image with known dimensions: its box is sized up front, no larger
   * than those dimensions or the thumbnail box, so it's the same before and
   * after it loads. The other axis follows from the inline aspect-ratio.
   */
  .thumbnail__image--landscape {
    width: min(100%, var(--_width));
    height: auto;
  }

  .thumbnail__image--portrait {
    width: auto;
    height: min(var(--_size), var(--_height));
  }

  .thumbnail__image--placeholder {
    background: var(--_placeholder) center / 100% 100% no-repeat;
  }

  .thumbnail--crop .thumbnail__image,
  .thumbnail--stretch .thumbnail__image {
    width: 100%;
    height: 100%;
  }

  /* Shadow-important sizing takes precedence over light-DOM image resets. */
  .thumbnail--crop ::slotted(img),
  .thumbnail--crop ::slotted(svg),
  .thumbnail--stretch ::slotted(img),
  .thumbnail--stretch ::slotted(svg) {
    width: 100% !important;
    height: 100% !important;
  }

  .thumbnail--crop .thumbnail__image,
  .thumbnail--crop ::slotted(img) {
    object-fit: cover;
  }

  .thumbnail--stretch .thumbnail__image,
  .thumbnail--stretch ::slotted(img) {
    object-fit: fill;
  }

  /*
   * The real <img> is visually hidden (cp-visually-hidden) once its frame is
   * captured, so the cover canvas is the only visible child left — a normal,
   * in-flow flex item like .thumbnail__image used to be, not an overlay
   * positioned on top of a still-visible image. It's already pre-sized and
   * pre-cropped in JS to its exact pixel dimensions (see paintCover()), so
   * it just needs a sane cap for later container resizes, same as the image.
   */
  .thumbnail__cover {
    display: block;
    max-width: 100%;
    max-height: 100%;
  }

  /* Not yet painted — stay out of flow so the empty canvas doesn't disturb
     the still-visible <img>'s layout. Exactly one of the two is ever
     in-flow at a time. */
  .thumbnail__cover--pending {
    position: absolute;
  }

  /* h/t https://gist.github.com/dfrankland/f6fed3e3ccc42e3de482b324126f9542 */
  .thumbnail--checkered {
    background-image:
      linear-gradient(45deg, var(--_checker-color) 25%, transparent 25%),
      linear-gradient(135deg, var(--_checker-color) 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, var(--_checker-color) 75%),
      linear-gradient(135deg, transparent 75%, var(--_checker-color) 75%);
    background-size: var(--_checker-size) var(--_checker-size);
    background-position:
      0 0,
      var(--_checker-half) 0,
      var(--_checker-half) calc(-1 * var(--_checker-half)),
      0 var(--_checker-half);
  }

  .thumbnail--placeholder {
    background: var(--_placeholder) center / cover no-repeat;
  }

  .thumbnail--placeholder.thumbnail--stretch {
    background-size: 100% 100%;
  }

  .thumbnail__image,
  .thumbnail__cover,
  ::slotted(img),
  ::slotted(svg),
  .thumbnail--placeholder {
    border-radius: var(--_image-radius);
  }

  .thumbnail--rounded .thumbnail__image,
  .thumbnail--rounded .thumbnail__cover,
  .thumbnail--rounded ::slotted(img),
  .thumbnail--rounded ::slotted(svg),
  .thumbnail--rounded.thumbnail--placeholder {
    border-radius: var(--c-thumbnail-radius, var(--c-radius-full));
  }
`,vh=class e extends M{constructor(...e){super(...e),this.src=null,this.mode=`fit`,this.svgAspectRatios=new Map,this.placeholder=null,this.loaded=!1,this.srcset=null,this.sizes=null,this.alt=``,this.width=null,this.height=null,this.loading=`lazy`,this.checkered=!1,this.rounded=!1,this.animated=!1,this.frozen=!1,this.capturedFrame=null,this.resizeObserver=null}get isAnimated(){return this.animated||e.animatedExtensionPattern.test(this.src??``)||e.animatedExtensionPattern.test(this.srcset??``)}restoreSlottedSvgs(){for(let[e,t]of this.svgAspectRatios)t===null?e.removeAttribute(`preserveAspectRatio`):e.setAttribute(`preserveAspectRatio`,t);this.svgAspectRatios.clear()}updateSlottedSvgs(){if(this.restoreSlottedSvgs(),this.mode!==`crop`&&this.mode!==`stretch`)return;let e=this.shadowRoot?.querySelector(`slot`);for(let t of e?.assignedElements()??[])t instanceof SVGSVGElement&&(this.svgAspectRatios.set(t,t.getAttribute(`preserveAspectRatio`)),t.setAttribute(`preserveAspectRatio`,this.mode===`crop`?`xMidYMid slice`:`none`))}willUpdate(e){let t=e.has(`src`)||e.has(`srcset`)||e.has(`animated`);if(e.has(`src`)&&(this.loaded=!1),t&&(this.frozen=!1,this.capturedFrame=null,this.resizeObserver?.disconnect(),this.resizeObserver=null,!e.has(`src`))){let e=this.shadowRoot?.querySelector(`img`);e?.complete&&this.attemptFreeze(e)}}updated(){this.updateSlottedSvgs()}connectedCallback(){if(super.connectedCallback(),this.updateSlottedSvgs(),this.hasUpdated&&!this.frozen){let e=this.shadowRoot?.querySelector(`img`);e?.complete&&this.attemptFreeze(e)}}disconnectedCallback(){this.restoreSlottedSvgs(),this.resizeObserver?.disconnect(),this.resizeObserver=null,super.disconnectedCallback()}render(){let e=this.sizedImage,t={thumbnail:!0,"thumbnail--checkered":this.checkered,"thumbnail--rounded":this.rounded,"thumbnail--crop":this.mode===`crop`,"thumbnail--stretch":this.mode===`stretch`,"thumbnail--placeholder":this.showsPlaceholder&&!e},n=this.showsPlaceholder?{"--_placeholder":`url(${JSON.stringify(this.placeholder)})`}:{};return O`
      <div
        class="${i(t)}"
        style="${ge(e?{}:n)}"
        part="thumbnail"
      >
        ${this.src?O`<img
                class="${i({thumbnail__image:!0,"thumbnail__image--landscape":e===`landscape`,"thumbnail__image--portrait":e===`portrait`,"thumbnail__image--placeholder":!!e&&this.showsPlaceholder,"cp-visually-hidden":this.frozen})}"
                style="${ge(e?{...n,"--_width":`${this.width}px`,"--_height":`${this.height}px`,"aspect-ratio":`${this.width} / ${this.height}`}:{})}"
                part="image"
                src="${this.src}"
                srcset="${f(this.srcset??void 0)}"
                sizes="${f(this.sizes??void 0)}"
                width="${f(this.width??void 0)}"
                height="${f(this.height??void 0)}"
                alt="${this.alt}"
                loading="${this.loading}"
                decoding="async"
                @load=${this.onImageLoad}
              />`:A}
        ${this.src&&this.isAnimated?O`<canvas
                class="${i({thumbnail__cover:!0,"thumbnail__cover--pending":!this.frozen})}"
                part="cover"
                aria-hidden="true"
                role="presentation"
              ></canvas>`:A}
        <slot @slotchange=${this.updateSlottedSvgs}></slot>
      </div>
    `}get sizedImage(){return this.mode!==`fit`||!this.width||!this.height?null:Number(this.width)>=Number(this.height)?`landscape`:`portrait`}get showsPlaceholder(){return!!(this.placeholder&&this.src&&!this.loaded)}onImageLoad(e){this.loaded=!0,this.attemptFreeze(e.target)}attemptFreeze(e){if(!this.isAnimated||!e.currentSrc)return;let t=new Image;t.onload=()=>{this.capturedFrame=t,this.resizeObserver?.disconnect(),this.resizeObserver=new ResizeObserver(()=>{this.capturedFrame&&this.paintCover(this.capturedFrame,e)}),this.resizeObserver.observe(e)},t.src=e.currentSrc}paintCover(e,t){if(!e.naturalWidth||!e.naturalHeight)return;let n=this.shadowRoot?.querySelector(`canvas.thumbnail__cover`),r=n?.getContext(`2d`);if(!n||!r)return;let i=t.clientWidth,a=t.clientHeight;if(!i||!a)return;let o=window.devicePixelRatio||1;if(n.width=i*o,n.height=a*o,n.style.width=`${i}px`,n.style.height=`${a}px`,r.scale(o,o),this.mode===`crop`){let t=Math.max(i/e.naturalWidth,a/e.naturalHeight),n=i/t,o=a/t;r.drawImage(e,(e.naturalWidth-n)/2,(e.naturalHeight-o)/2,n,o,0,0,i,a)}else r.drawImage(e,0,0,i,a);this.resizeObserver?.disconnect(),this.resizeObserver=null,this.frozen=!0}};vh.styles=[y,_h],vh.animatedExtensionPattern=/\.(?:gif|webp)(?=[?#\s,]|$)/i,D([j()],vh.prototype,`src`,void 0),D([j({reflect:!0})],vh.prototype,`mode`,void 0),D([j()],vh.prototype,`placeholder`,void 0),D([N()],vh.prototype,`loaded`,void 0),D([j()],vh.prototype,`srcset`,void 0),D([j()],vh.prototype,`sizes`,void 0),D([j()],vh.prototype,`alt`,void 0),D([j({type:Number})],vh.prototype,`width`,void 0),D([j({type:Number})],vh.prototype,`height`,void 0),D([j()],vh.prototype,`loading`,void 0),D([j({type:Boolean,reflect:!0})],vh.prototype,`checkered`,void 0),D([j({type:Boolean,reflect:!0})],vh.prototype,`rounded`,void 0),D([j({type:Boolean,reflect:!0})],vh.prototype,`animated`,void 0),D([N()],vh.prototype,`frozen`,void 0),customElements.get(`craft-thumbnail`)||customElements.define(`craft-thumbnail`,vh);var yh=new WeakMap,bh=new WeakSet,xh=class extends HTMLElement{constructor(...e){super(...e),F(this,bh),z(this,yh,null)}connectedCallback(){R(bh,this,Sh).call(this)}disconnectedCallback(){I(yh,this)?.destroy(),L(yh,this,null)}};function Sh(){!I(yh,this)&&this.isConnected&&(this.querySelector(`[data-sizes]`)?(L(yh,this,new Me),I(yh,this).load(this)):requestAnimationFrame(()=>R(bh,this,Sh).call(this)))}customElements.get(`craft-thumbnail-loader`)||customElements.define(`craft-thumbnail-loader`,xh);var Ch=async(e,t)=>{let{data:n}=await Ne.post(e,t);return n},wh=new WeakMap,Th=new WeakMap,Eh=new WeakMap,Dh=new WeakMap,Oh=new WeakMap,kh=new WeakMap,Ah=new WeakMap,jh=new WeakMap,Mh=new WeakMap,Nh=new WeakMap,X=new WeakSet,Ph=class e{constructor(t){F(this,X),z(this,wh,null),z(this,Th,[]),z(this,Eh,[]),z(this,Dh,null),z(this,Oh,!1),z(this,kh,!1),z(this,Ah,!1),z(this,jh,null),z(this,Mh,void 0),z(this,Nh,new Map),this.options={...e.defaults,modalTitle:P(`Select element`),selectBtnLabel:P(`Select`),...zh(t)},L(Eh,this,[...this.options.disabledElementIds??[]]),L(Mh,this,R(X,this,Fh).call(this))}get elementType(){return this.options.elementType}get state(){return I(Mh,this)}get index(){return I(wh,this)}get hasSelection(){return I(Th,this).length>0}on(e,t){let n=I(Nh,this).get(e);return n||(n=new Set,I(Nh,this).set(e,n)),n.add(t),()=>{I(Nh,this).get(e)?.delete(t)}}async open(){L(Th,this,[]),I(wh,this)?.clearSelection(),I(Oh,this)||(L(Oh,this,!0),R(X,this,Rh).call(this,`open`,void 0)),R(X,this,Ih).call(this),I(Dh,this)||await this.reload()}close(){I(Oh,this)&&(L(Oh,this,!1),R(X,this,Rh).call(this,`close`,void 0),this.options.onClose?.(),R(X,this,Ih).call(this))}destroy(){I(wh,this)?.destroy?.(),L(wh,this,null),L(Th,this,[]),L(Dh,this,null),L(Oh,this,!1),L(Ah,this,!1),L(kh,this,!1),L(jh,this,null),R(X,this,Ih).call(this),I(Nh,this).clear()}async reload(){let e=this.options.loadIndexBody??Ch;L(kh,this,!0),L(jh,this,null),R(X,this,Ih).call(this);try{L(Dh,this,await e(this.options.bodyAction,this.indexParams()))}catch(e){R(X,this,Lh).call(this,e)}finally{L(kh,this,!1),R(X,this,Ih).call(this)}}async submit(){if(!I(Mh,this).canSubmit)return;let e=this.buildElementInfo(I(Th,this)),t=this.selectMeta();L(Ah,this,!0),R(X,this,Ih).call(this);try{R(X,this,Rh).call(this,`select`,{elements:e,meta:t}),await this.options.onSelect?.(e,t)}catch(e){R(X,this,Lh).call(this,e);return}finally{L(Ah,this,!1),R(X,this,Ih).call(this)}this.options.disableElementsOnSelect&&(this.setDisabledElementIds([...I(Eh,this),...e.map(e=>Number(e.id))]),I(wh,this)?.clearSelection()),this.options.hideOnSelect&&this.close()}cancel(){I(Mh,this).canCancel&&(R(X,this,Rh).call(this,`cancel`,void 0),this.options.onCancel?.(),this.close())}attachIndex(e){L(wh,this,e),R(X,this,Ih).call(this)}detachIndex(){L(wh,this,null),R(X,this,Ih).call(this)}setSelection(e){L(Th,this,[...e]),R(X,this,Ih).call(this)}setDisabledElementIds(e){L(Eh,this,[...new Set(e.map(Number))]),R(X,this,Ih).call(this)}setBusy(e){L(Ah,this,e),R(X,this,Ih).call(this)}indexParams(){let{options:e}=this,t={context:e.context??`modal`,elementType:this.elementType,sources:e.sources,selectionCondition:e.condition,criteria:{...e.criteria}};e.showSiteMenu!=null&&e.showSiteMenu!==`auto`&&(t.showSiteMenu=e.showSiteMenu?`1`:`0`),e.siteIds&&(t.siteIds=e.siteIds),e.criteria&&(t.criteria={...e.criteria}),typeof e.indexSettings.showFolders==`boolean`&&(t.showFolders=e.indexSettings.showFolders);let n=e.defaultSource??e.indexSettings.defaultSource,r=e.defaultSourcePath??e.indexSettings.defaultSourcePath??[];n&&(t.source=n);let i=Number(r[r.length-1]?.folderId);return Number.isFinite(i)&&(t.folderId=i),e.referenceElementId&&(t.referenceElementId=e.referenceElementId,t.referenceElementOwnerId=e.referenceElementOwnerId??null,t.referenceElementSiteId=e.referenceElementSiteId??null),t}indexSettings(){let{options:e}=this;return{context:e.context??`modal`,storageKey:e.storageKey,condition:e.condition,referenceElementId:e.referenceElementId,referenceElementOwnerId:e.referenceElementOwnerId,referenceElementSiteId:e.referenceElementSiteId,criteria:{...e.criteria},disabledElementIds:[...I(Eh,this)],selectable:!0,multiSelect:e.multiSelect,waitForDoubleClicks:!0,hideSidebar:e.hideSidebar,defaultSiteId:e.defaultSiteId,defaultSource:e.defaultSource,defaultSourcePath:e.defaultSourcePath,preferStoredSource:e.preferStoredSource,showSourcePath:e.showSourcePath,...e.indexSettings}}canSubmitSelection(){return I(Th,this).length>0}buildElementInfo(e){return e.map(e=>({...e}))}selectMeta(){return{}}notifyChange(){R(X,this,Ih).call(this)}get selection(){return I(Th,this)}get disabledElementIds(){return I(Eh,this)}};function Fh(){let e=I(Ah,this),t=I(kh,this);return Object.freeze({open:I(Oh,this),loading:t,busy:e,selection:Object.freeze([...I(Th,this)]),disabledElementIds:Object.freeze([...I(Eh,this)]),indexBody:I(Dh,this),error:I(jh,this),title:this.options.modalTitle,showTitle:this.options.showTitle,selectLabel:this.options.selectBtnLabel,canSubmit:!e&&!t&&this.canSubmitSelection(),canCancel:!e})}function Ih(){L(Mh,this,R(X,this,Fh).call(this)),R(X,this,Rh).call(this,`change`,I(Mh,this))}function Lh(e){L(jh,this,e instanceof Error?e:Error(String(e??`Unknown`))),R(X,this,Rh).call(this,`error`,I(jh,this))}function Rh(e,t){let n=I(Nh,this).get(e);n&&[...n].forEach(e=>e(t))}Ph.defaults={multiSelect:!1,disabledElementIds:[],disableElementsOnSelect:!1,hideOnSelect:!0,showTitle:!1,fullscreen:!1,bodyAction:`element-selector-modals/body`,indexSettings:{},preferStoredSource:!1,showSourcePath:!0,hideSidebar:!1};function zh(e){return Object.fromEntries(Object.entries(e).filter(([,e])=>e!==void 0))}var Bh=async(e,t)=>{let{data:n}=await Ne.post(`assets/generate-transform`,{assetId:e,handle:t});return n?.url||!1},Vh=new WeakMap,Hh=class e extends Ph{constructor(e){super(e),z(this,Vh,null)}get transforms(){return this.options.transforms??[]}get canApplyTransform(){return this.selection.length>0&&this.transforms.length>0}async selectWithTransform(t){var n;let r=(n=e.transformUrls)[t]??(n[t]={}),i=this.selection.map(e=>Number(e.id)).filter(e=>r[e]===void 0);if(i.length>0){let e=this.options.fetchTransformUrl??Bh;this.setBusy(!0);try{for(let n of i)try{r[n]=await e(n,t)}catch{r[n]=!1}}finally{this.setBusy(!1)}}L(Vh,this,t);try{await this.submit()}finally{L(Vh,this,null)}}buildElementInfo(t){let n=super.buildElementInfo(t);if(!I(Vh,this))return n;let r=e.transformUrls[I(Vh,this)]??{};for(let e of n){let t=r[Number(e.id)];t!==void 0&&t!==!1&&(e.url=t)}return n}selectMeta(){return{transform:I(Vh,this)}}};Hh.transformUrls={};var Uh=`CraftCms\\Cms\\Asset\\Elements\\Asset`,Wh=new WeakSet,Gh=class extends Ph{constructor(e={}){let{disabledFolderIds:t=[],...n}=e;super({...n,elementType:Uh,showSiteMenu:!1}),F(this,Wh),this.disabledFolderIds=[...t]}indexParams(){return{...super.indexParams(),foldersOnly:!0,showFolders:!0}}indexSettings(){return{...super.indexSettings(),foldersOnly:!0,disabledFolderIds:[...this.disabledFolderIds]}}currentFolderId(){let e=this.index?.sourcePath;if(!e?.length)return null;let t=e[e.length-1],n=Number(t.folderId);return Number.isFinite(n)?this.disabledFolderIds.includes(n)?null:n:null}canSubmitSelection(){return super.canSubmitSelection()||this.currentFolderId()!==null}buildElementInfo(e){if(e.length>0)return e.map(e=>({...e,folderId:Number(e.folderId??e.id)}));let t=this.currentFolderId();return t===null?[]:[{id:t,folderId:t,siteId:null,label:R(Wh,this,Kh).call(this),status:null,url:null,hasThumb:!1}]}};function Kh(){let e=this.index?.sourcePath;return e?.[e.length-1]?.label??``}var qh=new Map;function Jh(e,t){if(qh.has(e))throw Error(`An element selector controller has already been registered for the element type “${e}”.`);qh.set(e,t)}function Yh(e){return qh.has(e)}function Xh(e){return qh.get(e)??Ph}function Zh(e){return new(Xh(e.elementType))(e)}function Qh(){if(typeof window>`u`)return;let e=window.Craft?._elementSelectorModalClasses;if(e)for(let[t,n]of Object.entries(e))qh.has(t)||qh.set(t,n)}var $h={START:`asset-indexes/start-indexing`,STOP:`asset-indexes/stop-indexing-session`,PROCESS:`asset-indexes/process-indexing-session`,OVERVIEW:`asset-indexes/indexing-session-overview`,FINISH:`asset-indexes/finish-indexing-session`},eg=new WeakMap,tg=new WeakMap,ng=new WeakMap,rg=new WeakMap,ig=new WeakMap,ag=new WeakMap,og=new WeakMap,Z=new WeakSet,sg=class{constructor(e={}){F(this,Z),z(this,eg,new Map),z(this,tg,null),z(this,ng,0),z(this,rg,[]),z(this,ig,[]),z(this,ag,new Set),z(this,og,new Map);let{existingSessions:t=[],maxConcurrentConnections:n=3,autoResume:r=!0}=e;this.maxConcurrentConnections=n;for(let e of t)I(eg,this).set(e.id,e);r&&(R(Z,this,dg).call(this),I(tg,this)!==null&&R(Z,this,fg).call(this))}getSessions(){return Array.from(I(eg,this).values())}getCurrentSessionId(){return I(tg,this)}isProcessing(){return I(ng,this)>0}on(e,t){return I(og,this).has(e)||I(og,this).set(e,new Set),I(og,this).get(e).add(t),()=>{I(og,this).get(e)?.delete(t)}}async startIndexing(e){let t=await Ne.post($h.START,e),{data:n}=t;return n.session&&(I(eg,this).set(n.session.id,n.session),L(tg,this,n.session.id),R(Z,this,lg).call(this),n.stop||R(Z,this,fg).call(this)),n.stop&&R(Z,this,ug).call(this,n.stop),t}stopSession(e){R(Z,this,pg).call(this,e),R(Z,this,mg).call(this,{sessionId:e,action:$h.STOP,params:{sessionId:e},priority:!0})}getSessionOverview(e){R(Z,this,mg).call(this,{sessionId:e,action:$h.OVERVIEW,params:{sessionId:e},priority:!0})}finishSession(e){R(Z,this,mg).call(this,{sessionId:e.sessionId,action:$h.FINISH,params:e,priority:!0})}destroy(){I(eg,this).clear(),L(rg,this,[]),L(ig,this,[]),I(og,this).clear(),L(tg,this,null),L(ng,this,0)}};function cg(e,t){I(og,this).get(e)?.forEach(e=>e(t))}function lg(e){R(Z,this,cg).call(this,`change`,{sessions:this.getSessions(),currentSessionId:I(tg,this),reviewSessionId:e})}function ug(e){I(eg,this).delete(e),I(tg,this)===e&&L(tg,this,null),R(Z,this,lg).call(this)}function dg(){for(let[e,t]of I(eg,this))if(!t.actionRequired&&!I(ag,this).has(e)){L(tg,this,e);return}L(tg,this,null)}function fg(){if(I(tg,this)||R(Z,this,dg).call(this),!I(tg,this))return;let e=I(eg,this).get(I(tg,this));if(!e)return;let t=e.totalEntries-e.processedEntries,n=this.maxConcurrentConnections-I(ng,this),r=Math.min(n,t);for(let t=0;t<r;t++)R(Z,this,mg).call(this,{sessionId:e.id,action:$h.PROCESS,params:{sessionId:I(tg,this)},priority:!1});e.processIfRootEmpty&&R(Z,this,mg).call(this,{sessionId:e.id,action:$h.PROCESS,params:{sessionId:I(tg,this)},priority:!1})}function pg(e){I(ag,this).add(e),L(rg,this,I(rg,this).filter(t=>t.sessionId!==e))}function mg(e){e.priority?I(ig,this).push(e):I(rg,this).push(e),R(Z,this,hg).call(this)}function hg(){if(!(I(rg,this).length+I(ig,this).length===0||I(ng,this)>=this.maxConcurrentConnections))for(;I(rg,this).length+I(ig,this).length>0&&I(ng,this)<this.maxConcurrentConnections;){var e;L(ng,this,(e=I(ng,this),e++,e));let t=I(ig,this).length>0?I(ig,this).shift():I(rg,this).shift();R(Z,this,gg).call(this,t)}}async function gg(e){try{let t=await Ne.post(e.action,e.params);R(Z,this,_g).call(this,t.data)}catch(t){R(Z,this,vg).call(this,t,e)}finally{var t;L(ng,this,(t=I(ng,this),t--,t)),R(Z,this,hg).call(this)}}function _g(e){let t;e.session&&(I(eg,this).set(e.session.id,e.session),R(Z,this,dg).call(this),e.session.actionRequired&&!e.skipDialog?I(ag,this).has(e.session.id)||(t=e.session.id):I(ag,this).has(e.session.id)||R(Z,this,fg).call(this)),R(Z,this,dg).call(this),e.stop&&(I(eg,this).delete(e.stop),I(tg,this)===e.stop&&L(tg,this,null)),R(Z,this,lg).call(this,t),I(eg,this).size===0&&R(Z,this,cg).call(this,`complete`,{})}function vg(e,t){R(Z,this,dg).call(this);let n=e?.response?.data?.message||e.message||`An error occurred during indexing.`;R(Z,this,cg).call(this,`error`,{message:n,sessionId:t.sessionId}),R(Z,this,hg).call(this)}var yg=function(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)},bg,xg=class{constructor(e=100){this.max=e,bg.set(this,new Map)}get(e){let t=yg(this,bg,`f`).get(e);return t!==void 0&&(yg(this,bg,`f`).delete(e),yg(this,bg,`f`).set(e,t)),t}set(e,t){yg(this,bg,`f`).delete(e),yg(this,bg,`f`).set(e,t),yg(this,bg,`f`).size>this.max&&yg(this,bg,`f`).delete(yg(this,bg,`f`).keys().next().value)}clear(){yg(this,bg,`f`).clear()}};bg=new WeakMap;var Sg=[];function Cg(e){let t=new xg(e);return Sg.push(t),t}function wg(){for(let e of Sg)e.clear()}typeof window<`u`&&typeof window.addEventListener==`function`&&window.addEventListener(`languagechange`,wg);function Tg(e,t){return`${e}\u0000${t?JSON.stringify(t):``}`}var Eg=Cg();function Dg(e,t){let n=Tg(e,t),r=Eg.get(n);return r||Eg.set(n,r=new Intl.DateTimeFormat(e,t)),r}var Og=Cg();function kg(e,t){let n=Tg(e,t),r=Og.get(n);return r||Og.set(n,r=new Intl.RelativeTimeFormat(e,t)),r}var Ag=Cg();function jg(e,t){let n=Tg(e,t),r=Ag.get(n);return r||Ag.set(n,r=new Intl.NumberFormat(e,t)),r}var Mg=Cg();function Ng(e){let t=Mg.get(e);return t||Mg.set(e,t=new Intl.Locale(e)),t}var Pg=function(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n},Fg=function(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)},Ig,Lg=class{formatToParts(e){let t=[];for(let n of e)t.push({type:`element`,value:n}),t.push({type:`literal`,value:`, `});return t.slice(0,-1)}},Rg=typeof Intl<`u`&&Intl.ListFormat||Lg,zg=Cg();function Bg(e,t){let n=`${e}\u0000${JSON.stringify(t)}`,r=zg.get(n);return r||zg.set(n,r=new Rg(e,t)),r}var Vg=[[`years`,`year`],[`months`,`month`],[`weeks`,`week`],[`days`,`day`],[`hours`,`hour`],[`minutes`,`minute`],[`seconds`,`second`],[`milliseconds`,`millisecond`]],Hg={minimumIntegerDigits:2},Ug=class{constructor(e,t={}){Ig.set(this,void 0);let n=String(t.style||`short`);n!==`long`&&n!==`short`&&n!==`narrow`&&n!==`digital`&&(n=`short`);let r=n===`digital`?`numeric`:n,i=t.hours||r;r=i===`2-digit`?`numeric`:i;let a=t.minutes||r;r=a===`2-digit`?`numeric`:a;let o=t.seconds||r;r=o===`2-digit`?`numeric`:o;let s=t.milliseconds||r;Pg(this,Ig,{locale:e,style:n,years:t.years||n===`digital`?`short`:n,yearsDisplay:t.yearsDisplay===`always`?`always`:`auto`,months:t.months||n===`digital`?`short`:n,monthsDisplay:t.monthsDisplay===`always`?`always`:`auto`,weeks:t.weeks||n===`digital`?`short`:n,weeksDisplay:t.weeksDisplay===`always`?`always`:`auto`,days:t.days||n===`digital`?`short`:n,daysDisplay:t.daysDisplay===`always`?`always`:`auto`,hours:i,hoursDisplay:t.hoursDisplay===`always`||n===`digital`?`always`:`auto`,minutes:a,minutesDisplay:t.minutesDisplay===`always`||n===`digital`?`always`:`auto`,seconds:o,secondsDisplay:t.secondsDisplay===`always`||n===`digital`?`always`:`auto`,milliseconds:s,millisecondsDisplay:t.millisecondsDisplay===`always`?`always`:`auto`},`f`)}resolvedOptions(){return Fg(this,Ig,`f`)}formatToParts(e){let t=[],n=Fg(this,Ig,`f`),r=n.style,i=n.locale;for(let[a,o]of Vg){let s=e[a];if(n[`${a}Display`]===`auto`&&!s)continue;let c=n[a],l=jg(i,c===`2-digit`?Hg:c===`numeric`?{}:{style:`unit`,unit:o,unitDisplay:c}).format(s);a===`months`&&(c===`narrow`||r===`narrow`&&l.endsWith(`m`))&&(l=l.replace(/(\d+)m$/,`$1mo`)),t.push(l)}return Bg(i,{type:`unit`,style:r===`digital`?`short`:r}).formatToParts(t)}format(e){return this.formatToParts(e).map(e=>e.value).join(``)}};Ig=new WeakMap;var Wg=/^[-+]?P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/,Gg=Cg(),Kg=[`style`,`years`,`yearsDisplay`,`months`,`monthsDisplay`,`weeks`,`weeksDisplay`,`days`,`daysDisplay`,`hours`,`hoursDisplay`,`minutes`,`minutesDisplay`,`seconds`,`secondsDisplay`,`milliseconds`,`millisecondsDisplay`];function qg(e,t){let n=e;for(let e of Kg)n+=`\u0000${t[e]??``}`;return n}var Jg=[`year`,`month`,`week`,`day`,`hour`,`minute`,`second`,`millisecond`],Yg=e=>Wg.test(e),Xg=class e{constructor(e=0,t=0,n=0,r=0,i=0,a=0,o=0,s=0){this.years=e,this.months=t,this.weeks=n,this.days=r,this.hours=i,this.minutes=a,this.seconds=o,this.milliseconds=s,this.years||=0,this.sign||=Math.sign(this.years),this.months||=0,this.sign||=Math.sign(this.months),this.weeks||=0,this.sign||=Math.sign(this.weeks),this.days||=0,this.sign||=Math.sign(this.days),this.hours||=0,this.sign||=Math.sign(this.hours),this.minutes||=0,this.sign||=Math.sign(this.minutes),this.seconds||=0,this.sign||=Math.sign(this.seconds),this.milliseconds||=0,this.sign||=Math.sign(this.milliseconds),this.blank=this.sign===0}abs(){return new e(Math.abs(this.years),Math.abs(this.months),Math.abs(this.weeks),Math.abs(this.days),Math.abs(this.hours),Math.abs(this.minutes),Math.abs(this.seconds),Math.abs(this.milliseconds))}static from(t){if(typeof t==`string`){let n=String(t).trim(),r=n.startsWith(`-`)?-1:1,i=n.match(Wg)?.slice(1).map(e=>(Number(e)||0)*r);return i?new e(...i):new e}if(typeof t==`object`){let{years:n,months:r,weeks:i,days:a,hours:o,minutes:s,seconds:c,milliseconds:l}=t;return new e(n,r,i,a,o,s,c,l)}throw RangeError(`invalid duration`)}static compare(t,n){let r=Date.now(),i=Math.abs(Zg(r,e.from(t)).getTime()-r),a=Math.abs(Zg(r,e.from(n)).getTime()-r);return i>a?-1:+(i<a)}toLocaleString(e,t){let n=qg(e,t),r=Gg.get(n);return r||Gg.set(n,r=new Ug(e,t)),r.format(this)}};function Zg(e,t){let n=new Date(e);return t.sign<0?(n.setUTCSeconds(n.getUTCSeconds()+t.seconds),n.setUTCMinutes(n.getUTCMinutes()+t.minutes),n.setUTCHours(n.getUTCHours()+t.hours),n.setUTCDate(n.getUTCDate()+t.weeks*7+t.days),n.setUTCMonth(n.getUTCMonth()+t.months),n.setUTCFullYear(n.getUTCFullYear()+t.years)):(n.setUTCFullYear(n.getUTCFullYear()+t.years),n.setUTCMonth(n.getUTCMonth()+t.months),n.setUTCDate(n.getUTCDate()+t.weeks*7+t.days),n.setUTCHours(n.getUTCHours()+t.hours),n.setUTCMinutes(n.getUTCMinutes()+t.minutes),n.setUTCSeconds(n.getUTCSeconds()+t.seconds)),n}function Qg(e,t=`second`,n=Date.now()){let r=e.getTime()-n;if(r===0)return new Xg;let i=Math.sign(r),a=Math.abs(r),o=Math.floor(a/1e3),s=Math.floor(o/60),c=Math.floor(s/60),l=Math.floor(c/24),u=Math.floor(l/30),d=Math.floor(u/12),f=Jg.indexOf(t);return new Xg(f>=0?d*i:0,f>=1?(u-d*12)*i:0,0,f>=3?(l-u*30)*i:0,f>=4?(c-l*24)*i:0,f>=5?(s-c*60)*i:0,f>=6?(o-s*60)*i:0,f>=7?(a-o*1e3)*i:0)}var $g=864e5;function e_(e,t){if(!t)return Number(e)-e.getTimezoneOffset()*60*1e3;let n=Dg(`en-US`,{timeZone:t,hourCycle:`h23`,era:`short`,year:`numeric`,month:`numeric`,day:`numeric`,hour:`numeric`,minute:`numeric`,second:`numeric`}).formatToParts(e),r=e=>Number(n.find(t=>t.type===e)?.value),i=n.find(e=>e.type===`era`)?.value===`BC`?1-r(`year`):r(`year`),a=new Date(0);return a.setUTCFullYear(i,r(`month`)-1,r(`day`)),a.setUTCHours(r(`hour`),r(`minute`),r(`second`),e.getMilliseconds()),Number(a)}function t_(e,t,n){return Math.abs(Math.floor(e_(t,n)/$g)-Math.floor(e_(e,n)/$g))}function n_(e,t){return e_(new Date(e),t)-e}function r_(e,t){let n=Number(e),r=n_(n,t),i=Math.floor((n+r)/$g),a=(i+1)*$g,o=n;for(let e=0;e<3;e++){let e=a-r;if(n_(e,t)===r)return e-n;let s=e;for(;s-o>1;){let e=Math.floor((o+s)/2);n_(e,t)===r?o=e:s=e}if(o=s,r=n_(o,t),Math.floor((o+r)/$g)!==i)return o-n}return o-n}function i_(e,{relativeTo:t=Date.now(),date:n,timeZone:r}={}){if(t=new Date(t),e.blank)return e;let i=e.sign,a=Math.abs(e.years),o=Math.abs(e.months),s=Math.abs(e.weeks),c=Math.abs(e.days),l=Math.abs(e.hours),u=Math.abs(e.minutes),d=Math.abs(e.seconds),f=Math.abs(e.milliseconds);if(f>=900&&(d+=Math.round(f/1e3)),(d||u||l||c||s||o||a)&&(f=0),d>=55&&(u+=Math.round(d/60)),(u||l||c||s||o||a)&&(d=0),u>=55&&(l+=Math.round(u/60)),(l||c||s||o||a)&&(u=0),(c||l>=21)&&!s&&!o&&!a){let i=t_(t,n===void 0?Zg(t,e):new Date(n),r);i?c=i:c?(l+=c*24,c=0):c+=Math.round(l/24)}else(c&&l>=12||!c&&l>=21)&&(c+=Math.round(l/24));(c||s||o||a)&&(l=0);let p=t.getFullYear(),m=t.getMonth(),h=t.getDate();if(c>=27||a+o+c){let e=new Date(t);e.setDate(1),e.setMonth(m+o*i+1),e.setDate(0);let n=Math.max(0,h-e.getDate()),r=new Date(t);r.setFullYear(p+a*i),r.setDate(h-n),r.setMonth(m+o*i),r.setDate(h-n+c*i);let l=r.getFullYear()-t.getFullYear(),u=r.getMonth()-t.getMonth(),d=Math.abs(Math.round((Number(r)-Number(t))/864e5))+n,f=Math.abs(l*12+u);d<27?(c>=6?(s+=Math.round(c/7),c=0):c=d,o=a=0):f<=11?(o=f,a=0):(o=0,a=l*i),(o||a)&&(c=0)}return a&&(o=0),s>=4&&(o+=Math.round(s/4)),(o||a)&&(s=0),c&&s&&!o&&!a&&(s+=Math.round(c/7),c=0),new Xg(a*i,o*i,s*i,c*i,l*i,u*i,d*i,f*i)}function a_(e,t){return o_(i_(e,t))}function o_(e){if(e.blank)return[0,`second`];for(let t of Jg){if(t===`millisecond`)continue;let n=e[`${t}s`];if(n)return[n,t]}return[0,`second`]}var Q=function(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)},s_=function(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n},$,c_,l_,u_,d_,f_,p_,m_,h_,g_,__,v_,y_,b_,x_,S_,C_,w_,T_,E_,D_=globalThis.HTMLElement||null,O_=new Xg,k_=new Xg(0,0,0,0,0,1),A_=/^(?:\d{4}|(?!-000000)[+-]\d{6})(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01])(?:T(?:(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{3})?)?|24:00(?::00(?:\.000)?)?)(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?)?)?)?$/;function j_(e){return A_.test(e)&&!Number.isNaN(Date.parse(e))}var M_=class extends Event{constructor(e,t,n,r){super(`relative-time-updated`,{bubbles:!0,composed:!0}),this.oldText=e,this.newText=t,this.oldTitle=n,this.newTitle=r}};function N_(e,t){let n=e.date;if(!n)return 1/0;let r=Date.now();if(e.format===`duration`||e.format===`elapsed`){let t=e.precision;if(t===`second`)return 1e3;if(t===`minute`)return 6e4}let i=Math.abs(r-n.getTime()),a=36e5;i<6e4?a=1e3:i<36e5&&(a=6e4),t===`day`||t&&n.getTime()<=r?a=r_(r,e.timeZone):(t||i>=36e5)&&(a=Math.min(a,r_(r,e.timeZone)));let o=F_(e);if(e.format===`micro`&&o){let e=Xg.from(o),t=Zg(n,n.getTime()>r?P_(e):e).getTime()-r;t>0&&(a=Math.min(a,t))}return a}function P_(e){return new Xg(-e.years,-e.months,-e.weeks,-e.days,-e.hours,-e.minutes,-e.seconds,-e.milliseconds)}function F_(e){let t=e.getAttribute(`threshold`);return t&&Yg(t)?t:null}function I_(e,t){let n=e.formatToParts(t),r=n[0],i=n[n.length-1];return[r?.type===`literal`?r.value:``,i?.type===`literal`?i.value:``]}function L_(e,t,n){if(e.startsWith(t)&&e.endsWith(n)&&t.length+n.length<=e.length)return e.slice(t.length,e.length-n.length)}function R_(e,t,n){let r={timeZone:n,hourCycle:`h12`},i=kg(t,{numeric:`auto`}).format(0,`day`),a=Dg(t,Object.assign(Object.assign({},r),{hour:`numeric`,minute:`2-digit`})).format(e),o=`${i} ${a}`,s=Dg(t,Object.assign(Object.assign({},r),{dateStyle:`long`,timeStyle:`short`}));if(/^(ja|zh|yue)(-|$)/.test(s.resolvedOptions().locale))return o;let c=s.formatToParts(e);if(c.some(e=>e.type===`unknown`))return o;let l=c.flatMap(({type:e},t)=>e===`literal`?[]:[{index:t,isTime:e===`hour`||e===`minute`||e===`dayPeriod`}]);if(!l.length)return o;let u=l[0].isTime,d=l.findIndex(e=>e.isTime!==u);if(d<1||l.slice(d).some(e=>e.isTime===u))return o;let f=I_(Dg(t,Object.assign(Object.assign({},r),{dateStyle:`long`})),e),p=I_(Dg(t,Object.assign(Object.assign({},r),{timeStyle:`short`})),e),[m,h]=u?[p,f]:[f,p],g=(e,t)=>c.slice(e,t).map(e=>e.value).join(``),_=L_(g(0,l[0].index),``,m[0]),v=L_(g(l[d-1].index+1,l[d].index),m[1],h[0]),y=L_(g(l[l.length-1].index+1),h[1],``);return _===void 0||!v||y===void 0||/^[\p{L}\p{M}\p{N}]|[\p{L}\p{M}\p{N}]$/u.test(v)?o:u?`${_}${a}${v}${i}${y}`:`${_}${i}${v}${a}${y}`}var z_;function B_(){if(z_===void 0)try{z_=new Intl.DateTimeFormat([],{hour:`numeric`}).resolvedOptions().hour12===!0}catch{z_=!1}return z_}typeof window<`u`&&typeof window.addEventListener==`function`&&window.addEventListener(`languagechange`,()=>{z_=void 0});var V_=new class{constructor(){this.elements=new Map,this.time=1/0,this.updating=!1,this.timer=-1}observe(e,t){if(this.elements.set(e,t),!this.updating&&e.date){let n=N_(e,t),r=t?Math.min(36e5,n):n,i=Date.now()+r;(i<this.time||this.time<=Date.now())&&(clearTimeout(this.timer),this.timer=setTimeout(()=>this.update(),r),this.time=i)}}unobserve(e){this.elements.has(e)&&this.elements.delete(e)}update(){if(clearTimeout(this.timer),this.time=1/0,!this.elements.size)return;let e=1/0;this.updating=!0;try{let t;for(let n of this.elements.keys())if(!t?.has(n))try{if(!n.isConnected){this.elements.delete(n);continue}let r=this.elements.get(n),i=r===void 0?void 0:N_(n,r);try{n.update()}catch(e){(t??=new Set).add(n),setTimeout(()=>{throw e})}let a=this.elements.get(n);if(a!==void 0){let t=a===r?i:N_(n,a);t!==void 0&&(e=Math.min(e,t))}}catch(e){(t??=new Set).add(n),setTimeout(()=>{throw e})}}finally{this.updating=!1}if(!this.elements.size)return;let t=Math.min(36e5,e);this.timer=setTimeout(()=>this.update(),t),this.time=Date.now()+t}},H_=class extends D_{constructor(){super(...arguments),$.add(this),c_.set(this,!1),l_.set(this,!1),d_.set(this,this.shadowRoot?this.shadowRoot:this.attachShadow?this.attachShadow({mode:`open`}):this),E_.set(this,null)}static define(e=`relative-time`,t=customElements){return t.define(e,this),this}get timeZone(){return this.closest(`[time-zone]`)?.getAttribute(`time-zone`)||this.ownerDocument.documentElement.getAttribute(`time-zone`)||void 0}get hourCycle(){let e=this.closest(`[hour-cycle]`)?.getAttribute(`hour-cycle`)||this.ownerDocument.documentElement.getAttribute(`hour-cycle`);return e===`h11`||e===`h12`||e===`h23`||e===`h24`?e:B_()?`h12`:`h23`}static get observedAttributes(){return[`second`,`minute`,`hour`,`weekday`,`day`,`month`,`year`,`time-zone-name`,`prefix`,`threshold`,`tense`,`precision`,`format`,`format-style`,`absolute-format`,`no-title`,`datetime`,`lang`,`title`,`aria-hidden`,`time-zone`,`hour-cycle`]}get onRelativeTimeUpdated(){return Q(this,E_,`f`)}set onRelativeTimeUpdated(e){Q(this,E_,`f`)&&this.removeEventListener(`relative-time-updated`,Q(this,E_,`f`)),s_(this,E_,typeof e==`object`||typeof e==`function`?e:null,`f`),typeof e==`function`&&this.addEventListener(`relative-time-updated`,e)}get second(){let e=this.getAttribute(`second`);if(e===`numeric`||e===`2-digit`)return e}set second(e){this.setAttribute(`second`,e||``)}get minute(){let e=this.getAttribute(`minute`);if(e===`numeric`||e===`2-digit`)return e}set minute(e){this.setAttribute(`minute`,e||``)}get hour(){let e=this.getAttribute(`hour`);if(e===`numeric`||e===`2-digit`)return e}set hour(e){this.setAttribute(`hour`,e||``)}get weekday(){let e=this.getAttribute(`weekday`);if(e===`long`||e===`short`||e===`narrow`)return e;if(this.format===`datetime`&&e!==``)return this.formatStyle}set weekday(e){this.setAttribute(`weekday`,e||``)}get day(){let e=this.getAttribute(`day`)??`numeric`;if(e===`numeric`||e===`2-digit`)return e}set day(e){this.setAttribute(`day`,e||``)}get month(){let e=this.format,t=this.getAttribute(`month`);if(t!==``&&(t??=e===`datetime`?this.formatStyle:`short`,t===`numeric`||t===`2-digit`||t===`short`||t===`long`||t===`narrow`))return t}set month(e){this.setAttribute(`month`,e||``)}get year(){let e=this.getAttribute(`year`);if(e===`numeric`||e===`2-digit`)return e;let t=this.date;if(!this.hasAttribute(`year`)&&!(t&&Q(this,$,`m`,S_).call(this,t,Q(this,$,`a`,u_),this.timeZone)))return`numeric`}set year(e){this.setAttribute(`year`,e||``)}get timeZoneName(){let e=this.getAttribute(`time-zone-name`);if(e===`long`||e===`short`||e===`shortOffset`||e===`longOffset`||e===`shortGeneric`||e===`longGeneric`)return e}set timeZoneName(e){this.setAttribute(`time-zone-name`,e||``)}get prefix(){return this.getAttribute(`prefix`)??(this.format===`datetime`?``:`on`)}set prefix(e){this.setAttribute(`prefix`,e)}get threshold(){let e=this.getAttribute(`threshold`);return e&&Yg(e)?e:`P30D`}set threshold(e){this.setAttribute(`threshold`,e)}get tense(){let e=this.getAttribute(`tense`);return e===`past`?`past`:e===`future`?`future`:`auto`}set tense(e){this.setAttribute(`tense`,e)}get precision(){let e=this.getAttribute(`precision`);return Jg.includes(e)?e:this.format===`micro`?`minute`:`second`}set precision(e){this.setAttribute(`precision`,e)}get format(){let e=this.getAttribute(`format`);return e===`datetime`?`datetime`:e===`relative`?`relative`:e===`duration`?`duration`:e===`micro`?`micro`:e===`elapsed`?`elapsed`:`auto`}set format(e){this.setAttribute(`format`,e)}get absoluteFormat(){if(this.getAttribute(`absolute-format`)===`compact`)return`compact`}set absoluteFormat(e){e===void 0?this.removeAttribute(`absolute-format`):this.setAttribute(`absolute-format`,e)}get formatStyle(){let e=this.getAttribute(`format-style`);if(e===`long`)return`long`;if(e===`short`)return`short`;if(e===`narrow`)return`narrow`;let t=this.format;return t===`elapsed`||t===`micro`?`narrow`:t===`datetime`?`short`:`long`}set formatStyle(e){this.setAttribute(`format-style`,e)}get noTitle(){return this.hasAttribute(`no-title`)}set noTitle(e){this.toggleAttribute(`no-title`,e)}get datetime(){return this.getAttribute(`datetime`)||``}set datetime(e){this.setAttribute(`datetime`,e)}get date(){let e=Date.parse(this.datetime);return Number.isNaN(e)?null:new Date(e)}set date(e){this.datetime=e?.toISOString()||``}connectedCallback(){this.update()}disconnectedCallback(){V_.unobserve(this)}attributeChangedCallback(e,t,n){t!==n&&(e===`datetime`&&typeof n==`string`&&n&&!j_(n)&&globalThis.console.warn(`The datetime attribute must use the ECMAScript date-time string format: ${n}`),e===`title`&&s_(this,c_,n!==null&&(this.date&&Q(this,$,`m`,f_).call(this,this.date,Q(this,$,`a`,u_),this.timeZone,this.hourCycle))!==n,`f`),!Q(this,l_,`f`)&&!(e===`title`&&Q(this,c_,`f`))&&s_(this,l_,(async()=>{await Promise.resolve(),this.update(),s_(this,l_,!1,`f`)})(),`f`))}update(){let e=Q(this,d_,`f`).textContent||this.textContent||``,t=this.getAttribute(`title`)||``,n=t,r=this.date;if(typeof Intl>`u`||!Intl.DateTimeFormat||!r){Q(this,d_,`f`).textContent=e;return}let i=Date.now(),a=Q(this,$,`a`,u_),o=this.timeZone,s=this.hourCycle;Q(this,c_,`f`)||(n=Q(this,$,`m`,f_).call(this,r,a,o,s)||``,n&&!this.noTitle&&n!==t&&this.setAttribute(`title`,n));let c=Qg(r,this.precision,i),l={relativeTo:i,date:r,timeZone:o},u=Q(this,$,`m`,m_).call(this,c,Qg(r,`millisecond`,i)),d=e,f=Q(this,$,`m`,T_).call(this,u),p=this.absoluteFormat===`compact`&&(f||u===`datetime`),m=p&&Q(this,$,`m`,x_).call(this,r,a,o,i);d=p?Q(this,$,`m`,b_).call(this,r,a,o,m):f?Q(this,$,`m`,C_).call(this,r,a,o,s):u===`duration`?this.format===`micro`&&this.tense!==`auto`&&Intl.RelativeTimeFormat?Q(this,$,`m`,g_).call(this,c,a,l):Q(this,$,`m`,__).call(this,c,a,l):u===`relative`?Q(this,$,`m`,v_).call(this,c,a,l):Q(this,$,`m`,y_).call(this,r,a,o,s),d?Q(this,$,`m`,w_).call(this,d):this.shadowRoot===Q(this,d_,`f`)&&this.textContent&&Q(this,$,`m`,w_).call(this,this.textContent),(d!==e||n!==t)&&this.dispatchEvent(new M_(e,d,t,n));let h=r.getTime()>i,g=p&&!m&&!h&&Q(this,$,`m`,x_).call(this,r,a,o,i+r_(i,o));(p?m||h||g:!f&&(u===`relative`||u===`duration`)||this.format===`micro`&&Q(this,$,`m`,p_).call(this)&&h||f&&(Q(this,$,`m`,x_).call(this,r,a,o)||Q(this,$,`m`,S_).call(this,r,a,o)))&&this.isConnected?V_.observe(this,p&&(f||this.format===`datetime`?`day`:`threshold`)):V_.unobserve(this)}};c_=new WeakMap,l_=new WeakMap,d_=new WeakMap,E_=new WeakMap,$=new WeakSet,u_=function(){let e=this.closest(`[lang]`)?.getAttribute(`lang`)||this.ownerDocument.documentElement.getAttribute(`lang`);if(!e)return`default`;try{return Ng(e).toString()}catch{return`default`}},f_=function(e,t,n,r){return Dg(t,{day:`numeric`,month:`short`,year:`numeric`,hour:`numeric`,minute:`2-digit`,timeZoneName:`short`,timeZone:n,hourCycle:r}).format(e)},p_=function(){return F_(this)},m_=function(e,t=e){let n=this.format;if(n===`datetime`)return`datetime`;if(n===`duration`||n===`elapsed`)return`duration`;if(n===`micro`){let e=Q(this,$,`m`,p_).call(this);return e&&Xg.compare(t,e)===-1?`datetime`:`duration`}if((n===`auto`||n===`relative`)&&typeof Intl<`u`&&Intl.RelativeTimeFormat){let t=this.tense;if(t===`past`||t===`future`||Xg.compare(e,this.threshold)===1)return`relative`}return`datetime`},h_=function(e,t){return e=i_(e,t),e.months===0&&(this.tense===`past`&&e.sign!==-1||this.tense===`future`&&e.sign!==1)?k_:e},g_=function(e,t,n){let r=kg(t,{numeric:`always`,style:`narrow`});e=Q(this,$,`m`,h_).call(this,e,n);let[i,a]=o_(e.blank?k_:e);return r.format(Math.abs(i)*(this.tense===`past`?-1:1),a)},__=function(e,t,n){let r=this.format,i=this.formatStyle,a=this.tense,o=O_;r===`micro`?(e=Q(this,$,`m`,h_).call(this,e,n),o=k_):(a===`past`&&e.sign!==-1||a===`future`&&e.sign!==1)&&(e=o);let s=`${this.precision}sDisplay`;return e.blank?o.toLocaleString(t,{style:i,[s]:`always`}):e.abs().toLocaleString(t,{style:i})},v_=function(e,t,n){let r=kg(t,{numeric:`auto`,style:this.formatStyle}),i=this.tense;i===`future`&&e.sign!==1&&(e=O_),i===`past`&&e.sign!==-1&&(e=O_);let[a,o]=a_(e,n);return o===`second`&&Math.abs(a)<10?r.format(0,this.precision===`millisecond`?`second`:this.precision):r.format(a,o)},y_=function(e,t,n,r){let i=Dg(t,{second:this.second,minute:this.minute,hour:this.hour,weekday:this.weekday,day:this.day,month:this.month,year:this.year,timeZoneName:this.timeZoneName,timeZone:n,hourCycle:r});return`${this.prefix} ${i.format(e)}`.trim()},b_=function(e,t,n,r){return r?R_(e,t,n):Dg(t,{timeZone:n,month:`short`,day:`numeric`,year:`numeric`}).format(e)},x_=function(e,t,n,r=Date.now()){let i=Dg(t,{timeZone:n,year:`numeric`,month:`2-digit`,day:`2-digit`});return i.format(r)===i.format(e)},S_=function(e,t,n){let r=new Date,i=Dg(t,{timeZone:n,year:`numeric`});return i.format(r)===i.format(e)},C_=function(e,t,n,r){let i={hour:`numeric`,minute:`2-digit`,timeZoneName:`short`,timeZone:n,hourCycle:r};if(Q(this,$,`m`,x_).call(this,e,t,n)){let n=kg(t,{numeric:`auto`}).format(0,`day`);n=n.charAt(0).toLocaleUpperCase(t)+n.slice(1);let r=Dg(t,i).format(e);return`${n} ${r}`}let a=Object.assign(Object.assign({},i),{day:`numeric`,month:`short`});return Q(this,$,`m`,S_).call(this,e,t,n)?Dg(t,a).format(e):Dg(t,Object.assign(Object.assign({},a),{year:`numeric`})).format(e)},w_=function(e){let t=Q(this,d_,`f`),n=this.hasAttribute(`aria-hidden`)&&this.getAttribute(`aria-hidden`)===`true`,r=t.firstElementChild;r&&r.getAttribute(`part`)===`root`&&t.childNodes.length===1||(r=document.createElement(`span`),r.setAttribute(`part`,`root`),t.replaceChildren(r)),n?r.getAttribute(`aria-hidden`)!==`true`&&r.setAttribute(`aria-hidden`,`true`):r.hasAttribute(`aria-hidden`)&&r.removeAttribute(`aria-hidden`);let i=this.format===`duration`||this.format===`elapsed`?`tabular-nums`:``,a=r.style;a.fontVariantNumeric!==i&&(a.fontVariantNumeric=i),r.textContent!==e&&(r.textContent=e)},T_=function(e){return e===`duration`&&this.format!==`micro`?!1:this.ownerDocument.documentElement.getAttribute(`data-prefers-absolute-time`)===`true`||this.ownerDocument.body?.getAttribute(`data-prefers-absolute-time`)===`true`};var U_=typeof globalThis<`u`?globalThis:window;try{U_.RelativeTimeElement=H_.define()}catch(e){if(!(U_.DOMException&&e instanceof DOMException&&e.name===`NotSupportedError`)&&!(e instanceof ReferenceError))throw e}export{Xe as C,Ye as S,Ue as T,wo as _,Yh as a,Mt as b,Ph as c,Lu as d,Pu as f,is as g,Ps as h,Qh as i,Bp as l,Hs as m,Zh as n,Gh as o,Uc as p,Jh as r,Hh as s,sg as t,af as u,Kr as v,We as w,Qe as x,Zt as y};