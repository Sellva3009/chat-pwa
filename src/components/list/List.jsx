import UserInfo from "./userInfo/UserInfo"
import ChatList from "./chatList/ChatList"
import "./list.css"
import Menu from "../men/Menu"

const List = () => {
  return (
    <div className='list'>
      {/* <UserInfo /> */}
      <ChatList />
      <Menu />
    </div>
  )
}

export default List
