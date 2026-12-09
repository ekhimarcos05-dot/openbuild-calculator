# Guía de uso / User guide

## Español

Ejecuta `npm start` y abre http://127.0.0.1:4173. Para modificar el código, edita los archivos de `src/` y recarga el navegador. No hay compilación durante el desarrollo ni dependencias que instalar.

Cada partida combina material y trabajo. Por ejemplo, 24 m² de suelo a 28 €/m² con 10% de merma cuestan 739,20 € de material. Añadir 16 horas a 24 €/hora suma 384 € de mano de obra: la partida cuesta 1.123,20 €. Las horas representan el trabajo total de esa partida.

Los gastos adicionales se añaden al coste directo. Un margen del 20% significa que el beneficio representa el 20% de la base de venta. Para un coste de 400 €, la base es 500 €, el beneficio 100 € y el total con impuesto del 21% es 605 €. El porcentaje de impuesto debe adaptarse al caso real.

En superficie, introduce largo, ancho y huecos. Una habitación de 6 × 4 m con 2 m² descontados tiene 22 m² netos. El botón de añadir crea una partida con esa cantidad y coste inicial cero; complétala con precios y trabajo. Para materiales, introduce superficie, rendimiento por envase y merma. Para 24 m², envases de 2 m² y 10% de merma hacen falta 14 envases.

Duplica un proyecto para comparar variantes; selecciona A y B en el comparador. La diferencia es B menos A: un valor negativo indica que B tiene menor total.

El PDF es descargable sin impresora. JSON conserva los campos editables; importa el archivo para recuperar el presupuesto como un proyecto nuevo. No sobrescribe otros proyectos. Los datos no se sincronizan entre dispositivos. Eliminar un presupuesto pide confirmación y no tiene papelera; exporta antes si quieres conservarlo.

## English

Start the app with `npm start` and open http://127.0.0.1:4173. Choose English at the top. Edit files under `src/` and reload to develop.

Each work item combines quantity-based material costs and total labor hours. Waste applies only to materials. Additional expenses enter direct cost before profit margin. Profit margin is measured against net sales, not cost. Tax is a single configurable project-wide rate.

Calculate rectangular net area after openings, then add it as a new work item. Calculate required packages by entering area, coverage per package and waste. Package counts always round up.

Duplicate a project to compare alternatives. The comparison shows B minus A. Download PDF for sharing; export JSON for an editable backup. Import creates a new project. Data stays in the current browser and is not synchronized. Deletion asks for confirmation and is irreversible; export a backup first.
