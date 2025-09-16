import { Component, Inject, OnInit, AfterViewInit, ViewChild, ElementRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { Planet, CreatePlanetRequest, UpdatePlanetRequest } from '../../../core/models/planet.model';

export interface PlanetFormDialogData {
  planet?: Planet;
  mode: 'create' | 'edit';
}

@Component({
  selector: 'app-planet-form-dialog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule
  ],
  templateUrl: './planet-form-dialog.component.html',
  styleUrls: ['./planet-form-dialog.component.scss']
})
export class PlanetFormDialogComponent implements OnInit, AfterViewInit {
  @ViewChild('fileInput', { static: false }) fileInput!: ElementRef<HTMLInputElement>;
  planetForm!: FormGroup;
  mode: 'create' | 'edit';
  selectedFile: File | null = null;
  existingImageUrl: string | null = null;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<PlanetFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: PlanetFormDialogData
  ) {
    this.mode = data.mode;
  }

  ngOnInit(): void {
    this.initForm();
    if (this.mode === 'edit' && this.data.planet) {
      this.populateForm(this.data.planet);
      this.existingImageUrl = this.data.planet.imageUrl;
    }
  }

  ngAfterViewInit(): void {
    // Add event listener to file input after view init
    if (this.fileInput?.nativeElement) {
      this.fileInput.nativeElement.addEventListener('change', (event: any) => {
        const file = event.target.files[0];
        if (file) {
          this.selectedFile = file;
        }
      });
    }
  }

  private initForm(): void {
    this.planetForm = this.fb.group({
      planetName: ['', [Validators.required, Validators.minLength(2)]],
      planetColor: ['', Validators.required],
      planetRadiusKM: ['', [Validators.required, Validators.min(0)]],
      distInMillionsKM: this.fb.group({
        fromSun: ['', [Validators.required, Validators.min(0)]],
        fromEarth: ['', [Validators.required, Validators.min(0)]]
      }),
      description: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  private populateForm(planet: Planet): void {
    this.planetForm.patchValue({
      planetName: planet.planetName,
      planetColor: planet.planetColor,
      planetRadiusKM: planet.planetRadiusKM,
      distInMillionsKM: planet.distInMillionsKM,
      description: planet.description
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  getSelectedFilePreview(): string {
    if (this.selectedFile) {
      return URL.createObjectURL(this.selectedFile);
    }
    return '';
  }

  onSubmit(): void {
    if (this.planetForm.valid) {
      const formValue = this.planetForm.value;

      if (this.mode === 'edit' && this.data.planet) {
        const planetData: UpdatePlanetRequest = {
          id: this.data.planet.id,
          planetName: formValue.planetName,
          planetColor: formValue.planetColor,
          planetRadiusKM: formValue.planetRadiusKM,
          distInMillionsKM: {
            fromSun: formValue.distInMillionsKM.fromSun,
            fromEarth: formValue.distInMillionsKM.fromEarth
          },
          description: formValue.description,
          ...(this.selectedFile && { file: this.selectedFile })
        };
        this.dialogRef.close(planetData);
      } else {
        const planetData: CreatePlanetRequest = {
          planetName: formValue.planetName,
          planetColor: formValue.planetColor,
          planetRadiusKM: formValue.planetRadiusKM,
          distInMillionsKM: {
            fromSun: formValue.distInMillionsKM.fromSun,
            fromEarth: formValue.distInMillionsKM.fromEarth
          },
          description: formValue.description,
          file: this.selectedFile || undefined
        };
        this.dialogRef.close(planetData);
      }
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  getTitle(): string {
    return this.mode === 'create' ? 'Create New Planet' : 'Edit Planet';
  }

  getSubmitButtonText(): string {
    return this.mode === 'create' ? 'Create' : 'Update';
  }
}
