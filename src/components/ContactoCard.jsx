function ContactoCard({ id, nombre, telefono, categoria, onEliminar }) {
    const obtenerClaseCategoria = () => {
      if (categoria === "Trabajo") return "badge trabajo";
      if (categoria === "Familia") return "badge familia";
      return "badge amigo";
    };
  
    return (
      <article className="tarjeta-contacto">
        <div className="tarjeta-header">
          <h3>{nombre}</h3>
          <span className={obtenerClaseCategoria()}>{categoria}</span>
        </div>
  
        <p>
          <strong>Tel:</strong> {telefono || "Sin número"}
        </p>
  
        <button className="btn-eliminar" onClick={() => onEliminar(id)}>
          Eliminar
        </button>
      </article>
    );
  }
  
  export default ContactoCard;