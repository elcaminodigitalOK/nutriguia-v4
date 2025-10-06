# Plan de Desarrollo - Nutriguia App

Este documento describe el plan de desarrollo para las nuevas funcionalidades de la aplicación Nutriguia, incluyendo el rediseño del flujo de bienvenida y la implementación de planes de usuario.

---

### Fase 1: Pantalla de Carga (Splash Screen) y Reestructuración

*   **Objetivo:** Crear una pantalla de carga profesional y preparar la arquitectura de la aplicación para las nuevas pantallas.
*   **Tareas:**
    *   Crear una nueva pantalla de carga inicial que se muestre al abrir la app.
    *   **Diseño de la pantalla de carga:**
        *   Fondo verde abstracto.
        *   Logo de Nutriguia centrado (tamaño mediano-grande).
        *   Texto "NutriGuia" debajo del logo con la fuente `Alkatra`.
        *   Barra de progreso personalizada: contorno amarillo, relleno verde que avanza.
    *   Implementar un efecto de `fadeout` para una transición suave a la siguiente pantalla.
    *   Reestructurar la navegación de la app para acomodar el nuevo flujo (Splash -> Selección -> Principal).

---

### Fase 2: Pantalla de Bienvenida y Selección de Guías

*   **Objetivo:** Construir la interfaz visual para la pantalla de selección de guías, basada en el boceto proporcionado.
*   **Tareas:**
    *   Desarrollar la pantalla de bienvenida con el fondo verde abstracto.
    *   Colocar un marcador de posición (rectángulo verde oscuro) donde irá la mascota dinosaurio.
    *   Añadir el bocadillo de texto con el mensaje de bienvenida.
    *   Diseñar la cuadrícula de guías para permitir la selección visual (por ejemplo, cambiando el borde o mostrando un check).

---

### Fase 3: Lógica de Selección y Planes de Usuario

*   **Objetivo:** Implementar la lógica de negocio para la selección de guías y la gestión de los planes de usuario (Free vs. Premium).
*   **Tareas:**
    *   **Lógica de Selección:**
        *   Permitir la selección de un máximo de 3 guías en la versión gratuita.
    *   **Planes de Usuario y Trial:**
        *   Al intentar seleccionar más de 3 guías, mostrar un pop-up ofreciendo un **plan de prueba (trial) de 7 días**.
        *   Después del trial, el usuario deberá seleccionar un **plan mensual o anual** para continuar con los beneficios premium.
        *   Si no se elige un plan, la cuenta volverá a la **versión gratuita**, limitando el acceso a 3 guías y mostrando anuncios.
        *   La **versión Premium** (de pago o en trial) no tendrá anuncios.
    *   **Funcionalidad de Botones:**
        *   Implementar la lógica del botón "ok" para confirmar la selección y navegar a la pantalla principal.
        *   Implementar la lógica del botón "borrar selección" para limpiar las guías seleccionadas.
    *   **Gestión de Estado:** Pasar la información de las guías seleccionadas a la pantalla principal.

---

### Fase 4: Adaptación de la Pantalla Principal

*   **Objetivo:** Modificar la pantalla principal existente para que refleje la selección del usuario y el nuevo diseño.
*   **Tareas:**
    *   Ajustar la pantalla para que reciba y muestre únicamente las guías seleccionadas por el usuario.
    *   Añadir el texto "seleccione con cual quiere empezar".
    *   Añadir un marcador de posición para una versión pequeña del dinosaurio en una esquina.
    *   Añadir el botón "empezar".
    *   **A futuro:** Definir los espacios donde se mostrarán los anuncios para los usuarios de la versión gratuita.