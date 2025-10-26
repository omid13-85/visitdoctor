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
import "../css/HomePage.css";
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
      .get("http://localhost:3000/specialties")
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
                <IonCol size="6" size-md="4" size-lg="1.5" key={item.id}>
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
      {/* شهرهای */}
      <IonContent className="citys">
        <div className="header-city">
          <IonText color={"dark"}>
            <h2>شهرها</h2>
          </IonText>
          <IonButton fill="clear" color="primary" className="view-all">
            مشاهده همه
          </IonButton>
        </div>
        <div className="center-city">
          <a href="#">
            <div className="center-city-header">
              <span className="center-city-header-rtl">
                {/* svg */}
                <svg
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 21 21"
                  className="sc-8134a1b7-6 dZfvPo sc-86f2c415-0 euoesy"
                  width="21"
                  height="21"
                >
                  <path
                    fill-rule="evenodd"
                    d="M4.127 7.713c.744-3.271 3.53-4.923 6.377-4.921s5.63 1.658 6.37 4.93c.882 3.89-1.53 7.257-3.806 9.444h-.001a3.703 3.703 0 0 1-5.14 0c-2.27-2.186-4.68-5.561-3.8-9.453m6.377-6.171c3.318.002 6.697 1.958 7.59 5.903 1.035 4.575-1.82 8.374-4.16 10.622a4.953 4.953 0 0 1-6.874 0h-.001c-2.332-2.248-5.187-6.056-4.151-10.63.898-3.946 4.28-5.898 7.596-5.895m-1.978 7.55a1.975 1.975 0 1 1 3.95 0 1.975 1.975 0 0 1-3.95 0M10.5 5.865a3.225 3.225 0 1 0 0 6.45 3.225 3.225 0 0 0 0-6.45"
                    clip-rule="evenodd"
                    fill="#3F62D7"
                  ></path>
                </svg>
                <span>شهر</span>
              </span>
              {/* svg */}
              <svg
                xmlnsXlink="http://www.w3.org/1999/xlink"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="sc-86f2c415-0 biwppm"
                width="24"
                height="24"
              >
                <path
                  d="M16.03 4.47a.75.75 0 0 1 .073.976l-.073.084L9.561 12l6.47 6.47a.75.75 0 0 1 .072.976l-.073.084a.75.75 0 0 1-.976.073l-.084-.073-7-7a.75.75 0 0 1-.073-.976l.073-.084 7-7a.75.75 0 0 1 1.06 0"
                  fill="#667085"
                />
              </svg>
            </div>
            <div className="center-city-center">information</div>
          </a>
        </div>
      </IonContent>
    </IonPage>
  );
}
