import React from 'react';
import { IonAvatar } from '@ionic/react';
import './Avatar.css';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
}

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'medium' }) => {
  return (
    <IonAvatar className={`custom-avatar custom-avatar--${size}`}>
      <img src={src} alt={alt} />
    </IonAvatar>
  );
};

export default Avatar;
