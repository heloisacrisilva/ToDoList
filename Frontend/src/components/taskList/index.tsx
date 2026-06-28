import React, { useEffect } from "react";
import TaskItem from "../taskItem";
import * as S from "./styled";
import { useTasks } from "@/providers/task/TaskContext";
import { useToggle } from "@/hooks/useToggle";
import { ThreeDots } from "react-loader-spinner";
import { useTheme } from "styled-components";

const Loading = () => {
  const { palette } = useTheme();

  return (
    <S.LoaderContainer>
      <ThreeDots
        visible={true}
        height="80"
        width="80"
        color={palette.loader}
        ariaLabel="three-dots-loading"
        wrapperStyle={{}}
        wrapperClass="Dots"
      />
    </S.LoaderContainer>
  );
};

const EmptyList = () => (
  <S.ImageContainer>
    <S.Text>Sem tarefas no momento</S.Text>
    <S.NoTasksImage src="/assets/noTasks.svg" alt="Sem tarefas no momento" />
  </S.ImageContainer>
);

const TaskList = () => {
  const { tasks, deleteTask } = useTasks();
  const { isOpen: isLoading, close: finishLoading } = useToggle(true);

  useEffect(() => {
    if (tasks.length) {
      finishLoading();
    }
  }, [tasks, finishLoading]);
  setInterval(finishLoading, 3000);

  const handleDeleteClick = (taskId: string) => {
    deleteTask(taskId);
  };

  return (
    <S.TaskList>
      {isLoading ? (
        <Loading />
      ) : tasks.length ? (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            handleDeleteClick={handleDeleteClick}
          />
        ))
      ) : (
        <EmptyList />
      )}
    </S.TaskList>
  );
};

export default TaskList;
