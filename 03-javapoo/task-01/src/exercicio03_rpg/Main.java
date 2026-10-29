package exercicio03_rpg;

import java.util.Random;

public class Main {

    public static void main(String[] args) {
        Random random = new Random();

        Personagem[] aliados = new Personagem[3];
        aliados[0] = new Guerreiro("Rys", 120, 8, 4);   // nome, vida, nível, armadura
        aliados[1] = new Mago("Dumbledore", 100, 10, 60);      // nome, vida, nível, mana
        aliados[2] = new Arqueiro("Gavião Arqueiro", 100, 5);


        System.out.println("========= ****** ALIADOS ****** =========");
        for (Personagem p : aliados) {
            System.out.println(p.getNome() + " | Vida: " + p.getVida() + " | Nível: " + p.getNivel());
        }

        int turno = 1;
        while (contarVivos(aliados) > 1) {   // luta até sobrar só um
            System.out.println("\n===== TURNO " + turno + " =====");

            int inicio = random.nextInt(aliados.length);   // quem começa o turno é sorteado
            for (int k = 0; k < aliados.length; k++) {
                Personagem atacante = aliados[(inicio + k) % aliados.length];

                if (atacante.estaVivo() && contarVivos(aliados) > 1) {
                    Personagem alvo = sortearAlvo(aliados, atacante, random);
                    atacante.atacar(alvo);
                }
            }
            turno++;
        }

        System.out.println("\n===== RESULTADO FINAL =====");
        for (Personagem p : aliados) {
            String situacao = p.estaVivo() ? "VENCEDOR" : "GAME OVER BABY";
            System.out.println(p.getNome() + " | Vida: " + p.getVida() + " | " + situacao);
        }
    }

    // conta quantos personagens ainda estão vivos
    private static int contarVivos(Personagem[] lista) {
        int vivos = 0;
        for (Personagem p : lista) {
            if (p.estaVivo()) {
                vivos++;
            }
        }
        return vivos;
    }

    // sorteia outro alvo
    private static Personagem sortearAlvo(Personagem[] lista, Personagem atacante, Random random) {
        Personagem alvo;
        do {
            alvo = lista[random.nextInt(lista.length)];
        } while (!alvo.estaVivo() || alvo == atacante);
        return alvo;
    }
}