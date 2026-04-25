import EmojiPicker from "emoji-picker-react";
import "./chat.css";
import { useEffect, useRef, useState } from "react";
import { db } from "../../lib/firebase";
import { arrayUnion, doc, getDoc, onSnapshot, updateDoc, arrayRemove } from "firebase/firestore";
import { useChatStore } from "../../lib/chatStore";
import { useUserStore } from "../../lib/userStore";
import { format } from "timeago.js";
import uploadToCloudinary from "../../services/cloudinary";
import uploadimg from "../../images/img.png";
import emoji from "../../images/emoji.png";
import avatar from "../../images/avatar.png";
import sendBtn from "../../images/send.png";
import backBtn from "../../images/back.png";

const Chat = () => {
  const [chat, setChat] = useState();
  const [text, setText] = useState('');
  const [openEmoji, setOpenEmoji] = useState(false);
  const endRef = useRef(null);
  const [img, setImg] = useState({
    file: null,
    url: "",
  });

  const { chatId, user, isCurrentUserBlocked, isReceiverBlocked, changeBlock } =
    useChatStore();

    console.log('chat details', { chatId, user})
  const { currentUser } = useUserStore();

  useEffect(() => {
    endRef.current?.scrollIntoView({ behaviour: 'smooth' })
  }, [chat?.messages])

  useEffect(() => {
    if (!chatId) return;

    const unSub = onSnapshot(doc(db, "chats", chatId), (res) => {
      setChat(res.data());
    });

    return () => {
      unSub();
    };
  }, [chatId]);

  const handleText = (e) => {
    setText(e.target.value)
  }

  const handleEmoji = (emojiData) => {
    setText((prev) => prev + emojiData.emoji);
  }

  const handleImg = (e) => {
    if (e.target.files[0]) {
      setImg({
        file: e.target.files[0],
        url: URL.createObjectURL(e.target.files[0]),
      });
    }
  };

  const handleSend = async () => {
    if (text === "") return;

    let imgUrl = null;

    try {
      if (img.file) {
        imgUrl = await uploadToCloudinary(img.file);
      }

      await updateDoc(doc(db, "chats", chatId), {
        messages: arrayUnion({
          senderId: currentUser.id,
          text,
          createdAt: new Date(),
          ...(imgUrl && { img: imgUrl }),
        }),
      });

      const userIDs = [currentUser.id, user.id];

      userIDs.forEach(async (id) => {
        const userChatsRef = doc(db, "userchats", id);
        const userChatsSnapshot = await getDoc(userChatsRef);

        if (userChatsSnapshot.exists()) {
          const userChatsData = userChatsSnapshot.data();

          const chatIndex = userChatsData.chats.findIndex(
            (c) => c.chatId === chatId
          );

          userChatsData.chats[chatIndex].lastMessage = text;
          userChatsData.chats[chatIndex].isSeen =
            id === currentUser.id ? true : false;
          userChatsData.chats[chatIndex].updatedAt = Date.now();

          await updateDoc(userChatsRef, {
            chats: userChatsData.chats,
          });
        }
      });
    } catch (err) {
      console.log(err);
    } finally{
      setImg({
        file: null,
        url: "",
      });

      setText("");
    }
  };

  const handleBack = () => {
    window.history.back();
  }

  const handleBlock = async () => {
      if (!user) return;
  
      const userDocRef = doc(db, "users", currentUser.id);
  
      try {
        await updateDoc(userDocRef, {
          blocked: isReceiverBlocked ? arrayRemove(user.id) : arrayUnion(user.id),
        });
        changeBlock();
      } catch (err) {
        console.log(err);
      }
    };
  

  return (
    <div className="chat">
      <div className="top">
        <button onClick={handleBack}>
          <img src={backBtn} width={25} height={25} alt="Back button for navigating back in the chat interface." />
        </button>
        <div className="user">
          <img src={user?.avatar || avatar } alt="" />
          <div className="texts">
            <span>{user?.username}</span>
            {/* <p>Lorem ipsum dolor, sit amet.</p> */}
          </div>
        </div>
        <button onClick={handleBlock} className={(isCurrentUserBlocked || isReceiverBlocked) ? "blockButton blocked" : "blockButton"}>
        {isCurrentUserBlocked
          ? "You are Blocked!"
          : isReceiverBlocked
          ? "Unblock"
          : "Block User"}
        </button>
        {/* <div className="icons">
          <img src="./phone.png" alt="" />
          <img src="./video.png" alt="" />
          <img src="./info.png" alt="" />
        </div> */}
      </div>
      <div className="center">
          {chat?.messages?.map((message) => (
          <div
            className={
              message.senderId === currentUser?.id ? "message own" : "message"
            }
            key={message?.createdAt}
          >
            <div className="texts">
              {message.img && <img src={message.img} alt="" />}
              <p>{message.text}</p>
              <span>{format(message.createdAt.toDate())}</span>
            </div>
          </div>
        ))}
        {img.url && (
          <div className="message own">
            <div className="texts">
              <img src={img.url} alt="" />
            </div>
          </div>
        )}
        <div ref={endRef}></div>
      </div>
      <div className="bottom">
        <div className="icons">
          <label htmlFor="file">
            <img src={uploadimg} alt="Photograph icon for uploading images in the chat interface." />
          </label>
          <input
            type="file"
            id="file"
            style={{ display: "none" }}
            onChange={handleImg}
          />
          {/* <img src="./camera.png" alt="" />
          <img src="./mic.png" alt="" /> */}
        </div>
        <input
          type="text"
          placeholder={
            isCurrentUserBlocked || isReceiverBlocked
              ? "You cannot send a message"
              : "Type a message..."
          }
          onChange={(e) => handleText(e)}
          value={text}
          disabled={isCurrentUserBlocked || isReceiverBlocked}
        />
        <div className="emoji">
          <img
            src={emoji}
            alt="Emoji icon for selecting emojis in the chat interface."
            onClick={() => setOpenEmoji(prev => !prev)}
          />
          { openEmoji && <div className="picker">
            <EmojiPicker onEmojiClick={handleEmoji} />
          </div> }
        </div>
        <button
          className="sendButton"
          onClick={handleSend}
          disabled={isCurrentUserBlocked || isReceiverBlocked}
        >
          <img src={sendBtn} alt="Send button for sending messages in the chat interface." />
        </button>
      </div>
    </div>
  )
}

export default Chat
