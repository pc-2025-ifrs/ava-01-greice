function calcularMDC(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    
    return a;
}

function calcularMMC(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    
    return (a * b) / calcularMDC(a, b);
}

function exibirResultados(a, b) {
    console.log(`Para os números ${a} e ${b}:`);
    console.log(`MDC = ${calcularMDC(a, b)}`);
    console.log(`MMC = ${calcularMMC(a, b)}`);
}

exibirResultados(15, 20);
exibirResultados(100, 75);