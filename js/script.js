const botoes = document.querySelectorAll('button')
let cont = 0;
let p= document.getElementById('perguntas')
let reiniciarBtn = document.getElementById('reiniciar')
function mostrarPerguntas(){
    const pergunta = {
        0 : "[TEMA 2 - FUNÇÕES ] Pergunta 1: O que acontece imediatamente quando a palavra-chave return é encontrada dentro de uma função?\nA - A função entra em modo recursivo\nB - O código da função continua a ser executado normalmente\nC - A função é interrompida e retorna um valor (ou undefined se não houver)\nD - A função é automaticamente chamada novamente",
        1 : "[TEMA 4 - DOM ] Pergunta 2: Qual propriedade/método do DOM é utilizado para inserir ou alterar o conteúdo de um elemento, incluindo tags HTML?\nA - textContent\nB - element.style\nC - innerHTML\nD - querySelector()",
        2 : "[TEMA 5 - EVENTOS] Pergunta 3: Qual evento do mouse ocorre quando o usuário move o ponteiro do mouse para fora de um elemento?\nA - load\nB - mouseover\nC - mouseout\nD - scroll"
    }
    respostas_certas = ['C','C','C']
    if(cont < respostas_certas.length){
        p.textContent = pergunta[cont]
        botoes.forEach((botao =>{
            botao.onclick = function(){
                let resposta = botao.value
                console.log('Resposta clicada: ', resposta)
                if(resposta == respostas_certas[cont]){
                    cont++
                    mostrarPerguntas()
                }
                else{
                    p.textContent = 'Resposta incorreta. Tente novamente !!!';
                    setTimeout(function(){
                       p.textContent= pergunta[cont]
                    },1500)
                }
            }
        }))
    }
    else{
        p.textContent = "Quiz Finalizado! Parabéns!!"
        botoes.forEach((botao)=>{
            botao.style.display = "none"
        })
        reiniciar()
    }
}

function reiniciar(){
    reiniciarBtn.style.display='block'
    reiniciarBtn.addEventListener('click',function(){
        window.location.reload()
    })
}
mostrarPerguntas()