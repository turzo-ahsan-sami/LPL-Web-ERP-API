using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Accounts.JournalVoucher;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Accounts
{
    public class JournalVoucherRepositories
    {
        public Exception error = new Exception();

        public object getJournalVoucherReport(string VoucherCode)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var VoucherMaster = getJournalVoucherMaster(VoucherCode);
                    var VoucherDetails = getJournalVoucherDetails(VoucherCode);
                    var GRNTransaction = getJournalVoucherGRNTransaction(VoucherCode);
                    var VATTransaction = getJournalVoucherVATTransaction(VoucherCode);
                    var BillTransaction = getJournalVoucherBillTransaction(VoucherCode);
                    var FooterDetails = getJournalVoucherFooter(VoucherCode);

                    return new { VoucherMaster, VoucherDetails, GRNTransaction, VATTransaction, BillTransaction, FooterDetails };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public VoucherMaster getJournalVoucherMaster(string VoucherCode)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var voucherCode = new SqlParameter("@VoucherCode", VoucherCode);
                    return db.Database.SqlQuery<VoucherMaster>("getJournalVoucher @VoucherCode,0", voucherCode).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<VoucherDetails> getJournalVoucherDetails(string VoucherCode)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var voucherCode = new SqlParameter("@VoucherCode", VoucherCode);
                    return db.Database.SqlQuery<VoucherDetails>("getJournalVoucher @VoucherCode,1", voucherCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<GRNTransaction> getJournalVoucherGRNTransaction(string VoucherCode)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var voucherCode = new SqlParameter("@VoucherCode", VoucherCode);
                    return db.Database.SqlQuery<GRNTransaction>("getJournalVoucher @VoucherCode,2", voucherCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<VATTransaction> getJournalVoucherVATTransaction(string VoucherCode)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var voucherCode = new SqlParameter("@VoucherCode", VoucherCode);
                    return db.Database.SqlQuery<VATTransaction>("getJournalVoucher @VoucherCode,4", voucherCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BillTransaction> getJournalVoucherBillTransaction(string VoucherCode)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var voucherCode = new SqlParameter("@VoucherCode", VoucherCode);
                    return db.Database.SqlQuery<BillTransaction>("getJournalVoucher @VoucherCode,3", voucherCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<JournalVoucherFooter> getJournalVoucherFooter(string VoucherCode)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var voucherCode = new SqlParameter("@VoucherCode", VoucherCode);
                    return db.Database.SqlQuery<JournalVoucherFooter>("getJournalVoucher @VoucherCode,5", voucherCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Voucher_Master createJournalVoucher(CommonDataEntryClass Data)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    Voucher_Master vm = db.Voucher_Master.FirstOrDefault(v => v.RefNo == Data.Code);

                    if (vm == null)
                    {
                        vm = getVoucherMaster(Data.Code);
                        if (vm != null) return vm;

                        var billCode = new SqlParameter("@BillCode", Data.Code);
                        var employeeID = new SqlParameter("@EmployeeID", Data.EmployeeCode);

                        db.Database.ExecuteSqlCommand("createJournalVoucher @BillCode, @EmployeeID", billCode, employeeID);

                        vm = db.Voucher_Master.FirstOrDefault(v => v.RefNo == Data.Code);
                    }

                    return vm;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Voucher_Master getVoucherMaster(string BillCode)
        {
            try
            {
                string GRNID = "";
                using (InventoryEntities db = new InventoryEntities())
                {
                    BillDetail bd = db.BillDetails.FirstOrDefault(b => b.BillID == BillCode);
                    GRNID = bd.GRNID;
                }

                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.Voucher_Master.FirstOrDefault(v => v.RefNo == GRNID);
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }
    }
}