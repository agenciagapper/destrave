/* ==========================================================================
   Planeja Med 2027 · CONFIGURAÇÃO
   Tudo o que muda de campanha para campanha fica aqui. Campo vazio = a
   página funciona sem aquilo (nada quebra, só não aparece ou não envia).
   ========================================================================== */
window.PM_CONFIG = {

  /* Para onde vão as inscrições: cenário do Make "RMA | Planeja Med 2027 · LP → Planilha"
     (time Tráfego), que grava na planilha "RMA | Planeja MED 2027". Recebe POST como
     formulário (nome, whatsapp, email, especialidade, UTMs, event_id…).
     VAZIO = NENHUM LEAD É GUARDADO. */
  webhook: 'https://hook.us1.make.com/3lttfamv9sgpwsbhbojetblpdrhw4oje',

  /* Meta Pixel (só os números) e Google Analytics 4 (G-XXXXXXX).
     Com o pixel: PageView nas duas páginas e Lead na página de obrigado,
     com event_id igual ao enviado no webhook (para a API de Conversões). */
  pixelId: '',
  ga4Id: '',

  /* Convite do grupo de WhatsApp da aula (https://chat.whatsapp.com/…).
     Vazio: o botão do obrigado manda para o WhatsApp da equipe, se houver. */
  grupoWhatsapp: 'https://chat.whatsapp.com/FqBVO2krSXrBgQfPWNVOdP?s=sw&p=i&mlu=4&ilr=4&iam=2',

  /* WhatsApp da equipe RMA, formato internacional só com dígitos
     (ex.: 5511999999999). Aparece no rodapé e na política de privacidade. */
  whatsappEquipe: '',

  /* Início da aula. Sem horário confirmado, deixar horario vazio: a página
     mostra só "domingo, 20/12" e o contador conta dias. */
  data: '2026-12-20',
  horario: '',          // ex.: '19h' ou '19h30'
  inicioISO: '',        // ex.: '2026-12-20T19:00:00-03:00' (liga o contador completo)
  duracaoHoras: 2,      // usado só no evento da agenda

  obrigado: 'obrigado.html'
};
