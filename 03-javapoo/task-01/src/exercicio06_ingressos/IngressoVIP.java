package exercicio06_ingressos;

public class IngressoVIP extends Ingresso {
    private double valorCamarote;
    private boolean temOpenBar;
    private static double valorOpenBar= 500;//Coloquei um valor estimado de OpenBar (eu não bebo então não sei)

    public IngressoVIP(String nomeEvento, double precoBase, double valorCamarote, boolean temOpenBar) {
        super(nomeEvento, precoBase);
        this.valorCamarote = valorCamarote;
        this.temOpenBar = temOpenBar;
    }

    public double getValorCamarote() {
        return valorCamarote;
    }

    public boolean isTemOpenBar() {
        return temOpenBar;
    }


    @Override
    public double calcularPrecoFinal() {
        double total = getPrecoBase() + valorCamarote;
        if (temOpenBar) {
            total += valorOpenBar;
        }
            return total;
        }


    @Override
        public void exibirDados() {
            super.exibirDados(); //para puxar os dados da mami
            System.out.println("Camarote no valor de R$: " + valorCamarote);//os dados da filha
            System.out.println("Tem Open Bar? " + (temOpenBar ? "Sim" : "Não"));
        }
    }



