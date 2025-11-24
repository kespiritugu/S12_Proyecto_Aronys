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
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { useHistory } from "react-router-dom";
import "./Login.css";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorToast, setErrorToast] = useState(false);
  const history = useHistory();

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      history.push("/home");
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      setErrorToast(true);
    }
  };

  return (
    <IonPage>
      <IonContent className="login-background">
        <div className="login-container">
          <IonCard className="login-card">
            <h2 className="login-title">Bienvenido a ARONYS</h2>

              <div className="logo-placeholder">
                <img
                  src="https://i.ibb.co/6JvVCX6W/imagen-2025-11-06-061723784.png"
                  alt="Logo ARONYS"
                />
              </div>
              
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

            <IonButton expand="block" className="login-btn" onClick={handleLogin}>
              Ingresar
            </IonButton>

            <div className="login-links">
              <a href="/register">Crear cuenta</a> |{" "}
              <a href="/forgotpassword">¿Olvidaste tu contraseña?</a>
            </div>
          </IonCard>

          <IonToast
            isOpen={errorToast}
            onDidDismiss={() => setErrorToast(false)}
            message="Correo o contraseña incorrectos"
            duration={1500}
            color="danger"
          />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;
