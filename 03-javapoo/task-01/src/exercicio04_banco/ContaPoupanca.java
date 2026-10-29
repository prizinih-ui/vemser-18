package exercicio04_banco;

public class ContaPoupanca  extends ContaBancaria {

        public ContaPoupanca(String titular, int numeroConta, double saldo) {
        super(titular, numeroConta, saldo);//preciso das infos da mamys
    }

    @Override
    public void sacar(double valor) {
        if (valor > 0 && valor <= getSaldo()) {
            debitar(valor);
        } else {
            System.out.println("Saldo insuficiente");
        }
    }
        public void renderRendimento (double taxa){
            double rendimento = getSaldo()*taxa/100;
            depositar(rendimento);
        }
    }

