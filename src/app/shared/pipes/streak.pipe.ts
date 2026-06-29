import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'streak', standalone: true })
export class StreakPipe implements PipeTransform {
  transform(gun: number): string {
    if (gun === 0) return 'Henüz başlanmadı';
    if (gun === 1) return '1 gün';
    return `${gun} gün`;
  }
}