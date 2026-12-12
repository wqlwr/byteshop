import { useEffect, useRef, useState } from 'react';

import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { ChatIcon } from './Icons.jsx';

const greeting =
  'Здравствуйте! Я менеджер ByteShop. Готов помочь с выбором товара или сборкой ПК — расскажите, что вы ищете.';
const reply = 'Ваше сообщение принято и поставлено в очередь. Менеджер ответит в ближайшее время.';

export default function ChatWidget() {
  const [messages, setMessages] = useLocalStorage('byteshop-chat', []);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const triggerRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const timersRef = useRef([]);

  useEffect(() => () => timersRef.current.forEach((timer) => window.clearTimeout(timer)), []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, open]);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;

      setOpen(false);
      triggerRef.current?.focus();
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const openChat = () => {
    if (messages.length === 0) setMessages([{ from: 'manager', text: greeting }]);

    setOpen(true);
  };

  const closeChat = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const text = draft.trim();

    if (text === '') return;

    setDraft('');
    setMessages((previous) => [...previous, { from: 'user', text }]);

    const timer = window.setTimeout(() => {
      setMessages((previous) => [...previous, { from: 'manager', text: reply }]);
    }, 800);

    timersRef.current.push(timer);
  };

  return (
    <>
      <button
        className="chat-button"
        ref={triggerRef}
        type="button"
        aria-label="Открыть чат с менеджером"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={open ? closeChat : openChat}
      >
        <span className="chat-button__icon" aria-hidden="true">
          <ChatIcon />
        </span>
      </button>

      {open ? (
        <div className="chat-panel" role="dialog" aria-label="Чат с менеджером">
          <div className="chat-panel__header">
            <div className="chat-panel__info">
              <p className="chat-panel__title">Чат с менеджером</p>
              <p className="chat-panel__status">онлайн</p>
            </div>
            <button
              className="chat-panel__close"
              type="button"
              onClick={closeChat}
              aria-label="Закрыть чат"
            >
              ×
            </button>
          </div>

          <div className="chat-messages" ref={listRef} aria-live="polite">
            {messages.map((message, index) => (
              <p
                className={`chat-message chat-message--${message.from === 'user' ? 'user' : 'manager'}`}
                key={`${message.from}-${index}`}
              >
                {message.text}
              </p>
            ))}
          </div>

          <form className="chat-form" onSubmit={handleSubmit}>
            <label className="visually-hidden" htmlFor="chat-message">Ваше сообщение</label>
            <input
              className="chat-form__input"
              id="chat-message"
              name="message"
              type="text"
              autoComplete="off"
              autoFocus
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
            <button className="chat-form__submit" type="submit">Отправить</button>
          </form>
        </div>
      ) : null}
    </>
  );
}
