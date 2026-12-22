import assert from 'node:assert/strict'
import test from 'node:test'
import { schema } from '../src/views/formSchema.ts'

const valid = {
  search: '',
  name: 'Ada',
  comment: '',
  email: 'ada@example.org',
  select: 'option 3',
  radio: 'option 2',
  checkboxes: ['option 1', 'option 3'],
}

test('the validated payload preserves all seven fields and the existing schema boundaries', () => {
  assert.deepEqual(schema.parse(valid), valid)
  const boundary = { ...valid, name: ' ', checkboxes: [''] }
  assert.deepEqual(schema.parse(boundary), boundary)
})

for (const [field, value] of [
  ['name', ''],
  ['email', 'bad'],
  ['select', ''],
  ['select', 'unknown'],
  ['radio', ''],
  ['radio', 'unknown'],
  ['checkboxes', []],
  ['checkboxes', ['option 1', 'unknown']],
]) {
  test(`rejects ${field} = ${JSON.stringify(value)}`, () => {
    const result = schema.safeParse({ ...valid, [field]: value })
    assert.equal(result.success, false)
    assert.equal(result.error.issues[0].path[0], field)
  })
}

test('repeat edits preserve the reset value and change-only events validate the new value', async () => {
  const { createApp, ref, nextTick } = await import('vue')
  const { useRegleSchema } = await import('@regle/schemas')
  const { updateText } = await import('../src/components/Forms/field.ts')
  const values = ref({ ...valid })
  const { r$ } = createApp({}).runWithContext(() =>
    useRegleSchema(values, schema, { autoDirty: false }),
  )
  const field = r$.name
  const edit = (type, value) => updateText(field, { type, target: { value } })
  edit('change', 'First')
  assert.equal(values.value.name, 'First')
  assert.equal(field.$dirty, true)
  edit('input', '')
  await nextTick()
  assert.deepEqual(field.$errors, [])
  edit('change', '')
  assert.deepEqual(field.$errors, ['Het veld naam is verplicht'])
  edit('input', 'Next')
  await nextTick()
  assert.deepEqual(field.$errors, [])
  field.$reset({ toInitialState: true })
  assert.equal(values.value.name, valid.name)
})
