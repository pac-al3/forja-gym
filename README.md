# Forja · Tu entrenador personal

Web de entrenador personal. Te pregunta tus datos (edad, peso, altura, experiencia, objetivo, días, material y lesiones), calcula tu nivel de gym y te monta una rutina semanal a medida.

## Qué hace

- Calcula tu nivel (principiante, intermedio o avanzado), tu IMC, y las calorías y proteína aproximadas al día.
- Genera la rutina según los días que entrenas: cuerpo completo, torso/pierna, empuje/tirón/pierna…
- Adapta los ejercicios a tu material (gimnasio, mancuernas o peso corporal) y quita los que suelen molestar si tienes lesiones.
- Botón **Cambiar** en cada ejercicio para cambiarlo por otro similar.
- Marca las sesiones hechas de la semana.
- Volumen semanal por músculo comparado con el rango recomendado.
- Registro de pesos por ejercicio con tu mejor marca y 1RM estimado.
- Imprimir la rutina.

Todo se guarda en el navegador (localStorage). No necesita servidor ni base de datos.

## Archivos

- `index.html`: estructura de la página
- `styles.css`: estilos (modo claro y oscuro)
- `app.js`: lógica del cuestionario, la rutina y el registro

## Probarla en tu ordenador

Abre `index.html` con doble clic en el navegador.

## Publicarla con GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `forja-gym`), **público**. GitHub Pages es gratis en repos públicos.
2. Sube los archivos: en el repo, pulsa **Add file → Upload files**, arrastra `index.html`, `styles.css`, `app.js` y `README.md`, y pulsa **Commit changes**.
   O por terminal:
   ```bash
   git init
   git add .
   git commit -m "Primera versión"
   git branch -M main
   git remote add origin https://github.com/pac-al3/forja-gym.git
   git push -u origin main
   ```
3. En el repo ve a **Settings → Pages**. En *Source* elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
4. En uno o dos minutos la web estará en `https://pac-al3.github.io/forja-gym/`.

## Aviso

Orientativo. Si tienes una lesión o una condición médica, consulta con un profesional antes de empezar.
