import {
  IonButton,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  useIonRouter,
} from "@ionic/react";
import React from "react";
import "../css/VerifyPage.css";
const VerifyPage: React.FC = () => {
  const router = useIonRouter();
  const onKey = () => {
    router.push("/Information");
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
              <input type="text" placeholder="xxxx" />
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
      </IonContent>
    </IonPage>
  );
};

export default VerifyPage;
