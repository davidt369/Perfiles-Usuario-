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
  IonCol,
  IonChip,
  IonAvatar
} from '@ionic/react';
import { 
  informationCircleOutline, 
  codeSlashOutline, 
  libraryOutline, 
  phonePortraitOutline,
  logoReact,
  logoIonic,
  gitBranchOutline,
  personOutline
} from 'ionicons/icons';

const AboutPage: React.FC = () => {
  const technologies = [
    { name: 'React', icon: logoReact, color: 'primary' },
    { name: 'Ionic', icon: logoIonic, color: 'secondary' },
    { name: 'TypeScript', icon: codeSlashOutline, color: 'tertiary' },
    { name: 'Capacitor', icon: phonePortraitOutline, color: 'success' }
  ];

  const features = [
    'Clean Architecture',
    'Atomic Design',
    'Screaming Architecture',
    'Domain-Driven Design',
    'Repository Pattern',
    'Use Cases',
    'Dependency Injection'
  ];

  const teamMembers = [
    { name: 'Isaac Newton', role: 'Físico y Matemático', country: 'Reino Unido' },
    { name: 'Marie Curie', role: 'Física y Química', country: 'Polonia' },
    { name: 'Albert Einstein', role: 'Físico Teórico', country: 'Alemania' }
  ];

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Acerca de</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Acerca de</IonTitle>
          </IonToolbar>
        </IonHeader>
        
        <div style={{ padding: '16px' }}>
          {/* App Info Card */}
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>
                <IonIcon icon={informationCircleOutline} style={{ marginRight: '8px' }} />
                Perfiles Históricos
              </IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <p>
                Una aplicación móvil multiplataforma para explorar perfiles de figuras históricas 
                destacadas en ciencia, literatura y otras disciplinas.
              </p>
              <div style={{ marginTop: '16px' }}>
                <IonChip color="primary">
                  <IonLabel>Versión 1.0.0</IonLabel>
                </IonChip>
                <IonChip color="secondary">
                  <IonLabel>Build 2025.08.18</IonLabel>
                </IonChip>
              </div>
            </IonCardContent>
          </IonCard>

          {/* Technologies Used */}
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>
                <IonIcon icon={codeSlashOutline} style={{ marginRight: '8px' }} />
                Tecnologías Utilizadas
              </IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonGrid>
                <IonRow>
                  {technologies.map((tech, index) => (
                    <IonCol size="6" key={index}>
                      <div style={{ textAlign: 'center', padding: '8px' }}>
                        <IonIcon 
                          icon={tech.icon} 
                          size="large" 
                          color={tech.color}
                          style={{ display: 'block', margin: '0 auto 8px' }}
                        />
                        <IonLabel>{tech.name}</IonLabel>
                      </div>
                    </IonCol>
                  ))}
                </IonRow>
              </IonGrid>
            </IonCardContent>
          </IonCard>

          {/* Architecture Features */}
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>
                <IonIcon icon={libraryOutline} style={{ marginRight: '8px' }} />
                Características Arquitectónicas
              </IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {features.map((feature, index) => (
                  <IonChip key={index} outline>
                    <IonIcon icon={gitBranchOutline} />
                    <IonLabel>{feature}</IonLabel>
                  </IonChip>
                ))}
              </div>
            </IonCardContent>
          </IonCard>

          {/* Sample Team */}
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>
                <IonIcon icon={personOutline} style={{ marginRight: '8px' }} />
                Perfiles Destacados
              </IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonList>
                {teamMembers.map((member, index) => (
                  <IonItem key={index}>
                    <IonAvatar slot="start">
                      <div style={{
                        width: '100%',
                        height: '100%',
                        backgroundColor: 'var(--ion-color-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '18px',
                        fontWeight: 'bold'
                      }}>
                        {member.name.charAt(0)}
                      </div>
                    </IonAvatar>
                    <IonLabel>
                      <h2>{member.name}</h2>
                      <p>{member.role}</p>
                      <p style={{ color: 'var(--ion-color-medium)' }}>{member.country}</p>
                    </IonLabel>
                  </IonItem>
                ))}
              </IonList>
            </IonCardContent>
          </IonCard>

          {/* Contact Info */}
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>Información del Desarrollador</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonList>
                <IonItem>
                  <IonLabel>
                    <h3>Proyecto Educativo</h3>
                    <p>Aplicación desarrollada como demostración de arquitectura limpia en React Native</p>
                  </IonLabel>
                </IonItem>
                <IonItem>
                  <IonLabel>
                    <h3>Propósito</h3>
                    <p>Mostrar mejores prácticas en desarrollo móvil multiplataforma</p>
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

export default AboutPage;