import MessageItem from "./MessageItem";

const MessageList = ({ messages }) => {
  return (
    <div className="border rounded-md h-[300px] overflow-y-auto p-3 bg-gray-50">
      {messages?.map((msg) => (
        <MessageItem key={msg.id} message={msg} />
      ))}
    </div>
  );
}

export default MessageList;