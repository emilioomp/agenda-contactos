import { useState } from "react";

function ContactoForm({ onAgregar }) {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [categoria, setCategoria] = useState("Amigo");
  const [error, setError] = useState("");

  const manejarSubmit = (e) => {
    e.preventDefault();

    if (nombre.trim() === "") {
      setError("El nombre no puede estar vacío.");
      return;
    }

    const nuevoContacto = {
      nombre: nombre.trim(),
      telefono: telefono.trim(),
      categoria: categoria,
    };

    onAgregar(nuevoContacto);

    setNombre("");
    setTelefono("");
    setCategoria("Amigo");
    setError("");
  };

  return (
    <section className="formulario-box">
      <h2>Agregar nuevo contacto</h2>

      <form className="formulario" onSubmit={manejarSubmit}>
        <div className="grupo-input">
          <label htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            type="text"
            placeholder="Escribe el nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="grupo-input">
          <label htmlFor="telefono">Teléfono</label>
          <input
            id="telefono"
            type="text"
            placeholder="Escribe el teléfono"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
        </div>

        <div className="grupo-input">
          <label htmlFor="categoria">Categoría</label>
          <select
            id="categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          >
            <option value="Amigo">Amigo</option>
            <option value="Familia">Familia</option>
            <option value="Trabajo">Trabajo</option>
          </select>
        </div>

        {error && <p className="mensaje-error">{error}</p>}

        <button type="submit" className="btn-agregar">
          Agregar contacto
        </button>
      </form>
    </section>
  );
}

export default ContactoForm;