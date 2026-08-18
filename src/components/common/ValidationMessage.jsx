export function ValidationMessage({ message }) {
  if (!message) return null

  return <div className="text-danger small mt-1">{message}</div>
}
