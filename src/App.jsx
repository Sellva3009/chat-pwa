import { onAuthStateChanged } from "firebase/auth";
import Chat from "./components/chat/Chat"
import Detail from "./components/detail/Detail"
import List from "./components/list/List"
import Login from "./components/login/Login";
import Notification from "./components/notification/Notification";
import { useUserStore } from "./lib/userStore";
import { useEffect } from "react";
import { auth } from "./lib/firebase";
import { useChatStore } from "./lib/chatStore";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Profile from "./components/profile/Profile";
import Menu from "./components/men/Menu";
import Register from "./components/register/Register";

const App = () => {
  const { currentUser, isLoading, fetchUserInfo } = useUserStore();
  const { chatId } = useChatStore();

  useEffect(() => {
    const unSub = onAuthStateChanged(auth, (user) => {
      fetchUserInfo(user?.uid);
    })
  }, [fetchUserInfo])

  if (isLoading) return <diiv className="loading">Loading...</diiv>

  return (
    <>
      <div className='container'>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={currentUser ? <List /> : <Login />} />
            <Route path="/profile" element={currentUser ? <Profile /> : <Login />} />
            <Route path="/chat/:id" element={currentUser ? <Chat /> : <Login />} />
            <Route path="*" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </BrowserRouter>
        {/* { currentUser ? (
          <>
            <List />
            {chatId && <Chat />}
            {chatId && <Detail />}
          </>
          ) : (
            <Login />
          )} */}
          <Notification />
        </div>
    </>
  )
}

export default App