import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../services/seo.service';

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  categoria: string;
}

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.scss']
})
export class ProductosComponent implements OnInit {

  productos: Producto[] = [
    {
      id: 1,
      nombre: 'Pastel de Chocolate',
      descripcion: 'Delicioso pastel de chocolate con cobertura cremosa y detalles artesanales.',
      precio: 35.99,
      imagen: '🍫',
      categoria: 'Pasteles'
    },
    {
      id: 2,
      nombre: 'Tarta de Frutas',
      descripcion: 'Fresca y colorida, con frutas naturales y masa crocante.',
      precio: 29.99,
      imagen: '🍓',
      categoria: 'Pasteles'
    },
    {
      id: 3,
      nombre: 'Cupcakes Variados',
      descripcion: 'Pack de 6 cupcakes con diferentes sabores y decoraciones creativas.',
      precio: 19.99,
      imagen: '🧁',
      categoria: 'Dulces'
    },
    {
      id: 4,
      nombre: 'Galletas Decoradas',
      descripcion: 'Galletas artesanales con diseños personalizados para cualquier ocasión.',
      precio: 12.99,
      imagen: '🍪',
      categoria: 'Dulces'
    },
    {
      id: 5,
      nombre: 'Brownie Especial',
      descripcion: 'Brownie húmedo y chocolatoso con nueces y chocolate derretido.',
      precio: 9.99,
      imagen: '🍫',
      categoria: 'Postres'
    },
    {
      id: 6,
      nombre: 'Cheesecake Clásico',
      descripcion: 'Cheesecake cremoso con base de galleta y topping de frutos rojos.',
      precio: 39.99,
      imagen: '🍰',
      categoria: 'Postres'
    }
  ];

  categorias = ['Todos', 'Pasteles', 'Dulces', 'Postres'];
  categoriaSeleccionada = 'Todos';

  constructor(private seoService: SeoService) { }

  ngOnInit(): void {
    this.seoService.updateTitle('Productos - Dulces Delicias | Catálogo de pasteles y dulces');
    this.seoService.updateMetaTags(
      'Explora nuestro catálogo de pasteles, postres y dulces artesanales. Encuentra el postre perfecto para cualquier ocasión.',
      'pastelería, productos, dulces, pasteles, postres, cupcakes, galletas, brownies',
      'https://dulcesdelicias.com/assets/og-productos.jpg'
    );
    this.seoService.updateCanonicalUrl('https://dulcesdelicias.com/productos');
  }

  filtrarProductos(): Producto[] {
    if (this.categoriaSeleccionada === 'Todos') {
      return this.productos;
    }
    return this.productos.filter(producto => producto.categoria === this.categoriaSeleccionada);
  }

  seleccionarCategoria(categoria: string): void {
    this.categoriaSeleccionada = categoria;
  }
}
