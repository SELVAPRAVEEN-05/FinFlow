import { Transaction } from '@/types'
import { generateId } from '@/lib/utils'

// ============================================================
// SEED TRANSACTIONS — 3 months of realistic data
// ============================================================

export const SEED_TRANSACTIONS: Transaction[] = [
  // ── March 2024 ──
  { id: generateId(), date: '2024-03-01', description: 'Monthly Salary - TCS', category: 'Salary', type: 'income', amount: 72000 },
  { id: generateId(), date: '2024-03-02', description: 'Grocery - DMart', category: 'Food', type: 'expense', amount: 3400 },
  { id: generateId(), date: '2024-03-04', description: 'Netflix Subscription', category: 'Entertainment', type: 'expense', amount: 649 },
  { id: generateId(), date: '2024-03-05', description: 'Freelance - React Website', category: 'Freelance', type: 'income', amount: 22000 },
  { id: generateId(), date: '2024-03-06', description: 'BSNL Electricity Bill', category: 'Bills', type: 'expense', amount: 2200 },
  { id: generateId(), date: '2024-03-07', description: 'Zomato - Dinner', category: 'Food', type: 'expense', amount: 850 },
  { id: generateId(), date: '2024-03-09', description: 'Amazon - Headphones', category: 'Shopping', type: 'expense', amount: 4500 },
  { id: generateId(), date: '2024-03-10', description: 'Apollo Pharmacy', category: 'Health', type: 'expense', amount: 1100 },
  { id: generateId(), date: '2024-03-12', description: 'IndiGo Flight - Bangalore', category: 'Travel', type: 'expense', amount: 5800 },
  { id: generateId(), date: '2024-03-14', description: 'Swiggy - Lunch x5', category: 'Food', type: 'expense', amount: 1250 },
  { id: generateId(), date: '2024-03-15', description: 'Cult.fit Gym Membership', category: 'Health', type: 'expense', amount: 1800 },
  { id: generateId(), date: '2024-03-18', description: 'Upwork - Logo Design Project', category: 'Freelance', type: 'income', amount: 15000 },
  { id: generateId(), date: '2024-03-20', description: 'PVR Cinema - 2 tickets', category: 'Entertainment', type: 'expense', amount: 900 },
  { id: generateId(), date: '2024-03-21', description: 'Jio Fiber Internet', category: 'Bills', type: 'expense', amount: 1200 },
  { id: generateId(), date: '2024-03-23', description: 'Myntra - Summer Clothes', category: 'Shopping', type: 'expense', amount: 4200 },
  { id: generateId(), date: '2024-03-25', description: 'Petrol - Car', category: 'Travel', type: 'expense', amount: 2800 },
  { id: generateId(), date: '2024-03-26', description: 'Dominos Pizza', category: 'Food', type: 'expense', amount: 650 },
  { id: generateId(), date: '2024-03-28', description: 'Book - System Design', category: 'Shopping', type: 'expense', amount: 800 },
  { id: generateId(), date: '2024-03-30', description: 'Water Purifier AMC', category: 'Bills', type: 'expense', amount: 750 },

  // ── February 2024 ──
  { id: generateId(), date: '2024-02-01', description: 'Monthly Salary - TCS', category: 'Salary', type: 'income', amount: 72000 },
  { id: generateId(), date: '2024-02-03', description: 'BigBazaar Grocery', category: 'Food', type: 'expense', amount: 2800 },
  { id: generateId(), date: '2024-02-05', description: 'Spotify Premium', category: 'Entertainment', type: 'expense', amount: 119 },
  { id: generateId(), date: '2024-02-07', description: 'Water Bill', category: 'Bills', type: 'expense', amount: 450 },
  { id: generateId(), date: '2024-02-09', description: 'Freelance - Logo Design', category: 'Freelance', type: 'income', amount: 12000 },
  { id: generateId(), date: '2024-02-10', description: 'Swiggy - Weekend meals', category: 'Food', type: 'expense', amount: 1400 },
  { id: generateId(), date: '2024-02-13', description: "Valentine's Day - Oyo Hotel", category: 'Travel', type: 'expense', amount: 4800 },
  { id: generateId(), date: '2024-02-15', description: 'Electricity Bill', category: 'Bills', type: 'expense', amount: 1900 },
  { id: generateId(), date: '2024-02-17', description: 'Titan Spectacles', category: 'Health', type: 'expense', amount: 2200 },
  { id: generateId(), date: '2024-02-20', description: 'Amazon - Books x3', category: 'Shopping', type: 'expense', amount: 1200 },
  { id: generateId(), date: '2024-02-22', description: 'YouTube Premium', category: 'Entertainment', type: 'expense', amount: 189 },
  { id: generateId(), date: '2024-02-24', description: 'Freelance - Dashboard UI', category: 'Freelance', type: 'income', amount: 18000 },
  { id: generateId(), date: '2024-02-26', description: 'Petrol Refill', category: 'Travel', type: 'expense', amount: 2400 },
  { id: generateId(), date: '2024-02-27', description: 'KFC Dinner', category: 'Food', type: 'expense', amount: 780 },
  { id: generateId(), date: '2024-02-28', description: 'Mobile Postpaid Bill', category: 'Bills', type: 'expense', amount: 699 },

  // ── January 2024 ──
  { id: generateId(), date: '2024-01-01', description: 'Monthly Salary - TCS', category: 'Salary', type: 'income', amount: 70000 },
  { id: generateId(), date: '2024-01-03', description: 'New Year Shopping - Limeroad', category: 'Shopping', type: 'expense', amount: 6500 },
  { id: generateId(), date: '2024-01-05', description: 'Grocery - More Supermarket', category: 'Food', type: 'expense', amount: 2600 },
  { id: generateId(), date: '2024-01-08', description: 'Annual Health Checkup', category: 'Health', type: 'expense', amount: 3500 },
  { id: generateId(), date: '2024-01-10', description: 'Electricity Bill', category: 'Bills', type: 'expense', amount: 2100 },
  { id: generateId(), date: '2024-01-12', description: 'Freelance - Mobile App UI', category: 'Freelance', type: 'income', amount: 25000 },
  { id: generateId(), date: '2024-01-14', description: 'Uber Outstation Trip', category: 'Travel', type: 'expense', amount: 3200 },
  { id: generateId(), date: '2024-01-16', description: 'Lenskart Sunglasses', category: 'Shopping', type: 'expense', amount: 1800 },
  { id: generateId(), date: '2024-01-18', description: 'Swiggy Orders - Week', category: 'Food', type: 'expense', amount: 1800 },
  { id: generateId(), date: '2024-01-20', description: 'Amazon Prime Annual', category: 'Entertainment', type: 'expense', amount: 1499 },
  { id: generateId(), date: '2024-01-22', description: 'Internet + OTT Bundle', category: 'Bills', type: 'expense', amount: 1500 },
  { id: generateId(), date: '2024-01-25', description: 'Nykaa - Skincare', category: 'Shopping', type: 'expense', amount: 2200 },
  { id: generateId(), date: '2024-01-28', description: 'Doctor Consultation', category: 'Health', type: 'expense', amount: 600 },
  { id: generateId(), date: '2024-01-30', description: 'Train Tickets - Family', category: 'Travel', type: 'expense', amount: 4200 },
]
