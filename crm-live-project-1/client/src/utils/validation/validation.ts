export interface ValidationRule<T> {
  field: keyof T;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  message?: string;
}

export function validateForm<T extends Record<string, unknown>>(
  values: T,
  rules: ValidationRule<T>[],
) {
  const errors: Partial<Record<keyof T, string>> = {};

  rules.forEach((rule) => {
    if (errors[rule.field]) {
      return;
    }
    const value = values[rule.field];

    if (rule.required) {
      // Check if the value is an array with zero length OR if it's a non-array falsy value.
      if (
        (Array.isArray(value) && value.length === 0) ||
        (!Array.isArray(value) && !value)
      ) {
        errors[rule.field] = rule.message || `Required`;
      }
    }

    if (
      rule.minLength &&
      typeof value === 'string' &&
      value.length < rule.minLength
    ) {
      errors[rule.field] =
        rule.message || `Minimum ${rule.minLength} characters required`;
    }

    if (
      rule.maxLength &&
      typeof value === 'string' &&
      value.length > rule.maxLength
    ) {
      errors[rule.field] =
        rule.message || `Maximum ${rule.maxLength} characters allowed`;
    }

    if (
      rule.pattern &&
      typeof value === 'string' &&
      !rule.pattern.test(value)
    ) {
      errors[rule.field] = rule.message || `${String(rule.field)} is invalid`;
    }
  });

  return errors;
}
