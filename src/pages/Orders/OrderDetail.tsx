// src/pages/Orders/OrderDetail.tsx

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowLeft,
  Clock,
  Truck,
  CheckCircle,
  XCircle,
  Package,
} from "lucide-react";
import { RootState } from "../../store";
import { updateOrderStatus } from "../../store/slices/ordersSlice";
import { showToast } from "../../store/slices/toastSlice";
import { ConfirmDialog, LoadingSpinner } from "../../components/common";
import { OrderStatus } from "../../types/models";

const OrderDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { orders } = useSelector((state: RootState) => state.orders);

  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingStatus, setPendingStatus] = useState<OrderStatus | null>(null);

  const order = orders.find((o) => o.id === id);

  useEffect(() => {
    if (!order) {
      navigate("/orders");
    }
  }, [order, navigate]);

  if (!order) {
    return <LoadingSpinner size="lg" />;
  }

  const handleStatusChange = (newStatus: OrderStatus) => {
    setPendingStatus(newStatus);
    setShowConfirmDialog(true);
  };

  const confirmStatusChange = () => {
    if (pendingStatus && id) {
      dispatch(updateOrderStatus({ id, status: pendingStatus }) as any);
      dispatch(
        showToast({
          message: `Order status updated to ${pendingStatus}`,
          type: "success",
        })
      );
    }
  };

  const getStatusIcon = (status: OrderStatus) => {
    const icons = {
      pending: <Clock className="text-yellow-600" />,
      processing: <Package className="text-blue-600" />,
      shipped: <Truck className="text-purple-600" />,
      delivered: <CheckCircle className="text-green-600" />,
      cancelled: <XCircle className="text-red-600" />,
    };
    return icons[status];
  };

  const getAvailableActions = () => {
    switch (order.status) {
      case "pending":
        return [
          {
            label: "Start Processing",
            status: "processing" as OrderStatus,
            color: "blue",
          },
          {
            label: "Cancel Order",
            status: "cancelled" as OrderStatus,
            color: "red",
          },
        ];
      case "processing":
        return [
          {
            label: "Mark as Shipped",
            status: "shipped" as OrderStatus,
            color: "purple",
          },
          {
            label: "Cancel Order",
            status: "cancelled" as OrderStatus,
            color: "red",
          },
        ];
      case "shipped":
        return [
          {
            label: "Mark as Delivered",
            status: "delivered" as OrderStatus,
            color: "green",
          },
        ];
      default:
        return [];
    }
  };

  const timeline = [
    { status: "pending", label: "Order Placed", active: true },
    {
      status: "processing",
      label: "Processing",
      active: ["processing", "shipped", "delivered"].includes(order.status),
    },
    {
      status: "shipped",
      label: "Shipped",
      active: ["shipped", "delivered"].includes(order.status),
    },
    {
      status: "delivered",
      label: "Delivered",
      active: order.status === "delivered",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/orders")}
          className="p-2 hover:bg-gray-100 rounded transition"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold text-gray-800">Order Details</h1>
      </div>

      {/* Order Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{order.id}</h2>
            <p className="text-gray-600">
              Placed on {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {getStatusIcon(order.status)}
            <span className="text-lg font-semibold capitalize">
              {order.status}
            </span>
          </div>
        </div>
      </div>

      {/* Status Timeline */}
      {order.status !== "cancelled" && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-6">Order Status</h3>
          <div className="flex items-center justify-between">
            {timeline.map((step, index) => (
              <React.Fragment key={step.status}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      step.active
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {getStatusIcon(step.status as OrderStatus)}
                  </div>
                  <p
                    className={`mt-2 text-sm ${
                      step.active ? "font-semibold" : "text-gray-500"
                    }`}
                  >
                    {step.label}
                  </p>
                </div>
                {index < timeline.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      step.active ? "bg-blue-600" : "bg-gray-200"
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      {getAvailableActions().length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Actions</h3>
          <div className="flex flex-wrap gap-3">
            {getAvailableActions().map((action) => (
              <button
                key={action.status}
                onClick={() => handleStatusChange(action.status)}
                className={`px-4 py-2 rounded-lg text-white transition ${
                  action.color === "blue"
                    ? "bg-blue-600 hover:bg-blue-700"
                    : action.color === "purple"
                    ? "bg-purple-600 hover:bg-purple-700"
                    : action.color === "green"
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer & Shipping Info */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Customer Information</h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Email</p>
              <p className="font-semibold">{order.contact.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Shipping Address</p>
              <p className="font-semibold">
                {order.shippingAddress.firstName}{" "}
                {order.shippingAddress.lastName}
              </p>
              <p>{order.shippingAddress.address}</p>
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                {order.shippingAddress.zipcode}
              </p>
              <p>{order.shippingAddress.country}</p>
              <p className="mt-2">{order.shippingAddress.phoneNumber}</p>
            </div>
          </div>
        </div>

        {/* Payment Info */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Payment Information</h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Payment Method</p>
              <p className="font-semibold">{order.paymentMethod}</p>
            </div>
            <div className="border-t pt-3 space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">
                  ${order.subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">
                  ${order.shipping.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-semibold">${order.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t pt-2">
                <span>Total</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Order Items</h3>
        <div className="space-y-4">
          {order.items.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center border-b pb-4"
            >
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-gray-600">
                  Product ID: {item.productId}
                </p>
                <p className="text-sm text-gray-600">
                  Quantity: {item.quantity}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                <p className="text-sm text-gray-600">
                  ${item.price.toFixed(2)} each
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => setShowConfirmDialog(false)}
        onConfirm={confirmStatusChange}
        title="Confirm Status Change"
        message={`Are you sure you want to change the order status to "${pendingStatus}"?`}
        confirmText="Confirm"
        type={pendingStatus === "cancelled" ? "danger" : "info"}
      />
    </div>
  );
};

export default OrderDetail;
