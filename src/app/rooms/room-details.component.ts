import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Room } from '../shared/models/room.model';
import { Hotel } from '../shared/models/hotel.model';
import { RoomService } from '../shared/services/room.service';
import { HotelService } from '../shared/services/hotel.service';

@Component({
  standalone: true,
  selector: 'app-room-details',
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './room-details.component.html',
  styleUrls: ['./room-details.component.scss']
})
export class RoomDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly roomService = inject(RoomService);
  private readonly hotelService = inject(HotelService);

  room?: Room & { hotel?: Hotel };

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        const roomId = +id;
        this.loadRoom(roomId);
      }
    });
  }

  loadRoom(id: number): void {
    this.roomService.getById(id).subscribe(room => {
      this.hotelService.getAll().subscribe(hotels => {
        this.room = {
          ...room,
          hotel: hotels.find(h => h.id === room.hotelId)
        };
      });
    });
  }

  back(): void {
    this.router.navigate(['/rooms']);
  }

  editRoom(): void {
    if (this.room?.id) {
      this.router.navigate(['/rooms/edit', this.room.id]);
    }
  }
}
