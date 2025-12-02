import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Hotel } from '../shared/models/hotel.model';
import { Room } from '../shared/models/room.model';
import { HotelService } from '../shared/services/hotel.service';
import { RoomService } from '../shared/services/room.service';

@Component({
  standalone: true,
  selector: 'app-hotel-details',
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './hotel-details.component.html',
  styleUrls: ['./hotel-details.component.scss']
})
export class HotelDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly hotelService = inject(HotelService);
  private readonly roomService = inject(RoomService);

  hotel?: Hotel;
  rooms: Room[] = [];

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        const hotelId = +id;
        this.loadHotel(hotelId);
        this.loadRooms(hotelId);
      }
    });
  }

  loadHotel(id: number): void {
    this.hotelService.getById(id).subscribe(hotel => (this.hotel = hotel));
  }

  loadRooms(hotelId: number): void {
    this.roomService.getByHotelId(hotelId).subscribe(rooms => (this.rooms = rooms));
  }

  back(): void {
    this.router.navigate(['/hotels']);
  }

  editHotel(): void {
    if (this.hotel?.id) {
      this.router.navigate(['/hotels/edit', this.hotel.id]);
    }
  }

  addRoom(): void {
    if (this.hotel?.id) {
      this.router.navigate(['/rooms/add'], { queryParams: { hotelId: this.hotel.id } });
    }
  }
}
