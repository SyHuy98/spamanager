const Booking = require('../models/Booking');
const Customer = require('../models/Customer');
const Service = require('../models/Service');
const Inventory = require('../models/Inventory');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
exports.getDashboardStats = async (req, res) => {
  try {
    const { period = 'today' } = req.query;

    let startDate, endDate;
    const now = new Date();

    switch (period) {
      case 'today':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        break;
      case 'week':
        const weekStart = now.getDate() - now.getDay();
        startDate = new Date(now.getFullYear(), now.getMonth(), weekStart);
        endDate = new Date();
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        endDate = new Date();
        break;
      case 'year':
        startDate = new Date(now.getFullYear(), 0, 1);
        endDate = new Date();
        break;
      default:
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    }

    // Get completed bookings in period
    const completedBookings = await Booking.find({
      date: { $gte: startDate, $lt: endDate },
      status: 'completed'
    }).populate('service');

    // Calculate revenue
    let revenue = 0;
    completedBookings.forEach(booking => {
      if (booking.service && booking.packageType) {
        if (booking.packageType === '5session') {
          revenue += booking.service.price5Session / 5;
        } else if (booking.packageType === '2year') {
          revenue += booking.service.price2Year / 12; // Estimate per session
        } else if (booking.packageType === 'lifetime') {
          revenue += booking.service.priceLifetime / 20; // Estimate per session
        }
      }
    });

    // Get new customers in period
    const newCustomers = await Customer.countDocuments({
      dateJoined: { $gte: startDate, $lt: endDate }
    });

    // Get total bookings in period
    const totalBookings = await Booking.countDocuments({
      date: { $gte: startDate, $lt: endDate }
    });

    // Get booking status breakdown
    const pendingBookings = await Booking.countDocuments({
      date: { $gte: startDate, $lt: endDate },
      status: 'pending'
    });

    const cancelledBookings = await Booking.countDocuments({
      date: { $gte: startDate, $lt: endDate },
      status: 'cancelled'
    });

    // Get most popular services
    const serviceStats = {};
    completedBookings.forEach(booking => {
      if (booking.service) {
        const serviceId = booking.service._id.toString();
        if (!serviceStats[serviceId]) {
          serviceStats[serviceId] = {
            service: booking.service,
            count: 0
          };
        }
        serviceStats[serviceId].count++;
      }
    });

    const topServices = Object.values(serviceStats)
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
      .map(stat => ({
        name: stat.service.name,
        area: stat.service.area,
        count: stat.count
      }));

    // Get low stock items
    const allInventory = await Inventory.find();
    const lowStockItems = allInventory.filter(item => item.needsReorder);

    // Calculate conversion rate (completed vs total bookings)
    const conversionRate = totalBookings > 0
      ? ((completedBookings.length / totalBookings) * 100).toFixed(2)
      : 0;

    res.status(200).json({
      success: true,
      data: {
        revenue: Math.round(revenue),
        newCustomers,
        totalBookings,
        completedBookings: completedBookings.length,
        pendingBookings,
        cancelledBookings,
        conversionRate: parseFloat(conversionRate),
        topServices,
        lowStockCount: lowStockItems.length,
        period
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get revenue chart data
// @route   GET /api/dashboard/revenue-chart
// @access  Private
exports.getRevenueChart = async (req, res) => {
  try {
    const { period = 'week' } = req.query;
    const now = new Date();
    let chartData = [];

    if (period === 'week') {
      // Get last 7 days
      for (let i = 6; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        const startDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const endDate = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);

        const bookings = await Booking.find({
          date: { $gte: startDate, $lt: endDate },
          status: 'completed'
        }).populate('service');

        let revenue = 0;
        bookings.forEach(booking => {
          if (booking.service && booking.packageType) {
            if (booking.packageType === '5session') {
              revenue += booking.service.price5Session / 5;
            } else if (booking.packageType === '2year') {
              revenue += booking.service.price2Year / 12;
            } else if (booking.packageType === 'lifetime') {
              revenue += booking.service.priceLifetime / 20;
            }
          }
        });

        chartData.push({
          date: startDate.toISOString().split('T')[0],
          revenue: Math.round(revenue),
          bookings: bookings.length
        });
      }
    } else if (period === 'month') {
      // Get last 30 days
      for (let i = 29; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        const startDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const endDate = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);

        const bookings = await Booking.find({
          date: { $gte: startDate, $lt: endDate },
          status: 'completed'
        }).populate('service');

        let revenue = 0;
        bookings.forEach(booking => {
          if (booking.service && booking.packageType) {
            if (booking.packageType === '5session') {
              revenue += booking.service.price5Session / 5;
            } else if (booking.packageType === '2year') {
              revenue += booking.service.price2Year / 12;
            } else if (booking.packageType === 'lifetime') {
              revenue += booking.service.priceLifetime / 20;
            }
          }
        });

        chartData.push({
          date: startDate.toISOString().split('T')[0],
          revenue: Math.round(revenue),
          bookings: bookings.length
        });
      }
    }

    res.status(200).json({
      success: true,
      data: chartData
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};
