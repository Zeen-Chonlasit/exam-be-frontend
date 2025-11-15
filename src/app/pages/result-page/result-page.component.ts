import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ExamService } from '../../services/exam.service';
import { Question } from '../../models/question.model';
import { ExamResult } from '../../models/exam.model';

@Component({
  selector: 'app-result-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './result-page.component.html',
  styleUrls: ['./result-page.component.css']
})
export class ResultPageComponent implements OnInit {
  resultId: number = 0;
  examResult: ExamResult | null = null;
  questions: Question[] = [];
  isLoading: boolean = true;
  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private examService: ExamService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.resultId = +params['id'];
      if (this.resultId) {
        this.loadResult();
      } else {
        this.errorMessage = 'ไม่พบข้อมูลผลการสอบ';
        this.isLoading = false;
      }
    });
  }

  loadResult(): void {
    this.isLoading = true;
    
    // Load questions and result in parallel
    this.examService.getQuestions().subscribe({
      next: (questions) => {
        this.questions = questions;
        this.loadExamResult();
      },
      error: (error) => {
        console.error('Error loading questions:', error);
        this.errorMessage = 'เกิดข้อผิดพลาดในการโหลดข้อสอบ';
        this.isLoading = false;
      }
    });
  }

  loadExamResult(): void {
    this.examService.getExamResult(this.resultId).subscribe({
      next: (result) => {
        this.examResult = result;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading result:', error);
        this.errorMessage = error.error?.message || 'เกิดข้อผิดพลาดในการโหลดผลการสอบ';
        this.isLoading = false;
      }
    });
  }

  getAnswerInfo(questionId: number): { selectedOptionId: number; isCorrect: boolean; correctOptionId: number } | null {
    if (!this.examResult) return null;
    const answer = this.examResult.answers.find(a => a.questionId === questionId);
    return answer ? {
      selectedOptionId: answer.selectedOptionId,
      isCorrect: answer.isCorrect,
      correctOptionId: answer.correctOptionId
    } : null;
  }

  isOptionSelected(questionId: number, optionId: number): boolean {
    const answerInfo = this.getAnswerInfo(questionId);
    return answerInfo ? answerInfo.selectedOptionId === optionId : false;
  }

  isOptionCorrect(questionId: number, optionId: number): boolean {
    const answerInfo = this.getAnswerInfo(questionId);
    return answerInfo ? answerInfo.correctOptionId === optionId : false;
  }

  getOptionClass(questionId: number, optionId: number): string {
    const answerInfo = this.getAnswerInfo(questionId);
    if (!answerInfo) return 'option';

    const isSelected = answerInfo.selectedOptionId === optionId;
    const isCorrect = answerInfo.correctOptionId === optionId;

    if (isSelected && isCorrect) {
      return 'option selected correct';
    } else if (isSelected && !isCorrect) {
      return 'option selected incorrect';
    } else if (!isSelected && isCorrect) {
      return 'option correct';
    }
    return 'option';
  }

  retryExam(): void {
    this.examService.clearResults().subscribe({
      next: () => {
        this.router.navigate(['/exam']);
      },
      error: (error) => {
        console.error('Error clearing results:', error);
        // Still navigate to exam page even if clear fails
        this.router.navigate(['/exam']);
      }
    });
  }
}


