import { FiTrendingUp, FiShoppingCart, FiUsers, FiDollarSign } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from '../api/axios';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('/admin/dashboard');
        setStats(data);
        setLoading(false);
      } catch (err) {
        setError(err.response && err.response.data.message ? err.response.data.message : err.message);
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const statCards = stats ? [
    { 
      title: "Total Sales", 
      value: `₹${stats.totalSales.toFixed(2)}`, 
      change: "+12.5%", // This is a placeholder
      icon: <FiDollarSign className="text-2xl" />,
      color: "from-green-400 to-green-600",
      darkColor: "from-green-600 to-green-800"
    },
    { 
      title: "Orders", 
      value: stats.totalOrders, 
      change: "+8.2%", // This is a placeholder
      icon: <FiShoppingCart className="text-2xl" />,
      color: "from-blue-400 to-blue-600",
      darkColor: "from-blue-600 to-blue-800"
    },
    { 
      title: "Active Users", 
      value: stats.totalUsers, 
      change: "+5.7%", // This is a placeholder
      icon: <FiUsers className="text-2xl" />,
      color: "from-purple-400 to-purple-600",
      darkColor: "from-purple-600 to-purple-800"
    },
    {
      title: "Conversion Rate",
      value: "3.2%", // This is a placeholder
      change: "+1.1%", // This is a placeholder
      icon: <FiTrendingUp className="text-2xl" />,
      color: "from-amber-400 to-amber-600",
      darkColor: "from-amber-600 to-amber-800"
    }
  ] : [];

  console.log(stats);
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Dashboard Overview</h1>
      
      {loading ? (
        <p>Loading dashboard...</p>
      ) : error ? (
        <p className="text-red-500">Error: {error}</p>
      ) : (
        <>
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat) => (
              <div
                key={stat.title}
                className={`bg-gradient-to-br ${stat.color} dark:bg-gradient-to-br ${stat.darkColor} 
                  p-6 rounded-xl shadow-lg text-white transform transition-all duration-300 hover:scale-[1.02] 
                  hover:shadow-xl relative overflow-hidden`}
              >
                <div className="absolute top-4 right-4 opacity-20">
                  {stat.icon}
                </div>
                <div className="relative z-10">
                  <p className="text-sm font-medium opacity-80">{stat.title}</p>
                  <p className="text-3xl font-bold mt-1">{stat.value}</p>
                  <div className="flex items-center mt-3">
                    <span className="bg-white/20 px-2 py-1 rounded-md text-xs flex items-center">
                      <FiTrendingUp className="mr-1" />
                      {stat.change}
                    </span>
                    <span className="text-xs ml-2 opacity-80">vs last month</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Orders + Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Recent Orders Card */}
            <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Recent Orders</h2>
                <Link 
                  to="/orders"
                  className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {stats && stats.recentOrders && stats.recentOrders.map((order) => {
                  try {
                    return (
                      <div key={order._id} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition">
                        <div className="flex items-center">
                          <div className="bg-indigo-100 dark:bg-indigo-900 p-2 rounded-lg mr-3">
                            <FiShoppingCart className="text-indigo-600 dark:text-indigo-300" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-800 dark:text-white">Order #{order._id}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{order.orderItems ? order.orderItems.length : 0} items • ₹{order.totalPrice.toFixed(2)}</p>
                          </div>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${order.orderStatus === 'Completed' || order.orderStatus === 'Delivered' ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'}`}>
                          {order.orderStatus}
                        </span>
                      </div>
                    );
                  } catch (e) {
                    console.error(e, order);
                    return null;
                  }
                })}
              </div>
            </div>

            {/* Quick Actions Card */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                <Link 
                  to="/users"
                  className="bg-green-50 dark:bg-green-900/50 hover:bg-green-100 dark:hover:bg-green-900 p-3 rounded-lg flex flex-col items-center justify-center transition"
                >
                  <FiUsers className="text-green-600 dark:text-green-300 mb-2 text-xl" />
                  <span className="text-sm text-gray-800 dark:text-white">Add User</span>
                </Link>
                
                <Link 
                  to="/reports"
                  className="bg-amber-50 dark:bg-amber-900/50 hover:bg-amber-100 dark:hover:bg-amber-900 p-3 rounded-lg flex flex-col items-center justify-center transition"
                >
                  <FiTrendingUp className="text-amber-600 dark:text-amber-300 mb-2 text-xl" />
                  <span className="text-sm text-gray-800 dark:text-white">Reports</span>
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}