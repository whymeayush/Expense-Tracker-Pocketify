import incomeModel from "../models/incomeModel.js";
import expenseModel from "../models/expenseModel.js";
import getDateRange from "../utils/getDateRange.js";
import mongoose from "mongoose";

export async function getDashboardOverview(req, res) {
  try {
    const userId = req.user._id;
    const userObjectId = new mongoose.Types.ObjectId(userId);
    const { range = "monthly" } = req.query;
    const { start, end, prevStart, prevEnd } = getDateRange(range);

    // MongoDB Server-side Aggregations & Date Range Queries
    const [
      currentIncomes,
      currentExpenses,
      prevIncomes,
      prevExpenses,
      categoryAggregates
    ] = await Promise.all([
      incomeModel.find({ userId, date: { $gte: start, $lte: end } }).sort({ date: -1 }).lean(),
      expenseModel.find({ userId, date: { $gte: start, $lte: end } }).sort({ date: -1 }).lean(),
      incomeModel.find({ userId, date: { $gte: prevStart, $lte: prevEnd } }).lean(),
      expenseModel.find({ userId, date: { $gte: prevStart, $lte: prevEnd } }).lean(),
      expenseModel.aggregate([
        { $match: { userId: userObjectId, date: { $gte: start, $lte: end } } },
        { $group: { _id: "$category", totalAmount: { $sum: "$amount" }, count: { $sum: 1 } } },
        { $sort: { totalAmount: -1 } }
      ])
    ]);

    const totalIncome = currentIncomes.reduce((acc, cur) => acc + Number(cur.amount || 0), 0);
    const totalExpense = currentExpenses.reduce((acc, cur) => acc + Number(cur.amount || 0), 0);
    const netSavings = totalIncome - totalExpense;
    const savingsRate = totalIncome > 0 ? Math.round((netSavings / totalIncome) * 100) : 0;

    // Previous period metrics for Period-over-Period comparisons
    const prevTotalIncome = prevIncomes.reduce((acc, cur) => acc + Number(cur.amount || 0), 0);
    const prevTotalExpense = prevExpenses.reduce((acc, cur) => acc + Number(cur.amount || 0), 0);
    const prevNetSavings = prevTotalIncome - prevTotalExpense;

    const calcGrowth = (curr, prev) => {
      if (prev === 0) return curr > 0 ? 100 : 0;
      return Math.round(((curr - prev) / prev) * 100);
    };

    const incomeGrowth = calcGrowth(totalIncome, prevTotalIncome);
    const expenseGrowth = calcGrowth(totalExpense, prevTotalExpense);
    const savingsGrowth = calcGrowth(netSavings, prevNetSavings);

    const recentTransactions = [
      ...currentIncomes.map((i) => ({ ...i, type: "income" })),
      ...currentExpenses.map((e) => ({ ...e, type: "expense" })),
    ].sort((a, b) => new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt)).slice(0, 10);

    const spendByCategory = {};
    categoryAggregates.forEach((item) => {
      const cat = item._id || "Other";
      spendByCategory[cat] = item.totalAmount;
    });

    const expenseDistribution = categoryAggregates.map((item) => ({
      category: item._id || "Other",
      amount: item.totalAmount,
      count: item.count,
      percent: totalExpense > 0 ? Math.round((item.totalAmount / totalExpense) * 100) : 0,
    }));

    return res.status(200).json({
      success: true,
      data: {
        range,
        totalIncome,
        totalExpense,
        savings: netSavings,
        savingsRate,
        isNegativeSavings: netSavings < 0,
        incomeCount: currentIncomes.length,
        expenseCount: currentExpenses.length,
        recentTransactions,
        spendByCategory,
        expenseDistribution,
        comparison: {
          prevTotalIncome,
          prevTotalExpense,
          prevNetSavings,
          incomeGrowth,
          expenseGrowth,
          savingsGrowth,
        }
      },
    });
  } catch (err) {
    console.error("GetDashBoardOverview Error:", err);
    return res.status(500).json({
      success: false,
      message: "Dashboard fetch failed: " + err.message,
    });
  }
}
