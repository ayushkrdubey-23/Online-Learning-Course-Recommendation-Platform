export const EmptyState = ({
  title = 'No data available',
  description = '',
  className = '',
  icon = '📭',
  action,
  actionLabel,
}) => (
  <div className={`flex flex-col items-center justify-center text-center py-16 ${className}`}>
    <div className="text-4xl mb-4">{icon}</div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
    {description && <p className="text-gray-500 mb-6 max-w-xs">{description}</p>}
    {action && actionLabel && (
      <Button variant="primary" onClick={action}>
        {actionLabel}
      </Button>
    )}
  </div>
)
