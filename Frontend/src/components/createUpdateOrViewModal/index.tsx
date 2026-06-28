import { Task } from "@/types";
import CreteUpdateOrViewForm, { FormType } from "../creteUpdateOrViewForm";
import { useTasks } from "@/providers/task/TaskContext";
import Modal from "../modal";

interface CreateUpdateOrViewModalProps {
  onClose: () => void;
  isOpen: boolean;
  type: FormType;
}

type Props<T extends FormType> = CreateUpdateOrViewModalProps & {
  task: T extends "create" ? undefined : Task;
};

const CreateUpdateOrViewModal = <T extends FormType>({
  onClose,
  isOpen,
  task,
  type,
}: Props<T>) => {
  const { addTask, updateTask } = useTasks();
  const onSubmit = {
    create: (data: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
      addTask(data);
      return onClose();
    },
    update: (data: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
      console.log({...data, id: task?.id});
      updateTask({...data, id: task?.id})
       return onClose();
    },
    view: () => {
      return onClose();
    },
  }
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <CreteUpdateOrViewForm task={task} type={type} onSubmit={onSubmit[type]} />
    </Modal>
  );
};

export default CreateUpdateOrViewModal;
