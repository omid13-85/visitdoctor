import React from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle } from '@ionic/react';
import DoctorCard from '../components/DoctorCard'; // مطمئن شوید مسیر درست باشد

// ۱. وارد کردن داده‌ها از فایل data_dr.js
import { doctorsData } from '../'; // مسیر را بر اساس ساختار پروژه خود تنظیم کنید


const ListingsPage: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle style={{ textAlign: 'right' }}>لیست پزشکان</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen>
        
        {/* ۲. تکرار کارت‌ها با متد map() */}
        {doctorsData.map((doctor) => (
          <DoctorCard 
            // **نکته حیاتی:** استفاده از key منحصر به فرد
            key={doctor.id} 
            
            // پراپ‌ها (Props) را به DoctorCard ارسال کنید
            name={doctor.name}
            specialty={doctor.specialty}
            rating={doctor.rating}
            reviews={doctor.reviews}
            recommendationPercentage={doctor.recommendationPercentage}
            successAppointments={doctor.successAppointments}
            address={doctor.address}
            // ... تمام فیلدهای دیگر
          />
        ))}

      </IonContent>
    </IonPage>
  );
};

export default ListingsPage;