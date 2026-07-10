import React, { useState } from 'react';
import KeyConnector from './components/KeyConnector';
import ChatConsole from './components/ChatConsole';
import { useApiKeys } from '../../context/ApiKeysContext';

const ChatPlaygroundPage = () => {
  const { keys } = useApiKeys();
  const [sessionKey, setSessionKey] = useState('');
  const [keyConnected, setKeyConnected] = useState(false);
  const [activeKeyDetails, setActiveKeyDetails] = useState(null);

  const handleConnectSuccess = (verifiedKey, matchedKeyDetails) => {
    setSessionKey(verifiedKey);
    setActiveKeyDetails(matchedKeyDetails);
    setKeyConnected(true);
  };

  const handleDisconnect = () => {
    setKeyConnected(false);
    setSessionKey('');
    setActiveKeyDetails(null);
  };

  return (
    <div>
      {!keyConnected ? (
        <KeyConnector 
          keys={keys} 
          onConnectSuccess={handleConnectSuccess} 
        />
      ) : (
        <ChatConsole 
          sessionKey={sessionKey} 
          activeKeyDetails={activeKeyDetails} 
          onDisconnect={handleDisconnect} 
        />
      )}
    </div>
  );
};

export default ChatPlaygroundPage;
