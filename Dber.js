    class TextoAnalizador {
    // 1. Contar palabras
    contarPalabras(texto) {
        let contador = 0;
        let enPalabra = false;

        for (let i = 0; i < texto.length; i++) {
            let char = texto[i];

            if (char !== ' ' && char !== '\n' && char !== '\t' && char !== '\r') {
                if (!enPalabra) {
                    contador++;
                    enPalabra = true;
                }
            } else {
                enPalabra = false;
            }
        }

        console.log("Palabras:", contador);
        return contador;
    }

    // 2. Contar signos de puntuación
    contarSignosPuntuacion(texto) {
        let contador = 0;
        let signos = '.,;:!?¿¡"';

        for (let i = 0; i < texto.length; i++) {
            for (let j = 0; j < signos.length; j++) {
                if (texto[i] === signos[j]) {
                    contador++;
                    break;
                }
            }
        }

        console.log("Signos de puntuación:", contador);
        return contador;
    }

    // 3. Contar vocales
    contarVocales(texto) {
        let contador = 0;
        let vocales = 'aeiouAEIOUáéíóúÁÉÍÓÚ';

        for (let i = 0; i < texto.length; i++) {
            for (let j = 0; j < vocales.length; j++) {
                if (texto[i] === vocales[j]) {
                    contador++;
                    break;
                }
            }
        }

        console.log("Vocales:", contador);
        return contador;
    }

    // 4. Contar consonantes
    contarConsonantes(texto) {
        let contador = 0;
        let vocales = 'aeiouAEIOUáéíóúÁÉÍÓÚ';

        for (let i = 0; i < texto.length; i++) {
            let char = texto[i];
            let esLetra = (char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z');

            if (esLetra) {
                let esVocal = false;
                for (let j = 0; j < vocales.length; j++) {
                    if (char === vocales[j]) {
                        esVocal = true;
                        break;
                    }
                }

                if (!esVocal) {
                    contador++;
                }
            }
        }

        console.log("Consonantes:", contador);
        return contador;
    }

    // 5. Contar dígitos
    contarDigitos(texto) {
        let contador = 0;

        for (let i = 0; i < texto.length; i++) {
            let char = texto[i];
            if (char >= '0' && char <= '9') {
                contador++;
            }
        }

        console.log("Dígitos:", contador);
        return contador;
    }

    // 6. Palabras con mayúscula inicial
    contarPalabrasMayuscula(texto) {
        let contador = 0;
        let inicioPalabra = true;

        for (let i = 0; i < texto.length; i++) {
            let char = texto[i];

            if (char === ' ' || char === '\n' || char === '\t' || char === '\r') {
                inicioPalabra = true;
            } else {
                if (inicioPalabra) {
                    if (char >= 'A' && char <= 'Z') {
                        contador++;
                    }
                    inicioPalabra = false;
                }
            }
        }

        console.log("Palabras con mayúscula inicial:", contador);
        return contador;
    }

    // 7. Palabras con minúscula inicial
    contarPalabrasMinuscula(texto) {
        let contador = 0;
        let inicioPalabra = true;

        for (let i = 0; i < texto.length; i++) {
            let char = texto[i];

            if (char === ' ' || char === '\n' || char === '\t' || char === '\r') {
                inicioPalabra = true;
            } else {
                if (inicioPalabra) {
                    if (char >= 'a' && char <= 'z') {
                        contador++;
                    }
                    inicioPalabra = false;
                }
            }
        }

        console.log("Palabras con minúscula inicial:", contador);
        return contador;
    }

    // 8. Contar párrafos
    contarParrafos(texto) {
        if (texto.length === 0) return 0;

        let contador = 1;

        for (let i = 0; i < texto.length; i++) {
            if (texto[i] === '\n') {
                contador++;
            }
        }

        console.log("Párrafos:", contador);
        return contador;
    }

    // 9. Invertir texto
    invertirTexto(texto) {
        let invertido = '';

        for (let i = texto.length - 1; i >= 0; i--) {
            invertido += texto[i];
        }

        console.log("Texto invertido:", invertido);
        return invertido;
    }

    // 10. Contar caracteres
    contarTodosCaracteres(texto) {
        console.log("Total de caracteres:", texto.length);
        return texto.length;
    }

    // 11. Buscar palabra
    buscarPalabraEnTexto(texto, palabra) {
        if (palabra.length === 0) return false;

        let palabraActual = '';
        let separadores = ' \n\t\r.,;:!?';

        for (let i = 0; i < texto.length; i++) {
            let char = texto[i];
            let esSeparador = false;

            for (let j = 0; j < separadores.length; j++) {
                if (char === separadores[j]) {
                    esSeparador = true;
                    break;
                }
            }

            if (!esSeparador) {
                palabraActual += char;
            } else {
                if (palabraActual === palabra) {
                    console.log(`La palabra "${palabra}" fue encontrada.`);
                    return true;
                }
                palabraActual = '';
            }
        }

        if (palabraActual === palabra) {
            console.log(`La palabra "${palabra}" fue encontrada.`);
            return true;
        }

        console.log(`La palabra "${palabra}" NO fue encontrada.`);
        return false;
    }

    // 12. Contar carácter específico
    contarCaracter(texto, caracter) {
        let contador = 0;

        for (let i = 0; i < texto.length; i++) {
            if (texto[i] === caracter) {
                contador++;
            }
        }

        console.log(`El carácter "${caracter}" aparece:`, contador);
        return contador;
    }

    // 13. Caracteres pares
    contarCaracteresPares(texto) {
        let contador = 0;

        for (let i = 0; i < texto.length; i += 2) {
            contador++;
        }

        console.log("Caracteres en posiciones pares:", contador);
        return contador;
    }

    // 14. Caracteres impares
    contarCaracteresImpares(texto) {
        let contador = 0;

        for (let i = 1; i < texto.length; i += 2) {
            contador++;
        }

        console.log("Caracteres en posiciones impares:", contador);
        return contador;
    }

    // 15a. Agregar texto al inicio
    agregarTextoInicio(texto, fragmento) {
        let res = fragmento + ' ' + texto;
        console.log("Texto con fragmento al inicio:", res);
        return res;
    }

    // 15b. Agregar texto al final
    agregarTextoFinal(texto, fragmento) {
        let res = texto + ' ' + fragmento;
        console.log("Texto con fragmento al final:", res);
        return res;
    }
}

let analizador = new TextoAnalizador();
analizador.contarPalabras(texto);
analizador.contarVocales(texto);
analizador.contarConsonantes(texto);
analizador.contarDigitos(texto);
analizador.invertirTexto(texto);
analizador.buscarPalabraEnTexto(texto, "prueba");
analizador.contarSignosPuntuacion(texto);
analizador.contarPalabrasMayuscula(texto);
analizador.contarCaracter(texto, "o");