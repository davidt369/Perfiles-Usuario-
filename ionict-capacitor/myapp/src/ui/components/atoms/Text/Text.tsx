import React from 'react';
import { IonText } from '@ionic/react';

interface TextProps {
  children: React.ReactNode;
  color?: 'primary' | 'secondary' | 'tertiary' | 'success' | 'warning' | 'danger' | 'light' | 'medium' | 'dark';
  className?: string;
}

const Text: React.FC<TextProps> = ({ children, color, className }) => {
  return (
    <IonText color={color} className={className}>
      {children}
    </IonText>
  );
};

export default Text;
