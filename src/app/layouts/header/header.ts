import { Component, Signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

  loginRoute: string = '/login';
  profileRoute: string = '/profile';

  protected readonly isAuthenticated: Signal<boolean>;

  constructor(
    private authService: AuthService ,
    private router: Router
  ) {
    this.isAuthenticated = this.authService.isAuthenticated
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
