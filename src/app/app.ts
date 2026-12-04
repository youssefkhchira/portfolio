import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { PROFILE, PROJECTS, SKILLS } from './portfolio.data';
import { RevealDirective } from './reveal.directive';
import { UiService } from './ui.service';

@Component({
  selector: 'app-root',
  imports: [RevealDirective],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly ui = inject(UiService);

  protected readonly profile = PROFILE;
  protected readonly skills = SKILLS;
  protected readonly projects = PROJECTS;
  protected readonly year = new Date().getFullYear();

  protected readonly links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  protected readonly typed = toSignal(this.ui.typewriter$(PROFILE.roles), { initialValue: '' });
  protected readonly progress = toSignal(this.ui.progress$, { initialValue: 0 });
  protected readonly scrolled = toSignal(this.ui.scrolled$, { initialValue: false });
  protected readonly active = toSignal(this.ui.activeSection$(this.links.map((l) => l.id)), {
    initialValue: 'home',
  });

  protected go(id: string, event: Event): void {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
