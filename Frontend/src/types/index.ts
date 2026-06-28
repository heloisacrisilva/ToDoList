export interface Task {
  id: string;
  title: string;
  description: string;
  creation_date: Date;
  category: Category;
  priority: Priority;
  status: Status;
}

export const priorityLabels = {
  low: 'Baixa',
  medium: 'Média',
  high: 'Alta'
}

export const categoryLabels = {
  personal: 'Pessoal',
  study: 'Estudos',
  professional: 'Profissional',
  uncategorized: 'Não categorizada',
}

export const statusLabels = {
  completed: 'Concluída',
  pending: 'Pendente',
}

export type Category = {
  id: number;
  name: string;
}

export type Priority = keyof typeof priorityLabels;
export type Status = keyof typeof statusLabels;
