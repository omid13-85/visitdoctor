import React, { useState } from "react";
import {
  IonButton,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToast,
  IonToolbar,
  useIonRouter,
} from "@ionic/react";
import "../css/LoginDoctors.css";

const LoginDoctors: React.FC = () => {
  const router = useIonRouter();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showErrorToast, setShowErrorToast] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const onKey = () => {
    const trimmed = phoneNumber.trim();
    const isNumeric = /^\d+$/.test(trimmed);

    if (trimmed === "" || trimmed.length !== 10 || !isNumeric) {
      setShowErrorToast(true);
    } else {
      setShowSuccessToast(true);
      setTimeout(() => {
        router.push("/verify");
      }, 1500);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle className="IonTitle">صفحه ورود پزشک</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="modal">
          <div className="modal-content">
            <h2>ورود یا ثبت‌نام پزشک</h2>
            <p>برای ادامه لطفاً شماره موبایل خود را وارد کنید.</p>

            <div className="input-group">
              <span className="country-code">98+</span>
              <input
                type="text"
                placeholder="مثال 912 xxx xx xx"
                value={phoneNumber}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d{0,10}$/.test(value)) {
                    setPhoneNumber(value);
                  }
                }}
              />
            </div>

            <p className="terms">
              استفاده از خدمات ویزیت دکتر به معنی پذیرش
              <a href="#"> قوانین و مقررات </a>
              این وب‌سایت است.
            </p>

            <IonButton className="continue-btn" expand="block" onClick={onKey}>
              ادامه
            </IonButton>
          </div>
        </div>

        <IonToast
          isOpen={showErrorToast}
          onDidDismiss={() => setShowErrorToast(false)}
          message="شماره موبایل باید شامل ۱۰ رقم باشد."
          duration={2000}
          color="danger"
          cssClass="toast-message"
        />

        <IonToast
          isOpen={showSuccessToast}
          onDidDismiss={() => setShowSuccessToast(false)}
          message="وارد شدید!"
          duration={1500}
          color="success"
          cssClass="toast-message"
        />
      </IonContent>
    </IonPage>
  );
};

export default LoginDoctors;
