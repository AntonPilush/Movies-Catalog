import { ChangeDetectorRef, Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie';
import { MovieService } from '../../movie.service';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MovieComponent } from './movie-component/movie-component';
import { MatIconModule, MatIconRegistry } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { DomSanitizer } from '@angular/platform-browser';
import { iconClose } from '../../const/const';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
  ],
  templateUrl: './movies.html',
  styleUrls: ['./movies.scss'],
})
export class MoviesComponent implements OnInit {
  // @ts-ignore
  movies: Movie[] = [];
  filteredMovies: Movie[] = [];
  selectedMovie = signal<Movie | null>(null);

  searchValue: string = '';

  constructor(
    private movieService: MovieService,
    public dialog: MatDialog,
    private cdr: ChangeDetectorRef,

    private iconRegistry: MatIconRegistry,
    private sanitizer: DomSanitizer
  ) {
    iconRegistry.addSvgIconLiteral('iconClose', sanitizer.bypassSecurityTrustHtml(iconClose));
  }

  ngOnInit() {
    this.movieService.getMovies().subscribe((movies) => {
      this.movies = movies;
      this.filteredMovies = this.movies;
      this.cdr.detectChanges();
    });
  }

  search(value: string | undefined) {
    if (value) {
      this.filteredMovies = this.movies.filter((m) =>
        m.title.toLowerCase().includes(value.toLowerCase())
      );
    } else {
      this.filteredMovies = this.movies;
    }
  }

  open(movie: Movie) {
    const options = {
      disableClose: false,
      autoFocus: true,
      // minWidth: 600,
      height: 'fit-content',
      data: movie,
    };
    this.dialog.open(MovieComponent, options);
  }
}
