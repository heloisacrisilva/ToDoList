import React from "react";
import * as S from "./styled";
import Checkbox from "../checkboxTask";
import TagCategory from "../tagCategory";
import TagPriority from "../tagPriority";
import { useToggle } from "@/hooks/useToggle";
import MenuDetails from "../menuOptions";
import { useTasks } from "@/providers/task/TaskContext";
import { Status, Task } from "@/types";
import CreateUpdateOrViewModal from "@/components/createUpdateOrViewModal";


interface TaskItemProps {
  task: Task;
  handleDeleteClick: (taskId: string) => void;
}

const TaskItem = ({ task, handleDeleteClick }: TaskItemProps) => {
  const { isOpen: isChecked, toggle } = useToggle(task.status === "completed");
  const { isOpen: editIsOpen, close: editClose, open: editOpen } = useToggle();
  const { isOpen: viewIsOpen, close: viewClose, open: viewOpen } = useToggle();
  const { updateTaskStatus } = useTasks();

  const handleToogleStatus = () => {
    const status: Status = isChecked ? "pending" : "completed";
    updateTaskStatus(task.id, status);
    toggle();
  };

  const handleDelete = () => {
    handleDeleteClick(task.id);
  };

  return (
    <>
      <CreateUpdateOrViewModal isOpen={viewIsOpen} onClose={viewClose} task={task} type="view" /> 
      <CreateUpdateOrViewModal isOpen={editIsOpen} onClose={editClose} task={task} type="update" /> 
      <S.TaskItemContainer>
        <S.TaskItemSubContainer>
          <S.CheckboxContainer>
            <Checkbox onChange={handleToogleStatus} checked={isChecked} />
          </S.CheckboxContainer>
          <S.TaskInfosContainer>
            <S.ContainerTitle>
              <S.TaskTitle className={isChecked ? "check" : ""}>
                {task.title}
              </S.TaskTitle>
            </S.ContainerTitle>
            <S.ContainerTags>
              <TagCategory type={task.category} />
              <S.Split />
              <TagPriority type={task.priority} />
            </S.ContainerTags>
          </S.TaskInfosContainer>
        </S.TaskItemSubContainer>
        <MenuDetails
          onView={viewOpen} 
          onEdit={editOpen}
          onDelete={handleDelete}
        />
      </S.TaskItemContainer>
    </>
  );
};

export default TaskItem;
