# Quiz Masterclass Aprenda Filosofia

Clone fiel da página original (HTML, CSS e scripts) com um quiz na frente.
Fluxo: quiz de 6 perguntas → nome + WhatsApp → resultado (filósofo-guia) → página original completa → grupo do WhatsApp.

- `index.html`: página publicada (gerada).
- `wp-content/`: CSS e scripts originais do WordPress.
- `tools/original.html`: HTML original intacto.
- `tools/tpl/`: quiz (`quiz.html`, `quiz.js`).

Para editar o quiz: altere `tools/tpl/quiz.js` e rode `python3 tools/build.py index.html`.

Leads: Supabase, tabela `quiz_filosofia_leads` (o público só insere).
