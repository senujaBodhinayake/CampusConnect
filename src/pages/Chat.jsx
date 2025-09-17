import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

function Chat() {
    const { itemId } = useParams();
    const [room, setRoom] = useState(itemId);
    const [message, setMessage] = useState('');
    const [chat, setChat] = useState([]);

    useEffect(() => {
        socket.emit('join_room', room);
        socket.on('receive_message', data => {
            setChat(prev => [...prev, data]);
        });
        return () => socket.disconnect();
    }, [room]);

    const sendMessage = () => {
        const data = { room, content: message };
        socket.emit('send_message', data);
        setChat(prev => [...prev, data]);
        setMessage('');
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center"
            style={{
                background: 'linear-gradient(135deg, #0a2540 0%, #2563eb 100%)',
                fontFamily: 'Segoe UI, Arial, sans-serif',
            }}
        >
            <div
                className="w-full max-w-2xl shadow-2xl rounded-2xl"
                style={{
                    background: 'rgba(255,255,255,0.98)',
                    border: '1px solid #2563eb',
                    padding: '2.5rem 2rem',
                    boxShadow: '0 8px 32px 0 rgba(37,99,235,0.15)',
                }}
            >
                <h2
                    className="mb-8 font-extrabold text-center"
                    style={{
                        color: '#1e40af',
                        fontSize: '2.5rem',
                        letterSpacing: '0.03em',
                        textShadow: '0 2px 8px #93c5fd33',
                    }}
                >
                    CampusConnect Chat
                </h2>
                <div
                    className="mb-8 rounded-xl"
                    style={{
                        background: 'linear-gradient(135deg, #e0e7ff 0%, #60a5fa 100%)',
                        padding: '2rem 1.5rem',
                        height: '22rem',
                        overflowY: 'auto',
                        fontSize: '1.1rem',
                        border: '1.5px solid #2563eb',
                        boxShadow: '0 2px 12px 0 #2563eb22',
                        marginBottom: '2rem',
                    }}
                >
                    {chat.length === 0 ? (
                        <div
                            style={{
                                color: '#64748b',
                                textAlign: 'center',
                                marginTop: '7rem',
                                fontStyle: 'italic',
                                opacity: 0.7,
                            }}
                        >
                            No messages yet. Start the conversation!
                        </div>
                    ) : (
                        chat.map((msg, i) => (
                            <div
                                key={i}
                                className="mb-4"
                                style={{
                                    color: '#0a2540',
                                    background: 'linear-gradient(90deg, #bae6fd 0%, #2563eb22 100%)',
                                    padding: '0.7rem 1.2rem',
                                    borderRadius: '1rem',
                                    fontSize: '1.08rem',
                                    maxWidth: '75%',
                                    wordBreak: 'break-word',
                                    boxShadow: '0 1px 4px 0 #2563eb11',
                                }}
                            >
                                {msg.content}
                            </div>
                        ))
                    )}
                </div>
                <div className="flex gap-4">
                    <input
                        className="input input-bordered w-full"
                        style={{
                            borderColor: '#2563eb',
                            fontSize: '1.08rem',
                            padding: '0.9rem 1.2rem',
                            borderRadius: '0.75rem',
                            outline: 'none',
                            background: '#f1f5f9',
                            color: '#0a2540',
                            boxShadow: '0 1px 4px 0 #2563eb11',
                        }}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type your message..."
                        onKeyDown={e => {
                            if (e.key === 'Enter') sendMessage();
                        }}
                    />
                    <button
                        className="btn btn-primary"
                        style={{
                            background: 'linear-gradient(90deg, #2563eb 0%, #60a5fa 100%)',
                            color: '#fff',
                            fontWeight: 'bold',
                            fontSize: '1.08rem',
                            padding: '0.9rem 2rem',
                            borderRadius: '0.75rem',
                            border: 'none',
                            boxShadow: '0 2px 8px 0 #2563eb33',
                            transition: 'background 0.2s',
                        }}
                        onClick={sendMessage}
                        disabled={!message.trim()}
                    >
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Chat;
