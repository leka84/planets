import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Planet, CreatePlanetRequest, UpdatePlanetRequest } from '../models/planet.model';

@Injectable({
  providedIn: 'root'
})
export class PlanetService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3001/api/planets';

  getPlanets(): Observable<Planet[]> {
    return this.http.get<Planet[]>(this.apiUrl);
  }

  getPlanet(id: number): Observable<Planet> {
    return this.http.get<Planet>(`${this.apiUrl}/${id}`);
  }

  createPlanet(planetData: CreatePlanetRequest): Observable<Planet> {
    const formData = new FormData();
    formData.append('planetName', planetData.planetName);
    formData.append('planetColor', planetData.planetColor);
    formData.append('planetRadiusKM', planetData.planetRadiusKM.toString());
    formData.append('distInMillionsKM[fromSun]', planetData.distInMillionsKM.fromSun.toString());
    formData.append('distInMillionsKM[fromEarth]', planetData.distInMillionsKM.fromEarth.toString());
    formData.append('description', planetData.description);

    if (planetData.file) {
      formData.append('file', planetData.file);
    }

    return this.http.post<Planet>(this.apiUrl, formData);
  }

  updatePlanet(id: number, planetData: UpdatePlanetRequest): Observable<Planet> {
    const formData = new FormData();
    formData.append('planetName', planetData.planetName);
    formData.append('planetColor', planetData.planetColor);
    formData.append('planetRadiusKM', planetData.planetRadiusKM.toString());
    formData.append('distInMillionsKM[fromSun]', planetData.distInMillionsKM.fromSun.toString());
    formData.append('distInMillionsKM[fromEarth]', planetData.distInMillionsKM.fromEarth.toString());
    formData.append('description', planetData.description);

    if (planetData.file) {
      formData.append('file', planetData.file);
    }

    return this.http.put<Planet>(`${this.apiUrl}/${id}`, formData);
  }

  deletePlanet(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  reloadPlanets(): Observable<any> {
    return this.http.get(`${this.apiUrl}/reload`);
  }
}
