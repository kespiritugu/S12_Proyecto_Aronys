import React, { Suspense } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonIcon,
} from "@ionic/react";
import {
  personCircle,
  calendar,
  bed,
  settings,
  notificationsOutline,
} from "ionicons/icons";
import "./Home.css";

/* 👉 Componente de búsqueda rápida */
const QuickSearch: React.FC = () => (
  <div className="quick-search">
    <h3>🔍 Búsqueda Rápida</h3>
    <input
      type="text"
      placeholder="Buscar habitación, reserva o usuario..."
      className="search-input"
    />
  </div>
);

/* 👉 Carrusel de ofertas */
const OfferCarousel: React.FC = () => (
  <div className="offer-carousel">
    <h3>🎁 Ofertas Especiales</h3>
    <div className="carousel">
      <div className="offer-card">Descuento 20% en Suite Premium</div>
      <div className="offer-card">2x1 en estadías de fin de semana</div>
      <div className="offer-card">Habitaciones ejecutivas -15%</div>
    </div>
  </div>
);

/* 👉 Skeleton (carga simulada para recomendaciones) */
const RecommendationsSkeleton: React.FC = () => (
  <div className="skeleton">
    <div className="skeleton-line"></div>
    <div className="skeleton-card"></div>
    <div className="skeleton-card"></div>
  </div>
);

const Home: React.FC = () => {
  return (
    <IonPage>
      {/*  Encabezado */}
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>ARONYS </IonTitle>
          <IonButton fill="clear" slot="end" color="light">
            <IonIcon icon={notificationsOutline} />
          </IonButton>
        </IonToolbar>
      </IonHeader>

      {/*  Contenido */}
      <IonContent className="home-background ion-padding">
        {/* Saludo principal */}
        <div className="home-header">
          <h2 className="home-welcome">👋 Hola, bienvenido de nuevo</h2>
          <p className="home-subtitle">Gestiona tus reservas y habitaciones</p>
        </div>

        {/* Buscador y secciones */}
        <QuickSearch />
        <OfferCarousel />

        {/* Recomendaciones con carga diferida */}
        <Suspense fallback={<RecommendationsSkeleton />}>
          <div className="recomendaciones">
            <h3>⭐ Recomendaciones personalizadas</h3>

            <IonGrid>
              <IonRow>
                <IonCol size="6">
                  <IonCard className="dashboard-card">
                    <IonIcon icon={personCircle} className="dashboard-icon" />
                    <IonCardHeader>
                      <IonCardTitle>Perfil</IonCardTitle>
                    </IonCardHeader>
                    <IonCardContent>Administra tu cuenta</IonCardContent>
                  </IonCard>
                </IonCol>

                <IonCol size="6">
                  <IonCard className="dashboard-card">
                    <IonIcon icon={calendar} className="dashboard-icon" />
                    <IonCardHeader>
                      <IonCardTitle>Reservas</IonCardTitle>
                    </IonCardHeader>
                    <IonCardContent>Ver y gestionar reservas</IonCardContent>
                  </IonCard>
                </IonCol>

                <IonCol size="6">
                  <IonCard className="dashboard-card">
                    <IonIcon icon={bed} className="dashboard-icon" />
                    <IonCardHeader>
                      <IonCardTitle>Habitaciones</IonCardTitle>
                    </IonCardHeader>
                    <IonCardContent>Disponibilidad y tipos</IonCardContent>
                  </IonCard>
                </IonCol>

                <IonCol size="6">
                  <IonCard className="dashboard-card">
                    <IonIcon icon={settings} className="dashboard-icon" />
                    <IonCardHeader>
                      <IonCardTitle>Configuración</IonCardTitle>
                    </IonCardHeader>
                    <IonCardContent>Ajustes de usuario</IonCardContent>
                  </IonCard>
                </IonCol>
              </IonRow>
            </IonGrid>
          </div>
        </Suspense>
      </IonContent>
    </IonPage>
  );
};

export default Home;
