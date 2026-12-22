import{n as e}from"./translate.ts-DZIDTobM.js";import{c as t,i as n,n as r,r as i}from"./decorators-DxurTT8g.js";import{t as a}from"./custom-element-DfQM5z2l.js";import"./cp-C4CzbXXF.js";import{t as o}from"./decorate-B3KLIx2E.js";function s(e){return{hours:Math.floor(e/3600)%24,minutes:Math.floor(e/60)%60,seconds:Math.floor(e%60)}}function c(e){let t=s(e);return`${t.hours===0?``:`${t.hours}h`}${t.minutes===0?``:`${t.hours===0?t.minutes:` ${t.minutes.toString(10).padStart(2,`0`)}`}m`}${t.hours===0?`${t.minutes===0?t.seconds:` ${t.seconds.toString(10).padStart(2,`0`)}`}s`:``}`}var l=class extends i{constructor(...e){super(...e),this.multiple=!1,this.discards=!1}createRenderRoot(){return this}resolve(e){this.dispatchEvent(new CustomEvent(`craft-conflict-resolve`,{detail:e,bubbles:!0,composed:!0}))}render(){let n=t`<craft-button @click=${()=>this.resolve(`cancel`)}
      >${this.discards?e(`Discard upload`):e(`Cancel`)}</craft-button
    >`,r=t`<craft-button @click=${()=>this.resolve(`keepBoth`)}
      >${this.multiple?e(`Keep all`):e(`Keep both`)}</craft-button
    >`,i=t`<craft-button
      variant="danger"
      @click=${()=>this.resolve(`replace`)}
      >${e(`Replace`)}</craft-button
    >`;return this.discards?t`${r}${n}${i}`:t`${n}${r}${i}`}};o([r({type:Boolean})],l.prototype,`multiple`,void 0),o([r({type:Boolean})],l.prototype,`discards`,void 0),l=o([a(`craft-asset-conflict-resolution`)],l);var u=class extends i{constructor(...e){super(...e),this.loaded=0,this.total=0,this.speed=0,this.state=`ready`,this.message=``,this.canPause=!1}createRenderRoot(){return this}requestAction(e){this.dispatchEvent(new CustomEvent(`craft-upload-${e}`,{bubbles:!0,composed:!0}))}render(){let r=this.state===`failed`,i=this.state===`paused`,a=i?e(`Upload paused.`):this.state===`completing`?e(`Saving file…`):this.message,o=this.state===`uploading`&&this.speed>0&&this.loaded<this.total;return t`
      <div class="flex flex-col items-start gap-2">
        <progress
          class="w-full"
          .max=${this.total}
          .value=${this.loaded}
          aria-label=${e(`Upload progress`)}
          ?hidden=${r}
        ></progress>
        <span class="wrap-anywhere" ?hidden=${r}>
          ${e(`{loaded} of {total}`,{loaded:d(this.loaded),total:d(this.total)})}${o?t` · ${e(`{speed}/s`,{speed:d(this.speed)})} ·
                ${e(`{time} left`,{time:c(Math.ceil((this.total-this.loaded)/this.speed))})}`:n}
        </span>
        <span class="wrap-anywhere" ?hidden=${!a}>${a}</span>
        <div class="flex flex-wrap gap-2">
          <craft-button
            ?hidden=${!this.canPause&&!i}
            @click=${()=>this.requestAction(i?`resume`:`pause`)}
            >${e(i?`Resume`:`Pause`)}</craft-button
          >
          <craft-button
            ?hidden=${!r}
            @click=${()=>this.requestAction(`retry`)}
            >${e(`Retry`)}</craft-button
          >
          <craft-button
            ?disabled=${this.state===`completing`}
            @click=${()=>this.requestAction(`cancel`)}
            >${e(`Cancel`)}</craft-button
          >
        </div>
      </div>
    `}};o([r({type:Number})],u.prototype,`loaded`,void 0),o([r({type:Number})],u.prototype,`total`,void 0),o([r({type:Number})],u.prototype,`speed`,void 0),o([r()],u.prototype,`state`,void 0),o([r()],u.prototype,`message`,void 0),o([r({type:Boolean})],u.prototype,`canPause`,void 0),u=o([a(`craft-file-upload-notification`)],u);function d(e){let t=[`byte`,`kilobyte`,`megabyte`,`gigabyte`,`terabyte`],n=Math.min(Math.floor(Math.log10(Math.max(e,1))/3),t.length-1);return new Intl.NumberFormat(document.documentElement.lang||void 0,{style:`unit`,unit:t[n],unitDisplay:`short`,maximumFractionDigits:1}).format(e/1e3**n)}export{d as n,l as r,u as t};