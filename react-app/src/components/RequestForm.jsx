import { useEffect, useRef, useState } from 'react';

import { useToast } from '../context/ToastContext.jsx';

export default function RequestForm({ idPrefix, submitLabel = 'Отправить заявку' }) {
  const { showToast } = useToast();
  const [sent, setSent] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    form.reset();
    setSent(true);
    showToast('Заявка отправлена!');

    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setSent(false), 3000);
  };

  return (
    <>
      <form className="order-form order-form--page" onSubmit={handleSubmit}>
        <div className="order-form__field">
          <label className="order-form__label" htmlFor={`${idPrefix}-name`}>Имя</label>
          <input
            className="order-form__input"
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            minLength="2"
            autoComplete="name"
            required
          />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor={`${idPrefix}-email`}>E-mail</label>
          <input
            className="order-form__input"
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor={`${idPrefix}-phone`}>Телефон</label>
          <input
            className="order-form__input"
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
          />
          <span className="order-form__hint">Формат: +7 (900) 000-00-00</span>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor={`${idPrefix}-topic`}>Тема заявки</label>
          <select className="order-form__select" id={`${idPrefix}-topic`} name="topic" required defaultValue="">
            <option value="" disabled>Выберите тему</option>
            <option value="order">Заказ товара</option>
            <option value="build">Сборка ПК</option>
            <option value="consultation">Консультация</option>
            <option value="delivery">Доставка</option>
          </select>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor={`${idPrefix}-comment`}>Комментарий</label>
          <textarea className="order-form__textarea" id={`${idPrefix}-comment`} name="comment" rows="5" />
        </div>

        <div className="order-form__field">
          <label className="order-form__label order-form__label--checkbox" htmlFor={`${idPrefix}-consent`}>
            <input className="order-form__checkbox" id={`${idPrefix}-consent`} name="consent" type="checkbox" required />
            Я согласен на обработку данных
          </label>
        </div>

        <div className="order-form__actions">
          <button className="button button--primary" type="submit">{submitLabel}</button>
        </div>
      </form>

      {sent ? (
        <p className="success-message" role="status">
          Заявка отправлена! Мы свяжемся с вами в ближайшее время.
        </p>
      ) : null}
    </>
  );
}
