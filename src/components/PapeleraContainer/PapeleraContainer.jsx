import React, { useState, useEffect } from "react";
import { collection, query, getDocs, where, deleteDoc, doc } from "firebase/firestore";
import db from '../../firebase';
import { useUserAuth } from '../../context/UserAuthContext';
import SkeletonFicha from "../SkeletonFicha/SkeletonFicha";

function PapeleraLimpieza() {
  const { setReload } = useUserAuth();
  const [fichas, setFichas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [procesando, setProcesando] = useState(false);

  // Cargar fichas marcadas como "eliminada"
  const getEliminadasGlobal = async () => {
    setLoading(true);
    try {
      const q = query(
        collection(db, "repositorioFichas"), 
        where //("tipoFicha", "==", "eliminada")
        ("delegación", "==", "DDOM") // Solo para mostrar fichas con delegación (puedes ajustar según tu estructura)
      );

      const querySnapshot = await getDocs(q);
      const arr = [];

      querySnapshot.forEach(item => {
        const data = item.data();
        // ID compuesto: id-creado
        const customId = `${data.id}-${data.creado}`;
        arr.push({ ...data, firestoreId: customId });
      });

      setFichas(arr);
    } catch (error) {
      console.error("Error al obtener fichas:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getEliminadasGlobal();
  }, []);

  // Función para eliminar UNA ficha específica
  const eliminarUna = async (firestoreId) => {
    const confirmar = window.confirm(`¿Eliminar definitivamente la ficha ${firestoreId}?`);
    if (!confirmar) return;

    try {
      await deleteDoc(doc(db, "repositorioFichas", firestoreId));
      // Actualizamos el estado local para removerla de la tabla sin recargar todo
      setFichas(prev => prev.filter(f => f.firestoreId !== firestoreId));
      if(setReload) setReload(Date.now());
    } catch (error) {
      alert("Error al eliminar el documento individual.");
      console.error(error);
    }
  };

  // Función para eliminar TODAS
  const eliminarTodas = async () => {
    const confirmar = window.confirm(`Vas a borrar PERMANENTEMENTE ${fichas.length} fichas. ¿Estás seguro?`);
    if (!confirmar) return;

    setProcesando(true);
    try {
      const promesas = fichas.map(ficha => 
        deleteDoc(doc(db, "repositorioFichas", ficha.firestoreId))
      );
      await Promise.all(promesas);
      
      setFichas([]);
      alert("Repositorio limpio.");
      if(setReload) setReload(Date.now());
    } catch (error) {
      console.error(error);
      alert("Hubo un error en el borrado masivo.");
    } finally {
      setProcesando(false);
    }
  };

  if (loading) return <SkeletonFicha />;

  return (
    <div className="contenedor" style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
        <div>
          <h2 style={{ margin: 0 }}>Gestión de Papelera</h2>
          <p style={{ color: '#666' }}>Documentos marcados para eliminación definitiva</p>
        </div>
        {fichas.length > 0 && (
          <button 
            onClick={eliminarTodas} 
            disabled={procesando}
            style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '5px', cursor: 'pointer' }}
          >
            {procesando ? "Borrando..." : `Vaciar Papelera (${fichas.length})`}
          </button>
        )}
      </header>

      {fichas.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <p>No se encontraron fichas con estado "eliminada".</p>
          <button onClick={getEliminadasGlobal} style={{ background: 'none', border: '1px solid blue', color: 'blue', cursor: 'pointer', padding: '5px 10px' }}>
            Refrescar
          </button>
        </div>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
              <th style={{ padding: '12px', textAlign: 'left' }}>Delegación</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>ID Compuesto</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Cod. Contable</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {fichas.map((ficha) => (
              <tr key={ficha.firestoreId} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '12px' }}>{ficha.delegación || ficha.organizadorDetalle || "N/A"}</td>
                <td style={{ padding: '12px', fontSize: '0.85rem', fontFamily: 'monospace' }}>{ficha.firestoreId}</td>
                <td style={{ padding: '12px' }}>{ficha.CodContable}</td>
                <td style={{ padding: '12px', textAlign: 'center' }}>
                  <button 
                    onClick={() => eliminarUna(ficha.firestoreId)}
                    style={{ background: 'none', border: 'none', color: '#dc3545', cursor: 'pointer' }}
                    title="Eliminar permanentemente"
                  >
                    <i className="fa-solid fa-trash-can"></i> Borrar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PapeleraLimpieza;