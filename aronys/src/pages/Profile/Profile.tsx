import React from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonAvatar,
  IonItem,
  IonLabel,
  IonList,
  IonButton,
} from "@ionic/react";
import { signOut } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { useHistory } from "react-router-dom";
import "./Profile.css";

const Profile: React.FC = () => {
  const history = useHistory();
  const user = auth.currentUser;

  const handleLogout = async () => {
    await signOut(auth);
    history.push("/login");
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>Mi Perfil</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="profile-background ion-padding">
        <div className="profile-container">
          <IonAvatar className="profile-avatar">
            <img
              src={
                user?.photoURL ||
                "https://cdn-icons-png.flaticon.com/512/847/847969.png"
              }
              alt="avatar"
            />
          </IonAvatar>

          <h2 className="profile-name">{user?.displayName || "Usuario ARONYS"}</h2>
          <p className="profile-email">{user?.email}</p>

          <IonList className="profile-info">
            <IonItem lines="none">
              <IonLabel>
                <strong>Teléfono:</strong> +51 999 999 999
              </IonLabel>
            </IonItem>
            <IonItem lines="none">
              <IonLabel>
                <strong>Rol:</strong> Cliente
              </IonLabel>
            </IonItem>
          </IonList>

          <IonButton expand="block" color="danger" onClick={handleLogout}>
            Cerrar sesión
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Profile;
