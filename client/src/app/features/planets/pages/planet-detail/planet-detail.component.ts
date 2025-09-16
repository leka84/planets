import {
    Component,
    Input,
    Output,
    EventEmitter,
    ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Planet } from '../../../../core/models/planet.model';

@Component({
    selector: 'app-planet-detail',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatChipsModule,
        MatProgressSpinnerModule,
        MatTooltipModule,
    ],
    template: `
        <div class="planet-details-container">
            @if (loading) {
            <div class="loading-container">
                <mat-progress-spinner
                    mode="indeterminate"
                    diameter="50"
                ></mat-progress-spinner>
                <p>Loading planet details...</p>
            </div>
            } @if (!loading && planet) {
            <mat-card class="planet-details-card">
                <div class="header-section">
                    <div class="planet-name-section">
                        <button
                            mat-icon-button
                            (click)="back.emit()"
                            class="back-btn"
                            matTooltip="Back to list"
                        >
                            <mat-icon>arrow_back</mat-icon>
                        </button>
                        <h1>{{ planet.planetName }}</h1>
                    </div>
                    <div class="action-buttons">
                        <button
                            mat-raised-button
                            color="accent"
                            (click)="editPlanet.emit(planet)"
                        >
                            <mat-icon>edit</mat-icon>
                            Edit
                        </button>
                        <button
                            mat-raised-button
                            color="warn"
                            (click)="deletePlanet.emit(planet)"
                        >
                            <mat-icon>delete</mat-icon>
                            Delete
                        </button>
                    </div>
                </div>

                <div class="content-grid">
                    <!-- Left Card: Planet Image and Description -->
                    <mat-card class="detail-card image-card">
                        <div class="planet-image-container">
                            <img [src]="planet.imageUrl" [alt]="planet.planetName" class="planet-image" />
                            <mat-card-content>
                                <h2 class="planet-name">{{ planet.planetName }}</h2>
                                <p class="planet-description">{{ planet.description }}</p>
                            </mat-card-content>
                        </div>

                    </mat-card>

                    <!-- Middle Card: Basic Info -->
                    <mat-card class="detail-card stats-card">
                        <mat-card-content>
                            <div class="stat-item">
                                <div class="stat-value">{{ planet.planetRadiusKM | number }}</div>
                                <div class="stat-label">Radius in km</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-value">{{ planet.planetColor }}</div>
                                <div class="stat-label">Color</div>
                            </div>
                        </mat-card-content>
                    </mat-card>

                    <!-- Right Card: Distance Info -->
                    <mat-card class="detail-card stats-card">
                        <mat-card-content>
                            <div class="stat-item">
                                <div class="stat-value">{{ planet.distInMillionsKM.fromSun | number:'1.2-2' }}</div>
                                <div class="stat-label">Dist. from Sun</div>
                            </div>
                            <div class="stat-item">
                                <div class="stat-value">{{ planet.distInMillionsKM.fromEarth | number:'1.2-2' }}</div>
                                <div class="stat-label">Dist. from Earth</div>
                            </div>
                        </mat-card-content>
                    </mat-card>
                </div>
            </mat-card>
            } @if (!loading && !planet && error) {
            <div class="error-container">
                <mat-icon>error</mat-icon>
                <p>{{ error }}</p>
                <button mat-raised-button color="primary" (click)="back.emit()">
                    Back to List
                </button>
            </div>
            }
        </div>
    `,
    styleUrls: ['./planet-detail.component.scss'],
})
export class PlanetDetailComponent {
    @Input() planet: Planet | null = null;
    @Input() loading = false;
    @Input() error: string | null = null;

    @Output() editPlanet = new EventEmitter<Planet>();
    @Output() deletePlanet = new EventEmitter<Planet>();
    @Output() back = new EventEmitter<void>();
}
