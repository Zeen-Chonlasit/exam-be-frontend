import { Routes } from '@angular/router';
import { ExamPageComponent } from './pages/exam-page/exam-page.component';
import { ResultPageComponent } from './pages/result-page/result-page.component';

export const routes: Routes = [
  { path: '', redirectTo: '/exam', pathMatch: 'full' },
  { path: 'exam', component: ExamPageComponent },
  { path: 'result/:id', component: ResultPageComponent }
];


