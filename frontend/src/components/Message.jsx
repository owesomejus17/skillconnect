// Small box to show success / error messages
function Message({ type, text }) {
  if (!text) return null
  return <div className={'message ' + type}>{text}</div>
}

export default Message
