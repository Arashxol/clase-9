import './App.css'
import React, { useState } from 'react';
import { Scene, Entity } from 'aframe-react';
import LoginInputBox from './components/LoginBox';
import LoginButtonBox from './components/LoginButton';

const App: React.FC = () => {
  const [username, setUsername] = useState('');

  const handleLogin = () => {
    window.location.href = 'https://www.google.com';
  };

  return (
    <Scene>
      <Entity primitive="a-sky" src="/360.jpg" />
      <LoginInputBox position="-2 1 -3" value={username} onChange={setUsername} />
      <LoginButtonBox position="2 1 -3" onClick={handleLogin} />
    </Scene>
  );
};

export default App;
/*Hacer un login con la imagen 360 donde al girar la imagen aparezca cada uno de las cajas para  hacer el inicio de sesion
para la caja de texto y para el boton se debe utilizar dos componentes, el login puede redireccionar a cualquier pagina*/ 