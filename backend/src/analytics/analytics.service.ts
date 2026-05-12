import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { subDays, startOfDay } from 'date-fns';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

async getSuperAdminAnalytics(range: string) {
  const now = new Date();

  let days = 7;
  if (range === "30d") days = 30;
  if (range === "month") {
    days = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  }

  const startDate = new Date();
  startDate.setDate(now.getDate() - days);

  const prevStartDate = new Date(startDate);
  prevStartDate.setDate(startDate.getDate() - days);

  // ==============================
  // BASIC COUNTS
  // ==============================

  const restaurants = await this.prisma.restaurant.count();
  const admins = await this.prisma.user.count({
    where: { role: "RESTAURANT_ADMIN" },
  });
  const tables = await this.prisma.table.count();
  const items = await this.prisma.menuItem.count();
  const orders = await this.prisma.order.count();

  // ==============================
  // RANGE ORDERS
  // ==============================

  const ordersInRange = await this.prisma.order.findMany({
    where: { createdAt: { gte: startDate } },
    include: {
      items: {
        include: { menuItem: true },
      },
      table: {
        include: { restaurant: true },
      },
    },
  });

  const prevOrders = await this.prisma.order.findMany({
    where: {
      createdAt: {
        gte: prevStartDate,
        lt: startDate,
      },
    },
    include: {
      items: {
        include: { menuItem: true },
      },
    },
  });

  // ==============================
  // REVENUE CALCULATION
  // ==============================

  const calculateRevenue = (orders: any[]) => {
    return orders.reduce((sum, order) => {
      return (
        sum +
        order.items.reduce(
          (itemSum: number, item: any) =>
            itemSum + item.menuItem.price * item.quantity,
          0
        )
      );
    }, 0);
  };

  const revenueToday = calculateRevenue(ordersInRange);
  const revenuePrev = calculateRevenue(prevOrders);

  // ==============================
  // GROWTH %
  // ==============================

  const ordersGrowthPercent =
    prevOrders.length === 0
      ? 100
      : ((ordersInRange.length - prevOrders.length) /
          prevOrders.length) *
        100;

  const revenueGrowthPercent =
    revenuePrev === 0
      ? 100
      : ((revenueToday - revenuePrev) / revenuePrev) * 100;

  // ==============================
  // RESTAURANT PERFORMANCE
  // ==============================

  const performanceMap: Record<
    string,
    { name: string; orders: number; revenue: number }
  > = {};

  ordersInRange.forEach((order) => {
    const restaurant = order.table.restaurant;

    if (!performanceMap[restaurant.id]) {
      performanceMap[restaurant.id] = {
        name: restaurant.name,
        orders: 0,
        revenue: 0,
      };
    }

    performanceMap[restaurant.id].orders += 1;
    performanceMap[restaurant.id].revenue +=
      order.items.reduce(
        (sum: number, item: any) =>
          sum + item.menuItem.price * item.quantity,
        0
      );
  });

  const restaurantPerformance = Object.entries(performanceMap).map(
    ([id, data]) => ({
      id,
      ...data,
    })
  );

  // ==============================
  // TOP ITEMS
  // ==============================

  const itemMap: Record<
    string,
    { name: string; count: number; revenue: number }
  > = {};

  ordersInRange.forEach((order) => {
    order.items.forEach((item: any) => {
      const name = item.menuItem.name;

      if (!itemMap[name]) {
        itemMap[name] = { name, count: 0, revenue: 0 };
      }

      itemMap[name].count += item.quantity;
      itemMap[name].revenue +=
        item.menuItem.price * item.quantity;
    });
  });

  const topItems = Object.values(itemMap)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  // ==============================
  // RECENT ORDERS
  // ==============================

  const recentOrders = ordersInRange
    .slice(0, 10)
    .map((order) => ({
      id: order.id,
      restaurant: order.table.restaurant.name,
      table: order.table.tableNumber,
      status: order.status,
      createdAt: order.createdAt,
      amount: order.items.reduce(
        (sum: number, item: any) =>
          sum + item.menuItem.price * item.quantity,
        0
      ),
    }));

  return {
    kpis: {
      restaurants,
      admins,
      tables,
      items,
      orders,
      ordersToday: ordersInRange.length,
      revenue: revenueToday,
      revenueToday,
    },

    restaurantPerformance,
    topItems,

    growth: {
      ordersGrowthPercent: Number(
        ordersGrowthPercent.toFixed(2)
      ),
      revenueGrowthPercent: Number(
        revenueGrowthPercent.toFixed(2)
      ),
    },

    recentOrders,
  };
}

  private getDaysFromRange(range: string): number {
    switch (range) {
      case '30d':
        return 30;
      case 'month':
        return 30;
      default:
        return 7;
    }
  }

  private calculateRevenue(orders: any[]): number {
    return orders.reduce((total, order) => {
      return total + this.calculateOrderTotal(order);
    }, 0);
  }

  private calculateOrderTotal(order: any): number {
    return order.items.reduce((sum, item) => {
      return sum + item.quantity * item.menuItem.price;
    }, 0);
  }

  private groupOrdersByDay(orders: any[]) {
    const map: Record<string, number> = {};

    orders.forEach((order) => {
      const date = order.createdAt.toISOString().split('T')[0];
      map[date] = (map[date] || 0) + 1;
    });

    return Object.entries(map).map(([date, count]) => ({
      date,
      count,
    }));
  }

  private groupRevenueByDay(orders: any[]) {
    const map: Record<string, number> = {};

    orders.forEach((order) => {
      const date = order.createdAt.toISOString().split('T')[0];
      const amount = this.calculateOrderTotal(order);
      map[date] = (map[date] || 0) + amount;
    });

    return Object.entries(map).map(([date, amount]) => ({
      date,
      amount,
    }));
  }
}