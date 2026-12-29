import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AiModel, Provider } from '../../models/ai-model';
import { ModelService } from '../../services/model.service';

@Component({
  selector: 'app-model-list',
  imports: [FormsModule],
  templateUrl: './model-list.component.html'
})
export class ModelListComponent implements OnInit {

  models: AiModel[] = [];
  providers: Provider[] = [];

  searchText = '';
  selectedProvider = '';

  constructor(private modelService: ModelService) {}

  ngOnInit(): void {
    this.modelService.getModels().subscribe({
      next: (data) => {
        this.models = data.models;
        this.providers = data.providers;
      },
      error: (error) => {
        console.error('Error loading JSON:', error);
      }
    });
  }

}