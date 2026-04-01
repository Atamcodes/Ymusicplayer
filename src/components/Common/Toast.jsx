import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';
import useUIStore from '../../stores/uiStore';
import styles from './Toast.module.css';

const ICONS = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

export default function Toast() {
  const { toasts, removeToast } = useUIStore();

  if (toasts.length === 0) return null;

  return (
    <div className={styles.toastContainer}>
      {toasts.map((toast) => {
        const Icon = ICONS[toast.type] || Info;
        return (
          <div
            key={toast.id}
            className={`${styles.toast} ${styles[toast.type] || ''}`}
          >
            <div className={styles.icon}>
              <Icon size={18} />
            </div>
            <span className={styles.message}>{toast.message}</span>
            <button className={styles.dismiss} onClick={() => removeToast(toast.id)}>
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
