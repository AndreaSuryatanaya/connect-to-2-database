export type SortOrder = 'asc' | 'desc';

export interface SortQuery<TField extends string> {
  field: TField;
  order: SortOrder;
}

export interface SearchQuery<TField extends string> {
  value: string;
  fields: readonly TField[];
}
