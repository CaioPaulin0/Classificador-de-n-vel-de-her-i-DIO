class Nivel{
    constructor(xp){
        this.xp = xp;
    }

     msg(nome,nivel){
        console.log("O Herói de nome " + nome + " está no nível de " + nivel);
    }

    nivelDoHeroi(nome){
    if(this.xp <= 1000){
        this.msg(nome, "Ferro")
    }
    if(this.xp >= 1001 && this.xp <= 2000){
        this.msg(nome, "Bronze")
    }
    if(this.xp >= 2001 && this.xp <= 5000){
        this.msg(nome, "Prata")
    }
    if(this.xp >= 5001 && this.xp <= 7000){
        this.msg(nome, "Ouro")
    }
    if(this.xp >= 7001 && this.xp <= 8000){
        this.msg(nome, "Platina")
    }
    if(this.xp >= 8001 && this.xp <= 9000){
        this.msg(nome, "Ascendente")
    }
    if(this.xp >= 9001 && this.xp <= 10000){
        this.msg(nome, "Imortal")
    }
    if(this.xp >= 10001){
        this.msg(nome, "Radiante")
    }
    }
}

module.exports = Nivel;