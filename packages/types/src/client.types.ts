export type ClientLanguage = 'uz' | 'ru';

export interface FavoriteBarber {
  salonId: string;
  barberId: string;
}

export interface IClient {
  _id: string;
  telegramId: number;
  chatId: number;
  firstName: string;
  lastName: string;
  phone: string;
  district: string;
  village: string;
  registeredSalonIds: string[];
  favoriteBarbers: FavoriteBarber[];
  isBlocked: boolean;
  language: ClientLanguage;
  createdAt: Date;
  updatedAt: Date;
}

export interface RegisterClientDto {
  telegramId: number;
  chatId: number;
  firstName: string;
  lastName: string;
  phone: string;
  district: string;
  village: string;
  language?: ClientLanguage;
}
