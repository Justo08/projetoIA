const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Oque você acha sobre o chelsea ter ganhada a primeira copa do mundo de clbes?",
        alternativas: [
            {
                texto: "Não gostei, eles nao mereciam.",
                afirmacao: "Muito obrigado por ter respondido este quetionario, tenha um ótimos dia de estudos"
            },
            {
                texto: "Gostei, eles mereceram.",
                afirmacao: "Muito obrigado por ter respondido este quetionario, tenha um ótimos dia de estudos"
            }
        ]
    },
    {
        enunciado: "Você acha que a inteligência artificial deve ter um papel mais ativo na sociedade?",
        alternativas: [
            {
                texto: "Sim, a IA pode trazer soluções inovadoras e melhorar a qualidade de vida.",
                afirmacao: ""
            },
            {
                texto: "Não, a IA pode substituir empregos e aumentar a desigualdade social.",
                afirmacao: ""
            }
        ]
    },
    {
        enunciado: "Você acredita que o uso de redes sociais deve ser restrito para menores de idade?",
        alternativas: [
            {
                texto: "Sim, para proteger as crianças e adolescentes de influências negativas e problemas psicológicos.",
                afirmacao: ""
            },
            {
                texto: "Não, redes sociais são uma forma de expressão e aprendizado, mesmo para os mais jovens.",
                afirmacao: ""
            }
        ]
    },
    {
        enunciado: "Você é a favor ou contra a legalização da maconha?",
        alternativas: [
            {
                texto: "Sou a favor, pode gerar receita para o governo e reduzir a criminalidade associada ao tráfico.",
                afirmacao: ""
            },
            {
                texto: "Sou contra, pode aumentar o uso indiscriminado e trazer consequências negativas à saúde pública.",
                afirmacao: ""
            }
        ]
    },
    {
        enunciado: "Você acha que o trabalho remoto deve se tornar uma prática permanente em todas as empresas? ",
        alternativas: [
            {
                texto: "Sim, oferece flexibilidade e melhora a qualidade de vida dos trabalhadores.",
                afirmacao: ""
            },
            {
                texto: "Não, pode diminuir a colaboração e o engajamento entre as equipes",
                afirmacao: ""
            }
        ]
    },
];



let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
