import React from 'react';
import { Entity } from 'aframe-react';

interface Props {
  position: string;
  value: string;
  onChange: (v: string) => void;
}

const LoginInputBox: React.FC<Props> = ({ position, value, onChange }) => (
  <Entity
    primitive="a-box"
    position={position}
    color="#4CC3D9"
    depth={0.5}
    height={0.5}
    width={2}
    events={{
      click: () => {
        const input = prompt('Ingrese usuario:', value);
        if (input !== null) onChange(input);
      }
    }}
    text={{ value: value || 'Usuario', align: 'center', color: 'black', width: 4 }}
  />
);

export default LoginInputBox;