package exercicio02_concessionaria;

public class Veiculo {

    private String marca;
    private String modelo;
    private int anoFabricacao;
    private double precoBase;

    public Veiculo(String marca, String modelo, int anoFabricacao, double precoBase) {
        this.marca = marca;
        this.modelo = modelo;
        this.anoFabricacao = anoFabricacao;
        this.precoBase = precoBase;

    }

    public String getMarca() {
        return marca;
    }

    public String getModelo() {
        return modelo;
    }

    public int getAnoFabricacao() {
        return anoFabricacao;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public double calcularImposto() {
        return precoBase * 0.03; // imposto no RS
    }

    public double calcularTaxa() { //Me animei após a apresentação dos colegas e inclui mais uma taxa para calcular
        return 0;
    }

    public void exibirDados() {
        System.out.println("Marca: " + marca);
        System.out.println("Modelo: " + modelo);
        System.out.println("Ano: " + anoFabricacao);
        System.out.println("Preço base: R$ " + precoBase);
    }
}



