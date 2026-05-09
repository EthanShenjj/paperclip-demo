/**
 * Server-side messages with i18n support
 * 
 * For now, we default to Chinese (zh-CN) as per the project's DEFAULT_LOCALE.
 * In the future, this can be extended to support dynamic locale selection.
 */

export const messages = {
  recovery: {
    automaticRetryContinuationInProgress: (failureSummary: string) =>
      `Paperclip 自动重试了这个已分配的 \`in_progress\` 任务的继续执行，但它仍然没有活跃的执行路径。${failureSummary} 将其移至 \`blocked\` 状态以便人工介入。`,
    
    automaticRetryDispatchTodo: (failureSummary: string) =>
      `Paperclip 自动重试了这个已分配的 \`todo\` 任务的调度，但它仍然没有活跃的执行路径。${failureSummary} 将其移至 \`blocked\` 状态以便人工介入。`,
    
    automaticRetryContinuationAfterDisappeared: (failureSummary: string) =>
      `Paperclip 在其活跃执行消失后自动重试了这个已分配的 \`in_progress\` 任务的继续执行，但它仍然没有活跃的执行路径。${failureSummary} 将其移至 \`blocked\` 状态以便人工介入。`,
    
    recoveryIssueWithOwner: (issueLink: string) =>
      [
        "",
        `- 恢复任务：${issueLink}`,
        "- 下一步操作：恢复任务的负责人应该恢复活跃的执行路径或记录手动解决方案，然后将恢复任务标记为完成。",
      ].join("\n"),
    
    recoveryIssueWithoutOwner: () =>
      [
        "",
        "- 恢复任务：未创建，因为 Paperclip 无法找到有可用预算的可调用管理者、创建者或执行负责人。",
        "- 下一步操作：看板操作员应该分配一个可调用的恢复负责人，修复代理/运行时状态，或记录有意的手动解决方案。",
      ].join("\n"),
    
    stoppedAutomaticRecovery: (issueLink: string, previousStatus: string, runLink: string) =>
      [
        "Paperclip 停止了此恢复任务的自动搁置工作恢复。",
        "",
        `- 恢复任务：${issueLink}`,
        `- 之前状态：\`${previousStatus}\``,
        `- 最新运行：${runLink}`,
      ].join("\n"),
    
    stoppedAutomaticRecoveryDetailed: (input: {
      issueLink: string;
      previousStatus: string;
      runLink: string;
      runStatus: string;
      retryReason: string;
      failureSummary: string;
    }) =>
      [
        "Paperclip 停止了此恢复任务的自动搁置工作恢复。",
        "",
        `- 恢复任务：${input.issueLink}`,
        `- 之前状态：\`${input.previousStatus}\``,
        `- 最新运行：${input.runLink}`,
        `- 最新运行状态：\`${input.runStatus}\``,
        `- 重试原因：\`${input.retryReason}\``,
        input.failureSummary ? `- 失败原因：${input.failureSummary.trim()}` : "- 失败原因：未记录",
        "- 保护措施：恢复任务不会创建嵌套的 `stranded_issue_recovery` 任务。",
        "",
        "下一步操作：当前恢复负责人应检查失败的运行证据，恢复活跃的执行路径或记录手动解决方案，然后将此恢复任务移出 `blocked` 状态。",
      ].join("\n"),
    
    strandedIssueRecoveryDescription: (input: {
      sourceIssue: string;
      previousStatus: string;
      runLink: string;
      runStatus: string;
      retryReason: string;
      failureSummary: string;
    }) =>
      [
        "Paperclip 已用尽对已分配任务的自动恢复尝试，并创建了此显式恢复任务。",
        "",
        "## 来源",
        "",
        `- 来源任务：${input.sourceIssue}`,
        `- 之前来源状态：\`${input.previousStatus}\``,
        `- 最新重试运行：${input.runLink}`,
        `- 最新重试状态：\`${input.runStatus}\``,
        `- 检测到的不变量：\`stranded_assigned_issue\``,
        `- 重试原因：\`${input.retryReason}\``,
        input.failureSummary ? `- 失败原因：${input.failureSummary.trim()}` : "- 失败原因：未记录",
        "",
        "## 负责人",
        "",
        "- 选定负责人：第一个有可用预算的可调用管理者/创建者/执行候选人。",
        "",
        "## 所需操作",
        "",
        "- 检查最新运行和来源任务状态。",
        "- 修复运行时/适配器问题，重新分配来源任务，或将来源任务转换为明确的手动审查状态。",
        "- 当来源任务有活跃的执行路径或已被有意解决时，将此恢复任务标记为完成。",
      ].join("\n"),
  },
};

// English versions (for reference or future locale switching)
export const messagesEn = {
  recovery: {
    automaticRetryContinuationInProgress: (failureSummary: string) =>
      `Paperclip automatically retried continuation for this assigned \`in_progress\` issue during terminal run recovery, but it still has no live execution path.${failureSummary} Moving it to \`blocked\` so it is visible for intervention.`,
    
    automaticRetryDispatchTodo: (failureSummary: string) =>
      `Paperclip automatically retried dispatch for this assigned \`todo\` issue during terminal run recovery, but it still has no live execution path.${failureSummary} Moving it to \`blocked\` so it is visible for intervention.`,
    
    automaticRetryContinuationAfterDisappeared: (failureSummary: string) =>
      `Paperclip automatically retried continuation for this assigned \`in_progress\` issue after its live execution disappeared, but it still has no live execution path.${failureSummary} Moving it to \`blocked\` so it is visible for intervention.`,
    
    recoveryIssueWithOwner: (issueLink: string) =>
      [
        "",
        `- Recovery issue: ${issueLink}`,
        "- Next action: the recovery owner should either restore a live execution path or record the manual resolution, then mark the recovery issue done.",
      ].join("\n"),
    
    recoveryIssueWithoutOwner: () =>
      [
        "",
        "- Recovery issue: none created because Paperclip could not find an invokable manager, creator, or executive owner with budget available.",
        "- Next action: a board operator should assign an invokable recovery owner, fix the agent/runtime state, or record an intentional manual resolution.",
      ].join("\n"),
    
    stoppedAutomaticRecovery: (issueLink: string, previousStatus: string, runLink: string) =>
      [
        "Paperclip stopped automatic stranded-work recovery for this recovery issue.",
        "",
        `- Recovery issue: ${issueLink}`,
        `- Previous status: \`${previousStatus}\``,
        `- Latest run: ${runLink}`,
      ].join("\n"),
  },
};
