# Demos internos por categoria — Agência Criare

## Objetivo

Ampliar a seção **Feito com Precisão. Entregue no Mundo Todo.** com sites criados internamente a partir das referências gratuitas já pesquisadas, sem exibir prompts nem enviar visitantes para GetLayers, Vibran, Origem Digital, Profitize ou qualquer outro catálogo. Cada projeto terá uma rota interna `/demo/:slug` e o botão **Demo ao Vivo** abrirá essa rota no próprio projeto Manus.

## Implementação

- Adicionar `businessCategory` aos projetos para separar a categoria de negócio da disciplina técnica.
- Trocar os filtros da seção de portfólio para categorias de negócio: Todos, Restaurante, Imobiliária, Designers, Cabeleireiros, Pizzarias, Hamburguerias, Academia, E-commerce, Portfólio, Automotivo e Fotografia.
- Criar uma página reutilizável `InternalDemo` que renderiza demos completas e independentes para os slugs de Restaurante, Imobiliária, Design, Cabeleireiro, Pizzaria, Hamburgueria, Academia, E-commerce de bebidas, Portfólio e Fotografia.
- Manter os projetos existentes na mesma seção e transformar os novos links `liveUrl` em rotas internas relativas `/demo/<slug>`.
- Demos terão navegação própria, hero, conteúdo de negócio, chamadas para ação e responsividade; os CTAs de orçamento apontam para o WhatsApp da Agência Criare.
- Atualizar `manus-routes.json` com a rota dinâmica `/demo/:slug`.

## Design

O design reutiliza a direção visual já aprovada da referência: editorial premium, tipografia forte, espaços generosos, microinterações discretas e cartões de alta qualidade. Cada demo recebe uma paleta própria para refletir o negócio, enquanto a navegação de retorno e os CTAs mantêm a identidade azul da Criare.

Princípios: cada site deve parecer uma entrega independente; conteúdo em pt-BR; imagens e fundos existentes ou gradientes/ilustrações CSS planejados, sem usar links de catálogo externo; interface funcional no celular; carregamento leve.

Posicionamento: a Criare transforma uma ideia ou referência em um site publicável e navegável, com acabamento de produto real. Personalidade: precisa, criativa e direta.

## Estrutura

`client/src/data/site.ts` concentra os projetos e categorias; `client/src/components/Portfolio.tsx` concentra os filtros e cards; `client/src/pages/InternalDemo.tsx` renderiza as demos internas; `client/src/App.tsx` registra a rota; `client/public/manus-routes.json` declara as rotas navegáveis.
