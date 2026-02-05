import { colors } from "../util/Colors";
import { Conta } from "./Conta";

export class ContaCorrente extends Conta {

    //Atributos  especificos de Conta Corrente;
    private _limite: number;

	constructor(numero: number, agencia: number, titular: string, tipo: number, saldo: number, limite: number) {
		super(numero, agencia, titular, tipo, saldo);
		this._limite = limite;
	}
    

    /**
     * Getter limite
     * @return {number}
     */
	public get limite(): number {
		return this._limite;
	}

    /**
     * Setter limite
     * @param {number} value
     */
	public set limite(value: number) {
		this._limite = value;
	}

    // Metodo visualizar sobrescrito (Polimorfismo)
    public visualizar(): void {
        super.visualizar();
        console.log(`Limite da conta: R$${this._limite.toFixed(2)}`);
    }

    // Metodo sacar sobrescrito (Polimorfismo)
    public sacar(valor: number): boolean {

            if(valor <= 0){
                console.log(colors.fg.red, "O valor deve ser positivo", colors.reset);
                return false;
            }
    
    
            if(valor > (this.saldo + this._limite)){
                console.log(colors.fg.red, "Saldo insuficiente!", colors.reset);
                return false;
            }
    
            this.saldo -= valor;
            return true;
}
}