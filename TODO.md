# TODO — Demos internos por categoria

- [x] **Portfólio por categoria de negócio:** a seção “Feito com Precisão. Entregue no Mundo Todo.” soma os projetos existentes aos novos demos e exibe filtros por negócio, incluindo Restaurante, Imobiliária, Designers, Cabeleireiros, Pizzarias, Hamburguerias e outras categorias úteis.
- [x] **Demos internas:** cada novo projeto baseado nos prompts/modelos gratuitos existe como uma página dentro deste site, com rota `/demo/:slug`, sem apontar para o site de origem.
- [x] **Demo ao Vivo:** o botão “Demo ao Vivo” no card e no modal abre a URL interna temporária do projeto Manus em nova aba, preservando o modal e o WhatsApp da Agência Criare.
- [x] **Experiência das demos:** cada demo tem hero, conteúdo específico do negócio, navegação, CTA e layout responsivo em português brasileiro.
- [x] **Manifesto e validação:** `manus-routes.json` está sincronizado com a rota dinâmica; `pnpm check` e `pnpm build:static` concluídos sem erros.
- [x] **Ponto de restauração:** tag `restore-before-internal-demos-2026-12-01` criada no checkpoint anterior para retorno antes desta implementação.
