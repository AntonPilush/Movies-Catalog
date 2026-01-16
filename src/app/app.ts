import { Component } from '@angular/core';
import {MoviesComponent} from './components/movies/movies';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MoviesComponent],
  template: `<app-movies />`
})
export class App {}
