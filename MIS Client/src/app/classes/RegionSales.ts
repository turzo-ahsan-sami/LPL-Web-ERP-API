export class RegionSales {
  
  MPONo : number;
  CommitedSales : number;

  //<!-- MTD -->
  PlanMonthly : number;
  TotalSalesMTD : number;
  Ach : number;
  Productivity : number;
  RegionShare : number;
  LabaidTotal : number;
  LabaidContribution : number;
  MTDTransitCollection : number;
  MTDFinalCollection : number;
  ExpectedSales : number;

  //<!-- To Day -->
  PlanToDay : number;
  TotalSalesToday : number;
  ToDayPlanAch : number;
  LabaidTotalToday : number;
  TodayTransitCollection : number;
  TodayFinalCollection : number;

  //<!-- month mtd comparison -->
  SalesMay : number;
  Difference : number;
  NoOfMPOMay : number;
  ProductivityOfMay : number;
}
