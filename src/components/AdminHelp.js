import { useEffect, useState } from "react";

function AdminHelp() {
  const [helps, setHelps] = useState([]);

  const loadData = () => {
    fetch("http://localhost:2026/help")
      .then((res) => res.json())
      .then((data) => {
        // 🔥 SORT LOGIC
        const sorted = data.sort((a, b) => {
          const getPriority = (h) => {
            if (h.rejected) return 3;   // LAST
            if (h.resolved) return 2;   // Middle
            return 1;                   // FIRST (Pending)
          };
          return getPriority(a) - getPriority(b);
        });

        setHelps(sorted);
      });
  };

  useEffect(loadData, []);

  const updateStatus = (id, status) => {
    fetch(`http://localhost:2026/help/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(status),
    }).then(loadData);
  };

  return (
    <>
      <style>{`
       body {
  background: #e1e5e9;
  font-family: "Segoe UI", sans-serif;
}
  .concern {
  word-wrap: break-word;
  overflow-wrap: break-word;
  white-space: normal;
}


.page {
  max-width: 1000px;
  margin: 40px auto;
  padding: 20px;
}

h2 {
  margin-bottom: 20px;
  color: #001F5B;
}

.card {
  background: #FFFFFF;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 18px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  border-left: 6px solid #A9A9A9;
  transition: transform 0.2s;
}

.card:hover {
  transform: translateY(-2px);
}

.card.pending {
  border-left-color: #001F5B;
}

.card.resolved {
  border-left-color: #ACC8E5;
  opacity: 0.9;
}

.card.rejected {
  border-left-color: #dc2626; /* red unchanged */
  opacity: 0.85;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.name {
  font-size: 16px;
  font-weight: 700;
  color: #001F5B;
}

.phone {
  font-size: 13px;
  color: #001F5B;
}

.concern {
  margin: 10px 0 16px;
  color: #001F5B;
  font-size: 14px;
}

.status {
  font-weight: 700;
  font-size: 13px;
}

.green { color: #001F5B; }
.red { color: #dc2626; }       /* red unchanged */
.blue { color: #001F5B; }

.actions {
  display: flex;
  gap: 12px;
}

.btn {
  padding: 10px 16px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 700;
  border: none;
  cursor: pointer;
  transition: 0.2s;
}

.btn-resolve {
  background: #001F5B;
  color: #FFFFFF;
}

.btn-resolve:hover {
  background: #001F5B;
}

.btn-reject {
  background: #dc2626; /* red unchanged */
  color: #FFFFFF;
}

.btn-reject:hover {
  background: #b91c1c; /* red unchanged */
}

      `}</style>

      <div className="page">
        <h2>🆘 Help Requests</h2>

        {helps.map((h) => {
          const cardClass = h.rejected
            ? "card rejected"
            : h.resolved
            ? "card resolved"
            : "card pending";

          return (
            <div className={cardClass} key={h.id}>
              <div className="header">
                <div>
                  <div className="name">{h.name}</div>
                  <div className="phone">{h.phone}</div>
                </div>

                {h.resolved && (
                  <div className="status green">✅ RESOLVED</div>
                )}
                {h.rejected && (
                  <div className="status red">❌ REJECTED</div>
                )}
                {!h.resolved && !h.rejected && (
                  <div className="status blue">⏳ PENDING</div>
                )}
              </div>

              <div className="concern">{h.concern}</div>

              {!h.resolved && !h.rejected && (
                <div className="actions">
                  <button
                    className="btn btn-resolve"
                    onClick={() =>
                      updateStatus(h.id, { resolved: true, rejected: false })
                    }
                  >
                    Resolve
                  </button>

                  <button
                    className="btn btn-reject"
                    onClick={() =>
                      updateStatus(h.id, { rejected: true, resolved: false })
                    }
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

export default AdminHelp;