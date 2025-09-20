import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './nosotros.component.html',
  styleUrls: ['./nosotros.component.scss']
})
export class NosotrosComponent implements OnInit {

  constructor(private seoService: SeoService) { }

  ngOnInit(): void {
    this.seoService.updateTitle('Sobre Nosotros - Dulces Delicias | Historia y valores');
    this.seoService.updateMetaTags(
      'Conoce la historia de Dulces Delicias, nuestros valores y el equipo que hace posible la creación de deliciosos pasteles y postres artesanales.',
      'pastelería, repostería, dulces, pasteles, equipo, historia, valores, misión, visión',
      'https://dulcesdelicias.com/assets/og-nosotros.jpg'
    );
    this.seoService.updateCanonicalUrl('https://dulcesdelicias.com/nosotros');
  }

}
