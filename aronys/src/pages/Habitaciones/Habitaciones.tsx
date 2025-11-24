import React, { useState } from "react";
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
  IonAlert,
} from "@ionic/react";
import "./Habitaciones.css";

interface Habitacion {
  id: number;
  nombre: string;
  descripcion: string;
  precio: string;
  imagen: string;
}

const Habitaciones: React.FC = () => {
  const [showAlert, setShowAlert] = useState(false);
  const [habitacionSeleccionada, setHabitacionSeleccionada] = useState<string>("");

  const habitaciones: Habitacion[] = [
    {
      id: 1,
      nombre: "Suite Ejecutiva",
      descripcion: "Amplia, con vista al mar, aire acondicionado y jacuzzi.",
      precio: "S/ 350 por noche",
      imagen: "https://i.ibb.co/n8LXp4pP/images.jpg",
    },
    {
      id: 2,
      nombre: "Habitación Doble",
      descripcion: "Dos camas matrimoniales, ideal para familia o amigos.",
      precio: "S/ 250 por noche",
      imagen: "https://i.ibb.co/1f5kQVkb/doubledeluxe1-wide.jpg",
    },
    {
      id: 3,
      nombre: "Habitación Simple",
      descripcion: "Cómoda y económica, con TV y baño privado.",
      precio: "S/ 180 por noche",
      imagen: "https://i.ibb.co/TxKwg0Hd/descarga.jpg",
    },
  ];

  const handleReserva = (nombre: string) => {
    setHabitacionSeleccionada(nombre);
    setShowAlert(true);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Habitaciones Disponibles</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding habitaciones-container">
        {habitaciones.map((hab) => (
          <IonCard key={hab.id} className="habitacion-card">
            <IonImg src={hab.imagen} alt={hab.nombre} className="habitacion-img" />
            <IonCardHeader>
              <IonCardTitle>{hab.nombre}</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <p>{hab.descripcion}</p>
              <h3 className="habitacion-precio">{hab.precio}</h3>
              <IonButton
                expand="block"
                className="habitacion-btn"
                onClick={() => handleReserva(hab.nombre)}
              >
                Reservar
              </IonButton>
            </IonCardContent>
          </IonCard>
        ))}

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header="Reserva Iniciada"
          message={`Has seleccionado la habitación "${habitacionSeleccionada}".`}
          buttons={["OK"]}
        />
      </IonContent>
    </IonPage>
  );
};

export default Habitaciones;
