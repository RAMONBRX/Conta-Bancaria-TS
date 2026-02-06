import { colors } from "./src/util/Colors";
import { Conta } from "./src/model/Conta";
import { Input } from "./src/util/Input";
import { ContaCorrente } from "./src/model/ContaCorrente";
import { ContaPoupanca } from "./src/model/ContaPoupanca";
import { ContaController } from "./src/controller/ContaController";
import { question, questionInt } from "readline-sync";

  // Criar um objeto global da Classe ContaController
const contas = new ContaController();

//Criar um array contendo os tipos de conta
const tipoConta = [`Conta Corrente`, `Conta Poupanca`];


export function main() {

  criarContasTeste();
  let menu: number;

  do {
    console.log(
      colors.bg.gray,
      colors.fg.cyanstrong,
      `
      *****************************************************
                                                           
                BANCO DO BRAZIL COM Z                      
                                                           
      *****************************************************
                                                           
                1 - Criar Conta                            
                2 - Listar todas as Contas                 
                3 - Buscar Conta por Numero                
                4 - Atualizar Dados da Conta               
                5 - Apagar Conta                           
                6 - Sacar                                  
                7 - Depositar                              
                8 - Transferir valores entre Conta         
                0 - Sair                                   
                                                           
      *****************************************************
      `,
      colors.reset,
    );

    menu = Input.questionInt(`\nEntre com a opcao desejada: `);

    if (menu === 0) {
      sobre();
      process.exit(0);
    }

    switch (menu) {
      case 1: {
        
        console.log(colors.fg.whitestrong, `CriarConta: `);
        criarConta();
        keyPress();
        break;
      }

      case 2: {
        contas.listarTodas();
        keyPress();
        break;
      }

      case 3: {
        buscarContaPorNumero()
        keyPress();
        break;
      }

      case 4: {
        atualizarConta();
        keyPress();
        break;
      }

      case 5: {
        deletarContaPorNumero()
        keyPress();
        break;
      }

      case 6: {
        sacar();
        keyPress();
        break;
      }

      case 7: {
        depositar();
        keyPress();
        break;
      }

      case 8: {
        transferirDinheiro();
        keyPress();
        break;
      }

      default: {
        console.log(
          colors.fg.red,
          `\nOpção invalida!
                Insira uma opção do menu.`,
        );
      }
    }
  } while (true);

  function sacar(): void {
    console.log("O valor X foi Sacado! ");
  }

  function depositar(): void {
    console.log("O valor X foi Depositado! ");
  }

  function transferirDinheiro(): void {
    console.log("O valor X foi Transferido para Conta Y! ");
  }

  
}



/* Função de pausa entre as opções do menu */
  function keyPress(): void {
    console.log(colors.reset, "\nPressione enter para continuar...");
    Input.prompt();
  }

// Função com dados das pessoa desenvolvedora
function sobre(): void {
    console.log(`Programa Desenvolvido por Ramon`);
  }

// Opção 1 : Criar uma nova Conta

function criarConta(){
  console.log("\nDigite o numero da agência: ");
  const agencia = Input.questionInt("");

  console.log("\nDigite nome do titular: ");
  const titular = Input.question("");

  console.log("\nSelecione o tipo da conta: ");
  const tipo = Input.keyInSelect(tipoConta, "", {cancel: false}) +1;

  console.log("\nDigite o saldo da conta: ");
  const saldo = Input.questionFloat("");

  switch(tipo){
    // conta Corrente
    case 1:{
      console.log("\nDigite o limite da conta:");
      const limite = Input.questionFloat("");
      contas.cadastrar(new ContaCorrente(
        contas.gerarNumero(), agencia, titular, tipo, saldo, limite));
      break;
    }
    // Conta Poupança
    case 2:{
      console.log("\nDigite o dia do aniversario da conta:");
      const aniversario = questionInt("");
      contas.cadastrar(new ContaPoupanca(
        contas.gerarNumero(), agencia, titular, tipo, saldo, aniversario));
    }
  }
  

  
}

