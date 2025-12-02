export type RoomType = 'Single' | 'Double' | 'Suite';

export interface Room {
  id?: number;
  number: string;
  type: RoomType;
  price: number;
  available: boolean;
  image: string; // base64 string
  hotelId: number;
}
