export function creardesplegablePlan(codigos,recupero){

    console.log("HOHOHOHOHOHOHOOHHO")
    if (recupero != undefined){
        console.log(recupero.verPlan)
        }

    const oe111 = codigos.map(item => {
        if (item.cod.substr(0, 4) == "1.1." && item.cod.length > 4){
            return <option key={item.cod} value={[item.cod,item.desc]}>{item.cod} {item.desc}</option>
            }
        }
        )

    const oe112 = codigos.map(item => {
        if (item.cod.substr(0, 4) == "1.2." && item.cod.length > 4){
            return <option key={item.cod} value={[item.cod,item.desc]}>{item.cod} {item.desc}</option>
            }
        }
        )

    const oe221 = codigos.map(item => {
        if (item.cod.substr(0, 4) == "2.1." && item.cod.length > 4){
            return <option key={item.cod} value={[item.cod,item.desc]}>{item.cod} {item.desc}</option>
            }
        }
        )

    const oe331 = codigos.map(item => {
        if (item.cod.substr(0, 4) == "3.1." && item.cod.length > 4){
            return <option key={item.cod} value={[item.cod,item.desc]}>{item.cod} {item.desc}</option>
            }
        }
        )

    const oe441 = codigos.map(item => {
        if (item.cod.substr(0, 4) == "4.1." && item.cod.length > 4){
            return <option key={item.cod} value={[item.cod,item.desc]}>{item.cod} {item.desc}</option>
            }
        }
        )

    const oe442 = codigos.map(item => {
        if (item.cod.substr(0, 4) == "4.2." && item.cod.length > 4){
            return <option key={item.cod} value={[item.cod,item.desc]}>{item.cod} {item.desc}</option>
            }
        }
        )

    const oe443 = codigos.map(item => {
        if (item.cod.substr(0, 4) == "4.3." && item.cod.length > 4){
            return <option key={item.cod} value={[item.cod,item.desc]}>{item.cod} {item.desc}</option>
            }
        }
        )

    const oe551 = codigos.map(item => {
        if (item.cod.substr(0, 4) == "5.1." && item.cod.length > 4){
            return <option key={item.cod} value={[item.cod,item.desc]}>{item.cod} {item.desc}</option>
            }
        }
        )

    const oe552 = codigos.map(item => {
        if (item.cod.substr(0, 4) == "5.2." && item.cod.length > 4){
            return <option key={item.cod} value={[item.cod,item.desc]}>{item.cod} {item.desc}</option>
            }
        }
        )

    const ot1 = codigos.map(item => {
        if (item.cod.substr(0, 4) == "6.1." && item.cod.length > 4){
            return <option key={item.cod} value={[item.cod,item.desc]}>{item.cod.substr(2, 6)} {item.desc}</option>
            }
        }
        )
    
    const ot2 = codigos.map(item => {
        if (item.cod.substr(0, 4) == "6.2." && item.cod.length > 4){
            return <option key={item.cod} value={[item.cod,item.desc]}>{item.cod.substr(2, 6)} {item.desc}</option>
            }
        }
        )
   return   <>
                <optgroup label="OE1: Extender y mejorar las prestaciones de los sistemas de seguridad social"/>
                <optgroup label="- Resultado 1.1: Promovida la garantía de cobertura de la seguridad social">
                    {oe111}
                </optgroup>
                <optgroup label="- Resultado 1.2: Promovido el acceso a la cobertura de la seguridad social">
                    {oe112}
                </optgroup>

                <optgroup label="OE2: Fomentar la internacionalización de la seguridad social"/>
                <optgroup label="- Resultado 2.1 Promovida la creación y consolidación de acuerdos multilaterales">
                    {oe221}
                </optgroup>

                <optgroup label="OE3: Fortalecer los sistemas nacionales de Seguridad Social"/>
                <optgroup label="- Resultado 3.1 Promovida la gestión de calidad de los sistemas nacionales de seguridad 
    social">
                    {oe331}
                </optgroup>

                <optgroup label="OE4: Extender y mejorar la asistencia sanitaria"/>
                <optgroup label="- Resultado 4.1. Promovida la cobertura sanitaria universal">
                    {oe441}
                </optgroup>
                <optgroup label="- Resultado 4.2. Promovido el acceso a servicios de salud esenciales de calidad
    ">
                    {oe442}
                </optgroup> 
                <optgroup label="- Resultado 4.3. Promovido el acceso a medicamentos y vacunas seguros, eficaces, 
    asequibles y de calidad para todas">
                    {oe443}
                </optgroup>             
                
                <optgroup label="OE5: Fortalecer los sistemas nacionales de protección social"/>
                <optgroup label="- Resultado 5.1. Promovido el fortalecimiento de los sistemas nacionales de protección 
    social">
                    {oe551}
                </optgroup>
                <optgroup label="- Resultado 5.2. Promovida la autonomía personal y el cuidado">
                    {oe552}
                </optgroup>

                <optgroup label="Objetivo Táctico: Fortalecer la gestión interna de calidad en la OISS"/>
                <optgroup label="- Resultado 1. Reforzada la colaboración con las instituciones miembros y entidades 
    clave">
                    {ot1}
                </optgroup>
                <optgroup label="- Resultado 2. Promovida la gestión interna de calidad">
                    {ot2}
                </optgroup>
            </>    
 }

