import { Component, OnInit, inject, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap, tap, catchError, of } from 'rxjs';
import { PlanetFacade } from '../../../../core/state/planet.facade';
import { PlanetService } from '../../../../core/services/planet.service';
import { Planet } from '../../../../core/models/planet.model';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PlanetDetailComponent } from './planet-detail.component';
import { PlanetFormDialogComponent } from '../../../../shared/components/ui/planet-form-dialog.component';
import { ConfirmationDialogComponent } from '../../../../shared/components/ui/confirmation-dialog.component';

@Component({
  selector: 'app-planet-detail-container',
  standalone: true,
  imports: [PlanetDetailComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-planet-detail
      [planet]="planet"
      [loading]="loading"
      [error]="error"
      (editPlanet)="onEditPlanet($event)"
      (deletePlanet)="onDeletePlanet($event)"
      (back)="onBack()">
    </app-planet-detail>
  `
})
export class PlanetDetailContainerComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly planetService = inject(PlanetService);
  private readonly facade = inject(PlanetFacade);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly cdr = inject(ChangeDetectorRef);

  planet: Planet | null = null;
  loading = false;
  error: string | null = null;

  ngOnInit(): void {
    this.loadPlanet();
  }

  private loadPlanet(): void {
    this.loading = true;
    this.error = null;
    this.cdr.detectChanges(); // Trigger change detection for OnPush

    this.route.params.pipe(
      switchMap(params => {
        const id = +params['id'];
        return this.planetService.getPlanet(id).pipe(
          tap(planet => {
            this.planet = planet;
            this.loading = false;
            this.cdr.detectChanges(); // Trigger change detection for OnPush
          }),
          catchError(error => {
            this.error = 'Failed to load planet details';
            this.loading = false;
            this.cdr.detectChanges(); // Trigger change detection for OnPush
            this.showSnackBar('Failed to load planet details', 'error');
            return of(null);
          })
        );
      })
    ).subscribe();
  }

  onEditPlanet(planet: Planet): void {
    const dialogRef = this.dialog.open(PlanetFormDialogComponent, {
      data: { mode: 'edit', planet },
      width: '600px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.showConfirmationDialog(
          'Confirm editing',
          `Are you sure you want to edit <strong>${result.planetName}</strong>?`,
          'edit',
          result.planetName
        ).then(confirmed => {
          if (confirmed) {
            this.facade.updatePlanet(result.id, result);
            this.showSnackBar('Planet updated successfully', 'success');
            // Reload the planet data
            this.loadPlanet();
          }
        });
      }
    });
  }

  onDeletePlanet(planet: Planet): void {
    this.showConfirmationDialog(
      'Confirm deleting',
      `Are you sure you want to delete <strong>${planet.planetName}</strong>?`,
      'delete',
      planet.planetName
    ).then(confirmed => {
      if (confirmed) {
        this.facade.deletePlanet(planet.id);
        this.showSnackBar('Planet deleted successfully', 'success');
        this.router.navigate(['/']);
      }
    });
  }

  onBack(): void {
    this.router.navigate(['/']);
  }

  private showConfirmationDialog(
    title: string,
    message: string,
    actionType: 'create' | 'edit' | 'delete',
    itemName: string
  ): Promise<boolean> {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      data: { title, message, actionType, itemName },
      width: '400px'
    });

    return dialogRef.afterClosed().toPromise() || Promise.resolve(false);
  }

  private showSnackBar(message: string, type: 'success' | 'error'): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      panelClass: type === 'success' ? 'success-snackbar' : 'error-snackbar'
    });
  }
}
