import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import heroImage from '../img/lolik.png'
import logoImage from '../img/logo.png'

const heroSlides = [
  {
    tag: 'Блог',
    title: '«Что такое информационная война и с чем её едят»',
    note: 'НЕЗАВИСИМАЯ ЖУРНАЛИСТИКА ДЛЯ СИЛЬНОГО ОБЩЕСТВА',
    cta: 'ЧИТАТЬ БЛОГ',
    photo: 'Фото для обложки блога',
  },
  {
    tag: 'СПЕЦПРОЕКТ',
    title: 'ФЕЙКОВЫЕ НОВОСТИ: КАК ЛОЖЬ СТАНОВИТСЯ ОРУЖИЕМ?',
    summary:
      'Серия материалов о редакциях, которые сохраняют независимость, несмотря на давление и шум.',
    note: 'ИСТОРИИ, АНАЛИЗ И КОНТЕКСТ',
    cta: 'СМОТРЕТЬ СПЕЦПРОЕКТ',
    photo: 'Фото для второго слайда',
  },
  {
    tag: 'МНЕНИЕ',
    title: 'Что происходит с публичной дискуссией, когда факты уступают место лозунгам',
    summary:
      'Колонка о том, как аудитория ищет опору в честной аналитике и проверенных источниках.',
    note: 'ТЕКСТ И РАЗБОР ДЛЯ ОСМЫСЛЕНИЯ',
    cta: 'ЧИТАТЬ КОЛОНКУ',
    photo: 'Фото для третьего слайда',
  },
]

const newsItems = [
  {
    id: 1,
    category: 'ПОЛИТИКА',
    title: 'Парламент обсудит новый законопроект о СМИ',
    time: '2 часа назад',
    photo: 'Фото новости 01',
  },
  {
    id: 2,
    category: 'ОБЩЕСТВО',
    title: 'Что происходит с городами: вызовы урбанизации в Армении',
    time: '5 часов назад',
    photo: 'Фото новости 02',
  },
  {
    id: 3,
    category: 'БЕЗОПАСНОСТЬ',
    title: 'Ситуация на границе: что известно на данный момент',
    time: '7 часов назад',
    photo: 'Фото новости 03',
  },
  {
    id: 4,
    category: 'ЭКОНОМИКА',
    title: 'Инфляция в мае замедлилась — данные Статкомитета',
    time: '1 день назад',
    photo: 'Фото новости 04',
  },
]

const analyticsItems = [
  {
    id: 1,
    title: 'Технологии и демократия: новая эпоха или цифровой контроль?',
    date: '12 мая 2024',
    photo: 'Фото аналитики 01',
  },
  {
    id: 2,
    title: 'Образование в Армении: реформы, которые не работают?',
    date: '10 мая 2024',
    photo: 'Фото аналитики 02',
  },
  {
    id: 3,
    title: 'Экономика в условиях неопределенности: прогнозы и сценарии',
    date: '8 мая 2024',
    photo: 'Фото аналитики 03',
  },
]

