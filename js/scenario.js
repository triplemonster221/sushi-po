const createState = ({
  key,
  showStatus = false,
  messages,
  options = [],
  requiresInput = false,
  next = null,
  autoNext = false,
  actionRedirect = false,
  video = null,
  fields = [],
  optionsClass = "",
}) => {
  if (!Array.isArray(fields)) {
    console.error(
      `Ошибка: поля для состояния ${key} должны быть массивом, но получено:`,
      fields
    );
    fields = [];
  }

  return {
    key,
    showStatus,
    messages,
    options,
    requiresInput,
    next,
    autoNext,
    actionRedirect,
    video,
    fields,
    optionsClass,
  };
};

const createOption = (label, value, next, optionsClass) => ({
  label,
  value,
  next,
  optionsClass,
});

const chatScenario = (() => {
  const states = {};

  const addState = (stateConfig) => {
    const state = createState(stateConfig);

    if (!state.fields) {
      if (state.key === "feedback" || "qusetion") {
        state.fields = ["name", "phone", "question", "city"];
      } else if (state.key === "city") {
        state.fields = ["city"];
      } else if (state.key === "question") {
        state.fields = ["question"];
      }
    }

    states[state.key] = state;
  };

  addState({
    key: "start",
    messages: [
      {
        type: "text",
        value:
          "<strong>Добрый день! Меня зовут Медина и я виртуальный консультант франшизы «Sushi-Po».</strong>  Буду рада ответить на ваши вопросы! 🍴",
      },
      {
        type: "text",
        value: `<strong>Sushi-Po</strong> — гастрономический бренд, который <strong>с 2016 года объединяет вкусы Азии и Европы в Актобе</strong>  <br><br>
        <strong>С франшизой Sushi-Po</strong> вы получаете готовую, проверенную модель, которая запускается без лишних рисков и работает по чётким стандартам: <br><br>
        <span class="chat-list-item noMargin">полный пакет юридической и операционной документации; </span> 
        <span class="chat-list-item noMargin">технологические карты и отлаженные процессы; </span> 
        <span class="chat-list-item noMargin">подробные инструкции по продажам и сервису; </span> 
        <span class="chat-list-item noMargin">обучение собственника и команды; </span> 
        <span class="chat-list-item noMargin">сопровождение на каждом этапе, включая личный выезд команды на запуск точки </span> <br> 
        Мы не просто передаём бренд — <strong>мы передаём технологию построения прибыльного ресторана с доставкой,</strong>  который даёт стабильный доход и остаётся актуальным в долгосрочной перспективе`,
      },
      {
        type: "text",
        value: `<strong>Выберите, что вас интересует?</strong>`,
      },
    ],
    options: [
      createOption(
        "Чем вы отличаетесь  от конкурентов?",
        "support",
        "support",
        "start"
      ),
      createOption(
        "В каких форматах может работать бизнес?",
        "format",
        "format",
        "start"
      ),
      createOption(
        "Какие инвестиции   нужны для старта?",
        "invest",
        "invest",
        "start"
      ),
      createOption(
        "Насколько актуально запускать  бизнес в этой нише?",
        "bisenes",
        "bisenes",
        "start"
      ),
      createOption(
        "Как будет формироваться моя прибыль  и сколько я буду зарабатывать?",
        "pay",
        "pay",
        "start"
      ),
      createOption(
        "Из каких этапов будет состоять  открытие?",
        "open",
        "open",
        "start"
      ),
      createOption("Хочу задать свой вопрос", "question", "question", "start"),
    ],
    optionsClass: "response-options--main",
    video: "videos/start.mp4",
  });

  addState({
    key: "support",
    messages: [
      {
        type: "text",
        value: `
          <strong>Мы отличаемся тем, что строим бизнес на реальных результатах:</strong> <br><br>
          <span class="chat-list-item noMargin"> 44 000+ живых подписчиков в Instagram — сильный бренд и стабильный спрос</span>
          <span class="chat-list-item noMargin"> 9 лет на рынке — проверенная модель, работающая в долгую</span>
          <span class="chat-list-item noMargin">Доступные цены при высоком качестве: наборы от 6 000–6 100 тенге </span>
          <span class="chat-list-item noMargin">Форматы на выбор: кафе, самовывоз, доставка через Яндекс Еда и собственная доставка </span>
          <span class="chat-list-item noMargin">Быстрая доставка — до 60 минут </span>
          <span class="chat-list-item noMargin">Рейтинг 4.8 в 2ГИС и 200+ положительных отзывов </span>
          <span class="chat-list-item noMargin">30+ сотрудников — профессиональная команда </span>
          <span class="chat-list-item noMargin">Возврат гостей — до 85%, что обеспечивает стабильную прибыль </span>
        `,
      },
      {
        type: "text",
        value: `
          <strong>Хотите получить подробную презентацию франшизы <br> и познакомиться с нашим брендом?</strong> 
        `,
      },
    ],
    options: [
      createOption("Да", "yes", "contactOptions"),
      createOption("Нет", "no", "questionFranchise"),
    ],
  });

  //----------------------------

  addState({
    key: "format",
    messages: [
      {
        type: "text",
        value: `
          <strong>Мы работаем в двух форматах:</strong> <br><br>
          <strong>1. Полноформатный ресторан с доставкой</strong> <br>
          Полноценная посадочная зона, полный ассортимент меню, высокий средний чек и стабильный трафик. <br><br>

          <strong>2. Доставка и самовывоз</strong><br>
          Минимальные инвестиции, оперативный запуск и максимальная эффективность за счёт упрощённой модели
        `,
      },
      {
        type: "text",
        value: `
           <strong>Хотите получить подробное описание форматов с фин.моделью для каждого?</strong> 
        `,
      },
    ],
    options: [
      createOption("Да", "yes", "contactOptions2"),
      createOption("Нет", "no", "questionFranchise2"),
    ],
  });

  //----------------------------

  addState({
    key: "invest",
    messages: [
      {
        type: "text",
        value: `
          <strong>Инвестиции для старта франшизы Sushi-Po</strong> <br><br>
          <span class="chat-list-item "> <strong>Паушальный взнос:</strong> от 4 500 000 тенге </span> 
          <span class="chat-list-item "> <strong>Общие инвестиции:</strong> от 9 000 000 тенге </span> 
          <span class="chat-list-item "> <strong>Окупаемость: до 10 месяцев</strong> </span> 
          <span class="chat-list-item "> <strong>Роялти:</strong>  4% от оборота </span> 
        `,
      },
      {
        type: "text",
        value: `
           Эти цифры включают все необходимые расходы на запуск и организацию работы бизнеса, позволяя партнёрам начать с оптимальной эффективностью и прозрачной финансовой моделью.
        `,
      },
      {
        type: "text",
        value: `
          <strong>Хотите получить образец договора сотрудничества и фин.модель, где подробно описаны все инвестиции?</strong> 
        `,
      },
    ],
    options: [
      createOption("Да", "yes", "contactOptions3"),
      createOption("Нет", "no", "responseChoice"),
    ],
  });

  //----------------------------

  addState({
    key: "bisenes",
    messages: [
      {
        type: "text",
        value: `
          <strong>Мы выделили три основных фактора:</strong>  <br><br>
          <span class="chat-list-item chat-list-item-2"> <strong>Рост рынка:</strong>  оборот в 2024 г. — <strong>1 420–1 456 млрд тенге,</strong>  рост <strong>12–15%</strong>  в сопоставимых ценах. </span> 
          <span class="chat-list-item chat-list-item-2"> <strong>Онлайн‑доставка и цифровизация:</strong>  рынок доставки еды в Казахстане прогнозирует рост <strong>более 20% в 2025 г.,</strong>  активно внедряются мобильные приложения и технологии персонализации сервиса. </span> 
          <span class="chat-list-item chat-list-item-2"> <strong>Рост доходов и урбанизация:</strong>  доходы населения увеличились на <strong>8–10% в 2024 г.,</strong>  городская плотность растёт, что стимулирует посещаемость кафе и ресторанов. </span> 

        `,
      },
      {
        type: "text",
        value: `
          <strong>Хотите получить бесплатную онлайн-консультацию, где мы подробно расскажем вам о потенциале развития бизнеса в вашу собственную сеть?</strong> 
        `,
      },
    ],
    options: [
      createOption("Да", "yes", "contactOptions4"),
      createOption("Нет", "no", "questionFranchise4"),
    ],
  });

  //----------------------------

  addState({
    key: "pay",
    messages: [
      {
        type: "text",
        value: `
          Ваша чистая прибыль составит от 2 000 000 тенге в месяц сразу после открытия, при этом бизнес не зависит от сезонности — доход стабильный на протяжении всего года. Средний чек клиентов варьируется от 3 000 до 8 000 тенге, что позволяет сочетать высокий оборот с постоянной посещаемостью и прогнозируемой рентабельностью.
        `,
      },
      {
        type: "text",
        value: `
          <strong>Хотите получить фин.модель, где подробно расписан план выхода на чистую прибыль и дальнейшее развитие?</strong> 
        `,
      },
    ],
    options: [
      createOption("Да", "yes", "contactOptions5"),
      createOption("Нет", "no", "responseChoice5"),
    ],
  });

  //----------------------------

  addState({
    key: "open",
    messages: [
      {
        type: "text",
        value: `
          <strong>Этапы открытия бизнеса по франшизе Sushi-Po:</strong> <br><br>
          1. <strong>Регистрация бизнеса –</strong>  мы даём рекомендации по выбору формы регистрации, налогообложения и открытию расчётного счёта. <br><br>
          2. <strong>Поиск и ремонт помещения –</strong>  подробные инструкции по выбору подходящего помещения и его оснащению. <br><br>
          3. <strong>Подбор и обучение персонала –</strong>  обучение собственника и ключевой команды до 10 дней, включая продажи, обслуживание и работу с CRM; выезд на обучение управленца (5 дней) и шеф-повара (до 10 дней). <br><br>
          4. <strong>Закуп продуктов питания –</strong>  контакты проверенных сертифицированных поставщиков и инструкции по заказу по технологическим картам. <br><br>
          5. <strong>Запуск рекламы –</strong>  мы настраиваем маркетинг до открытия за свой счёт и передаём инструкции для привлечения клиентов. <br><br>
          6. <strong>Праздничное открытие –</strong>  уже через 40 дней мы приезжаем и полностью контролируем запуск заведения.
        `,
      },
      {
        type: "text",
        value: `
          <strong>Команда лично выезжает на открытие франшизы, полностью берёт процесс под свой контроль и обеспечивает безупречный старт: от финальной подготовки до уверенного выхода точки на первые продажи. </strong> 
        `,
      },
      {
        type: "text",
        value: `
          <strong>Хотите ознакомиться с реальными кейсами запуска ресторанов наших партнеров?</strong> 
        `,
      },
    ],
    options: [
      createOption("Да", "yes", "contactOptions6"),
      createOption("Нет", "no", "questionFranchise6"),
    ],
  });

  //----------------------------

  addState({
    key: "question",
    messages: [
      {
        type: "text",
        value: "Что вас интересует?",
      },
    ],
    fields: ["question"],
    requiresInput: true,
    next: "contactOptions7",
  });

  //social========================================================================================

  addState({
    key: "contactOptions",
    messages: [
      {
        type: "text",
        value: "Где мы можем с вами связаться?",
      },
    ],
    options: [
      createOption("Telegram", "telegram", "phone"),
      createOption("WhatsApp", "whatsapp", "phone"),
    ],
  });

  addState({
    key: "contactOptions2",
    messages: [
      {
        type: "text",
        value: "Где мы можем с вами связаться?",
      },
    ],
    options: [
      createOption("Telegram", "telegram", "phone2"),
      createOption("WhatsApp", "whatsapp", "phone2"),
    ],
  });

  addState({
    key: "contactOptions3",
    messages: [
      {
        type: "text",
        value: "Где мы можем с вами связаться?",
      },
    ],
    options: [
      createOption("Telegram", "telegram", "phone3"),
      createOption("WhatsApp", "whatsapp", "phone3"),
    ],
  });

  addState({
    key: "contactOptions4",
    messages: [
      {
        type: "text",
        value: "Где мы можем с вами связаться?",
      },
    ],
    options: [
      createOption("Telegram", "telegram", "phone4"),
      createOption("WhatsApp", "whatsapp", "phone4"),
    ],
  });

  addState({
    key: "contactOptions5",
    messages: [
      {
        type: "text",
        value: "Где мы можем с вами связаться?",
      },
    ],
    options: [
      createOption("Telegram", "telegram", "phone5"),
      createOption("WhatsApp", "whatsapp", "phone5"),
    ],
  });

  addState({
    key: "contactOptions6",
    messages: [
      {
        type: "text",
        value: "Где мы можем с вами связаться?",
      },
    ],
    options: [
      createOption("Telegram", "telegram", "phone6"),
      createOption("WhatsApp", "whatsapp", "phone6"),
    ],
  });

  addState({
    key: "contactOptions7",
    messages: [
      {
        type: "text",
        value:
          "Мы передали ваш вопрос менеджеру и он уже готов связаться с вами, чтобы ответить на него лично. Где вам удобнее связаться?",
      },
    ],
    options: [
      createOption("Telegram", "telegram", "phone7"),
      createOption("WhatsApp", "whatsapp", "phone7"),
    ],
  });

  //phones========================================================================================

  addState({
    key: "phone",
    messages: [
      {
        type: "text",
        value: "Оставьте ваш номер телефона 😉",
      },
    ],
    requiresInput: true,
    fields: ["phone"],
    next: "name",
  });

  addState({
    key: "phone2",
    messages: [
      {
        type: "text",
        value: "Оставьте ваш номер телефона 😉",
      },
    ],
    requiresInput: true,
    fields: ["phone"],
    next: "name2",
  });

  addState({
    key: "phone3",
    messages: [
      {
        type: "text",
        value: "Оставьте ваш номер телефона 😉",
      },
    ],
    requiresInput: true,
    fields: ["phone"],
    next: "name3",
  });

  addState({
    key: "phone4",
    messages: [
      {
        type: "text",
        value: "Оставьте ваш номер телефона 😉",
      },
    ],
    requiresInput: true,
    fields: ["phone"],
    next: "name4",
  });

  addState({
    key: "phone5",
    messages: [
      {
        type: "text",
        value: "Оставьте ваш номер телефона 😉",
      },
    ],
    requiresInput: true,
    fields: ["phone"],
    next: "name5",
  });

  addState({
    key: "phone6",
    messages: [
      {
        type: "text",
        value: "Оставьте ваш номер телефона 😉",
      },
    ],
    requiresInput: true,
    fields: ["phone"],
    next: "name6",
  });

  addState({
    key: "phone7",
    messages: [
      {
        type: "text",
        value: "Оставьте ваш номер телефона 😉",
      },
    ],
    requiresInput: true,
    fields: ["phone"],
    next: "responseChoice2",
  });

  //names========================================================================================

  addState({
    key: "name",
    messages: [
      {
        type: "text",
        value: "Как мы можем к вам обращаться?",
      },
    ],
    requiresInput: true,
    fields: ["name"],
    next: "end",
  });

  addState({
    key: "name2",
    messages: [
      {
        type: "text",
        value: "Как мы можем к вам обращаться?",
      },
    ],
    requiresInput: true,
    fields: ["name"],
    next: "end2",
  });

  addState({
    key: "name3",
    messages: [
      {
        type: "text",
        value: "Как мы можем к вам обращаться?",
      },
    ],
    requiresInput: true,
    fields: ["name"],
    next: "end3",
  });

  addState({
    key: "name4",
    messages: [
      {
        type: "text",
        value: "Как мы можем к вам обращаться?",
      },
    ],
    requiresInput: true,
    fields: ["name"],
    next: "end4",
  });

  addState({
    key: "name5",
    messages: [
      {
        type: "text",
        value: "Как мы можем к вам обращаться?",
      },
    ],
    requiresInput: true,
    fields: ["name"],
    next: "end5",
  });

  addState({
    key: "name6",
    messages: [
      {
        type: "text",
        value: "Как мы можем к вам обращаться?",
      },
    ],
    requiresInput: true,
    fields: ["name"],
    next: "end6",
  });

  addState({
    key: "name7",
    messages: [
      {
        type: "text",
        value: "Как мы можем к вам обращаться?",
      },
    ],
    requiresInput: true,
    fields: ["name"],
    next: "end7",
  });

  //========================================================================================

  addState({
    key: "city",
    messages: [
      {
        type: "text",
        value: "В каком городе вы проживаете?",
      },
    ],
    requiresInput: true,
    fields: ["city"],
    next: "investments",
  });

  //end========================================================================================

  addState({
    key: "end",
    showStatus: true,
    messages: [
      {
        type: "text",
        value: "Спасибо! Наш менеджер скоро свяжется с вами!🤝",
      },
    ],
    actionRedirect: true,
  });

  addState({
    key: "end2",
    showStatus: true,
    messages: [
      {
        type: "text",
        value: "Наш менеджер направит вам информацию в ближайшее время 🤝",
      },
    ],
    actionRedirect: true,
  });

  addState({
    key: "end3",
    showStatus: true,
    messages: [
      {
        type: "text",
        value: "Наш менеджер скоро свяжется с вами😉",
      },
    ],
    actionRedirect: true,
  });

  addState({
    key: "end4",
    showStatus: true,
    messages: [
      {
        type: "text",
        value: "Наш менеджер скоро свяжется с вами😉",
      },
    ],
    actionRedirect: true,
  });

  addState({
    key: "end5",
    showStatus: true,
    messages: [
      {
        type: "text",
        value: "Наш менеджер скоро свяжется с вами😉",
      },
    ],
    actionRedirect: true,
  });

  addState({
    key: "end6",
    showStatus: true,
    messages: [
      {
        type: "text",
        value: "Наш менеджер скоро свяжется с вами😉",
      },
    ],
    actionRedirect: true,
  });

  addState({
    key: "end7",
    showStatus: true,
    messages: [
      {
        type: "text",
        value: "Спасибо! Скоро мы свяжемся с вами😉",
      },
    ],
    actionRedirect: true,
  });

  //========================================================================================

  addState({
    key: "responseChoice",
    messages: [
      {
        type: "text",
        value: " Может вы хотите получить подробный план запуска бизнеса?",
      },
    ],
    options: [
      createOption("Да", "yes", "contactOptions3"),
      createOption("Нет", "no", "questionFranchise3"),
    ],
  });

  addState({
    key: "responseChoice2",
    messages: [
      {
        type: "text",
        value: "Вам лучше позвонить или написать?",
      },
    ],
    options: [
      createOption("Позвонить", "call", "name7"),
      createOption("Написать", "write", "name7"),
    ],
  });

  addState({
    key: "responseChoice3",
    messages: [
      {
        type: "text",
        value: "Может вы хотите получить подробный план запуска франшизы?",
      },
    ],
    options: [
      createOption("Да", "yes", "contactOptions5"),
      createOption("Нет", "no", "questionFranchise5"),
    ],
  });

  addState({
    key: "responseChoice5",
    messages: [
      {
        type: "text",
        value: "Может вы хотите ознакомиться с меню франшизы?",
      },
    ],
    options: [
      createOption("Да", "yes", "contactOptions5"),
      createOption("Нет", "no", "questionFranchise5"),
    ],
  });

  //questionFranchise========================================================================================

  addState({
    key: "questionFranchise",
    messages: [
      {
        type: "text",
        value: "Может вас заинтересуют другие вопросы о работе франшизы?",
      },
      {
        type: "options",
        value: [
          createOption(
            "В каких форматах может работать бизнес?",
            "format",
            "format"
          ),
          createOption(
            "Какие инвестиции нужны для старта?",
            "invest",
            "invest"
          ),
          createOption(
            "Насколько актуально запускать бизнес в этой нише?",
            "bisenes",
            "bisenes"
          ),
          createOption(
            "Как будет формироваться моя прибыль и сколько я буду зарабатывать?",
            "pay",
            "pay"
          ),
          createOption(
            "Из каких этапов будет состоять открытие?",
            "open",
            "open"
          ),
          createOption("Хочу задать свой вопрос", "question", "question"),
        ],
      },
    ],
    optionsClass: ".response-options--secondary",
  });

  addState({
    key: "questionFranchise2",
    messages: [
      {
        type: "text",
        value: "Может вас заинтересуют другие вопросы о работе франшизы?",
      },
      {
        type: "options",
        value: [
          createOption(
            "Чем вы отличаетесь от конкурентов?",
            "support",
            "support"
          ),
          createOption(
            "Какие инвестиции нужны для старта?",
            "invest",
            "invest"
          ),
          createOption(
            "Насколько актуально запускать бизнес в этой нише?",
            "bisenes",
            "bisenes"
          ),
          createOption(
            "Как будет формироваться моя прибыль и сколько я буду зарабатывать?",
            "pay",
            "pay"
          ),
          createOption(
            "Из каких этапов будет состоять открытие?",
            "open",
            "open"
          ),
          createOption("Хочу задать свой вопрос", "question", "question"),
        ],
      },
    ],
    optionsClass: ".response-options--secondary",
  });

  addState({
    key: "questionFranchise3",
    messages: [
      {
        type: "text",
        value: "Может вас заинтересуют другие вопросы о работе франшизы?",
      },
      {
        type: "options",
        value: [
          createOption(
            "Чем вы отличаетесь от конкурентов?",
            "support",
            "support"
          ),
          createOption(
            "В каких форматах может работать бизнес?",
            "format",
            "format"
          ),
          createOption(
            "Насколько актуально запускать бизнес в этой нише?",
            "bisenes",
            "bisenes"
          ),
          createOption(
            "Как будет формироваться моя прибыль и сколько я буду зарабатывать?",
            "pay",
            "pay"
          ),
          createOption(
            "Из каких этапов будет состоять открытие?",
            "open",
            "open"
          ),
          createOption("Хочу задать свой вопрос", "question", "question"),
        ],
      },
    ],
    optionsClass: ".response-options--secondary",
  });

  addState({
    key: "questionFranchise4",
    messages: [
      {
        type: "text",
        value: "Может вас заинтересуют другие вопросы о работе франшизы?",
      },
      {
        type: "options",
        value: [
          createOption(
            "Чем вы отличаетесь от конкурентов?",
            "support",
            "support"
          ),
          createOption(
            "В каких форматах может работать бизнес?",
            "format",
            "format"
          ),
          createOption(
            "Какие инвестиции нужны для старта?",
            "invest",
            "invest"
          ),
          createOption(
            "Как будет формироваться моя прибыль и сколько я буду зарабатывать?",
            "pay",
            "pay"
          ),
          createOption(
            "Из каких этапов будет состоять открытие?",
            "open",
            "open"
          ),
          createOption("Хочу задать свой вопрос", "question", "question"),
        ],
      },
    ],
    optionsClass: ".response-options--secondary",
  });

  addState({
    key: "questionFranchise5",
    messages: [
      {
        type: "text",
        value: "Может вас заинтересуют другие вопросы о работе франшизы?",
      },
      {
        type: "options",
        value: [
          createOption(
            "Чем вы отличаетесь от конкурентов?",
            "support",
            "support"
          ),
          createOption(
            "В каких форматах может работать бизнес?",
            "format",
            "format"
          ),
          createOption(
            "Какие инвестиции нужны для старта?",
            "invest",
            "invest"
          ),
          createOption(
            "Насколько актуально запускать бизнес в этой нише?",
            "bisenes",
            "bisenes"
          ),
          createOption(
            "Из каких этапов будет состоять открытие?",
            "open",
            "open"
          ),
          createOption("Хочу задать свой вопрос", "question", "question"),
        ],
      },
    ],
    optionsClass: ".response-options--secondary",
  });

  addState({
    key: "questionFranchise6",
    messages: [
      {
        type: "text",
        value: "Может вас заинтересуют другие вопросы о работе франшизы?",
      },
      {
        type: "options",
        value: [
          createOption(
            "Чем вы отличаетесь от конкурентов?",
            "support",
            "support"
          ),
          createOption(
            "В каких форматах может работать бизнес?",
            "format",
            "format"
          ),
          createOption(
            "Какие инвестиции нужны для старта?",
            "invest",
            "invest"
          ),
          createOption(
            "Насколько актуально запускать бизнес в этой нише?",
            "bisenes",
            "bisenes"
          ),
          createOption(
            "Как будет формироваться моя прибыль и сколько я буду зарабатывать?",
            "pay",
            "pay"
          ),
          createOption("Хочу задать свой вопрос", "question", "question"),
        ],
      },
    ],
    optionsClass: ".response-options--secondary",
  });

  addState({
    key: "questionFranchise7",
    messages: [
      {
        type: "text",
        value: "Может вас заинтересуют другие вопросы о работе франшизы?",
      },
      {
        type: "options",
        value: [
          createOption(
            "Чем вы отличаетесь от конкурентов?",
            "support",
            "support"
          ),
          createOption(
            "В каких форматах может работать бизнес?",
            "format",
            "format"
          ),
          createOption(
            "Какие инвестиции нужны для старта?",
            "invest",
            "invest"
          ),
          createOption(
            "Насколько актуально запускать бизнес в этой нише?",
            "bisenes",
            "bisenes"
          ),
          createOption(
            "Как будет формироваться моя прибыль и сколько я буду зарабатывать?",
            "pay",
            "pay"
          ),
          createOption(
            "Из каких этапов будет состоять открытие?",
            "open",
            "open"
          ),
        ],
      },
    ],
    optionsClass: ".response-options--secondary",
  });

  return states;
})();
