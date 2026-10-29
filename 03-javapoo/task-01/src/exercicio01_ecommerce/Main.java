package exercicio01_ecommerce;

public class Main {
    public static void main(String[] args) {

        //0- Até aqui tudo foi o próprio JAVA que me deu porque a MAIN está vinculadas as classes

        Produto[] produtos = new Produto[3]; // Array- variável para armazenar uma galera (+1 valor)

        // A mamãe chamou a variável para abrigar todas as filhas

        produtos[0] = new ProdutoFisico("Mouse", 105.50,0.300,1.50);
        produtos[1] = new ProdutoDigital("Ebook TI - Trizteza & Insegurança", 10.50,0.15);
        produtos[2] = new ProdutoPromocional("Cabo tipo USBC-1",40.20);

        for (int i = 0; i < produtos.length; i++) {
            Produto p = produtos[i];
            System.out.println("**--**--**--**--**--**--**--**--**--**--**--**--**--**--**");
            System.out.println("Produto " + p.getNome());
            System.out.println("Produto base: R$ "+ p.getPrecoBase());
            System.out.println("Produto final: R$ "+ p.calcularPrecoFinal());
            System.out.println("**--**--**--**--**--**--**--**--**--**--**--**--**--**--**");
        }
    }
}