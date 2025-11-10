"use client";

import React from "react";

import familyData from "@/data/family.json";
import savingsData from "@/data/savings.json";
import transactionsData from "@/data/transactions.json";
import chatData from "@/data/chat.json";
import stocksData from "@/data/stocks.json";

export type FamilyPort = (typeof familyData.familyPorts)[number];
export type SavingsGoal = (typeof savingsData.goals)[number];
export type TransactionItem = (typeof transactionsData.recent)[number];
export type ChatMessage = (typeof chatData.messages)[number];
export type StockAsset = (typeof stocksData.portfolio)[number];

export interface MockDataContextValue {
  familyPorts: FamilyPort[];
  savings: SavingsGoal[];
  transactions: TransactionItem[];
  chat: ChatMessage[];
  stocks: StockAsset[];
  stockHistory: typeof stocksData.history;
}

const MockDataContext = React.createContext<MockDataContextValue | null>(null);

export function MockDataProvider({ children }: { children: React.ReactNode }) {
  const value = React.useMemo(
    () => ({
      familyPorts: familyData.familyPorts,
      savings: savingsData.goals,
      transactions: transactionsData.recent,
      chat: chatData.messages,
      stocks: stocksData.portfolio,
      stockHistory: stocksData.history,
    }),
    []
  );

  return <MockDataContext.Provider value={value}>{children}</MockDataContext.Provider>;
}

export function useMockData() {
  const context = React.useContext(MockDataContext);
  if (!context) {
    throw new Error("useMockData must be used within MockDataProvider");
  }
  return context;
}
