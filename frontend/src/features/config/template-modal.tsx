import { TextInput } from "@/components/text-input";
import { ConfigTomlDto, TemplateItemDto } from "@/lib/bindings";
import { createStore, StoreSetter } from "solid-js";
import { Portal } from "@solidjs/web";

type TemplateModalProps = {
  store: ConfigTomlDto;
  setStore: StoreSetter<ConfigTomlDto>;
};

const defaultTemplate: TemplateItemDto = {
  key: "",
  input_path: "",
  output_path: null,
  pre_hook: "",
  post_hook: "",
};

export function TemplateModal(props: TemplateModalProps) {
  let modalRef: HTMLDialogElement | undefined;

  const [draft, setDraft] = createStore<TemplateItemDto>({
    ...defaultTemplate,
  });

  const handleSubmit = (e: Event) => {
    e.preventDefault();
    if (!draft.key || !draft.input_path) return;
    props.setStore((d) => {
      d.templates.push({ ...draft });
    });
    setDraft((d) => {
      Object.assign(d, defaultTemplate);
    });
    modalRef?.close();
  };

  return (
    <>
      <button class="btn" type="button" onClick={() => modalRef?.showModal()}>
        Add template
      </button>

      <Portal>
        <dialog ref={(e) => (modalRef = e)} class="modal">
          <div class="modal-box">
            <h2 class="text-lg font-bold">New template</h2>

            <form class="py-4" onSubmit={handleSubmit}>
              <fieldset class="fieldset">
                <TextInput
                  label="Name"
                  name="key"
                  value={draft.key}
                  onInput={(e) =>
                    setDraft((d) => {
                      d.key = e.currentTarget.value;
                    })
                  }
                  required
                />
                <TextInput
                  label="Input path"
                  name="input_path"
                  value={draft.input_path}
                  onInput={(e) =>
                    setDraft((d) => {
                      d.input_path = e.currentTarget.value;
                    })
                  }
                  required
                />
                <TextInput
                  label="Output path"
                  name="output_path"
                  value={draft.output_path ?? ""}
                  onInput={(e) =>
                    setDraft((d) => {
                      d.output_path = e.currentTarget.value || null;
                    })
                  }
                />
                <TextInput
                  label="Pre hook"
                  name="pre_hook"
                  value={draft.pre_hook ?? ""}
                  onInput={(e) =>
                    setDraft((d) => {
                      d.pre_hook = e.currentTarget.value;
                    })
                  }
                />
                <TextInput
                  label="Post hook"
                  name="post_hook"
                  value={draft.post_hook ?? ""}
                  onInput={(e) =>
                    setDraft((d) => {
                      d.post_hook = e.currentTarget.value;
                    })
                  }
                />
              </fieldset>

              <div class="modal-action">
                <button class="btn btn-primary" type="submit">
                  Add template
                </button>

                <button
                  class="btn"
                  type="button"
                  onClick={() => modalRef?.close()}
                >
                  Close
                </button>
              </div>
            </form>
          </div>

          <form method="dialog" class="modal-backdrop">
            <button>close</button>
          </form>
        </dialog>
      </Portal>
    </>
  );
}
