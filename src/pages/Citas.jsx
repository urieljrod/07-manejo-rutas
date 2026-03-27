import { Link } from "react-router-dom";

export const Citas = () => {
  const citas = [
    { id: 1, paciente: "Juan Pérez" },
    { id: 2, paciente: "María López" },
    { id: 3, paciente: "Carlos Sánchez" },
  ];

  return (
    <div>
      <h2>Lista de Citas</h2>

      <ul>
        {citas.map((cita) => (
          <li key={cita.id}>
            {cita.paciente} -{" "}
            <Link to={`/cita/${cita.id}`}>
              Ver detalle
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};