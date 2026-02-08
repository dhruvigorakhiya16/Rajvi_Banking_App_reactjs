import { useState } from "react";
import "./Dashboard.css"; // reusing your existing CSS, we will add a few new styles

const faqs = [
  {
    question: "How can I block my card?",
    answer: "You can block your debit or credit card temporarily or permanently from the Cards section once the feature is enabled.",
  },
  {
    question: "Can I increase my card limit?",
    answer: "Card limit adjustments will be available soon under Card Services. Stay tuned!",
  },
  {
    question: "How to generate a new PIN?",
    answer: "PIN generation will be available soon. You will be able to set or reset your PIN securely from the dashboard.",
  },
  {
    question: "What should I do if my card is lost?",
    answer: "Immediately contact our support team through the 'Contact Support' option or temporarily block your card once that feature is live.",
  },
  {
    question: "How to view my card statements?",
    answer: "You will be able to download or view your card statements directly from the dashboard in the Card Services section.",
  },
];

const SupportHelp = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="support-container">
      <h2 className="support-title">🛠 Support & Help</h2>
      <p className="support-subtitle">
        Frequently Asked Questions about your cards and banking services
      </p>

      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`faq-card ${openIndex === index ? "open" : ""}`}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">{faq.question}</div>
            {openIndex === index && <div className="faq-answer">{faq.answer}</div>}
          </div>
        ))}
      </div>

      <div className="contact-box">
        <h3>Need More Help?</h3>
        <p>
          Contact our support team via <strong>support@rbi.com</strong> or call <strong>1800-123-456</strong>.
        </p>
      </div>
    </div>
  );
};

export default SupportHelp;
