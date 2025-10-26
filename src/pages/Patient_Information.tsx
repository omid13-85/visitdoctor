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
import "../css/Information.css";

const Patient_Information: React.FC = () => {
  const router = useIonRouter();

  // State‌ها برای هر فیلد
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [gender, setGender] = useState("آقا");

  const [showErrorToast, setShowErrorToast] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // دکمه ادامه
  const handleContinue = () => {
    const isNumeric = /^\d+$/.test(nationalId);
    const isBirthYear = /^\d{4}$/.test(birthYear);

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !isNumeric ||
      nationalId.length !== 10 ||
      !isBirthYear
    ) {
      setShowErrorToast(true);
    } else {
      setShowSuccessToast(true);
      setTimeout(() => {
        router.push("/doctorprofile");
      }, 1500);
    }
  };

  return (
    <IonPage className="Ionpage">
      <IonHeader>
        <IonTitle className="header_information_ionpage">
          تکمیل اطلاعات بیمار
        </IonTitle>
      </IonHeader>

      <IonContent>
        <div className="ionformation">
          <div className="header_information">
            <h1>تکمیل اطلاعات بیمار</h1>
            <p>لطفا اطلاعات خود را تکمیل کنید</p>
          </div>

          <div className="center_information">
            {/* نام */}
            <div className="firstname">
              <label>نام *</label>
              <input
                type="text"
                placeholder="نام خود را وارد کنید"
                value={firstName}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^[A-Za-z\u0600-\u06FF\s]*$/.test(value)) {
                    setFirstName(value);
                  }
                }}
              />
            </div>

            <br />

            {/* نام خانوادگی */}
            <div className="lastname">
              <label>نام خانوادگی *</label>
              <input
                type="text"
                placeholder="نام خانوادگی خود را وارد کنید"
                value={lastName}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^[A-Za-z\u0600-\u06FF\s]*$/.test(value)) {
                    setLastName(value);
                  }
                }}
              />
            </div>

            <br />

            {/* کد ملی */}
            <div className="melicode">
              <label>کد ملی *</label>
              <input
                type="text"
                placeholder="کد ملی خود را وارد کنید"
                value={nationalId}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) setNationalId(value);
                }}
                maxLength={10}
              />
            </div>

            <br />

            {/* سال تولد */}
            <div className="birth">
              <label>سال تولد *</label>
              <input
                type="text"
                placeholder="سال تولد خود را وارد کنید"
                value={birthYear}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) setBirthYear(value);
                }}
                maxLength={4}
              />
            </div>

            <br />

            {/* جنسیت */}
            <div className="gender">
              <label>جنسیت</label>
              <div className="dropdown-wrapper">
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option value="آقا">آقا</option>
                  <option value="خانم">خانم</option>
                </select>
              </div>
            </div>

            <br />

            <IonButton
              className="continue-btn"
              expand="block"
              onClick={handleContinue}
            >
              ادامه
            </IonButton>
          </div>
        </div>

        {/* Toast پیام‌ها */}
        <IonToast
          isOpen={showErrorToast}
          onDidDismiss={() => setShowErrorToast(false)}
          message="لطفا اطلاعات را به‌درستی وارد کنید"
          duration={2000}
          color="danger"
          cssClass="toast-message"
        />
        <IonToast
          isOpen={showSuccessToast}
          onDidDismiss={() => setShowSuccessToast(false)}
          message="اطلاعات با موفقیت ثبت شد"
          duration={1500}
          color="success"
          cssClass="toast-message"
        />
      </IonContent>
    </IonPage>
  );
};

export default Patient_Information;
