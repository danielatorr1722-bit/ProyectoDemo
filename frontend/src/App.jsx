import { useEffect, useState } from "react";

function App() {
  const [numeros, setNumeros] = useState([]);
  const [valor, setValor] = useState("");

  const cargarNumeros = async () => {
    const res = await fetch("http://localhost:3000/numeros");
    const data = await res.json();

    setNumeros(data);
  };

  const agregarNumero = async () => {
    if (!valor) return;

    await fetch("http://localhost:3000/numeros", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        valor: Number(valor),
      }),
    });

    setValor("");
    cargarNumeros();
    };

   useEffect(() => {
      const obtenerDatos = async () => {
        await cargarNumeros();
      };

      obtenerDatos();
    }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Tabla de Números</h1>

      <input
        type="number"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
      />

      <button onClick={agregarNumero}>
        Agregar
      </button>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Valor</th>
          </tr>
        </thead>

        <tbody>
          {numeros.map((n) => (
            <tr key={n.id}>
              <td>{n.id}</td>
              <td>{n.valor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;