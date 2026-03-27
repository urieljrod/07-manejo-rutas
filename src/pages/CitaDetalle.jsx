import { useParams } from "react-router-dom";

export const CitaDetalle = () => {
  const { id } = useParams();

  return (
    <div>
      <h2>Detalles de la Cita</h2>
      <p>ID de la cita: {id}</p>
    </div>
  );
};