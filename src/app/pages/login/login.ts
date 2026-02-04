import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  handleSubmit(event: Event): void {
    event.preventDefault();
    window.alert('Login functionality is coming soon.');
  }
}
