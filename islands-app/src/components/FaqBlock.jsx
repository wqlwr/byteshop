import { useState } from 'react';

import { faqItems } from '../data/faq.js';

export default function FaqBlock() {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <div className="faq" id="faq">
      {faqItems.map(([question, answer], index) => {
        const open = index === openIndex;

        return (
          <details className="faq__item" key={question} open={open}>
            <summary
              className="faq__question"
              onClick={(event) => {
                event.preventDefault();
                setOpenIndex(open ? -1 : index);
              }}
            >
              {question}
            </summary>
            <p className="faq__answer">{answer}</p>
          </details>
        );
      })}
    </div>
  );
}