// Opção 3: Procurar uma Conta pelo numero
function buscarContaPorNumero(): void{

  console.log("Digite o numero da conta: ");
  const numero = Input.questionInt("");

  contas.procurarPorNumero(numero);

}
// Opção 4: Procurar uma Conta pelo numero
function atualizarConta(): void{

  console.log("Digite o numero da conta: ");
  const numero = Input.questionInt("");

  const conta = contas.buscarNoArray(numero);

  if (conta !== null){

    // Guarda os valores atuais da conta
    let agencia = conta.agencia;
    let titular = conta.titular;
    const tipo = conta.tipo;
    let saldo = conta.saldo;

    // Atualização da Agencia
    console.log(`\n Agência Atual: ${agencia}`);
    console.log("Digite o número da nova Agência \n (Pressione ENTER para manter o valor atual");
    let entrada = Input.question("");

    agencia = entrada.trim() === "" ? agencia : parseInt(entrada);

    // Atualização do Titular
    console.log(`\n Titular Atual: ${titular}`);
    console.log("Digite o novo nome do Titular \n (Pressione ENTER para manter o valor atual");
    entrada = Input.question("");
    titular = entrada.trim() === "" ? titular : entrada;

    // Atualização do Saldo
    console.log(`\n Saldo Atual: ${saldo}`);
    console.log("Digite o novo Saldo da Conta \n (Pressione ENTER para manter o valor atual");
    entrada = Input.question("");
    saldo = entrada.trim() === "" ? saldo : parseFloat(entrada.replace(",", "."));

    switch(tipo){
    // Atualização limite Conta Corrente
    case 1:{
      let limite = (conta as ContaCorrente).limite;
      console.log(`\n limite Atual: ${limite}`);
      console.log("\nDigite o novo limite da conta: \n (Pressione ENTER para manter o valor atual");
      entrada= Input.question("");
      limite = entrada.trim() === "" ? limite : parseFloat(entrada.replace(",", "."));
      contas.atualizar(new ContaCorrente(numero, agencia, titular, tipo, saldo, limite));
      break;
    }
    // Atualização aniversario Conta Poupança
    case 2:{
      let aniversario = (conta as ContaPoupanca).Aniversario;
      console.log(`\n Aniversario Atual: ${aniversario}`);
      console.log("\nDigite novo dia de aniversario da conta: \n (Pressione ENTER para manter o valor atual");
      entrada = Input.question("");
      aniversario = entrada.trim() === "" ? aniversario : parseInt(entrada);
      contas.atualizar(new ContaPoupanca(numero, agencia, titular, tipo, saldo, aniversario));
      
    }
  }

    agencia = entrada.trim() === "" ? agencia : parseInt(entrada);

  }else {
    console.log(colors.fg.red, `A conta número ${numero} não existe!`, colors.reset);
  }
}

// Opção 5: Procurar uma Conta pelo numero
function deletarContaPorNumero(): void{

  console.log("Digite o numero da conta: ");
  const numero = Input.questionInt("");

  contas.procurarPorNumero(numero);
  let confirmacao = Input.keyInSelect(["Sim", "Não"],"Deseja realmente deletar a conta? (Y/N)");
  if(confirmacao){
    contas.deletar(numero);
}else{
  console.log("Exclusão cancelada");
}
}
  

function criarContasTeste(): void{
   
    // Instâncias da Classe ContaCorrente
    contas.cadastrar(new ContaCorrente(contas.gerarNumero(), 1234, 'Amanda Magro', 1, 1000000.00, 100000.00));
    contas.cadastrar(new ContaCorrente(contas.gerarNumero(), 4578, 'João da Silva', 1,  1000.00, 100.00));
 
    // Instâncias da Classe ContaPoupança
    contas.cadastrar(new ContaPoupanca(contas.gerarNumero(), 5789, "Geana Almeida", 2, 10000, 10));
    contas.cadastrar(new ContaPoupanca(contas.gerarNumero(), 5698, "Jean Lima", 2, 15000, 15));
 
}

main();
