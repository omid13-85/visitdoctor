import DoctorProfile from "./pages/DoctorProfile";
import { Redirect, Route } from "react-router-dom";
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";

import "@ionic/react/css/core.css";

import "@ionic/react/css/normalize.css";
import "@ionic/react/css/structure.css";
import "@ionic/react/css/typography.css";

import "@ionic/react/css/padding.css";
import "@ionic/react/css/float-elements.css";
import "@ionic/react/css/text-alignment.css";
import "@ionic/react/css/text-transformation.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";

import "./theme/variables.css";
import LoginPage from "./pages/LoginPage";
import VerifyPage from "./pages/VerifyPage";
import LoginDoctors from "./pages/LoginDoctors";
import HomePage from "./pages/HomePage";
import Patient_Iformation from "./pages/Patient_Information";
setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonRouterOutlet>
        <Route exact path="/home" component={HomePage} />
        <Route exact path="/doctorprofile" component={DoctorProfile} />
        <Route exact path="/login" component={LoginPage} />
        <Route exact path="/Information" component={Patient_Iformation} />
        <Route exact path="/logindoctors" component={LoginDoctors} />
        <Route exact path="/verify" component={VerifyPage} />

        
        <Route path="/" exact={true}>
          <Redirect to="/login" />
        </Route>
      </IonRouterOutlet>
    </IonReactRouter>
  </IonApp>
);

export default App;