const articleCatalog = [
  {
    id: 'information-war',
    category: 'БЛОГ',
    title: 'Что такое информационная война и с чем её едят',
    meta: 'Блог · 12 июня 2026',
    intro:
      'Информационная война как особое явление в международных отношениях и мировой политике приобрела заметную значимость с развитием телекоммуникационных систем, особенно сети Интернет. Во многом это связано с третьей промышленной революцией, а именно информационной. Безусловно, подобные войны существовали и до развития телекоммуникационных средств, однако методы и характер воздействия в «доинформационную" эпоху были совершенно другие. Их роль в рамках общей борьбы между государствами была скорее вспомогательной, нежели ведущей. Сам же термин появился в 1970-х годах в работе Томаса Рона «Системы оружия и информационная война».',
    sections: [
      {
        heading: 'Введение',
        paragraphs: [
          'Информационная война как особое явление в международных отношениях и мировой политике приобрела заметную значимость с развитием телекоммуникационных систем, особенно сети Интернет. Во многом это связано с третьей промышленной революцией, а именно информационной.',
          'Безусловно, подобные войны существовали и до развития телекоммуникационных средств, однако методы и характер воздействия в «доинформационную" эпоху были совершенно другие. Их роль в рамках общей борьбы между государствами была скорее вспомогательной, нежели ведущей.',
          'Сам термин появился в 1970-х годах в работе Томаса Рона «Системы оружия и информационная война».',
        ],
      },
      {
        heading: 'Определение',
        paragraphs: [
          'Информационная война – это комплексное противоборство сторон с использованием специально подготовленной информации, направленной на воздействие массового сознания наряду с процессами принятия решений. Её основная цель заключается в формировании нужного восприятия событий, изменении взглядов и поведения людей.',
          'При этом эти войны ведутся как в военное, так и мирное время, следовательно, они не могут быть частью межгосударственного военного противоборства. Во время войны психика работает несколько иначе, из-за чего человек теряет способность к критической оценке действительности.',
        ],
      },
      {
        heading: 'Информационная война, гибридная война и кибератака: в чём разница?',
        paragraphs: [
          'Начнём с кибератаки, главная цель которой — технические системы, компьютерные сети, базы данных, то есть цифровая инфраструктура.',
          'Гибридная война представляет собой сочетание различных инструментов давления: военных действий, экономических санкций, дипломатических шагов, кибератак и информационных кампаний. В таком формате информационное воздействие становится одним из элементов более широкой стратегии.',
          'Примеры: крупные утечки данных, взломы аккаунтов известных лиц и операции влияния, когда информационные и технические средства работают в связке.',
        ],
      },
      {
        heading: 'Методы информационной войны',
        highlights: [
          'утаивание важной информации',
          'смещение или замена понятий',
          'манипулирование общественным сознанием',
          'использование «пустой» информации / информационный вброс',
          'создание напряжённости в общественно-политической атмосфере',
          'навязывание определённых идей',
          'запугивание оппонента',
        ],
      },
      {
        heading: 'Почему эта тема важна для Армении?',
        paragraphs: [
          'Для нашей страны вопрос информационных войн имеет особое значение: Армения находится в центре сложных геополитических процессов, и информационные кампании влияют на общественное восприятие и безопасность.',
          'Одним из наиболее часто анализируемых кейсов информационного противостояния является 44-дневная война 2020 года в Нагорном Карабахе. Параллельно с военными действиями активно развивалась информационная кампания.',
          'С азербайджанской стороны широко использовалась стратегия оперативного распространения видеоконтента: публикации ударов беспилотников Bayraktar TB2 по военной технике, которые циркулировали в сети и служили информационному сопровождению конфликта.',
          'Фиксировались заявления о якобы нанесённых ударах и потерях, которые не всегда подтверждались наблюдателями. Государственные и аффилированные медиа использовали эмоционально окрашенную лексику — «обстрел», «уничтожение», «освобождение территорий».',
          'Такие приёмы усиливают эффект страха и ускоряют распространение определённого нарратива в обществе.',
          'В Стратегии национальной безопасности РА выделена глава про обеспечение открытого и безопасного информационного и киберпространства (принята в июле 2020). Основной фокус — повышение эффективности институтов и развитие инфраструктур, а также повышение медиаграмотности населения.',
          'Действует также Закон о правовом режиме военного положения (2006), который вводит ограничения для СМИ в военное время.',
          'В конце статьи мы предлагаем викторину и несколько практических советов, как распознавать фейки: смотреть на источники, проверять изображения, анализировать эмоциональность заголовка и искать подтверждения в надёжных СМИ.',
        ],
        highlights: [
          'Эмоциональные заголовки',
          'Изображения вне контекста',
          'Отсутствие источников и подтверждений',
        ],
      },
    ],
  },
  {
    id: 'fake-news',
    category: 'БЛОГ',
    title: 'Фейковые новости: как ложь становится оружием?',
    meta: 'Блог · 6 июля 2026',
    intro:
      'Если информационная война представляет собой целую стратегию воздействия на общество, то фейки можно назвать одним из её наиболее распространённых инструментов. С развитием социальных сетей и мессенджеров ложная информация стала распространяться с невероятной скоростью.',
    sections: [
      {
        heading: 'Что такое фейк?',
        paragraphs: [
          'Фейк (от англ. "поддельный") — это действие или заявление, направленное на введение в заблуждение.',
          'Сегодня достаточно нескольких минут, чтобы недостоверная публикация облетела весь мир, набрала миллионы просмотров, а также повлияла на мнение тысяч людей.',
        ],
      },
      {
        heading: 'Мизинформация и дезинформация',
        paragraphs: [
          'Мизинформация (misinformation) — это ложная или неточная информация, распространяемая без злого умысла. Человек искренне считает её правдивой и делится ею с другими.',
          'Например, пользователь видит в социальных сетях сообщение о том, что в каком-либо городе якобы объявлена эвакуация из-за стихийного бедствия. Не проверив источник, он пересылает публикацию друзьям и родственникам, считая, что помогает предупредить окружающих. В действительности информация оказывается выдуманной, однако распространитель не стремился никого обмануть.',
          'Дезинформация (disinformation) создаётся и распространяется сознательно с целью ввести аудиторию в заблуждение, вызвать панику, дискредитировать человека, организацию или государство.',
          'В качестве примера можно привести случаи публикации поддельных документов, сфальсифицированных фотографий или намеренно искажённых новостных материалов во время политических кризисов и международных конфликтов.',
          'Главная задача подобных сообщений — сформировать у аудитории определённое мнение независимо от того, соответствует ли информация действительности.',
          'Проще говоря, мизинформация — это ошибка, а дезинформация — уже намеренный обман.',
        ],
      },
      {
        heading: 'Какими бывают фейки?',
        paragraphs: [
          'Фейковые материалы могут принимать самые разные формы. Рассмотрим наиболее распространённые из них.',
        ],
      },
      {
        heading: '1) Полностью выдуманные новости',
        paragraphs: [
          'Это публикации, в которых от начала до конца отсутствуют реальные факты. Они создаются специально для привлечения внимания, получения прибыли от просмотров или манипулирования общественным мнением.',
        ],
      },
      {
        heading: '2) Искажённые сообщения',
        paragraphs: [
          'В основе таких материалов может лежать реальное событие, однако отдельные факты преувеличиваются, вырываются из контекста или подаются таким образом, чтобы вызвать нужную реакцию аудитории.',
        ],
      },
      {
        heading: '3) Фальшивые фотографии',
        paragraphs: [
          'Современные графические редакторы позволяют изменять изображения настолько качественно, что подделку бывает сложно заметить с первого взгляда.',
          'Нередко архивные фотографии выдаются за новые или снимки из одной страны используются для описания событий в другой.',
        ],
      },
      {
        heading: '4) Дипфейки',
        paragraphs: [
          'Особую опасность сегодня представляют дипфейки, то есть изображения, аудио- и видеозаписи, созданные с помощью технологий искусственного интеллекта, так как именно они позволяют имитировать внешность человека, его голос и манеру речи.',
          'Известны случаи появления поддельных видеороликов с участием политиков и государственных деятелей, которые якобы делают заявления, которых никогда не произносили.',
        ],
      },
      {
        heading: '5) Фальшивые аккаунты и боты',
        paragraphs: [
          'Для распространения недостоверной информации часто используются специально созданные страницы в социальных сетях.',
          'Обычно они массово публикуют одинаковые сообщения, создавая иллюзию широкой общественной поддержки той или иной точки зрения.',
        ],
      },
      {
        heading: 'Почему люди верят фейкам?',
        paragraphs: [
          'На первый взгляд может показаться, что отличить правду от вымысла довольно просто, но на деле всё гораздо сложнее.',
          'Ложная информация чаще всего играет на эмоциях человека: страхе, тревоге, возмущении или, наоборот, надежде.',
          'Эмоциональная реакция заставляет людей быстрее делиться публикацией, не задумываясь о её достоверности.',
          'Кроме того, многие склонны доверять информации, которая подтверждает уже существующие убеждения. Психологи называют это эффектом подтверждения.',
          'Именно поэтому одни и те же фейковые сообщения могут восприниматься разными людьми совершенно по-разному.',
        ],
      },
      {
        heading: 'Как защитить себя от фейков?',
        paragraphs: [
          'Существует несколько простых правил информационной безопасности:',
          '1) проверять источник информации',
          '2) сравнивать сообщение с публикациями других СМИ',
          '3) обращать внимание на дату публикации',
          '4) искать первоисточник новости;',
          '5) критически относиться к сенсационным заголовкам, по-другому к кликбейтам',
          '6) использовать сервисы фактчекинга;',
          '7) не распространять информацию до её проверки.',
          'В условиях современного информационного общества умение проверять факты становится таким же важным навыком, как чтение и письмо. Ведь чем быстрее распространяется информация, тем выше становится цена ошибки.',
        ],
      },
    ],
  },
  {
    id: 'armenia-importance',
    category: 'БЛОГ',
    title: 'Почему эта тема важна для Армении?',
    meta: 'Блог · 12 июня 2026',
    intro:
      'Для нашей страны вопрос информационных войн имеет особое значение: Армения находится в центре сложных геополитических процессов, и информационные кампании влияют на общественное восприятие и безопасность.',
    sections: [
      {
        heading: 'Контекст и кейсы',
        paragraphs: [
          'Одним из наиболее часто анализируемых кейсов информационного противостояния является 44-дневная война 2020 года в Нагорном Карабахе. Параллельно с военными действиями активно развивалась информационная кампания.',
          'С азербайджанской стороны широко использовалась стратегия оперативного распространения видеоконтента: публикации ударов беспилотников Bayraktar TB2 по военной технике, которые циркулировали в сети и служили информационному сопровождению конфликта.',
        ],
      },
      {
        heading: 'Примеры и последствия',
        paragraphs: [
          'Фиксировались заявления о якобы нанесённых ударах и потерях, которые не всегда подтверждались наблюдателями. Государственные и аффилированные медиа использовали эмоционально окрашенную лексику — «обстрел», «уничтожение», «освобождение территорий».',
          'Такие приёмы усиливают эффект страха и ускоряют распространение определённого нарратива в обществе.',
        ],
      },
      {
        heading: 'Государственная политика и ответ',
        paragraphs: [
          'В Стратегии национальной безопасности РА выделена глава про обеспечение открытого и безопасного информационного и киберпространства (принята в июле 2020). Основной фокус — повышение эффективности институтов и развитие инфраструктур, а также повышение медиаграмотности населения.',
          'Действует также Закон о правовом режиме военного положения (2006), который вводит ограничения для СМИ в военное время.',
        ],
      },
      {
        heading: 'Викторина и признаки дезинформации',
        paragraphs: [
          'В конце статьи мы предлагаем викторину и несколько практических советов, как распознавать фейки: смотреть на источники, проверять изображения, анализировать эмоциональность заголовка и искать подтверждения в надёжных СМИ.',
        ],
        highlights: [
          'Эмоциональные заголовки',
          'Изображения вне контекста',
          'Отсутствие источников и подтверждений',
        ],
      },
    ],
  },
  {
    id: 'media-trust',
    category: 'ИНТЕРВЬЮ',
    title: 'Как редакции учатся работать с аудиторией без манипуляций',
    meta: 'Интервью · 8 июня 2026',
    intro:
      'Независимые медиа всё чаще делают ставку на прозрачность, объяснение контекста и честный диалог с читателем.',
    sections: [
      {
        heading: 'Новая ответственность медиа',
        paragraphs: [
          'В условиях постоянного потока информации аудитория стала требовательнее к источникам. Люди хотят понимать, почему именно эта новость важна, кто за ней стоит и как она связана с реальной жизнью.',
          'Именно поэтому редакции постепенно отходят от привычной модели «сначала publish — потом объясняем». На смену ей приходит формат, где журналист не просто сообщает факт, а помогает аудитории его осмыслить.',
        ],
      },
    ],
  },
  {
    id: 'hybrid-threats',
    category: 'КОЛОНКИ',
    title: 'Почему доверие к источникам стало политическим оружием',
    meta: 'Мнение · 3 июня 2026',
    intro:
      'С каждым новым циклом новостей всё очевиднее, что борьба идёт не только за внимание, но и за способность людей отличать факт от спекуляции.',
    sections: [
      {
        heading: 'Где рождается недоверие',
        paragraphs: [
          'Когда в публичном поле одновременно звучат противоречивые интерпретации, у аудитории возникает эффект информационной усталости. В этой среде любая попытка объяснить ситуацию становится частью борьбы за доверие.',
          'Поэтому задача журналистики — не только сообщать, но и создавать устойчивую рамку для понимания происходящего.',
        ],
      },
    ],
  },
  {
    id: 'public-space',
    category: 'РЕПОРТАЖИ',
    title: 'Новые медиа и общественное пространство: кто сегодня формирует повестку',
    meta: 'Репортаж · 24 мая 2026',
    intro:
      'Сегодня повестку формируют не только традиционные редакции, но и независимые каналы, сообщества и живые дискуссии в сети.',
    sections: [
      {
        heading: 'Кто управляет вниманием',
        paragraphs: [
          'В публичной сфере всё чаще решающим становится не только наличие фактов, но и способность быстро превратить их в понятный и убедительный сюжет. В такой среде у журналистики сохраняется особая роль — роль связующего звена между событием и обществом.',
          'Те, кто работает с контекстом и проверкой, помогают обществу не терять ориентиры в шуме.',
        ],
      },
    ],
  },
]

