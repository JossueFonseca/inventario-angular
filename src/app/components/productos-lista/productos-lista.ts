import { Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { NgFor } from '@angular/common';

interface Producto {
  nombre: string;
  descripcion: string;
}

@Component({
  selector: 'app-productos-lista',
  standalone: true,
  imports: [NgFor],
  templateUrl: './productos-lista.html',
  styleUrls: ['./productos-lista.css']
})
export class ProductosListaComponent {

  @Input() productos: Producto[] = [];
  @Output() productoCreado = new EventEmitter<Producto>();

  // HostBinding: clase Bootstrap en el host del componente
  @HostBinding('class.container') hostClass = true;

  onSubmit(event: Event, nombreInput: HTMLInputElement, descripcionInput: HTMLInputElement) {
    // Evita que el formulario recargue la página
    event.preventDefault();

    const nombre = nombreInput.value.trim();
    const descripcion = descripcionInput.value.trim();

    if (!nombre) {
      return;
    }

    this.productoCreado.emit({
      nombre: nombre,
      descripcion: descripcion || 'Sin descripción'
    });

    // Limpiar inputs
    nombreInput.value = '';
    descripcionInput.value = '';
  }

}
