import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

const Cards = ({ user }) => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return;
    fetchCards();
  }, [user]);

  const fetchCards = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/cards/${user.id}`
      );
      setCards(res.data || []);
    } catch (err) {
      console.error(err);
      setCards([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading cards...</p>;

  return (
    <div className="cards-container">
      <h2 className="cards-title">My Cards</h2>
      <p className="cards-subtitle">Your active banking cards</p>

      <div className="cards-layout">
        {cards.length === 0 ? (
          <p>No cards available</p>
        ) : (
          cards.map((card) => (
        <div
             key={card.id}
            className={`bank-card card-animate ${
             card.type === "debit" ? "debit-card" : "credit-card"
            } ${card.status === "blocked" ? "blocked-card" : ""}`}
        >

              <div className="card-top">
                <span className="bank-name">RBI</span>
                <span className="card-type">{card.type.toUpperCase()}</span>
              </div>

              <div className="card-number">
                •••• •••• •••• {card.number.slice(-4)}
              </div>

              <div className="card-bottom">
                <div>
                  <small>Card Holder</small>
                  <p>{user.name}</p>
                </div>

                <div>
                  <small>Status</small>
                  <p>{card.status}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="card-info-box">
        <h3>🚧 Card Services Coming Soon</h3>
        <p>
          Block / Unblock, PIN generation, limits & statements will be enabled
          shortly.
        </p>
      </div>
    </div>
  );
};

export default Cards;
