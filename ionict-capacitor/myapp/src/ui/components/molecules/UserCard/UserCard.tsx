import React from 'react';
import { IonItem, IonLabel, IonNote } from '@ionic/react';
import { User } from '../../../../domain/user/entities/User';
import Avatar from '../../atoms/Avatar/Avatar';
import './UserCard.css';

interface UserCardProps {
  user: User;
  onClick?: () => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, onClick }) => {
  return (
    <IonItem button onClick={onClick} className="user-card">
      <Avatar src={user.avatar} alt={user.name} size="medium" />
      <IonLabel className="ion-margin-start">
        <h2>{user.name}</h2>
        <h3>{user.title}</h3>
        <p>{user.nationality} • {user.fieldOfWork}</p>
      </IonLabel>
      <IonNote slot="end" color="medium">
        {user.birthYear} - {user.deathYear || 'Presente'}
      </IonNote>
    </IonItem>
  );
};

export default UserCard;
