/* ── 차량 렌더: 측면(크로스오버)·평면. 차체 음영, 유리 반사, 스포크 휠, LED 라이트 바 ── */
let carSeq = 0;
function WHEEL(cx, cy, k) {
  const sp = [0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a} ${cx} ${cy})"><path d="M${cx - 2.6} ${cy - 5} L${cx - 4.2} ${cy - 18.5} L${cx - .6} ${cy - 19} L${cx - .4} ${cy - 5}Z M${cx + 2.6} ${cy - 5} L${cx + 4.2} ${cy - 18.5} L${cx + .6} ${cy - 19} L${cx + .4} ${cy - 5}Z" fill="url(#rm${k})"/></g>`).join('');
  return `<circle cx="${cx}" cy="${cy}" r="30" fill="#0b0c0e"/><circle cx="${cx}" cy="${cy}" r="29" fill="none" stroke="#24272b" stroke-width="1.2"/>
    <circle cx="${cx}" cy="${cy}" r="21" fill="#15171a"/><path d="M${cx + 8} ${cy - 15} a17 17 0 0 1 9 9" stroke="#b33a2e" stroke-width="5" fill="none" opacity=".85"/>
    ${sp}<circle cx="${cx}" cy="${cy}" r="21" fill="none" stroke="url(#rm${k})" stroke-width="2.2"/><circle cx="${cx}" cy="${cy}" r="5.5" fill="url(#rm${k})"/><circle cx="${cx}" cy="${cy}" r="2" fill="#2a2d31"/>`;
}
/* o: { color, ground:'dark'|'light', id(헤드램프 id), cls, style, vb } */
function CAR_SIDE(o = {}) {
  const k = ++carSeq, c = o.color || 'currentColor', lt = o.ground === 'light';
  return `<svg viewBox="${o.vb || '0 0 400 170'}" ${o.cls ? `class="${o.cls}"` : ''} style="${o.style || 'width:100%;height:100%'}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <defs>
    <linearGradient id="sh${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".18" stop-color="#fff" stop-opacity=".08"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset=".78" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
    <linearGradient id="gl${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3540"/><stop offset="1" stop-color="#07090c"/></linearGradient>
    <linearGradient id="rm${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9edf1"/><stop offset=".5" stop-color="#8c939b"/><stop offset="1" stop-color="#d0d5da"/></linearGradient>
    <radialGradient id="gd${k}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${lt ? '#3b4654' : '#000'}" stop-opacity="${lt ? '.32' : '.75'}"/><stop offset="1" stop-color="${lt ? '#3b4654' : '#000'}" stop-opacity="0"/></radialGradient>
    <clipPath id="cp${k}"><path d="M124 86 C150 66 182 55 222 53 L286 55 C314 58 334 71 349 88 L128 91Z"/></clipPath>
  </defs>
  <ellipse cx="206" cy="152" rx="190" ry="13" fill="url(#gd${k})"/>
  <path d="M24 120 C22 106 30 97 46 94 L112 83 C142 61 178 47 222 45 L292 47 C330 51 353 69 369 88 L379 96 C387 102 389 112 387 124 L385 132 C384 138 379 141 373 141 L345 141 A34 34 0 0 0 277 141 L137 141 A34 34 0 0 0 69 141 L36 141 C28 141 24 134 24 120Z" fill="${c}"/>
  <path d="M24 120 C22 106 30 97 46 94 L112 83 C142 61 178 47 222 45 L292 47 C330 51 353 69 369 88 L379 96 C387 102 389 112 387 124 L385 132 C384 138 379 141 373 141 L345 141 A34 34 0 0 0 277 141 L137 141 A34 34 0 0 0 69 141 L36 141 C28 141 24 134 24 120Z" fill="url(#sh${k})"/>
  <path d="M137 141 L277 141 L275 131 L139 131Z" fill="#000" opacity=".35"/>
  <path d="M36 141 C30 141 26 136 25 128 L66 128 A36 36 0 0 0 69 141Z M345 141 A36 36 0 0 0 347 128 L386 128 L385 132 C384 138 379 141 373 141Z" fill="#000" opacity=".4"/>
  <path d="M124 86 C150 66 182 55 222 53 L286 55 C314 58 334 71 349 88 L128 91Z" fill="url(#gl${k})"/>
  <g clip-path="url(#cp${k})"><path d="M170 40 L196 40 L150 100 L124 100Z" fill="#fff" opacity=".13"/><path d="M206 40 L216 40 L170 100 L160 100Z" fill="#fff" opacity=".08"/><path d="M300 40 L330 40 L300 100 L270 100Z" fill="#fff" opacity=".06"/></g>
  <path d="M229 53 L235 53 L236 90 L229 90Z" fill="#07090c"/><path d="M318 59 L326 63 L334 89 L326 89Z" fill="#07090c"/>
  <path d="M116 84 C146 63 180 50 222 48 L290 50 C326 54 348 70 362 87" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>
  <path d="M48 106 C150 99 270 98 380 105" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.2"/><path d="M48 107.5 C150 100.5 270 99.5 380 106.5" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="1"/>
  <path d="M150 92 C148 110 148 124 150 131 M236 91 C238 108 238 122 237 131 M320 91 C326 104 332 114 340 122" fill="none" stroke="#000" stroke-opacity=".38" stroke-width="1"/>
  <rect x="190" y="100" width="20" height="3.2" rx="1.6" fill="#000" opacity=".35"/><rect x="278" y="100" width="20" height="3.2" rx="1.6" fill="#000" opacity=".35"/>
  <path d="M118 84 L132 80 C136 80 138 84 136 88 L122 90 C118 90 116 87 118 84Z" fill="${c}"/><path d="M118 84 L132 80 C136 80 138 84 136 88 L122 90 C118 90 116 87 118 84Z" fill="#000" opacity=".3"/>
  <path ${o.id ? `id="${o.id}"` : ''} d="M28 103 C40 99 58 96 78 93" stroke="#f4f8ff" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M30 106 C42 103 56 101 70 99" stroke="#9fc6ff" stroke-opacity=".5" stroke-width="1" fill="none"/>
  <path d="M362 90 C372 94 380 98 386 104" stroke="#ff3b3b" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M364 90 C372 94 380 98 386 104" stroke="#ff8a8a" stroke-width="6" stroke-opacity=".18" stroke-linecap="round" fill="none"/>
  <path d="M26 124 L54 122" stroke="#000" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/>
  ${WHEEL(103, 141, k)}${WHEEL(311, 141, k)}
</svg>`;
}
function CAR_TOP(o = {}) {
  const k = ++carSeq, c = o.color || 'currentColor';
  return `<svg viewBox="0 0 120 200" ${o.cls ? `class="${o.cls}"` : ''} aria-hidden="true">
  <defs><linearGradient id="ts${k}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".22" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity=".05"/><stop offset=".78" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
    <linearGradient id="tg${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4654"/><stop offset="1" stop-color="#0a0d11"/></linearGradient></defs>
  <rect x="22" y="34" width="10" height="26" rx="4" fill="#0b0c0e"/><rect x="88" y="34" width="10" height="26" rx="4" fill="#0b0c0e"/><rect x="22" y="140" width="10" height="26" rx="4" fill="#0b0c0e"/><rect x="88" y="140" width="10" height="26" rx="4" fill="#0b0c0e"/>
  <path d="M60 10 C80 10 92 16 94 30 L96 70 L96 150 C96 176 88 190 60 190 C32 190 24 176 24 150 L24 70 L26 30 C28 16 40 10 60 10Z" fill="${c}"/>
  <path d="M60 10 C80 10 92 16 94 30 L96 70 L96 150 C96 176 88 190 60 190 C32 190 24 176 24 150 L24 70 L26 30 C28 16 40 10 60 10Z" fill="url(#ts${k})"/>
  <path d="M34 56 C44 50 76 50 86 56 L84 74 C74 71 46 71 36 74Z" fill="url(#tg${k})"/><path d="M40 56 L52 53 L44 72 L37 73Z" fill="#fff" opacity=".12"/>
  <path d="M36 78 C46 75 74 75 84 78 L84 138 C74 141 46 141 36 138Z" fill="url(#tg${k})" opacity=".92"/><path d="M38 82 L48 80 L48 136 L38 134Z" fill="#fff" opacity=".07"/>
  <path d="M36 142 C46 145 74 145 84 142 L82 158 C72 161 48 161 38 158Z" fill="url(#tg${k})"/>
  <path d="M22 62 L14 60 C12 64 13 67 16 68 L24 68Z M98 62 L106 60 C108 64 107 67 104 68 L96 68Z" fill="${c}"/>
  <path d="M34 16 C46 13 74 13 86 16" stroke="#f4f8ff" stroke-width="2.2" stroke-linecap="round" fill="none"/>
  <path d="M30 184 C44 188 76 188 90 184" stroke="#ff3b3b" stroke-width="2.4" stroke-linecap="round" fill="none"/>
  <path d="M28 34 L28 166 M92 34 L92 166" stroke="#fff" stroke-opacity=".18" stroke-width=".8"/>
</svg>`;
}
