import type { ComponentProps } from "@solidjs/web";
import { omit } from "solid-js";

type SelectProps = ComponentProps<"select"> & {
  name: string;
  label: string;
};

export function Select(props: SelectProps) {
  const inputProps = omit(props, "value", "label");

  return (
    <label>
      <span>
        {props.label} {inputProps.required && <span class="text-error">*</span>}
      </span>

      <select
        {...inputProps}
        value={props.value ?? ""}
        class="select validator w-full"
      />
    </label>
  );
}
