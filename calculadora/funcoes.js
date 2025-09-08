export function somar (...numeros){
    return numeros.reduce((total, numero) => total + numero, 0);
}

export function subtrair (...numeros){
    return numeros.reduce((total, numero) => total - numero, 0);
}

export function multiplicar (...numeros){
    return numeros.reduce((total, numero) => total * numero, 1);
}

export function dividir (...numeros){
    return numeros.reduce((total, numero) => total / numero, 1);
}
