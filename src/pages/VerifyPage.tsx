import {
  IonButton,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToast,
  useIonRouter,
} from "@ionic/react";
import React, { useState } from "react";
import "../css/VerifyPage.css";
const VerifyPage: React.FC = () => {
  const router = useIonRouter();
  const [codeNumber, setCodeNumber] = useState("");
  const [showErrorToast, setShowErrorToast] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const onKey = () => {
    const trimmed = codeNumber.trim();
    const isNumeric = /^\d+$/.test(trimmed);
    if (trimmed === "" || trimmed.length !== 4 || !isNumeric) {
      setShowErrorToast(true);
    } else {
      setShowSuccessToast(true);
      setTimeout(() => {
        router.push("/Information");
      }, 100);
    }
  };
  return (
    <IonPage>
      <IonHeader>
        <IonTitle className="IonTitle">صفحه احراز هویت</IonTitle>
      </IonHeader>
      <IonContent>
        <div className="modal">
          <div className="modal-content">
            <h2>کد ورود</h2>
            <p>برای ادامه لطفاً کد ارسال شده به شماره مبایل خود را وارد کنید</p>

            <div className="input-group">
              <span className="country-code">کد تایید</span>
              <input
                type="text"
                placeholder="xxxx"
                value={codeNumber}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d{0,4}$/.test(value)) {
                    setCodeNumber(value);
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
              اتمام
            </IonButton>
          </div>
        </div>
        <IonToast
          isOpen={showErrorToast}
          onDidDismiss={() => setShowErrorToast(false)}
          message="کد ارسال شده را وارد کنید"
          duration={2000}
          color="danger"
          cssClass="toast-message"
        />

        <IonToast
          isOpen={showSuccessToast}
          onDidDismiss={() => setShowSuccessToast(false)}
          message="وارد شدید"
          duration={1500}
          color="success"
          cssClass="toast-message"
        />
      </IonContent>
    </IonPage>
  );
};

export default VerifyPage;