const journalismActions = [
  { label: 'СТАТЬИ', articleId: 'information-war' },
  { label: 'ИНТЕРВЬЮ', articleId: 'media-trust' },
  { label: 'КОЛОНКИ', articleId: 'hybrid-threats' },
  { label: 'РЕПОРТАЖИ', articleId: 'public-space' },
]

function App() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [siteRenamed, setSiteRenamed] = useState(false)
  const brandRef = useRef(null)
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isJournalismMenuOpen, setIsJournalismMenuOpen] = useState(false)
  const [currentView, setCurrentView] = useState('home')
  const [articles, setArticles] = useState(articleCatalog)
  const [selectedArticleId, setSelectedArticleId] = useState(articleCatalog[0].id)
  const [expandedArticleId, setExpandedArticleId] = useState('')

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % heroSlides.length)
    }, 6000)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const el = brandRef.current

    if (!el) return

    const check = () => setSiteRenamed(el.textContent.trim() !== 'НАЗВАНИЕ')

    check()

    const mo = new MutationObserver(check)
    mo.observe(el, { childList: true, characterData: true, subtree: true })

    return () => mo.disconnect()
  }, [])

  const activeHero = heroSlides[activeSlide]

  const newsletterLabel = useMemo(() => {
    if (!message) {
      return 'Подпишитесь на нашу рассылку — только главное, без шума и пропаганды.'
    }

    return message
  }, [message])

  const handleSubscribe = (event) => {
    event.preventDefault()

    const trimmedEmail = email.trim()

    if (!trimmedEmail || !/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
      setMessage('Введите корректный e-mail, чтобы подписаться.')
      return
    }

    setMessage('Спасибо. Подписка оформлена.')
    setEmail('')
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)

    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const selectedArticle = articles.find((article) => article.id === selectedArticleId) ?? articles[0]

  const handleJournalismAction = (articleId) => {
    setIsJournalismMenuOpen(false)
    setSelectedArticleId(articleId)
    setCurrentView('article')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openSpecialProject = () => {
    setCurrentView('special-project')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goBackToHome = () => {
    setCurrentView('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goBackToArticles = () => {
    setCurrentView('blog')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAddArticle = () => {
    const title = window.prompt('Заголовок новой статьи')
    if (!title) return
    const intro = window.prompt('Краткое описание / вводный абзац') || ''
    const id = title
      .toLowerCase()
      .replace(/[^a-z0-9а-яё]+/gi, '-')
      .replace(/^-+|-+$/g, '')
    const newArticle = {
      id,
      category: 'БЛОГ',
      title,
      meta: `Блог · ${new Date().toLocaleDateString()}`,
      intro,
      sections: [],
    }

    setArticles((prev) => [newArticle, ...prev])
    setSelectedArticleId(id)
    setCurrentView('article')
  }

  const handleDeleteArticle = (id) => {
    const articleToDelete = articles.find((article) => article.id === id)
    if (!articleToDelete) return

    const confirmed = window.confirm(`Удалить статью «${articleToDelete.title}»?`)
    if (!confirmed) return

    const nextArticles = articles.filter((article) => article.id !== id)
    setArticles(nextArticles)

    if (selectedArticleId === id) {
      setSelectedArticleId(nextArticles[0]?.id ?? '')
      setCurrentView(nextArticles[0] ? 'article' : 'blog')
    }
  }

  const blogArticles = articles.filter((article) => article.category === 'БЛОГ')

  const toggleExpandArticle = (id) => {
    setExpandedArticleId((current) => (current === id ? '' : id))
  }

  return (
    <div className={`news-homepage${siteRenamed ? ' site-renamed' : ''}${currentView === 'special-project' ? ' special-project-view' : ''}${currentView === 'blog' ? ' blog-view' : ''}`}>
      {currentView === 'article' ? (
        <article className="article-page" key={selectedArticle.id} aria-label="Статья новостей">
          <div className="article-shell">
            <button
              type="button"
              className="outline-button article-back"
              onClick={selectedArticle.category === 'БЛОГ' ? goBackToArticles : goBackToHome}
            >
              {selectedArticle.category === 'БЛОГ' ? '← НАЗАД К СТАТЬЯМ' : '← НАЗАД К НОВОСТЯМ'}
            </button>

            <header className="article-hero">
              <p className="eyebrow">{selectedArticle.category}</p>
              <h1>{selectedArticle.title}</h1>
              <p className="article-meta">{selectedArticle.meta}</p>
              <p className="article-intro">{selectedArticle.intro}</p>
            </header>

            <div className="article-body">
              {selectedArticle.sections.map((section) => (
                <section className="article-section" key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.highlights ? (
                    <ul>
                      {section.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>
            <div className="article-actions">
              <button type="button" className="add-article-button" onClick={handleAddArticle}>
                Добавить статью
              </button>
              <button type="button" className="delete-article-button" onClick={() => handleDeleteArticle(selectedArticle.id)}>
                Удалить статью
              </button>
            </div>
          </div>
        </article>
      ) : currentView === 'special-project' ? (
        <section className="special-project-screen" aria-label="Спецпроект">
          <button type="button" className="special-project-back" aria-label="Назад" onClick={goBackToHome}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="special-project-content">
            <p className="special-project-label">SPECIAL PROJECT</p>
            <h1 className="special-project-soon">Soon</h1>
            <p className="special-project-text">Секция находится в разработке. Скоро откроется новый спецпроект.</p>
          </div>
        </section>
      ) : currentView === 'blog' ? (
        <section className="blog-page" aria-label="Блог">
          <button type="button" className="outline-button article-back" onClick={goBackToHome}>
            ← НАЗАД
          </button>

          <div className="blog-list">
            {blogArticles.length === 0 ? (
              <div className="empty-blog">
                <p>Пока нет статей. Нажмите кнопку ниже, чтобы добавить первую.</p>
              </div>
            ) : (
              blogArticles.map((a) => {
                const isExpanded = expandedArticleId === a.id
                const previewSections = a.sections.slice(0, 1)

                return (
                  <article className={`blog-item${isExpanded ? ' expanded' : ''}`} key={a.id}>
                    <button type="button" className="article-card-button" onClick={() => toggleExpandArticle(a.id)}>
                      <header>
                        <h3>{a.title}</h3>
                        <p className="article-meta">{a.meta}</p>
                      </header>
                      <p className="article-intro">{a.intro}</p>
                      {isExpanded ? (
                        <div className="article-preview">
                          {previewSections.map((section) => (
                            <section className="article-section" key={section.heading}>
                              <h4>{section.heading}</h4>
                              {section.paragraphs?.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                              ))}
                              {section.highlights ? (
                                <ul>
                                  {section.highlights.map((item) => (
                                    <li key={item}>{item}</li>
                                  ))}
                                </ul>
                              ) : null}
                            </section>
                          ))}
                        </div>
                      ) : null}
                    </button>

                    <div className="article-actions">
                      <button
                        type="button"
                        className="text-link"
                        onClick={() => {
                          setSelectedArticleId(a.id)
                          setCurrentView('article')
                          window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                      >
                        Читать статью →
                      </button>
                      <button type="button" className="delete-article-button small" onClick={() => handleDeleteArticle(a.id)}>
                        Удалить
                      </button>
                    </div>
                  </article>
                )
              })
            )}
          </div>

          <div className="blog-footer-actions">
            <button type="button" className="add-article-button" onClick={handleAddArticle}>
              Добавить статью
            </button>
          </div>
        </section>
      ) : (
        <>
          <header className="topbar">
        <a className="brand" href="#top" ref={brandRef}>
          <img src={logoImage} alt="НАЗВАНИЕ" className="brand-logo" />
        </a>

        <nav className="main-nav" aria-label="Основная навигация">
          <button type="button" onClick={() => scrollToSection('interview')}>
            ИНТЕРВЬЮ
          </button>
          <button type="button" onClick={() => setCurrentView('blog')}>
            БЛОГ
          </button>
          <button type="button" onClick={() => scrollToSection('news')}>
            НОВОСТИ
          </button>
          <button type="button" onClick={() => scrollToSection('analytics')}>
            АНАЛИТИКА
          </button>
          <button type="button" onClick={() => scrollToSection('analytics')}>
            МНЕНИЯ
          </button>
          <button type="button" className="silver-glow" onClick={openSpecialProject}>
            СПЕЦПРОЕКТЫ
          </button>
        </nav>

        <div className="topbar-actions">
          <button type="button" className="ghost-link">
            ENG
          </button>
          <button type="button" className="icon-button" aria-label="Поиск">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l4 4" />
            </svg>
          </button>
          <div className="topbar-menu-wrapper">
            <button
              type="button"
              className="icon-button"
              aria-label="Журналистские материалы"
              onClick={() => setIsJournalismMenuOpen((open) => !open)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            </button>
            {isJournalismMenuOpen ? (
              <div className="topbar-journalism-menu" role="menu" aria-label="Журналистские материалы">
                {journalismActions.map((action) => (
                  <button
                    key={action.label}
                    type="button"
                    className="journalism-option"
                    onClick={() => {
                      handleJournalismAction(action.articleId)
                      setIsJournalismMenuOpen(false)
                    }}
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero" id="interview">
          <div className="hero-copy">
            <p className="eyebrow">{activeHero.tag}</p>
            <h1>
              {activeHero.title.split('\n').map((line, lineIndex) => (
                <span key={line}>
                  {line}
                  {lineIndex < activeHero.title.split('\n').length - 1 ? <br /> : null}
                </span>
              ))}
            </h1>
            <p className="hero-summary">{activeHero.summary}</p>

            <div className="hero-actions">
              <button
                type="button"
                className="outline-button"
                onClick={() => {
                  if (activeHero.cta && activeHero.cta.includes('БЛОГ')) {
                    setCurrentView('blog')
                  } else if (activeHero.cta && activeHero.cta.includes('СПЕЦПРОЕКТ')) {
                    openSpecialProject()
                  } else {
                    scrollToSection('interview')
                  }
                }}
              >
                {activeHero.cta}
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          {siteRenamed ? null : null}

          <div className="hero-visual">
            <div className="hero-photo hero-photo-main" aria-label="Место для фото героя">
              <img src={heroImage} alt="Фотография для главного блока" className="hero-image" />
            </div>
            <div className="hero-side-note">
              <span>{activeHero.note}</span>
            </div>
          </div>

          <div className="hero-accent" aria-hidden="true" />
        </section>

        <section className="section-block" id="news">
          <div className="section-head">
            <h2>НОВОСТИ</h2>
            <button type="button" className="section-link silver-glow" onClick={() => scrollToSection('news')}>
              ВСЕ НОВОСТИ <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="news-grid">
            {newsItems.map((item) => (
              <article className="news-card" key={item.id}>
                <div className="card-photo">
                  <span>{item.photo}</span>
                </div>
                <div className="card-content">
                  <p className="card-label">{item.category}</p>
                  <h3>{item.title}</h3>
                  <div className="card-footer">
                    <span>{item.time}</span>
                    <span aria-hidden="true">→</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block analytics-section" id="analytics">
          <div className="section-head">
            <h2>АНАЛИТИКА</h2>
            <button type="button" className="section-link silver-glow" onClick={() => scrollToSection('analytics')}>
              ВСЕ МАТЕРИАЛЫ <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="analytics-layout">
            <article className="feature-story">
              <div className="feature-photo">
                <span>Фото аналитики</span>
              </div>
              <div className="feature-copy">
                <p className="card-label">АНАЛИТИКА</p>
                <h3>Армения на перепутье: между Западом и Востоком</h3>
                <p>
                  Анализируем внешнеполитический курс страны, риски зависимости и возможности для
                  суверенного выбора.
                </p>
                <button type="button" className="text-link">
                  ЧИТАТЬ МАТЕРИАЛ <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>

            <div className="analytics-list">
              {analyticsItems.map((item) => (
                <article className="analytics-item" key={item.id}>
                  <div className="mini-photo">
                    <span>{item.photo}</span>
                  </div>
                  <div className="analytics-item-copy">
                    <p className="card-label">АНАЛИТИКА</p>
                    <h3>{item.title}</h3>
                    <time>{item.date}</time>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="newsletter-block" aria-label="Подписка на рассылку">
          <div>
            <h2>Будьте в курсе важного</h2>
            <p>{newsletterLabel}</p>
          </div>

          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <label className="email-field">
              <span className="sr-only">Ваш e-mail</span>
              <input
                type="email"
                placeholder="Ваш e-mail"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <button type="submit" className="subscribe-button">
              ПОДПИСАТЬСЯ <span aria-hidden="true">→</span>
            </button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="socials" aria-label="Социальные сети">
          <a href="#top" aria-label="Telegram">
            tg
          </a>
          <a href="#top" aria-label="Facebook">
            f
          </a>
          <a href="#top" aria-label="X">
            x
          </a>
          <a href="#top" aria-label="YouTube">
            yt
          </a>
          <a href="#top" aria-label="Instagram">
            ig
          </a>
        </div>

        <nav className="footer-nav" aria-label="Нижняя навигация">
          <a href="#top">О НАС</a>
          <a href="#top">РЕДАКЦИЯ</a>
          <a href="#top">ЭТИКА</a>
          <a href="#top">ПОДДЕРЖАТЬ</a>
          <a href="#top">КОНТАКТЫ</a>
        </nav>

        <p className="copyright">Принадлежит SV,AI,AV</p>
      </footer>
      </>
    )}
    </div>
  )
}

export default App
