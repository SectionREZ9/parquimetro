//================== CLASSE ESTACIONAMENTO ==================//
class Estacionamento {
    #tabelaPrecos;
    #valorMinimo;

    constructor() {
        this.#tabelaPrecos = [
            {valor: 1.00, tempo: 30},
            {valor: 1.75, tempo: 60},
            {valor: 3.00, tempo: 120}
        ];
        this.#valorMinimo = 1.00;
    }
    
    calcularTempo(valorPago) {
        if (!this.#validarValor(valorPago)) {
            throw new Error("Valor insuficiente! Minimo: R$1,00");
        }
    

        let tempoCalculado = 0;
        let valorUtilizado = 0;


    for (let i = 0; i < this.#tabelaPrecos.length; i++) {
        const item = this.#tabelaPrecos[i];
        if (valorPago >=item.valor) {
            tempoCalculado = item.tempo;
            valorUtilizado = item.valor;
        } else {
            break;
        }
    }

    const troco = this.#calcularTroco(valorPago, valorUtilizado);

    return {
        tempo: tempoCalculado,
        troco: troco,
        valorUtilizado: valorUtilizado,
        horaVencimento: this.#calcularHoraVencimento(tempoCalculado)
        };
    }

    #validarValor(valor) {
        return valor >= this.#valorMinimo;
    }

    #calcularTroco(valorPago, valorUtilizado) {
        return parseFloat((valorPago - valorUtilizado).toFixed(2));
    }
    #calcularHoraVencimento(minutos) {
        const agora = new Date();
        const vencimento = new Date (agora.getTime() + (minutos * 60000));

        return vencimento.toLocaleTimeString('pt-BR');
    }
}


//================== CLASSE INTERFACE ==================//
class InterfaceEstacionamento {
    constructor() {
        this.estacionamento = new Estacionamento();
        this.inicializarEventos();
    }
    inicializarEventos() {
        const calcularBtn = document.getElementById ('calcularBtn');
        calcularBtn.addEventListener ('click', () => this.calcular());
    }
    calcular () {
        try {
            const valorInput = document.getElementById('valorInput');
            const valor = parseFloat(valorInput.value);
            
            if (isNaN(valor) || valor <= 0) {
                this.mostrarErro ("Por favor, insira um valor valido!");
                return;
            }

            const resultado = this.estacionamento.calcularTempo(valor);
            this.mostrarResultado(resultado);
            this.esconderErro();
        } catch (error) {
            this.mostrarErro(error.message);
            this.esconderResultado();
        }
    }
    mostrarResultado(dados) {
        const resultadoDiv = document.getElementById ('resultado');
        const tempoResult = document.getElementById ('tempoResult');
        const trocoResult = document.getElementById ('trocoResult');
        const validadeResult = document.getElementById ('validadeResult');

        tempoResult.textContent = `⏱️ Tempo ${dados.tempo} minutos`;
        trocoResult.textContent = `💰 Troco: R$ ${dados.troco.toFixed(2)}`;
        validadeResult.textContent = `⏰ Valido ate: ${dados.horaVencimento}`;

        resultadoDiv.style.display = 'block';
    }

    mostrarErro(mensagem) {
        const erroDiv = document.getElementById('erro');
        const mensagemErro = document.getElementById('mensagemErro');

        mensagemErro.textContent = mensagem;
        erroDiv.style.display = 'block';
    }

    esconderResultado() {
        document.getElementById('resultado').style.display = 'none';
    }

    esconderErro() {
        document.getElementById('erro').style.display = 'none';
    }
}

//================== INICIALIZAÇÃO ==================//
document.addEventListener('DOMContentLoaded', () => {
    const app = new InterfaceEstacionamento();
    console.log('🚗 Sistema iniciado!');
});