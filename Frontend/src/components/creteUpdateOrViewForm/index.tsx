import React from "react";
import { useForm, SubmitHandler, RegisterOptions } from "react-hook-form";
import * as S from "./styled";
import ButtonCreateTask from "../buttonCreateTask";
import { Category, priorityLabels, Task } from "@/types";
import { useCategories } from "@/providers/categories/CategoriesContext";

export interface FieldConfig {
  label?: string;
  name: string;
  type: "text" | "select" | "textarea";
  placeholder?: string;
  options?: { value: string | number; label: string }[];
  validation?: RegisterOptions;
  readOnly?: boolean;
  value?: string;
  defaultValue?: string;
}
export type FormType = "create" | "update" | "view";

type CreteUpdateOrViewFormProps = {
  type: FormType;
  onSubmit: SubmitHandler<any>;  // eslint-disable-line @typescript-eslint/no-explicit-any
};

type CreateUpdateOrViewForm<T extends FormType> = CreteUpdateOrViewFormProps & {
  task: T extends "create" ? undefined : Task;
};

type FieldsParams<T extends FormType> = T extends "create"
  ? { type: "create"; task?: undefined; categories: Category[] }
  : { type: T; task: Task; categories: Category[] };

const loadFields = <T extends FormType>({
  type,
  task,
  categories,
}: FieldsParams<T>): FieldConfig[] => {
  const readOnly = type === "view";
  return [
    {
      label: "Tarefa:",
      name: "title",
      type: "text",
      placeholder: "Insira aqui o título da tarefa",
      validation: { required: true, minLength: 4 },
      ...(type !== "create" && {
        defaultValue: `${task.title}`,
        readOnly,
      }),
    },
    {
      label: "Categoria: ",
      name: "category",
      type: "select",
      options:
        categories.map(({ id, name }) => ({
          value: id,
          label: name,
        })) || [],
      ...(type !== "create" && {
        defaultValue: `${task.category.id}`,
        readOnly,
      }),
    },

    {
      label: "Prioridade: ",
      name: "priority",
      type: "select",
      options:
        Object.entries(priorityLabels).map(([value, label]) => ({
          value,
          label,
        })) || [],
      ...(type !== "create" && {
        defaultValue: `${task.priority}`,
        readOnly,
      }),
    },

    {
      name: "description",
      type: "textarea",
      placeholder: "Descrição",
      validation: { required: true },
      ...(type !== "create" && {
        defaultValue: `${task.description}`,
        readOnly,
      }),
    },
  ];
};

const CreteUpdateOrViewForm = <T extends FormType>({
  type,
  onSubmit,
  task,
}: CreateUpdateOrViewForm<T>) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { categories } = useCategories();

  const renderField = (field: FieldConfig) => {
    switch (field.type) {
      case "text":
        return (
          <S.FormGroup className="form-group" key={field.name}>
            <S.TaskTitle>{field.label}</S.TaskTitle>
            <S.InputTitle
              {...field}
              className={errors?.[field.name] ? "input-error" : ""}
              placeholder={field.placeholder}
              {...register(field.name, field.validation)}
              readOnly={field.readOnly}
            />
            {errors?.[field.name]?.type === "required" && (
              <S.StyledError className="error-message">
                Título da tarefa é requerido
              </S.StyledError>
            )}
            {errors?.[field.name]?.type === "minLength" && (
              <S.StyledError className="error-message">
                Título da tarefa precisa ter no mínimo{" "}
                {field.validation?.minLength as number} caracteres
              </S.StyledError>
            )}
          </S.FormGroup>
        );

      case "textarea":
        return (
          <S.FormGroup className="form-group" key={field.name}>
            <S.DescriptionArea
              {...field}
              className={errors?.[field.name] ? "input-error" : ""}
              placeholder={field.placeholder}
              {...register(field.name, field.validation)}
              readOnly={field.readOnly}
            />
            {errors?.[field.name]?.type === "required" && (
              <S.StyledError className="error-message">
                Descrição é requerida
              </S.StyledError>
            )}
          </S.FormGroup>
        );

      case "select":
        return (
          <S.FormGroup className="form-group" key={field.name}>
            <S.SelectName>{field.label}</S.SelectName>
            <S.SelectOptions
              {...field}
              {...register(field.name, field.validation)}
              disabled={field.readOnly}
            >
              {Array.isArray(field.options)
                ? field.options.map(
                    (option: { value: string | number; label: string }) => (
                      <option value={option.value} key={option.value}>
                        {option.label}
                      </option>
                    )
                  )
                : undefined}
            </S.SelectOptions>
          </S.FormGroup>
        );

      default:
        return undefined;
    }
  };

  const fields = loadFields({ type, task, categories } as FieldsParams<
    typeof type
  >);
  const buttonText = type === "create" ? "Criar" : "Atualizar";

  return (
    <S.Form onSubmit={handleSubmit(onSubmit)}>
      <S.InputsContainer>{fields.map(renderField)}</S.InputsContainer>
      {type !== "view" && (
        <ButtonCreateTask
          key={"button"}
          buttonProps={{ className: "custom-button-class" }}
          buttonText={buttonText}
        />
      )}
    </S.Form>
  );
};

export default CreteUpdateOrViewForm;
