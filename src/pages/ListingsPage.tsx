import React from 'react';
import { IonContent, IonPage, IonHeader, IonToolbar, IonTitle } from '@ionic/react';
import DoctorCard from '../components/DoctorCard'; 

import { doctorsData } from '../data_dr'; 


const ListingsPage: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle style={{ textAlign: 'right' }}>لیست پزشکان</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen>
      
        {doctorsData.map((doctor) => (
          <DoctorCard 
          
            key={doctor.id} 
            
            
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