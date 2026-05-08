import { Component } from '@angular/core';
import { Nav } from './nav/nav';
import { Hero } from './hero/hero';
import { Companion } from './companion/companion';
import { RoutesSection } from './routes-section/routes-section';
import { Trust } from './trust/trust';

@Component({
  selector: 'app-root',
  imports: [Nav, Hero, Companion, RoutesSection, Trust],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
