package exercicio03_rpg;

public class Main {

    public static void main(String[] args) {

        Personagem[] aliados = new Personagem[3];
        aliados [0] = new Guerreiro("Rys", 100, 8, 4);   // nome, vida, nível, armadura
        aliados[1] = new Mago("Dumbledore", 100, 10, 50);      // nome, vida, nível, mana
        aliados[2] = new Arqueiro("Gavião Arqueiro", 150, 5);


        System.out.println("========= ****** ALIADOS ****** =========");
        for (Personagem p : aliados) {
            System.out.println(p.getNome() + " | Vida: " + p.getVida() + " | Nível: " + p.getNivel());
        }

        for (int turno = 1; turno <= 3; turno++) {
            System.out.println("\n===== TURNO " + turno + " ====="); //TURNOS DE BATALHA

            // cada um ataca o próximo da fila (o último ataca o primeiro)
            for (int i = 0; i < aliados.length; i++) {
                Personagem atacante = aliados[i];                    // quem ataca
                Personagem alvo = aliados[(i + 1) % aliados.length];  // quem apanha


                if (atacante.estaVivo() && alvo.estaVivo()) { // se morreu não tem ataque
                    atacante.atacar(alvo);
                }
            }
        }

        System.out.println("\n===== RESULTADO FINAL =====");
        for (Personagem p : aliados) {
            String situacao = p.estaVivo() ? "Vencedor" : "GAME OVER BABY";
            System.out.println(p.getNome() + " | Vida: " + p.getVida() + " | " + situacao);
        }
    }
}

//Cada um tem sua vida, mas o armazenamento que é na mãe