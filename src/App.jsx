import { BrowserRouter, Route, Routes } from "react-router-dom";
import ChatListPage from "./pages/ChatListPage";
import ChatRoomPage from "./pages/ChatRoomPage";


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ChatListPage />} />
          <Route path="/room/:id" element={<ChatRoomPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
