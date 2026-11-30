(() => {
  "use strict";

  /*
   * Fontes reais por matéria. Cada aula abre um trecho diferente da fonte
   * pública, em vez de exibir um card animado que finge ser uma videoaula.
   * Os IDs são os vídeos que já faziam parte do catálogo do CODA e foram
   * conferidos por título antes de serem usados nesta versão.
   */
  const sourceByCourse = {
    html: { id: "UB1O30fR-EE", step: 420, title: "HTML Crash Course For Absolute Beginners" },
    css: { id: "1PnVor36_40", step: 160, title: "Learn CSS in 20 Minutes" },
    javascript: { id: "W6NZfCO5SIk", step: 420, title: "JavaScript Tutorial" },
    typescript: { id: "BwuLxPH8IDs", step: 420, title: "TypeScript Course for Beginners" },
    python: { id: "kqtD5dpn9C8", step: 420, title: "Python for Beginners" },
    c: { id: "KJgsSFOSQv0", step: 600, title: "C Programming Tutorial for Beginners" },
    cplus: { id: "vLnPwxZdW4Y", step: 600, title: "C++ Tutorial for Beginners - Full Course" },
    cpp: { id: "ZzaPdXTrSb8", step: 420, title: "C++ Tutorial for Beginners - Learn C++ in 1 Hour" },
    csharp: { id: "GhQdlIFylQ8", step: 600, title: "C# Tutorial - Full Course for Beginners" },
    java: { id: "eIrMbAQSU34", step: 600, title: "Java Tutorial" },
    react: { id: "SqcY0GlETPk", step: 420, title: "React Tutorial for Beginners" },
    reactnative: { id: "0-S5a0eXPoc", step: 420, title: "React Native Tutorial for Beginners" },
    esp32: { id: "xPlN_Tk3VLQ", step: 420, title: "ESP32 / MicroPython" },
    sql: { id: "HXV3zeQKqGY", step: 600, title: "SQL Tutorial - Full Database Course for Beginners" }
  };

  function get(courseId, lessonIndex, mode = "short") {
    const source = sourceByCourse[courseId] || sourceByCourse.html;
    const lesson = Math.max(0, Math.min(6, Number(lessonIndex) || 0));
    const short = mode !== "full";
    const start = short ? lesson * source.step : 0;
    return {
      id: source.id,
      start,
      end: short ? start + Math.max(100, source.step - 20) : null,
      title: source.title,
      label: short ? "TRECHO REAL • VIDEOAULA" : "VIDEOAULA COMPLETA",
      duration: short ? Math.round(Math.max(2, (source.step - 20) / 60)) : null
    };
  }

  const shorts = [
  {
    "id": "kb0Af7dzCTs",
    "title": "O que significa “this” em JavaScript?",
    "creator": "Visual Studio Code",
    "courseId": "javascript",
    "category": "Web",
    "lessonIndex": 0,
    "minutes": 1,
    "description": "Um conceito essencial do JavaScript explicado em formato curto."
  },
  {
    "id": "YpNO-XUneKs",
    "title": "O que é React?",
    "creator": "Hashtag Programação",
    "courseId": "react",
    "category": "Aplicações",
    "lessonIndex": 0,
    "minutes": 1,
    "description": "Introdução rápida ao React e à construção de interfaces."
  },
  {
    "id": "ceOKzAQhPbA",
    "title": "O que é Python?",
    "creator": "Programming with Harsh",
    "courseId": "python",
    "category": "Sistemas",
    "lessonIndex": 0,
    "minutes": 1,
    "description": "Apresentação da linguagem Python com um exemplo simples."
  },
  {
    "id": "a_eRT6agxiY",
    "title": "Seu primeiro programa em Python",
    "creator": "GOO Coding Academy",
    "courseId": "python",
    "category": "Sistemas",
    "lessonIndex": 0,
    "minutes": 1,
    "description": "Primeiros passos para escrever e executar um programa Python."
  },
  {
    "id": "VeTiqM7s28Q",
    "title": "Como criar tabelas no SQL",
    "creator": "Hashtag Programação",
    "courseId": "sql",
    "category": "Sistemas",
    "lessonIndex": 0,
    "minutes": 1,
    "description": "Uma introdução prática à criação de tabelas em bancos de dados."
  },
  {
    "id": "SUqAMIXDUm8",
    "title": "Testando o código em produção",
    "creator": "DevMedia",
    "courseId": "javascript",
    "category": "Web",
    "lessonIndex": 0,
    "minutes": 1,
    "description": "Um vídeo curto sobre testes e cuidados ao publicar software."
  },
  {
    "id": "IjqSSyjrWPA",
    "title": "Formulário de login com HTML e CSS",
    "creator": "CodeByGaurav",
    "courseId": "html",
    "category": "Web",
    "lessonIndex": 0,
    "minutes": 1,
    "description": "Demonstração visual de uma interface de login feita com HTML e CSS."
  },
  {
    "id": "1fnFWUiF8Dc",
    "title": "Botão moderno com animação em CSS",
    "creator": "CodeByGaurav",
    "courseId": "css",
    "category": "Web",
    "lessonIndex": 0,
    "minutes": 1,
    "description": "Exemplo de botão e efeito de interação com CSS."
  },
  {
    "id": "biwGXZjoJw0",
    "title": "Ícones sociais com tooltip em CSS",
    "creator": "CodeByGaurav",
    "courseId": "css",
    "category": "Web",
    "lessonIndex": 0,
    "minutes": 1,
    "description": "Demonstração de ícones e dicas visuais em uma interface web."
  },
  {
    "id": "RuHGSM666jk",
    "title": "Git e GitHub explicados em 90 segundos",
    "creator": "mouhebDev",
    "courseId": "javascript",
    "category": "Web",
    "lessonIndex": 0,
    "minutes": 2,
    "description": "Resumo de commits, branches, GitHub e pull requests."
  },
  {
    "id": "7K7c-qqy0M8",
    "title": "Robótica com Arduino e ESP32 em um minuto",
    "creator": "ADAL ARAUJO",
    "courseId": "esp32",
    "category": "Hardware",
    "lessonIndex": 0,
    "minutes": 1,
    "description": "Uma introdução curta a projetos de robótica, Arduino e ESP32."
  },
  {
    "id": "uIrZgHqpMmI",
    "title": "Como piscar um LED com ESP32",
    "creator": "TechTadka360",
    "courseId": "esp32",
    "category": "Hardware",
    "lessonIndex": 0,
    "minutes": 1,
    "description": "Exemplo rápido de programação do ESP32 para controlar um LED."
  }
];

  window.CodaLessonVideos = { get, sourceByCourse, shorts };
})();
