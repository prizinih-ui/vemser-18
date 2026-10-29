package exercicio04_banco;

public class ContaCorrente extends ContaBancaria {
    private static int limiteNegativo = -300;

    public ContaCorrente(String titular, int numeroConta, double saldo) {
        super(titular, numeroConta, saldo);//preciso das infos da mamys
    }

    @Override // como posso subscrever
    public void sacar(double valor) {
        if (valor > 0 && getSaldo() - valor >= limiteNegativo) {
            debitar(valor); // a proteção que eu fiz. Aqui só vai executar com a condicionante
        } else {
            System.out.println("Lamento, mas você excedeu o seu limite de R$300,00 do cheque especial");
        }
    }
}

