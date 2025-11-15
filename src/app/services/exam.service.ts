import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Question } from '../models/question.model';
import { SubmitExamRequest, SubmitExamResponse, ExamResult } from '../models/exam.model';

@Injectable({
  providedIn: 'root'
})
export class ExamService {
  private apiUrl = '/api/exam'; // ใช้ proxy ใน development หรือเปลี่ยนเป็น 'https://localhost:7100/api/exam' ถ้าไม่ใช้ proxy

  constructor(private http: HttpClient) { }

  getQuestions(): Observable<Question[]> {
    return this.http.get<Question[]>(`${this.apiUrl}/questions`);
  }

  submitExam(request: SubmitExamRequest): Observable<SubmitExamResponse> {
    return this.http.post<SubmitExamResponse>(`${this.apiUrl}/submit`, request);
  }

  getExamResult(id: number): Observable<ExamResult> {
    return this.http.get<ExamResult>(`${this.apiUrl}/result/${id}`);
  }

  clearResults(): Observable<any> {
    return this.http.delete(`${this.apiUrl}/clear`);
  }
}

