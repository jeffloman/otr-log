export type DailyLog = {
  id: string;
  date: string;
  startLocation: string;
  endLocation: string;
  sleptAwayFromHome: boolean;
  sleepLocation: string;
  loadNumber: string;
  truckNumber: string;
  trailerNumber: string;
  milesDriven: string;
  shipper: string;
  receiver: string;
  delayNotes: string;
  generalNotes: string;
  createdAt: string;
};

export type ExpenseCategory =
  | "Meals"
  | "Parking"
  | "Showers"
  | "Laundry"
  | "Tools"
  | "Truck Supplies"
  | "Phone/GPS"
  | "Lodging"
  | "Other";

export type Expense = {
  id: string;
  date: string;
  category: ExpenseCategory;
  amount: string;
  vendor: string;
  cityState: string;
  reimbursable: boolean;
  reimbursed: boolean;
  notes: string;
  createdAt: string;
};