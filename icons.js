const paths = {
 game:'<path d="M7 5h10c3 0 4 6 5 12q-1 5-6-1H8q-5 6-6 1C3 11 4 5 7 5Z"/><path d="M6 11h4m-2-2v4m7-1h.1m2-2h.1" />',
 stats:'<path d="M3 20V10h4v10zm7 0V4h4v16zm7 0V7h4v13z"/>',
 book:'<path d="M12 6q-4-3-10-1v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
 arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 back:'<path d="M20 12H4m7 7-7-7 7-7"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 x:'<path d="M6 6l12 12M6 18 18 6"/>',
 phone:'<path d="m5 3 3-.5 3 5-2 3q2 4 5 5l3-2 5 3-.5 3C18 27-4 9 5 3Z"/>',
 msg:'<path d="M5 18q-3-3-3-6 0-9 10-9t10 9q0 9-12 8l-7 2Z"/><path d="M8 11.5h.1m3.9 0h.1m3.9 0h.1"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
 web:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>',
 all:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 filter:'<path d="M2 7h3m5 0h12M2 17h12m5 0h3"/><circle cx="7.5" cy="7" r="2.5"/><circle cx="16.5" cy="17" r="2.5"/>',
 volume:'<path d="M2 9h4l6-5v16l-6-5H2Zm14 0q3 3 0 6m3-9q6 6 0 12"/>',
 trophy:'<g fill="#ffca4e" stroke="#382326"><path d="M6 5H2q0 8 7 7m9-7h4q0 8-7 7M12 14v5M6 3h12q0 12-6 12T6 3ZM7 21l1-2h8l1 2Z"/></g>',
 repeat:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
 play:'<path d="m6 4 13 8-13 8Z" fill="currentColor"/>'
};
export const icon = (key,n=20) => `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[key]}</svg>`;
const drawings = {
 bank:['#def5e9',`<path fill="#fafff8" d="M8 22h48v6H8zM9 49h46v5H9z"/><path fill="#62d5a5" d="m5 21 27-15 27 15v2H5ZM5 54h54v5H5Z"/><circle fill="#fff" cx="32" cy="16" r="3"/><path fill="#9bedd0" d="M12 28h7v21h-7zm16 0h8v21h-8zm17 0h7v21h-7Z"/>`],
 people:['#e8e2ff',`<path fill="#9970ff" d="M8 54q-6-1-2-11 5-12 18-12t18 14v9Z"/><circle fill="#c6a9ff" cx="23" cy="20" r="12"/><path fill="#ffb947" d="M32 52q-1-15 13-15t14 15v3H32Z"/><circle fill="#ffdf90" cx="45" cy="28" r="9"/>`],
 box:['#ffebd4',`<path fill="#ffb46e" d="m5 17 26-11 28 11v29L32 59 5 46Z"/><path fill="#ffd699" d="m5 17 26-11 28 11-27 13Z"/><path fill="#fc9857" d="M32 30 59 17v29L32 59Z"/><path fill="#fff5db" d="M17 12 44 24v12l7-4V21L25 9Z"/><path d="m11 37 10 5m-10 0 6 3"/>`],
 cart:['#dbeeff','<path fill="#73b9ff" d="m13 16 46 3-6 21H19Z"/><path d="M4 8h7l10 40h32M31 22v12m11-12v12"/><circle fill="white" cx="25" cy="54" r="5"/><circle fill="white" cx="48" cy="54" r="5"/>'],
 sim:['#ffe0e8','<path fill="#ff90b4" d="M13 57V7h26l13 13v37Z"/><rect fill="#ffda75" x="21" y="26" width="23" height="22" rx="4"/><path d="M21 37h23M32 26v22"/>'],
 book:['#fff0bf','<path fill="#ffcf54" d="M6 20 32 7 59 20 32 34Z"/><path fill="#ffe59e" d="M15 27v18q17 12 34 0V27L32 34Z"/><path d="M58 21v24l-3 5h6l-3-5"/>'],
 case:['#ffe6d8','<rect x="22" y="9" width="20" height="16" rx="5"/><rect x="5" y="18" width="54" height="36" rx="6" fill="#ff996b"/><path d="M5 30q26 12 54 0"/><rect fill="#fff" x="27" y="31" width="10" height="11" rx="2"/>'],
 card:['#e3ddff','<g transform="rotate(-12 32 32)"><rect x="5" y="14" width="54" height="37" rx="6" fill="#a585ff"/><path fill="#fff" d="M5 21h54v7H5Z"/><path d="M13 43h10m4 0h4"/><circle cx="47" cy="40" r="5" fill="#ffde88"/></g>'],
 calendar:['#dbf7ee','<rect x="8" y="12" width="48" height="44" rx="5" fill="#fff"/><path d="M8 25V12h48v13Z" fill="#66d4a2"/><path d="M19 6v12M45 6v12m-27 9M24 39l6 6 11-12"/>'],
 chat:['#dfecff','<path fill="#81b7ff" d="M5 21Q5 9 17 9h29q12 0 12 12v15q0 11-12 11H31L17 58V47Q5 47 5 36Z"/><path d="M18 23h26M18 33h16"/>'],
 lock:['#fff2c4','<rect x="17" y="6" width="30" height="36" rx="15" stroke-width="6"/><rect fill="#ffcb4b" x="10" y="25" width="44" height="32" rx="6"/><circle cx="32" cy="38" r="4" fill="#211935"/><path d="M32 42v6"/>'],
 ticket:['#ffdfec','<g transform="rotate(-20 32 32)"><path fill="#ff9ace" d="M5 13h54v13q-12 6 0 12v13H5V38q12-6 0-12Z"/><path stroke-dasharray="4 5" d="M42 13v38"/><path fill="#fff" d="m26 20 4 8 8 1-7 6 2 8-7-4-8 4 2-8-6-6 8-1Z"/></g>']
};
export function art(key) {
 const [bg,content]=drawings[key];
 return `<span class="art" style="background:${bg}"><svg width="66%" height="66%" viewBox="0 0 64 64" stroke="#221e34" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.8" fill="none" aria-hidden="true">${content}</svg></span>`;
}
