import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AchievementsService } from '../../services/achievements.service';
import { ThemeService } from '../../../../core/services/theme.service';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './achievements.component.html',
  styleUrl: './achievements.component.scss'
})
export class AchievementsComponent {
  achievementsService = inject(AchievementsService);
  themeService = inject(ThemeService);

  menuAcik = false;

  menuToggle() {
    this.menuAcik = !this.menuAcik;
  }

}