import { input } from "./utils.mjs"

const minus = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z']
const mayus = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z']
const letras = minus.concat(mayus)

function sortearLetra(){
    const indice = Math.floor(Math.random() * letras.length)
    const letra = letras[indice]
    return  { letra, indice } 
}

function puntaje(intentos){
    const intentosTotales = 15
    return Math.floor((100/intentosTotales)*intentos)
}

async function adivinanza(){
    const letraIndice= sortearLetra()
    let intentos = 15
    while(intentos > 0){
        console.clear()
        console.log("\tADIVINA LA LETRA")
        console.log("====================================") 
        const letraUsuario = await input("Adivine la letra: ")
        const indiceLetraUsuario = letras.indexOf(letraUsuario)

        if(letraUsuario.length > 1){
            console.log("Ingrese solo una letra")
            console.log("=====================================")
            await input("")
            continue
        }
        if(!letras.includes(letraUsuario)){
            console.log("Ingrese una letra válida")
            console.log("=====================================")
            await input("")
            continue
        }

        const distancia = Math.abs(letraIndice.indice - indiceLetraUsuario)

        if(letraUsuario !== letraIndice.letra){
            console.clear()
            console.log("\tADIVINA LA LETRA")
            console.log("====================================")
            console.log("Letra incorrecta")

            if(indiceLetraUsuario > 25 && letraIndice.indice < 25){
                console.log("La letra a adivinar es minúscula")
            }
            if(indiceLetraUsuario < 25 && letraIndice.indice > 25){
                console.log("La letra a adivinar es mayúscula")
            }

            if(distancia <= 5){
                console.log("Está muy cerca")
            }
            if(distancia > 5 && distancia <= 15){
                console.log("Está cerca")
            }
            if(distancia > 15){
                console.log("Está lejos")
            }

            intentos--
            console.log(`Le quedan ${intentos} intentos`)
            console.log("====================================")
            await input("")
            continue
        }
        if(letraUsuario === letraIndice.letra){
            console.log("¡Felicidades! Ha adivinado la letra")
            const puntos = puntaje(intentos)
            let categoria=""
            console.log(`Su puntaje es: ${puntos}`)
            if(puntos>=80) categoria = "Adivinador Maestro"
            if(puntos<80 && puntos>=60) categoria = "Adivinador Nato"
            if(puntos<60 && puntos>=40) categoria = "Adivinador Experto"
            if(puntos<40 && puntos>=1) categoria = "Adivinador Amateur"
            if(puntos===0) categoria = "Adivinador Novato"
            console.log(`Categoría: ${categoria}`)
            console.log("====================================")
            const final= await input("FIN DEL JUEGO")
            break
        }

    }
}

async function main(){
    try{
        adivinanza()
    }catch(error){
        console.error(error.message)
    }
}

main()
