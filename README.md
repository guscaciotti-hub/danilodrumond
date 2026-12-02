# Quiz Masterclass Aprenda Filosofia

Página própria do quiz. Ela NÃO altera a página do Danilo.
Fluxo: 6 perguntas → nome + WhatsApp → resultado (filósofo-guia) → botão para
https://aprendafilosofia.com.br/filosofia-uma-nova-forma-de-pensar/ (repassa UTMs e fbclid).

- `index.html`: página do quiz (gerada por `python3 tools/build.py index.html`).
- `tools/tpl/quiz.html` e `tools/tpl/quiz.js`: textos, perguntas e lógica.
- `painel/`: painel de leads (acesso com login).
- Banco: Supabase, tabelas `quiz_filosofia_leads` e `quiz_filosofia_eventos` (o público só insere).
