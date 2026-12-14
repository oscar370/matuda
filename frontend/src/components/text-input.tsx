import type { ComponentProps } from "@solidjs/web";
import { omit } from "solid-js";

type InputProps = ComponentProps<"input"> & {
  name: string;
  label: string;
};

export function TextInput(props: InputProps) {
  const inputProps = omit(props, "value", "label");

  return (
    <label>
      <span>
        {props.label} {inputProps.required && <span class="text-error">*</span>}
      </span>

      <input
        {...inputProps}
        value={props.value ?? ""}
        class="input validator w-full"
      />
    </label>
  );
}
