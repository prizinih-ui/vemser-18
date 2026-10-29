package exercicio01_ecommerce;

public class ProdutoDigital extends Produto {

    private static final double taxaArmazenamento = 3.5; // quis tentar algo diferente e deixar fixo
    private double tamanhoArquivoMB;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB) {
        super(nome, precoBase); // chama o construtor da mamãe para guardar esses dados
        this.tamanhoArquivoMB = tamanhoArquivoMB;

    }
    public double getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() + (tamanhoArquivoMB * taxaArmazenamento);

    }
}
