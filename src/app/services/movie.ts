import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MovieDetail, MovieResponse } from '../models/movie.model';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private readonly baseUrl = 'https://api.themoviedb.org/3';
  private readonly apiKey = 'cd89b37532a6fbf4b......Para reemplazar';
  constructor(private http: HttpClient) {}

  // Método .01: el cual Ontiene las películas mejor valoradas
  obtenerPeliculasMejorValoradas(pagina: number = 1): Observable<MovieResponse> {
    return this.http.get<MovieResponse>(
      `${this.baseUrl}/movie/top_rated?api_key=${this.apiKey}&language=es-MX&page=${pagina}`
    );
  }

  // Método .02: Me permite obtener el detalle de una película específica por ID
  obtenerDetallePelicula(id: number): Observable<MovieDetail> {
    return this.http.get<MovieDetail>(
      `${this.baseUrl}/movie/${id}?api_key=${this.apiKey}&language=es-MX`
    );
  }
}