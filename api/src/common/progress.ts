export interface ProgressInfo {
    totalTasks: number;
    completedTasks: number;
    progress: number;
}

export function calculateProgress(tasks: { done: boolean }[]): ProgressInfo {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((task) => task.done).length;
    const progress =
        totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    return { totalTasks, completedTasks, progress };
}

export function withProjectProgress<
    T extends { stages: { tasks: { done: boolean }[] }[] },
>(project: T) {
    const { stages, ...rest } = project;

    return { ...rest, ...calculateProgress(stages.flatMap((s) => s.tasks)) };
}

export function withStageProgress<T extends { tasks: { done: boolean }[] }>(
    stage: T,
) {
    const { tasks, ...rest } = stage;

    return { ...rest, ...calculateProgress(tasks) };
}