import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import '../styles/Messagerie.css';

const Messagerie = () => {
    const { user } = useAuth();
    const [conversations, setConversations] = useState([]);
    const [selectedConversation, setSelectedConversation] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchConversations();
        fetchContacts();
    }, []);

    useEffect(() => {
        if (selectedConversation) {
            fetchMessages(selectedConversation._id);
        }
    }, [selectedConversation]);

    const fetchConversations = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/messages/conversations');
            setConversations(response.data);
        } catch (error) {
            console.error('Erreur lors de la récupération des conversations:', error);
        }
    };

    const fetchMessages = async (conversationId) => {
        try {
            const response = await axios.get(`http://localhost:5000/api/messages/conversations/${conversationId}/messages`);
            setMessages(response.data);
        } catch (error) {
            console.error('Erreur lors de la récupération des messages:', error);
        }
    };

    const fetchContacts = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/messages/contacts');
            setContacts(response.data);
        } catch (error) {
            console.error('Erreur lors de la récupération des contacts:', error);
        }
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !selectedConversation) return;

        try {
            const otherParticipant = selectedConversation.participants.find(
                p => p._id !== user._id
            );

            await axios.post('http://localhost:5000/api/messages/send', {
                receiverId: otherParticipant._id,
                content: newMessage
            });

            setNewMessage('');
            fetchMessages(selectedConversation._id);
            fetchConversations();
        } catch (error) {
            console.error('Erreur lors de l\'envoi du message:', error);
        }
    };

    return (
        <div className="messagerie-container">
            <div className="contacts-list">
                <h3>Contacts</h3>
                <ul>
                    {contacts.map(contact => (
                        <li 
                            key={contact._id}
                            onClick={() => setSelectedConversation(
                                conversations.find(c => 
                                    c.participants.some(p => p._id === contact._id)
                                )
                            )}
                        >
                            <div className="contact-info">
                                <span className="contact-name">{contact.name}</span>
                                <span className="contact-role">{contact.role}</span>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="conversation-container">
                {selectedConversation ? (
                    <>
                        <div className="conversation-header">
                            <h3>
                                Conversation avec {
                                    selectedConversation.participants.find(
                                        p => p._id !== user._id
                                    )?.name
                                }
                            </h3>
                        </div>
                        <div className="messages-container">
                            {messages.map(message => (
                                <div 
                                    key={message._id}
                                    className={`message ${message.sender._id === user._id ? 'sent' : 'received'}`}
                                >
                                    <div className="message-content">
                                        <p>{message.content}</p>
                                        <span className="message-time">
                                            {new Date(message.createdAt).toLocaleTimeString()}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <form onSubmit={handleSendMessage} className="message-form">
                            <input
                                type="text"
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder="Écrivez votre message..."
                            />
                            <button type="submit">Envoyer</button>
                        </form>
                    </>
                ) : (
                    <div className="no-conversation">
                        <p>Sélectionnez une conversation pour commencer à discuter</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Messagerie; 