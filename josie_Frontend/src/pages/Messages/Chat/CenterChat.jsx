import { useState, useEffect, useRef } from 'react';
import '../../../App.css';
import MoreIcon from '../../../components/Visitor/MoreIcon';
import LogoImg from '../../../assets/Logo.png';

const CenterChat = ({
  user,
  onEdit,
  onDelete,
  editingMessageIndex,
  editText,
  setEditText,
  handleUpdate,
  setEditingMessageIndex
}) => {
  if (!user) return <div className="center">Select a user to view messages…</div>;
  
  //trcaks which ,essage currently has the three dot menu//
  const [openMessageMoreIcon, setOpenMessageMoreIcon] = useState(null);
  const messagesEndRef = useRef(null); // keeps chat scrolled to bottom

  // Scroll to bottom when messages appear
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [user.messages]);

  const toggleMoreMenu = (messageIndex) => {
    setOpenMessageMoreIcon(openMessageMoreIcon === messageIndex ? null : messageIndex);
  };

  return (
    <div className="center">
      <img src={LogoImg} alt="LogoWatermark" className='LogoWatermark' />
      {/*checks if the current message's index (i) matches the global state variable that tracks which message is being edited*/}
      {user.messages.map((msg, i) => {
        const isEditing = i === editingMessageIndex;

        return (
          // how the message bubbles are aligned//
          <div key={i} className={msg.sender === 'me' ? 'messageMine' : 'messageOther'}>
            <div className="lineTexts">
              <div className="texts">

                {/* FILEUPLOADING LOGIC */}
                {msg.files && msg.files.length > 0 && (
                  <div className="attachedFiles">
                    {msg.files.map((file, fileIndex) => (
                      <div key={fileIndex} className="fileAttachment">
                        {file.type.startsWith('image/') ? (
                          <img
                            src={file.url}
                            alt={file.name}
                            style={{
                              maxWidth: '100%',
                              maxHeight: '200px',
                              objectFit: 'contain',
                              borderRadius: '5px',
                              marginBottom: '8px'
                            }}
                          />
                        ) : (
                          <a
                            href={file.url}
                            target="_blank" //opening behaviour
                            rel="noopener noreferrer" //security precaution
                            className="fileLink"
                            download={file.name}
                          >
                             {file.name}
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {isEditing ? (
                  <div className="editContainer">
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleUpdate();
                        if (e.key === 'Escape') setEditingMessageIndex(null);
                      }}
                    />
                    <button onClick={handleUpdate}>Save</button>
                    <button onClick={() => setEditingMessageIndex(null)}>Cancel</button>
                  </div>
                ) : (
                  msg.text && <p>{msg.text}</p>
                )}
              </div>

              {msg.sender === 'me' && !isEditing && (
                <div className="menuContainer">
                  <button className="moreIcon" onClick={() => toggleMoreMenu(i)}>
                    <MoreIcon />
                  </button>

                  {openMessageMoreIcon === i && (
                    <div className="messageMenu">
                      <button
                        onClick={() => {
                          onEdit(i, msg.text);
                          setOpenMessageMoreIcon(null);
                        }}
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => {
                          onDelete(i);
                          setOpenMessageMoreIcon(null);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
            <span className="timeStamp">{msg.time}</span>
          </div>
        );
      })}
     
      <div ref={messagesEndRef} />
    </div>
  );
};

export default CenterChat;
