# Planeja Med 2027 · LP de captura

Aula online, ao vivo e gratuita da RMA Educação (20/12), com Guilherme Oliveira,
Rogério Magalhães e Dr. Domingos Mantelli.

Design: Figma "Sistemas · Clientes" → página **RMA Educação** → seção
"Landing pages · Planeja Med 27 · Dez 2026" (captura desktop 1440 e mobile 390, obrigado).

- `index.html`: página de captura
- `obrigado.html`: confirmação, depois do envio do formulário
- `politica-de-privacidade.html`: aviso de privacidade (LGPD) linkado no formulário e no rodapé
- `assets/js/config.js`: **tudo o que muda por campanha** (webhook, pixel, GA4, grupo, WhatsApp, horário)
- `assets/`: CSS, JS, fontes locais (Poppins, Inter, JetBrains Mono), fotos em WebP e `og.jpg` (prévia de link)

## Pendências antes de anunciar

Preencher em `assets/js/config.js`:

1. **`webhook`**: sem ele, NENHUMA inscrição é guardada (o console avisa). Recebe POST com
   JSON no corpo (`Content-Type: text/plain`): `nome`, `whatsapp`, `whatsapp_digitos`,
   `email`, `especialidade`, UTMs, `fbclid`/`gclid`, `fbp`/`fbc`, `event_id`, `pagina`, `enviado_em`.
   Se o envio falhar, a pessoa vê o erro e pode tentar de novo (não vai para o obrigado).
2. **`pixelId`** (e `ga4Id`, se houver): PageView nas páginas e `Lead` no obrigado, com o
   mesmo `event_id` do webhook, para deduplicar com a API de Conversões.
3. **`grupoWhatsapp`**: enquanto vazio, o botão do grupo fica apagado (ou vai para `whatsappEquipe`).
4. **`horario` e `inicioISO`**: aparecem no selo, no formulário, nos cards, no FAQ e na barra
   do celular; o contador passa a contar horas e minutos e a agenda grava com horário.
5. **`whatsappEquipe`**: liga o "Fale com a equipe" do rodapé e o contato da política.

Conferir com a RMA:

- Números da faixa de prova social (+2.000 médicos e clínicas, +50 mil pessoas), tirados do site do MedGest Pro.
- Razão social, CNPJ e canal do encarregado na política de privacidade (comentário no topo do arquivo).
- Credenciais com número para cada especialista em "Quem conduz" (hoje são descrições genéricas).
- Se a aula terá gravação: se não tiver, vale dizer isso no FAQ.
