function consulta(){
    let escolha = parseInt(document.getElementById("escolher").value);
    let resultado1 = document.getElementById("resultado");
    switch (escolha) {
        case 1:
            resultado1.innerHTML = "O número é 190";
            break;
        case 2:
            resultado1.innerHTML = "O número é 193";
            break;
        case 3:
            resultado1.innerHTML = "O número é 192";
            break;
        case 4:
            resultado1.innerHTML = "O número é 199";
            break;
        case 5:
            resultado1.innerHTML = "O número é 197";
            break;
        case 6:
            resultado1.innerHTML = "O número é (21) 2332-2924";
            break;
        case 7:
            resultado1.innerHTML = "O número é (21) 2253-1177";
            break;
        case 8:
            resultado1.innerHTML = "O número é 180";
            break;
        case 9:
            resultado1.innerHTML = "O número é 100";
            break;
        case 10:
            resultado1.innerHTML = "O número é 151";
            break;
        case 11:
            resultado1.innerHTML = "O número é (21) 2332-8611";
            break;
        case 12:
            resultado1.innerHTML = "O número é (21) 3460-4040";
            break;
        case 13:
            resultado1.innerHTML = "O número é (21) 2334-7910";
            break;
        default:
            resultado1.innerHTML = "Opção inválida";
    }
}