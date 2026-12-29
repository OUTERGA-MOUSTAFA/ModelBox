export interface AiModel {
  id: string;
  name: string;
  provider: string;
  type: string;
  contextWindow: number;
  inputPrice: number;
  outputPrice: number;
  releasedAt: string;
  status: string;
  openWeights: boolean;
  description: string;
}

export interface Provider {
  id: string;
  name: string;
}

export interface Database {
  providers: Provider[];
  models: AiModel[];
}