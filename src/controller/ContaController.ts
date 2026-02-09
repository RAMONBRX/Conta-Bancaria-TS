import { Conta } from "../model/Conta";
import { ContaRepository } from "../repository/ContaRepository";
import { colors } from "../util/Colors";
import { formatarMoeda } from "../util/Currency";

export class ContaController implements ContaRepository {
  
  private listaContas = new Array<Conta>();

  public numero: number = 0;

  // Métodos do CRUD
  procurarPorNumero(numero: number): void {
    const buscaConta = this.buscarNoArray(numero);

    if (buscaConta !== null) buscaConta.visualizar();
    else console.log(colors.fg.red, "\n Conta não Encontrada!", colors.reset);
  }

  listarTodas(): void {
    for (let conta of this.listaContas) {
      conta.visualizar();
    }
  }

  cadastrar(conta: Conta): void {
    this.listaContas.push(conta);
    console.log(
      colors.fg.green,
      `\nA conta numero ${conta.numero} foi cadastrada com sucesso!`,
    );
  }

  atualizar(conta: Conta): void {
    const buscaConta = this.buscarNoArray(conta.numero);

    if (buscaConta !== null) {
      this.listaContas[this.listaContas.indexOf(buscaConta)] = conta;
      console.log(
        colors.fg.green,
        `\n A Conta ${conta.numero} foi atulizada com sucesso!`,
        colors.reset,
      );
    } else console.log(colors.fg.red, "\n Conta não Encontrada!", colors.reset);
  }

  deletar(numero: number): void {
    const buscaConta = this.buscarNoArray(numero);

    if (buscaConta !== null) {
      this.listaContas.splice(this.listaContas.indexOf(buscaConta), 1);
      console.log(
        colors.fg.green,
        `\n A Conta ${numero} foi deletada com sucesso!`,
        colors.reset,
      );
    } else console.log(colors.fg.red, "\n Conta não Encontrada!", colors.reset);
  }

  procurarPorTitular(titular: string): void {
    
    // Filtagrem dos dados
    const buscarPorTitular = this.listaContas.filter( conta => {
        conta.titular.toUpperCase().includes(titular.toUpperCase())
      });

      // Listagem do dados filtrados
      if (buscarPorTitular.length > 0){
        buscarPorTitular.forEach(conta => conta.visualizar());
      }else{
        console.log(colors.fg.red, `\nNenhuma conta foi encontrada!`,colors.reset);
      }
  }
  // Métodos Bancarios
  sacar(numero: number, valor: number): void {
    const buscaConta = this.buscarNoArray(numero);

    if (buscaConta !== null) {
      if (buscaConta.sacar(valor) === true)
        console.log(
          colors.fg.green,
          `\nO saque no valor de ${formatarMoeda(valor)} foi efetuado com sucesso!`,
          colors.reset,
        );
    } else
      console.log(
        colors.fg.red,
        `\nA Conta numero${numero} não foi encontrada!`,
        colors.reset,
      );
  }

  depositar(numero: number, valor: number): void {
    const buscaConta = this.buscarNoArray(numero);

    if (buscaConta !== null) {
      buscaConta.depositar(valor)
        console.log(
          colors.fg.green,
          `\nO deposito no valor de ${formatarMoeda(valor)} foi realizado com sucesso!`,
          colors.reset,
        );
    } else
      console.log(
        colors.fg.red,
        `\nA Conta numero${numero} nãofoi encontrada!`,
        colors.reset,
      );
  }

  transferir(numeroOrigem: number, numeroDestino: number, valor: number): void {
    const buscaContaOrigem = this.buscarNoArray(numeroOrigem);
    const buscaContaDestino = this.buscarNoArray(numeroDestino);


    if ((buscaContaOrigem !== null) && (buscaContaDestino !== null)) {
      if (buscaContaOrigem.sacar(valor) === true){
        buscaContaDestino.depositar(valor);
        console.log(
          colors.fg.green,
          `\nA transferencia no valor de ${formatarMoeda(valor)} da conta numero ${numeroOrigem} para a conta ${numeroDestino} foi realizado com sucesso!`,
          colors.reset,
        );
      }
        
    } else
      console.log(
        colors.fg.red,
        `\nA Conta de origem e/ou destino não foram encontradas!`,
        colors.reset,
      );
  }

  // Métodos auxiliares

  public gerarNumero(): number {
    return ++this.numero;
  }

  public buscarNoArray(numero: number): Conta | null {
    for (let conta of this.listaContas) {
      if (conta.numero === numero) return conta;
    }
    return null;
  }
}
