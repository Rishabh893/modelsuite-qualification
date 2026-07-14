import { claimTask } from '../../api/talent';
import { formatTaskDate, getTaskDeadlineState } from '../../utils/taskDeadline';

const STATUS_CLASS = {
  Open: 'status-badge-Open',
  Claimed: 'status-badge-Claimed',
  Submitted: 'status-badge-Submitted',
  Approved: 'status-badge-Approved',
  Rejected: 'status-badge-Rejected',
};

const TaskCard = ({ task, showClaimButton = false, onClaimed }) => {
  const deadlineState = getTaskDeadlineState(task.dueDate);

  const handleClaim = async () => {
    try {
      await claimTask(task._id);
      if (onClaimed) onClaimed();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to claim task');
    }
  };

  return (
    <div className="bg-bg-card border border-border rounded-xl p-5 flex min-w-0 flex-col gap-3 overflow-hidden hover:border-border-light hover:-translate-y-0.5 transition-all cursor-default">
      <div className="flex min-w-0 items-start justify-between gap-2.5">
        <p className="min-w-0 truncate text-[15px] font-semibold text-text-primary leading-snug" title={task.title || 'Untitled Task'}>
          {task.title || 'Untitled Task'}
        </p>
        {task.status && (
          <span className={`shrink-0 inline-block px-2.5 py-[3px] rounded-full text-[11px] font-semibold tracking-[0.3px] ${STATUS_CLASS[task.status] || ''}`}>
            {task.status}
          </span>
        )}
      </div>

      {task.description && (
        <p className="task-description-clamp text-[13px] text-text-muted leading-relaxed" title={task.description}>
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between flex-wrap gap-2 mt-auto">
        <div className="flex items-center flex-wrap gap-2">
          <span className={`text-[12px] ${deadlineState?.tone === 'overdue' ? 'text-[#FCA5A5]' : deadlineState?.tone === 'due-soon' ? 'text-[#FCD34D]' : 'text-text-faint'}`}>
            {task.dueDate ? `Due: ${formatTaskDate(task.dueDate)}` : 'No due date'}
          </span>
          {deadlineState && (
            <span className={`deadline-badge deadline-badge-${deadlineState.tone}`}>
              {deadlineState.label}
            </span>
          )}
        </div>
        {task.createdBy?.name && (
          <span className="text-[12px] text-text-faint">By {task.createdBy.name}</span>
        )}
      </div>

      {showClaimButton && (
        <button
          onClick={handleClaim}
          className="w-full py-2.5 rounded-lg border-none text-[13px] font-semibold text-white cursor-pointer btn-gradient font-sans mt-1"
        >
          Claim Task {'->'}
        </button>
      )}
    </div>
  );
};

export default TaskCard;
