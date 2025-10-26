import DoctorCard from "../components/DoctorCard";
import {
  IonPage,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonModal,
  IonIcon,
} from "@ionic/react";
import { chevronBackOutline, chevronForwardOutline } from "ionicons/icons";
import doctorsData from "../json/data.json";

import "../css/filter.css";
import { useRef, useState } from "react";

const DoctorProfile: React.FC = () => {
  const modal = useRef<HTMLIonModalElement>(null);

  const openFilter = () => {
    modal.current?.present();
  };

  // --- Pagination setup ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // چند پزشک در هر صفحه
  const totalPages = Math.ceil(doctorsData.length / itemsPerPage);

  // داده‌های مربوط به صفحه فعلی
  const currentDoctors = doctorsData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // تغییر صفحه
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" }); // اسکرول به بالا
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle style={{ textAlign: "right" }}>لیست پزشکان</IonTitle>

          {/* دکمه فیلتر برای موبایل */}
          <IonButtons slot="start" className="mobile-filter-button">
            <IonButton onClick={openFilter}>فیلترها</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding content-light">
        <div className="doc_page">
          {/* فیلتر — فقط در دسکتاپ */}
          <div className="filter desktop-only">
            <header className="filter_header">
              <h2>فیلترها</h2>
            </header>
            <div className="takhasos">
              <label htmlFor="">تخصص و فوق تخصص</label>
              <div className="dropdown-wrapper">
                <select>
                  <option selected>قلب</option>
                  <option selected>پوست</option>
                </select>
              </div>
            </div>
            <br />
            <div className="filter_center">
              <div className="shahre">
                <label htmlFor="">شهر</label>
                <div className="dropdown-wrapper">
                  <select>
                    <option disabled selected>
                      شهر
                    </option>
                  </select>
                </div>
              </div>

              <div className="mahale">
                <label htmlFor="">محله</label>
                <div className="dropdown-wrapper">
                  <select>
                    <option disabled selected>
                      محله
                    </option>
                  </select>
                </div>
              </div>
            </div>
            <br />
            <div className="gender">
              <label className="gender_dr">جنسیت پزشک</label>
              <div className="radio-group">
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

          {/* لیست پزشکان */}
          <div className="doctors-wrapper">
            {currentDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                id={doctor.id}
                image={doctor.image}
                name={doctor.name}
                specialty={doctor.specialty}
                rating={doctor.rating}
                reviews={doctor.reviews}
                recommendationPercentage={doctor.recommendationPercentage}
                successAppointments={doctor.successAppointments}
                address={doctor.address}
              />
            ))}

            {/* 🔹 Pagination */}
            <div className="Pagination">
              <IonButton
                fill="clear"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <IonIcon icon={chevronBackOutline} />
              </IonButton>

              {[...Array(totalPages)].map((_, i) => (
                <IonButton
                  key={i + 1}
                  fill={currentPage === i + 1 ? "solid" : "outline"}
                  color={currentPage === i + 1 ? "primary" : "medium"}
                  onClick={() => handlePageChange(i + 1)}
                >
                  {i + 1}
                </IonButton>
              ))}

              <IonButton
                fill="clear"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                <IonIcon icon={chevronForwardOutline} />
              </IonButton>
            </div>
          </div>
        </div>

        {/*  فیلتر موبایل */}
        <IonModal ref={modal} className="mobile-filter-modal">
          <IonHeader>
            <IonToolbar>
              <IonTitle style={{ textAlign: "right" }}>فیلترها</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => modal.current?.dismiss()}>
                  بستن
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <div className="filter">
              <div className="takhasos">
                <label htmlFor="">تخصص و فوق تخصص</label>
                <div className="dropdown-wrapper">
                  <select>
                    <option selected>قلب</option>
                    <option selected>پوست</option>
                  </select>
                </div>
              </div>
              <br />
              <div className="filter_center">
                <div className="shahre">
                  <label htmlFor="">شهر</label>
                  <div className="dropdown-wrapper">
                    <select>
                      <option disabled selected>
                        شهر
                      </option>
                    </select>
                  </div>
                </div>

                <div className="mahale">
                  <label htmlFor="">محله</label>
                  <div className="dropdown-wrapper">
                    <select>
                      <option disabled selected>
                        محله
                      </option>
                    </select>
                  </div>
                </div>
              </div>
              <br />
              <div className="gender">
                <label className="gender_dr">جنسیت پزشک</label>
                <div className="radio-group">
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
          </IonContent>
        </IonModal>
      </IonContent>
    </IonPage>
  );
};

export default DoctorProfile;
