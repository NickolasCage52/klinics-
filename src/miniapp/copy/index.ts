/**
 * Централизованные тексты Mini App.
 * Быстрая адаптация под конкретную клинику.
 */

export const COPY = {
  // ─── Greeting ───────────────────────────────────────────────────
  greeting: {
    withAppointment: (name: string) => `${name}, вас ждёт приём`,
    afterLongAbsence: (name: string) => `${name}, давно не были у нас 🦷`,
    newUser: "Добро пожаловать!",
    noAppointments: (name: string) => `${name}, всё готово к записи`,
    sublines: {
      withAppointment: "Ваша ближайшая запись ниже",
      afterLongAbsence: "Пора на осмотр — это займёт 30 минут",
      newUser: "Запишитесь к врачу за 2 минуты",
      noAppointments: "Выберите удобное время",
    },
    cta: {
      withAppointment: "Моя запись",
      afterLongAbsence: "Записаться на осмотр",
      newUser: "Начать запись",
      noAppointments: "Записаться",
    },
  },

  // ─── Quick Actions ───────────────────────────────────────────────
  quickActions: {
    book: "Записаться",
    myAppointment: "Моя запись",
    repeat: "Повторить запись",
    urgent: "Срочная запись",
    diagnostics: "Диагностика",
  },

  // ─── Appointment card ───────────────────────────────────────────
  appointment: {
    countdown: (hours: number) =>
      hours < 1 ? "через несколько минут" : `через ${Math.floor(hours)} ч`,
    hint: "Не забудьте взять паспорт и полис",
    reschedule: "Перенести",
    cancel: "Отменить",
    howToGet: "Как добраться",
    empty: {
      title: "У вас нет предстоящих записей",
      cta: "Записаться",
    },
    repeatBooking: "Повторить запись",
  },

  // ─── Booking flow ───────────────────────────────────────────────
  booking: {
    steps: {
      branch: {
        title: "Какой филиал вам удобнее?",
        subtitle: "Врачи и цены одинаковые во всех",
      },
      service: {
        title: "С чем вы хотите разобраться?",
        subtitle: "Выберите проблему или процедуру",
      },
      doctor: {
        title: "Выберите врача",
        subtitle: "Все специалисты имеют нужную квалификацию",
        singleHeader: "По вашему запросу принимает:",
      },
      slot: {
        title: "Выберите удобное время",
        doctorLabel: (name: string, service: string) =>
          `${name} · ${service}`,
        dateLabel: "Дата",
        timeLabel: "Время",
        noSlots: "В этот день нет свободного времени",
        nearestSlot: (date: string) => `Ближайший свободный: ${date}`,
        prevDay: "← Предыдущий день",
        nextDay: "Следующий день →",
        viewSchedule: "Смотреть расписание",
      },
      confirm: {
        title: "Проверьте запись",
        hint: "💡 Возьмите паспорт, СНИЛС и полис ОМС (при наличии)",
        commentLabel: "Комментарий к записи",
        commentPlaceholder:
          "Опишите жалобы или пожелания (необязательно)",
        consentLabel: "Согласен(на) на обработку персональных данных",
        consentLink: "Политика конфиденциальности",
        submit: "Подтвердить запись",
        priceNote: "Окончательная стоимость — после осмотра",
      },
    },
    success: {
      title: "Запись подтверждена! 🎉",
      reminder: "Мы отправим напоминание за день до приёма",
      takeWith: "Что взять на приём",
      items: [
        "Паспорт",
        "СНИЛС",
        "Полис ОМС (при наличии)",
        "Результаты предыдущих снимков (при наличии)",
      ],
      addToCalendar: "Добавить в календарь",
      myAppointments: "Мои записи",
      goHome: "На главную",
    },
  },

  // ─── Appointments list ──────────────────────────────────────────
  appointments: {
    title: "Мои записи",
    tabs: {
      upcoming: "Предстоящие",
      past: "Прошедшие",
      cancelled: "Отменённые",
    },
    upcoming: {
      empty: {
        title: "Пока нет записей",
        subtitle: "Запишитесь к врачу — это займёт 2 минуты",
        cta: "Записаться",
        orCall: "Или позвоните нам:",
      },
    },
    past: { empty: "Нет прошедших записей" },
    cancelled: { empty: "Нет отменённых записей" },
    reschedule: "Перенести",
    cancel: "Отменить",
    bookAgain: "Записаться снова",
    howToGet: "Как добраться",
    inDays: (days: number) =>
      days === 0 ? "сегодня" : days === 1 ? "завтра" : `через ${days} д`,
  },

  // ─── Cancel & Reschedule ─────────────────────────────────────────
  cancelFlow: {
    title: "Вы хотите отменить запись?",
    subtitle: (date: string, time: string, doctorName: string) =>
      `${date}, ${time} · ${doctorName}`,
    reasonLabel: "Причина (необязательно)",
    reasons: [
      "Мне стало лучше",
      "Изменились планы",
      "Нашёл другое время",
      "Другое",
    ],
    warning:
      "⚠️ Запись менее чем через 24 часа. Пожалуйста, сообщите нам заранее.",
    confirm: "Да, отменить",
    keep: "Нет, оставить",
    after: {
      title: "Запись отменена",
      subtitle: "Хотите записаться на другое время?",
      cta: "Записаться снова",
      home: "На главную",
    },
  },
  rescheduleFlow: {
    title: "Перенос записи",
    current: (date: string, time: string, doctorName: string) =>
      `Сейчас: ${date}, ${time} · ${doctorName}`,
    reasonLabel: "Причина переноса",
    reasons: [
      "Изменились планы",
      "Хочу другое время",
      "Острая ситуация — нужна другая дата",
      "Другое",
    ],
    confirmTitle: "Перенести запись?",
    was: (date: string, time: string) => `Было: ${date} ${time}`,
    willBe: (date: string, time: string) => `Станет: ${date} ${time}`,
    confirm: "Подтвердить перенос",
    keep: "Оставить как есть",
    selectNew: "Выбрать новое время",
  },

  // ─── Doctors ────────────────────────────────────────────────────
  doctors: {
    title: "Наши врачи",
    headerSub: (count: number, expRange: string) =>
      `${count} специалистов · Опыт ${expRange}`,
    all: "Все",
    empty: {
      title: "Таких специалистов нет",
      subtitle: "Попробуйте другую специализацию",
      cta: "Показать всех врачей",
    },
    nearestSlot: "Ближайший слот",
    bookTo: (name: string) => `Записаться к ${name}`,
    experience: (years: number, since?: number) =>
      since
        ? `${years} лет в стоматологии · с ${since} года`
        : `${years} лет опыта`,
    acceptsChildren: "Принимает детей",
    branches: (count: number) => `📍 ${count} филиала`,
    tabs: {
      about: "О враче",
      services: "Услуги",
      trust: "Доверие",
    },
    tabAbout: {
      branchesTitle: "Принимает в филиалах",
      directionsTitle: "Направления лечения",
    },
    tabTrust: {
      education: "Образование",
      certs: "Сертификаты",
      worksSince: (year: number) => `Работает с ${year}`,
    },
  },

  // ─── Services ───────────────────────────────────────────────────
  services: {
    title: "Услуги и цены",
    headerSub: (count: number) => `${count} направлений лечения`,
    all: "Все",
    popular: "Популярные услуги",
    viewAll: "Посмотреть все услуги",
    book: "Записаться",
    bookTo: (name: string) => `Записаться на ${name}`,
    from: (price: number) => `от ${price.toLocaleString("ru")} ₽`,
    popularBadge: "Популярно",
    empty: "Нет услуг в этой категории",
    card: {
      quickFacts: {
        duration: (min: number) => `${min} мин`,
        price: (price: number) => `от ${price.toLocaleString("ru")} ₽`,
        noPain: "Без боли",
      },
      forWho: "Кому подходит",
      doctorsTitle: "Принимают по этой услуге",
      allDoctors: "Все врачи",
      similar: "Возможно, вам также нужно",
      faqTitle: "Частые вопросы",
    },
  },

  // ─── Profile ────────────────────────────────────────────────────
  profile: {
    edit: "Изменить",
    upcoming: (count: number) =>
      count > 0 ? `Предстоящие записи (${count})` : "Предстоящие записи",
    history: "История посещений",
    preferredBranch: "Предпочитаемый филиал",
    favoriteDoctors: (count: number) =>
      count > 0 ? `Избранные врачи → ${count} врача` : "Избранные врачи",
    faq: "Часто задаваемые вопросы",
    contacts: "Контакты клиники",
    writeAdmin: "Написать администратору",
    consent: (date: string) => `Согласие на обработку ПД → принято ${date}`,
    license: "Лицензия и реквизиты",
    privacy: "Политика конфиденциальности",
    needHelp: "Нужна помощь?",
    call: "Позвонить",
    write: "Написать",
  },

  // ─── FAQ ────────────────────────────────────────────────────────
  faq: {
    title: "Частые вопросы",
    categories: ["Все", "Запись", "Лечение", "Цены", "Документы"],
    // Вопросы по категориям можно расширить
  },

  // ─── Trust block ────────────────────────────────────────────────
  trust: {
    years: (y: number) => `${y} лет`,
    doctors: (c: number) => `${c} врачей`,
    rating: (r: string, count: number) => `${r} / ${count}+ отзывов`,
    footer: "Лицензия Минздрава РФ · Гарантия на работы",
  },

  // ─── Errors & Fallbacks ─────────────────────────────────────────
  errors: {
    network: {
      title: "Не удалось загрузить данные",
      subtitle:
        "Проверьте интернет или попробуйте чуть позже",
      retry: "Попробовать снова",
      callClinic: "Позвонить в клинику",
    },
    noSlots: {
      title: (doctorName: string) =>
        `У ${doctorName} нет времени на ближайшие 7 дней`,
      options: {
        lookFurther: (date: string) =>
          `Смотреть дальше — есть слот ${date}`,
        otherDoctor: "Другой врач этой же специализации",
        otherBranch: "Другой филиал — там есть слоты сегодня",
        leaveRequest: "Оставить заявку — перезвоним и запишем",
      },
    },
    doctorNotFound: "Врач не найден",
    backToDoctors: "К списку врачей",
    notFound: "Ничего не найдено",
  },

  // ─── Medical disclaimer ─────────────────────────────────────────
  disclaimer:
    "Имеются противопоказания. Необходима консультация специалиста.",
} as const;
