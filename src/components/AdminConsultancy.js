import { useEffect, useState } from "react";

function AdminConsultancy() {
  const [list, setList] = useState([]);

  const loadData = () => {
    fetch("http://localhost:2026/consultancy")
      .then(res => res.json())
      .then(setList);
  };

  useEffect(loadData, []);

  const remove = (id) => {
    if (!window.confirm("Delete this consultancy?")) return;

    fetch(`http://localhost:2026/consultancy/${id}`, {
      method: "DELETE"
    }).then(loadData);
  };

  return (
    <>
      <style>{`
        body{background: #dfe2e7}
        .wrap{max-width:900px;margin:40px auto}
        .card{background: #ffffff;padding:18px;margin-bottom:15px;
        border-radius:14px;box-shadow:0 10px 25px #ACC8E5}
        .head{display:flex;justify-content:space-between}
        .btn{background: #001F5B;color:white;border:none;
        padding:8px 14px;border-radius:8px;cursor:pointer}
          .card p{
    word-wrap: break-word;
    overflow-wrap: break-word;
    white-space: normal;
  }
      `}</style>

      <div className="wrap">
        <h2>📋 Consultancy Requests</h2>

        {list.map(c => (
          <div className="card" key={c.id}>
            <div className="head">
              <strong>{c.phone}</strong>
              <button className="btn" onClick={() => remove(c.id)}>Delete</button>
            </div>
            <p>{c.problem}</p>
            <small>Appointment: {c.date}</small>
          </div>
        ))}
      </div>
    </>
  );
}

export default AdminConsultancy;