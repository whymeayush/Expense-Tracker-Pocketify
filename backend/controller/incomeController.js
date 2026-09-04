import incomeModel from '../models/incomeModel.js';
import XLSX from 'xlsx';
import getDateRange from '../utils/getDateRange.js';

// add income
export async function addIncome(req, res) {
  const userId = req.user._id;
  const { description, amount, category, date } = req.body;
  try {
    if (!description || amount === undefined || !category) {
      return res.status(400).json({
        success: false,
        message: "Description, amount, and category are required",
      });
    }

    const numAmount = Number(amount);
    if (isNaN(numAmount) || numAmount < 0) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid non-negative amount",
      });
    }

    const newIncome = new incomeModel({
      userId,
      description: description.trim(),
      amount: numAmount,
      category: category.trim(),
      date: date ? new Date(date) : new Date(),
    });

    const saved = await newIncome.save();
    res.status(201).json({
      success: true,
      message: "Income added successfully",
      data: saved,
    });
  } catch (error) {
    console.error("addIncome Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error: " + error.message,
    });
  }
}

// to get all income
export async function getAllIncome(req, res) {
  const userId = req.user._id;
  try {
    const incomes = await incomeModel.find({ userId }).sort({ date: -1 });
    res.status(200).json({
      success: true,
      data: incomes,
      total: incomes.reduce((acc, cur) => acc + (cur.amount || 0), 0),
    });
  } catch (error) {
    console.error("getAllIncome Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}

// update income
export async function updateIncome(req, res) {
  const userId = req.user._id;
  const { id } = req.params;
  const { description, amount, category, date } = req.body;

  try {
    const updateData = {};
    if (description !== undefined) updateData.description = description.trim();
    if (amount !== undefined) updateData.amount = Number(amount);
    if (category !== undefined) updateData.category = category.trim();
    if (date !== undefined) updateData.date = new Date(date);

    const updatedIncome = await incomeModel.findOneAndUpdate(
      { _id: id, userId },
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedIncome) {
      return res.status(404).json({
        success: false,
        message: "Income not found or unauthorized",
      });
    }

    res.status(200).json({
      success: true,
      message: "Income updated successfully",
      data: updatedIncome,
    });
  } catch (error) {
    console.error("updateIncome Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}

// delete income (Secured against IDOR)
export async function deleteIncome(req, res) {
  const userId = req.user._id;
  try {
    const income = await incomeModel.findOneAndDelete({ _id: req.params.id, userId });
    if (!income) {
      return res.status(404).json({
        success: false,
        message: "Income not found or unauthorized",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Income deleted successfully",
      data: income,
    });
  } catch (error) {
    console.error("deleteIncome Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}

// download income excel via in-memory buffer (No disk write issues)
export async function downloadIncomeExcel(req, res) {
  const userId = req.user._id;
  try {
    const incomes = await incomeModel.find({ userId }).sort({ date: -1 }).lean();
    const plainData = incomes.map((inc, index) => ({
      "#": index + 1,
      Description: inc.description,
      Category: inc.category,
      Amount: inc.amount,
      Date: new Date(inc.date).toISOString().split('T')[0],
      Created: new Date(inc.createdAt || inc.date).toLocaleString(),
    }));

    const worksheet = XLSX.utils.json_to_sheet(plainData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Income_Records");

    const excelBuffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

    res.setHeader("Content-Disposition", 'attachment; filename="pocketify_income.xlsx"');
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    return res.send(excelBuffer);
  } catch (error) {
    console.error("downloadIncomeExcel Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to generate Excel report",
    });
  }
}

// get income overview
export async function getIncomeOverview(req, res) {
  try {
    const userId = req.user._id;
    const { range = "monthly" } = req.query;
    const { start, end } = getDateRange(range);

    const incomes = await incomeModel.find({
      userId,
      date: { $gte: start, $lte: end },
    }).sort({ date: -1 }).lean();

    const totalIncome = incomes.reduce((acc, cur) => acc + Number(cur.amount || 0), 0);
    const averageIncome = incomes.length > 0 ? Math.round(totalIncome / incomes.length) : 0;
    const numberOfTransactions = incomes.length;
    const recentTransactions = incomes.slice(0, 10);

    res.status(200).json({
      success: true,
      data: { totalIncome, averageIncome, numberOfTransactions, recentTransactions, range },
    });
  } catch (error) {
    console.error("getIncomeOverview Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
}


