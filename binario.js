let numeroNatural = 43
let numeroBinario = []
let divisao = 0

while (numeroNatural >= 1) {
    numeroBinario.unshift(numeroNatural % 2)
    numeroNatural = Math.trunc(numeroNatural / 2)
}

console.log(numeroBinario)