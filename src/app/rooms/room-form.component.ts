import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { Room } from '../shared/models/room.model';
import { Hotel } from '../shared/models/hotel.model';
import { RoomService } from '../shared/services/room.service';
import { HotelService } from '../shared/services/hotel.service';
import { ImageUtilService } from '../shared/services/image-util.service';

@Component({
  standalone: true,
  selector: 'app-room-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatSlideToggleModule
  ],
  templateUrl: './room-form.component.html',
  styleUrls: ['./room-form.component.scss']
})
export class RoomFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly roomService = inject(RoomService);
  private readonly hotelService = inject(HotelService);

  form!: FormGroup;
  roomId?: number;
  hotels: Hotel[] = [];
  imagePreview?: string;

  ngOnInit(): void {
    this.form = this.fb.group({
      number: ['', Validators.required],
      type: ['Single', Validators.required],
      price: [20, [Validators.required, Validators.min(20)]],
      available: [true, Validators.required],
      image: ['', Validators.required],
      hotelId: [null, Validators.required]
    });

    this.hotelService.getAll().subscribe(hotels => (this.hotels = hotels));

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.roomId = +id;
        this.loadRoom(this.roomId);
      }
    });

    this.route.queryParamMap.subscribe(params => {
      const hotelId = params.get('hotelId');
      if (hotelId) {
        this.form.patchValue({ hotelId: +hotelId });
      }
    });
  }

  loadRoom(id: number): void {
    this.roomService.getById(id).subscribe(room => {
      this.form.patchValue(room);
      this.imagePreview = room.image;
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

    const room: Room = this.form.value;

    if (this.roomId) {
      this.roomService.update(this.roomId, room).subscribe(() => {
        this.router.navigate(['/rooms']);
      });
    } else {
      this.roomService.create(room).subscribe(() => {
        this.router.navigate(['/rooms']);
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/rooms']);
  }
}
