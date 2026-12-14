---
paths:
    - 'src/components/forms/**'
    - 'src/components/contact-form.tsx'
    - 'src/hooks/form.ts'
    - 'src/types/forms.ts'
    - 'src/app/contact/**'
---

# Form Handling

Forms use **react-hook-form** with a custom hook pattern:

- `useFormFieldProps<TFieldValues>()` hook (in `src/hooks/form.ts`) abstracts field state, validation, and error handling
- Generic `FormFieldProps<TFieldValues>` interface ensures type safety
- Parent form (e.g., `ContactForm`) manages state with `useForm()`, passes props to fields
- Field components (`Input`, `Textarea`) wrap `FormField` (`src/components/forms/form-field.tsx`), which calls the hook to extract validation state
- `FormFieldProps` lives in `src/types/forms.ts`
- Contact form submits to Formspree (external email service) with `fetch`

## Adding Form Fields

1. Define field in parent form component using `useForm<FormData>()`
2. Pass `register`, `getFieldState`, `formState` to field component
3. Field components go through `FormField`, which uses the `useFormFieldProps()` hook to extract state/validation
4. Ensure field has proper TypeScript types matching form data structure
