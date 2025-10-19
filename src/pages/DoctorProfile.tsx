import DoctorCard from "../components/DoctorCard";
import {
  IonPage,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonItem,
  IonInput,
  IonModal,
} from "@ionic/react";

import { doctorsData } from "../data";
import "./filter.css";
import { useRef, useState } from "react";
import { OverlayEventDetail } from "@ionic/core";

const DoctorProfile: React.FC = () => {
  const modal = useRef<HTMLIonModalElement>(null);
  const input = useRef<HTMLIonInputElement>(null);

  const [message, setMessage] = useState(
    "This modal example uses triggers to automatically open a modal when the button is clicked."
  );

  function confirm() {
    modal.current?.dismiss(input.current?.value, "confirm");
  }

  function onWillDismiss(event: CustomEvent<OverlayEventDetail>) {
    if (event.detail.role === "confirm") {
      setMessage(`Hello, ${event.detail.data}!`);
    }
  }
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle style={{ textAlign: "right" }}>لیست پزشکان</IonTitle>
        </IonToolbar>
      </IonHeader>
      {/* button */}
      {/* <IonContent className="ion-padding">
        <IonButton id="open-modal" expand="block">
          Open
        </IonButton>
        <p>{message}</p>
        <IonModal
          ref={modal}
          trigger="open-modal"
          onWillDismiss={(event) => onWillDismiss(event)}
        >
          <IonHeader>
            <IonToolbar>
              <IonButtons slot="start">
                <IonButton onClick={() => modal.current?.dismiss()}>
                  Cancel
                </IonButton>
              </IonButtons>
              <IonTitle>Welcome</IonTitle>
              <IonButtons slot="end">
                <IonButton strong={true} onClick={() => confirm()}>
                  Confirm
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <IonItem>
              <IonInput
                label="Enter your name"
                labelPlacement="stacked"
                ref={input}
                type="text"
                placeholder="Your name"
              />
            </IonItem>
          </IonContent>
        </IonModal>
      </IonContent> */}
      {/* button */}

      <IonContent className="ion-padding content-light">
        <div className="doc_page">
          <div className="filter">
            <header className="filter_header">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                className="sc-86f2c415-0 ioWWa-d"
              >
                <path d="M9.117 18.875c-.4 0-.792-.1-1.159-.3a2.25 2.25 0 0 1-1.175-1.984v-4.416c0-.417-.275-1.042-.533-1.359l-3.117-3.3c-.525-.525-.925-1.425-.925-2.1V3.5c0-1.334 1.009-2.375 2.292-2.375h11a2.29 2.29 0 0 1 2.292 2.291V5.25c0 .875-.525 1.866-1.017 2.358L13.167 10.8c-.35.291-.625.933-.625 1.45v3.583c0 .742-.467 1.6-1.05 1.95l-1.15.742c-.375.233-.8.35-1.225.35M4.5 2.375c-.583 0-1.042.491-1.042 1.125v1.916c0 .309.25.909.567 1.225L7.2 9.983c.425.525.842 1.4.842 2.183v4.417c0 .542.375.808.533.892.35.191.775.191 1.1-.009l1.158-.741c.234-.142.467-.592.467-.892V12.25c0-.892.433-1.875 1.058-2.4l3.567-3.159c.283-.283.625-.958.625-1.45V3.416c0-.575-.467-1.041-1.042-1.041z"></path>
              </svg>
              <h2>فیلترها</h2>
            </header>
            <div className="filter_center">
              {/* shahre */}
              <div className="shahre">
                <label htmlFor="">شهر</label>
                <div className="dropdown-wrapper">
                  <select>
                    <option disabled selected>
                      شهر
                    </option>
                  </select>
                  <span className="dropdown-arrow"></span>
                </div>
              </div>
              {/* mahale */}
              <div className="mahale">
                <label htmlFor="">محله</label>
                <div className="dropdown-wrapper">
                  <select>
                    <option disabled selected>
                      محله
                    </option>
                  </select>
                  <span className="dropdown-arrow"></span>
                </div>
              </div>
            </div>
            <br />
            {/* gender */}
            <div className="gender">
              <label className="gender_dr"> جنسیت پزشک</label>
              <div className="radio-group">
                <br />
                <br />
                <label>
                  <input type="radio" name="doctor-gender" value="all" />
                  خانم و آقا
                </label>
                <label>
                  <input type="radio" name="doctor-gender" value="female" />
                  خانم
                </label>
                <label>
                  <input type="radio" name="doctor-gender" value="male" />
                  آقا
                </label>
              </div>
            </div>
          </div>
          <div className="doctors-wrapper">
            {doctorsData.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                id={doctor.id}
                name={doctor.name}
                specialty={doctor.specialty}
                rating={doctor.rating}
                reviews={doctor.reviews}
                recommendationPercentage={doctor.recommendationPercentage}
                successAppointments={doctor.successAppointments}
                address={doctor.address}
              />
            ))}
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default DoctorProfile;
