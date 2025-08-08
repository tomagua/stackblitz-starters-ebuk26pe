import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Propeno } from './app/propeno/propeno';

@Component({
  selector: 'app-root',
  imports: [Propeno],
  template: `
  
  {{mensaje}}
  <app-propeno>

  `,
})
export class App {
  mensaje = `hola mundo`;
}

bootstrapApplication(App);
