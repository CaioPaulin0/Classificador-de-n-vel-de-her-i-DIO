class Heroi{

    constructor(nome,xp){
        this.nome = nome;
        this.xp = xp;
    }

    getXp(){
       return this.xp;
    }

    getNome(){
        return this.nome
    }
}

module.exports = Heroi;