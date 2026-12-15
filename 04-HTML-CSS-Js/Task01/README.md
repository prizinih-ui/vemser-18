# Pitanga Saúde — Task 01 (HTML, CSS e JS acessíveis)

Mini site institucional de uma operadora de plano de saúde **fictícia**, feito para o estudo dirigido de acessibilidade do Vem Ser DBC. Meta: **WCAG 2.2 nível AA** nas três páginas.

## Estrutura

```
Task01/
├── index.html      Página inicial: apresentação, diferenciais e canais
├── planos.html     Modalidades, tabela de carências e glossário
├── contato.html    Formulário de cotação e atendimento
├── favicon.svg
├── css/style.css   Folha de estilos única
├── js/script.js    Script único (A+/A-, contraste, filtro, formulário)
└── img/            Logo e imagem do banner
```

## Pesquisa: níveis de acessibilidade WCAG

| Nível | Foco técnico | Exemplo em plano de saúde | Impacto para usuários reais |
|---|---|---|---|
| **A** | Navegação por teclado, texto alternativo em imagens, rótulos nos campos | Formulário de cotação com `<label>` em todos os campos e botão de emergência acessível pelo Tab | Sem este nível, quem usa leitor de tela ou só o teclado não consegue nem pedir uma cotação |
| **AA** | Contraste mínimo de 4,5:1, texto ampliável até 200%, foco visível | Tabela de carências legível, menu com indicação da página atual e foco bem marcado | Atende pessoas com baixa visão, idosos e quem usa o celular sob o sol |
| **AAA** | Contraste de 7:1, linguagem simples, explicação de termos difíceis | Glossário de termos como carência, coparticipação e CPT | Ajuda pessoas com deficiência cognitiva, daltonismo acentuado ou pouca familiaridade com termos técnicos |

## Cores e significado

- **Verde profundo `#1E5B50`**: confiança, cuidado e prevenção. Usado nos botões e na navegação.
- **Pitanga `#B5381F`**: calor humano e atenção. Usado com moderação: emergência, destaques e foco do teclado.
- **Creme `#FBF7F1`**: acolhimento e limpeza, sem o branco "hospitalar" que cansa a vista.

Todas as combinações de texto passam no nível AA (texto principal com 13,7:1, verde com 7,4:1, pitanga com 5,5:1).

## Tipografia

- **Fraunces** nos títulos: serifada, calorosa e editorial.
- **Atkinson Hyperlegible** no texto: criada pelo Braille Institute para pessoas com baixa visão, com letras fáceis de diferenciar (como I, l e 1).

## Checklist de validação

- [x] Navegação completa só com Tab, Shift + Tab, Enter e Espaço
- [x] Foco visível em todos os elementos interativos
- [x] Zoom de 200% e botão A+ sem cortar texto nem sobrepor botões
- [x] Alto contraste e tamanho de texto lembrados entre as páginas
- [x] Verificação automática com axe-core sem violações nas três páginas
