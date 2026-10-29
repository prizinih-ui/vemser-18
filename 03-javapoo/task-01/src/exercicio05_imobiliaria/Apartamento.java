package exercicio05_imobiliaria;

public class Apartamento extends Imovel {
    private int numeroAndar;
    private double valorCondominio;

    public Apartamento(String endereco, double areaTotal, double valorBaseAluguel, int numeroAndar, double valorCondominio) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.numeroAndar = numeroAndar;
        this.valorCondominio = valorCondominio;
    }

    public int getNumeroAndar() {
        return numeroAndar;
    }

    public double getValorCondominio() {
        return valorCondominio;
    }

    @Override
    public double calcularValorLocacao() {
        return getValorBaseAluguel() + valorCondominio;
    }
    @Override
    public void exibirDados() {
       super.exibirDados();
       System.out.println("Numero Andar: " + numeroAndar);
       System.out.println("Valor Condominio:R$  " + valorCondominio);
        }
}

