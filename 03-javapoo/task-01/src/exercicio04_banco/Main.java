package exercicio04_banco;

public class Main {

    public static void main(String[] args) {


        System.out.println("***================***======Antonieta's Bank=====***=================***");
        ContaCorrente cc = new ContaCorrente("Maria Leopoldina da Silva Sauro", 308, 2000);
        cc.exibirDados();
        System.out.println("***================***======Conta Corrente======***=================***");
        cc.sacar(2400);
        System.out.println("Você tentou efetuar um saque de R$2.400,00, mas seu saldo atual é de R$ " + cc.getSaldo());

        ContaPoupanca cp = new ContaPoupanca("Maria Leopoldina da Silva Sauro", 308, 2000);
        System.out.println("***================***======Conta Poupança======***=================***");
        cp.sacar(300);
        System.out.println("Você efetuou um saque de R$300,00 ficando com um saldo de R$ " + cp.getSaldo());

        cp.renderRendimento(5);
        System.out.println("***==================***======Rendimento da Poupança======***=======***");
        System.out.println("O saldo atual com o rendimento é de R$ " + cp.getSaldo());

    }
}
