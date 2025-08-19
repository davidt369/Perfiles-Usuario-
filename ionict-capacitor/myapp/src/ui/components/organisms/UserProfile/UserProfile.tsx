import React from 'react';
import { 
  IonCard, 
  IonCardContent, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardSubtitle,
  IonChip,
  IonIcon,
  IonText,
  IonItem,
  IonLabel,
  IonList
} from '@ionic/react';
import { 
  calendarOutline, 
  globeOutline, 
  briefcaseOutline, 
  bulbOutline,
  starOutline 
} from 'ionicons/icons';
import { User } from '../../../../domain/user/entities/User';
import Avatar from '../../atoms/Avatar/Avatar';
import './UserProfile.css';

interface UserProfileProps {
  user: User;
}

const UserProfile: React.FC<UserProfileProps> = ({ user }) => {
  return (
    <div className="user-profile">
      <IonCard className="user-profile-header">
        <IonCardContent className="user-profile-header-content">
          <div className="user-profile-avatar">
            <Avatar src={user.avatar} alt={user.name} size="large" />
          </div>
          <div className="user-profile-info">
            <IonCardTitle>{user.name}</IonCardTitle>
            <IonCardSubtitle>{user.title}</IonCardSubtitle>
          </div>
        </IonCardContent>
      </IonCard>

      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Información General</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonList>
            <IonItem>
              <IonIcon icon={calendarOutline} slot="start" color="primary" />
              <IonLabel>
                <h3>Período de Vida</h3>
                <p>{user.birthYear} - {user.deathYear || 'Presente'}</p>
              </IonLabel>
            </IonItem>
            
            <IonItem>
              <IonIcon icon={globeOutline} slot="start" color="primary" />
              <IonLabel>
                <h3>Nacionalidad</h3>
                <p>{user.nationality}</p>
              </IonLabel>
            </IonItem>
            
            <IonItem>
              <IonIcon icon={briefcaseOutline} slot="start" color="primary" />
              <IonLabel>
                <h3>Campo de Trabajo</h3>
                <p>{user.fieldOfWork}</p>
              </IonLabel>
            </IonItem>
          </IonList>
        </IonCardContent>
      </IonCard>

      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Descripción</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonText>
            <p>{user.description}</p>
          </IonText>
        </IonCardContent>
      </IonCard>

      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Principales Contribuciones</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <div className="contributions-chips">
            {user.majorContributions.map((contribution, index) => (
              <IonChip key={index} color="primary">
                <IonIcon icon={starOutline} />
                <IonLabel>{contribution}</IonLabel>
              </IonChip>
            ))}
          </div>
        </IonCardContent>
      </IonCard>

      <IonCard>
        <IonCardHeader>
          <IonCardTitle>Dato Curioso</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <IonItem>
            <IonIcon icon={bulbOutline} slot="start" color="warning" />
            <IonLabel className="ion-text-wrap">
              <p>{user.funFact}</p>
            </IonLabel>
          </IonItem>
        </IonCardContent>
      </IonCard>
    </div>
  );
};

export default UserProfile;
