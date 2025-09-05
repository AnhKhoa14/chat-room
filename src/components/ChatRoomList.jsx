import React from 'react'

const ChatRoomList = () => {
  const roomsList = [
    { id: 1, name: "General" },
    { id: 2, name: "Tech Talk" },
    { id: 3, name: "Random" },
  ]
  return (
    <div>
      <div className="p-4 border rounded shadow bg-white">
      <h4 className="text-lg font-semibold mb-3">Chat Rooms</h4>
      <div className="max-h-[200px]">
        <ul className="flex flex-row gap-3 list-none p-0">
          {roomsList?.map((room) => (
            <li key={room.id}>
              <a
                href={`/room/${room.name}`}
                className="px-4 py-2 border rounded-md bg-white hover:bg-blue-500 hover:text-white transition-colors duration-200 cursor-pointer shadow-sm"
              >
                {room.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
    </div>
  )
}

export default ChatRoomList
