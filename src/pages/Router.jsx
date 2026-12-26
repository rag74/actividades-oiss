import React from 'react';
import {
    BrowserRouter,
    Route,
    Routes,
    Outlet,
} from "react-router-dom";

import CVStest from '../components/CVStest/CVStest';
import CVStest2 from '../components/CVStest/CVStest2';
import Navbar from '../components/Navbar/Navbar';
import Login from '../components/Login/Login';
import Entrada from '../components/Entrada/Entrada';
import PanelUserContainer from '../components/PanelUserContainer/PanelUserContainer'
import ActividadContainer from '../components/ActividadContainer/ActividadContainer'
import SkeletonFicha from '../components/SkeletonFicha/SkeletonFicha';
import ListadoActividadContainer from '../components/ListadoActividadContainer/ListadoActividadContainer';
import FichaImpresiónContainer from '../components/FichaImpresiónContainer/FichaImpresiónContainer';
import FichaImpresión from '../components/FichaImpresión/FichaImpresión';
import ModalStandard from '../components/ModalStandard/ModalStandard';
import CuadroContainer from '../components/CuadroContainer/CuadroContainer'
import EstadisticasContainer from '../components/EstadisticasContainer/EstadisticasContainer';
import ListadoActividadContainer2 from '../components/CorregirListActContainer/ListadoActividadContainer2';
import AnexosContainer from '../components/AnexosContainer/AnexosContainer';
import Anexos from '../components/Anexos/Anexos';
import ListadoActividadesPrint from '../components/ListadoActividadesPrint/ListadoActividadesPrint';
import PapeleraLimpieza from '../components/PapeleraContainer/PapeleraContainer';
import InformeGestionOISS2026 from '../components/InformeGestionOISS2026/InformeGestionOISS2026'; 
import LandingInforme2026 from '../components/LandingInforme2026/LandingInforme2026';
import PortadaOISS from '../components/PortadaOISS/PortadaOISS';



import EditorQuill from '../components/EditorQuill/EditorQuill';
import PlantillaCuadro from '../components/PlantillaCuadro/PlantillaCuadro';
import PlantillaFicha from '../components/PlantillaFicha/PlantillaFicha';

import { useUserAuth } from "../context/UserAuthContext"

import { ProtectedRoute } from "../components/ProtectedRoute";
import Codificacion from '../components/Codificacion/Codificacion';

function Router() {

    const { user, userNIVEL } = useUserAuth();
    //const localuser = JSON.parse(localStorage.getItem('localuser'));
    //const user = localuser

    // 1. Crea un layout con Navbar
    const NavbarLayout = () => (
    <>
      <Navbar />
      <Outlet /> {/* Aquí se renderizarán los componentes hijos */}
    </>
     );
  
    // 2. Crea un layout sin Navbar para las vistas que necesitan nueva ventana
    const PlainLayout = () => <Outlet />;

    return (
        <BrowserRouter>

            <Routes>
               {/* Rutas CON Navbar */}
                <Route element={<NavbarLayout />}>

                    <Route path='/' element={<PortadaOISS />} />
                    {/*<Route path='/' element={<Entrada />} />*/}

                    {/* Rutas PROTEGIDAS */}
                    <Route element={<ProtectedRoute />}>
                            <Route path='/panel' element={<PanelUserContainer user={user} userNIVEL={userNIVEL}/>} />
                            <Route path='/nocod/:ANIO/:REG' element={<ActividadContainer user={user} userNIVEL={userNIVEL}/>} />
                            <Route path='/nuevaficha/:REG' element={<ActividadContainer user={user} userNIVEL={userNIVEL}/>} />
                            <Route path='/control/:REG/:ID' element={<ActividadContainer user={user} userNIVEL={userNIVEL}/>} />
                            <Route path='/activ/:REG' element={<ListadoActividadContainer user={user} userNIVEL={userNIVEL}/>} />
                            <Route path='/cuadro/:REG' element={<CuadroContainer user={user} userNIVEL={userNIVEL}/>} />
                            <Route path='/:STATS/:REG' element={<EstadisticasContainer user={user} userNIVEL={userNIVEL}/>} />
                            <Route path='/stat/OISS' element={<EstadisticasContainer user={user} userNIVEL={userNIVEL}/>} />
                            <Route path='/corregir' element={<ListadoActividadContainer2 user={user} userNIVEL={userNIVEL}/>} />


                            <Route path='/actividades/:YEAR/:REG' element={<ListadoActividadContainer user={user} userNIVEL={userNIVEL}/>} />
                            <Route path='/cuadro/:YEAR/:REG' element={<CuadroContainer user={user} userNIVEL={userNIVEL}/>} />
                            <Route path='/:STATS/:YEAR/:REG' element={<EstadisticasContainer user={user} userNIVEL={userNIVEL}/>} />
                            <Route path='/papelera' element={<PapeleraLimpieza/>} />
                    </Route>


                    {/*///////////LOGIN PRINCIPAL////////////////*/}
                    <Route path='/login' element={<Login />} />


                    <Route path='/ficha/:REG/:ID' element={<FichaImpresiónContainer user={user} userNIVEL={userNIVEL}/>} />
                    <Route path='/ANUARIO/ficha/:REG/:ID' element={<FichaImpresiónContainer user={user} userNIVEL={userNIVEL}/>} />
                    <Route path='/ANUARIO/:STATS/:YEAR/:REG' element={<EstadisticasContainer user={user} userNIVEL={userNIVEL}/>} />
                    <Route path='/ANUARIO/cuadro/:YEAR/:REG' element={<CuadroContainer user={user} userNIVEL={userNIVEL}/>} />
                    <Route path='/panel/ANUARIO' element={<PanelUserContainer user={user} userNIVEL={userNIVEL}/>} />


                    <Route path='/testingprint/cuadro/:YEAR/:REG' element={<PlantillaCuadro user={user} userNIVEL={userNIVEL}/>}/>
                    <Route path='/testingprint/ficha/:REG/:ID' element={<PlantillaFicha user={user} userNIVEL={userNIVEL}/>}/>

                    <Route path='/modal' element={<ModalStandard/>} />
                
                </Route>

                {/* Rutas SIN Navbar (para nuevas ventanas) */}
                <Route element={<PlainLayout />}>   

                    <Route path="/print-fichas/:YEAR/:REG" element={<ListadoActividadesPrint user={user} userNIVEL={userNIVEL}/>} />
                    <Route path='/testing' element={<PortadaOISS/>} />
                    <Route path='/informe-interno-2026' element={<InformeGestionOISS2026/>} />
                    {/*<Route path='/informe-gestion-2026' element={<LandingInforme2026/>} />*/}

                </Route>

            </Routes>
        </BrowserRouter>

    )
}

export default Router
