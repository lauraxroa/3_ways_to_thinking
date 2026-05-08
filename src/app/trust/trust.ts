import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-trust',
  imports: [CommonModule],
  templateUrl: './trust.html',
  styleUrl: './trust.scss',
})
export class Trust {
  items = [
    {
      strong: 'Más de 30 años',
      label: 'de experiencia',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    },
    {
      strong: 'empresarial Sura',
      label: 'Parte del grupo',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21V7l9-4 9 4v14"/><path d="M9 21V11h6v10"/></svg>`,
    },
    {
      strong: 'Solidez y respaldo',
      label: 'Calificación AAA',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2 4 5v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V5z"/></svg>`,
    },
    {
      strong: 'confían en nosotros',
      label: 'Millones de personas',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="3 17 9 11 13 15 21 7"/><polyline points="14 7 21 7 21 14"/></svg>`,
    },
  ];
}
