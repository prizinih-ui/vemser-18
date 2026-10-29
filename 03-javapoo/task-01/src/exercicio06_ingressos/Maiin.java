package exercicio06_ingressos;

import java.util.ArrayList; //Cris pediu no exercício
import java.util.Scanner;

public class Maiin {
    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);
        ArrayList<Ingresso> ingressos = new ArrayList<>();

        int continuar; // controla se o usuário quer cadastrar outro

        do { //Sem limite, então não posso usar o FOR
            System.out.print("Tipo (1-VIP, 2-Meia): ");
            int tipo = scanner.nextInt();
            scanner.nextLine();

            System.out.print("Nome do evento: ");
            String evento = scanner.nextLine();

            System.out.print("Preço base: ");
            double preco = scanner.nextDouble();

            if (tipo == 1) {
                System.out.print("Valor do camarote: ");//VIP
                double camarote = scanner.nextDouble();

                System.out.print("Tem open bar? (1-Sim, 2-Não): ");
                boolean openBar = (scanner.nextInt() == 1);

                ingressos.add(new IngressoVIP(evento, preco, camarote, openBar));

            } else {
                System.out.print("Tem comprovante de meia-entrada? (1-Sim, 2-Não): "); //Estudante
                boolean temDoc = (scanner.nextInt() == 1);
                scanner.nextLine();

                System.out.print("Tipo do documento (ex.: Carteira estudantil/ Identidade - Idoso/ Carteira Doador de Sangue): ");
                String tipoDoc = scanner.nextLine();

                ingressos.add(new IngressoMeia(evento, preco, temDoc, tipoDoc));
            }

            System.out.print("Cadastrar outro ingresso? (1-Sim, 2-Não): ");
            continuar = scanner.nextInt();
            System.out.println(); // linha em branco para separar

        } while (continuar == 1); // volta ao início do bloco enquanto for 1


        System.out.println("***** ========== ***** VALOR TOTAL DO SEU CARRINHO ***** ========== *****");
        for (Ingresso ingresso : ingressos) {
            ingresso.exibirDados();
            System.out.println("Preço final: R$ " + ingresso.calcularPrecoFinal());
            System.out.println("-----------*******************************------------");
        }

        scanner.close(); // fecha o leitor
    }
}

//Deixei a meia-entrada estática, inicialmente tinha deixado para preencher, mas é metade no automático
