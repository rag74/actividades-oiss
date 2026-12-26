export function obtenerCodigoPais(nombrePais) {
    // Objeto que mapea nombres de países a códigos ISO 3166-1 alfa-2
    const paises = {
        "Andorra": "AD",
        "Argentina": "AR",
        "Bolivia": "BO",
        "Brasil": "BR",
        "Chile": "CL",
        "Colombia": "CO",
        "Costa Rica": "CR",
        "Cuba": "CU",
        "Ecuador": "EC",
        "El Salvador": "SV",
        "España": "ES",
        "Guatemala": "GT",
        "Honduras": "HN",
        "México": "MX",
        "Nicaragua": "NI",
        "Panamá": "PA",
        "Paraguay": "PY",
        "Perú": "PE",
        "Portugal": "PT",
        "República Dominicana": "DO",
        "Uruguay": "UY",
        "Venezuela": "VE"
    };
  
    // Convertir el nombre del país a minúsculas para una comparación más robusta
    //nombrePais = nombrePais.toLowerCase();
  
    // Buscar el código correspondiente en el objeto
    const codigo = paises[nombrePais];
  
    if (codigo) {
      return codigo;
    } else {
      return "ERRor";
    }
  }