import { SearchQuery, SortQuery } from './query.types';

export function buildWhere<TFilter extends object, TField extends string>(
  filter: TFilter,
  search?: SearchQuery<TField>,
): object {
  const conditions: any[] = [];

  if (Object.keys(filter).length > 0) {
    conditions.push(filter);
  }

  if (search?.value) {
    conditions.push({
      OR: search.fields.map((field) => ({
        [field]: {
          contains: search.value,
          mode: 'insensitive',
        },
      })),
    });
  }

  if (conditions.length === 0) return {};
  if (conditions.length === 1) return conditions[0];

  return { AND: conditions };
}

export function buildOrderBy<TField extends string>(
  sort: SortQuery<TField>,
  allowedFields: readonly TField[],
  defaultField: TField,
): object {
  const field = allowedFields.includes(sort.field) ? sort.field : defaultField;

  return { [field]: sort.order };
}
