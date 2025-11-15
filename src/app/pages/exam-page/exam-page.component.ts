import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ExamService } from '../../services/exam.service';
import { Question } from '../../models/question.model';
import { SubmitExamRequest } from '../../models/exam.model';

@Component({
  selector: 'app-exam-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './exam-page.component.html',
  styleUrls: ['./exam-page.component.css']
})
export class ExamPageComponent implements OnInit {
  questions: Question[] = [];
  firstName: string = '';
  lastName: string = '';
  answers: { [questionId: number]: number } = {};
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private examService: ExamService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadQuestions();
  }

  loadQuestions(): void {
    this.isLoading = true;
    this.examService.getQuestions().subscribe({
      next: (questions) => {
        this.questions = questions;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading questions:', error);
        this.errorMessage = 'เกิดข้อผิดพลาดในการโหลดข้อสอบ';
        this.isLoading = false;
      }
    });
  }

  onAnswerSelected(questionId: number, optionId: number): void {
    this.answers[questionId] = optionId;
  }

  isOptionSelected(questionId: number, optionId: number): boolean {
    return this.answers[questionId] === optionId;
  }

  submitExam(): void {
    // Validate
    if (!this.firstName.trim() || !this.lastName.trim()) {
      this.errorMessage = 'กรุณากรอกชื่อและนามสกุล';
      return;
    }

    if (Object.keys(this.answers).length !== this.questions.length) {
      this.errorMessage = 'กรุณาตอบข้อสอบให้ครบทุกข้อ';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const request: SubmitExamRequest = {
      firstName: this.firstName.trim(),
      lastName: this.lastName.trim(),
      answers: this.answers
    };

    this.examService.submitExam(request).subscribe({
      next: (response) => {
        this.router.navigate(['/result', response.id]);
      },
      error: (error) => {
        console.error('Error submitting exam:', error);
        this.errorMessage = error.error?.message || 'เกิดข้อผิดพลาดในการส่งข้อสอบ';
        this.isLoading = false;
      }
    });
  }
}


