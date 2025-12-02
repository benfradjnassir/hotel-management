import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Hotel } from '../shared/models/hotel.model';
import { HotelService } from '../shared/services/hotel.service';
import { ImageUtilService } from '../shared/services/image-util.service';

@Component({
  standalone: true,
  selector: 'app-hotel-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    MatSlideToggleModule
  ],
  templateUrl: './hotel-form.component.html',
  styleUrls: ['./hotel-form.component.scss']
})
export class HotelFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly hotelService = inject(HotelService);

  form!: FormGroup;
  hotelId?: number;
  imagePreview?: string;

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      city: ['', Validators.required],
      stars: [1, [Validators.required, Validators.min(1), Validators.max(5)]],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(300)]],
      image: ['', Validators.required]
    });

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.hotelId = +id;
        this.loadHotel(this.hotelId);
      }
    });
  }

  loadHotel(id: number): void {
    this.hotelService.getById(id).subscribe(hotel => {
      this.form.patchValue(hotel);
      this.imagePreview = hotel.image;
    });
  }

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;
    const file = input.files[0];
    const base64 = await ImageUtilService.toBase64(file);
    this.form.patchValue({ image: base64 });
    this.imagePreview = base64;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const hotel: Hotel = this.form.value;

    if (this.hotelId) {
      this.hotelService.update(this.hotelId, hotel).subscribe(() => {
        this.router.navigate(['/hotels']);
      });
    } else {
      this.hotelService.create(hotel).subscribe(() => {
        this.router.navigate(['/hotels']);
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/hotels']);
  }
}
