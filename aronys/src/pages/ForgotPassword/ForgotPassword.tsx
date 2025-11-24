import React, { useState } from "react";
import {
  IonPage,
  IonContent,
  IonItem,
  IonInput,
  IonButton,
  IonLabel,
  IonToast,
  IonCard
} from "@ionic/react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { useHistory } from "react-router-dom";
import "./ForgotPassword.css";

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const history = useHistory();

  const handleResetPassword = async () => {
    try {
      await sendPasswordResetEmail(auth, email);
      setToastMessage("Correo de recuperación enviado 📩");
      setShowToast(true);
      setTimeout(() => history.push("/login"), 2000);
    } catch (error) {
      console.error("Error al enviar el correo:", error);
      setToastMessage("Error al enviar el correo");
      setShowToast(true);
    }
  };

  return (
    <IonPage>
      <IonContent className="login-background">
        <div className="login-container">
          <IonCard className="login-card">
            <h2 className="login-title">Recuperar Contraseña</h2>

            <IonItem className="input-box" lines="none">
              <IonLabel position="stacked">Correo</IonLabel>
              <IonInput
                type="email"
                value={email}
                onIonChange={(e) => setEmail(e.detail.value!)}
                placeholder="usuario@ejemplo.com"
              />
            </IonItem>

            <IonButton expand="block" className="login-btn" onClick={handleResetPassword}>
              Enviar correo
            </IonButton>

            <div className="login-links">
              <a href="/login">Volver al inicio de sesión</a>
            </div>
          </IonCard>

          <IonToast
            isOpen={showToast}
            onDidDismiss={() => setShowToast(false)}
            message={toastMessage}
            duration={1500}
            color="primary"
          />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default ForgotPassword;
