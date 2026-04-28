let palavra = ""
let tentativa = 1
let letrasPalavra = []

//Aparece o tutorial
document.getElementById("tutorial").style.display = "flex";

//Inicilaiza (reinicializa) o jogo
function reiniciar(){
    //Desabilita os inputs de vitória e derrota
    document.getElementById("vitoria").style.display = "none";
    document.getElementById("derrota").style.display = "none";
    document.getElementById("tutorial").style.display = "none";

    palavra = escolherPalavra(); //Sorteia a palavra

    //retira a acentuação
    palavraSemAcento = palavra.normalize("NFD").replace(/[\u0300-\u036f]/g, "")

    letrasPalavra = palavraSemAcento.split("") //Divide a palavra escolhida
    tentativa = 1 //Reseta as tentativas
    document.getElementById("tentativas").innerHTML = '1';

    //Limpando tabuleiro antigo (se tiver)
    document.getElementById("jogo").innerHTML = ""

    //Carregando tabuleiro novo
    for(let i = 1; i <= 6; i++){
        const divisao = document.createElement("div");
        divisao.id = "divisao-"+i
        divisao.classList.add("divisao")

        for(let x = 1; x <= 5; x++){
            
            if(i == 1){
                divisao.innerHTML += `<input class="letra" type="text" maxlength="1" id="${i}-${x}">`
            }else{
                divisao.innerHTML += `<input class="letra desabilitada" type="text" maxlength="1" id="${i}-${x}" disabled>`
            }
            
        }

        document.getElementById("jogo").append(divisao)
    }

    //Foco na primeira tentativa
    configurarInputs()

    //Começa o cronometro
    iniciarTempo()
}

//Configurações do jogo - inputs
function configurarInputs(){
    document.getElementById(tentativa+"-"+1).focus()

    document.querySelectorAll("input").forEach(input => {

        input.addEventListener("input", () => {

            // Só permite letras
            input.value = input.value.replace(/[^a-zA-Z]/g, "")

            // Garante 1 caractere
            input.value = input.value.slice(0, 1)

            // Vai pro próximo automaticamente
            if(input.value.length === 1){
                let proximo = input.nextElementSibling
                if(proximo && !proximo.disabled){
                    proximo.focus()
                }
            }
        })

        input.addEventListener("keydown", (e) => {

            // Se apertar backspace vazio, volta pro anterior
            if(e.key === "Backspace" && input.value === ""){
                let anterior = input.previousElementSibling
                if(anterior){
                    anterior.focus()
                }
            }

            // Enter valida a tentativa
            if(e.key === "Enter"){
                validar()
            }
        })

    })
}

//Validação se as letras estão corretas e se acretou ou esgotou as tentativas
function validar(){
    letras = ["", "", "", "",""]
    letras[0] = document.getElementById(tentativa+"-1")
    letras[1] = document.getElementById(tentativa+"-2")
    letras[2] = document.getElementById(tentativa+"-3")
    letras[3] = document.getElementById(tentativa+"-4")
    letras[4] = document.getElementById(tentativa+"-5")

    cheio = true

    //Verifica se todos os campos foram preenchidos
    for(let i = 0; i < 5; i++){
        if(letras[i].value == ""){
            cheio = false
        }
    }

    //Executa somente se tiver todas as letras preenchidas
    if(cheio){

        for(let i = 0; i < 5; i++){

            if(letrasPalavra[i] == letras[i].value.toLowerCase()){
                letras[i].classList.add("correta")

            }else if(letrasPalavra.includes(letras[i].value.toLowerCase())){
                letras[i].classList.add("presente")

            }else{
                letras[i].classList.add("errada")
            }
        }

        //Desabilitando os inputs da rodada
        for(let i = 1; i <= 5; i++){
            document.getElementById(tentativa+"-"+i).disabled = true
        }

        errou = false

        for(let i = 0; i < 5; i++){
            if(letras[i].value.toLowerCase() !== letrasPalavra[i]){
                errou = true
                break
            }
        }

        //Caso o usuário erre
        if(errou){
            //Aumenta e atualiza a tentativa
            tentativa += 1
            document.getElementById("tentativas").innerHTML = tentativa
            
            
            // Evita erro ao passar da última linha
            if(tentativa > 6){
                //Colocando os dados da partida no menu de derrota
                document.getElementById("palavraMensagem").innerHTML = palavra;
                document.getElementById('tentativas-Derrota').innerHTML = tentativa

                pausarTempo()//Pausando o tempo e atualizando no menu de derrota

                document.getElementById("derrota").style.display = "flex"; //Exibe o menu de derrota

                return
            }

            //Habilitando os da próxima rodada
            for(let i = 1; i <= 5; i++){
                document.getElementById(tentativa+"-"+i).disabled = false
                document.getElementById(tentativa+"-"+i).classList.remove('desabilitada')
            }

            document.getElementById(tentativa+"-"+1).focus()

        //Caso acerte
        }else{
            document.getElementById('tentativas-Vitoria').innerHTML = tentativa
            pausarTempo()

            document.getElementById("vitoria").style.display = "flex";
        }

    }else{ //Caso não preencha todos os campos
        document.getElementById("alerta").classList.add("animacao")
        setTimeout(() => {
            alerta.classList.remove("animacao")
        }, 5000)
    }
    
}




//----------------------------------------------------
//CRONOMETRO

//Armazena os segundos e os minutos passados
let segundos = 0;
let minutos = 0;

//Armazena os segundos e os minutos passados em string (para correção da casa decimal)
let strSegundos = "";
let strMinutos = ""

let intervalo = null

//Atualiza o tempo
function atualizarTempo(){
    segundos++

    if(segundos == 60){//faz a contagem dos minutos
        minutos++
        segundos = 0;
    }

    //Corrige a casa decimal se o numero for menor que 10
    if(segundos < 10){
        strSegundos = "0"+segundos
    }else{
        strSegundos = segundos
    }

    if(minutos < 10){
        strMinutos = "0"+minutos
    }else{
        strMinutos = minutos
    }

    //Atualiza no HTML
    document.getElementById("cronometro").innerHTML = `${strMinutos}:${strSegundos}`

}

//Começa o cronometro
function iniciarTempo(){
    //Reiniciando valores
    segundos = 0
    minutos = 0

    //Corrigindo o tempo ao iniciar
    document.getElementById("cronometro").innerHTML = "00:00"

    if(intervalo) return // evita duplicar

    intervalo = setInterval(atualizarTempo, 1000) //Executa a função atualizarTempo() a cada 1seg
}

//Pausando o cronometro
function pausarTempo(){
    //Pausando nos menus
    clearInterval(intervalo)
    intervalo = null

    //Atualizando nos menus
    document.getElementById('tempo-Vitoria').innerHTML = `${strMinutos}:${strSegundos}`
    document.getElementById('tempo-Derrota').innerHTML = `${strMinutos}:${strSegundos}`
}