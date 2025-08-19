import React from 'react';
import { 
  IonContent, 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar 
} from '@ionic/react';
import { useHistory } from 'react-router-dom';
import UserList from '../components/organisms/UserList/UserList';
import { User } from '../../domain/user/entities/User';
import { GetAllUsers } from '../../domain/user/usecases/GetAllUsers';
import { InMemoryUserRepository } from '../../infrastructure/user/InMemoryUserRepository';

const ProfilesPage: React.FC = () => {
  const history = useHistory();
  
  // Dependency injection
  const userRepository = new InMemoryUserRepository();
  const getAllUsersUseCase = new GetAllUsers(userRepository);

  const handleUserSelect = (user: User) => {
    history.push(`/profiles/${user.id}`);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Perfiles Históricos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Perfiles Históricos</IonTitle>
          </IonToolbar>
        </IonHeader>
        <UserList 
          getAllUsersUseCase={getAllUsersUseCase}
          onUserSelect={handleUserSelect}
        />
      </IonContent>
    </IonPage>
  );
};

export default ProfilesPage;
