import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-routes-section',
  imports: [CommonModule],
  templateUrl: './routes-section.html',
  styleUrl: './routes-section.scss',
})
export class RoutesSection {
  @ViewChild('grid') gridRef!: ElementRef<HTMLElement>;

  routes = [
    {
      cat: 'Aprende',
      title: '¿Por qué es importante ahorrar para pensión?',
      desc: 'Entiende cómo funciona el sistema y por qué empezar hoy hace la diferencia.',
      cta: 'Ver ruta →',
      color: 'green',
    },
    {
      cat: 'Planifica',
      title: 'Crea tu plan financiero personal',
      desc: 'Responde 5 preguntas y obtén tu plan personalizado con metas y recomendaciones.',
      cta: 'Comenzar →',
      color: 'violet',
    },
    {
      cat: 'Simula',
      title: 'Simula tu pensión y mejora tu futuro',
      desc: 'Calcula cuánto podrías recibir y descubre cómo aumentarlo.',
      cta: 'Simular ahora →',
      color: 'green',
    },
    {
      cat: 'Invierte',
      title: 'Conoce nuestras opciones de inversión',
      desc: 'Encuentra la alternativa que se adapta a tu perfil y objetivos.',
      cta: 'Explorar →',
      color: 'violet',
    },
  ];

  scrollGrid(dir: number) {
    this.gridRef?.nativeElement.scrollBy({ left: dir * 280, behavior: 'smooth' });
  }
}
