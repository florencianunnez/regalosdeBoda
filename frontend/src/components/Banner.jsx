import React from 'react';
import '../css/styles.css';

export default function Banner() {
  return (
    <div className="banner">
      <div className="banner-content">
        <h1>🎁 Regalos de Boda - D & L</h1>
        <div className="banner-instruction">
          <p>
            <strong>¿Cómo funciona?</strong>
          </p>
          <ol>
            <li>Ingresa el código de tu invitación (nombre de un animal + "DyL")</li>
            <li>Explorar la galería de regalos disponibles</li>
            <li>Elige un regalo que desees regalar</li>
            <li>¡El regalo se asignará a ti y desaparecerá de la lista para otros invitados!</li>
          </ol>
          <p className="banner-note">
            💝 Cada regalo solo puede ser elegido una vez. ¡Asegúrate de elegir el que más te guste!
          </p>
        </div>
      </div>
    </div>
  );
}
