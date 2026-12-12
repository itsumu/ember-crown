// Hand-drawn vector emblems, scaled for both the HUD and the roster.
const paths={
 solo:'<circle cx="12" cy="7.3" r="4.1"/><path d="M4 21v-1.7c0-3.7 3.4-5.8 8-5.8s8 2.1 8 5.8V21Z"/>',
 sound:'<path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M15 8.5q4 3.5 0 7M18 5q7 7 0 14"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
 fullscreen:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
 exit:'<path d="M9 4v5H4m16 0h-5V4M9 20v-5H4m16 0h-5v5"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.6 2.5Q12 12.4 12 14m0 2.6v.2"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M4 15V5q0-2 2-2h9"/>',
 users:'<circle cx="9" cy="8" r="3.4"/><path d="M2 19v-1q0-4 7-4t7 4v1H2Zm13-14q5 2 0 6m3 3q4 1 4 5h-3"/>',
 invite:'<circle cx="9" cy="7.7" r="3.6"/><path d="M2 19v-1q0-4.5 7-4.5t7 4.5v1Zm17-6V7m-3 3h6"/>',
 edit:'<path d="m4 16 12-12 4 4L8 20H4Zm10-10 4 4"/>',
 mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M5 10h14M12 2v8"/><path fill="currentColor" d="M6 10q0-7 6-7v7Z"/>',
 restart:'<path d="M4 4v6h6M4 10a8 8 0 1 1 1 7"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 swords:'<path fill="currentColor" stroke="none" d="m2 2 4.8 1.3L18 14.9l2-2 1.6 1.6-2.2 2.3 3 3-2.6 2.5-3-3-2.3 2.3-1.6-1.6 2-2L3.2 6.6Zm20 0-1.2 4.6-6.2 6.1-3-3 5.6-6.4ZM9 12.2l2.9 3-2.9 2.9 2 2-1.6 1.5-2.2-2.2-3 3-2.6-2.6 3.1-3-2.3-2.3L4 13l2 2Z"/>',
 feather:'<path d="M4 21 16 8M8 17Q5 3 21 3l-3 8-5 1 2 2-4 3Z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'
}
export const icon=name=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" aria-hidden="true">${paths[name]}</svg>`
const roles={
 tank:'<path d="M16 2 29 7V15Q27 25 16 30 5 25 3 15V7ZM16 5 6 9v6q1 7 10 12 9-5 10-12V9Z" fill-rule="evenodd"/><path d="M16 8 9 11l1 6 6 7Zm2 2v12l5-7v-4Z"/>',
 healer:'<path d="M16 1 19 8 16 13 13 8ZM2 6Q9 7 13 13l-1 3Q6 15 2 6Zm28 0Q23 7 19 13l1 3Q26 15 30 6ZM13 15h6v3h5v5h-5v6h-6v-6H8v-5h5Z"/>',
 blade:'<path d="m30 2-3 9L13 22l-3-3 12-14Zm-8 20-3 2-5-5 3-3ZM2 2l8 3 5 6-4 4-6-5Zm1 26 5-6-4-4 2-2 10 10-2 2-4-4-5 6Zm26 0-5-6 4-4-2-2-10 10 2 2 4-4 5 6Z"/>',
 mage:'<path d="M16 0 20 11 31 16 20 20 16 32 12 20 1 16 12 11Zm0 9-2 5-5 2 5 2 2 5 2-5 5-2-5-2Z" fill-rule="evenodd"/><path d="m5 4 7 4-4 4Zm22 0-7 4 4 4ZM5 28l7-4-4-4Zm22 0-7-4 4-4Z"/>'
}
export const crest=role=>`<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">${roles[role]}</svg>`

