# Planeja Med 2027 · LP de captura

Aula online, ao vivo e gratuita da RMA Educação (20/12), com Guilherme Oliveira,
Rogério Magalhães e Dr. Domingos Mantelli.

Design: Figma "Sistemas · Clientes" → página **RMA Educação** → seção
"Landing pages · Planeja Med 27 · Dez 2026" (captura desktop 1440 e mobile 390, obrigado).

- `index.html`: página de captura
- `obrigado.html`: confirmação, depois do envio do formulário
- `assets/`: CSS, JS, fontes locais (Poppins, Inter, JetBrains Mono) e fotos em WebP

## Pendências antes de publicar

1. **Envio do formulário**: preencher `data-endpoint` no `<form id="form-inscricao">`
   com a URL do webhook (CRM, Make, Dash etc.). Os dados vão por POST em JSON:
   `nome`, `whatsapp`, `email`, `especialidade`, UTMs da URL e `pagina`.
   Sem endpoint, o formulário só valida e leva para `obrigado.html`.
2. **Link do grupo de WhatsApp**: trocar o `href="#"` do botão `.js-grupo` em `obrigado.html`.
3. **Horário da aula**: o botão "Adicionar à agenda" marca o dia 20/12 inteiro.
   Quando houver horário, ajustar o parâmetro `dates` do link.
4. **Pixel / tags**: nenhum script de rastreamento foi incluído.
