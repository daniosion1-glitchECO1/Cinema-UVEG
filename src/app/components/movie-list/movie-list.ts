import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, map } from 'rxjs';
import { MovieService } from '../../services/movie';
import { Movie } from '../../models/movie.model';
import { MovieDetail } from '../movie-detail/movie-detail';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, MovieDetail],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList {
  peliculas$: Observable<Movie[]>;
  peliculaSeleccionadaId: number | null = null;

  constructor(private movieService: MovieService) {
    this.peliculas$ = this.movieService
      .obtenerPeliculasMejorValoradas()
      .pipe(map((respuesta) => respuesta.results));
  }

  seleccionarPelicula(id: number): void {
    this.peliculaSeleccionadaId = id;
  }
}