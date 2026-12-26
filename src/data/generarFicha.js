import { doc } from "firebase/firestore"

export function generarFicha(ponentes, participantes, tiposubida, user, REG, recupero, checked) {
   var ponentes = ponentes
   if (ponentes === undefined){ponentes=""}
   console.log(ponentes)
   var participantes = participantes
   if (participantes == undefined){participantes=""}
   var tipoFicha

   if (checked === true) {
    tipoFicha = "encurso"
   } else {tipoFicha = tiposubida}
    


   let arr
   var titulo = document.getElementById("titulo").value
   var tipo = document.getElementById("tipo").value
   var subtipo = document.getElementById("subtipo").value
   var formato = document.getElementById("formato").value
   var fechainicio = document.getElementById("fechainicio").valueAsNumber+43200000
   var fechafinal = document.getElementById("fechafinal").valueAsNumber+43200000
   var localidad = document.getElementById("localidad").value
   var país = document.getElementById("país").value
   //var organizador = document.getElementById("organizador").value
   var organizadorDetalle = document.getElementById("organizadorDetalle").value
   var organizadorApoya = document.getElementById("organizadorApoya").value
   var organizadorOtro = document.getElementById("organizadorOtro").value
   var externa = document.getElementById("externa").value

   var organizador 


   if (organizadorDetalle != "") {
        organizador = "OISS"} 
        else if (organizadorOtro != "") {
            organizador = "Otra entidad (especifique)"}
            else {organizador = ""}


   /*
   if (organizadorDetalle == "" && organizadorApoya == "") {
        console.log("no hay organizador OISS")
            if (organizadorOtro != "") {
            organizador = "Otra entidad (especifique)"
            console.log(organizador)}
                
    } else if (organizadorOtro == "") {
        console.log("no hay organizador OTRO")
        if (organizadorDetalle != "") {
        organizador = "OISS"
        console.log(organizador)}
        }/* else {
            console.log("hay algun organizador OISS")
            organizador = "OISS"
            console.log(organizador)}*/
/*
   if (organizador == "OISS") {
        var organizadorApoya = document.getElementById("organizadorApoya").value
        } else {var organizadorApoya = "" }   
        */
                                       
   var cofinanciadora = document.getElementById("cofinanciadora").value
   var enlaceActividad = document.getElementById("enlaceActividad").value

   var destinatarios = ""
        arr = Array.from(document.querySelectorAll("input[name=destinatarios]:checked")).map((elem) => elem.value)
        //console.log(arr.length) 
        if (arr.length > 0) {destinatarios = arr}

    var visualizaciones = document.getElementById("visualizaciones").value

    var verPlan = document.getElementById("verPlan").value
    var CodPlanEstratégico = ""
    var DescPlanEstratégico = ""
        arr = document.getElementById('planEstratégico').value
        if (arr !== ""){arr = arr.split(",")
        CodPlanEstratégico = arr[0]
        DescPlanEstratégico = arr[1] 
        }
    var planEstratégico = arr
    
    var enfoque = ""
        arr = Array.from(document.querySelectorAll("input[name=transversales]:checked")).map((elem) => elem.value)
        if (arr.length > 0) {enfoque = arr}
    
    var fuentes = ""
        arr = Array.from(document.querySelectorAll("input[name=fuentes]:checked")).map((elem) => elem.value)
        if (arr.length > 0) {fuentes = arr}

    //var descripción = document.getElementById("descripción").value

    var descripción = document.querySelector("div.ql-editor").innerHTML;
    console.log(document.getElementById("abstract").value)
    var abstract = document.getElementById("abstract").value

    var período 
    var año
    if (fechafinal) {
        período = new Date(fechafinal).getFullYear()
    } else 
    {
         período = new Date()
         período = período.getFullYear()
    }
    console.log(período)
     
    let cod4 = () => {
        return Math.floor((1 + Math.random()) * 0x10000)
            .toString(16)
            .substring(1)
            .toUpperCase();
    }

    if (!recupero){//creado por primera vez
        var delegación
            if (REG == "CPTAR") {delegación = "CRCS" } else {delegación = REG} 
        var creador = [user.email,user.uid]
        var editor = creador 
        var creado = Date.now()
        var modificación = creado
        var año = período.toString().substr(-2)
        var id = delegación+año+'-'+cod4()
        var CodContable = "S/C"
        var nombreCorto = null
            } else {///cuando la ficha ya existe
        var delegación = recupero.delegación
        var creador = recupero.creador
        var creado = recupero.creado
        var editor = [user.email,user.uid]
        var modificación = Date.now()
        var id = recupero.id
        var CodContable 
        if (recupero.CodPlanEstratégico === CodPlanEstratégico){
            CodContable = recupero.CodContable
            } else { 
             CodContable = "S/C"
            } 
        var nombreCorto
        if (recupero.nombreCorto !== ""){
            nombreCorto = recupero.nombreCorto
        } else { 
            nombreCorto = ""
           } 
        }

    

    período = obtenerAniosEntreFechas(fechainicio, fechafinal);
    
    //CHEQUEO ORGANIZADOR DETALLE = CIAPAT (cambiar CENTRO a CRCS)
    if (organizadorDetalle === "CIAPAT-AR") {
        delegación = "CRCS"
    }

    //CHEQUEO EXISTENCIA NOMBRE CORTO



   const ficha = {
        titulo,
        nombreCorto,
        tipo,
        subtipo,
        formato,
        fechainicio,
        fechafinal,
        período,
        localidad,
        país,
        organizador,
        organizadorDetalle,
        organizadorApoya,
        organizadorOtro,
        cofinanciadora,
        enlaceActividad,
        externa,
        destinatarios,
        participantes,
        ponentes,
        visualizaciones,
        verPlan,
        planEstratégico,
        CodPlanEstratégico,
        DescPlanEstratégico,
        CodContable,
        enfoque,
        fuentes,
        descripción,
        abstract,
        tipoFicha,
        delegación,
        creador,
        creado,
        editor,
        modificación,
        id
        }

 

    console.log(ficha)
    let currentDate = new Date();
    var year = ficha.fechafinal;	
    console.log(year)																							
    return (ficha)

}

function obtenerAniosEntreFechas(fecha1, fecha2) {

    // Crear un array vacío para almacenar los años
    const anios = [];

 
            // Convertir las fechas a objetos Date
            const fechaInicio = new Date(fecha1);
            const fechaFin = new Date(fecha2);
        
            // Obtener el año inicial y final
            const anioInicio = fechaInicio.getFullYear();
            const anioFin = fechaFin.getFullYear();
        
            
        
            // Recorrer desde el año inicial hasta el final
            for (let i = anioInicio; i <= anioFin; i++) {
            // Agregar el año al array
            anios.push(i);
            }


    // Devolver el array de años
    return anios;
  }


