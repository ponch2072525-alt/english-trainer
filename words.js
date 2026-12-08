const DATA=[
  [
    "Usually",
    "Зазвичай",
    "/ˈjuːʒuəli/",
    "Adverb",
    "I usually wake up at seven.",
    "Я зазвичай прокидаюся о сьомій."
  ],
  [
    "Enough",
    "Достатньо",
    "/ɪˈnʌf/",
    "Adjective / Adverb",
    "This room is big enough.",
    "Ця кімната достатньо велика."
  ],
  [
    "Need",
    "Потребувати; потрібно",
    "/niːd/",
    "Verb",
    "I need a little more time.",
    "Мені потрібно трохи більше часу."
  ],
  [
    "Choose",
    "Обирати",
    "/tʃuːz/",
    "Verb",
    "You can choose any color.",
    "Ти можеш обрати будь-який колір."
  ],
  [
    "Remember",
    "Пам’ятати",
    "/rɪˈmembər/",
    "Verb",
    "Remember to call me.",
    "Не забудь мені зателефонувати."
  ],
  [
    "Forget",
    "Забувати",
    "/fərˈɡet/",
    "Verb",
    "Don’t forget your keys.",
    "Не забудь ключі."
  ],
  [
    "Busy",
    "Зайнятий",
    "/ˈbɪzi/",
    "Adjective",
    "I’m busy right now.",
    "Я зараз зайнятий."
  ],
  [
    "Available",
    "Доступний; вільний",
    "/əˈveɪləbl/",
    "Adjective",
    "Are you available tomorrow?",
    "Ти вільний завтра?"
  ],
  [
    "Wait",
    "Чекати",
    "/weɪt/",
    "Verb",
    "Please wait a minute.",
    "Будь ласка, зачекай хвилину."
  ],
  [
    "Improve",
    "Покращувати",
    "/ɪmˈpruːv/",
    "Verb",
    "I want to improve my English.",
    "Я хочу покращити свою англійську."
  ],
  [
    "Always",
    "Завжди",
    "/ˈɔːlweɪz/",
    "Adverb",
    "I always drink water in the morning.",
    "Я завжди п’ю воду вранці."
  ],
  [
    "Sometimes",
    "Іноді",
    "/ˈsʌmtaɪmz/",
    "Adverb",
    "Sometimes I walk to work.",
    "Іноді я ходжу на роботу пішки."
  ],
  [
    "Early",
    "Рано",
    "/ˈɜːrli/",
    "Adverb / Adjective",
    "I get up early on weekdays.",
    "У будні я встаю рано."
  ],
  [
    "Late",
    "Пізно; запізнілий",
    "/leɪt/",
    "Adverb / Adjective",
    "Sorry, I’m late.",
    "Вибач, я запізнився."
  ],
  [
    "Easy",
    "Легкий; просто",
    "/ˈiːzi/",
    "Adjective",
    "This exercise is easy.",
    "Ця вправа легка."
  ],
  [
    "Difficult",
    "Складний",
    "/ˈdɪfɪkəlt/",
    "Adjective",
    "This question is difficult.",
    "Це запитання складне."
  ],
  [
    "Learn",
    "Вивчати; навчатися",
    "/lɜːrn/",
    "Verb",
    "I learn English every day.",
    "Я вивчаю англійську щодня."
  ],
  [
    "Speak",
    "Говорити",
    "/spiːk/",
    "Verb",
    "I speak a little English.",
    "Я трохи говорю англійською."
  ],
  [
    "Understand",
    "Розуміти",
    "/ˌʌndərˈstænd/",
    "Verb",
    "I understand you.",
    "Я тебе розумію."
  ],
  [
    "Answer",
    "Відповідати; відповідь",
    "/ˈænsər/",
    "Verb / Noun",
    "Can you answer this question?",
    "Можеш відповісти на це запитання?"
  ],
  [
    "Work",
    "Працювати; робота",
    "/wɜːrk/",
    "Verb / Noun",
    "I work near the sea.",
    "Я працюю біля моря."
  ],
  [
    "Travel",
    "Подорожувати; подорож",
    "/ˈtrævəl/",
    "Verb / Noun",
    "I want to travel more.",
    "Я хочу більше подорожувати."
  ],
  [
    "Find",
    "Знаходити",
    "/faɪnd/",
    "Verb",
    "I can’t find my phone.",
    "Я не можу знайти свій телефон."
  ],
  [
    "Tell",
    "Розповідати; казати",
    "/tel/",
    "Verb",
    "Tell me the truth.",
    "Скажи мені правду."
  ],
  [
    "Feel",
    "Почуватися; відчувати",
    "/fiːl/",
    "Verb",
    "I feel good today.",
    "Сьогодні я добре почуваюся."
  ],
  [
    "Change",
    "Змінювати; зміна",
    "/tʃeɪndʒ/",
    "Verb / Noun",
    "I want to change my routine.",
    "Я хочу змінити свій розпорядок."
  ],
  [
    "Spend",
    "Проводити (час); витрачати",
    "/spend/",
    "Verb",
    "I spend time with my family.",
    "Я проводжу час із родиною."
  ],
  [
    "Bring",
    "Приносити",
    "/brɪŋ/",
    "Verb",
    "Please bring your book.",
    "Будь ласка, принеси свою книжку."
  ],
  [
    "Leave",
    "Залишати; вирушати",
    "/liːv/",
    "Verb",
    "I leave home at eight.",
    "Я виходжу з дому о восьмій."
  ],
  [
    "Ready",
    "Готовий",
    "/ˈredi/",
    "Adjective",
    "I’m ready to start.",
    "Я готовий починати."
  ],
  [
    "Because",
    "Тому що",
    "/bɪˈkɔːz/",
    "Conjunction",
    "I stayed home because it was raining.",
    "Я залишився вдома, тому що йшов дощ."
  ],
  [
    "Although",
    "Хоча",
    "/ɔːlˈðoʊ/",
    "Conjunction",
    "Although it was cold, we went out.",
    "Хоча було холодно, ми вийшли."
  ],
  [
    "Between",
    "Між",
    "/bɪˈtwiːn/",
    "Preposition",
    "The shop is between the bank and the café.",
    "Магазин між банком і кафе."
  ],
  [
    "During",
    "Протягом; під час",
    "/ˈdʊrɪŋ/",
    "Preposition",
    "I listened to music during the trip.",
    "Я слухав музику під час поїздки."
  ],
  [
    "Without",
    "Без",
    "/wɪˈðaʊt/",
    "Preposition",
    "I can’t work without coffee.",
    "Я не можу працювати без кави."
  ],
  [
    "Around",
    "Навколо; приблизно",
    "/əˈraʊnd/",
    "Preposition / Adverb",
    "We walked around the city.",
    "Ми гуляли містом."
  ],
  [
    "Almost",
    "Майже",
    "/ˈɔːlmoʊst/",
    "Adverb",
    "I’m almost ready.",
    "Я майже готовий."
  ],
  [
    "Already",
    "Вже",
    "/ɔːlˈredi/",
    "Adverb",
    "I have already eaten.",
    "Я вже поїв."
  ],
  [
    "Perhaps",
    "Можливо",
    "/pərˈhæps/",
    "Adverb",
    "Perhaps we can meet tomorrow.",
    "Можливо, ми зустрінемося завтра."
  ],
  [
    "Actually",
    "Насправді",
    "/ˈæktʃuəli/",
    "Adverb",
    "Actually, I agree with you.",
    "Насправді я з тобою згоден."
  ],
  [
    "Careful",
    "Обережний",
    "/ˈkerfəl/",
    "Adjective",
    "Be careful on the stairs.",
    "Будь обережний на сходах."
  ],
  [
    "Carefully",
    "Обережно; уважно",
    "/ˈkerfəli/",
    "Adverb",
    "Drive carefully.",
    "Кермуй обережно."
  ],
  [
    "Common",
    "Поширений; звичайний",
    "/ˈkɑːmən/",
    "Adjective",
    "This is a common mistake.",
    "Це поширена помилка."
  ],
  [
    "Different",
    "Різний; інший",
    "/ˈdɪfrənt/",
    "Adjective",
    "We have different opinions.",
    "У нас різні думки."
  ],
  [
    "Important",
    "Важливий",
    "/ɪmˈpɔːrtənt/",
    "Adjective",
    "Sleep is important.",
    "Сон важливий."
  ],
  [
    "Possible",
    "Можливий",
    "/ˈpɑːsəbl/",
    "Adjective",
    "Is it possible to pay by card?",
    "Чи можна заплатити карткою?"
  ],
  [
    "Probably",
    "Ймовірно",
    "/ˈprɑːbəbli/",
    "Adverb",
    "He will probably call later.",
    "Він, імовірно, зателефонує пізніше."
  ],
  [
    "Quiet",
    "Тихий; спокійний",
    "/ˈkwaɪət/",
    "Adjective",
    "It is quiet here.",
    "Тут тихо."
  ],
  [
    "Quickly",
    "Швидко",
    "/ˈkwɪkli/",
    "Adverb",
    "Please come quickly.",
    "Будь ласка, прийди швидко."
  ],
  [
    "Slowly",
    "Повільно",
    "/ˈsloʊli/",
    "Adverb",
    "Speak slowly, please.",
    "Говори повільно, будь ласка."
  ],
  [
    "Weather",
    "Погода",
    "/ˈweðər/",
    "Noun",
    "The weather is nice today.",
    "Сьогодні гарна погода."
  ],
  [
    "Journey",
    "Подорож; шлях",
    "/ˈdʒɜːrni/",
    "Noun",
    "The journey took three hours.",
    "Подорож тривала три години."
  ],
  [
    "Meeting",
    "Зустріч; нарада",
    "/ˈmiːtɪŋ/",
    "Noun",
    "I have a meeting at noon.",
    "У мене зустріч опівдні."
  ],
  [
    "Appointment",
    "Призначена зустріч",
    "/əˈpɔɪntmənt/",
    "Noun",
    "I have a doctor’s appointment.",
    "У мене запис до лікаря."
  ],
  [
    "Problem",
    "Проблема",
    "/ˈprɑːbləm/",
    "Noun",
    "We have a small problem.",
    "У нас невелика проблема."
  ],
  [
    "Solution",
    "Рішення; розв’язання",
    "/səˈluːʃən/",
    "Noun",
    "Let’s find a solution.",
    "Давай знайдемо рішення."
  ],
  [
    "Reason",
    "Причина",
    "/ˈriːzən/",
    "Noun",
    "What is the reason?",
    "Яка причина?"
  ],
  [
    "Chance",
    "Шанс; можливість",
    "/tʃæns/",
    "Noun",
    "Give me one more chance.",
    "Дай мені ще один шанс."
  ],
  [
    "Advice",
    "Порада",
    "/ədˈvaɪs/",
    "Noun",
    "Thanks for your advice.",
    "Дякую за твою пораду."
  ],
  [
    "Believe",
    "Вірити",
    "/bɪˈliːv/",
    "Verb",
    "I believe you.",
    "Я тобі вірю."
  ],
  [
    "Decide",
    "Вирішувати",
    "/dɪˈsaɪd/",
    "Verb",
    "We need to decide today.",
    "Нам потрібно вирішити сьогодні."
  ],
  [
    "Explain",
    "Пояснювати",
    "/ɪkˈspleɪn/",
    "Verb",
    "Can you explain this?",
    "Можеш це пояснити?"
  ],
  [
    "Expect",
    "Очікувати",
    "/ɪkˈspekt/",
    "Verb",
    "I expect good news.",
    "Я очікую хороших новин."
  ],
  [
    "Follow",
    "Слідувати; стежити",
    "/ˈfɑːloʊ/",
    "Verb",
    "Follow the instructions.",
    "Дотримуйся інструкцій."
  ],
  [
    "Happen",
    "Траплятися",
    "/ˈhæpən/",
    "Verb",
    "What happened yesterday?",
    "Що сталося вчора?"
  ],
  [
    "Keep",
    "Тримати; продовжувати",
    "/kiːp/",
    "Verb",
    "Keep the change.",
    "Залиш собі решту."
  ],
  [
    "Offer",
    "Пропонувати; пропозиція",
    "/ˈɔːfər/",
    "Verb / Noun",
    "They offered me a job.",
    "Вони запропонували мені роботу."
  ],
  [
    "Receive",
    "Отримувати",
    "/rɪˈsiːv/",
    "Verb",
    "Did you receive my message?",
    "Ти отримав моє повідомлення?"
  ],
  [
    "Suggest",
    "Пропонувати; радити",
    "/səˈdʒest/",
    "Verb",
    "What do you suggest?",
    "Що ти пропонуєш?"
  ],
  [
    "Agree",
    "Погоджуватися",
    "/əˈɡriː/",
    "Verb",
    "I agree with you.",
    "Я з тобою погоджуюся."
  ],
  [
    "Avoid",
    "Уникати",
    "/əˈvɔɪd/",
    "Verb",
    "Try to avoid mistakes.",
    "Намагайся уникати помилок."
  ],
  [
    "Continue",
    "Продовжувати",
    "/kənˈtɪnjuː/",
    "Verb",
    "Please continue reading.",
    "Будь ласка, продовжуй читати."
  ],
  [
    "Create",
    "Створювати",
    "/kriˈeɪt/",
    "Verb",
    "We can create a new plan.",
    "Ми можемо створити новий план."
  ],
  [
    "Describe",
    "Описувати",
    "/dɪˈskraɪb/",
    "Verb",
    "Can you describe the place?",
    "Можеш описати це місце?"
  ],
  [
    "Develop",
    "Розвивати; розробляти",
    "/dɪˈveləp/",
    "Verb",
    "I want to develop my skills.",
    "Я хочу розвивати свої навички."
  ],
  [
    "Discover",
    "Відкривати; знаходити",
    "/dɪˈskʌvər/",
    "Verb",
    "We discovered a nice café.",
    "Ми знайшли гарне кафе."
  ],
  [
    "Include",
    "Включати",
    "/ɪnˈkluːd/",
    "Verb",
    "The price includes breakfast.",
    "У ціну включено сніданок."
  ],
  [
    "Increase",
    "Збільшуватися; збільшувати",
    "/ɪnˈkriːs/",
    "Verb",
    "Prices may increase.",
    "Ціни можуть зрости."
  ],
  [
    "Manage",
    "Впоратися; керувати",
    "/ˈmænɪdʒ/",
    "Verb",
    "I can manage this task.",
    "Я можу впоратися з цим завданням."
  ],
  [
    "Prepare",
    "Готувати; підготувати",
    "/prɪˈper/",
    "Verb",
    "I need to prepare for work.",
    "Мені потрібно підготуватися до роботи."
  ],
  [
    "Provide",
    "Забезпечувати; надавати",
    "/prəˈvaɪd/",
    "Verb",
    "They provide good service.",
    "Вони надають хороший сервіс."
  ],
  [
    "Reduce",
    "Зменшувати",
    "/rɪˈduːs/",
    "Verb",
    "We should reduce costs.",
    "Нам слід зменшити витрати."
  ],
  [
    "Require",
    "Вимагати; потребувати",
    "/rɪˈkwaɪər/",
    "Verb",
    "This job requires experience.",
    "Ця робота потребує досвіду."
  ],
  [
    "Return",
    "Повертатися; повертати",
    "/rɪˈtɜːrn/",
    "Verb",
    "I will return tomorrow.",
    "Я повернуся завтра."
  ],
  [
    "Share",
    "Ділитися",
    "/ʃer/",
    "Verb",
    "Share your ideas with us.",
    "Поділися з нами своїми ідеями."
  ],
  [
    "Support",
    "Підтримувати; підтримка",
    "/səˈpɔːrt/",
    "Verb / Noun",
    "My friends support me.",
    "Мої друзі мене підтримують."
  ],
  [
    "Suppose",
    "Припускати",
    "/səˈpoʊz/",
    "Verb",
    "I suppose you are right.",
    "Гадаю, ти маєш рацію."
  ],
  [
    "Treat",
    "Ставитися; частувати",
    "/triːt/",
    "Verb",
    "Treat people with respect.",
    "Стався до людей з повагою."
  ],
  [
    "Wonder",
    "Цікавитися; дивуватися",
    "/ˈwʌndər/",
    "Verb",
    "I wonder what he thinks.",
    "Мені цікаво, що він думає."
  ],
  [
    "Accept",
    "Приймати",
    "/əkˈsept/",
    "Verb",
    "I accept your offer.",
    "Я приймаю твою пропозицію."
  ],
  [
    "Arrive",
    "Прибувати",
    "/əˈraɪv/",
    "Verb",
    "The train will arrive soon.",
    "Потяг скоро прибуде."
  ],
  [
    "Attend",
    "Відвідувати; бути присутнім",
    "/əˈtend/",
    "Verb",
    "I attend English classes.",
    "Я відвідую заняття з англійської."
  ],
  [
    "Book",
    "Бронювати; книга",
    "/bʊk/",
    "Verb / Noun",
    "I want to book a room.",
    "Я хочу забронювати номер."
  ],
  [
    "Cancel",
    "Скасовувати",
    "/ˈkænsəl/",
    "Verb",
    "They had to cancel the meeting.",
    "Їм довелося скасувати зустріч."
  ],
  [
    "Check",
    "Перевіряти",
    "/tʃek/",
    "Verb",
    "Please check the address.",
    "Будь ласка, перевір адресу."
  ],
  [
    "Compare",
    "Порівнювати",
    "/kəmˈper/",
    "Verb",
    "Let’s compare the prices.",
    "Давай порівняємо ціни."
  ],
  [
    "Complete",
    "Завершувати; повний",
    "/kəmˈpliːt/",
    "Verb / Adjective",
    "I completed the task.",
    "Я завершив завдання."
  ],
  [
    "Deliver",
    "Доставляти",
    "/dɪˈlɪvər/",
    "Verb",
    "They deliver food every day.",
    "Вони доставляють їжу щодня."
  ],
  [
    "Enter",
    "Входити; вводити",
    "/ˈentər/",
    "Verb",
    "Please enter your name.",
    "Будь ласка, введи своє ім’я."
  ],
  [
    "Fail",
    "Не вдатися; провалити",
    "/feɪl/",
    "Verb",
    "Don’t be afraid to fail.",
    "Не бійся зазнати невдачі."
  ]
];
