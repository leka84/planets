import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { Planet, PlanetFilters } from '../../../../core/models/planet.model';
import { PlanetCardComponent } from '../../components/planet-card.component';
import { PlanetTableComponent } from '../../components/planet-table.component';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-planet-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatSortModule,
    MatPaginatorModule,
    MatDividerModule,
    PlanetCardComponent,
    PlanetTableComponent
  ],
  template: `
    <div class="planets-list-container">
      <!-- Header Section -->
      <div class="header-section">
        <h1>Planets</h1>

        <div class="actions-section">
          <!-- View Toggle Buttons -->
          <div class="view-toggle-group">
            <button mat-icon-button
                [class.active]="filters.viewMode === 'grid'"
                (click)="onViewModeChange('grid')"
                class="view-toggle-btn"
                matTooltip="Grid View"
                disableRipple="true">
              <mat-icon>grid_view</mat-icon>
            </button>
            <mat-divider [vertical]="true"></mat-divider>
            <button mat-icon-button
                [class.active]="filters.viewMode === 'table'"
                (click)="onViewModeChange('table')"
                class="view-toggle-btn"
                matTooltip="Table View"
                disableRipple="true">
              <mat-icon>view_list</mat-icon>
            </button>
          </div>

          <!-- Search Field -->
          <div class="search-field">
            <mat-icon class="search-icon">search</mat-icon>
            <input
              type="text"
              [formControl]="searchControl"
              placeholder="Search planets"
              class="search-input">
          </div>

          <!-- Create Button -->
          <button mat-raised-button color="primary" (click)="onCreatePlanet()" class="create-btn">
            <mat-icon>add</mat-icon>
            New planet
          </button>
        </div>
      </div>

      <!-- Loading State -->
      @if (loading) {
        <div class="loading-container">
          <mat-progress-spinner mode="indeterminate" diameter="50"></mat-progress-spinner>
          <p>Loading planets...</p>
        </div>
      }

      <!-- Content Section -->
      @if (!loading) {
        <div class="content-section">
          <!-- Table View -->
          @if (filters.viewMode === 'table') {
            <app-planet-table
              [planets]="planets"
              [totalItems]="totalItems"
              [pagination]="pagination"
              (sortChange)="onSortChange($event)"
              (paginationChange)="onPaginationChange($event)"
              (editPlanet)="onEditPlanet($event)"
              (deletePlanet)="onDeletePlanet($event)"
              (viewPlanet)="onViewPlanet($event)">
            </app-planet-table>
          }

          <!-- Grid View -->
          @if (filters.viewMode === 'grid') {
            <app-planet-card
              [planets]="planets"
              [totalItems]="totalItems"
              [pagination]="pagination"
              (editPlanet)="onEditPlanet($event)"
              (deletePlanet)="onDeletePlanet($event)"
              (viewPlanet)="onViewPlanet($event)"
              (pageChange)="onPaginationChange($event)">
            </app-planet-card>
          }

          <!-- No Results Message -->
          @if (planets.length === 0 && !loading) {
            <div class="no-results">
              <mat-icon>search_off</mat-icon>
              <p>No planets found matching your search criteria.</p>
            </div>
          }
        </div>
      }

      <!-- Error State -->
      @if (error) {
        <div class="error-container">
          <mat-icon>error</mat-icon>
          <p>{{ error }}</p>
        </div>
      }
    </div>
  `,
  styleUrls: ['./planet-list.component.scss']
})
export class PlanetListComponent {
  @Input() planets: Planet[] = [];
  @Input() loading = false;
  @Input() error: string | null = null;
  @Input() filters!: PlanetFilters;
  @Input() pagination!: any;
  @Input() totalItems = 0;
  @Input() searchControl!: FormControl;


  @Output() sortChange = new EventEmitter<{ field: string; direction: 'asc' | 'desc' }>();
  @Output() viewModeChange = new EventEmitter<'grid' | 'table'>();
  @Output() paginationChange = new EventEmitter<{ pageIndex: number; pageSize?: number }>();
  @Output() createPlanet = new EventEmitter<void>();
  @Output() editPlanet = new EventEmitter<Planet>();
  @Output() deletePlanet = new EventEmitter<Planet>();
  @Output() viewPlanet = new EventEmitter<Planet>();



  onSortChange(sort: Sort): void {
    this.sortChange.emit({ field: sort.active, direction: sort.direction as 'asc' | 'desc' });
  }

  onViewModeChange(viewMode: 'grid' | 'table'): void {
    this.viewModeChange.emit(viewMode);
  }

  onPaginationChange(event: PageEvent): void {
    this.paginationChange.emit({ pageIndex: event.pageIndex, pageSize: event.pageSize });
  }

  onCreatePlanet(): void {
    this.createPlanet.emit();
  }

  onEditPlanet(planet: Planet): void {
    this.editPlanet.emit(planet);
  }

  onDeletePlanet(planet: Planet): void {
    this.deletePlanet.emit(planet);
  }

  onViewPlanet(planet: Planet): void {
    this.viewPlanet.emit(planet);
  }
}
