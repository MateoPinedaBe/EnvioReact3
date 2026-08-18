import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { AlertMessage } from '../../common/AlertMessage.jsx'
import { ValidationMessage } from '../../common/ValidationMessage.jsx'
import { USER_ROLES, USER_SUB_ROLES } from '../../utils/constants.js'
import { FORM_MESSAGES } from '../../utils/messages.js'
import { createUser, extractApiMessage } from '../../services/userService.js'
import { getValidationMessages, validateUserForm } from '../../utils/validators.js'

export function Form() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    idDocument: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: USER_ROLES[0].value,
    subRole: USER_SUB_ROLES[0].value
  })
  const [status, setStatus] = useState({ message: '', type: '' })
  const [loading, setLoading] = useState(false)

  const validationMessages = getValidationMessages(formData)
  const hasValidationErrors = Object.values(validationMessages).some(Boolean)

  const getFieldClassName = (fieldName, isSelect = false) => {
    const baseClass = isSelect ? 'form-select' : 'form-control'
    return `${baseClass} ${validationMessages[fieldName] ? 'is-invalid' : ''}`.trim()
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus({ message: '', type: '' })

    const name = formData.name.trim()
    const idDocument = formData.idDocument.trim()
    const email = formData.email.trim()
    const password = formData.password

    const validationMessage = validateUserForm({
      name,
      idDocument,
      email,
      password,
      confirmPassword: formData.confirmPassword
    })

    if (validationMessage) {
      setStatus({ message: validationMessage, type: 'danger' })
      return
    }

    setLoading(true)

    try {
      const result = await createUser({
        names: name,
        idDocument,
        email,
        password,
        role: formData.role || USER_ROLES[0].value,
        subRole: formData.subRole || USER_SUB_ROLES[0].value
      })

      const backendMessage = extractApiMessage(result)

      setStatus({
        message: backendMessage === FORM_MESSAGES.FORM_ERROR ? FORM_MESSAGES.SUCCESS : backendMessage,
        type: 'success'
      })

      setTimeout(() => {
        navigate('/home')
      }, 1200)
    } catch (error) {
      const message = error instanceof Error ? error.message : FORM_MESSAGES.CONNECTION_ERROR
      setStatus({ message, type: 'danger' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-6">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h2 className="card-title mb-3">Form de usuario</h2>
            <p className="text-muted mb-4">
              Crea tu cuenta para acceder a la aplicación. Usa tu email y una contraseña segura.
            </p>

            <AlertMessage message={status.message} type={status.type} />

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Nombre completo
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className={getFieldClassName('name')}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ingresa tu nombre"
                  required
                />
                <ValidationMessage message={validationMessages.name} />
              </div>

              <div className="mb-3">
                <label htmlFor="idDocument" className="form-label">
                  Documento
                </label>
                <input
                  id="idDocument"
                  name="idDocument"
                  type="text"
                  className={getFieldClassName('idDocument')}
                  value={formData.idDocument}
                  onChange={handleChange}
                  placeholder="CC12345"
                  required
                />
                <ValidationMessage message={validationMessages.idDocument} />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={getFieldClassName('email')}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="usuario@ejemplo.com"
                  required
                />
                <ValidationMessage message={validationMessages.email} />
              </div>

              <div className="mb-3">
                <label htmlFor="role" className="form-label">
                  Rol
                </label>
                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className={getFieldClassName('role', true)}
                >
                  {USER_ROLES.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label htmlFor="subRole" className="form-label">
                  Subrol
                </label>
                <select
                  id="subRole"
                  name="subRole"
                  value={formData.subRole}
                  onChange={handleChange}
                  className={getFieldClassName('subRole', true)}
                >
                  {USER_SUB_ROLES.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Contraseña
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  className={getFieldClassName('password')}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Mínimo 8 caracteres"
                  required
                />
                <ValidationMessage message={validationMessages.password} />
              </div>

              <div className="mb-4">
                <label htmlFor="confirmPassword" className="form-label">
                  Confirmar contraseña
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  className={getFieldClassName('confirmPassword')}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repite la contraseña"
                  required
                />
                <ValidationMessage message={validationMessages.confirmPassword} />
              </div>

              <button
                type="submit"
                className={`btn w-100 ${loading || hasValidationErrors ? 'btn-secondary' : 'btn-primary'}`}
                disabled={loading || hasValidationErrors}
              >
                {loading ? 'Registrando...' : 'Crear cuenta'}
              </button>
            </form>

            <p className="text-center text-muted mt-3 mb-0">
              Si ya tienes cuenta, visita la página de inicio.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}