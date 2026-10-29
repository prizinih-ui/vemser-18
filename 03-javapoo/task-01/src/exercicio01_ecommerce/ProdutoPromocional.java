package exercicio01_ecommerce;

public class ProdutoPromocional extends Produto {

    private static int descontoFixo = 15;

    public ProdutoPromocional(String nome, double precoBase) {
        super(nome, precoBase); //Filho sempre chama a mãe
    }
    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() - (getPrecoBase()*descontoFixo/100);
    }
}

