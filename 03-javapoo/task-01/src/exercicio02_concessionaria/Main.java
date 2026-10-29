package exercicio02_concessionaria;

import java.util.Scanner; //Similar ao importar bibliotecas do python

public class Main {

    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in); //cria o preenche e manda para gaveta
        Veiculo[] frota = new Veiculo[2]; //criação da gaveta com dois espaços (carro e caminhão)

        for (int i = 0; i < frota.length; i++) { // percorre a lista
            System.out.println("=== Veículo " + (i + 1) + " ==="); // (i + 1) só para mostrar 1 e 2

            // saber qual gaveta
            System.out.print("Tipo (1-Carro, 2-Caminhão): ");
            int tipo = scanner.nextInt();
            scanner.nextLine(); //Para não acontecer o que rolou no exemplo da cris de ontem

            // dados base da mãe
            System.out.print("Marca: ");
            String marca = scanner.nextLine();

            System.out.print("Modelo: ");
            String modelo = scanner.nextLine();

            System.out.print("Ano de fabricação: ");
            int ano = scanner.nextInt();

            System.out.print("Preço base: ");
            double preco = scanner.nextDouble();

            // Agora os que criei nas subclasses
            if (tipo == 1) {
                // é um CARRO
                System.out.print("Quantidade de portas: ");
                int portas = scanner.nextInt();

                System.out.print("Tem ar-condicionado? (1-Sim, 2-Não): ");
                int opcaoAr = scanner.nextInt();
                boolean temAr = (opcaoAr == 1);

                // cria o Carro e guarda no espaço i da gaveta
                frota[i] = new Carro(marca, modelo, ano, preco, portas, temAr);

            } else {
                System.out.print("Capacidade de carga (toneladas): ");
                double carga = scanner.nextDouble();

                System.out.print("Quantidade de eixos: ");
                int eixos = scanner.nextInt();

                // cria o Caminhao e guarda no espaço i da gaveta
                frota[i] = new Caminhao(marca, modelo, ano, preco, carga, eixos);
            }
        }
        System.out.println("\n=*=*=*=*=*==*=*=*=*=* FROTA DA LEOPS CONCESSIONARIA *=*=*=*=*==*=*=*=*=");

        for (int i = 0; i < frota.length; i++) {
            if (frota[i] instanceof Carro) {
                System.out.println("CARRO");
            } else {
                System.out.println("CAMINHÃO");
            }
            frota[i].exibirDados(); // mostra os dados (versão do Carro ou do Caminhao)

            double total = frota[i].getPrecoBase() + frota[i].calcularImposto() + frota[i].calcularTaxa(); // soma de números

            if (frota[i] instanceof Carro) {
                System.out.println("Imposto de R$ " + frota[i].calcularImposto() + " e taxa ar condicionado de R$ " + frota[i].calcularTaxa());
            } else {
                System.out.println("Imposto:R$ " + frota[i].calcularImposto());
            }

            System.out.println("Total do veículo R$ " + total);
            System.out.println("=*=*=*=*=*==*=*=*=*=*=*=*=*=*=*==*=*=*=*=*");
        }

        scanner.close(); // fecha o leitor
    }
        }




