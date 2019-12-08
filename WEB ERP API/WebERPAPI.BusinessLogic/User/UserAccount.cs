using System;
using System.Collections.Generic;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Employee;
using WebERPAPI.DTO.User;
using WebERPAPI.Data;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository;

namespace WebERPAPI.BusinessLogic.User
{
    public class UserAccount : LogRepositories
    {
        private UserRepositories repo = new UserRepositories();
        private MenuRepositories menu = new MenuRepositories();

        public Exception error = new Exception();

        public Boolean createUserAccount(NewUserDetails user)
        {
            return repo.createUserAccount(user);
        }

        public Boolean updateUserContact(EmployeeDetails employee)
        {
            return repo.updateUserContact(employee);
        }

        public List<EmployeeDetails> getOfficeEmployees(string LocationID)
        {
            return repo.getOfficeEmployees(LocationID);
        }

        public EmployeeDetails getEmployeeDetails(string LocationID)
        {
            return repo.getEmployeeDetails(LocationID);
        }

        public List<UserPrivilege> getUserPrivileges(int UserID)
        {
            try
            {
                var privileges = repo.getUserPrivileges(UserID);

                List<UserPrivilege> userPrivileges = new List<UserPrivilege>();
                var menus = menu.getWebMenusWithRequest();

                if (menus != null)
                {
                    var groups = menus.Where(m => m.ParentMenuId == 0);

                    foreach (var group in groups)
                    {
                        UserPrivilege up = new UserPrivilege();

                        up.MenuID = group.MenuID;
                        up.MenuName = group.MenuName;
                        up.IsParentMenu = true;

                        userPrivileges.Add(up);

                        var subMenus = menus.Where(m => m.ParentMenuId == group.MenuID).OrderBy(o => o.MenuName).ToList();

                        foreach (var sub in subMenus)
                        {
                            up = new UserPrivilege();

                            up.MenuID = sub.MenuID;
                            up.MenuName = sub.MenuName;
                            up.IsParentMenu = false;
                            up.TotalRequest = sub.TotalRequest;

                            var prv = privileges.Where(p => p.MenuID == sub.MenuID).FirstOrDefault();
                            if (prv != null)
                            {
                                up.HasInsert = prv.HasInsert;
                                up.HasUpdate = prv.HasUpdate;
                                up.HasDelete = prv.HasDelete;
                                up.HasPrint = prv.HasPrint;
                                up.HasFullAccess = prv.HasFullAccess;
                                up.HasView = prv.HasView;

                                up.HasReview = prv.HasReview;
                                up.HasVerify = prv.HasVerify;
                                up.HasApprove = prv.HasApprove;

                                up.UpdatedBy = prv.UpdatedBy;
                                up.UpdatedOn = prv.UpdatedOn;
                            }
                            else
                            {
                                up.HasInsert = false;
                                up.HasUpdate = false;
                                up.HasDelete = false;
                                up.HasPrint = false;
                                up.HasView = false;

                                up.HasReview = false;
                                up.HasVerify = false;
                                up.HasApprove = false;

                                up.HasFullAccess = false;
                            }

                            userPrivileges.Add(up);
                        }
                    }

                    return userPrivileges;
                }
                else return null;
            }
            catch (Exception ex)
            {
                setError(ex);
                return null;
            }
        }

        public Boolean updateUserPrivilege(CommonDataEntryClass Privilege)
        {
            try
            {
                string[] st = Privilege.Data.Split(';');
                int UserId = int.Parse(st[0]);
                int MenuId = int.Parse(st[1]);
                int Indx = int.Parse(st[2]);

                Boolean UserAction = false;
                if (st[3].CompareTo("1") == 0 || st[3].CompareTo("true") == 0) UserAction = true;
                int UpdatedById = int.Parse(st[4]);

                UserRepositories user = new UserRepositories();

                if (user.saveUserPrivilege(UserId, MenuId, Indx, UserAction, UpdatedById))
                {
                    return true;
                }
                else return false;
            }
            catch (Exception ex)
            {
                setError(ex);
                return false;
            }
        }

        public List<EmployeeInfo> getActiveUserInfo(string SearchType, string SearchValue)
        {
            try
            {
                SearchValue = Library.JSONSerialize.DecodeBase64(SearchValue).Replace("\"", "");
                return repo.getActiveUserInfo(SearchType, SearchValue);
            }
            catch (Exception ex)
            {
                setError(ex);
                return null;
            }
        }

        public Boolean setMultipleUserPrivilege(MulitpleUserPrivilege data)
        {
            try
            {
                string[] users = data.UserIds.Split(',');

                UserRepositories user = new UserRepositories();

                foreach (string userid in users)
                {
                    if (string.IsNullOrEmpty(userid)) continue;

                    if (user.saveUserPrivilege(int.Parse(userid), data.MenuID, 4, true, data.CreatedById))
                    {
                    }
                    else return false;
                }

                return true;
            }
            catch (Exception ex)
            {
                setError(ex);
                return false;
            }
        }

        public object getOfficeLocations()
        {
            try
            {
                UserRepositories user = new UserRepositories();
                var locations = user.getLocationList();

                Location location = new Location();
                location.LocationID = "ALL";
                location.LocationName = "ALL";

                locations.Add(location);

                return locations.Select(l => new { l.LocationID, l.LocationName }).ToList();
            }
            catch (Exception ex)
            {
                setError(ex);
                return null;
            }
        }
    }
}