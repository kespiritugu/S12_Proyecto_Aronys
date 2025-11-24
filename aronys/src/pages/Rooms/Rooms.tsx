import React from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonImg,
  IonGrid,
  IonRow,
  IonCol,
} from "@ionic/react";
import "./Rooms.css";

const roomsData = [
  {
    id: 1,
    name: "Habitación Deluxe",
    image: "https://i.imgur.com/E1pV8lF.jpg",
    price: 220,
    available: true,
  },
  {
    id: 2,
    name: "Habitación Doble",
    image: "https://i.imgur.com/Vw3pE1p.jpg",
    price: 180,
    available: false,
  },
  {
    id: 3,
    name: "Suite Ejecutiva",
    image: "https://i.imgur.com/xWf7xKp.jpg",
    price: 300,
    available: true,
  },
];

const Rooms: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Habitaciones</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonGrid>
          <IonRow>
            {roomsData.map((room) => (
              <IonCol size="12" key={room.id}>
                <IonCard className="room-card">
                  <IonImg src={room.image} alt={room.name} />
                  <IonCardHeader>
                    <IonCardTitle>{room.name}</IonCardTitle>
                  </IonCardHeader>
                  <IonCardContent>
                    <p>Precio por noche: ${room.price}</p>
                    <p>
                      Estado:{" "}
                      {room.available ? (
                        <span className="available">Disponible</span>
                      ) : (
                        <span className="unavailable">Ocupada</span>
                      )}
                    </p>
                    <IonButton
                      expand="block"
                      disabled={!room.available}
                      routerLink={`/reservas/${room.id}`}
                    >
                      Reservar
                    </IonButton>
                  </IonCardContent>
                </IonCard>
              </IonCol>
            ))}
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default Rooms;
