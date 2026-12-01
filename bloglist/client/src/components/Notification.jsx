const Notification = ({ notification }) => {
  if (!notification) {
    return null
  }

  return (
    <div
      className={`notification ${notification.type === 'error' ? 'error' : ''}`}
    >
      {notification.message}
    </div>
  )
}

export default Notification
