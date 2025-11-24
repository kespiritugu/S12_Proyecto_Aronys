import React, { useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonDatetime,
  IonButton,
  IonAlert,
  IonInput,
} from "@ionic/react";
import "./Reservas.css";

const Reservas: React.FC = () => {
  const [checkIn, setCheckIn] = useState<string>("");
  const [checkOut, setCheckOut] = useState<string>("");
  const [nombre, setNombre] = useState<string>("");
  const [showAlert, setShowAlert] = useState(false);

  const handleReserve = () => {
    if (nombre && checkIn && checkOut) {
      setShowAlert(true);
      setNombre("");
      setCheckIn("");
      setCheckOut("");
    } else {
      alert("Por favor, completa todos los campos");
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Reserva tu habitación</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding reservas-container">
        <IonItem>
          <IonLabel position="stacked">Nombre completo</IonLabel>
          <IonInput
            value={nombre}
            onIonChange={(e: CustomEvent) =>
              setNombre((e.detail.value as string) || "")
            }
            placeholder="Ej. Juan Pérez"
          />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Fecha de entrada</IonLabel>
          <IonDatetime
            presentation="date"
            value={checkIn}
            onIonChange={(e: CustomEvent) =>
              setCheckIn((e.detail.value as string) || "")
            }
          />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Fecha de salida</IonLabel>
          <IonDatetime
            presentation="date"
            value={checkOut}
            onIonChange={(e: CustomEvent) =>
              setCheckOut((e.detail.value as string) || "")
            }
          />
        </IonItem>

        <IonButton
          expand="block"
          className="reserve-button"
          onClick={handleReserve}
        >
          Confirmar reserva
        </IonButton>

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header="Reserva Confirmada"
          message="Tu reserva ha sido registrada exitosamente 🎉"
          buttons={["OK"]}
        />
      </IonContent>
    </IonPage>
  );
};

export default Reservas;
