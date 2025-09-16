import { Component, OnInit, inject, ChangeDetectionStrategy, DestroyRef } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { PlanetFacade } from '../../../../core/state/planet.facade';
import { Planet, CreatePlanetRequest, UpdatePlanetRequest } from '../../../../core/models/planet.model';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PlanetListComponent } from './planet-list.component';
import { PlanetFormDialogComponent } from '../../../../shared/components/ui/planet-form-dialog.component';
import { ConfirmationDialogComponent } from '../../../../shared/components/ui/confirmation-dialog.component';

@Component({
  selector: 'app-planet-list-container',
  standalone: true,
  imports: [PlanetListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-planet-list
      [planets]="facade.displayedPlanets()"
      [loading]="facade.loading()"
      [error]="facade.error()"
      [filters]="facade.filters()"
      [pagination]="facade.pagination()"
      [totalItems]="facade.totalItems()"
      [searchControl]="searchControl"
      (sortChange)="onSortChange($event)"
      (viewModeChange)="onViewModeChange($event)"
      (paginationChange)="onPaginationChange($event)"
      (createPlanet)="onCreatePlanet()"
      (editPlanet)="onEditPlanet($event)"
      (deletePlanet)="onDeletePlanet($event)"
      (viewPlanet)="onViewPlanet($event)">
    </app-planet-list>
  `
})
export class PlanetListContainerComponent implements OnInit {
  readonly facade = inject(PlanetFacade);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);

  searchControl = new FormControl<string>('');

  ngOnInit(): void {
    this.facade.loadPlanets();
    this.setupSearch();
  }

    private setupSearch(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(searchTerm => {
      this.facade.updateSearchTerm(searchTerm ?? '');
    });
  }



  onSortChange(sortData: { field: string; direction: 'asc' | 'desc' }): void {
    this.facade.updateSorting(sortData.field as any, sortData.direction);
  }

  onViewModeChange(viewMode: 'grid' | 'table'): void {
    this.facade.updateViewMode(viewMode);
  }

  onPaginationChange(paginationData: { pageIndex: number; pageSize?: number }): void {
    this.facade.updatePagination(paginationData.pageIndex, paginationData.pageSize);
  }

  onCreatePlanet(): void {
    const dialogRef = this.dialog.open(PlanetFormDialogComponent, {
      data: { mode: 'create' },
      width: '600px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.showConfirmationDialog(
          'Confirm create',
          `Are you sure you want to create <strong>${result.planetName}</strong>?`,
          'create',
          result.planetName
        ).then(confirmed => {
          if (confirmed) {
            this.facade.createPlanet(result);
            this.showSnackBar('Planet created successfully', 'success');
          }
        });
      }
    });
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
      }
    });
  }

  onViewPlanet(planet: Planet): void {
    this.router.navigate(['/planets', planet.id]);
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
