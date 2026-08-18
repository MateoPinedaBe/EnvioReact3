export function getValidationMessages({ name, idDocument, email, password, confirmPassword }) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  return {
    name: !name?.trim() ? 'El nombre es obligatorio.' : '',
    idDocument: !idDocument?.trim() ? 'El documento es obligatorio.' : '',
    email: !email?.trim()
      ? 'El correo es obligatorio.'
      : !emailRegex.test(email)
        ? 'Ingresa un correo electrónico válido.'
        : '',
    password: !password
      ? 'La contraseña es obligatoria.'
      : password.length < 8
        ? 'La contraseña debe tener al menos 8 caracteres.'
        : '',
    confirmPassword: !confirmPassword
      ? 'Confirma la contraseña.'
      : password !== confirmPassword
        ? 'Las contraseñas no coinciden.'
        : ''
  }
}

export function validateUserForm({ name, idDocument, email, password, confirmPassword }) {
  const messages = getValidationMessages({ name, idDocument, email, password, confirmPassword })

  const firstError = Object.values(messages).find(Boolean)
  return firstError || ''
}