const designs={
 cut:['#0b205c','#168cff','#a4faff',`
  <path d="M9 53Q13 16 61 5 28 19 20 50L7 62l7-20Z" fill="currentColor"/>
  <path d="M8 55Q22 22 56 8 31 23 20 42L12 58Z" fill="white"/>
  <path d="M6 39Q17 13 47 7L22 16 9 52ZM24 50Q34 27 60 18L40 33Z" fill="currentColor"/>
  <path d="m49 15 1 8 9-2-8 5-4 13v-12l-9 3 9-7Z" fill="white"/>`],
 bash:['#4a140a','#ed5620','#ffd761',`
  <path d="m5 60 13-20-12 5 17-19 17 13-14 19 2-12-13 14 4-13Z" fill="currentColor"/>
  <path d="M21 16 46 7l11 12-8 23-25 6Z" fill="#95270f" stroke="white" stroke-width="3"/>
  <path d="m27 20 18-8-9 13 12-5-18 20 4-13-7 2Z" fill="#fffdd1"/>
  <path d="m12 20 3 15-10-5Zm31 27 16-6-11 13Z" fill="#fff2a8"/>`],
 shield:['#072052','#258ae8','#86faff',`
  <path d="M32 4 56 14 54 31Q50 46 32 59 14 46 10 31L8 14Z" fill="#0e3d8e" stroke="currentColor" stroke-width="3"/>
  <path d="M32 10 49 17 48 31Q45 41 32 51 19 41 16 31L15 17Z" fill="#288de5" stroke="white" stroke-width="2"/>
  <path d="m32 10 1 40q-20-14-17-33z" fill="currentColor"/>
  <path d="M32 11 36 24 48 27 36 31 32 48 28 31 15 27 28 24Z" fill="white"/>`],
 sun:['#67210e','#ff9a14','#ffe980',`
  <circle cx="32" cy="32" r="19" fill="none" stroke="#fff5af" stroke-width="2"/>
  <path d="M32 2 37 23 56 8 41 28 63 32 41 36 56 55 36 41 32 63 28 41 8 55 23 36 1 32 23 28 8 8 27 23Z" fill="currentColor"/>
  <path d="M32 8 36 26 50 32 36 36 32 55 28 36 14 32 28 26Z" fill="white"/>
  <path d="m32 23 5 9-5 9-5-9Z" fill="#ffaf38"/>`],
 dash:['#15224d','#5172cb','#a8eeff',`
  <path d="M2 52Q17 32 29 32L22 27 60 10Q47 35 37 38l8-14Q23 33 2 52" fill="#fff"/>
  <path d="M5 58Q31 33 41 33L37 40ZM4 34 28 16 22 25Zm19 27 33-27-12 17ZM3 43l20-13-6 8Z" fill="currentColor"/>
  <path d="m47 35 2 6 8 2-8 1-3 11-1-10-7-2 8-2Z" fill="white"/>`],
 heal:['#064331','#0bb379','#b6ff9b',`
  <path d="M25 10h14v15h14v14H39v15H25V39H10V25h15Z" fill="white" stroke="currentColor" stroke-width="3"/>
  <path d="m12 4 3 7 7 2-7 3-3 6-2-6-7-3 7-2Zm39 37 3 7 7 2-7 3-3 6-2-6-7-3 7-2Z" fill="currentColor"/>`],
 leaf:['#064536','#13ae8d','#a8ff7c',`
  <path d="M31 54Q1 51 3 26 20 27 31 54ZM33 54Q63 51 61 26 43 27 33 54Z" fill="currentColor"/>
  <path d="M32 4Q10 23 32 48 53 23 32 4" fill="white"/><path d="M32 19v23l5-15Z" fill="#1ba868"/>`],
 star:['#341865','#9637e4','#f2a7ff',`
  <path d="M31 2 38 23 60 31 38 38 31 61 23 38 3 31 23 23Z" fill="currentColor"/>
  <path d="m32 10 3 18 19 3-19 3-3 19-4-19-18-3 18-3Z" fill="white"/>
  <ellipse cx="32" cy="32" rx="30" ry="11" transform="rotate(-38 32 32)" fill="none" stroke="white" stroke-width="2"/>`]
}
const sets={tank:['cut','bash','shield','sun'],healer:['star','heal','leaf','sun'],blade:['cut','bash','leaf','sun'],mage:['cut','star','shield','sun']}
export function skillIcon(role,i){
  const key=i===4?'dash':sets[role][i]
  let [dark,mid,hot,art]=designs[key]
  if(role==='blade'&&i===0)[dark,mid,hot]=['#430829','#ff3131','#ffbf72']
  if(role==='mage'&&i!==4)[dark,mid,hot]=['#220f52','#812be9','#ffbaff']
  if(role==='healer'&&i===0)[dark,mid,hot]=['#004942','#04b3a2','#a1ffcf']
  const g='skill-'+i
  return `<svg viewBox="0 0 64 64" style="color:${hot}" aria-hidden="true"><defs>
  <radialGradient id="${g}"><stop stop-color="${hot}"/><stop offset=".42" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></radialGradient></defs>
  <rect width="64" height="64" fill="url(#${g})"/>
  <path d="M0 22 28 29 4 0 32 24 52 0 36 29 64 24 40 35 63 55 39 41 51 64 29 42 0 61 20 37 0 39Z" fill="${hot}" opacity=".45"/>
  <circle cx="32" cy="32" r="27" fill="none" stroke="${hot}" opacity=".36"/>
  ${art}
  <path d="m8 13 1 3 4 1-4 1-1 4-1-4-4-1 4-1Zm47 28 1 3 4 1-4 2-1 4-1-4-4-2 4-1Z" fill="white"/>
  </svg>`
}
