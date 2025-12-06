import { Component } from '@angular/core';
import { ProductosContainerComponent } from './components/productos-container/productos-container';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductosContainerComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  titulo = 'Inventario básico con Angular y Bootstrap';
  descripcion = 'Proyecto simple para practicar componentes, binding y formularios.';
}