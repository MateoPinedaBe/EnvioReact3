import { useEffect, useState } from 'react'

import { getStoredUsers, getUsers } from '../../services/userService.js'

export function Home() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  const loadUsers = async () => {
    try {
      const userList = await getUsers()
      setUsers(userList)
    } catch (error) {
      setUsers(getStoredUsers())
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Usuarios</h1>
        <button className="btn btn-primary" onClick={loadUsers}>
          Recargar
        </button>
      </div>

      {loading ? (
        <p>Cargando usuarios...</p>
      ) : users.length === 0 ? (
        <div className="alert alert-info">No hay usuarios registrados.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-bordered">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Documento</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Subrol</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id || `${user.email}-${user.names}`}>
                  <td>{user.names}</td>
                  <td>{user.idDocument}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.subRole}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}