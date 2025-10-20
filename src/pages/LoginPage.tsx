import {
  IonButton,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  useIonRouter,
  IonToast,
} from "@ionic/react";
import React, { useState } from "react";
import "./LoginPage.css";

const LoginPage: React.FC = () => {
  const router = useIonRouter();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showToast, setShowToast] = useState(false);

  const onKey = () => {
    if (phoneNumber.trim() === "") {
      setShowToast(true); 
    } else {
      router.push("/verify"); 
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>login page</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="modal">
          <div className="modal-content">
            <h2>ورود یا ثبت‌نام</h2>
            <p>برای ادامه لطفاً شماره موبایل خود را وارد کنید.</p>

            <div className="input-group">
              <span className="country-code">+98</span>
              <input
                type="text"
                placeholder="مثال 912 xxx xx xx"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </div>

            <p className="terms">
              استفاده از خدمات ویزیت دکتر به معنی پذیرش
              <a href="#">قوانین و مقررات</a>
              این وب‌سایت است.
            </p>

            <IonButton className="continue-btn" expand="block" onClick={onKey}>
              ادامه
            </IonButton>
          </div>
        </div>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message="لطفاً شماره موبایل خود را وارد کنید"
          duration={2000}
          color="danger"
        />
      </IonContent>
    </IonPage>
  );
};

export default LoginPage;
