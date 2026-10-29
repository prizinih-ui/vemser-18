package exercicio04_banco;

public class ContaBancaria {
    private String titular;
    private int numeroConta;
    private double saldo;

    public ContaBancaria(String titular, int numeroConta, double saldo) {
        this.titular = titular;
        this.numeroConta = numeroConta;
        this.saldo = saldo;
    }

    public String getTitular() {
        return titular;
    }

    public int getNumeroConta() {
        return numeroConta;
    }

    public double getSaldo() {
        return saldo;
    }
// A conta não tem limitações declaradas, contudo o saldo é todo dela com as sangue sugas filhas]
// por isso eu preciso dessas condicionais

    public void depositar(double valor) {
        if (valor > 0) {
            saldo += valor;
        } else {
            System.out.println("Valor de depósito inválido - não posso depositar zero ou negativo");
        }
    }

    public void sacar(double valor) {
        if (valor > 0 && valor <= saldo) {
            debitar(valor);
        } else {
            System.out.println("Saque não permitido, saldo insuficiente ou valor inválido");

        }
    }

    protected void debitar(double valor) { //Procurei o que usava para proteger, foi essa sugestão
        saldo -= valor; //Através dele as filhas só acessam pelo método debitar, o qual terá regras
    }

    public void exibirDados() {
        System.out.println("Titular: " + titular);
        System.out.println("Conta: " + numeroConta);
        System.out.println("Saldo Atual: R$ " + saldo);
    }
}

