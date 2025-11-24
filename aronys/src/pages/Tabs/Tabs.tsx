import React from "react";
import {
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
} from "@ionic/react";
import { Route, Redirect } from "react-router-dom";
import { home, calendar, person, bed, list } from "ionicons/icons";

/* ✅ Importar las páginas principales */
import Home from "../Home/Home";
import Reservas from "../Reservas/Reservas";
import Habitaciones from "../Habitaciones/Habitaciones";
import Profile from "../Profile/Profile";
import MisReservas from "../MisReservas/MisReservas"; // ✅ Nueva página añadida

const Tabs: React.FC = () => {
  return (
    <IonTabs>
      {/* 🔹 Contenedor de rutas de cada pestaña */}
      <IonRouterOutlet>
        <Route path="/tabs/home" component={Home} exact />
        <Route path="/tabs/reservas" component={Reservas} exact />
        <Route path="/tabs/habitaciones" component={Habitaciones} exact />
        <Route path="/tabs/misreservas" component={MisReservas} exact />
        <Route path="/tabs/profile" component={Profile} exact />
        <Redirect exact from="/tabs" to="/tabs/home" />
      </IonRouterOutlet>

      {/* 🔹 Barra inferior de navegación */}
      <IonTabBar slot="bottom" color="primary">
        <IonTabButton tab="home" href="/tabs/home">
          <IonIcon icon={home} />
          <IonLabel>Inicio</IonLabel>
        </IonTabButton>

        <IonTabButton tab="habitaciones" href="/tabs/habitaciones">
          <IonIcon icon={bed} />
          <IonLabel>Habitaciones</IonLabel>
        </IonTabButton>

        <IonTabButton tab="reservas" href="/tabs/reservas">
          <IonIcon icon={calendar} />
          <IonLabel>Reservar</IonLabel>
        </IonTabButton>

        <IonTabButton tab="misreservas" href="/tabs/misreservas">
          <IonIcon icon={list} />
          <IonLabel>Mis Reservas</IonLabel>
        </IonTabButton>

        <IonTabButton tab="profile" href="/tabs/profile">
          <IonIcon icon={person} />
          <IonLabel>Perfil</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  );
};

export default Tabs;
