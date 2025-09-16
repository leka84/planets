import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { catchError, of, tap } from 'rxjs';
import { Planet, CreatePlanetRequest, UpdatePlanetRequest, PlanetFilters } from '../models/planet.model';
import { PlanetService } from '../services/planet.service';

@Injectable({
  providedIn: 'root'
})
export class PlanetFacade {
  private readonly planetService = inject(PlanetService);

  private readonly _planets = signal<Planet[]>([]);
  private readonly _loading = signal<boolean>(false);
  private readonly _error = signal<string | null>(null);
  private readonly _filters = signal<PlanetFilters>({
    searchTerm: '',
    sortField: 'planetName',
    sortDirection: 'asc',
    viewMode: 'grid'
  });
  private readonly _pagination = signal({
    currentPage: 0,
    pageSize: 8,
    totalItems: 0
  });

  readonly planets = this._planets.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly filters = this._filters.asReadonly();
  readonly pagination = this._pagination.asReadonly();

  readonly filteredPlanets = computed(() => {
    const planets = this._planets();
    const filters = this._filters();

    let filtered = planets;

    if (filters.searchTerm.trim()) {
      const term = filters.searchTerm.toLowerCase();
      filtered = planets.filter(planet =>
        planet.planetName.toLowerCase().includes(term) ||
        planet.planetColor.toLowerCase().includes(term) ||
        planet.description.toLowerCase().includes(term)
      );
    }

    filtered = this.sortPlanets(filtered, filters.sortField, filters.sortDirection);

    return filtered;
  });

  readonly displayedPlanets = computed(() => {
    const filtered = this.filteredPlanets();
    const pagination = this._pagination();
    const filters = this._filters();

    // Apply pagination for both grid and table views
    const startIndex = pagination.currentPage * pagination.pageSize;
    return filtered.slice(startIndex, startIndex + pagination.pageSize);
  });

  readonly totalItems = computed(() => this.filteredPlanets().length);

  constructor() {
    effect(() => {
      const total = this.totalItems();
      this._pagination.update(p => ({ ...p, totalItems: total }));
    }, { allowSignalWrites: true });
  }

  loadPlanets(): void {
    this._loading.set(true);
    this._error.set(null);

    this.planetService.getPlanets().pipe(
      tap(planets => {
        this._planets.set(planets);
        this._loading.set(false);
      }),
      catchError(error => {
        this._error.set('Failed to load planets');
        this._loading.set(false);
        return of([]);
      })
    ).subscribe();
  }

  createPlanet(planetData: CreatePlanetRequest): void {
    this._loading.set(true);
    this._error.set(null);

    this.planetService.createPlanet(planetData).pipe(
      tap(newPlanet => {
        this._planets.update(planets => [...planets, newPlanet]);
        this._loading.set(false);
      }),
      catchError(error => {
        this._error.set('Failed to create planet');
        this._loading.set(false);
        return of(null);
      })
    ).subscribe();
  }

  updatePlanet(id: number, planetData: UpdatePlanetRequest): void {
    this._loading.set(true);
    this._error.set(null);

    this.planetService.updatePlanet(id, planetData).pipe(
      tap(updatedPlanet => {
        this._planets.update(planets =>
          planets.map(p => p.id === id ? updatedPlanet : p)
        );
        this._loading.set(false);
      }),
      catchError(error => {
        this._error.set('Failed to update planet');
        this._loading.set(false);
        return of(null);
      })
    ).subscribe();
  }

  deletePlanet(id: number): void {
    this._loading.set(true);
    this._error.set(null);

    this.planetService.deletePlanet(id).pipe(
      tap(() => {
        this._planets.update(planets => planets.filter(p => p.id !== id));
        this._loading.set(false);
      }),
      catchError(error => {
        this._error.set('Failed to delete planet');
        this._loading.set(false);
        return of(null);
      })
    ).subscribe();
  }

  updateSearchTerm(searchTerm: string): void {
    this._filters.update(f => ({ ...f, searchTerm }));
    this._pagination.update(p => ({ ...p, currentPage: 0 }));
  }

  updateSorting(sortField: PlanetFilters['sortField'], sortDirection: 'asc' | 'desc'): void {
    this._filters.update(f => ({ ...f, sortField, sortDirection }));
  }

  updateViewMode(viewMode: 'grid' | 'table'): void {
    this._filters.update(f => ({ ...f, viewMode }));
    this._pagination.update(p => ({ ...p, currentPage: 0 }));
  }

  updatePagination(currentPage: number, pageSize?: number): void {
    this._pagination.update(p => ({
      ...p,
      currentPage,
      pageSize: pageSize ?? p.pageSize
    }));
  }

  private sortPlanets(
    planets: Planet[],
    sortField: PlanetFilters['sortField'],
    sortDirection: 'asc' | 'desc'
  ): Planet[] {
    const collator = new Intl.Collator(undefined, { sensitivity: 'base' });
    const direction = sortDirection === 'asc' ? 1 : -1;

    const getValue = (planet: Planet) => {
      if (sortField === 'distInMillionsKM') {
        return planet.distInMillionsKM?.fromSun ?? 0;
      }
      return planet[sortField as keyof Planet] ?? '';
    };

    return [...planets].sort((a, b) => {
      let aValue = getValue(a);
      let bValue = getValue(b);

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return collator.compare(aValue, bValue) * direction;
      }

      return (aValue < bValue ? -1 : aValue > bValue ? 1 : 0) * direction;
    });
  }

  clearError(): void {
    this._error.set(null);
  }
}
