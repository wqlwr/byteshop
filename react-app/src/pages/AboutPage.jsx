import { useEffect } from 'react';
import { Link } from 'react-router-dom';

import { BoltIcon, CheckIcon, RefreshIcon, ToolIcon } from '../components/Icons.jsx';

const stats = [
  { value: '1 000+', label: 'товаров в наличии' },
  { value: '12 ч', label: 'отправка заказа' },
  { value: '3 года', label: 'гарантия на сборки' },
];

const history = [
  { year: '2016', text: 'Открыли магазин комплектующих на Волгоградском проспекте в Москве.' },
  { year: '2019', text: 'Запустили сборку ПК под заказ и собственную мастерскую диагностики.' },
  { year: '2022', text: 'Перешли на прямые поставки видеокарт, процессоров и памяти без посредников.' },
  { year: '2024', text: 'Открыли шоурум: комплектующие можно посмотреть и проверить до покупки.' },
  { year: '2026', text: 'Более 1 000 товаров в наличии, отправка заказов за 12 часов и гарантия 3 года на сборки.' },
];

const features = [
  { icon: <CheckIcon />, title: 'Проверенные бренды', text: 'Только официальные поставки и гарантия производителя.' },
  { icon: <BoltIcon />, title: 'Быстрая доставка', text: 'Отправляем заказы в течение 12 часов после оплаты.' },
  { icon: <ToolIcon />, title: 'Сборка и настройка', text: 'Поможем с совместимостью и соберём ПК под ключ.' },
  { icon: <RefreshIcon />, title: 'Гарантия 3 года', text: 'На готовые сборки и профессиональную диагностику.' },
];

const steps = [
  'Выберите комплектующие в каталоге или оставьте заявку на сборку.',
  'Мы проверим совместимость и уточним детали заказа.',
  'Соберём, протестируем и подготовим систему к отправке.',
  'Вы получите ПК, готовый к работе или играм.',
];

const team = [
  { initials: 'АС', name: 'Артём Соколов', role: 'Основатель', text: 'Отвечает за ассортимент и прямые поставки комплектующих.' },
  { initials: 'ЕМ', name: 'Елена Морозова', role: 'Руководитель сервиса', text: 'Ведёт гарантийные обращения и поддержку покупателей.' },
  { initials: 'ДК', name: 'Дмитрий Кравцов', role: 'Старший сборщик', text: 'Собрал больше двух тысяч систем и знает о совместимости всё.' },
  { initials: 'ИЛ', name: 'Ирина Лебедева', role: 'Инженер диагностики', text: 'Проверяет каждую сборку тестами перед отправкой клиенту.' },
];

const faq = [
  ['Можно ли вернуть товар?', 'Да, в течение 14 дней с момента покупки, если сохранены упаковка и комплектность.'],
  ['Сколько идёт доставка?', 'По Москве — в день заказа, по России — от 2 до 5 дней транспортной компанией.'],
  ['Какая гарантия на сборку?', '3 года на готовые сборки, на отдельные комплектующие действует гарантия производителя.'],
  ['Можно ли собрать ПК из своих комплектующих?', 'Да. Проверим совместимость, соберём систему и протестируем её перед выдачей.'],
  ['Работаете ли вы с юридическими лицами?', 'Да, выставляем счёт и предоставляем полный комплект закрывающих документов.'],
];

export default function AboutPage() {
  useEffect(() => {
    document.title = 'О нас — ByteShop';
  }, []);

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span className="breadcrumbs__current">О нас</span>
      </nav>

      <section className="page-head">
        <h1>О ByteShop</h1>
        <p>
          ByteShop — магазин ПК-комплектующих и готовых сборок. Помогаем выбрать детали,
          собрать систему и получить гарантированный результат.
        </p>
      </section>

      <section className="stats" aria-label="Показатели магазина">
        {stats.map((item) => (
          <div className="stats__item" key={item.label}>
            <p className="stats__value">{item.value}</p>
            <p className="stats__label">{item.label}</p>
          </div>
        ))}
      </section>

      <section className="section" aria-labelledby="history-title">
        <div className="section__header">
          <h2 className="section__title" id="history-title">История ByteShop</h2>
        </div>

        <ol className="timeline">
          {history.map((item) => (
            <li className="timeline__item" key={item.year}>
              <span className="timeline__year">{item.year}</span>
              <p className="timeline__text">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="why-title">
        <div className="section__header">
          <h2 className="section__title" id="why-title">Почему выбирают нас</h2>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-card__icon" aria-hidden="true">{feature.icon}</span>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__text">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="steps-title">
        <h2 className="section__title" id="steps-title">Как это работает</h2>

        <ol className="steps">
          {steps.map((step) => (
            <li className="steps__item" key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="team-title">
        <div className="section__header">
          <h2 className="section__title" id="team-title">Наша команда</h2>
        </div>

        <div className="team-grid">
          {team.map((member) => (
            <article className="team-card" key={member.name}>
              <span className="team-card__avatar" aria-hidden="true">{member.initials}</span>
              <h3 className="team-card__name">{member.name}</h3>
              <p className="team-card__role">{member.role}</p>
              <p className="team-card__text">{member.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="section__header">
          <h2 className="section__title" id="faq-title">Частые вопросы</h2>
        </div>

        <div className="faq">
          {faq.map(([question, answer]) => (
            <details className="faq__item" key={question}>
              <summary className="faq__question">{question}</summary>
              <p className="faq__answer">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="build-banner" aria-labelledby="about-action-title">
        <div className="build-banner__content">
          <h2 className="build-banner__title" id="about-action-title">Готовы собрать свой ПК?</h2>
          <p className="build-banner__text">
            Выберите комплектующие в каталоге или оставьте заявку — поможем подобрать
            оптимальную конфигурацию под ваши задачи и бюджет.
          </p>
          <div className="about-actions">
            <Link className="button button--primary" to="/catalog">Перейти в каталог</Link>
            <Link className="button button--secondary" to="/order">Оставить заявку</Link>
          </div>
        </div>
      </section>
    </>
  );
}
