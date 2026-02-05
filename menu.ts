import { colors } from "./src/util/Colors";
import { Conta } from "./src/model/Conta";
import { Input } from "./src/util/Input";
import { ContaCorrente } from "./src/model/ContaCorrente";
import { ContaPoupança } from "./src/model/ContaPoupança";

export function main() {
  let menu: number;

  // Instanciar Objetos da Classe Conta
  /*
  const c1 = new Conta(1, 1234, "Sofia", 1, 100000);

  c1.visualizar();

  // Teste do Metodo Sacar
  console.log("Sacar 100,00: ", c1.sacar(100.0));
  console.log("Sacar 200000,00: ", c1.sacar(200000.0));
  console.log("Sacar 0,00: ", c1.sacar(0.0));

  // Testes do Método Depositar
  console.log("Depositar -10.00: ");
  c1.depositar(-10.0);

  console.log("Depositar 500.00: ");
  c1.depositar(500.0);
  c1.visualizar();
  */
  // Testes da Classe Conta Corrente

  // const cc1 = new ContaCorrente(2, 5678, "Bianca", 1, 200000.00, 2000.00);

  // cc1.agencia = 1234;

  // cc1.visualizar();

  // // Testes Metodo Sacar - Conta Corrente
  // console.log("Sacar 1000,00 :", cc1.sacar(1000.00));
  // console.log("Sacar 200000,00 :", cc1.sacar(200000.00));

  // // Testes Metodo Depositar - Conta Corrente
  // cc1.depositar(500.00);

  // cc1.visualizar();

  // Teste da Classe Conta Poupança;

  const cp = new ContaPoupança(20, 130, "Ramon", 2, 10000.00, 13);

  cp.depositar(1000);
  cp.visualizar();
  cp.sacar(50000);
  cp.visualizar();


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
                                                           
      *****************************************************`,
      colors.reset,
    );

    menu = Input.questionInt(`\nEntre com a opcao desejada: `);

    if (menu === 0) {
      sobre();
      process.exit(0);
    }

    switch (menu) {
      case 1: {
        criarConta();
        console.log(`${Input.question("Insira um texto  com acento : ")}`);
        keyPress();
        break;
      }

      case 2: {
        listarContas();
        keyPress();
        break;
      }

      case 3: {
        buscarConta();
        keyPress();
        break;
      }

      case 4: {
        atualizarConta();
        keyPress();
        break;
      }

      case 5: {
        ApagarConta();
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

  function sobre(): void {
    console.log(`Programa Desenvolvido por Ramon`);
  }

  function criarConta(): void {
    console.log("Conta Criada!");
  }

  function listarContas(): void {
    console.log("Contas:");
  }

  function buscarConta(): void {
    console.log("Insira o numero da Conta a buscar: ");
  }

  function atualizarConta(): void {
    console.log("Insira o numero da Conta a atualizar: ");
  }

  function ApagarConta(): void {
    console.log("Insira o numero da Conta a apagar: ");
  }

  function sacar(): void {
    console.log("O valor X foi Sacado! ");
  }

  function depositar(): void {
    console.log("O valor X foi Depositado! ");
  }

  function transferirDinheiro(): void {
    console.log("O valor X foi Transferido para Conta Y! ");
  }

  /* Função de pausa entre as opções do menu */
  function keyPress(): void {
    console.log(colors.reset, "\nPressione enter para continuar...");
    Input.prompt();
  }
}

main();
