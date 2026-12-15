import {
  ColorField as HeroColorField,
  ColorSwatch,
  FieldError,
  Input,
  Label,
  ListBox,
  NumberField as HeroNumberField,
  parseColor,
  Select,
  TextField as HeroTextField,
  type Color,
} from "@heroui/react";
import {
  createFormHook,
  createFormHookContexts,
  type AnyFieldMeta,
} from "@tanstack/react-form";
import { useMemo } from "react";

const { fieldContext, formContext, useFieldContext } = createFormHookContexts();

type BaseFieldProps = {
  label: string;
  isRequired?: boolean;
};

function getErrorMessage(meta: AnyFieldMeta) {
  return meta.errors.filter(Boolean).map(String).join(", ");
}

function TextField(props: BaseFieldProps) {
  const field = useFieldContext<string | null>();

  return (
    <HeroTextField
      fullWidth
      name={field.name}
      value={field.state.value ?? ""}
      onChange={field.handleChange}
      onBlur={field.handleBlur}
      isRequired={props.isRequired}
      isInvalid={!field.state.meta.isValid}
      validationBehavior="aria"
    >
      <Label>{props.label}</Label>
      <Input />
      <FieldError>{getErrorMessage(field.state.meta)}</FieldError>
    </HeroTextField>
  );
}

type NumberFieldProps = BaseFieldProps & {
  minValue?: number;
  maxValue?: number;
  step?: number;
};

function NumberField(props: NumberFieldProps) {
  const field = useFieldContext<number>();

  return (
    <HeroNumberField
      fullWidth
      name={field.name}
      value={field.state.value}
      onChange={field.handleChange}
      onBlur={field.handleBlur}
      minValue={props.minValue}
      maxValue={props.maxValue}
      step={props.step}
      isRequired={props.isRequired}
      isInvalid={!field.state.meta.isValid}
      validationBehavior="aria"
    >
      <Label>{props.label}</Label>
      <HeroNumberField.Group>
        <HeroNumberField.DecrementButton />
        <HeroNumberField.Input />
        <HeroNumberField.IncrementButton />
      </HeroNumberField.Group>
      <FieldError>{getErrorMessage(field.state.meta)}</FieldError>
    </HeroNumberField>
  );
}

type SelectOption = {
  value: string;
  label: string;
};

type SelectFieldProps = BaseFieldProps & {
  options: readonly SelectOption[];
};

function SelectField(props: SelectFieldProps) {
  const field = useFieldContext<string>();

  return (
    <Select
      fullWidth
      name={field.name}
      value={field.state.value || null}
      onChange={(value) => field.handleChange(value ? String(value) : "")}
      onBlur={field.handleBlur}
      isRequired={props.isRequired}
      isInvalid={!field.state.meta.isValid}
      validationBehavior="aria"
    >
      <Label>{props.label}</Label>
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          {props.options.map((option) => (
            <ListBox.Item
              key={option.value}
              id={option.value}
              textValue={option.label}
            >
              {option.label}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
      <FieldError>{getErrorMessage(field.state.meta)}</FieldError>
    </Select>
  );
}

function parseHex(value: string): Color | null {
  try {
    return value ? parseColor(value) : null;
  } catch {
    return null;
  }
}

function ColorField(props: BaseFieldProps) {
  const field = useFieldContext<string>();
  const color = useMemo(() => parseHex(field.state.value), [field.state.value]);

  return (
    <HeroColorField
      fullWidth
      name={field.name}
      value={color}
      onChange={(value) =>
        field.handleChange(value ? value.toString("hex").toLowerCase() : "")
      }
      onBlur={field.handleBlur}
      isRequired={props.isRequired}
      isInvalid={!field.state.meta.isValid}
      validationBehavior="aria"
    >
      <Label>{props.label}</Label>
      <HeroColorField.Group>
        <HeroColorField.Prefix>
          <ColorSwatch color={color ?? undefined} size="xs" />
        </HeroColorField.Prefix>
        <HeroColorField.Input />
      </HeroColorField.Group>
      <FieldError>{getErrorMessage(field.state.meta)}</FieldError>
    </HeroColorField>
  );
}

export const { useAppForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: { TextField, NumberField, SelectField, ColorField },
  formComponents: {},
});
