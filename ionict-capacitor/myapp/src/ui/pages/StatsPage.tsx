import React from 'react';
import { 
  IonContent, 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonItem,
  IonLabel,
  IonList,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/react';
import { 
  peopleOutline, 
  globeOutline, 
  timeOutline, 
  trendingUpOutline 
} from 'ionicons/icons';

const StatsPage: React.FC = () => {
  const stats = {
    totalProfiles: 6,
    countries: ['Reino Unido', 'Estados Unidos', 'Finlandia', 'Hungría'],
    avgAge: 72,
    centuriesRepresented: ['XIX', 'XX', 'XXI'],
    contributions: 23
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Estadísticas</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Estadísticas</IonTitle>
          </IonToolbar>
        </IonHeader>
        
        <div style={{ padding: '16px' }}>
          <IonGrid>
            <IonRow>
              <IonCol size="6">
                <IonCard>
                  <IonCardContent style={{ textAlign: 'center' }}>
                    <IonIcon icon={peopleOutline} size="large" color="primary" />
                    <h2 style={{ margin: '8px 0', color: 'var(--ion-color-primary)' }}>
                      {stats.totalProfiles}
                    </h2>
                    <p style={{ margin: 0, color: 'var(--ion-color-medium)' }}>
                      Perfiles Totales
                    </p>
                  </IonCardContent>
                </IonCard>
              </IonCol>
              <IonCol size="6">
                <IonCard>
                  <IonCardContent style={{ textAlign: 'center' }}>
                    <IonIcon icon={globeOutline} size="large" color="success" />
                    <h2 style={{ margin: '8px 0', color: 'var(--ion-color-success)' }}>
                      {stats.countries.length}
                    </h2>
                    <p style={{ margin: 0, color: 'var(--ion-color-medium)' }}>
                      Países
                    </p>
                  </IonCardContent>
                </IonCard>
              </IonCol>
            </IonRow>
            <IonRow>
              <IonCol size="6">
                <IonCard>
                  <IonCardContent style={{ textAlign: 'center' }}>
                    <IonIcon icon={timeOutline} size="large" color="warning" />
                    <h2 style={{ margin: '8px 0', color: 'var(--ion-color-warning)' }}>
                      {stats.avgAge}
                    </h2>
                    <p style={{ margin: 0, color: 'var(--ion-color-medium)' }}>
                      Edad Promedio
                    </p>
                  </IonCardContent>
                </IonCard>
              </IonCol>
              <IonCol size="6">
                <IonCard>
                  <IonCardContent style={{ textAlign: 'center' }}>
                    <IonIcon icon={trendingUpOutline} size="large" color="tertiary" />
                    <h2 style={{ margin: '8px 0', color: 'var(--ion-color-tertiary)' }}>
                      {stats.contributions}
                    </h2>
                    <p style={{ margin: 0, color: 'var(--ion-color-medium)' }}>
                      Contribuciones
                    </p>
                  </IonCardContent>
                </IonCard>
              </IonCol>
            </IonRow>
          </IonGrid>

          <IonCard>
            <IonCardHeader>
              <IonCardTitle>Países Representados</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonList>
                {stats.countries.map((country, index) => (
                  <IonItem key={index}>
                    <IonIcon icon={globeOutline} slot="start" color="primary" />
                    <IonLabel>{country}</IonLabel>
                  </IonItem>
                ))}
              </IonList>
            </IonCardContent>
          </IonCard>

          <IonCard>
            <IonCardHeader>
              <IonCardTitle>Arquitectura del Proyecto</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonList>
                <IonItem>
                  <IonLabel>
                    <h3>🏗️ Screaming Architecture</h3>
                    <p>La estructura grita el dominio principal: User</p>
                  </IonLabel>
                </IonItem>
                <IonItem>
                  <IonLabel>
                    <h3>⚛️ Atomic Design</h3>
                    <p>Atoms → Molecules → Organisms → Pages</p>
                  </IonLabel>
                </IonItem>
                <IonItem>
                  <IonLabel>
                    <h3>🧅 Clean Architecture</h3>
                    <p>Domain → Infrastructure → UI</p>
                  </IonLabel>
                </IonItem>
                <IonItem>
                  <IonLabel>
                    <h3>📱 Ionic React</h3>
                    <p>Componentes nativos multiplataforma</p>
                  </IonLabel>
                </IonItem>
              </IonList>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default StatsPage;
