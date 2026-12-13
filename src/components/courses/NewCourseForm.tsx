import { Field, Input, Stack, Textarea } from '@chakra-ui/react'
import { useForm } from '@tanstack/react-form'
import ErrorText from '@/components/ui/ErrorText'
import type { FormApi, NewCourseFormValues } from '@/types'

const formId = 'new-course-form'

const defaultValues: NewCourseFormValues = {
  title: '',
  subtitle: '',
  description: '',
}

type NewCourseFormState = {
  form: FormApi<NewCourseFormValues>
  formId: string
}

export function useNewCourseForm(
  onSubmit: (value: NewCourseFormValues) => Promise<void>,
): NewCourseFormState {
  const form = useForm({
    defaultValues,
    onSubmit: async ({ value }) => await onSubmit(value),
  })

  return { form, formId }
}

type NewCourseFormProps = {
  form: FormApi<NewCourseFormValues>
  submitError: string
}

export default function NewCourseForm({
  form,
  submitError,
}: NewCourseFormProps): React.JSX.Element {
  return (
    <form
      id={formId}
      onSubmit={(event) => {
        event.preventDefault()
        event.stopPropagation()
        void form.handleSubmit()
      }}
    >
      <Stack gap="4">
        <form.Field name="title">
          {(field) => (
            <Field.Root required>
              <Field.Label>
                Title
                <Field.RequiredIndicator />
              </Field.Label>
              <Input
                variant="filled"
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </Field.Root>
          )}
        </form.Field>
        <form.Field name="subtitle">
          {(field) => (
            <Field.Root required>
              <Field.Label>
                Subtitle
                <Field.RequiredIndicator />
              </Field.Label>
              <Input
                variant="filled"
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </Field.Root>
          )}
        </form.Field>
        <form.Field name="description">
          {(field) => (
            <Field.Root>
              <Field.Label>Description</Field.Label>
              <Textarea
                variant="filled"
                name={field.name}
                rows={4}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </Field.Root>
          )}
        </form.Field>
        <ErrorText message={submitError} />
      </Stack>
    </form>
  )
}
