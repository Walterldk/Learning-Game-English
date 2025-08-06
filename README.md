# 🎓 English Learning Game

Un juego educativo interactivo para aprender inglés de manera divertida y efectiva.

## 🎮 Características del Juego

### ✨ Funcionalidades Principales
- **Aprendizaje Progresivo**: 3 niveles de dificultad (básico, intermedio, avanzado)
- **Sistema de Puntuación**: Gana puntos por respuestas correctas
- **Estadísticas Persistentes**: Guarda tu progreso automáticamente
- **Interfaz Atractiva**: Diseño moderno con gradientes y animaciones
- **Responsive Design**: Funciona perfectamente en móviles y tablets

### 🎯 Objetivo del Juego
Aprender vocabulario inglés traduciendo palabras del español al inglés. El juego presenta palabras en español y el jugador debe seleccionar la traducción correcta entre 4 opciones.

### 🏆 Sistema de Puntuación
- **Respuesta correcta**: +10 puntos
- **Respuesta incorrecta**: +0 puntos
- **Subida de nivel**: Cada 30 puntos subes un nivel

### 📚 Vocabulario Incluido
- **Nivel 1**: Palabras básicas (casa, perro, gato, agua, etc.)
- **Nivel 2**: Palabras intermedias (computadora, teléfono, restaurante, etc.)
- **Nivel 3**: Palabras avanzadas (tecnología, medicina, arquitectura, etc.)

## 🚀 Cómo Jugar

### 1. Inicio
1. Abre el archivo `index.html` en tu navegador
2. Haz clic en "🚀 Comenzar Juego"
3. Lee las instrucciones si es tu primera vez

### 2. Durante el Juego
1. Lee la palabra en español que aparece
2. Selecciona la traducción correcta en inglés
3. Recibe feedback inmediato sobre tu respuesta
4. Continúa hasta completar las 10 preguntas

### 3. Resultados
- Revisa tu puntuación final
- Ve cuántas respuestas correctas obtuviste
- Descubre tu nivel alcanzado
- Recibe un mensaje de motivación según tu rendimiento

## 📊 Estadísticas

El juego guarda automáticamente:
- **Mejor puntuación**: Tu puntuación más alta
- **Partidas jugadas**: Total de veces que has jugado
- **Palabras aprendidas**: Total de respuestas correctas
- **Nivel máximo**: El nivel más alto que has alcanzado

## 🎨 Características Técnicas

### Tecnologías Utilizadas
- **HTML5**: Estructura semántica y accesible
- **CSS3**: Gradientes, animaciones y diseño responsive
- **JavaScript ES6+**: Lógica del juego y manejo de estado

### Características de Diseño
- **Gradientes modernos**: Fondos atractivos con CSS gradients
- **Animaciones suaves**: Transiciones y efectos visuales
- **Colores vibrantes**: Paleta de colores atractiva y moderna
- **Tipografía clara**: Fuentes legibles y profesionales

### Funcionalidades Avanzadas
- **LocalStorage**: Guardado automático de estadísticas
- **Generación aleatoria**: Preguntas y opciones mezcladas
- **Sistema de pausa**: Pausa y reanuda el juego
- **Feedback visual**: Indicadores de respuestas correctas/incorrectas

## 📁 Estructura del Proyecto

```
proyecto-juego-ingles/
├── index.html          # Archivo principal HTML
├── styles.css          # Estilos CSS
├── script.js           # Lógica del juego JavaScript
└── README.md          # Documentación del proyecto
```

## 🛠️ Instalación y Uso

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- No requiere instalación de software adicional

### Pasos para ejecutar
1. Descarga todos los archivos del proyecto
2. Abre `index.html` en tu navegador
3. ¡Comienza a jugar y aprender inglés!

## 🎯 Beneficios Educativos

### Para Estudiantes
- **Aprendizaje divertido**: Gamificación del aprendizaje
- **Progreso visible**: Estadísticas que muestran el avance
- **Vocabulario práctico**: Palabras de uso común
- **Retroalimentación inmediata**: Aprende de tus errores

### Para Profesores
- **Herramienta de enseñanza**: Complemento para clases de inglés
- **Seguimiento de progreso**: Estadísticas detalladas
- **Contenido educativo**: Vocabulario organizado por niveles
- **Fácil implementación**: No requiere configuración compleja

## 🔧 Personalización

### Agregar Nuevas Palabras
Para agregar más vocabulario, edita el array `vocabularyData` en `script.js`:

```javascript
{ spanish: "Nueva Palabra", english: "New Word", options: ["New Word", "Option1", "Option2", "Option3"], level: 1 }
```

### Modificar Estilos
Edita `styles.css` para cambiar colores, fuentes o animaciones.

### Ajustar Dificultad
Modifica la función `generateQuestions()` en `script.js` para cambiar la distribución de niveles.

## 🚀 Mejoras Futuras

### Funcionalidades Planificadas
- [ ] Efectos de sonido
- [ ] Más categorías de vocabulario
- [ ] Modo multijugador
- [ ] Sistema de logros
- [ ] Exportar estadísticas
- [ ] Modo offline

### Características Técnicas
- [ ] PWA (Progressive Web App)
- [ ] Base de datos local
- [ ] API para más vocabulario
- [ ] Modo oscuro
- [ ] Accesibilidad mejorada

## 📝 Licencia

Este proyecto es de código abierto y está disponible para uso educativo y personal.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si tienes ideas para mejorar el juego:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📞 Contacto

Si tienes preguntas o sugerencias sobre el juego, no dudes en contactar.

---

**¡Disfruta aprendiendo inglés de manera divertida! 🎓✨** 