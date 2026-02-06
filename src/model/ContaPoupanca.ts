import { Conta } from "./Conta"

export class ContaPoupanca extends Conta{

    private _Aniversario : number;

    constructor(numero: number, agencia: number, titular: string, tipo: number, saldo: number, aniversario : number) {
		super(numero, agencia, titular, tipo, saldo);
		this._Aniversario = aniversario;
	}

    /**
     * Getter Aniversario
     * @return {number}
     */
	public get Aniversario(): number {
		return this._Aniversario;
	}

    /**
     * Setter Aniversario
     * @param {number} value
     */
	public set Aniversario(value: number) {
		this._Aniversario = value;
	}
    
    public visualizar(): void {
        super.visualizar();
        console.log(`Aniversario da conta dia: ${this._Aniversario}`);
    }
}