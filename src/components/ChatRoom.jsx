import React from "react";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import UserList from "./UserList";


export default function ChatRoom({ roomId, messages, onSendMessage }) {
  return (
    <div className="p-4 h-screen flex flex-col">
      {/* Tiêu đề phòng */}
      <h2 className="text-xl font-semibold mb-4">Room {roomId}</h2>

      <div className="flex gap-4 flex-1">
        {/* Bên trái: Danh sách tin nhắn + ô nhập */}
        <div className="flex flex-col flex-[3] border rounded-lg p-4 bg-white shadow">
          <div className="flex-1 overflow-y-auto mb-4">
            <MessageList messages={messages} />
          </div>
          <MessageInput onSend={onSendMessage} />
        </div>

        {/* Bên phải: Danh sách user */}
        <div className="flex-[1] border rounded-lg p-4 bg-white shadow">
          <UserList />
        </div>
      </div>
    </div>
  );
}
