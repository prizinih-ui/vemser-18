package exercicio05_imobiliaria;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);
        Imovel[] portfolio = new Imovel[2];

        // Para ele percorrer a minha variável com mais valores ARRAY
        for (int i = 0; i < portfolio.length; i++) {

            System.out.println("========== Imobiliária Bananas " + (i + 1) + " ========");
            System.out.print("Tipo (1-Apartamento, 2-Casa): ");
            int tipo = scanner.nextInt();
            scanner.nextLine(); // limpa o Enter que sobrou

            System.out.print("Endereço: ");
            String endereco = scanner.nextLine();

            System.out.print("Área total (m²): ");
            double area = scanner.nextDouble();

            System.out.print("Valor base do aluguel: ");
            double aluguel = scanner.nextDouble();

            if (tipo == 1) {
                System.out.print("Número do andar: ");
                int andar = scanner.nextInt();

                System.out.print("Valor do condomínio: ");
                double condominio = scanner.nextDouble();

                portfolio[i] = new Apartamento(endereco, area, aluguel, andar, condominio);

            } else {
                System.out.print("Tamanho do quintal (m²): ");
                double quintal = scanner.nextDouble();

                System.out.print("Possui piscina? (1-Sim, 2-Não): ");
                boolean piscina = (scanner.nextInt() == 1);

                portfolio[i] = new Casa(endereco, area, aluguel, quintal, piscina);
            }
        }

     //Pesquisei o instanceof para poder usar if tipo

        System.out.println("\n=====***** ANUNCIOS ****=====");
        for (int i = 0; i < portfolio.length; i++) {
            if (portfolio[i] instanceof Apartamento) {
                System.out.println("Apartamento Luxuoso com " + portfolio[i].getAreaTotal() + "m²");
            } else {
                System.out.println("Casa Aconchegante com " + portfolio[i].getAreaTotal() + "m²");
            }
            portfolio[i].exibirDados();
            System.out.println("A locação sairá por apenas: R$ " + portfolio[i].calcularValorLocacao());
            System.out.println("----------*****-------------");
        }

        scanner.close();
    }
}
