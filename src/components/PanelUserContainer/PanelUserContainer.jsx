import React, { useEffect, useState } from "react";
import './PanelUserContainer.css';
import { Link, useNavigate , useLocation} from 'react-router-dom';
import {useUserAuth} from '../../context/UserAuthContext';
import db from "../../firebase";
import { collection, query, getDoc, getDocs, where, doc } from 'firebase/firestore';
import PanelUser from '../PanelUser/PanelUser'
import PanelStatsAnuario from '../PanelStatsAnuario/PanelStatsAnuario'
import MyLoader from "../Loaders/MyLoader";


function PanelUserContainer({ user, userNIVEL }) {
  const [userLevels, setUserLevels] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  // Blindaje: si no hay location o user, no revientes
  const pathname = location?.pathname ?? '';
  const isAnuario = pathname.includes('ANUARIO');

  useEffect(() => {
    if (!user?.uid) {
      setLoading(false);
      return;
    }

    if (userNIVEL) {
      setUserLevels(userNIVEL);
      setLoading(false);
      return;
    }

    if (isAnuario) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function getLevels() {
      try {
        const docRef = doc(db, "nivelesUsuarios", user.uid);
        const docSnap = await getDoc(docRef);
        if (!cancelled) {
          setUserLevels(docSnap.data() ?? {}); // evita undefined
        }
      } catch (e) {
        console.error(e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    getLevels();
    return () => { cancelled = true; };
  }, [user, userNIVEL, isAnuario]);

  const yearLink = new Date().getFullYear();

  return (
    <div className='contenedor'>
      {loading ? (
        <div className="panel">
          <div className="viñeta"><MyLoader /></div>
          <div className="viñeta"><MyLoader /></div>
          <div className="viñeta"><MyLoader /></div>
        </div>
      ) : !isAnuario ? (
        <div className="panel">
          <PanelUser userLevels={userLevels} user={user} yearLink={yearLink} />
        </div>
      ) : (
        <div className="panel">
          <PanelStatsAnuario yearLink={yearLink} />
        </div>
      )}
    </div>
  );
}

  export default PanelUserContainer;

