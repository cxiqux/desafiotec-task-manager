import type { TaskStatus } from '@/types/task';
import { STATUS_LABELS } from '../taskStatus';
import styles from './StatusBadge.module.css';

export function StatusBadge({ status }: { status: TaskStatus }) {
  return <span className={`${styles.badge} ${styles[status]}`}>{STATUS_LABELS[status]}</span>;
}
