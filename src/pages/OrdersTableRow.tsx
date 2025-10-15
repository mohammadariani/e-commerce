/////create by mohammad ariani asl///

const OrdersTableRow = ({ order }) => {
  const getPaymentStatusClasses = (status) => {
    switch (status) {
      case 'پرداخت شده':
        return 'bg-green-600 text-white';
      case 'پرداخت نشده':
        return 'bg-[var(--color-notSent-button)] text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getShippingStatusClasses = (status) => {
    switch (status) {
      case 'در حال ارسال':
        return 'bg-[var(--color-sending-button)] text-white';
      case 'ارسال شده':
        return 'bg-[var(--color-success-button)] text-white';
      case 'ارسال نشده':
        return 'bg-[var(--color-notSent-button)] text-white ';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  return (
    <tr
      className=" border-[var(--color-table-border)] transition-colors 
                   hover:bg-[var(--color-gray-card)] dark:hover:bg-gray-700"
    >
      <td className="py-4 px-2">
        <img
          src={order.image}
          alt={order.name}
          className="w-12 h-12 object-cover rounded mx-auto "
        />
      </td>

      <td className="py-4 px-2 text-sm font-medium text-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
        {order.name}
      </td>

      <td className="py-4 px-2 text-sm text-[var(--color-bg-dark)] dark:text-[var(--color-white)] ">
        {order.date}
      </td>

      <td className="py-4 px-2 text-sm font-semibold text-[var(--color-bg-dark)] dark:text-[var(--color-white)]">
        ${order.price}
      </td>

      <td className="py-4 px-2">
        <span
          className={` px-3 py-1 text-xs rounded-full inline-block font-medium ${getPaymentStatusClasses(
            order.paymentStatus
          )}`}
        >
          {order.paymentStatus}
        </span>
      </td>

      <td className="py-4 px-2">
        <span
          className={`px-3 py-1 text-xs rounded-full inline-block font-medium ${getShippingStatusClasses(
            order.shippingStatus
          )}`}
        >
          {order.shippingStatus}
        </span>
      </td>

      <td className="py-4 px-2">
        <button className="bg-primary bg-[var(--color-pink-secondry)] hover:bg-[var(--button-primary)] hover:cursor-pointer text-[var(--color-white)] dark:text-[var(--color-white)] text-xs font-semibold py-1 px-3 rounded-full transition-colors">
          جزئیات
        </button>
      </td>
    </tr>
  );
};

export default OrdersTableRow;
