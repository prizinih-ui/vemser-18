package exercicio05_imobiliaria;

public class Casa extends Imovel{
    private double tamanhoQuintal;
    private boolean possuiPiscina;
    private static final double taxaPiscina = 0.10;

    public Casa(String endereco, double areaTotal, double valorBaseAluguel, double tamanhoQuintal, boolean possuiPiscina) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }
    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }
    public boolean getPossuiPiscina() {
        return possuiPiscina;
    }

    @Override //uma anotação na receita de bolo em que muda o método com suas regras (agora intolerente a lactose)
    public double calcularValorLocacao() {
        double total = getValorBaseAluguel();
        if(possuiPiscina){
            total += getValorBaseAluguel() * taxaPiscina;
        }
        return total;
    }
    @Override
    public void exibirDados() {
        super.exibirDados(); //para puxar os dados da mami
        System.out.println("Tamanho do quintal: " + tamanhoQuintal + "m²");//os dados da filha
        System.out.println("Tem piscina? " + (possuiPiscina ? "Sim" : "Não"));
}
}

