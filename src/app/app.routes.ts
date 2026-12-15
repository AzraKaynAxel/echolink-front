import { Routes } from '@angular/router';
import { HomeTest} from './feature/home-test/home-test';
import { Weather } from './feature/weather/weather';
import { Forum } from './feature/forum/forum';
import { Contact } from './feature/contact/contact';
import { LoginComponent } from './feature/auth/login/login';
import { RegisterComponent } from './feature/auth/register/register';
import { ProfileComponent } from './feature/profile/profile';
import { authGuard } from './core/guards/auth-guard';
import { guestGuard } from './core/guards/guest-guard';

export const routes: Routes = [

  /*{
    path: 'test/accueil',
    component : HomeTest
  },*/

  {
    path: 'register',
    component: RegisterComponent,
    canActivate: [guestGuard]
  },

  {
    path: 'login',
    component: LoginComponent,
    canActivate: [guestGuard]

  },

  {
    path: 'profile',
    component: ProfileComponent,
    canActivate: [authGuard]
  },

  {
    path: 'weather',
    component : Weather
  },

  {
    path: 'forum',
    component : Forum
  },

  {
    path: 'contact',
    component : Contact
  }
];
