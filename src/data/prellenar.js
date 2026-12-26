import { doc } from "firebase/firestore"

export function prellenar(recupero, setearTipo, setOrga) {
    //
    
    console.log(recupero)
    setearTipo(recupero.tipo)
    setOrga(recupero.organizador)
  
    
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
              
              let formattedDate = `${year}-${month}-${day}`;
              console.log(formattedDate); // 07-23-2022
      
        console.log(formattedDate)
        return formattedDate
  }
    

    document.getElementById("titulo").value = recupero.titulo
    document.getElementById("tipo").value = recupero.tipo
    setTimeout(() => {  document.getElementById("subtipo").value = recupero.subtipo
                         }, 5);
    
    document.getElementById("formato").value = recupero.formato

  
    document.getElementById("fechainicio").value = timestampToDate(recupero.fechainicio)
    
    document.getElementById("fechafinal").value = timestampToDate(recupero.fechafinal)

    document.getElementById("localidad").value = recupero.localidad

    document.getElementById("país").value = recupero.país

    //document.getElementById("organizadorDetalle").value = recupero.organizadorDetalle
    

    document.getElementById("cofinanciadora").value = recupero.cofinanciadora
    
    document.getElementById("enlaceActividad").value = recupero.enlaceActividad 
    
    document.getElementById('planEstratégico').value = recupero.planEstratégico

    if (recupero.visualizaciones != undefined){
      document.getElementById("visualizaciones").value = recupero.visualizaciones
    }

    if (recupero.planVer == undefined){
      document.getElementById("verPlan").value = "1"
    } else {
      document.getElementById("verPlan").value = recupero.planVer
    }

    if (recupero.externa != undefined){
      if (recupero.externa != ""){
      document.getElementById("externa").value = recupero.externa
      }
    }  

    document.getElementById("partMujeres").value = recupero.participantes[0]
    document.getElementById("partHombres").value = recupero.participantes[1]
    document.getElementById("partOtros").value = recupero.participantes[2]
    document.getElementById("partTotal").value = recupero.participantes[3]

    document.getElementById("ponentesMujeres").value = recupero.ponentes[0]
    document.getElementById("ponentesHombres").value = recupero.ponentes[1]
    document.getElementById("ponentesOtros").value = recupero.ponentes[2]
    document.getElementById("poneTotal").value = recupero.ponentes[3]



    setTimeout(() => { organizadoresSet(); }, 10);

    const organizadoresSet = ()=>{
          if (recupero.organizador == "OISS") { 
          document.getElementById("organizadorDetalle").value = recupero.organizadorDetalle}

          if (recupero.organizadorOtro != null && recupero.organizadorOtro != "") {
            document.getElementById("organizadorOtro").value = recupero.organizadorOtro
          }

          if (recupero.organizador === "Otra entidad (especifique)") {
            if (recupero.organizadorOtro != null && recupero.organizadorOtro != "") {
              document.getElementById("organizadorOtro").value = recupero.organizadorOtro
          } else {
            document.getElementById("organizadorOtro").value = recupero.organizadorDetalle
          }}

          if (recupero.organizadorApoya) {
          document.getElementById("organizadorApoya").value = recupero.organizadorApoya
          }
    }




    
    const checkCheckboxes = (ids)=>{
        // Get all the checkbox elements
        const checkboxes = document.querySelectorAll("input[type=checkbox]");
      
        // Iterate over the checkboxes
        for (const checkbox of checkboxes) {
          // Check if the checkbox id is in the array
          if (ids.includes(checkbox.id)) {
            // Check the checkbox
            checkbox.checked = true;
          }
        }
      }

    checkCheckboxes(recupero.destinatarios)
    checkCheckboxes(recupero.enfoque)
    checkCheckboxes(recupero.fuentes)

// 1. Seleccionar el div con la clase "ql-editor"
const divEditor = document.querySelector('div.ql-editor');

// 2. Verificar que el elemento existe
    if (divEditor) {
      // 3. Tu variable con contenido HTML (ejemplo)
      const htmlContent = recupero.descripción;
      
      // 4. Insertar el HTML dentro del div (reemplazando contenido existente)
      divEditor.innerHTML = htmlContent;

      // Si quieres agregar al final sin borrar lo existente:
      // divEditor.innerHTML += htmlContent;
      
      // Otra alternativa usando insertAdjacentHTML (para agregar en posición específica)
      // divEditor.insertAdjacentHTML('beforeend', htmlContent);
}


    
}