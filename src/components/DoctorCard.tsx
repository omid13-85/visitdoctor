// src/components/DoctorCard.tsx

import React from "react";
import {
  IonCard,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonIcon,
  IonText,
  IonButton,
  IonItem,
  IonPage,
} from "@ionic/react";
import {
  star,
  thumbsUp,
  checkmarkCircle,
  locationOutline,
} from "ionicons/icons";
import { doctorsData } from "../data";

interface DoctorProps {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  recommendationPercentage: number;
  successAppointments: number;
  address: string;
}
import "./DoctorCard.css";
const DoctorCard: React.FC<DoctorProps> = (props) => {
  return (
    <div className="card-container" key={props.id}>
      <div className="doctor-card">
        <header className="card-header">
          <div className="doctor-info-main">
            <img
              src="../../public/img/KL9HPwH6uY88zhqkV0GAiJa4GWN9Bogm8ovMV7kr.webp"
              alt="آواتار دکتر مهدی قانعی"
              className="doctor-avatar"
            />
            <div className="doctor-details">
              <h1 className="doctor-name">{props.name}</h1>
              <p className="doctor-specialty">{props.specialty}</p>
            </div>
          </div>
          <a href="#" className="profile-link">
            مشاهده پروفایل <span className="arrow-icon">&lt;</span>
          </a>
        </header>

        <section className="stats-section">
          <div className="stat-item rating">
            <span className="stat-value">{props.rating}</span>
            <span className="stat-description">{props.reviews}</span>
            <div className="stars">★★★★</div>
          </div>
          <div className="stat-item suggestion">
            <span className="stat-value">۹۶٪</span>
            <span className="stat-description">پیشنهاد کاربران</span>
            <span className="stat-icon">👍</span>
          </div>
          <div className="stat-item appointment-count">
            <span className="stat-value">۳۱۷۵۱</span>
            <span className="stat-description">نوبت موفق در دکترتو</span>
            <span className="stat-icon checkmark">✅</span>
          </div>
        </section>

        <div className="confirmation-section">
          <span className="confirmation-text">
            ۱۱ پزشک ایشان را تأیید کرده‌اند.
          </span>
          <span className="confirmation-icon">✨</span>
        </div>

        <div className="features-tags">
          <span className="tag tag-blue">پوشش دهی بیمه</span>
          <span className="tag tag-green">کمترین معطلی</span>
        </div>
        <p className="specialization-detail">
          متخصص و جراح کلیه، مجاری ادراری و پروستات
        </p>

        <div className="address-appointment-info">
          <div className="address-line">
            <span className="icon-map">📍</span>
            <p>
              مشهد، آزادشهر، بین چهارراه میلاد و استقلال ۴، پلاک ۴۴، طبقه اول
            </p>
          </div>
          <a href="#" className="appointment-link-text">
            نوبت‌دهی مطب
          </a>
        </div>

        <footer className="card-footer">
          <div className="footer-buttons">
            <button className="button-more">+۱۰ مطب دیگر</button>
            <button className="button-book">نوبت مطب بگیرید</button>
          </div>
          <div className="first-available">
            اولین نوبت آزاد مطب: <span className="available-date">فردا</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default DoctorCard;
