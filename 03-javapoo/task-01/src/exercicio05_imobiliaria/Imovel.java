package exercicio05_imobiliaria;

public class Imovel {
    private String endereco;
    private double areaTotal;
    private double valorBaseAluguel;

    public Imovel(String endereco, double areaTotal, double valorBaseAluguel) {
        this.endereco = endereco;
        this.areaTotal = areaTotal;
        this.valorBaseAluguel = valorBaseAluguel;
    }
    public String getEndereco() {
        return endereco;
    }
    public double getAreaTotal() {
        return areaTotal;
    }
    public double getValorBaseAluguel() {
        return valorBaseAluguel;
    }
    public double calcularValorLocacao() {
        return valorBaseAluguel; // retorna o valor base; as filhas sobrescrevem
    }

    public void exibirDados() {
        System.out.println("Endereço: " + endereco);
        System.out.println("Área total: " + areaTotal + " m²");
        System.out.println("Aluguel base: R$ " + valorBaseAluguel);
    }

}
