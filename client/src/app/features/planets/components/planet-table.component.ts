import { Component, Input, Output, EventEmitter, ViewChild, AfterViewInit, OnInit, OnChanges, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSortModule, MatSort, Sort } from '@angular/material/sort';
import { MatPaginatorModule, MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Planet } from '../../../core/models/planet.model';

@Component({
  selector: 'app-planet-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatSortModule,
    MatPaginatorModule,
    MatTooltipModule
  ],
  template: `
    <div class="table-view">
      <table mat-table [dataSource]="dataSource" matSort class="planets-table">
        <ng-container matColumnDef="planetName">
          <th mat-header-cell *matHeaderCellDef mat-sort-header> Name </th>
          <td mat-cell *matCellDef="let planet">
            <div class="planet-name-cell">
              <div class="planet-image-small">
                <img [src]="planet.imageUrl" [alt]="planet.planetName">
              </div>
              <div class="planet-info">
                <div class="planet-name">{{ planet.planetName }}</div>
                <div class="planet-description">{{ planet.description | slice:0:80 }}{{ planet.description.length > 80 ? '...' : '' }}</div>
              </div>
            </div>
          </td>
        </ng-container>

        <ng-container matColumnDef="planetColor">
          <th mat-header-cell *matHeaderCellDef mat-sort-header> Color </th>
          <td mat-cell *matCellDef="let planet">
            <span class="color-value" [ngClass]="'color-' + planet.planetColor.toLowerCase()">
              {{ planet.planetColor }}
            </span>
          </td>
        </ng-container>

        <ng-container matColumnDef="planetRadiusKM">
          <th mat-header-cell *matHeaderCellDef mat-sort-header> Radius (km) </th>
          <td mat-cell *matCellDef="let planet">{{ planet.planetRadiusKM | number }}</td>
        </ng-container>

        <ng-container matColumnDef="distFromSun">
          <th mat-header-cell *matHeaderCellDef> Dist. from Sun </th>
          <td mat-cell *matCellDef="let planet">{{ planet.distInMillionsKM.fromSun | number:'1.2-2' }} M km</td>
        </ng-container>

        <ng-container matColumnDef="distFromEarth">
          <th mat-header-cell *matHeaderCellDef> Dist. from Earth </th>
          <td mat-cell *matCellDef="let planet">{{ planet.distInMillionsKM.fromEarth | number:'1.2-2' }} M km</td>
        </ng-container>

        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef> Actions </th>
          <td mat-cell *matCellDef="let planet">
            <div class="action-buttons">
              <button mat-icon-button color="primary" (click)="viewPlanet.emit(planet)" matTooltip="View">
                <mat-icon>visibility</mat-icon>
              </button>
              <button mat-icon-button color="accent" (click)="editPlanet.emit(planet)" matTooltip="Edit">
                <mat-icon>edit</mat-icon>
              </button>
              <button mat-icon-button color="warn" (click)="deletePlanet.emit(planet)" matTooltip="Delete">
                <mat-icon>delete</mat-icon>
              </button>
            </div>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="planet-row"></tr>
      </table>

      <mat-paginator
        [length]="totalItems"
        [pageSize]="pagination.pageSize"
        [pageIndex]="pagination.currentPage"
        [pageSizeOptions]="[5, 10, 25, 50]"
        (page)="paginationChange.emit($event)"
        showFirstLastButtons>
      </mat-paginator>
    </div>
  `,
  styles: [`
    .table-view {
      border-radius: 4px;
      overflow: hidden;
      max-width: 1440px;
      margin: 0 auto;
      width: 100%;
      padding: 0 20px 0 20px;
    }

    .planets-table {
      width: 100%;
    }

    th {
      font-weight: 600;
      font-size: 0.9rem;
      background-color: #f5f5f5;
    }

    td {
      padding: 16px;
    }

    .planet-row:hover {
      background-color: #f5f5f5;
    }

    .planet-name-cell {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .planet-image-small {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      overflow: hidden;
      flex-shrink: 0;
      border: 2px solid #e0e0e0;
    }

    .planet-image-small img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .planet-info {
      flex: 1;
    }

    .planet-name {
      font-weight: 500;
      font-size: 1rem;
      margin-bottom: 2px;
    }

    .planet-description {
      font-size: 0.85rem;
      color: #666;
      line-height: 1.3;
    }

    .color-value {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 16px;
      font-size: 0.85rem;
      font-weight: 500;
    }

    .action-buttons {
      display: flex;
      gap: 4px;
    }

    /* Color classes */
    .color-red { background-color: red; color: white; }
    .color-blue { background-color: blue; color: white; }
    .color-green { background-color: green; color: white; }
    .color-yellow { background-color: yellow; color: black; }
    .color-orange { background-color: orange; color: white; }
    .color-purple { background-color: purple; color: white; }
    .color-white { background-color: white; color: black; border: 1px solid #ddd; }
    .color-brown { background-color: brown; color: white; }
    .color-gray { background-color: gray; color: white; }
    .color-grey { background-color: grey; color: white; }

    mat-paginator {
      border-top: 1px solid #e0e0e0;
    }
  `]
})
export class PlanetTableComponent implements AfterViewInit, OnInit, OnChanges {
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  @Input() planets: Planet[] = [];
  @Input() totalItems = 0;
  @Input() pagination: any = {};

  @Output() sortChange = new EventEmitter<Sort>();
  @Output() paginationChange = new EventEmitter<PageEvent>();
  @Output() editPlanet = new EventEmitter<Planet>();
  @Output() deletePlanet = new EventEmitter<Planet>();
  @Output() viewPlanet = new EventEmitter<Planet>();

  dataSource = new MatTableDataSource<Planet>([]);
  displayedColumns: string[] = ['planetName', 'planetColor', 'planetRadiusKM', 'distFromSun', 'distFromEarth', 'actions'];

  ngOnInit() {
    this.dataSource.data = this.planets;
  }

  ngOnChanges() {
    this.dataSource.data = this.planets;
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.sort.sortChange.subscribe((sort: Sort) => {
      this.sortChange.emit(sort);
    });
  }
}
