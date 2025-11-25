import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';  // Include RouterModule here
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { bootstrapApplication } from '@angular/platform-browser';  // <-- Already added

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule],  // Added RouterModule here
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('portfolio');
}

bootstrapApplication(App, {
  providers: [provideRouter(routes)]  // Ensure this connects to routes
});
