export function validateRequired({ value }: { value: string }) {
  return value ? undefined : "This field is required";
}
