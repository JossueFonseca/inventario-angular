import { Component } from '@angular/core';
import { ProductosListaComponent } from '../productos-lista/productos-lista';

interface Producto {
  nombre: string;
  descripcion: string;
}

@Component({
  selector: 'app-productos-container',
  standalone: true,
  imports: [ProductosListaComponent],
  templateUrl: './productos-container.html',
  styleUrls: ['./productos-container.css']
})
export class ProductosContainerComponent {

  productos: Producto[] = [
    { nombre: 'Laptop', descripcion: 'Equipo de trabajo principal.' },
    { nombre: 'Mouse', descripcion: 'Mouse inalámbrico.' }
  ];

  agregarProducto(nuevo: Producto) {
    this.productos.push(nuevo);
  }
}
