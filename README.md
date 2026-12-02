# Quiz Masterclass Aprenda Filosofia

Funil: quiz de 6 perguntas → captura (nome + WhatsApp) → resultado com filósofo-guia → PV clonada da página original → grupo do WhatsApp.

- `index.html`: página final publicada (gerada).
- `tools/`: blocos da PV original (`sections.json`), quiz (`tpl/quiz.html`, `tpl/quiz.js`) e o montador.

Para editar perguntas/textos: altere `tools/tpl/quiz.js` e rode `python3 tools/assemble.py index.html`.

Leads: Supabase, tabela `quiz_filosofia_leads` (insert-only para o público).
