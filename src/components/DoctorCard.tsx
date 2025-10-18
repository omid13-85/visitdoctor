import React from 'react';
import { 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardSubtitle, 
  IonCardContent, 
  IonText,
  IonGrid,
  IonRow,
  IonCol,
  IonIcon,
  IonButton,
  IonItem
} from '@ionic/react';
import { star, thumbsUp, checkmarkCircle, locationOutline } from 'ionicons/icons';


interface DoctorProps {
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  recommendationPercentage: number;
  successAppointments: number;
  address: string;
}

const DoctorCard: React.FC<DoctorProps> = (props) => {
  return (
    <IonCard className="ion-margin" style={{ textAlign: 'right' }}>
      <IonItem lines="none">
        <div slot="end" style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: '#eee' }}>
         
        </div>
        <IonCardHeader style={{ padding: 0 }}>
          <IonCardTitle>دکتر {props.name}</IonCardTitle>
          <IonCardSubtitle>{props.specialty}</IonCardSubtitle>
        </IonCardHeader>
      </IonItem>

      <IonCardContent>
        {/* بخش آمار و امتیاز */}
        <IonGrid>
          <IonRow className="ion-text-center">
            
            <IonCol size="4">
              <IonIcon icon={star} color="warning" />
              <IonText color="dark"><h4 style={{ margin: 0 }}>{props.rating}</h4></IonText>
              <p style={{ fontSize: '0.8em', margin: 0 }}>({props.reviews} نظر)</p>
            </IonCol>
            
            <IonCol size="4">
              <IonIcon icon={thumbsUp} color="success" />
              <IonText color="dark"><h4 style={{ margin: 0 }}>%{props.recommendationPercentage}</h4></IonText>
              <p style={{ fontSize: '0.8em', margin: 0 }}>پیشنهاد کاربران</p>
            </IonCol>
            
            <IonCol size="4">
              <IonIcon icon={checkmarkCircle} color="primary" />
              <IonText color="dark"><h4 style={{ margin: 0 }}>{props.successAppointments}</h4></IonText>
              <p style={{ fontSize: '0.8em', margin: 0 }}>نوبت موفق</p>
            </IonCol>
            
          </IonRow>
        </IonGrid>
        
        {/* آدرس و دکمه */}
        <IonItem lines="none" style={{ textAlign: 'right' }}>
            <IonIcon icon={locationOutline} slot="end" color="medium"/>
            <IonText color="medium">
                <p style={{ margin: 0 }}>{props.address}</p>
            </IonText>
        </IonItem>
        <IonButton expand="block" className="ion-margin-top">
          نوبت بگیرید
        </IonButton>
      </IonCardContent>
    </IonCard>
  );
};

export default DoctorCard;