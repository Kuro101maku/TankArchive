// Источники проверены по статьям Википедии 25.12.2026. Не добавляйте цифры без ссылки.
export type Scope = 'variant' | 'family';
export type Era = 'ww2' | 'early-cold' | 'late-cold';
export interface Source { title: string; url: string }
export interface Fact { label: string; value: string; scope: Scope; source: Source; note?: string }
export interface Paragraph { text: string; scope: Scope; sources: Source[] }
export interface YearModel { name: string; period: string; text: string; source: Source }
export interface Highlight { title: string; text: string; scope: Scope; source: Source }
export interface Photo { file: string; width: number; height: number; caption: string; author: string; license: string; licenseUrl: string | null; pageUrl: string }
export interface Tank { id: string; name: string; subtitle: string; country: string; era: Era; years: string; lead: string; history: Paragraph[]; facts: Fact[]; models?: YearModel[]; highlight: Highlight; photo: Photo }

export const eraLabels: Record<Era, string> = { ww2: 'Вторая мировая', 'early-cold': 'Ранняя холодная война', 'late-cold': 'Поздняя холодная война' };

export const tanks: Tank[] = [
  {
    "id": "t-34-85",
    "name": "Т-34-85",
    "subtitle": "Средний танк",
    "country": "СССР",
    "era": "ww2",
    "years": "1944–1945",
    "lead": "Трёхместная башня 1944 года дала «тридцатьчетвёрке» вторую жизнь.",
    "history": [
      {
        "text": "В 1937 году Михаил Кошкин возглавил конструкторскую группу в Харькове, которой поручили создать замену танкам БТ.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: T-34",
            "url": "https://en.wikipedia.org/wiki/T-34"
          }
        ]
      },
      {
        "text": "После начала войны харьковский завод эвакуировали в Нижний Тагил. Переездом инженеров, рабочих и оборудования лично руководил Александр Морозов.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: T-34",
            "url": "https://en.wikipedia.org/wiki/T-34"
          }
        ]
      },
      {
        "text": "В 1944 году в производство пошёл Т-34-85 с увеличенной трёхместной башней: в экипаже появилось место ещё для одного человека.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: T-34",
            "url": "https://en.wikipedia.org/wiki/T-34"
          }
        ]
      },
      {
        "text": "После войны выпуск по лицензии наладили в Польше и Чехословакии. К 1956 году там собрали 1 380 и 3 185 машин соответственно.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: T-34",
            "url": "https://en.wikipedia.org/wiki/T-34"
          }
        ]
      }
    ],
    "facts": [
      {
        "label": "Производство",
        "value": "1944–1945",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: T-34",
          "url": "https://en.wikipedia.org/wiki/T-34"
        }
      },
      {
        "label": "Выпуск 1944–1945 гг.",
        "value": "22 609",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: T-34",
          "url": "https://en.wikipedia.org/wiki/T-34"
        }
      },
      {
        "label": "Боевая масса",
        "value": "около 32 т",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: T-34",
          "url": "https://en.wikipedia.org/wiki/T-34"
        }
      },
      {
        "label": "Двигатель",
        "value": "дизель В-2-34, V12",
        "scope": "family",
        "source": {
          "title": "Wikipedia: T-34",
          "url": "https://en.wikipedia.org/wiki/T-34"
        }
      },
      {
        "label": "Конструкторская школа",
        "value": "КБ Харьковского завода",
        "scope": "family",
        "source": {
          "title": "Wikipedia: T-34",
          "url": "https://en.wikipedia.org/wiki/T-34"
        }
      }
    ],
    "models": [
      {
        "name": "Модель 1943",
        "period": "февраль — март 1944",
        "text": "Короткая ранняя серия завода № 112.",
        "source": {
          "title": "Wikipedia: T-34 variants",
          "url": "https://en.wikipedia.org/wiki/T-34_variants"
        }
      },
      {
        "name": "Модель 1944",
        "period": "март — декабрь 1944",
        "text": "Основная серия, выпускавшаяся с весны до конца года.",
        "source": {
          "title": "Wikipedia: T-34 variants",
          "url": "https://en.wikipedia.org/wiki/T-34_variants"
        }
      },
      {
        "name": "Модель 1945",
        "period": "1944–1945",
        "text": "Позднее исполнение военного времени.",
        "source": {
          "title": "Wikipedia: T-34 variants",
          "url": "https://en.wikipedia.org/wiki/T-34_variants"
        }
      }
    ],
    "photo": {
      "file": "https://commons.wikimedia.org/wiki/Special:FilePath/T-34-85_Tank_at_the_Imperial_War_Museum.jpg",
      "width": 1280,
      "height": 854,
      "caption": "Т-34-85 в Имперском военном музее, Лондон.",
      "author": "Peter Trimming",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "pageUrl": "https://commons.wikimedia.org/wiki/File:T-34-85_Tank_at_the_Imperial_War_Museum.jpg"
    },
    "highlight": {
      "title": "Откуда число 34",
      "text": "Кошкин выбрал индекс в память о 1934 годе: тогда он начал обдумывать новый танк и тогда же вышло постановление о расширении бронетанковых сил.",
      "scope": "family",
      "source": {
        "title": "Wikipedia: T-34",
        "url": "https://en.wikipedia.org/wiki/T-34"
      }
    }
  },
  {
    "id": "panzer-iv-h",
    "name": "Panzer IV Ausf. H",
    "subtitle": "Pz.Kpfw. IV, средний танк",
    "country": "Германия",
    "era": "ww2",
    "years": "1943–1944",
    "lead": "Зрелый вариант самого долгоживущего немецкого танка войны.",
    "history": [
      {
        "text": "Замысел машины связывают с Гейнцем Гудерианом. Требования к «среднему трактору», как танк называли в документах, армия составила в январе 1934 года.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: Panzer IV",
            "url": "https://en.wikipedia.org/wiki/Panzer_IV"
          }
        ]
      },
      {
        "text": "Серийный выпуск начался в 1936 году на заводе Krupp-Grusonwerk в Магдебурге. Позже танк собирали также Vomag и Nibelungenwerk.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: Panzer IV",
            "url": "https://en.wikipedia.org/wiki/Panzer_IV"
          }
        ]
      },
      {
        "text": "Ausführung H выпускали с июня 1943 по февраль 1944 года. Он получил шестиступенчатую коробку передач SSG77, взятую от Panzer III.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: Panzer IV",
            "url": "https://en.wikipedia.org/wiki/Panzer_IV"
          }
        ]
      },
      {
        "text": "Panzer IV поставляли союзникам: около 300 машин получили Финляндия, Румыния, Испания и Болгария.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: Panzer IV",
            "url": "https://en.wikipedia.org/wiki/Panzer_IV"
          }
        ]
      }
    ],
    "facts": [
      {
        "label": "Производство",
        "value": "июнь 1943 — февраль 1944",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Panzer IV",
          "url": "https://en.wikipedia.org/wiki/Panzer_IV"
        }
      },
      {
        "label": "Выпуск",
        "value": "около 2 324",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Panzer IV",
          "url": "https://en.wikipedia.org/wiki/Panzer_IV"
        }
      },
      {
        "label": "Боевая масса",
        "value": "25,0 т",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Panzer IV",
          "url": "https://en.wikipedia.org/wiki/Panzer_IV"
        }
      },
      {
        "label": "Экипаж",
        "value": "5 человек",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Panzer IV",
          "url": "https://en.wikipedia.org/wiki/Panzer_IV"
        }
      },
      {
        "label": "Длина",
        "value": "5,92 м; 7,02 м с учётом ствола",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Panzer IV",
          "url": "https://en.wikipedia.org/wiki/Panzer_IV"
        }
      },
      {
        "label": "Ширина × высота",
        "value": "2,88 × 2,68 м",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Panzer IV",
          "url": "https://en.wikipedia.org/wiki/Panzer_IV"
        }
      },
      {
        "label": "Двигатель",
        "value": "Maybach HL120 TRM, 300 л. с.",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Panzer IV",
          "url": "https://en.wikipedia.org/wiki/Panzer_IV"
        }
      },
      {
        "label": "Разработчик",
        "value": "Krupp",
        "scope": "family",
        "source": {
          "title": "Wikipedia: Panzer IV",
          "url": "https://en.wikipedia.org/wiki/Panzer_IV"
        }
      }
    ],
    "photo": {
      "file": "https://commons.wikimedia.org/wiki/Special:FilePath/Panzerkampfwagen_IV_Ausf_H.jpg",
      "width": 1280,
      "height": 691,
      "caption": "Panzer IV Ausf. H в танковом музее в Туне, Швейцария.",
      "author": "Sandstein",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "pageUrl": "https://commons.wikimedia.org/wiki/File:Panzerkampfwagen_IV_Ausf_H.jpg"
    },
    "highlight": {
      "title": "Долгая служба",
      "text": "Сирия получила 17 машин из Испании и использовала их ещё в 1967 году, во время Шестидневной войны.",
      "scope": "family",
      "source": {
        "title": "Wikipedia: Panzer IV",
        "url": "https://en.wikipedia.org/wiki/Panzer_IV"
      }
    }
  },
  {
    "id": "m4a3e8",
    "name": "M4A3E8 Sherman",
    "subtitle": "M4A3(76)W HVSS, «Easy Eight»",
    "country": "США",
    "era": "ww2",
    "years": "1944–1945",
    "lead": "«Easy Eight»: широкие гусеницы и заметно более мягкий ход.",
    "history": [
      {
        "text": "M4 пришёл на смену M3 Lee. Требования к новой машине подготовили в августе 1940 года, а прототип T6 закончили 2 сентября 1941 года.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: M4 Sherman",
            "url": "https://en.wikipedia.org/wiki/M4_Sherman"
          }
        ]
      },
      {
        "text": "В августе 1944 года M4A3 первым начали выпускать с подвеской HVSS и широкими гусеницами. Эти машины собирал Детройтский танковый арсенал.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: M4 Sherman",
            "url": "https://en.wikipedia.org/wiki/M4_Sherman"
          }
        ]
      },
      {
        "text": "В декабре 1944 года такие танки впервые вступили в бой, а в Корее M4A3E8 стал основным танком армии США.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: M4 Sherman",
            "url": "https://en.wikipedia.org/wiki/M4_Sherman"
          }
        ]
      },
      {
        "text": "В США «Шерманы» заменили машинами семейства Patton к концу 1950-х. Последние из них Парагвай списал только в 2018 году.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: M4 Sherman",
            "url": "https://en.wikipedia.org/wiki/M4_Sherman"
          }
        ]
      }
    ],
    "facts": [
      {
        "label": "Производство",
        "value": "1944 — апрель 1945",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: M4 Sherman",
          "url": "https://en.wikipedia.org/wiki/M4_Sherman"
        }
      },
      {
        "label": "Выпуск",
        "value": "2 617",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: M4 Sherman",
          "url": "https://en.wikipedia.org/wiki/M4_Sherman"
        }
      },
      {
        "label": "Экипаж",
        "value": "5 человек",
        "scope": "family",
        "source": {
          "title": "Wikipedia: M4 Sherman",
          "url": "https://en.wikipedia.org/wiki/M4_Sherman"
        }
      },
      {
        "label": "Двигатель",
        "value": "бензиновый Ford GAA V8",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: M4 Sherman",
          "url": "https://en.wikipedia.org/wiki/M4_Sherman"
        }
      },
      {
        "label": "Завод",
        "value": "Детройтский танковый арсенал",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: M4 Sherman",
          "url": "https://en.wikipedia.org/wiki/M4_Sherman"
        }
      }
    ],
    "photo": {
      "file": "https://commons.wikimedia.org/wiki/Special:FilePath/M4A3E8.JPG",
      "width": 1280,
      "height": 856,
      "caption": "M4A3E8 в музее Паттона, Форт-Нокс, 2003 год.",
      "author": "Yellowute at English Wikipedia",
      "license": "Public domain",
      "licenseUrl": null,
      "pageUrl": "https://commons.wikimedia.org/wiki/File:M4A3E8.JPG"
    },
    "highlight": {
      "title": "Два имени",
      "text": "Sherman танк назвали британцы, в честь генерала Гражданской войны в США. «Easy Eight» выросло из опытного индекса E8 и плавного хода.",
      "scope": "family",
      "source": {
        "title": "Wikipedia: M4 Sherman",
        "url": "https://en.wikipedia.org/wiki/M4_Sherman"
      }
    }
  },
  {
    "id": "churchill-vii",
    "name": "Churchill Mk VII",
    "subtitle": "A22F, пехотный танк",
    "country": "Великобритания",
    "era": "ww2",
    "years": "с 1944",
    "lead": "Сварной корпус и широкое шасси: второе крупное обновление «Черчилля».",
    "history": [
      {
        "text": "Churchill задумывали как пехотный танк, способный идти по местности, изрытой воронками. Над проектом работали Harland & Wolff и Vauxhall.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: Churchill tank",
            "url": "https://en.wikipedia.org/wiki/Churchill_tank"
          }
        ]
      },
      {
        "text": "Первые четыре прототипа были готовы к июню 1940 года, когда Британия ждала вторжения.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: Churchill tank",
            "url": "https://en.wikipedia.org/wiki/Churchill_tank"
          }
        ]
      },
      {
        "text": "Mk VII получил более широкое шасси, а клёпаную конструкцию сменила сварная.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: Churchill tank",
            "url": "https://en.wikipedia.org/wiki/Churchill_tank"
          }
        ]
      },
      {
        "text": "Боевой дебют состоялся в Нормандии в 1944 году. Затем Mk VII служил в Западной Европе, Италии и Корее.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: Churchill tank",
            "url": "https://en.wikipedia.org/wiki/Churchill_tank"
          }
        ]
      },
      {
        "text": "По программе военной помощи 344 «Черчилля» отправили в СССР. В Ирландии последние машины служили до 1969 года.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: Churchill tank",
            "url": "https://en.wikipedia.org/wiki/Churchill_tank"
          }
        ]
      }
    ],
    "facts": [
      {
        "label": "Начало производства",
        "value": "1944",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Churchill tank",
          "url": "https://en.wikipedia.org/wiki/Churchill_tank"
        }
      },
      {
        "label": "Боевая масса",
        "value": "около 40,7 т",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Churchill tank",
          "url": "https://en.wikipedia.org/wiki/Churchill_tank"
        }
      },
      {
        "label": "Экипаж",
        "value": "5 человек",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Churchill tank",
          "url": "https://en.wikipedia.org/wiki/Churchill_tank"
        }
      },
      {
        "label": "Длина",
        "value": "7,44 м",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Churchill tank",
          "url": "https://en.wikipedia.org/wiki/Churchill_tank"
        }
      },
      {
        "label": "Ширина × высота",
        "value": "3,25 × 2,49 м",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Churchill tank",
          "url": "https://en.wikipedia.org/wiki/Churchill_tank"
        }
      },
      {
        "label": "Двигатель",
        "value": "Bedford, 12 цилиндров, 350 л. с.",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Churchill tank",
          "url": "https://en.wikipedia.org/wiki/Churchill_tank"
        }
      },
      {
        "label": "Разработчик",
        "value": "Vauxhall Motors",
        "scope": "family",
        "source": {
          "title": "Wikipedia: Churchill tank",
          "url": "https://en.wikipedia.org/wiki/Churchill_tank"
        }
      }
    ],
    "photo": {
      "file": "https://commons.wikimedia.org/wiki/Special:FilePath/A22F_Churchill_VII_%E2%80%98T173250%E2%80%99_-_IWM_Duxford.jpg",
      "width": 1280,
      "height": 853,
      "caption": "Churchill VII (T173250) в Имперском военном музее, Даксфорд.",
      "author": "Alan Wilson",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "pageUrl": "https://commons.wikimedia.org/wiki/File:A22F_Churchill_VII_%E2%80%98T173250%E2%80%99_-_IWM_Duxford.jpg"
    },
    "highlight": {
      "title": "Тигр № 131",
      "text": "В апреле 1943 года с участием «Черчиллей» был захвачен Tiger 131, первый «Тигр», доставшийся западным союзникам.",
      "scope": "family",
      "source": {
        "title": "Wikipedia: Churchill tank",
        "url": "https://en.wikipedia.org/wiki/Churchill_tank"
      }
    }
  },
  {
    "id": "centurion-mk3",
    "name": "Centurion Mk 3",
    "subtitle": "A41, крейсерский / основной танк",
    "country": "Великобритания",
    "era": "early-cold",
    "years": "с 1948",
    "lead": "Самая массовая марка британского «Центуриона».",
    "history": [
      {
        "text": "Проект A41 начали в 1943 году. Шесть прототипов прибыли в Бельгию в мае 1945 года, меньше чем через месяц после окончания войны в Европе.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: Centurion (tank)",
            "url": "https://en.wikipedia.org/wiki/Centurion_(tank)"
          }
        ]
      },
      {
        "text": "Проектированием Mk 1–3 руководила компания AEC. Серийные машины выпускали Leyland, королевские заводы в Лидсе и Вулвиче и Vickers.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: Centurion (tank)",
            "url": "https://en.wikipedia.org/wiki/Centurion_(tank)"
          }
        ]
      },
      {
        "text": "Производство Mk 3 началось в 1948 году. Многие ранние «Центурионы» затем переделали под этот стандарт.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: Centurion (tank)",
            "url": "https://en.wikipedia.org/wiki/Centurion_(tank)"
          }
        ]
      },
      {
        "text": "В ноябре 1950 года Mk 3 8-го гусарского полка высадились в Пусане и участвовали в Корейской войне.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: Centurion (tank)",
            "url": "https://en.wikipedia.org/wiki/Centurion_(tank)"
          }
        ]
      }
    ],
    "facts": [
      {
        "label": "Начало производства",
        "value": "1948",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Centurion (tank)",
          "url": "https://en.wikipedia.org/wiki/Centurion_(tank)"
        }
      },
      {
        "label": "Выпуск",
        "value": "2 833",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Centurion (tank)",
          "url": "https://en.wikipedia.org/wiki/Centurion_(tank)"
        }
      },
      {
        "label": "Экипаж",
        "value": "4 человека",
        "scope": "family",
        "source": {
          "title": "Wikipedia: Centurion (tank)",
          "url": "https://en.wikipedia.org/wiki/Centurion_(tank)"
        }
      },
      {
        "label": "Двигатель",
        "value": "Rolls-Royce Meteor",
        "scope": "family",
        "source": {
          "title": "Wikipedia: Centurion (tank)",
          "url": "https://en.wikipedia.org/wiki/Centurion_(tank)"
        }
      },
      {
        "label": "Руководство проектированием",
        "value": "AEC",
        "scope": "family",
        "source": {
          "title": "Wikipedia: Centurion (tank)",
          "url": "https://en.wikipedia.org/wiki/Centurion_(tank)"
        }
      }
    ],
    "photo": {
      "file": "https://commons.wikimedia.org/wiki/Special:FilePath/Centurion_Mk_3_front-left_2017_Bovington.jpg",
      "width": 1280,
      "height": 853,
      "caption": "Centurion Mk 3 в танковом музее в Бовингтоне.",
      "author": "Morio",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "pageUrl": "https://commons.wikimedia.org/wiki/File:Centurion_Mk_3_front-left_2017_Bovington.jpg"
    },
    "highlight": {
      "title": "The Atomic Tank",
      "text": "Австралийский Mk 3 с номером 169041 в 1953 году поставили на ядерных испытаниях в Эму-Филд. Танк уцелел, получил прозвище «Атомный» и позднее служил во Вьетнаме.",
      "scope": "variant",
      "source": {
        "title": "Wikipedia: Centurion (tank)",
        "url": "https://en.wikipedia.org/wiki/Centurion_(tank)"
      }
    }
  },
  {
    "id": "is-2",
    "name": "ИС-2 образца 1944 года",
    "subtitle": "Тяжёлый танк",
    "country": "СССР",
    "era": "ww2",
    "years": "1944",
    "lead": "Переработанный лоб корпуса отличает модель 1944 года.",
    "history": [
      {
        "text": "Разработка началась в 1943 году, после захвата немецкого «Тигра». Опытный «объект 237» создавали под руководством Ж. Я. Котина и Н. Л. Духова.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: IS-2",
            "url": "https://en.wikipedia.org/wiki/IS-2"
          }
        ]
      },
      {
        "text": "Танки серии строил ленинградский Кировский завод, а также УЗТМ.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: IS-2",
            "url": "https://en.wikipedia.org/wiki/IS-2"
          }
        ]
      },
      {
        "text": "Модель 1944 года получила новый цельнолитой лоб корпуса без люка-пробки механика-водителя. Модель 1943 года она сменила не полностью.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: IS-2",
            "url": "https://en.wikipedia.org/wiki/IS-2"
          }
        ]
      },
      {
        "text": "В Советской армии ИС-2 дослужили до начала 1970-х, а на Кубе, в Китае и КНДР оставались в строю ещё дольше.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: IS-2",
            "url": "https://en.wikipedia.org/wiki/IS-2"
          }
        ]
      }
    ],
    "facts": [
      {
        "label": "Появление",
        "value": "конец 1944",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: IS-2",
          "url": "https://en.wikipedia.org/wiki/IS-2"
        }
      },
      {
        "label": "Боевая масса",
        "value": "46 т",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: IS-2",
          "url": "https://en.wikipedia.org/wiki/IS-2"
        }
      },
      {
        "label": "Экипаж",
        "value": "4 человека",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: IS-2",
          "url": "https://en.wikipedia.org/wiki/IS-2"
        }
      },
      {
        "label": "Длина",
        "value": "9,90 м",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: IS-2",
          "url": "https://en.wikipedia.org/wiki/IS-2"
        }
      },
      {
        "label": "Ширина × высота",
        "value": "3,09 × 2,73 м",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: IS-2",
          "url": "https://en.wikipedia.org/wiki/IS-2"
        }
      },
      {
        "label": "Двигатель",
        "value": "дизель семейства В-2, V12",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: IS-2",
          "url": "https://en.wikipedia.org/wiki/IS-2"
        }
      },
      {
        "label": "Конструкторское бюро",
        "value": "СКБ-2",
        "scope": "family",
        "source": {
          "title": "Wikipedia: IS-2",
          "url": "https://en.wikipedia.org/wiki/IS-2"
        }
      }
    ],
    "photo": {
      "file": "https://commons.wikimedia.org/wiki/Special:FilePath/IS2_Dresden_1.jpg",
      "width": 1280,
      "height": 1143,
      "caption": "ИС-2 в Военно-историческом музее бундесвера, Дрезден.",
      "author": "Darkone",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "pageUrl": "https://commons.wikimedia.org/wiki/File:IS2_Dresden_1.jpg"
    },
    "highlight": {
      "title": "География службы",
      "text": "Кроме СССР танки ИС-2 были в армиях Польши, Чехословакии, ГДР, Венгрии, Румынии, Китая, КНДР и Кубы.",
      "scope": "family",
      "source": {
        "title": "Wikipedia: IS-2",
        "url": "https://en.wikipedia.org/wiki/IS-2"
      }
    }
  },
  {
    "id": "t-55a",
    "name": "Т-55А",
    "subtitle": "Средний танк",
    "country": "СССР",
    "era": "early-cold",
    "years": "с 1961",
    "lead": "Модификация 1961 года из самого массового танкового семейства.",
    "history": [
      {
        "text": "Первый прототип будущего Т-54, «объект 137», построили в Нижнем Тагиле к концу 1945 года.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: T-54/T-55",
            "url": "https://en.wikipedia.org/wiki/T-54/T-55"
          }
        ]
      },
      {
        "text": "Т-55 вырос из Т-54: он получил новую башню, больший запас топлива и двигатель В-55.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: T-54/T-55",
            "url": "https://en.wikipedia.org/wiki/T-54/T-55"
          }
        ]
      },
      {
        "text": "Т-55А появился в 1961 году. Позже на его основе сделали командирский Т-55АК.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: T-54/T-55",
            "url": "https://en.wikipedia.org/wiki/T-54/T-55"
          }
        ]
      },
      {
        "text": "Машины семейства выпускали в СССР, Польше и Чехословакии. Общий тираж оценивают в 96 500–100 000 танков.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: T-54/T-55",
            "url": "https://en.wikipedia.org/wiki/T-54/T-55"
          }
        ]
      }
    ],
    "facts": [
      {
        "label": "Появление",
        "value": "1961",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: T-54/T-55",
          "url": "https://en.wikipedia.org/wiki/T-54/T-55"
        }
      },
      {
        "label": "Экипаж",
        "value": "4 человека",
        "scope": "family",
        "source": {
          "title": "Wikipedia: T-54/T-55",
          "url": "https://en.wikipedia.org/wiki/T-54/T-55"
        }
      },
      {
        "label": "Двигатель",
        "value": "дизель В-55, V12",
        "scope": "family",
        "source": {
          "title": "Wikipedia: T-54/T-55",
          "url": "https://en.wikipedia.org/wiki/T-54/T-55"
        }
      },
      {
        "label": "Где выпускали семейство",
        "value": "СССР, Польша, Чехословакия",
        "scope": "family",
        "source": {
          "title": "Wikipedia: T-54/T-55",
          "url": "https://en.wikipedia.org/wiki/T-54/T-55"
        }
      }
    ],
    "photo": {
      "file": "https://commons.wikimedia.org/wiki/Special:FilePath/T-55A_%E2%80%93_Kubinka_Tank_Museum_(37944773772).jpg",
      "width": 1280,
      "height": 853,
      "caption": "Т-55А в танковом музее в Кубинке.",
      "author": "Alan Wilson",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
      "pageUrl": "https://commons.wikimedia.org/wiki/File:T-55A_%E2%80%93_Kubinka_Tank_Museum_(37944773772).jpg"
    },
    "highlight": {
      "title": "Китайская ветвь",
      "text": "С 1958 года на заводе в Баотоу выпускали Type 59, китайскую версию Т-54А.",
      "scope": "family",
      "source": {
        "title": "Wikipedia: T-54/T-55",
        "url": "https://en.wikipedia.org/wiki/T-54/T-55"
      }
    }
  },
  {
    "id": "leopard-1a5",
    "name": "Leopard 1A5",
    "subtitle": "Основной боевой танк",
    "country": "Германия",
    "era": "late-cold",
    "years": "с 1986",
    "lead": "Вторая молодость западногерманского «Леопарда».",
    "history": [
      {
        "text": "В ноябре 1956 года начался проект нового танка на замену американским M47 и M48. В 1963 году победил прототип Porsche.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: Leopard 1",
            "url": "https://en.wikipedia.org/wiki/Leopard_1"
          }
        ]
      },
      {
        "text": "Серийные машины с 1965 по 1984 год строили Krauss-Maffei и итальянская OTO Melara.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: Leopard 1",
            "url": "https://en.wikipedia.org/wiki/Leopard_1"
          }
        ]
      },
      {
        "text": "Программа 1A5 началась в 1980 году: так переоборудовали уже имевшиеся Leopard 1A1A1.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: Leopard 1",
            "url": "https://en.wikipedia.org/wiki/Leopard_1"
          }
        ]
      },
      {
        "text": "Первую машину передали в декабре 1986 года. Многие 1A5 бундесвера затем служили в частях на территории бывшей ГДР.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: Leopard 1",
            "url": "https://en.wikipedia.org/wiki/Leopard_1"
          }
        ]
      }
    ],
    "facts": [
      {
        "label": "Первая поставка",
        "value": "декабрь 1986",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Leopard 1",
          "url": "https://en.wikipedia.org/wiki/Leopard_1"
        }
      },
      {
        "label": "Переоборудовано",
        "value": "1 225 машин для бундесвера",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: Leopard 1",
          "url": "https://en.wikipedia.org/wiki/Leopard_1"
        }
      },
      {
        "label": "Экипаж",
        "value": "4 человека",
        "scope": "family",
        "source": {
          "title": "Wikipedia: Leopard 1",
          "url": "https://en.wikipedia.org/wiki/Leopard_1"
        }
      },
      {
        "label": "Двигатель",
        "value": "дизель MTU MB 838, 10 цилиндров",
        "scope": "family",
        "source": {
          "title": "Wikipedia: Leopard 1",
          "url": "https://en.wikipedia.org/wiki/Leopard_1"
        }
      },
      {
        "label": "Разработчик",
        "value": "Porsche",
        "scope": "family",
        "source": {
          "title": "Wikipedia: Leopard 1",
          "url": "https://en.wikipedia.org/wiki/Leopard_1"
        }
      }
    ],
    "photo": {
      "file": "https://commons.wikimedia.org/wiki/Special:FilePath/Leopard_1A5.jpg",
      "width": 1280,
      "height": 840,
      "caption": "Leopard 1A5 на военно-историческом дне в Уффенхайме, 2015 год.",
      "author": "Rainer Lippert",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "pageUrl": "https://commons.wikimedia.org/wiki/File:Leopard_1A5.jpg"
    },
    "highlight": {
      "title": "Миссия в Боснии",
      "text": "В 1994 году датские Leopard 1A5 служили в составе миротворческих сил. Один из эпизодов той миссии вошёл в историю армии Дании как операция «Бёллебанк».",
      "scope": "variant",
      "source": {
        "title": "Wikipedia: Leopard 1",
        "url": "https://en.wikipedia.org/wiki/Leopard_1"
      }
    }
  },
  {
    "id": "m1a1",
    "name": "M1A1 Abrams",
    "subtitle": "Основной боевой танк",
    "country": "США",
    "era": "late-cold",
    "years": "1985–1993",
    "lead": "Первое крупное развитие «Абрамса», известное по войне 1991 года.",
    "history": [
      {
        "text": "После отмены совместного с ФРГ проекта MBT-70 США начали новую программу. Танк проектировала Chrysler Defense с 1972 по 1976 год.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: M1 Abrams",
            "url": "https://en.wikipedia.org/wiki/M1_Abrams"
          }
        ]
      },
      {
        "text": "Серийную сборку наладили на танковом заводе в городе Лайма, штат Огайо.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: M1 Abrams",
            "url": "https://en.wikipedia.org/wiki/M1_Abrams"
          }
        ]
      },
      {
        "text": "M1A1 выпускали с 1985 по 1993 год. Для освобождения Кувейта армия США отправила 1 956 таких машин.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: M1 Abrams",
            "url": "https://en.wikipedia.org/wiki/M1_Abrams"
          }
        ]
      },
      {
        "text": "Морская пехота США использовала M1A1 до 2021 года, когда отказалась от танковых подразделений.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: M1 Abrams",
            "url": "https://en.wikipedia.org/wiki/M1_Abrams"
          }
        ]
      }
    ],
    "facts": [
      {
        "label": "Производство",
        "value": "1985–1993",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: M1 Abrams",
          "url": "https://en.wikipedia.org/wiki/M1_Abrams"
        }
      },
      {
        "label": "Выпуск",
        "value": "около 5 000",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: M1 Abrams",
          "url": "https://en.wikipedia.org/wiki/M1_Abrams"
        }
      },
      {
        "label": "Боевая масса",
        "value": "около 57 т",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: M1 Abrams",
          "url": "https://en.wikipedia.org/wiki/M1_Abrams"
        }
      },
      {
        "label": "Экипаж",
        "value": "4 человека",
        "scope": "family",
        "source": {
          "title": "Wikipedia: M1 Abrams",
          "url": "https://en.wikipedia.org/wiki/M1_Abrams"
        }
      },
      {
        "label": "Двигатель",
        "value": "газовая турбина AGT1500, 1 500 л. с.",
        "scope": "family",
        "source": {
          "title": "Wikipedia: M1 Abrams",
          "url": "https://en.wikipedia.org/wiki/M1_Abrams"
        }
      },
      {
        "label": "Разработчик",
        "value": "Chrysler Defense",
        "scope": "family",
        "source": {
          "title": "Wikipedia: M1 Abrams",
          "url": "https://en.wikipedia.org/wiki/M1_Abrams"
        }
      }
    ],
    "photo": {
      "file": "https://commons.wikimedia.org/wiki/Special:FilePath/Front_left%2C_M1A1%2C_AHM%2C_2024-04-28.jpg",
      "width": 1280,
      "height": 960,
      "caption": "M1A1 в Американском музее наследия (American Heritage Museum), 2024 год.",
      "author": "Joshbaumgartner",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "pageUrl": "https://commons.wikimedia.org/wiki/File:Front_left,_M1A1,_AHM,_2024-04-28.jpg"
    },
    "highlight": {
      "title": "Шепчущая смерть",
      "text": "Так прозвали M1 на учениях Reforger в 1982 году: турбина работала заметно тише дизелей.",
      "scope": "family",
      "source": {
        "title": "Wikipedia: M1 Abrams",
        "url": "https://en.wikipedia.org/wiki/M1_Abrams"
      }
    }
  },
  {
    "id": "t-72b",
    "name": "Т-72Б",
    "subtitle": "Объект 184, основной боевой танк",
    "country": "СССР",
    "era": "late-cold",
    "years": "с 1985",
    "lead": "«Объект 184»: крупная модернизация середины 1980-х.",
    "history": [
      {
        "text": "Т-72 создавали в Нижнем Тагиле на Уралвагонзаводе под руководством Л. Н. Карцева и В. Н. Венедиктова.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: T-72",
            "url": "https://en.wikipedia.org/wiki/T-72"
          }
        ]
      },
      {
        "text": "В основу легли наработки по Т-64 и опытному «объекту 167М». Семейство состояло на вооружении более чем 40 стран.",
        "scope": "family",
        "sources": [
          {
            "title": "Wikipedia: T-72",
            "url": "https://en.wikipedia.org/wiki/T-72"
          }
        ]
      },
      {
        "text": "Т-72Б приняли на службу в 1985 году.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: T-72",
            "url": "https://en.wikipedia.org/wiki/T-72"
          }
        ]
      },
      {
        "text": "Более мощный двигатель В-84-1 компенсировал возросшую массу машины.",
        "scope": "variant",
        "sources": [
          {
            "title": "Wikipedia: T-72",
            "url": "https://en.wikipedia.org/wiki/T-72"
          }
        ]
      }
    ],
    "facts": [
      {
        "label": "Принят на службу",
        "value": "1985",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: T-72",
          "url": "https://en.wikipedia.org/wiki/T-72"
        }
      },
      {
        "label": "Боевая масса",
        "value": "44,5 т",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: T-72",
          "url": "https://en.wikipedia.org/wiki/T-72"
        }
      },
      {
        "label": "Экипаж",
        "value": "3 человека",
        "scope": "family",
        "source": {
          "title": "Wikipedia: T-72",
          "url": "https://en.wikipedia.org/wiki/T-72"
        }
      },
      {
        "label": "Двигатель",
        "value": "дизель В-84-1, 840 л. с.",
        "scope": "variant",
        "source": {
          "title": "Wikipedia: T-72",
          "url": "https://en.wikipedia.org/wiki/T-72"
        }
      },
      {
        "label": "Разработчик",
        "value": "КБ Уралвагонзавода",
        "scope": "family",
        "source": {
          "title": "Wikipedia: T-72",
          "url": "https://en.wikipedia.org/wiki/T-72"
        }
      }
    ],
    "photo": {
      "file": "https://commons.wikimedia.org/wiki/Special:FilePath/Victory_Day_in_Kaliningrad_2017-05-09_43.jpg",
      "width": 1280,
      "height": 853,
      "caption": "Танки Т-72Б на параде Победы в Калининграде, 2017 год.",
      "author": "Alexandr Podgorchuk / Klops.ru",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "pageUrl": "https://commons.wikimedia.org/wiki/File:Victory_Day_in_Kaliningrad_2017-05-09_43.jpg"
    },
    "highlight": {
      "title": "Имя «Урал»",
      "text": "Во время разработки танк носил обозначение «Урал», по горам, рядом с которыми стоит завод.",
      "scope": "family",
      "source": {
        "title": "Wikipedia: T-72",
        "url": "https://en.wikipedia.org/wiki/T-72"
      }
    }
  }
];
