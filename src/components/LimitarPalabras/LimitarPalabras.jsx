import React, { useState, useMemo } from "react";
import "./LimitarPalabras.css";
import DOMPurify from 'dompurify';

function LimitarPalabras({ texto, cantidadPalabras, cantidadRenglones, busqueda }) {
    const [ampliar, setAmpliar] = useState(false);

    // Función que resalta coincidencias solo en los nodos de texto del HTML (sin romper etiquetas)
    const resaltarEnHTML = useMemo(() => {
        const rawQuery = (busqueda || "").trim();
        if (!rawQuery) return (html) => html;

        const primeraLetra = rawQuery.charAt(0);
        const empiezaConComilla = primeraLetra === '"' || primeraLetra === "'";

        // Si abrió comillas y no las cerró, no resaltar aún
        if (empiezaConComilla && (rawQuery.length === 1 || !rawQuery.endsWith(primeraLetra))) {
            return (html) => html;
        }

        const esExacta = empiezaConComilla && rawQuery.length >= 2 && rawQuery.endsWith(primeraLetra);
        const termino = (esExacta ? rawQuery.slice(1, -1).trim() : rawQuery)
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        if (!termino) return (html) => html;

        const mapaTildes = {
            a: "[aáàäâ]",
            e: "[eéèëê]",
            i: "[iíìïî]",
            o: "[oóòöô]",
            u: "[uúùüû]",
            n: "[nñ]",
        };

        const patron = termino
            .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
            .split("")
            .map((c) => mapaTildes[c.toLowerCase()] || c)
            .join("");

        const regex = esExacta
            ? new RegExp(`(^|[^a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ])(${patron})(?=$|[^a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ])`, "gi")
            : new RegExp(`(${patron})`, "gi");

        return (htmlString) => {
            const contenedor = document.createElement("div");
            contenedor.innerHTML = htmlString;

            const walker = document.createTreeWalker(contenedor, NodeFilter.SHOW_TEXT, null, false);
            const nodosTexto = [];
            let nodo;
            while ((nodo = walker.nextNode())) {
                nodosTexto.push(nodo);
            }

            nodosTexto.forEach((textNode) => {
                const valor = textNode.nodeValue;
                if (!valor || !regex.test(valor)) return;

                regex.lastIndex = 0; // Reiniciar índice de la regex global
                const fragmento = document.createDocumentFragment();
                let ultimoIndice = 0;
                let match;

                while ((match = regex.exec(valor)) !== null) {
                    if (match[0].length === 0) {
                        regex.lastIndex++;
                        continue;
                    }

                    const prefijo = esExacta ? (match[1] || "") : "";
                    const coincidencia = esExacta ? match[2] : match[1];
                    if (!coincidencia) continue;

                    const inicio = match.index + prefijo.length;

                    if (inicio > ultimoIndice) {
                        fragmento.appendChild(document.createTextNode(valor.slice(ultimoIndice, inicio)));
                    }

                    const mark = document.createElement("mark");
                    mark.style.backgroundColor = "#fef08a";
                    mark.style.color = "inherit";
                    mark.style.padding = "0 2px";
                    mark.style.borderRadius = "2px";
                    mark.textContent = coincidencia;
                    fragmento.appendChild(mark);

                    ultimoIndice = inicio + coincidencia.length;
                }

                if (ultimoIndice < valor.length) {
                    fragmento.appendChild(document.createTextNode(valor.slice(ultimoIndice)));
                }

                textNode.parentNode.replaceChild(fragmento, textNode);
            });

            return contenedor.innerHTML;
        };
    }, [busqueda]);

    // Sanitizar el HTML original
    const cleanHtml = DOMPurify.sanitize(texto || "");

    // Crear elementos temporales para obtener texto plano sin etiquetas
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = cleanHtml;
    const textoPlano = tempDiv.textContent || "";

    // Lógica de truncado para HTML
    const truncarHTML = (html, palabras) => {
        const textoReducido = textoPlano.split(" ").slice(0, palabras).join(" ");
        const posicion = textoPlano.indexOf(textoReducido) + textoReducido.length;
        return html.slice(0, posicion) + (html.length > posicion ? "..." : "");
    };

    const textoReducido = truncarHTML(cleanHtml, cantidadPalabras);
    const necesitaTruncado = textoPlano.split(" ").length > cantidadPalabras;

    // Aplicamos el resaltado tanto a la versión reducida como a la ampliada (después de truncar para no cortar etiquetas <mark>)
    const htmlReducidoResaltado = DOMPurify.sanitize(resaltarEnHTML(textoReducido), { ADD_TAGS: ['mark'] });
    const htmlCompletoResaltado = DOMPurify.sanitize(resaltarEnHTML(cleanHtml), { ADD_TAGS: ['mark'] });

    return (
        <div className="contenido-html">
            {!ampliar ? (
                <>
                    <div className="printHide" dangerouslySetInnerHTML={{ __html: htmlReducidoResaltado }} />
                    {necesitaTruncado && (
                        <button className="printHide" onClick={() => setAmpliar(true)}>
                            <i className="fa-solid fa-circle-plus"></i>
                        </button>
                    )}
                </>
            ) : (
                <>
                    <div className="printHide" dangerouslySetInnerHTML={{ __html: htmlCompletoResaltado }} />
                    <button className="printHide" onClick={() => setAmpliar(false)}>
                        <i className="fa-solid fa-circle-minus"></i>
                    </button>
                </>
            )}

            {/* Versión para impresión (sin resaltado) */}
            <div className="printOnly" dangerouslySetInnerHTML={{ __html: cleanHtml }} />
        </div>
    );
}

export default LimitarPalabras;