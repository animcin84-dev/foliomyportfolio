import * as THREE from 'three/webgpu'

const text = `
DANIYAL'S PORTFOLIO

╔═ Intro ═══════════════╗
║ Thanks for exploring the developer console.
║ This portfolio highlights my AI, software and creative web projects.
╚═══════════════════════╝

╔═ Links ═══════════════╗
║ Mail           ⇒ animcin84@gmail.com
║ GitHub         ⇒ https://github.com/animcin84-dev
║ Helix          ⇒ https://github.com/animcin84-dev/Helix
║ QADAM AI       ⇒ https://github.com/animcin84-dev/qadam-ai-techvision-2026
║ vtor.ai        ⇒ https://github.com/animcin84-dev/vtor.ai
║ Gargantua      ⇒ https://github.com/animcin84-dev/gargantua-black-hole
╚═══════════════════════╝

╔═ Debug ═══════════════╗
║ Add #debug to the URL and reload to access debug mode.
║ Press [V] to toggle the free camera.
╚═══════════════════════╝

╔═ Three.js ════════════╗
║ Three.js renders this 3D world (release: ${THREE.REVISION})
║ https://threejs.org/
╚═══════════════════════╝

╔═ Original experience ╗
║ 3D world and interaction system: Bruno Simon's folio-2025.
║ MIT License: https://github.com/brunosimon/folio-2025
╚═══════════════════════╝
`
let finalText = ''
let finalStyles = []
const stylesSet = {
    letter: 'color: #ffffff; font: 400 1em monospace;',
    pipe: 'color: #D66FFF; font: 400 1em monospace;',
}
let currentStyle = null
for(let i = 0; i < text.length; i++)
{
    const char = text[i]
    const style = char.match(/[╔║═╗╚╝╔╝]/) ? 'pipe' : 'letter'
    if(style !== currentStyle)
    {
        currentStyle = style
        finalText += '%c'
        finalStyles.push(stylesSet[currentStyle])
    }
    finalText += char
}

export default [finalText, ...finalStyles]
