import styles from './EmptyState.module.css';

export default function EmptyState({ icon: Icon, title, description, action, onAction }) {
  return (
    <div className={styles.container}>
      {Icon && (
        <div className={styles.icon}>
          <Icon size={36} />
        </div>
      )}
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}
      {action && onAction && (
        <button className={styles.action} onClick={onAction}>
          {action}
        </button>
      )}
    </div>
  );
}
