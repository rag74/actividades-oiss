
import React, { useState, useEffect, useRef } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import './EditorQuill.css';
import { useUserAuth } from "../../context/UserAuthContext"


const EditorQuill = React.memo(() => {

    
    const quillRef = useRef(null);
    const [contenidoGuardado, setContenidoGuardado] = useState();
    const IMGUR_CLIENT_ID = '831366f37be0ecf';
    const placeholder = '- Breve contextualización de la actividad (qué ha motivado su realización) \n- Objetivos de la actividad  \n- Principales resultados de la actividad';
  

    const handleChange = (value) => {
      console.log('Contenido actual:', value);
    };


  function imageHandler() {
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    input.onchange = async () => {
      const file = input.files[0];

      if (file) {
        const range = quillRef.current.getEditorSelection();
        const formData = new FormData();
        formData.append('image', file);

        try {
          const response = await fetch('https://api.imgur.com/3/image', {
            method: 'POST',
            headers: {
              //Authorization: `Client-ID ${IMGUR_CLIENT_ID}`,
              Authorization: `Client-ID ${IMGUR_CLIENT_ID}`,
            },
            body: formData,
          });

          const jsonResponse = await response.json();

          if (jsonResponse.success) {
            const imageUrl = jsonResponse.data.link;
            quillRef.current.getEditor().insertEmbed(range.index, 'image', imageUrl, 'user');
          } else {
            console.error('Error al subir la imagen a Imgur:', jsonResponse.data.error);
          }
        } catch (error) {
          console.error('Error de red al subir la imagen:', error);
        }
      }
    };
  }

  const modules = {
    toolbar: {
      container: [
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'list': 'ordered'}, { 'list': 'bullet' }],
        [{ 'indent': '-1'}, { 'indent': '+1' }],
        [{ 'direction': 'rtl' }],
        [{ 'color': [] }, { 'background': [] }],
        [{ 'align': [] }],
        ['link'],
        ['clean']
      ],
      handlers: {
        image: imageHandler,
      },
    },
  };

  return (
    <div className='editorRTF'>
      <ReactQuill
        ref={quillRef}
        value={''}
        onChange={handleChange}
        modules={modules}
        placeholder= {placeholder}
        formats={[
          'bold', 'italic', 'underline', 'strike', 'blockquote', 'code-block',
          'header', 'list', 'bullet', 'script', 'indent', 'direction',
          'size', 'color', 'background', 'font', 'align', 'link', 'image',
          'video'
        ]}
      />
    </div>
  );
});

export default EditorQuill;