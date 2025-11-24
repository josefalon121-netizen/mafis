 import { baseDatos } from "./base_datos"

 export default function App() {
  return (
    <table className="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">nombre del activo</th>
      <th scope="col">ubicacion</th>
      <th scope="col">estado</th>
    </tr>
  </thead>

  <tbody>
    {
      baseDatos.map(activo =>{
    <tr key={activo.id}>
        <td>{activo.id}</td>
        <td>{activo.nombreActivo}</td>
        <td>{activo.ubicacion}</td>
        <td>{activo.estado}</td>
    </tr>

      })
    }
   
  </tbody>
</table>

  )

}


