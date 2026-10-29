package exercicio04_banco;

import java.util.Random;

public class Main {

    public static void main(String[] args) {

        Random random = new Random(); //tinha feito saques de valores fixos, mas fazendo o arqueiro percebi que poderia rodar um aleatório já que não pedia interação com o usuário

        ContaCorrente cc = new ContaCorrente("Maria Leopoldina da Silva Sauro", 308, 2000);
        ContaPoupanca cp = new ContaPoupanca("Maria Leopoldina da Silva Sauro", 134, 2000);

        System.out.println("***================***======Antonieta's Bank=====***=================***"); //Quero frufru
        cc.exibirDados();

        System.out.println("***================***======Conta Corrente======***=================***"); //Para fazer as validações

        int saqueEspecial = random.nextInt(300) + 2001;
        tentarSaqueCorrente(cc, saqueEspecial);

        int saqueAcima = random.nextInt(1001) + 2500;
        tentarSaqueCorrente(cc, saqueAcima);

        System.out.println("***================***======Conta Poupança======***=================***");

        int saqueNormal = random.nextInt(2000) + 1;
        tentarSaquePoupanca(cp, saqueNormal);

        int saqueAcimaPoup = random.nextInt(1001) + 2500;
        tentarSaquePoupanca(cp, saqueAcimaPoup);

        // ===== RENDIMENTO =====
        System.out.println("***==================***======Rendimento da Poupança======***=======***");
        cp.renderRendimento(5);
        System.out.println("Saldo com rendimento de 5%: R$ " + cp.getSaldo());
    }

    private static void tentarSaqueCorrente(ContaCorrente conta, int valor) {
        double antes = conta.getSaldo();
        System.out.println("Tentando sacar R$ " + valor);
        conta.sacar(valor);   // se negar, a própria conta já avisa
        if (conta.getSaldo() < antes) {
            System.out.println("Saque APROVADO. Saldo atual: R$ " + conta.getSaldo());
        } else {
            System.out.println("Saldo mantido: R$ " + conta.getSaldo());
        }
    }

    private static void tentarSaquePoupanca(ContaPoupanca conta, int valor) {
        double antes = conta.getSaldo();
        System.out.println("Tentando sacar R$ " + valor);
        conta.sacar(valor);
        if (conta.getSaldo() < antes) {
            System.out.println("Saque APROVADO. Saldo atual: R$ " + conta.getSaldo());
        } else {
            System.out.println("Saldo mantido: R$ " + conta.getSaldo());
        }
    }
}




