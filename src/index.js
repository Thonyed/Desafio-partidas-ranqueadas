let calculo = nivel(123, 19)
let rank = ranking(101)

function nivel(vitorias, derrotas) {
    let saldoVitorias = vitorias - derrotas
    return saldoVitorias

}

function ranking(vitorias) {

    let rank
    if (vitorias < 10) {
        rank = "Ferro";
    } else if (vitorias <= 20) {
        rank = "Bronze";
    } else if (vitorias <= 50) {
        rank = "Prata";
    } else if (vitorias <= 80) {
        rank = "Ouro";
    } else if (vitorias <= 90) {
        rank = "Diamante";
    } else if (vitorias <= 100) {
        rank = "Lendário";
    } else {
        rank = "Imortal";
    }
    return rank
}

console.log("O Herói tem de saldo de " + calculo,  "está no nível de " + rank)

