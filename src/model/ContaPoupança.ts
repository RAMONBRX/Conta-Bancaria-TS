import { Conta } from "./Conta"

export class ContaPoupança extends Conta{

    private _Aniversario : number;

    constructor(numero: number, agencia: number, titular: string, tipo: number, saldo: number, aniversario : number) {
		super(numero, agencia, titular, tipo, saldo);
		this._Aniversario = aniversario;
	}

    public visualizar(): void {
        super.visualizar();
        console.log(`Aniversario da conta dia: ${this._Aniversario}`);
    }
}