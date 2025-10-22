import React, { useEffect, useState } from "react";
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
  useIonRouter,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardContent,
  IonText,
  IonSpinner,
} from "@ionic/react";
import { personOutline, menuOutline } from "ionicons/icons";
import "./HomePage.css";
import axios from "axios";

interface specialty {
  id: number;
  title: string;
  count: string;
  image: string;
}

export default function ResponsiveHeader() {
    const [specialties, setSpecialties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/specialties")
      .then((res) => {
        setSpecialties(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);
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
      {/* most visite */}
      <IonContent className="top-specialties">
        <div className="header">
          <IonText color="dark">
            <h2>پربازدیدترین تخصص‌ها</h2>
          </IonText>
          <IonButton fill="clear" color="primary" className="view-all">
            مشاهده همه
          </IonButton>
        </div>

        {loading ? (
          <div className="loading">
            <IonSpinner name="dots" />
          </div>
        ) : (
          <IonGrid>
            <IonRow>
              {specialties.map((item) => (
                <IonCol size="6" size-md="4" size-lg="2" key={item.id}>
                  <IonCard className="specialty-card">
                    <IonCardContent>
                      <img src={item.image} alt={item.title} />
                      <h3>{item.title}</h3>
                      <p>{item.count}</p>
                    </IonCardContent>
                  </IonCard>
                </IonCol>
              ))}
            </IonRow>
          </IonGrid>
        )}
      </IonContent>
    </IonPage>
  );
}
