## Логика веб приложения
### Страницы сайта
- Страница авторизации / регистрации
- Главная страница (в которой будут разделы новостей и финансовых новостей)
- Страница определенной новости
- Страница "о проекте" (коротко описать кто сделал, зачем сделал, НАДО ЕЩЕ ПРИДУМАТЬ ЦЕЛЬ ЭТОГО ПРОЕКТА)
Advanced Project
- Страница сохраненных новостей
- Страница с лентой новостей по предпочтениям


## Прогресс
- Сделана главная страничка, на которой выводятся все популярные новости в количестве 100 штук (ограничение апи), мне надо сделать, чтобы работала пагинация или же бесконечный скролл незаметный для глаз, чтобы полностью прочитать новость пользователю придется переходить на страницу источника, чтобы ее прочитать

## TO-DO
- сделать красивые карточки новостей на главной странице
- добавить сверху фильтрацию новостей по категориям: технологии, политика и т.д.


### Возможности API
TheNewsApi:

1. Получение топовых заголовков (top headlines)
endpoint: https://api.thenewsapi.com/v1/news/headlines КЛЮЧЕВОЙ: /headlines
параметры запроса: 
- locale (локаль страны)
- domains (список доменов источников через запятую)
- exclude_domains (список исключенных доменов источников)
- language (список языков через запятую, по умолчанию все языки)
- published_on (дата публикации, формат YY-mm-dd)
- headlines_per_category (количество статей на категорию, максимум 10, default - 6)
- include_similar (флаг включения похожих статей с каждой основной статьей, default - true)

RESPONSE EXAMPLE:
{
  "status": "ok",
  "articles": [
    {
      "source": { "id": "bbc-news", "name": "BBC News" },
      "author": "Jane Doe",
      "title": "Заголовок новости",
      "description": "Краткое описание новости.",
      "url": "https://www.bbc.com/news/article123",
      "urlToImage": "https://www.bbc.com/news/image123.jpg",
      "publishedAt": "2025-08-18T12:00:00Z"
    },
    ...
  ]
}

2. Поиск новостей по ключевым словам (Everything)
endpoint: GET https://api.thenewsapi.com/v1/news/everything КЛЮЧЕВОЙ: /everything
параметры запроса:
- q (ключевое слово или фраза для поиска) - required
- locale
- domains
- exclude_domains
- language
- published_on
- from (дата начала диапазона публикации, формат YY-mm-dd)
- to (дата окончания диапазона публикации)
- sortBy (сортировка результатов: relevancy, popularity, publishedAt)

RESPONSE EXAMPLE:
{
  "status": "ok",
  "totalResults": 100,
  "articles": [
    {
      "source": { "id": "rbc-news", "name": "РБК" },
      "author": "Иван Иванов",
      "title": "Экономика России: прогнозы на 2025 год",
      "description": "Анализ экономической ситуации в России...",
      "url": "https://www.rbc.ru/news/article456",
      "urlToImage": "https://www.rbc.ru/news/image456.jpg",
      "publishedAt": "2025-08-18T10:00:00Z"
    },
    ...
  ]
}

NewsData.io:

1. Получение последних новостей (Latest News)
endpoint: GET https://newsdata.io/api/1/latest КЛЮЧЕВОЙ: /latest

параметры запроса:
- q (ключевое слово или фраза для поиска)
- qInTitle (ключевое слово или фраза для поиска в заголовках)
- qInMeta (ключевое слово или фраза для поиска в мета данных)
- timeframe (временной интервал в минутах, например, 60 для новостей за последний час)
- country (код страны, например ru - россия)
- category (категория новости, например business)
- language (язык новости)
- domain (домен источника)
- tags (AI классифицированные теги, например economy)
- sentiment (тональность новости: positive, neutral, negative)
- region (Регион, например states of america)
- prioritydomain (приоритет источника: top, medium, low)

RESPONSE EXAMPLE:
{
  "status": "ok",
  "totalResults": 100,
  "articles": [
    {
      "article_id": "668de67f2c32ce652104e7c4a5c9b517",
      "title": "Экономика России: прогнозы на 2025 год",
      "link": "https://www.rbc.ru/news/article456",
      "keywords": ["экономика", "Россия", "прогнозы"],
      "creator": "Иван Иванов",
      "description": "Анализ экономической ситуации в России...",
      "image_url": "https://www.rbc.ru/news/image456.jpg",
      "publishedAt": "2025-08-18T10:00:00Z",
      "source": {
        "id": "rbc-news",
        "name": "РБК"
      }
    },
    ...
  ]
}

2. Получение новостей по ключевым словам (Search name)
endpoint: https://newsdata.io/api/1/search КЛЮЧЕВОЙ: /search

параметры запроса:
- q
- qInTitle
- qInMeta
- timeframe
- country
- category
- language
- domain
- tags
- sentiment
- region
- prioritydomain

RESPONSE EXAMPLE:
{
  "status": "ok",
  "totalResults": 100,
  "articles": [
    {
      "article_id": "668de67f2c32ce652104e7c4a5c9b517",
      "title": "Экономика России: прогнозы на 2025 год",
      "link": "https://www.rbc.ru/news/article456",
      "keywords": ["экономика", "Россия", "прогнозы"],
      "creator": "Иван Иванов",
      "description": "Анализ экономической ситуации в России...",
      "image_url": "https://www.rbc.ru/news/image456.jpg",
      "publishedAt": "2025-08-18T10:00:00Z",
      "source": {
        "id": "rbc-news",
        "name": "РБК"
      }
    },
    ...
  ]
}

3. Получение списка источников новостей (News Sources)
endpoint: https://newsdata.io/api/1/sources КЛЮЧЕВОЙ: /sources

параметры запроса:
- country
- category
- language
- prioritydomain

RESPONSE EXAMPLE:
{
  "status": "ok",
  "sources": [
    {
      "id": "bbc-news",
      "name": "BBC News",
      "description": "BBC News provides trusted World and UK news as well as local and regional perspectives.",
      "url": "https://www.bbc.com/news",
      "category": "general",
      "language": "en",
      "country": "gb"
    },
    ...
  ]
}


Идеи реализации: 
  РЕализовать главную страницу на которой будут выводиться карточки новостей, либо же основные котировки если буду использовать апи которые это позволяет делать

  