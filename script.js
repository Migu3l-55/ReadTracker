function abrirFieldsetPaginasPorDia() {
    document.getElementById("escolher-funcao").style.display = "none";
    document.getElementById("fieldset-paginas-por-dia").style.display = "block";
    abrirFieldsetResultado();
}
function abrirFieldsetQuantosDias() {
    document.getElementById("escolher-funcao").style.display = "none";
    document.getElementById("fieldset-quantos-dias").style.display = "block";
    abrirFieldsetResultado();
}
function abrirFieldsetResultado() {
    document.getElementById("fieldset-resultado").style.display = "block";
}

function fecharCalculoPaginas() {
    document.getElementById("escolher-funcao").style.display = "block";
    document.getElementById("fieldset-paginas-por-dia").style.display = "none";
    fecharFieldsetResultado();
    limparFieldsetResultado();
}
function fecharCalculoQuantosDias() {
    document.getElementById("escolher-funcao").style.display = "block";
    document.getElementById("fieldset-quantos-dias").style.display = "none";
    fecharFieldsetResultado();
    limparFieldsetResultado();
}
function fecharFieldsetResultado() {
    document.getElementById("fieldset-resultado").style.display = "none";
}

function escreverNoFieldsetResultado(texto) {
    document.getElementById("field-resultado").innerHTML = texto;
}
function limparFieldsetResultado() {
    document.getElementById("field-resultado").innerHTML = null;
}

