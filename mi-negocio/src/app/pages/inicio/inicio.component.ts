import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.scss']
})
export class InicioComponent implements OnInit {

  constructor(private seoService: SeoService) { }

  ngOnInit(): void {
    this.seoService.updateTitle('Dulces Delicias - Inicio | Pasteles y Postres');
    this.seoService.updateMetaTags(
      'Descubre los mejores pasteles y postres en Dulces Delicias. Calidad, variedad y amor en cada creación.',
      'pastelería, pasteles, postres, cupcakes, calidad, dulces, repostería',
      'https://dulcesdelicias.com/assets/og-image.jpg'
    );
    this.seoService.updateCanonicalUrl('https://dulcesdelicias.com/');
  }

}
