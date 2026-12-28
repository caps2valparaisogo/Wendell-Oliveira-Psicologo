/*
================================================================================
REGISTRO DE CÓDIGO-FONTE — PROPRIEDADE INTELECTUAL
Projeto: Site Institucional & Área Clínica — Wendell Oliveira (Psicólogo)
Versão: v3.0 • 27/12/2026 19:07
Autor / Desenvolvedor / Publicador: Fabiano Pereira dos Reis
Empresa / Marca: ® Reis Technologies || AI || — Since 2026
Todos os direitos reservados. Reprodução ou redistribuição sem autorização proibida.
================================================================================
*/
(function () {
  "use strict";

  const IS_CANVAS_PREVIEW = false;
  const WA_BASE = "https://wa.me/5561992992265?text=";
  const ASSET_IMG = (typeof window.__INLINE_IMG__ === "object" && window.__INLINE_IMG__) ? window.__INLINE_IMG__ : {
    hero: "assets/img/foto_recorte.webp",
    sobre: "assets/img/ambiente_recorte_clean.webp",
    boat: "assets/img/serene_boat.webp"
  };
  const FALLBACK_IMG = ASSET_IMG.hero;

  const STORAGE_KEY_PATIENTS = "wo_clinic_patients_v2";
  const STORAGE_KEY_VIDEOS = "wo_clinic_videos_v25";
  const STORAGE_KEY_CONDUTAS = "wo_clinic_condutas_v25";
  const STORAGE_KEY_API = "wo_clinic_gemini_key";
  const STORAGE_KEY_PASS = "wo_clinic_pass_hash_v2";
  const SESSION_KEY_AUTH = "wo_clinic_session_auth";

  const ICONS = {
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    "check": '<path d="M20 6 9 17l-5-5"/>',
    "check-circle": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    "download": '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    "key": '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',
    "lock": '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    "logout": '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    "menu": '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    "message": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    "pause": '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
    "play": '<polygon points="6 3 20 12 6 21 6 3"/>',
    "plus": '<path d="M5 12h14"/><path d="M12 5v14"/>',
    "printer": '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    "shield": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>',
    "sparkles": '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
    "upload": '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    "vol": '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/>',
    "mute": '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
    "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
  };

  function svgIcon(name, size) {
    const s = size || 16;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const DEFAULT_CONDUTAS = [
    { id: "psicoterapia", tag: "Abordagem Clínica", title: "Psicoterapia", desc: "Acompanhamento regular, ético e sigiloso para crianças, adolescentes, adultos, casais e famílias, focado em clareza e autonomia emocional.", waTopic: "psicoterapia", img: ASSET_IMG.hero, isCutout: true, audioSrc: "assets/audio/wendell_conduta_01_psicoterapia.mp3", videoUrl: "", videoNote: "Explicação direta sobre como funcionam as sessões.", script: ["Muita gente acha que a psicoterapia é só para momentos de crise extrema, mas ela é um encontro regular, ético e sigiloso para você se escutar com calma.", "Na sessão, trabalhamos tanto as dores que te trouxeram até aqui quanto os seus recursos, limites e escolhas — com crianças, adolescentes, adultos, casais ou famílias.", "É um espaço construído a dois, no seu ritmo, para que você ganhe clareza e autonomia emocional."] },
    { id: "psicanalise", tag: "Linha Principal", title: "Psicanálise", desc: "Escuta a partir da fala livre, sem roteiros prontos, ajudando a entender sintomas, repetições e escolhas na própria história.", waTopic: "psicanálise", img: ASSET_IMG.boat, isCutout: false, audioSrc: "assets/audio/wendell_conduta_02_psicanalise.mp3", videoUrl: "", videoNote: "Como a escuta psicanalítica funciona na prática.", script: ["Diferente de abordagens cheias de tarefas prontas ou conselhos rápidos, a psicanálise parte da fala livre: você traz dúvidas, sonhos, incômodos ou situações que se repetem.", "A partir de uma escuta atenta e sem julgamentos, vamos percebendo juntos o que está por trás dos sintomas e das repetições na sua história.", "É esse entendimento profundo que abre espaço para escolhas mais livres e para lidar de outro jeito com o sofrimento."] },
    { id: "neuropsicologia", tag: "Pós-graduação", title: "Neuropsicologia", desc: "Olhar estruturado sobre cérebro, comportamento, emoções e aprendizagem — apoiando atenção, memória, organização e desenvolvimento.", waTopic: "neuropsicologia", img: ASSET_IMG.sobre, isCutout: true, audioSrc: "assets/audio/wendell_conduta_03_neuropsicologia.mp3", videoUrl: "", videoNote: "Apoio clínico em atenção, memória, aprendizagem e rotina.", script: ["A neuropsicologia estuda como o funcionamento do cérebro se relaciona com o comportamento, as emoções e a aprendizagem.", "Quando há queixas ligadas à atenção, memória, organização, impulsividade ou dificuldades escolares, esse olhar ajuda a compreender tudo de forma estruturada e cuidadosa.", "O acompanhamento mapeia potencialidades e pontos de apoio, orientando o paciente, a família e a escola quando necessário."] },
    { id: "aba_ah", tag: "Desenvolvimento", title: "ABA e Altas Habilidades", desc: "Fundamentos em ABA para desenvolvimento atípico (TEA/TDAH) e acompanhamento em altas habilidades ou superdotação.", waTopic: "ABA e altas habilidades", img: "https://psicologos.autaris.com.br/wendell-oliveira/img/infantil-800.webp", isCutout: false, audioSrc: "assets/audio/wendell_conduta_04_aba_altas_habilidades.mp3", videoUrl: "", videoNote: "TEA, TDAH e altas habilidades com orientação familiar.", script: ["Atuo também com fundamentos em ABA — Análise do Comportamento Aplicada — e no acompanhamento de crianças e adolescentes com altas habilidades ou superdotação.", "No desenvolvimento atípico, como no espectro autista ou no TDAH, olhamos para comunicação, autonomia e cotidiano com orientação próxima aos pais.", "Nas altas habilidades, acolhemos tanto o potencial elevado quanto os desafios emocionais e sociais dessa vivência."] }
  ];

  const DEFAULT_THEMES = [
    { id: "ansiedade", audioSrc: "assets/audio/wendell_01_ansiedade.mp3", audience: "Todas as idades", title: "Ansiedade", desc: "Quando a preocupação não dá trégua, o corpo fica em alerta e fica difícil descansar.", waTopic: "ansiedade", img: "https://psicologos.autaris.com.br/wendell-oliveira/img/ansiedade-800.webp", videoUrl: "", videoNote: "Áudio curto sobre ansiedade na escuta clínica.", script: ["Se você sente que a sua mente não desliga e o corpo vive em alerta mesmo quando tudo deveria estar calmo, eu sei o quanto isso cansa.", "Na psicanálise, não olhamos para a ansiedade apenas como um sintoma para calar rápido, mas como um sinal de que algo importante pede escuta.", "Na sessão, você tem um espaço reservado, sem julgamentos, para colocar em palavras o que acelera por dentro e encontrar um ritmo mais respirável."] },
    { id: "luto", audioSrc: "assets/audio/wendell_02_luto.mp3", audience: "Todas as idades", title: "Luto e perdas", desc: "Um lugar para falar de quem ou do que se foi, no tempo que essa dor pede.", waTopic: "luto e perdas", img: "https://psicologos.autaris.com.br/wendell-oliveira/img/luto-800.webp", videoUrl: "", videoNote: "Atravessar o luto sem pressa.", script: ["Atravessar uma perda — de alguém querido ou de uma fase importante — muda o peso dos dias.", "A dor do luto não segue calendário. A terapia oferece um lugar seguro para falar da saudade, das lembranças ou do silêncio, no tempo que essa dor pede.", "Elaborar uma perda não é esquecer, mas encontrar um jeito possível de seguir carregando essa história."] },
    { id: "autoestima", audioSrc: "assets/audio/wendell_03_autoestima.mp3", audience: "Todas as idades", title: "Autoestima", desc: "Para olhar com mais clareza para quem você é e confiar nas suas escolhas.", waTopic: "autoestima", img: "https://psicologos.autaris.com.br/wendell-oliveira/img/autoestima-800.webp", videoUrl: "", videoNote: "Sobre autocrítica e construção de confiança.", script: ["Quando a autocrítica fala alto demais, fica difícil confiar nas próprias escolhas e reconhecer o próprio valor.", "Na psicanálise, investigamos de onde vêm essas cobranças antigas e esses olhares que você incorporou como se fossem seus.", "Aos poucos, escutando a sua história, abre-se espaço para se olhar com mais gentileza e sustentar quem você é."] },
    { id: "relacionamentos", audioSrc: "assets/audio/wendell_04_relacionamentos.mp3", audience: "Adultos", title: "Relacionamentos", desc: "Para entender os padrões que se repetem no amor, na família e no trabalho.", waTopic: "relacionamentos", img: "https://psicologos.autaris.com.br/wendell-oliveira/img/relacionamentos_b-800.webp", videoUrl: "", videoNote: "Sobre padrões que se repetem nos vínculos.", script: ["Já teve a sensação de mudar de pessoa ou de cenário, mas viver quase sempre o mesmo tipo de conflito?", "A escuta psicanalítica ajuda a dar luz a essas repetições: entender o que você busca no outro e onde estão os seus limites.", "Quando você compreende o seu lugar nos vínculos, passa a fazer escolhas mais livres e saudáveis."] },
    { id: "depressao", audioSrc: "assets/audio/wendell_05_depressao.mp3", audience: "Todas as idades", title: "Depressão", desc: "Quando falta energia, as coisas perdem a cor e até o dia a dia parece pesado demais.", waTopic: "depressão", img: "https://psicologos.autaris.com.br/wendell-oliveira/img/depressao-800.webp", videoUrl: "", videoNote: "Acolhimento sem cobranças.", script: ["Há momentos em que falta energia até para tarefas simples e o dia a dia parece pesado demais.", "A sessão de psicoterapia é um espaço sem cobranças, onde você não precisa fingir que está tudo bem.", "Juntos, no seu tempo e com cuidado, acolhemos esse esvaziamento para reconstruir sentidos passo a passo."] },
    { id: "burnout", audioSrc: "assets/audio/wendell_06_burnout.mp3", audience: "Adultos", title: "Burnout", desc: "Quando o trabalho consome toda a energia e o descanso já não dá conta do cansaço.", waTopic: "burnout e esgotamento", img: "https://psicologos.autaris.com.br/wendell-oliveira/img/burnout_b-800.webp", videoUrl: "", videoNote: "Sinais de esgotamento e limites no trabalho.", script: ["Quando o trabalho consome toda a energia e nem o fim de semana descansa de verdade, o limite já foi ultrapassado.", "O esgotamento não é falta de capacidade — muitas vezes acontece justamente com quem tenta dar conta de tudo o tempo todo.", "Na terapia, olhamos para sua relação com o trabalho e com a dificuldade de dizer não, reconstruindo limites possíveis."] },
    { id: "infantil", audioSrc: "assets/audio/wendell_07_infantil.mp3", audience: "Crianças", title: "Infantil", desc: "Espaço lúdico para a criança expressar o que sente, com orientação próxima aos pais.", waTopic: "atendimento infantil", img: "https://psicologos.autaris.com.br/wendell-oliveira/img/infantil-800.webp", videoUrl: "", videoNote: "Atendimento lúdico e orientação parental.", script: ["Crianças sentem medo, tristeza e ansiedade como adultos, mas nem sempre conseguem explicar isso em palavras.", "No atendimento infantil, o consultório é um espaço lúdico: por meio de brincadeiras, desenhos e conversa, a criança expressa o que vive.", "O primeiro contato é feito com os pais ou responsáveis, que recebem orientação próxima ao longo de todo o processo."] },
    { id: "casal", audioSrc: "assets/audio/wendell_08_casal.mp3", audience: "Casais", title: "Casal", desc: "Para o casal que quer entender os conflitos que se repetem e voltar a conversar.", waTopic: "terapia de casal", img: "https://psicologos.autaris.com.br/wendell-oliveira/img/casal-800.webp", videoUrl: "", videoNote: "Mediação neutra para destravar o diálogo.", script: ["Quando as discussões começam a se repetir sem saída e o diálogo parece travado, contar com uma escuta neutra faz diferença.", "Na terapia de casal, o objetivo não é apontar culpados, mas criar um espaço seguro onde os dois sejam ouvidos de verdade.", "Assim, vocês entendem o que está por trás dos conflitos e decidem, com clareza, como reconstruir o vínculo."] }
  ];

  const FAQ_DATA = [
    { q: "Como funciona a primeira sessão?", a: "É um encontro direto para você contar o que te trouxe, tirar dúvidas e combinarmos a melhor forma de seguir." },
    { q: "Qual a duração do acompanhamento?", a: "Não existe prazo fixo. Depende da sua demanda e do ritmo que fizer sentido para você." },
    { q: "Como funciona a psicanálise?", a: "Você fala livremente sobre o que quiser. A escuta ajuda a identificar repetições e abrir espaço para escolhas diferentes." },
    { q: "Você atende crianças e adolescentes?", a: "Sim. O primeiro contato é com os pais ou responsáveis, garantindo espaço lúdico para crianças e sigilo para adolescentes." },
    { q: "O que eu falar fica em sigilo?", a: "Sim. O sigilo é um dever ético previsto no Código de Ética Profissional do Psicólogo." }
  ];

  const TEA_INDICATORS = [
    "Dificuldade na reciprocidade socioemocional ou manutenção de diálogo",
    "Contato visual reduzido ou uso atípico de gestos e expressões faciais",
    "Dificuldade em iniciar, manter ou compreender amizades/vínculos",
    "Comportamentos motores ou verbais repetitivos (estereotipias / ecolalia)",
    "Rigidez com rotinas ou sofrimento intenso diante de pequenas mudanças",
    "Interesses altamente restritos e fixos em intensidade ou foco",
    "Hiper ou hiporreatividade sensorial (sons, texturas, luzes, cheiros)",
    "Atraso ou peculiaridades na comunicação verbal / pragmática",
    "Brincadeira simbólica ou imaginativa reduzida (infantil)",
    "Necessidade de orientação parental estruturada no cotidiano"
  ];

  const TDAH_ITEMS = [
    "1. Não presta atenção a detalhes ou comete erros por descuido",
    "2. Dificuldade em manter a atenção em tarefas ou atividades lúdicas",
    "3. Parece não escutar quando lhe dirigem a palavra",
    "4. Não segue instruções até o fim e deixa tarefas inacabadas",
    "5. Dificuldade para organizar tarefas, prazos e atividades",
    "6. Evita ou reluta em tarefas que exigem esforço mental prolongado",
    "7. Perde objetos necessários para tarefas do dia a dia",
    "8. Distrai-se facilmente por estímulos externos",
    "9. Apresenta esquecimentos frequentes em atividades cotidianas",
    "10. Mexe mãos/pés ou se remexe na cadeira com frequência",
    "11. Levanta-se em situações em que deveria permanecer sentado",
    "12. Inquietação motora ou sensação interna constante de agitação",
    "13. Dificuldade para envolver-se em atividades de lazer silenciosamente",
    "14. Age como se estivesse 'a todo vapor' ou 'ligado na tomada'",
    "15. Fala em excesso em diferentes contextos",
    "16. Dá respostas precipitadas antes de a pergunta terminar",
    "17. Dificuldade em aguardar sua vez em filas ou conversas",
    "18. Interrompe ou se intromete em conversas e atividades alheias"
  ];

  const GAD7_ITEMS = [
    "Sentir-se nervoso(a), ansioso(a) ou muito tenso(a)",
    "Não conseguir impedir ou controlar as preocupações",
    "Preocupar-se demais com diversas coisas",
    "Dificuldade para relaxar",
    "Ficar tão agitado(a) que se torna difícil permanecer parado(a)",
    "Ficar facilmente aborrecido(a) ou irritado(a)",
    "Sentir medo como se algo horrível fosse acontecer"
  ];

  const PHQ9_ITEMS = [
    "Pouco interesse ou pouco prazer em fazer as coisas",
    "Sentir-se 'para baixo', deprimido(a) ou sem perspectiva",
    "Dificuldade para pegar no sono, manter o sono ou dormir demais",
    "Sentir-se cansado(a) ou com pouca energia",
    "Falta de apetite ou comer demais",
    "Sentir-se mal consigo mesmo(a) ou achar que falhou",
    "Dificuldade para se concentrar nas coisas",
    "Lentidão para se movimentar/falar ou agitação incomum",
    "Pensamentos de ferir-se ou de que seria melhor não estar aqui"
  ];

  // Auto-clean legacy bloated localStorage entries
  try {
    ["wo_clinic_videos_v2", "wo_clinic_condutas_v24"].forEach((k) => {
      const v = localStorage.getItem(k);
      if (v && v.length > 50000) localStorage.removeItem(k);
    });
  } catch (e) {}

  // State
  let isTherapistMode = false;
  let hubGroup = "condutas"; // "condutas" | "temas"
  let activeCondutaId = "psicoterapia";
  let activeThemeId = "ansiedade";
  let condutasConfig = loadOverrides(STORAGE_KEY_CONDUTAS, DEFAULT_CONDUTAS);
  let themesConfig = loadOverrides(STORAGE_KEY_VIDEOS, DEFAULT_THEMES);
  let patients = loadPatients();
  let activePatientId = patients.length ? patients[0].id : null;
  let lastSyncedPatientId = "__none__";
  let confirmCallback = null;

  function loadOverrides(key, defaults) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const saved = JSON.parse(raw);
        if (Array.isArray(saved)) {
          return defaults.map((d) => {
            const m = saved.find((x) => x && x.id === d.id);
            return m ? { ...d, videoUrl: m.videoUrl || "", videoNote: m.videoNote || d.videoNote } : { ...d };
          });
        }
      }
    } catch (e) {}
    return defaults.map((d) => ({ ...d }));
  }
  function saveOverrides(key, list) {
    try {
      localStorage.setItem(key, JSON.stringify(list.map((i) => ({ id: i.id, videoUrl: i.videoUrl || "", videoNote: i.videoNote || "" }))));
    } catch (e) {}
  }
  function loadPatients() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_PATIENTS);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) { return []; }
  }
  function savePatients() {
    try { localStorage.setItem(STORAGE_KEY_PATIENTS, JSON.stringify(patients)); } catch (e) {}
  }
  function getActivePatient() { return patients.find((p) => p.id === activePatientId) || null; }

  // Toast
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    document.getElementById("toastText").textContent = msg;
    el.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-open"), 2600);
  }

  // Confirm Modal
  function openConfirm(title, msg, onOk) {
    document.getElementById("confirmTitle").textContent = title;
    document.getElementById("confirmMessage").textContent = msg;
    confirmCallback = onOk;
    document.getElementById("confirmModal").classList.remove("hidden");
  }
  function closeConfirm() {
    document.getElementById("confirmModal").classList.add("hidden");
    confirmCallback = null;
  }
  document.getElementById("confirmCancelBtn").addEventListener("click", closeConfirm);
  document.getElementById("confirmBackdrop").addEventListener("click", closeConfirm);
  document.getElementById("confirmOkBtn").addEventListener("click", () => {
    if (confirmCallback) confirmCallback();
    closeConfirm();
  });

  // Creator Modal
  const frModal = document.getElementById("frCreatorModal");
  document.querySelectorAll("[data-open-creator]").forEach((b) => b.addEventListener("click", () => frModal.classList.remove("hidden")));
  document.getElementById("closeCreatorModalBtn").addEventListener("click", () => frModal.classList.add("hidden"));
  document.getElementById("frCreatorBackdrop").addEventListener("click", () => frModal.classList.add("hidden"));

  // Mode Switch
  function setWorkspaceMode(therapist) {
    stopMedia();
    isTherapistMode = therapist;
    document.getElementById("publicView").classList.toggle("hidden", therapist);
    document.getElementById("therapistView").classList.toggle("hidden", !therapist);
    document.getElementById("publicNav").classList.toggle("hidden", therapist);
    document.getElementById("headerAgendarBtn").classList.toggle("hidden", therapist);
    document.getElementById("floatingWa").classList.toggle("hidden", therapist);
    document.getElementById("toggleWorkspaceLabel").textContent = therapist ? "Voltar ao Site" : "Área Clínica";
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (therapist) updateAuthGateUI();
  }
  document.getElementById("toggleWorkspaceBtn").addEventListener("click", () => setWorkspaceMode(!isTherapistMode));
  document.getElementById("footerTherapistBtn").addEventListener("click", () => setWorkspaceMode(true));
  document.getElementById("drawerTherapistBtn").addEventListener("click", () => { setDrawer(false); setWorkspaceMode(true); });
  document.getElementById("brandLink").addEventListener("click", (e) => {
    if (isTherapistMode) { e.preventDefault(); setWorkspaceMode(false); }
  });

  // Drawer
  const mobileDrawer = document.getElementById("mobileDrawer");
  function setDrawer(open) { mobileDrawer.classList.toggle("hidden", !open); }
  document.getElementById("mobileMenuBtn").addEventListener("click", () => setDrawer(true));
  document.getElementById("closeDrawerBtn").addEventListener("click", () => setDrawer(false));
  document.getElementById("mobileBackdrop").addEventListener("click", () => setDrawer(false));
  document.querySelectorAll(".drawer-link").forEach((a) => a.addEventListener("click", () => {
    setDrawer(false);
    if (isTherapistMode) setWorkspaceMode(false);
  }));

  // =========================================================
  // UNIFIED BENTO MEDIA HUB (4 Abordagens + 8 Temas)
  // =========================================================
  let audioEl = null;
  let simTimer = null;
  let muted = false;

  function stopMedia() {
    if (simTimer) { clearInterval(simTimer); simTimer = null; }
    if (audioEl) {
      try { audioEl.pause(); audioEl.removeAttribute("src"); audioEl.load(); } catch (e) {}
      audioEl = null;
    }
  }
  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }
  function parseYouTubeEmbed(url, autoplay) {
    if (!url) return null;
    const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? `https://www.youtube.com/embed/${m[1]}?rel=0${autoplay ? "&autoplay=1" : ""}` : null;
  }

  function renderHub() {
    document.querySelectorAll("[data-hub-group]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.hubGroup === hubGroup);
    });

    const list = hubGroup === "condutas" ? condutasConfig : themesConfig;
    const activeId = hubGroup === "condutas" ? activeCondutaId : activeThemeId;
    const item = list.find((x) => x.id === activeId) || list[0];

    const pillsEl = document.getElementById("hubPills");
    pillsEl.innerHTML = list.map((x) => `
      <button type="button" data-hub-item="${escapeHtml(x.id)}" class="pill-tab ${x.id === item.id ? "is-active" : ""}">${escapeHtml(x.title)}</button>
    `).join("");

    pillsEl.querySelectorAll("[data-hub-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (hubGroup === "condutas") activeCondutaId = btn.dataset.hubItem;
        else activeThemeId = btn.dataset.hubItem;
        renderHub();
      });
    });

    renderHubItem(item);
  }

  function renderHubItem(item) {
    stopMedia();
    document.getElementById("hubTag").textContent = item.tag || item.audience || "Atendimento";
    document.getElementById("hubTitle").textContent = item.title;
    document.getElementById("hubDesc").textContent = item.desc;
    document.getElementById("hubNote").textContent = item.videoNote || "";
    document.getElementById("hubWa").href = WA_BASE + encodeURIComponent(`Olá, Wendell! Vi o conteúdo sobre ${item.waTopic} no seu site e gostaria de agendar.`);

    const stage = document.getElementById("hubStage");
    const yt = parseYouTubeEmbed(item.videoUrl, false);
    const isMp4 = item.videoUrl && /\.(mp4|webm|ogg)(\?.*)?$/i.test(item.videoUrl);

    stage.innerHTML = `
      <img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async" class="${item.isCutout ? "is-cutout" : ""}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';" />
      <div class="player-overlay">
        <button type="button" data-role="play-cover" class="play-circle-btn" aria-label="Ouvir ou assistir ${escapeHtml(item.title)}">
          ${svgIcon("play", 24)}
        </button>
        <strong style="font-size:15px;">${escapeHtml(item.title)}</strong>
        <span style="font-size:12px;color:rgba(255,255,255,0.82);margin-top:4px;">${yt || isMp4 ? "Toque para assistir" : "Toque para ouvir a explicação (acesso livre)"}</span>
      </div>
    `;

    stage.querySelector('[data-role="play-cover"]').addEventListener("click", () => {
      if (yt) {
        stage.innerHTML = `<iframe src="${parseYouTubeEmbed(item.videoUrl, true)}" title="${escapeHtml(item.title)}" style="width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      } else if (isMp4) {
        stage.innerHTML = `<video src="${escapeHtml(item.videoUrl)}" controls autoplay playsinline style="width:100%;height:100%;object-fit:cover;"></video>`;
      } else {
        startAudioPlayer(item, stage);
      }
    });
  }

  function startAudioPlayer(item, stage) {
    stopMedia();
    const lines = (item.script && item.script.length) ? item.script : [item.desc];

    stage.innerHTML = `
      <img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.title)}" data-role="bg" class="${item.isCutout ? "is-cutout" : ""} animate-soft-zoom" onerror="this.onerror=null;this.src='${FALLBACK_IMG}';" />
      <div class="player-active-ui">
        <div class="player-top">
          <span class="player-chip">Wendell Oliveira · ${escapeHtml(item.title)}</span>
          <div class="player-ctrls">
            <button type="button" class="player-ctrl-btn" data-role="pp" aria-label="Pausar ou continuar">${svgIcon("pause", 15)}</button>
            <button type="button" class="player-ctrl-btn" data-role="mute" aria-label="Silenciar">${svgIcon(muted ? "mute" : "vol", 15)}</button>
            <button type="button" class="player-ctrl-btn" data-role="close" aria-label="Fechar">${svgIcon("x", 15)}</button>
          </div>
        </div>
        <div class="player-caption" data-role="cap">“${escapeHtml(lines[0])}”</div>
        <div>
          ${IS_CANVAS_PREVIEW ? '<p style="font-size:11px;color:#93C5FD;text-align:center;margin-bottom:8px;">Preview leve no Canvas · Os 12 áudios MP3 estão em assets/audio/ no pacote ZIP.</p>' : ''}
          <div class="progress-track"><div class="progress-fill" data-role="fill"></div></div>
          <div class="player-meta">
            <span data-role="time">0:00 / 0:30</span>
            <button type="button" class="player-restart" data-role="restart">Ouvir do início</button>
          </div>
        </div>
      </div>
    `;

    const bg = stage.querySelector('[data-role="bg"]');
    const pp = stage.querySelector('[data-role="pp"]');
    const mBtn = stage.querySelector('[data-role="mute"]');
    const cBtn = stage.querySelector('[data-role="close"]');
    const rBtn = stage.querySelector('[data-role="restart"]');
    const fill = stage.querySelector('[data-role="fill"]');
    const timeEl = stage.querySelector('[data-role="time"]');
    const capEl = stage.querySelector('[data-role="cap"]');

    const setUI = (playing) => {
      if (pp) pp.innerHTML = svgIcon(playing ? "pause" : "play", 15);
      if (bg) bg.classList.toggle("animate-paused", !playing);
    };

    cBtn.addEventListener("click", () => renderHubItem(item));

    if (IS_CANVAS_PREVIEW) {
      let elapsed = 0;
      const total = 24;
      let running = true;
      const tick = () => {
        if (!running) return;
        elapsed = Math.min(total, elapsed + 0.25);
        fill.style.width = ((elapsed / total) * 100) + "%";
        timeEl.textContent = `${fmtTime(elapsed)} / ${fmtTime(total)}`;
        const idx = Math.min(lines.length - 1, Math.floor((elapsed / total) * lines.length));
        capEl.textContent = "“" + lines[idx] + "”";
        if (elapsed >= total) { running = false; setUI(false); }
      };
      simTimer = setInterval(tick, 250);
      pp.addEventListener("click", () => { running = !running; if (running && elapsed >= total) elapsed = 0; setUI(running); });
      rBtn.addEventListener("click", () => { elapsed = 0; running = true; setUI(true); tick(); });
      mBtn.addEventListener("click", () => { muted = !muted; mBtn.innerHTML = svgIcon(muted ? "mute" : "vol", 15); });
      return;
    }

    const audio = new Audio();
    audio.preload = "auto";
    audio.src = item.audioSrc;
    audio.muted = muted;
    audioEl = audio;

    audio.addEventListener("timeupdate", () => {
      const dur = (isFinite(audio.duration) && audio.duration > 0) ? audio.duration : 40;
      fill.style.width = Math.min(100, (audio.currentTime / dur) * 100) + "%";
      timeEl.textContent = `${fmtTime(audio.currentTime)} / ${fmtTime(dur)}`;
      const idx = Math.min(lines.length - 1, Math.floor((audio.currentTime / dur) * lines.length));
      capEl.textContent = "“" + lines[idx] + "”";
    });
    audio.addEventListener("ended", () => setUI(false));
    audio.addEventListener("error", () => { setUI(false); showToast("Áudio indisponível neste ambiente."); });

    pp.addEventListener("click", () => {
      if (audio.paused) { audio.play().catch(() => {}); setUI(true); }
      else { audio.pause(); setUI(false); }
    });
    rBtn.addEventListener("click", () => { audio.currentTime = 0; audio.play().catch(() => {}); setUI(true); });
    mBtn.addEventListener("click", () => { muted = !muted; audio.muted = muted; mBtn.innerHTML = svgIcon(muted ? "mute" : "vol", 15); });
    audio.play().catch(() => setUI(false));
  }

  document.querySelectorAll("[data-hub-group]").forEach((btn) => {
    btn.addEventListener("click", () => {
      hubGroup = btn.dataset.hubGroup;
      renderHub();
    });
  });

  // Quick service cards jump directly to the Hub
  document.querySelectorAll("[data-jump-conduta]").forEach((card) => {
    card.addEventListener("click", () => {
      hubGroup = "condutas";
      activeCondutaId = card.dataset.jumpConduta;
      renderHub();
      document.getElementById("hub").scrollIntoView({ behavior: "smooth" });
    });
  });
  document.querySelectorAll("[data-jump-hub]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      hubGroup = el.dataset.jumpHub;
      renderHub();
      document.getElementById("hub").scrollIntoView({ behavior: "smooth" });
    });
  });

  // FAQ
  function renderFaq() {
    const el = document.getElementById("faqList");
    el.innerHTML = FAQ_DATA.map((item, i) => `
      <div class="faq-item" data-open="${i === 0 ? "true" : "false"}">
        <button type="button" class="faq-trigger" aria-expanded="${i === 0 ? "true" : "false"}">
          <span>${escapeHtml(item.q)}</span>
          <span class="faq-icon">${svgIcon("plus", 18)}</span>
        </button>
        <div class="faq-content"><div class="faq-inner"><p>${escapeHtml(item.a)}</p></div></div>
      </div>
    `).join("");
    el.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const open = item.getAttribute("data-open") === "true";
        item.setAttribute("data-open", open ? "false" : "true");
        btn.setAttribute("aria-expanded", open ? "false" : "true");
      });
    });
  }

  // =========================================================
  // THERAPIST AREA (FULL CLINICAL PORTAL)
  // =========================================================
  function switchClinicTab(tab) {
    document.querySelectorAll(".clinic-tab-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.ctab === tab));
    document.querySelectorAll(".clinic-panel").forEach((p) => p.classList.toggle("hidden", p.id !== `panel-${tab}`));
    if (tab === "videos") renderVideoManager();
  }
  document.querySelectorAll(".clinic-tab-btn").forEach((b) => b.addEventListener("click", () => switchClinicTab(b.dataset.ctab)));

  document.querySelectorAll(".eval-tab-btn").forEach((b) => {
    b.addEventListener("click", () => {
      const k = b.dataset.etab;
      document.querySelectorAll(".eval-tab-btn").forEach((x) => x.classList.toggle("is-active", x.dataset.etab === k));
      document.querySelectorAll(".eval-panel").forEach((p) => p.classList.toggle("hidden", p.id !== `epanel-${k}`));
    });
  });

  function formatCpf(v) {
    const d = v.replace(/\D/g, "").slice(0, 11);
    if (d.length <= 3) return d;
    if (d.length <= 6) return `${d.slice(0, 3)}.${d.slice(3)}`;
    if (d.length <= 9) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`;
    return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
  }
  document.getElementById("pfCpf").addEventListener("input", (e) => { e.target.value = formatCpf(e.target.value); });

  function calcAge(dobStr) {
    if (!dobStr) return null;
    const dob = new Date(dobStr + "T00:00:00");
    if (isNaN(dob.getTime())) return null;
    const t = new Date();
    let age = t.getFullYear() - dob.getFullYear();
    const m = t.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && t.getDate() < dob.getDate())) age--;
    return age >= 0 ? age : null;
  }

  document.getElementById("pfNascimento").addEventListener("change", (e) => {
    const age = calcAge(e.target.value);
    const badge = document.getElementById("patientAgeBadge");
    badge.textContent = age !== null ? `${age} anos` : "";
    badge.classList.toggle("hidden", age === null);
  });

  function resetPatientForm() {
    document.getElementById("patientForm").reset();
    document.getElementById("pfId").value = "";
    document.getElementById("patientFormTitle").textContent = "Cadastrar novo paciente";
    document.getElementById("deletePatientBtn").classList.add("hidden");
    document.getElementById("patientAgeBadge").classList.add("hidden");
  }
  function fillPatientForm(p) {
    document.getElementById("pfId").value = p.id;
    document.getElementById("pfNome").value = p.nome || "";
    document.getElementById("pfCpf").value = p.cpf || "";
    document.getElementById("pfNascimento").value = p.nascimento || "";
    document.getElementById("pfTelefone").value = p.telefone || "";
    document.getElementById("pfModalidade").value = p.modalidade || "Presencial (Valparaíso/GO)";
    document.getElementById("pfEndereco").value = p.endereco || "";
    document.getElementById("pfAbordagem").value = p.abordagem || "Psicanálise";
    document.getElementById("pfResponsavel").value = p.responsavel || "";
    document.getElementById("patientFormTitle").textContent = "Editar prontuário";
    document.getElementById("deletePatientBtn").classList.remove("hidden");
    const age = calcAge(p.nascimento);
    const badge = document.getElementById("patientAgeBadge");
    badge.textContent = age !== null ? `${age} anos` : "";
    badge.classList.toggle("hidden", age === null);
  }

  function renderPatientsList() {
    const q = (document.getElementById("patientSearch").value || "").toLowerCase().trim();
    document.getElementById("patientCount").textContent = patients.length;
    const container = document.getElementById("patientListContainer");
    const filtered = patients.filter((p) => (p.nome || "").toLowerCase().includes(q) || (p.cpf || "").toLowerCase().includes(q));
    const active = getActivePatient();
    document.getElementById("activePatientBanner").textContent = active ? `${active.nome} (${active.abordagem || "Psicanálise"})` : "Nenhum selecionado";

    if (!filtered.length) {
      container.innerHTML = `<p class="text-xs muted" style="text-align:center;padding:24px 0;">Nenhum paciente cadastrado. Use o formulário ao lado ou clique em "+ Paciente exemplo".</p>`;
      return;
    }
    container.innerHTML = filtered.map((p) => {
      const age = calcAge(p.nascimento);
      return `
        <button type="button" data-select-patient="${escapeHtml(p.id)}" class="patient-row ${p.id === activePatientId ? "is-active" : ""}">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
            <strong style="font-size:14px;">${escapeHtml(p.nome)}</strong>
            <span style="font-size:11px;opacity:0.8;">${age !== null ? age + " anos" : ""}</span>
          </div>
          <div class="p-sub">CPF: ${escapeHtml(p.cpf)} · ${escapeHtml(p.abordagem)}</div>
          <div class="p-sub">${(p.evolucoes || []).length} evolução(ões)</div>
        </button>
      `;
    }).join("");

    container.querySelectorAll("[data-select-patient]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePatientId = btn.dataset.selectPatient;
        const p = getActivePatient();
        if (p) fillPatientForm(p);
        renderPatientsList();
        syncClinicalPanels(true);
      });
    });
  }

  document.getElementById("patientSearch").addEventListener("input", renderPatientsList);
  document.getElementById("newPatientResetBtn").addEventListener("click", () => {
    activePatientId = null; resetPatientForm(); renderPatientsList(); syncClinicalPanels(true);
  });
  document.getElementById("patientForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("pfId").value || ("pat_" + Date.now());
    const existing = patients.find((p) => p.id === id);
    const rec = {
      id,
      nome: document.getElementById("pfNome").value.trim(),
      cpf: document.getElementById("pfCpf").value.trim(),
      nascimento: document.getElementById("pfNascimento").value,
      telefone: document.getElementById("pfTelefone").value.trim(),
      modalidade: document.getElementById("pfModalidade").value,
      endereco: document.getElementById("pfEndereco").value.trim(),
      abordagem: document.getElementById("pfAbordagem").value,
      responsavel: document.getElementById("pfResponsavel").value.trim(),
      evolucoes: existing ? (existing.evolucoes || []) : [],
      avaliacoes: existing ? (existing.avaliacoes || {}) : {}
    };
    if (existing) patients = patients.map((p) => (p.id === id ? rec : p));
    else patients.unshift(rec);
    activePatientId = id;
    savePatients(); fillPatientForm(rec); renderPatientsList(); syncClinicalPanels(true);
    showToast("Prontuário salvo com sucesso!");
  });

  document.getElementById("deletePatientBtn").addEventListener("click", () => {
    const p = getActivePatient();
    if (!p) return;
    openConfirm("Excluir prontuário", `Deseja remover o prontuário de ${p.nome} e todas as evoluções?`, () => {
      patients = patients.filter((x) => x.id !== p.id);
      activePatientId = patients.length ? patients[0].id : null;
      savePatients();
      if (activePatientId) fillPatientForm(getActivePatient());
      else resetPatientForm();
      renderPatientsList(); syncClinicalPanels(true);
      showToast("Prontuário removido.");
    });
  });

  document.getElementById("loadDemoBtn").addEventListener("click", () => {
    const demoId = "pat_demo_" + Date.now();
    const demo = {
      id: demoId,
      nome: "Lucas Henrique Almeida (Exemplo)",
      cpf: "123.456.789-00",
      nascimento: "1996-05-14",
      telefone: "(61) 99812-3456",
      modalidade: "Presencial (Valparaíso/GO)",
      endereco: "Quadra 12, Lote 04, Etapa A, Valparaíso de Goiás/GO - CEP 72876-000",
      abordagem: "Psicanálise",
      responsavel: "",
      evolucoes: [{
        id: "evo_1", data: "2026-12-15", estado: "Ansioso / Em alerta",
        conteudo: "Paciente relata sobrecarga no trabalho e dificuldade para desligar os pensamentos à noite.",
        intervencao: "Escuta livre com pontuação sobre o significante 'dar conta de tudo'."
      }],
      avaliacoes: { psicanalise: { queixa: "Ansiedade noturna e cansaço.", historia: "Filho mais velho.", repeticoes: "Dificuldade em dizer não.", transferencia: "Colaborativa." } }
    };
    patients.unshift(demo);
    activePatientId = demoId;
    savePatients(); fillPatientForm(demo); renderPatientsList(); syncClinicalPanels(true);
    showToast("Paciente exemplo carregado!");
  });

  // Export / Import JSON
  document.getElementById("exportDbBtn").addEventListener("click", () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      version: "v3.0",
      patients,
      condutasOverrides: condutasConfig.map((c) => ({ id: c.id, videoUrl: c.videoUrl || "", videoNote: c.videoNote || "" })),
      themesOverrides: themesConfig.map((t) => ({ id: t.id, videoUrl: t.videoUrl || "", videoNote: t.videoNote || "" }))
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `prontuarios_wendell_oliveira_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Backup JSON exportado!");
  });

  document.getElementById("importDbInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (Array.isArray(data.patients)) {
          patients = data.patients;
          activePatientId = patients.length ? patients[0].id : null;
          savePatients();
        }
        if (Array.isArray(data.condutasOverrides)) {
          condutasConfig = DEFAULT_CONDUTAS.map((c) => {
            const m = data.condutasOverrides.find((x) => x && x.id === c.id);
            return m ? { ...c, videoUrl: m.videoUrl || "", videoNote: m.videoNote || c.videoNote } : { ...c };
          });
          saveOverrides(STORAGE_KEY_CONDUTAS, condutasConfig);
        }
        const thSrc = Array.isArray(data.themesOverrides) ? data.themesOverrides : (Array.isArray(data.themesConfig) ? data.themesConfig : null);
        if (thSrc) {
          themesConfig = DEFAULT_THEMES.map((t) => {
            const m = thSrc.find((x) => x && x.id === t.id);
            return m ? { ...t, videoUrl: m.videoUrl || "", videoNote: m.videoNote || t.videoNote } : { ...t };
          });
          saveOverrides(STORAGE_KEY_VIDEOS, themesConfig);
        }
        renderPatientsList();
        if (activePatientId) fillPatientForm(getActivePatient());
        syncClinicalPanels(true);
        renderVideoManager();
        renderHub();
        showToast("Backup importado com sucesso!");
      } catch (err) { showToast("Arquivo JSON inválido."); }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  function syncClinicalPanels(force) {
    const p = getActivePatient();
    document.getElementById("evoNoPatient").classList.toggle("hidden", !!p);
    document.getElementById("evoWorkspace").classList.toggle("hidden", !p);
    document.getElementById("evalNoPatient").classList.toggle("hidden", !!p);
    document.getElementById("evalWorkspace").classList.toggle("hidden", !p);
    if (!p) { lastSyncedPatientId = null; return; }
    if (!force && lastSyncedPatientId === p.id) return;
    lastSyncedPatientId = p.id;

    const age = calcAge(p.nascimento);
    document.getElementById("evoPatientSummary").textContent = `${p.nome} · CPF ${p.cpf}${age !== null ? ` · ${age} anos` : ""} · ${p.telefone}`;
    const evos = p.evolucoes || [];
    document.getElementById("evoCountBadge").textContent = `${evos.length} sessão(ões)`;

    const listEl = document.getElementById("evoHistoryList");
    if (!evos.length) {
      listEl.innerHTML = `<p class="text-sm muted" style="text-align:center;padding:24px 0;">Nenhuma evolução registrada ainda.</p>`;
    } else {
      listEl.innerHTML = evos.map((ev) => `
        <article class="evo-item">
          <div style="display:flex;justify-content:space-between;gap:8px;font-size:12px;">
            <strong style="color:var(--accent);">${escapeHtml(ev.data || "Sem data")} · ${escapeHtml(ev.estado || "")}</strong>
            <button type="button" data-del-evo="${escapeHtml(ev.id)}" class="no-print" style="background:none;border:none;color:var(--danger);cursor:pointer;font-weight:600;">Excluir</button>
          </div>
          <p style="font-size:14px;white-space:pre-line;">${escapeHtml(ev.conteudo)}</p>
          ${ev.intervencao ? `<p class="text-xs muted" style="border-top:1px solid var(--line);padding-top:8px;"><strong>Manejo:</strong> ${escapeHtml(ev.intervencao)}</p>` : ""}
        </article>
      `).join("");
      listEl.querySelectorAll("[data-del-evo]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openConfirm("Excluir evolução", "Deseja remover este registro?", () => {
            p.evolucoes = p.evolucoes.filter((x) => x.id !== btn.dataset.delEvo);
            savePatients(); syncClinicalPanels(true); renderPatientsList();
            showToast("Evolução removida.");
          });
        });
      });
    }

    const av = p.avaliacoes || {};
    const pt = av.psicoterapia || {};
    document.getElementById("ptObjetivos").value = pt.objetivos || "";
    document.getElementById("ptContrato").value = pt.contrato || "";
    document.getElementById("ptRecursos").value = pt.recursos || "";
    document.getElementById("ptPlano").value = pt.plano || "";
    const psi = av.psicanalise || {};
    document.getElementById("psiQueixa").value = psi.queixa || "";
    document.getElementById("psiHistoria").value = psi.historia || "";
    document.getElementById("psiRepeticoes").value = psi.repeticoes || "";
    document.getElementById("psiTransferencia").value = psi.transferencia || "";
    renderTea(av.tea || { checked: [], notas: "" });
    renderTdah(av.tdah || {});
    renderHumor(av.humor || { gad: [], phq: [] });
    const neuro = av.neuro || {};
    document.getElementById("neuroExec").value = neuro.exec || "";
    document.getElementById("neuroAba").value = neuro.aba || "";
    document.getElementById("neuroAh").value = neuro.ah || "";
    document.getElementById("neuroTestes").value = neuro.testes || "";
  }

  document.getElementById("efData").value = new Date().toISOString().slice(0, 10);
  document.getElementById("evoForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const p = getActivePatient(); if (!p) return;
    p.evolucoes = p.evolucoes || [];
    p.evolucoes.unshift({
      id: "evo_" + Date.now(),
      data: document.getElementById("efData").value,
      estado: document.getElementById("efEstado").value,
      conteudo: document.getElementById("efConteudo").value.trim(),
      intervencao: document.getElementById("efIntervencao").value.trim()
    });
    savePatients();
    document.getElementById("efConteudo").value = "";
    document.getElementById("efIntervencao").value = "";
    syncClinicalPanels(true); renderPatientsList();
    showToast("Evolução registrada!");
  });
  document.getElementById("printRecordBtn").addEventListener("click", () => window.print());

  document.getElementById("savePsicoterapiaBtn").addEventListener("click", () => {
    const p = getActivePatient(); if (!p) return;
    p.avaliacoes = p.avaliacoes || {};
    p.avaliacoes.psicoterapia = {
      objetivos: document.getElementById("ptObjetivos").value.trim(),
      contrato: document.getElementById("ptContrato").value.trim(),
      recursos: document.getElementById("ptRecursos").value.trim(),
      plano: document.getElementById("ptPlano").value.trim()
    };
    savePatients(); showToast("Ficha de psicoterapia salva!");
  });
  document.getElementById("savePsicanaliseBtn").addEventListener("click", () => {
    const p = getActivePatient(); if (!p) return;
    p.avaliacoes = p.avaliacoes || {};
    p.avaliacoes.psicanalise = {
      queixa: document.getElementById("psiQueixa").value.trim(),
      historia: document.getElementById("psiHistoria").value.trim(),
      repeticoes: document.getElementById("psiRepeticoes").value.trim(),
      transferencia: document.getElementById("psiTransferencia").value.trim()
    };
    savePatients(); showToast("Ficha psicanalítica salva!");
  });

  function renderTea(data) {
    const set = new Set(data.checked || []);
    const box = document.getElementById("teaChecklist");
    box.innerHTML = TEA_INDICATORS.map((label, i) => `
      <label class="check-item"><input type="checkbox" class="tea-check" data-tea-idx="${i}" ${set.has(i) ? "checked" : ""} /><span>${escapeHtml(label)}</span></label>
    `).join("");
    document.getElementById("teaNotas").value = data.notas || "";
    const upd = () => { document.getElementById("teaScoreBadge").textContent = `${box.querySelectorAll(".tea-check:checked").length} / ${TEA_INDICATORS.length} sinais`; };
    box.onchange = upd; upd();
  }
  document.getElementById("saveTeaBtn").addEventListener("click", () => {
    const p = getActivePatient(); if (!p) return;
    p.avaliacoes = p.avaliacoes || {};
    p.avaliacoes.tea = {
      checked: Array.from(document.querySelectorAll(".tea-check:checked")).map((c) => Number(c.dataset.teaIdx)),
      notas: document.getElementById("teaNotas").value.trim()
    };
    savePatients(); showToast("Rastreio TEA salvo!");
  });

  function renderTdah(data) {
    const scores = data.scores || Array(TDAH_ITEMS.length).fill(0);
    const box = document.getElementById("tdahItemsContainer");
    box.innerHTML = TDAH_ITEMS.map((label, i) => `
      <div class="scale-row"><span>${escapeHtml(label)}</span>
        <select class="scale-select tdah-sel"><option value="0" ${scores[i]==0?"selected":""}>0 · Nada</option><option value="1" ${scores[i]==1?"selected":""}>1 · Pouco</option><option value="2" ${scores[i]==2?"selected":""}>2 · Bastante</option><option value="3" ${scores[i]==3?"selected":""}>3 · Demais</option></select>
      </div>
    `).join("");
    const upd = () => {
      const v = Array.from(box.querySelectorAll(".tdah-sel")).map((s) => Number(s.value));
      const d = v.slice(0, 9), h = v.slice(9, 18);
      const dH = d.filter((x) => x >= 2).length, hH = h.filter((x) => x >= 2).length;
      document.getElementById("tdahDesScore").textContent = `${d.reduce((a,b)=>a+b,0)} / 27 (${dH} ≥ 2)`;
      document.getElementById("tdahHipScore").textContent = `${h.reduce((a,b)=>a+b,0)} / 27 (${hH} ≥ 2)`;
      let lbl = "Abaixo do limiar de atenção";
      if (dH >= 6 && hH >= 6) lbl = "Indicador combinado";
      else if (dH >= 6) lbl = "Predomínio Desatenção";
      else if (hH >= 6) lbl = "Predomínio Hiperatividade/Impuls.";
      else if (dH >= 4 || hH >= 4) lbl = "Atenção clínica moderada";
      document.getElementById("tdahSummaryLabel").textContent = lbl;
    };
    box.onchange = upd; upd();
  }
  document.getElementById("saveTdahBtn").addEventListener("click", () => {
    const p = getActivePatient(); if (!p) return;
    p.avaliacoes = p.avaliacoes || {};
    p.avaliacoes.tdah = { scores: Array.from(document.querySelectorAll(".tdah-sel")).map((s) => Number(s.value)), updatedAt: new Date().toISOString().slice(0, 10) };
    savePatients(); showToast("Escala TDAH salva!");
  });

  function renderHumor(data) {
    const gad = data.gad && data.gad.length === GAD7_ITEMS.length ? data.gad : Array(GAD7_ITEMS.length).fill(0);
    const phq = data.phq && data.phq.length === PHQ9_ITEMS.length ? data.phq : Array(PHQ9_ITEMS.length).fill(0);
    const mk = (id, items, vals, cls) => {
      document.getElementById(id).innerHTML = items.map((l, i) => `
        <div class="scale-row"><span>${i + 1}. ${escapeHtml(l)}</span>
          <select class="scale-select ${cls}"><option value="0" ${vals[i]==0?"selected":""}>0</option><option value="1" ${vals[i]==1?"selected":""}>1</option><option value="2" ${vals[i]==2?"selected":""}>2</option><option value="3" ${vals[i]==3?"selected":""}>3</option></select>
        </div>
      `).join("");
    };
    mk("gadContainer", GAD7_ITEMS, gad, "gad-sel");
    mk("phqContainer", PHQ9_ITEMS, phq, "phq-sel");
    const upd = () => {
      const g = Array.from(document.querySelectorAll(".gad-sel")).reduce((a, s) => a + Number(s.value), 0);
      const h = Array.from(document.querySelectorAll(".phq-sel")).reduce((a, s) => a + Number(s.value), 0);
      document.getElementById("gadScoreBadge").textContent = `${g} pts · ${g<=4?"Mínima":g<=9?"Leve":g<=14?"Moderada":"Grave"}`;
      document.getElementById("phqScoreBadge").textContent = `${h} pts · ${h<=4?"Mínimo":h<=9?"Leve":h<=14?"Moderado":h<=19?"Mod. grave":"Grave"}`;
    };
    document.getElementById("epanel-humor").onchange = upd; upd();
  }
  document.getElementById("saveHumorBtn").addEventListener("click", () => {
    const p = getActivePatient(); if (!p) return;
    p.avaliacoes = p.avaliacoes || {};
    p.avaliacoes.humor = {
      gad: Array.from(document.querySelectorAll(".gad-sel")).map((s) => Number(s.value)),
      phq: Array.from(document.querySelectorAll(".phq-sel")).map((s) => Number(s.value))
    };
    savePatients(); showToast("Escalas GAD-7 e PHQ-9 salvas!");
  });
  document.getElementById("saveNeuroBtn").addEventListener("click", () => {
    const p = getActivePatient(); if (!p) return;
    p.avaliacoes = p.avaliacoes || {};
    p.avaliacoes.neuro = {
      exec: document.getElementById("neuroExec").value.trim(),
      aba: document.getElementById("neuroAba").value.trim(),
      ah: document.getElementById("neuroAh").value.trim(),
      testes: document.getElementById("neuroTestes").value.trim()
    };
    savePatients(); showToast("Avaliação neuropsicológica/ABA salva!");
  });

  // AI Assistant
  try {
    const k = localStorage.getItem(STORAGE_KEY_API);
    if (k) document.getElementById("geminiKeyInput").value = k;
  } catch (e) {}
  document.getElementById("geminiKeyInput").addEventListener("change", (e) => {
    try { localStorage.setItem(STORAGE_KEY_API, e.target.value.trim()); } catch (err) {}
  });

  function buildAiDraft(task, p, rawNotes) {
    const hoje = new Date().toLocaleDateString("pt-BR");
    const nome = p ? p.nome : "Paciente (não selecionado)";
    const abordagem = p ? p.abordagem : "Psicanálise";
    const av = (p && p.avaliacoes) || {};
    const teaCount = av.tea && av.tea.checked ? av.tea.checked.length : 0;
    const tdahScores = av.tdah && av.tdah.scores ? av.tdah.scores : [];
    const desH = tdahScores.slice(0, 9).filter((v) => v >= 2).length;
    const hipH = tdahScores.slice(9, 18).filter((v) => v >= 2).length;
    const gadSum = av.humor && av.humor.gad ? av.humor.gad.reduce((a, b) => a + b, 0) : null;
    const phqSum = av.humor && av.humor.phq ? av.humor.phq.reduce((a, b) => a + b, 0) : null;

    if (task === "evolucao") {
      return `EVOLUÇÃO CLÍNICA — ${hoje}\nPaciente: ${nome} | Abordagem: ${abordagem}\n\n1. SÍNTESE\n${rawNotes || "Sessão realizada em ambiente sigiloso, com escuta clínica voltada às questões emergentes."}\n\n2. MANEJO\n- Escuta ativa e sem julgamentos.\n- ${av.psicanalise && av.psicanalise.repeticoes ? "Repetições observadas: " + av.psicanalise.repeticoes : "Abertura para nomear afetos e padrões."}\n\n3. CONTINUIDADE\n- Manter acompanhamento conforme combinado.\n\n[Rascunho auxiliar — revisão exclusiva do psicólogo CRP 01/28380 (DF) / 09/23302 (GO)]`;
    }
    if (task === "formulacao") {
      return `FORMULAÇÃO DE CASO — ${nome} (${hoje})\nAbordagem: ${abordagem}\n• Queixa/Demanda: ${(av.psicanalise && av.psicanalise.queixa) || rawNotes || "Em investigação."}\n• TEA: ${teaCount}/${TEA_INDICATORS.length} sinais | TDAH: ${desH} Desatenção / ${hipH} Hiperativ. (≥2)\n• Escalas: ${gadSum !== null ? `GAD-7=${gadSum}` : "GAD-7 —"} | ${phqSum !== null ? `PHQ-9=${phqSum}` : "PHQ-9 —"}`;
    }
    if (task === "devolutiva") {
      return `DEVOLUTIVA CLÍNICA — ${hoje}\nReferente a: ${nome}\n\nObservações gerais: ${rawNotes || "processo de escuta e compreensão das vivências trazidas."}\nSeguimento: manter acompanhamento regular e orientação familiar quando indicado.`;
    }
    return `FOCOS PARA PRÓXIMA SESSÃO — ${nome}\n1. Retomar temas centrais${rawNotes ? ` (${rawNotes.slice(0, 100)})` : ""}.\n2. Acompanhar impacto no cotidiano.\n3. Revisar metas ou significantes emergentes.`;
  }

  document.getElementById("runAiBtn").addEventListener("click", async () => {
    const task = document.getElementById("aiTaskSelect").value;
    const notes = document.getElementById("aiRawNotes").value.trim();
    const apiKey = document.getElementById("geminiKeyInput").value.trim();
    const p = getActivePatient();
    const out = document.getElementById("aiOutput");
    const lbl = document.getElementById("runAiLabel");
    if (apiKey) {
      lbl.textContent = "Consultando Gemini...";
      try {
        const ctx = buildAiDraft(task, p, notes);
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: `Aprimore este rascunho clínico em português do Brasil sem emitir diagnósticos fechados:\n\n${ctx}` }] }] })
        });
        if (!r.ok) throw new Error("API");
        const d = await r.json();
        out.value = (d && d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts && d.candidates[0].content.parts[0] && d.candidates[0].content.parts[0].text) || ctx;
        showToast("Rascunho gerado com Gemini!");
      } catch (e) {
        out.value = buildAiDraft(task, p, notes);
        showToast("Usado motor clínico local.");
      } finally { lbl.textContent = "Gerar rascunho clínico"; }
    } else {
      out.value = buildAiDraft(task, p, notes);
      showToast("Rascunho gerado!");
    }
  });
  document.getElementById("copyAiBtn").addEventListener("click", () => {
    const t = document.getElementById("aiOutput").value;
    if (!t) return showToast("Gere um rascunho primeiro.");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(t).then(() => showToast("Texto copiado!")).catch(() => {});
    }
  });
  document.getElementById("sendAiToEvoBtn").addEventListener("click", () => {
    const p = getActivePatient(), t = document.getElementById("aiOutput").value.trim();
    if (!p) return showToast("Selecione um paciente.");
    if (!t) return showToast("Gere um rascunho primeiro.");
    p.evolucoes = p.evolucoes || [];
    p.evolucoes.unshift({ id: "evo_" + Date.now(), data: new Date().toISOString().slice(0, 10), estado: "Assistido por IA", conteudo: t, intervencao: "Revisado pelo psicólogo." });
    savePatients(); syncClinicalPanels(true); renderPatientsList();
    showToast("Salvo na Evolução Clínica!");
  });

  // Video Manager (all 12 tabs)
  function renderVideoManager() {
    const grid = document.getElementById("videoManagerGrid");
    const mk = (list, attr, kind) => list.map((x) => `
      <div class="video-mgr-card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-size:14px;">${escapeHtml(x.title)}</strong>
          <span class="badge-soft" style="font-size:11px;">${kind}</span>
        </div>
        <input type="url" data-${attr}-url="${escapeHtml(x.id)}" value="${escapeHtml(x.videoUrl || "")}" placeholder="Link do YouTube ou MP4 (opcional)" class="input" />
        <input type="text" data-${attr}-note="${escapeHtml(x.id)}" value="${escapeHtml(x.videoNote || "")}" placeholder="Legenda curta" class="input" />
      </div>
    `).join("");
    grid.innerHTML = mk(condutasConfig, "cvid", "Abordagem") + mk(themesConfig, "vid", "Tema");
  }
  document.getElementById("saveVideosBtn").addEventListener("click", () => {
    condutasConfig = condutasConfig.map((c) => {
      const u = document.querySelector(`[data-cvid-url="${c.id}"]`), n = document.querySelector(`[data-cvid-note="${c.id}"]`);
      return { ...c, videoUrl: u ? u.value.trim() : c.videoUrl, videoNote: n ? n.value.trim() : c.videoNote };
    });
    themesConfig = themesConfig.map((t) => {
      const u = document.querySelector(`[data-vid-url="${t.id}"]`), n = document.querySelector(`[data-vid-note="${t.id}"]`);
      return { ...t, videoUrl: u ? u.value.trim() : t.videoUrl, videoNote: n ? n.value.trim() : t.videoNote };
    });
    saveOverrides(STORAGE_KEY_CONDUTAS, condutasConfig);
    saveOverrides(STORAGE_KEY_VIDEOS, themesConfig);
    renderHub();
    showToast("Vídeos atualizados no site!");
  });

  // Auth
  const SESSION_TIMEOUT_MS = 30 * 60 * 1000;
  let lastActivityAt = Date.now();
  function simpleHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return "h_" + (h >>> 0).toString(16);
  }
  function getStoredPassHash() {
    try { return localStorage.getItem(STORAGE_KEY_PASS) || simpleHash("wendell2026"); } catch (e) { return simpleHash("wendell2026"); }
  }
  function isSessionUnlocked() {
    try { return sessionStorage.getItem(SESSION_KEY_AUTH) === "1"; } catch (e) { return false; }
  }
  function setSessionUnlocked(on) {
    try { if (on) sessionStorage.setItem(SESSION_KEY_AUTH, "1"); else sessionStorage.removeItem(SESSION_KEY_AUTH); } catch (e) {}
    lastActivityAt = Date.now();
    updateAuthGateUI();
  }
  function updateAuthGateUI() {
    const ok = isSessionUnlocked();
    document.getElementById("therapistLoginGate").classList.toggle("hidden", ok);
    document.getElementById("therapistPrivateContent").classList.toggle("hidden", !ok);
    if (ok && isTherapistMode) {
      renderPatientsList();
      if (activePatientId) fillPatientForm(getActivePatient());
      syncClinicalPanels(false);
    }
  }
  document.getElementById("therapistLoginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("loginError");
    if (simpleHash(document.getElementById("loginPass").value) === getStoredPassHash()) {
      err.classList.add("hidden"); document.getElementById("loginPass").value = "";
      setSessionUnlocked(true); showToast("Sessão clínica desbloqueada.");
    } else {
      err.textContent = "Senha incorreta (padrão inicial: wendell2026)."; err.classList.remove("hidden");
    }
  });
  document.getElementById("backToPublicFromLogin").addEventListener("click", () => setWorkspaceMode(false));
  document.getElementById("lockSessionBtn").addEventListener("click", () => { setSessionUnlocked(false); showToast("Sessão bloqueada."); });

  const passModal = document.getElementById("passwordModal");
  document.getElementById("openChangePassBtn").addEventListener("click", () => passModal.classList.remove("hidden"));
  document.getElementById("cancelPassBtn").addEventListener("click", () => passModal.classList.add("hidden"));
  document.getElementById("passwordBackdrop").addEventListener("click", () => passModal.classList.add("hidden"));
  document.getElementById("changePasswordForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("changePassError");
    const oldP = document.getElementById("oldPassInput").value, newP = document.getElementById("newPassInput").value;
    if (simpleHash(oldP) !== getStoredPassHash()) { err.textContent = "Senha atual incorreta."; err.classList.remove("hidden"); return; }
    if (newP.length < 6) { err.textContent = "Mínimo de 6 caracteres."; err.classList.remove("hidden"); return; }
    try { localStorage.setItem(STORAGE_KEY_PASS, simpleHash(newP)); } catch (ex) {}
    passModal.classList.add("hidden");
    document.getElementById("changePasswordForm").reset();
    err.classList.add("hidden");
    showToast("Senha alterada!");
  });

  // Throttled inactivity tracker
  const bump = () => { if (isTherapistMode && isSessionUnlocked() && Date.now() - lastActivityAt > 5000) lastActivityAt = Date.now(); };
  ["click", "keydown", "touchstart"].forEach((ev) => document.addEventListener(ev, bump, { passive: true }));
  setInterval(() => {
    if (isTherapistMode && isSessionUnlocked() && Date.now() - lastActivityAt > SESSION_TIMEOUT_MS) {
      setSessionUnlocked(false); showToast("Sessão bloqueada por inatividade.");
    }
  }, 60000);
  document.addEventListener("visibilitychange", () => { if (document.hidden && audioEl && !audioEl.paused) audioEl.pause(); });

  // Hydrate static icons
  document.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = svgIcon(el.dataset.icon, Number(el.dataset.size || 16));
  });

  // Init
  renderHub();
  renderFaq();
})();
