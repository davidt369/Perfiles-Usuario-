import React, { useState, useEffect } from 'react';
import { 
  IonContent, 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar,
  IonBackButton,
  IonButtons,
  IonSpinner,
  IonText
} from '@ionic/react';
import { useParams } from 'react-router-dom';
import UserProfile from '../components/organisms/UserProfile/UserProfile';
import { User } from '../../domain/user/entities/User';
import { GetUserById } from '../../domain/user/usecases/GetUserById';
import { InMemoryUserRepository } from '../../infrastructure/user/InMemoryUserRepository';

interface ProfileDetailParams {
  id: string;
}

const ProfileDetailPage: React.FC = () => {
  const { id } = useParams<ProfileDetailParams>();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Dependency injection
  const userRepository = new InMemoryUserRepository();
  const getUserByIdUseCase = new GetUserById(userRepository);

  useEffect(() => {
    loadUser();
  }, [id]);

  const loadUser = async () => {
    try {
      setLoading(true);
      setError(null);
      const userData = await getUserByIdUseCase.execute(id);
      if (userData) {
        setUser(userData);
      } else {
        setError('Perfil no encontrado');
      }
    } catch (err) {
      setError('Error al cargar el perfil');
      console.error('Error loading user:', err);
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center', 
          height: '50vh' 
        }}>
          <IonSpinner name="crescent" />
          <IonText color="medium">
            <p>Cargando perfil...</p>
          </IonText>
        </div>
      );
    }

    if (error) {
      return (
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center', 
          height: '50vh' 
        }}>
          <IonText color="danger">
            <h2>{error}</h2>
          </IonText>
        </div>
      );
    }

    if (user) {
      return <UserProfile user={user} />;
    }

    return null;
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/profiles" />
          </IonButtons>
          <IonTitle>{user?.name || 'Perfil'}</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">{user?.name || 'Perfil'}</IonTitle>
          </IonToolbar>
        </IonHeader>
        {renderContent()}
      </IonContent>
    </IonPage>
  );
};

export default ProfileDetailPage;
