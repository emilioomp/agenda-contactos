import { useState } from "react";
import "./App.css";
import ContactoForm from "./components/ContactoForm";
import ContactoCard from "./components/ContactoCard";

function App() {
  const [contactos, setContactos] = useState([
    {
      id: 1,
      nombre: "Ana López",
      telefono: "8112345678",
      categoria: "Familia",
    },
    {
      id: 2,
      nombre: "Carlos Ruiz",
      telefono: "8187654321",
      categoria: "Trabajo",
    },
  ]);

  const agregarContacto = (nuevoContacto) => {
    const contactoConId = {
      ...nuevoContacto,
      id: Date.now(),
    };

    setContactos([...contactos, contactoConId]);
  };

  const eliminarContacto = (id) => {
    const contactosActualizados = contactos.filter(
      (contacto) => contacto.id !== id
    );
    setContactos(contactosActualizados);
  };

  return (
    <div className="app">
      <div className="contenedor-principal">
        <header className="encabezado">
          <h1>Agenda de Contactos</h1>
          <p className="subtitulo">Agrega y elimina contactos fácilmente.</p>
        </header>

        <section className="contador-box">
          <h2>Total de contactos</h2>
          <p className="contador">{contactos.length}</p>
        </section>

        <ContactoForm onAgregar={agregarContacto} />

        <section className="lista-contactos">
          <h2>Lista de contactos</h2>

          {contactos.length === 0 ? (
            <p className="sin-contactos">No hay contactos guardados.</p>
          ) : (
            <div className="grid-contactos">
              {contactos.map((contacto) => (
                <ContactoCard
                  key={contacto.id}
                  id={contacto.id}
                  nombre={contacto.nombre}
                  telefono={contacto.telefono}
                  categoria={contacto.categoria}
                  onEliminar={eliminarContacto}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default App;