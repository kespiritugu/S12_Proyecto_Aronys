import React, { useEffect, useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonIcon,
  IonSpinner,
  IonAlert,
} from "@ionic/react";
import { collection, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { trash } from "ionicons/icons";
import "./MisReservas.css";

interface Reserva {
  id: string;
  nombre: string;
  habitacion: string;
  checkIn: string;
  checkOut: string;
  fechaReserva: string;
}

const MisReservas: React.FC = () => {
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAlert, setShowAlert] = useState(false);
  const [reservaAEliminar, setReservaAEliminar] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "reservas"), (snapshot) => {
      const reservasData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Reserva[];
      setReservas(reservasData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async () => {
    if (reservaAEliminar) {
      await deleteDoc(doc(db, "reservas", reservaAEliminar));
      setReservaAEliminar(null);
      setShowAlert(false);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Mis Reservas</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        {loading ? (
          <div className="loading-container">
            <IonSpinner name="crescent" />
            <p>Cargando tus reservas...</p>
          </div>
        ) : reservas.length === 0 ? (
          <p className="no-reservas">No tienes reservas registradas.</p>
        ) : (
          <IonList>
            {reservas.map((reserva) => (
              <IonItem key={reserva.id} className="reserva-item">
                <IonLabel>
                  <h2>{reserva.nombre}</h2>
                  <p>🏨 Habitación: {reserva.habitacion}</p>
                  <p>📅 Entrada: {reserva.checkIn}</p>
                  <p>📅 Salida: {reserva.checkOut}</p>
                </IonLabel>
                <IonButton
                  color="danger"
                  fill="clear"
                  onClick={() => {
                    setReservaAEliminar(reserva.id);
                    setShowAlert(true);
                  }}
                >
                  <IonIcon icon={trash} slot="icon-only" />
                </IonButton>
              </IonItem>
            ))}
          </IonList>
        )}

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header="Eliminar reserva"
          message="¿Seguro que deseas eliminar esta reserva?"
          buttons={[
            { text: "Cancelar", role: "cancel" },
            {
              text: "Eliminar",
              handler: handleDelete,
            },
          ]}
        />
      </IonContent>
    </IonPage>
  );
};

export default MisReservas;
