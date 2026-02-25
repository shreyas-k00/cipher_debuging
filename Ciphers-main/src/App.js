import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import CaesarCipher from './components/CaesarCipher';
import VernamCipher from './components/VernamCipher';
import RailFenceCipher from './components/RailFenceCipher';
import PlayFairCipher from './components/PlayFairCipher';
import DiffieHellman from './components/DiffieHellman';
import VigenereCipher from './components/VigenereCipher';
import SymmetricAsymmetric from './components/SymmetricAsymmetric';

function App() {
  const [activeMenu, setActiveMenu] = useState('Caesar Cipher');

  const menuItems = [
    'Caesar Cipher',
    'Vernam Cipher',
    'RailFence Cipher',
    'PlayFair Cipher',
    'Diffie Hellman',
    'Vigenere Cipher',
    'Symmetric & Asymmetric'
  ];

  const renderContent = () => {
    switch (activeMenu) {
      case 'Caesar Cipher':
        return <CaesarCipher />;
      case 'Vernam Cipher':
        return <VernamCipher />;
      case 'RailFence Cipher':
        return <RailFenceCipher />;
      case 'PlayFair Cipher':
        return <PlayFairCipher />;
      case 'Diffie Hellman':
        return <DiffieHellman />;
      case 'Vigenere Cipher':
        return <VigenereCipher />;
      case 'Symmetric & Asymmetric':
        return <SymmetricAsymmetric />;
      default:
        return <CaesarCipher />;
    }
  };

  return (
    <div className="app">
      <Sidebar 
        menuItems={menuItems}
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
      />
      <div className="main-content">
        {renderContent()}
      </div>
    </div>
  );
}

export default App;
