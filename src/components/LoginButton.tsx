import React from 'react';
import { Entity } from 'aframe-react';

interface Props {
  position: string;
  onClick: () => void;
}

const LoginButtonBox: React.FC<Props> = ({ position, onClick }) => (
  <Entity
    primitive="a-box"
    position={position}
    color="#FFC65D"
    depth={0.5}
    height={0.5}
    width={2}
    events={{ click: onClick }}
    text={{ value: 'Iniciar sesión', align: 'center', color: 'black', width: 4 }}
  />
);

export default LoginButtonBox;