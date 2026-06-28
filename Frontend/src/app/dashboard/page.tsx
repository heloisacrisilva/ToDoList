"use client";

import * as S from "./styled";

import HeaderPrincipal from "@/components/dashboard-main/header";
import Menu from "@/components/menu";
import ButtonAddTask from "@/components/dashboard-main/buttonAddTask";
import { useToggle } from "@/hooks/useToggle";
import TaskList from "@/components/taskList";
import { useTasks } from "@/providers/task/TaskContext";
import CreateUpdateOrViewModal from "@/components/createUpdateOrViewModal";

const Dashboard: React.FC = () => {
  const { isOpen, close, open } = useToggle();
  const { tasks } = useTasks();

  return (
    <>
      <CreateUpdateOrViewModal
        onClose={close}
        isOpen={isOpen}
        type="create"
        task={undefined}
      />
      <S.Background>
          <Menu />
        <S.Main>
          <HeaderPrincipal taskCount={tasks.length} />
          <S.DashboardBody>
            <ButtonAddTask onClick={open} />
            <TaskList />
          </S.DashboardBody>
        </S.Main>
      </S.Background>
    </>
  );
};

export default Dashboard;
