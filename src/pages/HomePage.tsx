import React from "react";
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  IonMenu,
  IonContent,
  IonPage,
  IonMenuToggle,
} from "@ionic/react";
import { personOutline, menuOutline } from "ionicons/icons";
import "./HomePage.css";

export default function ResponsiveHeader() {
  return (
    <IonPage>
      {/* Mobile Menu */}
      <IonMenu side="start" contentId="main-content">
        <IonContent>
          <nav className="mobile-nav">
            <a href="#">نوبت‌دهی مطب</a>
            <a href="#">مشاوره آنلاین</a>
            <a href="#">پذیرش آنلاین آزمایشگاه</a>
            <a href="#">مجله سلامت</a>
          </nav>
        </IonContent>
      </IonMenu>

      {/* Header */}
      <IonHeader>
        <IonToolbar>
          {/* Mobile Header */}
          <div className="mobile-header">
            <IonButtons slot="start">
              <IonMenuToggle>
                <IonButton>
                  <IonIcon icon={menuOutline} />
                </IonButton>
              </IonMenuToggle>
            </IonButtons>
            <div className="mobile-logo">Doctorato</div>
            <IonButtons slot="end">
              <IonButton>
                <IonIcon icon={personOutline} />
              </IonButton>
            </IonButtons>
          </div>

          {/* Desktop Header */}
          <div className="desktop-header">
            <div className="left-group">
              <div className="logo">Doctorato</div>
              <nav>
                <a href="#">نوبت‌دهی مطب</a>
                <a href="#">مشاوره آنلاین</a>
                <a className="red-dot" href="#">
                  پذیرش آنلاین آزمایشگاه
                </a>
                <a href="#">مجله سلامت</a>
              </nav>
            </div>
            <div className="right-group">
              <IonButton color="light" className="login-button-doctors">
                👤 ورود پزشکان
              </IonButton>
              <IonButton color="light" className="login-button-users">
                👤 ورود کاربران
              </IonButton>
            </div>
          </div>
        </IonToolbar>
      </IonHeader>

      <IonContent id="main-content"></IonContent>
    </IonPage>
  );
}