/* function calcularPaginasPorDia() {
    let quant_paginas = document.getElementById("input-n-paginas").value;
    let quant_dias = document.getElementById("input-n-dias").value;
    let resultado;

    let quantasLerAtePenultimoDia = Math.floor(quant_paginas/quant_dias);
    let quantasLerNoUltimoDia = (quant_paginas - (quant_dias-1)*Math.floor(quantasLerAtePenultimoDia));
    let lerMaisNoPrimeiroDia = (quantasLerNoUltimoDia > quantasLerAtePenultimoDia) && document.getElementById("paginas-por-dia-ler-mais-no-primeiro-dia").checked;
    console.log(lerMaisNoPrimeiroDia);

    resultado = `Durante ${quant_dias} dias.`
    if (quantasLerNoUltimoDia == quantasLerAtePenultimoDia) {
        resultado += ` Ler ${quantasLerNoUltimoDia} (páginas) por dia todos os dias.`
    } else {
        resultado += ` Ler ${(lerMaisNoPrimeiroDia) ? quantasLerNoUltimoDia + " (páginas) no primeiro dia e" : " Ler" + quantasLerAtePenultimoDia + " (páginas) até o penultimo dia e"} ler ${(lerMaisNoPrimeiroDia) ? quantasLerAtePenultimoDia + " (páginas) nos dias seguintes" : quantasLerNoUltimoDia + " (páginas) no ultimo dia"}.`
    }
    escreverNoFieldsetResultado(resultado);
} */
function calcularPaginasPorDia() {
    //os números na lateral de cada deficição é um exemplo de como funcionam os cálculos.
    let quant_paginas = document.getElementById("input-n-paginas").value; //500
    let quant_dias = document.getElementById("input-n-dias").value; //30
    
    let quantasLerAtePenultimoDia = Math.floor(quant_paginas/quant_dias); //16
    let quantasLerNoUltimoDia = (quant_paginas - (quant_dias-1)*Math.floor(quantasLerAtePenultimoDia)); //36
    /* let lerMaisNoPrimeiroDia = (quantasLerNoUltimoDia > quantasLerAtePenultimoDia) && document.getElementById("paginas-por-dia-ler-mais-no-primeiro-dia").checked; */
    /* console.log(lerMaisNoPrimeiroDia); */
    
    let resultado;
    resultado = `Durante ${quant_dias} dias.`
    
    if (quantasLerAtePenultimoDia == (quant_paginas/quant_dias)) { // verifica se os valores são inteiros e iguais.
        resultado += ` Ler ${quantasLerNoUltimoDia} (páginas) por dia todos os dias.`
    } else {
        //alert(quantasLerAtePenultimoDia +" "+ (quant_paginas/quant_dias))
        let suporte = quantasLerNoUltimoDia; //36
        quantasLerNoUltimoDia = quantasLerAtePenultimoDia; //16
        let quantidadeDeDiasIniciais = 0;
        quantidadeDeDiasIniciais = suporte - quantasLerAtePenultimoDia; //20
        let quantidadeDeDiasFinais = quant_dias - quantidadeDeDiasIniciais; //10
        let quantPagsDiasIniciais = quantasLerAtePenultimoDia + Math.floor(quant_dias/quantidadeDeDiasIniciais); //17
        let quantPagsDiasFinais = quantasLerAtePenultimoDia; //17
        
        //calculo: quantidadeDeDiasIniciais*(quantPagsDiasIniciais) + quantidadeDeDiasFinais*quantasLerAtePenultimoDia = 500
        //alert(quantidadeDeDiasIniciais*(quantPagsDiasIniciais) + quantidadeDeDiasFinais*quantasLerAtePenultimoDia)
        let quant_paginas_lidas = (quantidadeDeDiasIniciais*(quantPagsDiasIniciais) + quantidadeDeDiasFinais*quantasLerAtePenultimoDia);
        
        if (quant_paginas_lidas > quant_paginas) {
            quantasLerNoUltimoDia = (quant_paginas) - (quantidadeDeDiasIniciais*quantPagsDiasIniciais+(quantidadeDeDiasFinais-1)*quantPagsDiasFinais);
            if (quantasLerNoUltimoDia > 0 ) {
                resultado += ` Ler ${quantPagsDiasIniciais} (páginas) durante os primeiros ${quantidadeDeDiasIniciais} dias, ${quantPagsDiasFinais} (páginas) durante mais ${quantidadeDeDiasFinais-1} dias e ler ${quantasLerNoUltimoDia} (páginas) no ultimo dia.`;
            } else {
                //alert("hii");
                //input quantPags = 400, quantDias = 30.
                //output atual: 16*10, 13*19, -7. (a soma é ok, mas não tem como alguém ler -7 páginas)
                //let quantPagsCalculo = (quantPagsDiasIniciais*quantidadeDeDiasIniciais + quantPagsDiasFinais*(quantidadeDeDiasFinais-1) + quantasLerNoUltimoDia); //400
                

                let qPagsMenosPagsUltimoDia = (quantPagsDiasIniciais*quantidadeDeDiasIniciais + quantPagsDiasFinais*(quantidadeDeDiasFinais-1));
                //alert(qPagsMenosPagsUltimoDia)
                if (qPagsMenosPagsUltimoDia > quant_paginas) {
                    let cont = 0;
                    while (qPagsMenosPagsUltimoDia > quant_paginas) {
                        qPagsMenosPagsUltimoDia -= quantPagsDiasFinais;
                        cont = cont+1;
                    }

                    let quantidadeDiasMeios = quantidadeDeDiasFinais - (cont+1);
                    quantidadeDeDiasFinais = 1 + cont;
                    let quantasLerAteUltimosDias = quantPagsDiasFinais;
                    
                    quantPagsDiasFinais = ((quant_paginas - (quantPagsDiasIniciais*quantidadeDeDiasIniciais + quantidadeDiasMeios*(quantasLerAteUltimosDias)))/quantidadeDeDiasFinais);
                    
                    resultado += ` Ler ${quantPagsDiasIniciais} (páginas) durante os primeiros ${quantidadeDeDiasIniciais} dias, ${quantasLerAteUltimosDias} (páginas) durante mais ${quantidadeDiasMeios} dias e ler ${quantPagsDiasFinais} (páginas) nos ultimos ${quantidadeDeDiasFinais} dia.`;
                }
            }
        } else {
            resultado += ` Ler ${quantPagsDiasIniciais} (páginas) durante os primeiros ${quantidadeDeDiasIniciais} dias e depois ler ${quantPagsDiasFinais} (páginas) durante os ultimos ${quantidadeDeDiasFinais} dias.`;
        }
        //alert(quant_paginas_lidas + " " + quant_paginas)
    }
    escreverNoFieldsetResultado(resultado);
}