import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDialog } from '@angular/material/dialog';
import { Hotel } from '../shared/models/hotel.model';
import { HotelService } from '../shared/services/hotel.service';
import { ConfirmDialogComponent } from '../shared/components/confirm-dialog.component';

@Component({
  standalone: true,
  selector: 'app-hotel-list',
  imports: [CommonModule, RouterLink, MatTableModule, MatButtonModule, MatIconModule, MatCardModule, MatBadgeModule],
  templateUrl: './hotel-list.component.html',
  styleUrls: ['./hotel-list.component.scss']
})
export class HotelListComponent implements OnInit {
  private readonly hotelService = inject(HotelService);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);

  displayedColumns = ['image', 'name', 'city', 'stars', 'actions'];
  hotels: Hotel[] = [];

  ngOnInit(): void {
    this.loadHotels();
  }

  loadHotels(): void {
    this.hotelService.getAll().subscribe(hotels => (this.hotels = hotels));
  }

  addHotel(): void {
    this.router.navigate(['/hotels/add']);
  }

  editHotel(hotel: Hotel): void {
    this.router.navigate(['/hotels/edit', hotel.id]);
  }

  viewDetails(hotel: Hotel): void {
    this.router.navigate(['/hotels', hotel.id]);
  }

  deleteHotel(hotel: Hotel): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Hotel',
        message: `Are you sure you want to delete hotel "${hotel.name}"?`
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true && hotel.id != null) {
        this.hotelService.delete(hotel.id).subscribe(() => this.loadHotels());
      }
    });
  }
}
