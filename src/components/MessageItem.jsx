const MessageItem = ({ message }) => {
  return (
    <div className="mb-2">
      <b>{message.user}:</b> {message.text}
    </div>
  );
}

export default MessageItem;