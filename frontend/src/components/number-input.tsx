import type { ComponentProps } from "@solidjs/web";
import { createMemo, omit } from "solid-js";

type NumberInputProps = ComponentProps<"input"> & {
  name: string;
  label: string;
  value?: number;
};

export function NumberInput(props: NumberInputProps) {
  const inputProps = omit(props, "value", "label");

  // Keep the last valid number while the input holds NaN. `prevValue` is
  // undefined on the first run (Solid 2 has no initial memo value).
  const getValue = createMemo<number | undefined>((prevValue?: number) =>
    !Number.isNaN(props.value) ? props.value : prevValue,
  );

  return (
    <label>
      <span>
        {props.label} {inputProps.required && <span class="text-error">*</span>}
      </span>

      <input
        {...inputProps}
        value={getValue()}
        class="input validator w-full"
        type="number"
      />
    </label>
  );
}
