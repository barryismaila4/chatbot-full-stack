// src/app/services/chat.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChatRequest, ChatResponse } from '../models/chat.model';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private apiUrl = 'http://127.0.0.1:8000/ask';

  constructor(private http: HttpClient) {}

  askQuestion(question: string): Observable<ChatResponse> {
    const payload: ChatRequest = { question };
    return this.http.post<ChatResponse>(this.apiUrl, payload);
  }
}