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
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { useHistory } from "react-router-dom";
import "./Register.css";

const Register: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const history = useHistory();

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      setToastMessage("Las contraseñas no coinciden");
      setShowToast(true);
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setToastMessage("Registro exitoso 🎉");
      setShowToast(true);
      history.push("/home");
    } catch (error) {
      console.error("Error al registrarse:", error);
      setToastMessage("Error al registrarse");
      setShowToast(true);
    }
  };

  return (
    <IonPage>
      <IonContent className="login-background">
        <div className="login-container">
          <IonCard className="login-card">
            <h2 className="login-title">Crear Cuenta</h2>

            <IonItem className="input-box" lines="none">
              <IonLabel position="stacked">Correo</IonLabel>
              <IonInput
                type="email"
                value={email}
                onIonChange={(e) => setEmail(e.detail.value!)}
                placeholder="usuario@ejemplo.com"
              />
            </IonItem>

            <IonItem className="input-box" lines="none">
              <IonLabel position="stacked">Contraseña</IonLabel>
              <IonInput
                type="password"
                value={password}
                onIonChange={(e) => setPassword(e.detail.value!)}
                placeholder="••••••••"
              />
            </IonItem>

            <IonItem className="input-box" lines="none">
              <IonLabel position="stacked">Confirmar Contraseña</IonLabel>
              <IonInput
                type="password"
                value={confirmPassword}
                onIonChange={(e) => setConfirmPassword(e.detail.value!)}
                placeholder="••••••••"
              />
            </IonItem>

            <IonButton expand="block" className="login-btn" onClick={handleRegister}>
              Registrarse
            </IonButton>

            <div className="login-links">
              <a href="/login">¿Ya tienes cuenta? Inicia sesión</a>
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

export default Register;
