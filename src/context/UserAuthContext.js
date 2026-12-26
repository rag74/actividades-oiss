import React, { createContext, useState, useEffect, useContext, useMemo } from "react";
import { FirebaseError } from "firebase/app";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../firebase/index";
import { doc, setDoc, updateDoc, getDoc , collection } from '@firebase/firestore';
import db from '../firebase';
import { permisos } from "../data/permisos";
import { destinatarios , iberoamerica, codigosPlan, OISSCentro, OISSViñetas, codigosPresupuesto} from "../data/webdata";
import {verify} from "../data/verificar"
import { generarFicha } from "../data/generarFicha";
import { prellenar } from "../data/prellenar";
import { arrayToCsv } from "../data/arrayToCsv";
import { generarStats } from "../data/generarStats";
import { numeroALetras } from "../data/numeroALetras";
import { generarStatsComp } from "../data/generarStatsComp";
import { filtrarPorAnio } from "../data/filtrarPorAnio"; 
import { creardesplegablePlan } from "../data/creardesplegablePlan";
import { generarObjetosNuevosCSV } from "../data/generarObjetosNuevosCSV"; 
import { obtenerCodigoPais } from "../data/obtenerCodigoPais";

const userAuthContext = React.createContext();


export function UserAuthContextProvider(props) {

    const [user, setUser] = useState("");
    const [admin, setAdmin] = useState(false);
    const [userNIVEL, setUserNIVEL] = useState("");
    const [descripciónFicha, setDescripciónFicha] = useState("");
    const [fichasPrint, setFichasPrint] = useState([]);

    const [reload, setReload] = useState("1")

    var estadoUser = "";
    


    useEffect(() => {
        const localuser = JSON.parse(localStorage.getItem('localuser'));
        if (localuser) {
            setUser(localuser);
            estadoUser = "seted"
        }
    }, []);

    useEffect(() => {
        onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            localStorage.setItem('localuser', JSON.stringify(currentUser)); //linea agregada
            estadoUser = "changed"
            console.log("changed")
        })
    }, []);


    useEffect(() => {
        // Solo actuamos si user tiene algo (UID)
        if (user && user.uid) {
            async function getLevels() {
                try {
                    const docRef = doc(db, "nivelesUsuarios", user.uid);
                    const docSnap = await getDoc(docRef);
                    if (docSnap.exists()) {
                        const data = docSnap.data();
                        localStorage.setItem('nivelUsuario', JSON.stringify(data));
                        setUserNIVEL(data);
                    }
                } catch (error) {
                    console.error("Error cargando niveles:", error);
                }
            } 
            getLevels();
        } 
        // IMPORTANTE: Solo borrar si user es estrictamente NULL (Logout)
        // No borramos si es "" (estado inicial de carga)
        else if (user === null) {
            console.log('Sesión cerrada: limpiando niveles');
            setUserNIVEL("");
            localStorage.removeItem('nivelUsuario');
        }
    }, [user]);
        


    useEffect(() => {
        checkAdmin();
        console.log("USERNIVEL CONTEXT:")
        console.log(userNIVEL)
    }, [estadoUser,userNIVEL]);



    const checkAdmin = () => {
        let localuser = JSON.parse(localStorage.getItem('localuser'));
        //if (localuser.uid === "l7bGGeQjnJNqoaxhQ5cd9cJRAfW2") 
        if (localuser != null) {
            permisos.includes(localuser.uid) ? setAdmin(true) : setAdmin(false)
        } else { setAdmin(false) }
        console.log("CheckAdmin: " + admin)
    }

    ///FUNCIONES DE LOGUEO Y REGISTRO DE USUARIOS FIREBASE///////

    function logIn(email, password) {
        return signInWithEmailAndPassword(auth, email, password);
    }

    function signUp(email, password) {
        return createUserWithEmailAndPassword(auth, email, password);
    }

    async function logOut() {
        localStorage.removeItem('localuser');
        localStorage.removeItem('nivelUsuario');
        estadoUser = "deleted"
        return await signOut(auth);
    }
            


    ////////////////////////////////////////////////////////


    const guardarFicha = async (ficha) => {

        try {
            await setDoc(doc(db, "repositorioFichas", ficha.id+'-'+ficha.creado), ficha);
            console.log('subido!');
            console.log("Ficha dentro de guardarFicha", ficha);
        } catch (err) {

            console.log(err);
            alert(err);
        }
    }

    const guardarCodigoContable = async (codigoContable,idFicha) => {

        try {
            const docRef = doc(db, "repositorioFichas", idFicha);
            await updateDoc (docRef, codigoContable);
            //await setDoc(doc(db, "repositorioFichas", idFicha), codigoContable);
            //setReload(codigoContable)
            console.log('subido!');
            console.log("Codigo Contable subido", codigoContable);
            return true
        } catch (err) {

            console.log(err);
            return false
        }
    }

    const guardarNombreCorto = async (nombCortoSubir,idFicha) => {

        try {
            const docRef = doc(db, "repositorioFichas", idFicha);
            await updateDoc (docRef, nombCortoSubir);

            setReload(nombCortoSubir)
            console.log('subido!');
            console.log("Nombre corto subido", nombCortoSubir);
            return true
        } catch (err) {

            console.log(err);
            return false
        }
    }



    const eliminarFicha = async (estadoFicha,idFicha)=>{

        try {
            const docRef = doc(db, "repositorioFichas", idFicha);
            await updateDoc (docRef, estadoFicha);
            //await setDoc(doc(db, "repositorioFichas", idFicha), codigoContable);
            setReload(estadoFicha)
            console.log('eliminada!');
            console.log("Estado eliminada", estadoFicha);
            return true
        } catch (err) {

            console.log(err);
            return false
        }
    }

    // Function para transformar datos numericos en FECHA HUMANA.
    function timestampToDate(timestamp) {
        const date = new Date(timestamp) 
        // Format the date string in the desired format.
        let day = date.getDate()
        let month = date.getMonth();
        month = (month + 1)
        let year = date.getFullYear();

        if (day < 10) {
            day = '0' + day;
        }
        
        if (month < 10) {
            month = `0${month}`;
        }
        
        let formattedDate = `${day}-${month}-${year}`;
       // 23-07-2022

        return formattedDate
}
 
    // Function to download the generated CSV as a .csv file.
    const download = (data, fileName) => {
        const blob = new Blob([data], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.setAttribute('hidden', '');
        a.setAttribute('href', url);
        a.setAttribute('download', fileName + '.csv');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
       };


// Función para tomar un string y convertir las partes que sean URLs en enlaces
    function convertirURLsEnEnlaces(texto) {
        // Expresión regular para encontrar URLs
        const regex = /(https?:\/\/[^\s]+)/gi;
      
        // Reemplazar cada URL encontrada por un enlace HTML
        return texto.replace(regex, (url) => {
          return `<a href="${url}" target="_blank">${url}</a>`;
        });
      }

    const value = useMemo(() => {
        return ({
            // poner const y func a pasar
            user,
            logIn,
            logOut,
            signUp,
            checkAdmin,
            permisos,
            destinatarios,
            iberoamerica,
            codigosPlan,
            OISSCentro,
            OISSViñetas,
            codigosPresupuesto,
            verify,
            generarFicha,
            generarStats,
            generarStatsComp,
            guardarFicha,
            prellenar,
            creardesplegablePlan,
            arrayToCsv,
            download,
            guardarCodigoContable,
            guardarNombreCorto,
            eliminarFicha,
            timestampToDate,
            numeroALetras,
            filtrarPorAnio,
            generarObjetosNuevosCSV,
            obtenerCodigoPais,
            convertirURLsEnEnlaces,
            setDescripciónFicha,
            descripciónFicha,
            admin,
            userNIVEL,
            reload,
            fichasPrint,
            setFichasPrint,
        })

    }, [user,userNIVEL,reload])


    return <userAuthContext.Provider value={value} {...props} />
}



export function useUserAuth() {
    const context = React.useContext(userAuthContext);
    return context;
}

