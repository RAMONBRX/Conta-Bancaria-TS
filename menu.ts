import leia = require("readline-sync");
import { colors } from "./src/util/Colors";
import { Conta } from "./src/model/Conta";

export function main() {

  let menu: number;

  // Instanciar Objetos da Classe Conta

  const c1 = new Conta(1, 1234, "Sofia", 1, 100000);

   c1.visualizar();

  // Teste do Metodo Sacar
  console.log("Sacar 100,00: ", c1.sacar(100.00));
  console.log("Sacar 200000,00: ", c1.sacar(200000.00));
  console.log("Sacar 0,00: ", c1.sacar(0.00));
  
  // Testes do Método Depositar
  console.log("Depositar -10.00: ");
  c1.depositar(-10.00);

  console.log("Depositar 500.00: ");
  c1.depositar(500.00);
  c1.visualizar();

  do {
    
    console.log(
      colors.bg.gray,
      colors.fg.cyanstrong,
      `****************************************************
                                                           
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
      colors.reset);
    
    menu = leia.questionInt(`\nEntre com a opcao desejada: `);

    if (menu === 0) {
      sobre();
      process.exit(0);
    }
    
    switch (menu) {
      case 1: {
        criarConta();
        break;
      }

      case 2: {
        listarContas()
        break;
      }

      case 3: {
        buscarConta()
        break;
      }

      case 4:{
        atualizarConta();
        break;
      }

      case 5:{
        ApagarConta();
        break;
      }

      case 6:{
        sacar();
        break;
      }

      case 7:{
        depositar();
        break;
      }

      case 8:{
        transferirDinheiro();
        break;
      }
      
      default: {
        console.log(colors.fg.red,`\nOpção invalida!
                Insira uma opção do menu.`);
      }
    }
  } while (true);


function sobre(): void {
    console.log(`Programa Desenvolvido por Ramon`);
}

function criarConta():void{
    console.log("Conta Criada!");
}

function listarContas():void{
    console.log("Contas:");
}

function buscarConta() : void{
    console.log("Insira o numero da Conta a buscar: ");
}

function atualizarConta() : void{
    console.log("Insira o numero da Conta a atualizar: ");
}

function ApagarConta() : void{
    console.log("Insira o numero da Conta a apagar: ");
}

function sacar() : void{
    console.log("O valor X foi Sacado! ");
}

function depositar() : void{
    console.log("O valor X foi Depositado! ");
}

function transferirDinheiro() : void{
    console.log("O valor X foi Transferido para Conta Y! ");
}

}

main()