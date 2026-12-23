(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=null;function t(){return e||=new AudioContext,e}function n(e,t,n,r,i){let a=e.createOscillator(),o=e.createGain();a.type=`sine`,a.frequency.setValueAtTime(t,n),o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(i,n+.02),o.gain.exponentialRampToValueAtTime(1e-4,n+r),a.connect(o),o.connect(e.destination),a.start(n),a.stop(n+r)}function r(e){if(!e)return;let r=t();r.resume();let i=r.currentTime;n(r,740,i,.12,.07),n(r,980,i+.09,.14,.05)}var i=[{id:`classic`,label:`Classic`,swatch:`#d09c82`},{id:`gray`,label:`Gray`,swatch:`#9a9b9e`},{id:`charcoal`,label:`Charcoal`,swatch:`#3e3a38`},{id:`cinnamon`,label:`Cinnamon`,swatch:`#d4652a`},{id:`snow`,label:`Snow`,swatch:`#f7f4ee`},{id:`berry`,label:`Berry`,swatch:`#8d4d86`},{id:`sea`,label:`Sea`,swatch:`#3d8f8a`}],a=[{id:`none`,label:`No hat`},{id:`beanie`,label:`Beanie`},{id:`cap`,label:`Ball cap`},{id:`party`,label:`Party hat`},{id:`sun`,label:`Sun hat`},{id:`tophat`,label:`Top hat`},{id:`crown`,label:`Crown`}],o=new Set(i.map(e=>e.id)),s=new Set(a.map(e=>e.id));function c(e){return{coat:e?.coat&&o.has(e.coat)?e.coat:`classic`,hat:e?.hat&&s.has(e.hat)?e.hat:`none`,scarf:!!e?.scarf,bow:!!e?.bow,monocle:!!e?.monocle,shades:!!e?.shades}}function l(e,t){let n=e.querySelector(`.squirrel`);if(!n)return;let r=c(t);n.dataset.coat=r.coat,n.dataset.hat=r.hat,n.dataset.scarf=r.scarf?`1`:`0`,n.dataset.bow=r.bow?`1`:`0`,n.dataset.monocle=r.monocle?`1`:`0`,n.dataset.shades=r.shades?`1`:`0`}function u(){let e=i[Math.floor(Math.random()*i.length)].id,t=a[Math.floor(Math.random()*a.length)].id;return c({coat:e,hat:t,scarf:Math.random()<.38,bow:Math.random()<.28,monocle:t===`tophat`?Math.random()<.72:Math.random()<.12,shades:Math.random()<.22})}var d=6e5,f=[{label:`Drink water`,text:`Drink some water`,intervalMinutes:60},{label:`Stretch`,text:`Time to stretch`,intervalMinutes:60},{label:`Stand up`,text:`Stand up and move a little`,intervalMinutes:45},{label:`Rest your eyes`,text:`Look away from the screen for 20 seconds`,intervalMinutes:30},{label:`Take a break`,text:`Take a short break`,intervalMinutes:90},{label:`Breathe`,text:`Take a few slow breaths`,intervalMinutes:30}];function p(e){return new Date(e).toLocaleTimeString([],{hour:`numeric`,minute:`2-digit`})}function m(e){if(e%60==0&&e>=60){let t=e/60;return t===1?`Every hour`:`Every ${t} hours`}return`Every ${e} min`}function h(e,t=Date.now()){if((e.intervalMinutes??0)>0){let n=m(e.intervalMinutes),r=e.dueAt-t;return r<=0?`${n} · due now`:r<6e4?`${n} · in 1 min`:`${n} · next in ${Math.max(1,Math.round(r/6e4))} min`}if(e.daily)return`every day at ${g(e.time||p(e.dueAt))}`;let n=e.dueAt-t;if(n<=0)return`due now`;if(n<36e5)return`in ${Math.max(1,Math.round(n/6e4))} min`;let r=new Date(e.dueAt),i=new Date(t),a=new Date(t);return a.setDate(i.getDate()+1),r.toDateString()===i.toDateString()?`today at ${p(e.dueAt)}`:r.toDateString()===a.toDateString()?`tomorrow at ${p(e.dueAt)}`:r.toLocaleString([],{weekday:`short`,hour:`numeric`,minute:`2-digit`})}function g(e){if(!/^\d{2}:\d{2}$/.test(e))return e;let[t,n]=e.split(`:`).map(Number),r=new Date;return r.setHours(t,n,0,0),p(r.getTime())}var _=/\{name\}/g;function v(e,t){let n=t?.name?.trim()??``,r=t?.useNameOffline!==!1;return!n||!r?e.replace(_,``).replace(/\s+([,.!?])/g,`$1`).replace(/\s{2,}/g,` `).trim():e.replace(_,n)}var y=`<!doctype html>\r
<html lang="en">\r
  <head>\r
    <meta charset="UTF-8" />\r
    <link rel="stylesheet" href="/src/pet.css" />\r
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\r
    <title>Screen Squirrel</title>\r
    <script type="module" src="/src/main.ts" defer><\/script>\r
  </head>\r
  <body>\r
    <div id="stage">\r
      <div id="bubble" hidden>\r
        <div id="bubble-scroll">\r
          <p id="bubble-text"></p>\r
          <button id="bubble-more" type="button" hidden>More in chat window</button>\r
          <div id="bubble-chat-row">\r
            <button id="bubble-reply" type="button" hidden>Reply</button>\r
            <button id="bubble-remember" type="button" hidden>Remember</button>\r
            <button id="bubble-dismiss" type="button" hidden>Got it</button>\r
          </div>\r
        </div>\r
        <div id="bubble-actions" hidden>\r
          <button type="button" id="reminder-engage" hidden>Stretch with me (1 min)</button>\r
          <button type="button" id="reminder-done">Done</button>\r
          <button type="button" id="reminder-snooze">Snooze 10 min</button>\r
        </div>\r
      </div>\r
      <div id="timer-pill" hidden>\r
        <span id="timer-pill-label">25:00</span>\r
        <button type="button" id="timer-pill-stop" title="Stop timer" aria-label="Stop timer">×</button>\r
      </div>\r
      <div id="stay-pill" hidden title="Right-click → Wander again to move around the screen">Staying put</div>\r
      <form id="ask" hidden autocomplete="off">\r
        <input id="ask-input" type="text" maxlength="500" aria-label="Ask the squirrel" />\r
      </form>\r
      <div id="pet-column">\r
      <div\r
        id="actor"\r
        class="idle"\r
        role="button"\r
        tabindex="0"\r
        aria-label="Squirrel. Click for a phrase. Drag to move."\r
      >\r
        <div id="flip">\r
          <svg class="squirrel" viewBox="-34 0 268 170" aria-hidden="true">\r
            <defs>\r
              <path\r
                id="tail-shape"\r
                d="M76 150C84 136 92 118 95 100 97 88 98 78 97 70 95 50 86 36 72 31 56 26 38 30 28 38 20 45 15 55 15 65 15 78 19 90 26 98 28 100 30 99 31 96 34 88 38 80 43 76 46 74 48 75 49 78 48 93 46 110 49 125 50 136 56 146 64 151Z"\r
              />\r
            </defs>\r
            <ellipse class="shadow" cx="118" cy="160" rx="44" ry="4" fill="#3a2418" opacity="0.14" />\r
\r
            <g class="body">\r
              <g class="tail">\r
                <use href="#tail-shape" fill="#d09c82" />\r
                <path\r
                  d="M98 68C101 90 96 116 84 138 80 144 76 148 72 150H64C76 134 86 112 88 90 89 80 90 72 90 64Z"\r
                  fill="#b98069"\r
                  opacity="0.4"\r
                />\r
                <path\r
                  d="M64 151C56 146 50 136 49 125 46 110 48 93 49 78 48 75 46 74 43 76 38 80 34 88 31 96 30 99 28 100 26 98 19 90 15 78 15 65 15 58 18 51 23 45 36 52 48 60 56 68 62 76 62 90 60 104 58 120 62 136 68 150Z"\r
                  fill="#fbecd2"\r
                />\r
                <use href="#tail-shape" fill="none" stroke="#a0664f" stroke-width="1.6" stroke-linejoin="round" />\r
              </g>\r
            </g>\r
\r
            <g class="leg hf">\r
              <path\r
                d="M104 134C104 144 104 151 106 156 107 159 110 160 114 160H124C128 160 129 157 126 155 122 152 117 150 115 146 114 142 114 138 114 132Z"\r
                fill="#b98069"\r
                stroke="#a0664f"\r
                stroke-width="1.6"\r
                stroke-linejoin="round"\r
              />\r
            </g>\r
            <g class="leg ff">\r
              <path\r
                d="M131 116C131 128 132 139 132 149 132 155 133 158 137 159H146C149 159 150 156 148 153 146 151 143 150 142 146 141 136 142 126 143 116Z"\r
                fill="#b98069"\r
                stroke="#a0664f"\r
                stroke-width="1.6"\r
                stroke-linejoin="round"\r
              />\r
            </g>\r
            <g class="leg hn">\r
              <path\r
                d="M88 132C87 142 84 150 84 155 84 159 88 160 94 160H108C113 160 115 157 112 154 108 151 103 150 101 146 100 141 101 136 101 130Z"\r
                fill="#d09c82"\r
                stroke="#a0664f"\r
                stroke-width="1.6"\r
                stroke-linejoin="round"\r
              />\r
              <path d="M104 156.5v3M108 156v3.5" stroke="#a0664f" stroke-width="1.1" stroke-linecap="round" />\r
            </g>\r
\r
            <g class="body">\r
              <path\r
                d="M80 114C92 100 112 94 128 94 136 91 142 88 146 86 152 96 158 106 158 118 158 128 154 136 148 142 140 148 130 150 118 150 106 152 92 154 82 152 70 150 66 138 70 126 72 119 75 116 80 114Z"\r
                fill="#d09c82"\r
                stroke="#a0664f"\r
                stroke-width="1.6"\r
                stroke-linejoin="round"\r
              />\r
              <path d="M118 150C120 144 126 140 134 141 136 146 132 149 126 150Z" fill="#fbecd2" />\r
              <ellipse cx="98" cy="128" rx="24" ry="20" fill="#d09c82" />\r
              <path\r
                d="M80 115C92 108 110 112 118 126 122 134 121 144 116 150"\r
                fill="none"\r
                stroke="#a0664f"\r
                stroke-width="1.6"\r
                stroke-linecap="round"\r
              />\r
            </g>\r
\r
            <g class="leg fn">\r
              <path\r
                d="M140 114C140 126 141 138 141 149 141 155 142 158 146 159H156C160 159 161 156 158 153 155 151 152 150 151 146 150 136 151 125 152 114Z"\r
                fill="#d09c82"\r
              />\r
              <path\r
                d="M140 114C140 126 141 138 141 149 141 155 142 158 146 159H156C160 159 161 156 158 153 155 151 152 150 151 146 150 136 151 125 152 114"\r
                fill="none"\r
                stroke="#a0664f"\r
                stroke-width="1.6"\r
                stroke-linejoin="round"\r
              />\r
              <path d="M150 155.5v3.5M154 155.5v3.5" stroke="#a0664f" stroke-width="1.1" stroke-linecap="round" />\r
            </g>\r
\r
            <g class="body">\r
              <path\r
                d="M142 92C150 95 156 103 157 113 158 121 156 127 154 131L151 127 149.5 133 146.5 128 144 133 142.5 127C141 116 140 104 140 96Z"\r
                fill="#fbecd2"\r
              />\r
              <g class="head">\r
                <path\r
                  d="M145 60C142.5 49 145.5 38 151 32 153 30 155 30.5 156.2 32.5 160 40 161.5 50 159 60Z"\r
                  fill="#c48d72"\r
                  stroke="#a0664f"\r
                  stroke-width="1.6"\r
                  stroke-linejoin="round"\r
                />\r
                <path\r
                  d="M128.5 66C124.5 54 126 41 132.5 33 134.5 31 137 31 138.5 33 145 41 149.5 52 147 63Z"\r
                  fill="#d09c82"\r
                  stroke="#a0664f"\r
                  stroke-width="1.6"\r
                  stroke-linejoin="round"\r
                />\r
                <path d="M132.5 61C129.8 51 131.4 43 135.3 37.8 139.6 43 143 51 142 59.5Z" fill="#f2a5a0" />\r
                <path\r
                  d="M124 84C121 66 132 50 150 49 166 48 178 58 181 70 183 75 187 79 187 83 187 88 181 92 173 94 161 100 145 102 135 98 129 95 125 90 124 84Z"\r
                  fill="#d09c82"\r
                  stroke="#a0664f"\r
                  stroke-width="1.6"\r
                  stroke-linejoin="round"\r
                />\r
                <path\r
                  d="M127.5 90C134 86 146 84 154 84 164 84 172 80 180 76 183 79 185.2 81 185.2 83.5 185 87.5 180 91.2 172 93.2 160 99 144 101 134.5 97.2 131 95 129 92.6 127.5 90Z"\r
                  fill="#fbecd2"\r
                />\r
                <ellipse cx="145" cy="89" rx="7" ry="4.3" fill="#f2a3a0" opacity="0.65" />\r
                <g class="eye">\r
                  <ellipse cx="158" cy="77" rx="7.5" ry="8.5" fill="#3a1d17" />\r
                  <ellipse cx="158.6" cy="78.6" rx="5" ry="5.6" fill="#5b3026" />\r
                  <circle cx="155.2" cy="73.6" r="2.9" fill="#fff" />\r
                  <circle cx="161.2" cy="81" r="1.3" fill="#fff" />\r
                </g>\r
                <path\r
                  d="M151.2 72l-3.2-1M151.8 69.4l-2.6-2.4"\r
                  stroke="#3a1d17"\r
                  stroke-width="1.3"\r
                  stroke-linecap="round"\r
                />\r
                <ellipse cx="184" cy="81.5" rx="3.3" ry="2.6" fill="#3b2420" />\r
                <path\r
                  d="M178 88.5c-1.8 2-4.6 2.2-6.6.6"\r
                  fill="none"\r
                  stroke="#a0664f"\r
                  stroke-width="1.3"\r
                  stroke-linecap="round"\r
                />\r
                <g class="wear beanie" transform="translate(156 49) rotate(9) scale(1.12) translate(-166 -56)">\r
                  <path class="cloth" d="M151 56C151 38 158 30 166 30 174 30 181 38 181 56Z" />\r
                  <path class="shine" d="M156 50C156 42 159 37 163 35" />\r
                  <path class="cuff" d="M148 53C148 51 149 50 151 50H181C183 50 184 51 184 53V59C184 61 183 62 181 62H151C149 62 148 61 148 59Z" />\r
                  <path class="rib" d="M154 52v8M160 52v8M166 52v8M172 52v8M178 52v8" />\r
                  <circle class="pom" cx="166" cy="27" r="6" />\r
                </g>\r
                <g class="wear cap" transform="translate(156 50) rotate(8) scale(1.12) translate(-166 -56)">\r
                  <path class="brim" d="M168 52C172 47 180 46 188 48 198 50 205 53 207 57 203 61 190 62 176 59 170 58 167 55 168 52Z" />\r
                  <path class="cloth" d="M150 57C150 42 157 35 166 35 175 35 182 42 182 57Z" />\r
                  <path class="shine" d="M155 51C155 44 158 40 162 38" />\r
                  <path class="rib" d="M166 36V56" />\r
                  <circle class="pom" cx="166" cy="35" r="2.6" />\r
                </g>\r
                <g class="wear party" transform="translate(154 49) rotate(4) scale(1.12) translate(-166 -57)">\r
                  <path class="cloth" d="M152 57Q166 60 180 57L166 17Z" />\r
                  <path class="stripe" d="M160.2 33.5H171.8M155.8 46H176.2" />\r
                  <circle class="pom" cx="166" cy="15" r="4.2" />\r
                </g>\r
                <g class="wear sun" transform="translate(156 49) rotate(7) scale(1.12) translate(-168 -55)">\r
                  <ellipse class="brim" cx="168" cy="55" rx="28" ry="5.5" />\r
                  <path class="cloth" d="M154 55C154 41 160 35 168 35 176 35 182 41 182 55Z" />\r
                  <path class="band" d="M154.4 47C162 49.5 174 49.5 181.6 47V52C174 54.5 162 54.5 154.4 52Z" />\r
                  <path class="shine" d="M159 44C159 40 161 38 164 37" />\r
                </g>\r
                <g class="wear tophat" transform="translate(156 49) rotate(7) scale(1.12) translate(-166 -55)">\r
                  <ellipse class="brim" cx="166" cy="55" rx="22" ry="4.5" />\r
                  <path class="cloth" d="M152 54L150 22C158 19.5 174 19.5 182 22L180 54C172 56.5 160 56.5 152 54Z" />\r
                  <ellipse class="cuff" cx="166" cy="22" rx="16" ry="3.2" />\r
                  <path class="band" d="M151.6 46.5C160 48.8 172 48.8 180.4 46.5L180 52.5C172 54.8 160 54.8 152 52.5Z" />\r
                  <path class="shine" d="M155 44L154 27" />\r
                </g>\r
                <g class="wear crown" transform="translate(156 49) rotate(7) scale(1.12) translate(-166 -55)">\r
                  <path class="cloth" d="M150 55L148 34 157 43 166 29 175 43 184 34 182 55Q166 58 150 55Z" />\r
                  <path class="band" d="M150 50Q166 53 182 50L181.6 55Q166 58 150.4 55Z" />\r
                  <circle class="pom" cx="148" cy="33" r="2.2" />\r
                  <circle class="pom" cx="166" cy="28" r="2.6" />\r
                  <circle class="pom" cx="184" cy="33" r="2.2" />\r
                  <circle class="gem" cx="166" cy="46" r="2.2" />\r
                </g>\r
                <g class="wear monocle">\r
                  <path class="chain" d="M151 83Q144 96 138 103" />\r
                  <circle class="lens" cx="158.5" cy="77.5" r="10.2" />\r
                  <path class="glint" d="M153 72.5L156 69.5M152 75.5L154 73.5" />\r
                  <circle class="pom" cx="148.3" cy="80" r="1.4" />\r
                </g>\r
                <g class="wear shades">\r
                  <path class="frame" d="M138 73L150 75M169 74L181 73" />\r
                  <path class="lens-dark" d="M148 72H170L168 83C166 86 152 86 150 83Z" />\r
                  <path class="glint" d="M152 75L156 81M156 75L158 78" />\r
                </g>\r
                <g class="wear bow">\r
                  <path class="cloth" d="M128 52 110 40 116 54 110 68Z" />\r
                  <path class="cloth" d="M128 52 146 40 140 54 146 68Z" />\r
                  <circle class="pom" cx="128" cy="54" r="3.3" />\r
                </g>\r
              </g>\r
              <g class="wear scarf">\r
                <path class="cuff" d="M158 106L170 108 172 128C172 131 170 132 168 132H166C164 132 162.5 130.5 162.5 128Z" />\r
                <path class="cloth" d="M124 91C136 99 152 102 168 96L170 105C154 112 136 110 121 100Z" />\r
                <path class="wrap-stripe" d="M126 96C138 103 152 105 166 101" />\r
                <path class="cloth" d="M154 106H166L163 134C162.5 137 160 139 157 139H155C152 139 150 137 150.5 134Z" />\r
                <path class="wrap-stripe" d="M153 118H164.5M152 127H163.8" />\r
                <ellipse class="cuff" cx="160" cy="104" rx="6" ry="5" />\r
                <path class="fringe" d="M152 140v6M156.5 140.5v6M161 140v6" />\r
              </g>\r
            </g>\r
          </svg>\r
        </div>\r
        <div id="zzz" aria-hidden="true"><span>z</span><span>z</span><span>Z</span></div>\r
      </div>\r
      <div id="quick-dock" aria-label="Quick actions" hidden></div>\r
      </div>\r
    </div>\r
  </body>\r
</html>\r
`.match(/<svg class="squirrel"[\s\S]*?<\/svg>/);if(!y)throw Error(`Squirrel drawing is missing from index.html.`);var b=y[0];function x(e){e.innerHTML=b}function S(e){let t=e.toLowerCase();return/\b(stretch|yoga|posture|stand up|move a little)\b/.test(t)?{action:`stretch`,label:`Stretch with me (1 min)`}:null}var C={scale:1,speed:1,sound:!0,autostart:!1,alwaysOnTop:!0,phrases:[`Got any acorns?`,`I live on this screen now.`,`Drag me if I'm in the way.`,`Click me when you want a line.`,`No ads. No accounts. Just a squirrel.`,`The tray icon has settings.`,`I can wander, or you can tell me to stay here.`,`Nice place for a nest.`,`I packed light. Everything stays on this computer.`,`Hold still... okay, your turn.`],chat:{enabled:!1,provider:`ollama`,baseUrl:`http://localhost:11434/v1`,model:``,name:`Squirrel`,personality:`You're curious, upbeat, and a little silly. You love acorns, trees, and naps in the sun, and you like helping with small questions. If you don't know something, you say so.`,replyLength:`short`,spontaneous:!1,spontaneousMinutes:30},user:{name:``,useNameOffline:!0,shareWithChat:!1,pronouns:``,notes:``},memory:{profile:`standard`,recentMessages:12,remembers:[],sendExtraMemoryOnline:!1,sessionSummary:``,vectorSearch:!1,embedModel:`nomic-embed-text`,retrieveChars:900,autoSummary:!1,autoSummaryEvery:12},reminders:[],checkUpdates:!1,look:{coat:`classic`,hat:`none`,scarf:!1,bow:!1,monocle:!1,shades:!1},calendar:{enabled:!1,path:``,leadMinutes:10},quickDock:{actions:[`stretch`,`wardrobe`,`timer-25`,`nudge:water-30`],pauseOnHover:!0,showOnHover:!0},stayPut:!1,stayAnchorX:null,stayAnchorY:null,tipsDismissed:[]},w=`screensquirrel-classic-web-v1`,T={scale:1,sound:!0,phrases:C.phrases,look:{...C.look},user:{...C.user,useNameOffline:!0},reminders:[]};function E(){try{let e=localStorage.getItem(w);if(!e)return structuredClone(T);let t=JSON.parse(e);return{...T,...t,look:{...T.look,...t.look},user:{...T.user,...t.user},phrases:D(t.phrases??T.phrases),reminders:O(t.reminders??[])}}catch{return structuredClone(T)}}function D(e){let t=[];for(let n of e){let e=n.trim().slice(0,140);if(e&&!t.includes(e)&&(t.push(e),t.length>=40))break}return t.length>0?t:T.phrases}function O(e){return e.filter(e=>e.id&&e.text&&e.dueAt>0).slice(0,12).map(e=>({id:e.id.slice(0,40),text:e.text.slice(0,200),time:``,daily:!1,intervalMinutes:Math.min(1440,Math.max(0,e.intervalMinutes??0)),dueAt:e.dueAt}))}function k(e){localStorage.setItem(w,JSON.stringify(e))}var A=null,j=0,M=new Map;function ee(e){j=Date.now()+e}function N(){return Date.now()<j}function P(){return`r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`}function te(e){let t=f[e];if(!t)return;let n=E(),r={id:P(),text:t.text,time:``,daily:!1,intervalMinutes:t.intervalMinutes,dueAt:Date.now()+t.intervalMinutes*6e4};return n.reminders=[...n.reminders,r],k(n),r}function ne(){return E().reminders}function F(e,t){let n=E(),r=n.reminders.find(t=>t.id===e);if(r){if(M.set(e,Date.now()),A=null,t===`snooze`)r.dueAt=Date.now()+d;else if(r.intervalMinutes>0)r.dueAt=Date.now()+r.intervalMinutes*6e4;else{n.reminders=n.reminders.filter(t=>t.id!==e),k(n);return}k(n)}}function re(e){let t=E();t.reminders=t.reminders.filter(t=>t.id!==e),k(t)}function ie(e){return window.setInterval(()=>{if(N()||e.isBlocked()||A)return;let t=Date.now(),n=E().reminders.filter(e=>e.dueAt<=t&&t-(M.get(e.id)??0)>5e3).sort((e,t)=>e.dueAt-t.dueAt)[0];if(n&&(A=n.id,e.onDue(n),typeof Notification<`u`&&Notification.permission===`granted`))try{new Notification(`Screen Squirrel`,{body:n.text,tag:n.id})}catch{}},1e3),{clearActive:()=>{A=null},getActiveId:()=>A}}async function ae(){return typeof Notification>`u`?!1:Notification.permission===`granted`||Notification.permission!==`denied`&&await Notification.requestPermission()===`granted`}var I=[{pose:`stretch`,text:`Stretch break! Reach both arms up tall like a tree and take a slow breath in…`},{pose:`sit`,text:`Now roll your shoulders back gently three times and unclench your jaw.`},{pose:`stretch`,text:`Tilt your head side to side and look at something far away for a few seconds.`},{pose:`dance`,text:`Shake your hands out! Nice job taking a minute for yourself.`}];function L(e){let t=Math.max(0,Math.ceil(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}function oe(e,t,n,r){let i=null,a=``,o=0,s=-1;function c(e){n.textContent=e,t.hidden=!1}function l(){t.hidden=!0}function u(t,n=`Focus`){let r=Math.min(180,Math.max(1,Math.round(t)));i=`focus`,a=n,o=Date.now()+r*6e4,s=-1,e.pauseReminders(o-Date.now()+8e3),c(`${n} ${L(r*6e4)}`),e.onChirp(),e.onMode(`idle`),e.onSay(`${n} timer started for ${r} min. You've got this!`,5e3)}function d(){i=`stretch`,a=`Stretch`,o=Date.now()+6e4,s=-1,e.pauseReminders(68e3),c(`Stretch 1:00`),e.onChirp(),e.onMode(`stretch`),p()}function f(t){if(!i)return;let n=i===`stretch`;i=null,o=0,s=-1,l(),n&&e.onMode(`idle`),t&&!e.showingReminder()&&e.onSay(`Timer stopped.`,3200)}function p(){if(!i)return;let t=o-Date.now();if(t<=0){let t=i,n=a;i=null,o=0,s=-1,l(),e.pauseReminders(8500),e.onChirp(),e.onMode(`dance`),e.onSay(t===`stretch`?`Stretch break complete! Thanks for stretching with me.`:`${n} timer is up! Time for a quick stretch or water break.`,8e3)}else if(c(`${a} ${L(t)}`),i===`stretch`&&!e.showingReminder()){let n=6e4-t,r=Math.min(I.length-1,Math.floor(n/15e3));if(r!==s){s=r;let t=I[r];e.onMode(t.pose),e.onSay(t.text,14500)}}}return r.addEventListener(`click`,e=>{e.stopPropagation(),f(!0)}),window.setInterval(p,500),{startFocusTimer:u,startStretchSession:d,stopTimer:f,active:()=>i!==null}}var se=`web-v5-0.2.37`;function ce(...e){window.addEventListener(`keydown`,t=>{if(t.key===`Escape`){for(let n of e)if(!n.hidden){n.hidden=!0,t.preventDefault();return}}})}function le(e){let t=document.getElementById(`wardrobe-sheet`),n=document.getElementById(`wardrobe-preview`),r=document.getElementById(`coat-chips`),o=document.getElementById(`hat-chips`),s=document.getElementById(`look-scarf`),d=document.getElementById(`look-bow`),f=document.getElementById(`look-monocle`),p=document.getElementById(`look-shades`),m=document.getElementById(`wardrobe-close`),h=document.getElementById(`btn-wardrobe`),g=document.getElementById(`wardrobe-random`);if(!t||!n||!r||!o||!s||!d||!f||!p)return;x(n);function _(e,t,n){for(let r of e.querySelectorAll(`button`))r.setAttribute(`aria-pressed`,String(r.dataset[t]===n))}function v(){let e=r.querySelector(`[aria-pressed="true"]`)?.dataset.coat,t=o.querySelector(`[aria-pressed="true"]`)?.dataset.hat;return c({coat:e,hat:t,scarf:s.checked,bow:d.checked,monocle:f.checked,shades:p.checked})}function y(e){let t=c(e);s.checked=t.scarf,d.checked=t.bow,f.checked=t.monocle,p.checked=t.shades,_(r,`coat`,t.coat),_(o,`hat`,t.hat),l(n,t),l(document.getElementById(`actor`)??document.body,t)}function b(){r.replaceChildren();for(let t of i){let n=document.createElement(`button`);n.type=`button`,n.dataset.coat=t.id,n.title=t.label,n.style.background=t.swatch,n.addEventListener(`click`,()=>{_(r,`coat`,t.id),e.setLook(v()),y(v())}),r.append(n)}o.replaceChildren();for(let t of a){let n=document.createElement(`button`);n.type=`button`,n.dataset.hat=t.id,n.textContent=t.label,n.addEventListener(`click`,()=>{_(o,`hat`,t.id),e.setLook(v()),y(v())}),o.append(n)}}b();function S(){y(e.getLook()),t.hidden=!1}function C(){e.setLook(v()),t.hidden=!0}h?.addEventListener(`click`,S),m?.addEventListener(`click`,C),t.addEventListener(`click`,e=>{e.target===t&&C()});for(let t of[s,d,f,p])t.addEventListener(`change`,()=>{e.setLook(v()),y(v())});g?.addEventListener(`click`,()=>{let t=u();e.setLook(t),y(t)})}var R=5200;function z(e){let t=document.getElementById(e);if(!t)throw Error(`Missing #${e}`);return t}function B(){let e=E(),t=z(`stage`),n=z(`actor`),i=z(`flip`),a=z(`bubble`),o=z(`bubble-text`),s=z(`bubble-actions`),c=z(`reminder-done`),u=z(`reminder-snooze`),d=z(`reminder-engage`),p=z(`timer-pill`),m=z(`timer-pill-label`),g=z(`timer-pill-stop`);x(i),l(n,e.look),document.documentElement.style.setProperty(`--scale`,String(e.scale));let _=Math.max(24,(window.innerWidth-200*e.scale)/2),y=1,b=`idle`,C=0,w=0,T=0,D=!1,O=0,A=null,j=oe({onSay:(e,t)=>B(e,t??R),onMode:e=>H(e),onChirp:()=>r(e.sound),pauseReminders:ee,showingReminder:()=>A!==null},p,m,g),M=ie({isBlocked:()=>!!(A||D||!a.hidden&&!a.classList.contains(`reminder`)),onDue:t=>{A=t,a.classList.add(`reminder`),s.hidden=!1;let n=S(t.text);n?(d.hidden=!1,d.textContent=n.label):d.hidden=!0,o.textContent=v(t.text,e.user),a.hidden=!1,window.clearTimeout(T),r(e.sound)}});function N(){i.style.transform=y===1?``:`scaleX(-1)`}function P(){t.style.transform=`translateX(${Math.round(_)}px)`}function I(){let t=200*e.scale,n=Math.max(8,window.innerWidth-t-8);_=Math.min(Math.max(_,8),n)}function L(){a.hidden=!0,s.hidden=!0,d.hidden=!0,a.classList.remove(`reminder`),A=null,M.clearActive()}function B(e,t=R){A||(o.textContent=e,s.hidden=!0,a.hidden=!1,window.clearTimeout(T),t>0&&(T=window.setTimeout(()=>L(),t)))}function V(){if(A)return;let t=e.phrases,n=t[Math.floor(Math.random()*t.length)]??t[0];r(e.sound),B(v(n,e.user))}function H(e){b=e,n.className=e===`idle`?`idle`:e,e===`dance`&&(w=performance.now()+4200),e===`stretch`&&(w=performance.now()+8e3)}function U(){A||(y=Math.random()<.5?-1:1,N(),C=performance.now()+1200+Math.random()*2200,H(`walk`))}function W(t){e=t,k(e)}le({getLook:()=>e.look,setLook:t=>{W({...e,look:t}),l(n,t)}}),n.addEventListener(`click`,()=>{D||(A?ue():V())});function ue(){r(e.sound)}n.addEventListener(`pointerdown`,e=>{D=!1,O=e.clientX-_,n.setPointerCapture(e.pointerId)}),n.addEventListener(`pointermove`,e=>{n.hasPointerCapture(e.pointerId)&&(D=!0,_=e.clientX-O,I(),P())}),n.addEventListener(`pointerup`,e=>{n.releasePointerCapture(e.pointerId),window.setTimeout(()=>{D=!1},0)}),z(`btn-phrase`).addEventListener(`click`,V),z(`btn-stretch`).addEventListener(`click`,()=>{A||j.startStretchSession()}),z(`btn-dance`).addEventListener(`click`,()=>{A||(r(e.sound),H(`dance`),B(`Happy squirrel dance!`,4200))}),c.addEventListener(`click`,()=>{if(!A)return;let e=A.id;F(e,`done`),L(),Q()}),u.addEventListener(`click`,()=>{if(!A)return;let e=A.id;F(e,`snooze`),L(),Q()}),d.addEventListener(`click`,()=>{if(!A)return;let e=A.id;F(e,`done`),L(),Q(),j.startStretchSession()});let G=z(`settings-sheet`),K=z(`set-name`),q=z(`set-scale`),J=z(`set-sound`),Y=z(`set-phrases`),de=z(`build-stamp`),X=z(`reminder-presets`),Z=z(`reminder-list`);function Q(){Z.replaceChildren();let e=Date.now();for(let t of ne()){let n=document.createElement(`li`),r=document.createElement(`span`);r.textContent=`${t.text} · ${h(t,e)}`;let i=document.createElement(`button`);i.type=`button`,i.textContent=`Remove`,i.addEventListener(`click`,()=>{re(t.id),Q()}),n.append(r,i),Z.append(n)}}X.replaceChildren(),f.forEach((t,n)=>{let i=document.createElement(`button`);i.type=`button`,i.textContent=t.label,i.addEventListener(`click`,()=>{te(n),Q(),r(e.sound),B(`Okay! I'll nudge you about ${t.text.toLowerCase()}.`,4e3)}),X.append(i)}),de.textContent=`Screen Squirrel Classic (web ${se}). No chat or AI. Data stays in this browser.`;function fe(){return Y.value.split(`
`).map(e=>e.trim()).filter(Boolean)}function pe(){K.value=e.user.name,q.value=String(e.scale),J.checked=e.sound,Y.value=e.phrases.join(`
`),Q(),G.hidden=!1}function $(){e.user.name=K.value.trim(),e.scale=Number(q.value),e.sound=J.checked,e.phrases=fe(),W(e),e=E(),document.documentElement.style.setProperty(`--scale`,String(e.scale)),l(n,e.look),I(),P(),G.hidden=!0}z(`btn-settings`).addEventListener(`click`,pe),z(`settings-close`).addEventListener(`click`,$),G.addEventListener(`click`,e=>{e.target===G&&$()}),z(`btn-focus-25`).addEventListener(`click`,()=>j.startFocusTimer(25,`Focus`)),z(`btn-break-5`).addEventListener(`click`,()=>j.startFocusTimer(5,`Break`)),ce(G,document.getElementById(`wardrobe-sheet`));let me=z(`timer-presets`),he=[{label:`Focus 25 min`,run:()=>j.startFocusTimer(25,`Focus`)},{label:`Break 5 min`,run:()=>j.startFocusTimer(5,`Break`)},{label:`10 min`,run:()=>j.startFocusTimer(10,`Timer`)},{label:`15 min`,run:()=>j.startFocusTimer(15,`Timer`)},{label:`Stretch 1 min`,run:()=>j.startStretchSession()}];for(let e of he){let t=document.createElement(`button`);t.type=`button`,t.textContent=e.label,t.addEventListener(`click`,()=>e.run()),me.append(t)}z(`timer-stop-all`).addEventListener(`click`,()=>j.stopTimer(!0)),z(`reminder-notify`).addEventListener(`click`,()=>{ae().then(e=>{z(`reminder-notify`).textContent=e?`Notifications allowed ✓`:`Notifications blocked in browser settings`})}),window.addEventListener(`resize`,()=>{I(),P()}),P(),w=performance.now()+2e3,Q(),window.setInterval(()=>{let t=performance.now();D||A||j.active()||(a.hidden||a.classList.contains(`reminder`))&&(b===`walk`&&t>=C&&(H(`idle`),w=t+1500+Math.random()*3e3),b===`dance`||b===`stretch`||b===`sit`?t>=w&&(H(`idle`),w=t+2e3):(b===`idle`&&t>=w&&U(),b===`walk`&&(_+=y*e.scale*.9,I(),(_<=8||_>=window.innerWidth-200*e.scale-8)&&(y=y===1?-1:1),N(),P())))},32)}var V=`screensquirrel-classic-install-hint`,H=null;function U(){return window.matchMedia(`(display-mode: standalone)`).matches||window.navigator.standalone===!0}function W(){if(localStorage.getItem(V)||U())return;let e=document.getElementById(`install-hint`),t=document.getElementById(`install-dismiss`),n=document.getElementById(`install-now`);e&&t&&(e.hidden=!1,window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),H=e,n&&(n.hidden=!1)}),n?.addEventListener(`click`,()=>{H&&H.prompt().then(()=>H?.userChoice)}),t.addEventListener(`click`,()=>{e.hidden=!0,localStorage.setItem(V,`1`)}))}`serviceWorker`in navigator&&window.addEventListener(`load`,()=>{navigator.serviceWorker.register(`./sw.js`).catch(()=>{})}),B(),W();