import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { Planet } from '../../../core/models/planet.model';

@Component({
  selector: 'app-planet-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatPaginatorModule
  ],
  template: `
    <div class="grid-view">
      <div class="planet-grid">
        @for (planet of planets; track planet.id) {
          <mat-card class="planet-card">
            <div class="planet-image-container">
              <img [src]="planet.imageUrl" [alt]="planet.planetName" class="planet-image">
              <!-- <div class="planet-color-indicator" [ngClass]="'color-' + planet.planetColor.toLowerCase()"></div> -->
            </div>

            <mat-card-content>
              <h3 class="planet-name">{{ planet.planetName }}</h3>
              <p class="planet-description">{{ planet.description | slice:0:250 }}{{ planet.description.length > 250 ? '...' : '' }}</p>

              <div class="planet-details">
                <div class="details-row">
                  <div class="detail-column">
                    <div class="detail-item">
                      <span class="value">{{ planet.planetColor }}</span>
                      <span class="label">Color</span>
                    </div>
                    <div class="detail-item">
                      <span class="value">{{ planet.planetRadiusKM | number }}</span>
                      <span class="label">Radius in km</span>
                    </div>
                  </div>
                  <div class="detail-column">
                    <div class="detail-item">
                      <span class="value">{{ planet.distInMillionsKM.fromSun | number:'1.2-2' }}</span>
                      <span class="label">Dist. from Sun</span>
                    </div>
                    <div class="detail-item">
                      <span class="value">{{ planet.distInMillionsKM.fromEarth | number:'1.2-2' }}</span>
                      <span class="label">Dist. from Earth</span>
                    </div>
                  </div>
                </div>
              </div>
            </mat-card-content>

            <mat-card-actions class="card-actions">
              <button mat-button color="primary" (click)="viewPlanet.emit(planet)">
                <mat-icon>visibility</mat-icon>
                View
              </button>
              <button mat-button color="accent" (click)="editPlanet.emit(planet)">
                <mat-icon>edit</mat-icon>
                Edit
              </button>
              <button mat-button color="warn" (click)="deletePlanet.emit(planet)">
                <mat-icon>delete</mat-icon>
                Delete
              </button>
            </mat-card-actions>
          </mat-card>
        }
      </div>

      <mat-paginator
        [length]="totalItems"
        [pageSize]="pagination.pageSize"
        [pageIndex]="pagination.currentPage"
        [pageSizeOptions]="[4, 8, 12, 16]"
        (page)="onPageChange($event)"
        showFirstLastButtons>
      </mat-paginator>
    </div>
  `,
  styles: [`
     .grid-view {
       padding: 0 20px;
       max-width: 1440px;
       margin: 0 auto;
       width: 100%;
     }

    .planet-grid {
       display: grid;
       grid-template-columns: repeat(4, 1fr);
       gap: 24px;
       margin-bottom: 24px;
     }

    .planet-card {
      height: 100%;
      display: flex;
      flex-direction: column;
      transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
      border-radius: 12px;
      overflow: hidden;
    }

    .planet-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
    }

    .planet-image-container {
      position: relative;
      width: 100%;
      height: 120px;
      margin: 20px 0;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .planet-image {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      object-fit: cover;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    }

    .planet-color-indicator {
      position: absolute;
      bottom: 10px;
      right: 10px;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      border: 2px solid white;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }

    mat-card-content {
      flex: 1;
      padding: 0 16px 16px 16px;
    }

    .planet-name {
      margin: 0 0 30px 0;
      font-size: 1.8rem;
      font-weight: 500;
      text-align: center;
      color: #333;
    }

    .planet-description {
      color: #666;
      margin: 0 0 24px 0;
      line-height: 1.4;
      font-size: 0.9rem;
      text-align: left;

      min-height: 160px;
    }

    .planet-details {
      margin-top: 20px;
    }

    .details-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .detail-column {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .detail-item {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
    }

    .label {
      color: #888;
      font-size: 0.8rem;
      font-weight: 400;
      letter-spacing: 0.5px;
    }

    .value {
      color: #333;
      font-weight: 600;
      font-size: 16px;
      line-height: 20px;
    }

    .card-actions {
      padding: 8px 16px;
      border-top: 1px solid #e0e0e0;
      display: flex;
      justify-content: space-around;
    }

    @media (max-width: 1200px) {
      .planet-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media (max-width: 900px) {
      .planet-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 600px) {
      .planet-grid {
        grid-template-columns: 1fr;
      }
    }

    /* Color classes */
    .color-red { background-color: red; }
    .color-blue { background-color: blue; }
    .color-green { background-color: green; }
    .color-yellow { background-color: yellow; }
    .color-orange { background-color: orange; }
    .color-purple { background-color: purple; }
    .color-white { background-color: white; }
    .color-brown { background-color: brown; }
    .color-gray { background-color: gray; }
    .color-grey { background-color: grey; }

    .planet-color-chip {
      &.color-red { background-color: red; color: white; }
      &.color-blue { background-color: blue; color: white; }
      &.color-green { background-color: green; color: white; }
      &.color-yellow { background-color: yellow; color: black; }
      &.color-orange { background-color: orange; color: white; }
      &.color-purple { background-color: purple; color: white; }
      &.color-white { background-color: white; color: black; }
      &.color-brown { background-color: brown; color: white; }
      &.color-gray { background-color: gray; color: white; }
      &.color-grey { background-color: grey; color: white; }
    }
  `]
})
export class PlanetCardComponent {
  @Input() planets: Planet[] = [];
  @Input() totalItems = 0;
  @Input() pagination: any = { pageSize: 8, currentPage: 0 };

  @Output() editPlanet = new EventEmitter<Planet>();
  @Output() deletePlanet = new EventEmitter<Planet>();
  @Output() viewPlanet = new EventEmitter<Planet>();
  @Output() pageChange = new EventEmitter<PageEvent>();

  onPageChange(event: PageEvent): void {
    this.pageChange.emit(event);
  }
}
