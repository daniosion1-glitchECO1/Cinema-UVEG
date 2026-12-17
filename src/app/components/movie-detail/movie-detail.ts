import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { MovieService } from '../../services/movie';
import { MovieDetail as MovieDetailModel } from '../../models/movie.model';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css',
})
export class MovieDetail implements OnChanges {
  @Input() movieId: number | null = null;
  pelicula$: Observable<MovieDetailModel> | null = null;

  constructor(private movieService: MovieService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['movieId'] && this.movieId) {
      this.pelicula$ = this.movieService.obtenerDetallePelicula(this.movieId);
    }
  }
}