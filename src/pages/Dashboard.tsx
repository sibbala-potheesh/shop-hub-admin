// src/pages/Dashboard.tsx

import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { DollarSign, ShoppingCart, Package, TrendingUp } from "lucide-react";
import { RootState } from "../store";
import { fetchOrders } from "../store/slices/ordersSlice";
import { fetchProducts } from "../store/slices/productsSlice";
import { LoadingSpinner } from "../components/common";

const Dashboard: React.FC = () => {
  const dispatch = useDispatch();
  const { orders, loading: ordersLoading } = useSelector(
    (state: RootState) => state.orders
  );
  const { products, loading: productsLoading } = useSelector(
    (state: RootState) => state.products
  );

  useEffect(() => {
    dispatch(fetchOrders() as any);
    dispatch(fetchProducts() as any);
  }, [dispatch]);

  const metrics = useMemo(() => {
    const totalOrders = orders.length;
    const pendingOrders = orders.filter((o) => o.status === "pending").length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    const lowStockProducts = products.filter((p) => p.stock < 20).length;

    return {
      totalOrders,
      pendingOrders,
      totalRevenue,
      avgOrderValue,
      lowStockProducts,
    };
  }, [orders, products]);

  const ordersByStatus = useMemo(() => {
    const statusCounts = orders.reduce((acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(statusCounts).map(([name, value]) => ({
      name,
      value,
    }));
  }, [orders]);

  const revenueData = useMemo(() => {
    const last30Days = Array.from({ length: 30 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (29 - i));
      return date.toISOString().split("T")[0];
    });

    return last30Days.map((date) => {
      const dayOrders = orders.filter((o) => o.createdAt.startsWith(date));
      const revenue = dayOrders.reduce((sum, o) => sum + o.total, 0);
      return {
        date: date.slice(5),
        revenue: Number(revenue.toFixed(2)),
      };
    });
  }, [orders]);

  const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

  if (ordersLoading || productsLoading) {
    return <LoadingSpinner size="lg" />;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Orders"
          value={metrics.totalOrders}
          icon={<ShoppingCart className="text-blue-600" />}
          color="blue"
        />
        <MetricCard
          title="Pending Orders"
          value={metrics.pendingOrders}
          icon={<ShoppingCart className="text-yellow-600" />}
          color="yellow"
        />
        <MetricCard
          title="Total Revenue"
          value={`$${metrics.totalRevenue.toFixed(2)}`}
          icon={<DollarSign className="text-green-600" />}
          color="green"
        />
        <MetricCard
          title="Avg Order Value"
          value={`$${metrics.avgOrderValue.toFixed(2)}`}
          icon={<TrendingUp className="text-purple-600" />}
          color="purple"
        />
      </div>

      {/* Low Stock Alert */}
      {metrics.lowStockProducts > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center gap-3">
          <Package className="text-yellow-600" size={24} />
          <div>
            <h3 className="font-semibold text-yellow-800">Low Stock Alert</h3>
            <p className="text-yellow-700 text-sm">
              {metrics.lowStockProducts} product
              {metrics.lowStockProducts > 1 ? "s" : ""} with low stock (below 20
              units)
            </p>
          </div>
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders by Status */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Orders by Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={ordersByStatus}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({
                  name,
                  percent,
                }: {
                  name?: string;
                  percent?: number;
                }) =>
                  `${name ?? "Unknown"}: ${((percent ?? 0) * 100).toFixed(0)}%`
                }
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {ordersByStatus.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Last 30 Days */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Revenue (Last 30 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3B82F6"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Orders Bar Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">
          Orders by Status (Detailed)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={ordersByStatus}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#3B82F6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const MetricCard: React.FC<{
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}> = ({ title, value, icon, color }) => {
  const colorClasses = {
    blue: "bg-blue-50",
    yellow: "bg-yellow-50",
    green: "bg-green-50",
    purple: "bg-purple-50",
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
        <div
          className={`p-3 rounded-lg ${
            colorClasses[color as keyof typeof colorClasses]
          }`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
