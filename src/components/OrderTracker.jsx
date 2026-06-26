const statusSteps = [
  { key: 'placed', label: 'Order Placed' },
  { key: 'preparing', label: 'Preparing' },
  { key: 'out_for_delivery', label: 'Out for Delivery' },
  { key: 'delivered', label: 'Delivered' },
];

const OrderTracker = ({ status }) => {
  if (status === 'cancelled') {
    return (
      <div className="tracker--cancelled">
        <p>This order was cancelled</p>
      </div>
    );
  }

  const currentIndex = statusSteps.findIndex((step) => step.key === status);

  return (
    <div className="tracker">
      {statusSteps.map((step, index) => {
        const isComplete = index <= currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <div key={step.key} className="tracker__step">
            <div className={`tracker__dot ${isComplete ? 'tracker__dot--complete' : ''} ${isCurrent ? 'tracker__dot--current' : ''}`}>
              {isComplete ? '✓' : index + 1}
            </div>
            <span className={`tracker__label ${isComplete ? 'tracker__label--complete' : ''}`}>
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default OrderTracker;