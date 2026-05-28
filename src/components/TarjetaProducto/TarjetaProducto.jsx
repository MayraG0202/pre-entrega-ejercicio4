import { useState } from "react";
import styles from "./TarjetaProducto.module.css";

function TarjetaProducto({ imagen, nombre, precio }) {

  const [esFavorito, setEsFavorito] = useState(false);

  const marcarComoFavorito = () => {
    setEsFavorito(!esFavorito);
  };

  return (
    <div className={styles.card}>
      <img src={imagen} alt={nombre} className={styles.imagen} />

      <h2>{nombre}</h2>

      <p>${precio}</p>

      <button className={styles.boton}>
        Agregar al carrito
      </button>

      <span
        onClick={marcarComoFavorito}
        className={styles.estrella}
      >
        {esFavorito ? "⭐" : "☆"}
      </span>

    </div>
  );
}

export default TarjetaProducto;