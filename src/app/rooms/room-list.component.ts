import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog } from '@angular/material/dialog';
import { Room } from '../shared/models/room.model';
import { Hotel } from '../shared/models/hotel.model';
import { RoomService } from '../shared/services/room.service';
import { HotelService } from '../shared/services/hotel.service';
import { ConfirmDialogComponent } from '../shared/components/confirm-dialog.component';

@Component({
  standalone: true,
  selector: 'app-room-list',
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatCardModule, MatChipsModule],
  templateUrl: './room-list.component.html',
  styleUrls: ['./room-list.component.scss']
})
export class RoomListComponent implements OnInit {
  private readonly roomService = inject(RoomService);
  private readonly hotelService = inject(HotelService);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);

  displayedColumns = ['image', 'number', 'type', 'price', 'available', 'hotel', 'actions'];
  rooms: (Room & { hotel?: Hotel })[] = [];

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.roomService.getAll().subscribe(rooms => {
      this.hotelService.getAll().subscribe(hotels => {
        this.rooms = rooms.map(room => ({
          ...room,
          hotel: hotels.find(h => h.id === room.hotelId)
        }));
      });
    });
  }

  addRoom(): void {
    this.router.navigate(['/rooms/add']);
  }

  editRoom(room: Room): void {
    this.router.navigate(['/rooms/edit', room.id]);
  }

  viewDetails(room: Room): void {
    this.router.navigate(['/rooms', room.id]);
  }

  deleteRoom(room: Room): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Room',
        message: `Are you sure you want to delete room "${room.number}"?`
      }
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result && room.id != null) {
        this.roomService.delete(room.id).subscribe(() => this.loadData());
      }
    });
  }
}
