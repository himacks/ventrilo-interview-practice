import type { Chat } from "../data/mockChats";

interface ChatAreaProps {
  activeChat: Chat | null;
}

function ChatArea({ activeChat }: ChatAreaProps) {

  if (!activeChat) {
    return (
      <div className="chat-area">
        <div className="chat-content welcome-view">
          <div className="welcome">
            <h1 className="welcome-name">Hi John Doe</h1>
            <p className="welcome-question">How can I help?</p>
          </div>
          <div className="chat-input-box">
            <textarea
              className="chat-input"
              placeholder="Send a message..."
              rows={1}
            />
            <div className="chat-input-actions">
              <button className="send-btn">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-area">
      <div className="chat-messages">
        {/* TODO: Add chat messages */}
      </div>
      <div className="chat-input-floating">
        <div className="chat-input-box">
          <textarea
            className="chat-input"
            placeholder="Send a message..."
            rows={3}
          />
          <div className="chat-input-actions">
            <button className="send-btn">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatArea;
