import { Component } from '@angular/core';

type Scene = 'title' | 'letter' | 'details' | 'rsvp';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  scene: Scene = 'title';

  next(scene: Scene): void {
    this.scene = scene;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

}
